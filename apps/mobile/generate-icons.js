const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

// CRC32 implementation for valid PNG chunks
function createCrcTable() {
  const table = [];
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      if (c & 1) {
        c = 0xedb88320 ^ (c >>> 1);
      } else {
        c = c >>> 1;
      }
    }
    table[n] = c >>> 0;
  }
  return table;
}

const crcTable = createCrcTable();

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = (crc >>> 8) ^ crcTable[(crc ^ buf[i]) & 0xff];
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);

  const crcBuf = Buffer.alloc(4);
  const toCrc = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(toCrc), 0);

  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodeRGBAtoPNG(width, height, getPixelRGBA) {
  // PNG Signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

  // IHDR chunk
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.writeUInt8(8, 8); // 8-bit depth
  ihdr.writeUInt8(6, 9); // RGBA color type
  ihdr.writeUInt8(0, 10); // compression
  ihdr.writeUInt8(0, 11); // filter
  ihdr.writeUInt8(0, 12); // interlace

  const ihdrChunk = makeChunk('IHDR', ihdr);

  // Raw image scanlines with filter type 0 (None)
  const rawBytesPerLine = 1 + width * 4;
  const rawBuf = Buffer.alloc(height * rawBytesPerLine);

  for (let y = 0; y < height; y++) {
    const rowOffset = y * rawBytesPerLine;
    rawBuf[rowOffset] = 0; // Filter byte: None

    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = getPixelRGBA(x, y, width, height);
      const pxOffset = rowOffset + 1 + x * 4;
      rawBuf[pxOffset] = r;
      rawBuf[pxOffset + 1] = g;
      rawBuf[pxOffset + 2] = b;
      rawBuf[pxOffset + 3] = a;
    }
  }

  const compressedData = zlib.deflateSync(rawBuf, { level: 9 });
  const idatChunk = makeChunk('IDAT', compressedData);
  const iendChunk = makeChunk('IEND', Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

// Procedural renderer for Nusantara Guide Compass Emblem
function renderCompassPixel(x, y, width, height, isAdaptiveForeground = false) {
  const cx = width / 2;
  const cy = height / 2;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const size = Math.min(width, height);
  const radius = size * 0.46;

  // Background squircle (or transparent for adaptive foreground)
  const p = 4; // Squircle power
  const normX = Math.abs(dx) / radius;
  const normY = Math.abs(dy) / radius;
  const squircleVal = Math.pow(normX, p) + Math.pow(normY, p);

  let bgR = 15, bgG = 23, bgB = 42, bgA = 255; // #0f172a
  if (isAdaptiveForeground) {
    bgA = 0; // Transparent background for adaptive foreground icon
  } else if (squircleVal > 1.0) {
    return [0, 0, 0, 0]; // Transparent outside squircle
  }

  // Border ring
  if (!isAdaptiveForeground && squircleVal > 0.92 && squircleVal <= 1.0) {
    return [51, 65, 85, 255]; // #334155
  }

  // Compass Star Geometry
  const angle = Math.atan2(dy, dx); // -PI to PI
  const normAngle = ((angle % (Math.PI / 2)) + Math.PI / 2) % (Math.PI / 2); // 0 to PI/2
  const mainAxisDist = Math.min(Math.abs(dx), Math.abs(dy));
  const crossAxisDist = Math.max(Math.abs(dx), Math.abs(dy));

  // Compass Primary Tips (Length 0.38 of size, width 0.08 of size)
  const tipLength = size * 0.36;
  const tipWidth = size * 0.07;

  const isNorthOrSouth = Math.abs(dx) <= (1 - Math.abs(dy) / tipLength) * tipWidth && Math.abs(dy) <= tipLength;
  const isEastOrWest = Math.abs(dy) <= (1 - Math.abs(dx) / tipLength) * tipWidth && Math.abs(dx) <= tipLength;

  if (isNorthOrSouth || isEastOrWest) {
    // Determine shading (light emerald on one half, darker on other)
    const isLightHalf = (isNorthOrSouth && dx > 0) || (isEastOrWest && dy > 0);
    if (isLightHalf) {
      return [52, 211, 153, 255]; // #34d399 (Emerald Glow)
    } else {
      return [5, 150, 105, 255]; // #059669 (Deep Emerald)
    }
  }

  // Compass Diagonal Secondary Tips
  const diagDist = Math.abs(Math.abs(dx) - Math.abs(dy)) / Math.SQRT2;
  const diagAlong = (Math.abs(dx) + Math.abs(dy)) / Math.SQRT2;
  const diagTipLength = size * 0.24;
  const diagTipWidth = size * 0.045;

  if (diagDist <= (1 - diagAlong / diagTipLength) * diagTipWidth && diagAlong <= diagTipLength) {
    return [16, 185, 129, 230]; // #10b981
  }

  // Concentric decorative ring
  if (Math.abs(dist - size * 0.26) < size * 0.008) {
    return [16, 185, 129, 90]; // #10b981 with alpha
  }

  // Golden Center Core
  if (dist <= size * 0.08) {
    if (dist <= size * 0.025) {
      return [245, 158, 11, 255]; // #f59e0b (Golden Core)
    } else if (dist <= size * 0.05) {
      return [15, 23, 42, 255]; // #0f172a (Inner Navy Ring)
    } else {
      return [253, 224, 71, 255]; // #fde047 (Outer Gold Ring)
    }
  }

  return [bgR, bgG, bgB, bgA];
}

// Generate all required Expo icon sizes
const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
  fs.mkdirSync(assetsDir, { recursive: true });
}

console.log('Generating Expo App Icons...');

// 1. icon.png (1024x1024)
const iconPng = encodeRGBAtoPNG(1024, 1024, (x, y, w, h) => renderCompassPixel(x, y, w, h, false));
fs.writeFileSync(path.join(assetsDir, 'icon.png'), iconPng);
console.log('✔ Generated assets/icon.png (1024x1024)');

// 2. adaptive-icon.png (1024x1024 with transparent background)
const adaptiveIconPng = encodeRGBAtoPNG(1024, 1024, (x, y, w, h) => renderCompassPixel(x, y, w, h, true));
fs.writeFileSync(path.join(assetsDir, 'adaptive-icon.png'), adaptiveIconPng);
console.log('✔ Generated assets/adaptive-icon.png (1024x1024)');

// 3. splash.png (1242x2436 with centered icon)
const splashPng = encodeRGBAtoPNG(621, 1218, (x, y, w, h) => {
  const iconSize = 240;
  const startX = (w - iconSize) / 2;
  const startY = (h - iconSize) / 2;

  if (x >= startX && x < startX + iconSize && y >= startY && y < startY + iconSize) {
    const iconPx = renderCompassPixel(x - startX, y - startY, iconSize, iconSize, false);
    if (iconPx[3] > 0) return iconPx;
  }
  return [15, 23, 42, 255]; // #0f172a background
});
fs.writeFileSync(path.join(assetsDir, 'splash.png'), splashPng);
console.log('✔ Generated assets/splash.png');

// 4. favicon.png (48x48)
const faviconPng = encodeRGBAtoPNG(48, 48, (x, y, w, h) => renderCompassPixel(x, y, w, h, false));
fs.writeFileSync(path.join(assetsDir, 'favicon.png'), faviconPng);
console.log('✔ Generated assets/favicon.png (48x48)');

console.log('✨ All mobile app icons generated successfully!');
