// Small, browser-only GIF89a writer. Frames are opaque RGBA in scanline order.
(() => {
  'use strict';

  function nearest(colors, r, g, b) {
    let index = 0, best = Infinity;
    for (let i = 0; i < colors.length; i++) {
      const c = colors[i];
      const d = 2 * (r - c[0]) ** 2 + 3 * (g - c[1]) ** 2 + (b - c[2]) ** 2;
      if (d < best) { best = d; index = i; }
    }
    return index;
  }

  // Weighted median cuts on a compact histogram, then centroid refinement.
  function palette(rgba) {
    const bins = new Array(32768);
    for (let i = 0; i < rgba.length; i += 4) {
      const r = rgba[i], g = rgba[i + 1], b = rgba[i + 2];
      const k = (r >> 3) << 10 | (g >> 3) << 5 | b >> 3;
      const v = bins[k] || (bins[k] = [0, 0, 0, 0]);
      v[0] += r; v[1] += g; v[2] += b; v[3]++;
    }
    const points = bins.filter(Boolean);
    for (const p of points) for (let j = 0; j < 3; j++) p[j] /= p[3];

    function box(list) {
      const min = [255, 255, 255], max = [0, 0, 0], sum = [0, 0, 0];
      let weight = 0;
      for (const p of list) {
        weight += p[3];
        for (let j = 0; j < 3; j++) {
          min[j] = Math.min(min[j], p[j]);
          max[j] = Math.max(max[j], p[j]);
          sum[j] += p[j] * p[3];
        }
      }
      const spans = max.map((v, j) => v - min[j]);
      const span = Math.max(...spans);
      return { list, weight, mean: sum.map(s => s / weight), axis: spans.indexOf(span),
        priority: span * span * Math.sqrt(weight) };
    }
    const boxes = [box(points)];
    while (boxes.length < 253) {
      let n = 0;
      for (let i = 1; i < boxes.length; i++) if (boxes[i].priority > boxes[n].priority) n = i;
      const { list, weight, axis, priority } = boxes[n];
      if (!priority) break;
      list.sort((a, b) => a[axis] - b[axis]);
      let split = 0, total = 0;
      while (total < weight / 2 && split < list.length - 1) total += list[split++][3];
      boxes[n] = box(list.slice(0, split));
      boxes.push(box(list.slice(split)));
    }

    const colors = boxes.map(x => x.mean);
    const sums = colors.map(() => [0, 0, 0, 0]);
    for (const [r, g, b, w] of points) {
      const s = sums[nearest(colors, r, g, b)];
      s[0] += r * w; s[1] += g * w; s[2] += b * w; s[3] += w;
    }
    sums.forEach((s, i) => {
      if (s[3]) colors[i] = s.slice(0, 3).map(v => Math.round(v / s[3]));
    });
    colors.push([0, 0, 0], [255, 255, 255]); // Index 255 stays reserved for transparent deltas.
    return colors;
  }

  function compressor(pixels) {
    const codes = new Map(), bytes = [];
    let bits = 9, next = 258, buffer = 0, length = 0;
    function emit(code) {
      buffer |= code << length;
      length += bits;
      while (length >= 8) { bytes.push(buffer & 255); buffer >>>= 8; length -= 8; }
      // The decoder registers each phrase one code later than the encoder.
      if (bits < 12 && next === 1 << bits) bits++;
    }
    emit(256);
    let prefix = pixels[0];
    for (let i = 1; i < pixels.length; i++) {
      const c = pixels[i], key = prefix << 8 | c, hit = codes.get(key);
      if (hit !== undefined) { prefix = hit; continue; }
      emit(prefix);
      if (next < 4096) codes.set(key, next++);
      else { emit(256); codes.clear(); bits = 9; next = 258; }
      prefix = c;
    }
    emit(prefix);
    emit(257);
    if (length) bytes.push(buffer & 255);
    return Uint8Array.from(bytes);
  }

  window.encodeGif = async function ({ width, height, frames, delay, render, onProgress }) {
    const size = width * height;
    if (![width, height, frames].every(n => Number.isInteger(n) && n > 0) ||
        width > 65535 || height > 65535 || !Number.isFinite(delay)) throw new RangeError('GIF dimensions or timing');
    const ticks = Math.max(1, Math.min(65535, Math.round(delay / 10)));
    const parts = [], word = n => [n & 255, n >> 8];
    const write = (...values) => parts.push(Uint8Array.from(values));
    const lookup = new Int16Array(1 << 18).fill(-1);
    const dither = [-4, 0, -3, 1, 2, -2, 3, -1, -3, 1, -4, 0, 3, -1, 2, -2];
    const channel = v => Math.min(255, Math.max(0, v)) >> 2;
    let previous, colors;
    onProgress?.(0);
    for (let frame = 0; frame < frames; frame++) {
      await new Promise(resolve => setTimeout(resolve, 0));
      const rgba = render(frame);
      if (rgba.length !== size * 4) throw new RangeError('GIF frame size');
      if (!frame) {
        colors = palette(rgba);
        parts.push('GIF89a');
        write(...word(width), ...word(height), 0xf7, 0, 0);
        const table = new Uint8Array(768);
        colors.forEach((c, i) => table.set(c, i * 3));
        parts.push(table);
        write(33, 255, 11);
        parts.push('NETSCAPE2.0');
        write(3, 1, 0, 0, 0);
      }

      // Stable ordered noise minimizes banding without flicker or spreading changes.
      const current = new Uint8Array(size);
      let left = width, top = height, right = -1, bottom = -1;
      for (let y = 0, p = 0; y < height; y++) {
        for (let x = 0; x < width; x++, p++) {
          const i = p * 4, t = dither[(y & 3) * 4 + (x & 3)];
          const r = channel(rgba[i] + t), g = channel(rgba[i + 1] + t), b = channel(rgba[i + 2] + t);
          const k = r << 12 | g << 6 | b;
          if (lookup[k] < 0) lookup[k] = nearest(colors, 4 * r + 2, 4 * g + 2, 4 * b + 2);
          current[p] = lookup[k];
          if (previous && current[p] === previous[p]) continue;
          left = Math.min(left, x); right = Math.max(right, x);
          top = Math.min(top, y); bottom = Math.max(bottom, y);
        }
      }
      if (right === -1) left = right = top = bottom = 0;
      const w = right - left + 1, h = bottom - top + 1;
      const rect = new Uint8Array(w * h);
      for (let y = top, j = 0; y <= bottom; y++) {
        for (let x = left; x <= right; x++, j++) {
          const p = y * width + x;
          rect[j] = previous && previous[p] === current[p] ? 255 : current[p];
        }
      }
      previous = current;
      write(33, 249, 4, frame ? 5 : 4, ...word(ticks), 255, 0);
      write(44, ...word(left), ...word(top), ...word(w), ...word(h), 0, 8);
      const data = compressor(rect);
      for (let offset = 0; offset < data.length; offset += 255) {
        const block = data.subarray(offset, offset + 255);
        write(block.length);
        parts.push(block);
      }
      write(0);
      onProgress?.((frame + 1) / frames);
    }
    write(59);
    return new Blob(parts, { type: 'image/gif' });
  };
})();
