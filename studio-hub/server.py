"""Local, loopback-only companion server for Studio Hub AI. No external API keys."""
import json, os, re, urllib.request, urllib.error
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from functools import partial
ROOT = Path(__file__).resolve().parent
OLLAMA = "http://127.0.0.1:11434"
SYSTEM = """You are Studio Hub's Arabic video director. Converse naturally, ask clarifying questions when needed.
Output a valid JSON object only with keys reply (a text reply) and scenes (null or an array of scenes).
When the user explicitly asks to create or edit a video, provide the complete revised scene list, preserving unchanged scenes.
Each scene: title, text (short onscreen Arabic text, use exact script if requested), bg (night,forest,desert,studio,space,sunset), motion (walk,wave,talk,jump,still), character (human,robot,none), duration (seconds 1-25), color (#rrggbb), x (.12-.88), y (.32-.92).
Keep 1-12 scenes. Do not claim to create photorealistic assets, audio, or video calls. The client renders simple original 2D characters and backgrounds. If the user only chats or asks a clarification, return scenes:null. Respond in the user's language."""
def ollama(path, payload=None):
    req=urllib.request.Request(OLLAMA+path, data=json.dumps(payload).encode() if payload is not None else None, headers={"Content-Type":"application/json"})
    with urllib.request.urlopen(req, timeout=180) as r: return json.load(r)
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*args,**kwargs):super().__init__(*args,directory=str(ROOT),**kwargs)
    def reply(self,status,data):
        body=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(status);self.send_header("Content-Type","application/json; charset=utf-8");self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body)
    def do_GET(self):
        if self.path=="/api/models":
            try: self.reply(200,{"models":[m["name"] for m in ollama("/api/tags").get("models",[])]})
            except Exception as e:self.reply(503,{"error":"Ollama is not running"})
        else:super().do_GET()
    def do_POST(self):
        if self.path!="/api/chat": return self.reply(404,{"error":"Not found"})
        if self.headers.get("Origin") not in (None,"http://127.0.0.1:8765","http://localhost:8765"):return self.reply(403,{"error":"Same origin only"})
        try:
            length=int(self.headers.get("Content-Length",0))
            if not 0<length<=2_000_000: return self.reply(413,{"error":"Request too large"})
            body=json.loads(self.rfile.read(length));model=body.get("model","")
            if not isinstance(model,str) or not re.fullmatch(r"[a-zA-Z0-9_./:-]{1,120}",model):return self.reply(400,{"error":"Invalid model"})
            context=json.dumps(body.get("scenes",[]),ensure_ascii=False)[:12000]
            messages=[{"role":"system","content":SYSTEM+" Current project: "+context}]
            for m in body.get("messages",[])[-12:]:
                if m.get("role") in ("user","assistant"):messages.append({"role":m["role"],"content":str(m.get("content",""))[:4000]})
            if body.get("frame") and messages[-1]["role"]=="user":messages[-1]["images"]=[body["frame"]]
            r=ollama("/api/chat",{"model":model,"messages":messages,"stream":False,"format":"json","options":{"temperature":0.5}})
            result=json.loads(r["message"]["content"])
            if not isinstance(result,dict):raise ValueError("Invalid result")
            self.reply(200,result)
        except Exception as e:self.reply(503,{"error":"Ollama call failed: "+str(e)[:250]})
if __name__=="__main__":
    print("Studio Hub AI: http://127.0.0.1:8765")
    ThreadingHTTPServer(("127.0.0.1",8765),Handler).serve_forever()
