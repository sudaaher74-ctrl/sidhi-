import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}

function toTexture(canvas, repeatX = 1, repeatY = 1, srgb = true) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Siddhi's signature Black, Crimson Red & White geometric archery jersey!
 * Inspired directly by her real State Archery Gold Medal tournament jersey.
 * Mapped onto a torso cylinder rotated by +PI/2 around Y:
 *   u = 0.25 -> Back (-Z): "SIDDHI" + "10" + bullseye crest
 *   u = 0.75 -> Front (+Z): Black/Red/White diagonal geometric graphic + circular archery badge
 */
export function createJerseyTexture() {
  const { canvas, ctx } = makeCanvas(1024, 512);

  // Sleek charcoal-black athletic base
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#1a1d24');
  grad.addColorStop(0.55, '#111319');
  grad.addColorStop(1, '#0b0d12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Dynamic diagonal geometric slashes (inspired by her tournament jersey)
  ctx.save();
  ctx.fillStyle = '#2c313d';
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.lineTo(1024, 150);
  ctx.lineTo(1024, 290);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Crimson red shoulder & side energy streaks
  ctx.fillStyle = '#e11d2f';
  ctx.beginPath();
  ctx.moveTo(610, 0);
  ctx.lineTo(755, 0);
  ctx.lineTo(665, 195);
  ctx.lineTo(585, 155);
  ctx.closePath();
  ctx.fill();

  // Diagonal white sporty shoulder flash
  ctx.fillStyle = '#f8fafc';
  ctx.beginPath();
  ctx.moveTo(815, 0);
  ctx.lineTo(945, 0);
  ctx.lineTo(800, 180);
  ctx.lineTo(745, 145);
  ctx.closePath();
  ctx.fill();

  // Red horizontal micro-stripes near bottom hem (just like Photo 1!)
  ctx.fillStyle = '#dc2626';
  for (let y = 418; y < 488; y += 12) {
    ctx.fillRect(0, y, 1024, 5);
  }
  ctx.restore();

  // Red polo collar accent
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(0, 0, 1024, 24);
  ctx.fillStyle = '#f5be41';
  ctx.fillRect(0, 24, 1024, 6);

  // --- BACK (centered at x = 256 -> u = 0.25) ---
  ctx.save();
  ctx.translate(256, 0);

  // Red & white back accent chevron
  ctx.fillStyle = '#e11d2f';
  ctx.beginPath();
  ctx.moveTo(-170, 58);
  ctx.lineTo(0, 92);
  ctx.lineTo(170, 58);
  ctx.lineTo(170, 74);
  ctx.lineTo(0, 108);
  ctx.lineTo(-170, 74);
  ctx.closePath();
  ctx.fill();

  // "SIDDHI" lettering in bright white with gold edge
  ctx.fillStyle = '#ffffff';
  ctx.font = '900 68px "Outfit", "Avenir Next", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
  ctx.shadowBlur = 10;
  ctx.fillText(JOURNEY_CONFIG.jerseyBackText, 0, 152);

  // Big bold gold jersey number "10"
  ctx.fillStyle = '#ffd666';
  ctx.font = '900 162px "Outfit", "Avenir Next", system-ui, sans-serif';
  ctx.fillText(JOURNEY_CONFIG.jerseyNumber, 0, 294);

  // Mini bullseye emblem under number
  ctx.shadowBlur = 0;
  const rings = ['#ffffff', '#1e293b', '#38bdf8', '#ef4444', '#facc15'];
  rings.forEach((color, idx) => {
    ctx.beginPath();
    ctx.arc(0, 415, 25 - idx * 4.8, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.restore();

  // --- FRONT (centered at x = 768 -> u = 0.75) ---
  ctx.save();
  ctx.translate(768, 0);

  // Circular Archery Association Crest on left chest (just like Photo 1!)
  ctx.save();
  ctx.translate(72, 175);
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#1e3a8a';
  ctx.stroke();

  // Mini colorful target inside badge
  ['#0ea5e9', '#ef4444', '#facc15'].forEach((c, idx) => {
    ctx.beginPath();
    ctx.arc(0, 0, 26 - idx * 8, 0, Math.PI * 2);
    ctx.fillStyle = c;
    ctx.fill();
  });
  ctx.restore();

  // Front athletic label
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 30px "Outfit", "Avenir Next", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 6;
  ctx.fillText('MAHARASHTRA • IND', 0, 310);
  ctx.fillStyle = '#fde047';
  ctx.font = '800 24px "Outfit", "Avenir Next", system-ui, sans-serif';
  ctx.fillText('ARCHERY NATIONALS', 0, 348);
  ctx.restore();

  return toTexture(canvas);
}

/**
 * Authentic 10-ring World Archery Target Face texture (with realistic crisp scoring rings).
 */
export function createArcheryTargetTexture() {
  const { canvas, ctx } = makeCanvas(512, 512);
  const cx = 256;
  const cy = 256;

  // Paper cream backing
  ctx.fillStyle = '#f8f5ec';
  ctx.fillRect(0, 0, 512, 512);

  // Corner target pins
  ctx.fillStyle = '#94a3b8';
  [
    [28, 28],
    [484, 28],
    [28, 484],
    [484, 484],
  ].forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  const ringColors = [
    '#f8fafc', // 1 - White
    '#f8fafc', // 2 - White
    '#1e293b', // 3 - Black
    '#1e293b', // 4 - Black
    '#0ea5e9', // 5 - Blue
    '#0ea5e9', // 6 - Blue
    '#ef4444', // 7 - Red
    '#ef4444', // 8 - Red
    '#facc15', // 9 - Gold
    '#facc15', // 10 - Gold
  ];

  const maxR = 232;
  for (let i = 0; i < 10; i++) {
    const r = maxR * ((10 - i) / 10);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = ringColors[i];
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = i === 2 || i === 3 ? '#64748b' : '#1e293b';
    ctx.stroke();
  }

  // Inner X-ring + center cross
  ctx.beginPath();
  ctx.arc(cx, cy, maxR * 0.05, 0, Math.PI * 2);
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx - 5, cy);
  ctx.lineTo(cx + 5, cy);
  ctx.moveTo(cx, cy - 5);
  ctx.lineTo(cx, cy + 5);
  ctx.strokeStyle = '#78350f';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  return toTexture(canvas);
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  const lines = [];
  for (let n = 0; n < words.length; n++) {
    const testLine = line ? `${line} ${words[n]}` : words[n];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = words[n];
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((l, i) => ctx.fillText(l, x, startY + i * lineHeight));
}

/**
 * Interactive 3D Train Ticket FRONT texture (Mumbai -> Kolkata -> Assam + Winning Quote!)
 */
export function createTicketFrontTexture() {
  const { canvas, ctx } = makeCanvas(1280, 640);
  const t = JOURNEY_CONFIG.ticket;

  const bg = ctx.createLinearGradient(0, 0, 1280, 640);
  bg.addColorStop(0, '#fff9eb');
  bg.addColorStop(0.5, '#fef3d6');
  bg.addColorStop(1, '#fbe8bb');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1280, 640);

  // Subtle watermark bullseye
  ctx.save();
  ctx.globalAlpha = 0.08;
  [180, 145, 110, 75, 40].forEach((r, i) => {
    ctx.beginPath();
    ctx.arc(790, 340, r, 0, Math.PI * 2);
    ctx.strokeStyle = i >= 3 ? '#d97706' : '#1e3a8a';
    ctx.lineWidth = 14;
    ctx.stroke();
  });
  ctx.restore();

  // Royal Navy & Gold header bar
  const headerGrad = ctx.createLinearGradient(0, 0, 1280, 0);
  headerGrad.addColorStop(0, '#0f2049');
  headerGrad.addColorStop(0.65, '#1d3a78');
  headerGrad.addColorStop(1, '#b45309');
  ctx.fillStyle = headerGrad;
  ctx.fillRect(0, 0, 1280, 112);

  ctx.fillStyle = '#f5be41';
  ctx.fillRect(0, 112, 1280, 10);

  ctx.fillStyle = '#fde68a';
  ctx.font = '800 32px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`★  ${t.trainBadge}`, 48, 52);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 22px "Outfit", system-ui, sans-serif';
  ctx.fillText('INDIAN RAILWAYS • SPECIAL CHAMPION PASS', 48, 88);

  ctx.fillStyle = '#fffbeb';
  ctx.font = '900 30px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(t.seat, 1232, 62);
  ctx.fillStyle = '#fde68a';
  ctx.font = '700 18px "Outfit", system-ui, sans-serif';
  ctx.fillText(t.coach, 1232, 92);

  // Perforated stub line
  ctx.strokeStyle = '#c2934b';
  ctx.lineWidth = 4;
  ctx.setLineDash([12, 10]);
  ctx.beginPath();
  ctx.moveTo(952, 130);
  ctx.lineTo(952, 620);
  ctx.stroke();
  ctx.setLineDash([]);

  // Route
  ctx.textAlign = 'left';
  ctx.fillStyle = '#92400e';
  ctx.font = '700 20px "Outfit", system-ui, sans-serif';
  ctx.fillText('FROM', 52, 174);
  ctx.fillText('VIA', 368, 174);
  ctx.fillText('DESTINATION', 640, 174);

  ctx.fillStyle = '#0f2049';
  ctx.font = '900 58px "Outfit", system-ui, sans-serif';
  ctx.fillText(t.fromCity, 52, 236);
  ctx.fillStyle = '#1e40af';
  ctx.font = '800 44px "Outfit", system-ui, sans-serif';
  ctx.fillText(t.viaCity, 368, 232);
  ctx.fillStyle = '#b45309';
  ctx.font = '900 58px "Outfit", system-ui, sans-serif';
  ctx.fillText(t.toCity, 640, 236);

  ctx.fillStyle = '#475569';
  ctx.font = '700 22px "Outfit", system-ui, sans-serif';
  ctx.fillText(`${t.fromCode}  ━━━━━━▸`, 52, 272);
  ctx.fillText(`${t.viaCode}  ━━━━━▸`, 368, 272);
  ctx.fillText(`${t.toCode} • NATIONALS`, 640, 272);

  // Passenger metadata
  ctx.fillStyle = '#92400e';
  ctx.font = '700 18px "Outfit", system-ui, sans-serif';
  ctx.fillText('PASSENGER', 52, 326);
  ctx.fillText('EVENT', 350, 326);
  ctx.fillText('DEPARTURE', 640, 326);

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 32px "Outfit", system-ui, sans-serif';
  ctx.fillText(t.passenger, 52, 364);
  ctx.fillText('NATIONAL ARCHERY', 350, 364);
  ctx.fillText(t.departTime, 640, 364);

  // WINNING QUOTE BANNER printed on the ticket!
  ctx.fillStyle = '#10214a';
  ctx.beginPath();
  ctx.roundRect(48, 404, 868, 188, 20);
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#f5be41';
  ctx.stroke();

  ctx.fillStyle = '#facc15';
  ctx.font = '800 20px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('★  WINNING WISH FOR ASSAM NATIONALS  ★', 482, 442);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Georgia", serif';
  drawWrappedText(ctx, `“${t.winningQuote}”`, 482, 514, 804, 36);

  // Right stub: Gold target + barcode
  ctx.save();
  ctx.translate(1116, 265);
  const stubRings = ['#ffffff', '#1e293b', '#0ea5e9', '#ef4444', '#facc15'];
  stubRings.forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(0, 0, 86 - i * 16, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });
  ctx.fillStyle = '#0f2049';
  ctx.font = '900 22px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('10X', 0, 8);
  ctx.restore();

  ctx.fillStyle = '#0f2049';
  ctx.font = '800 22px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('AIM FOR GOLD', 1116, 392);

  let bx = 996;
  const barWidths = [6, 3, 9, 4, 3, 10, 4, 6, 3, 8, 5, 3, 9, 4, 6, 3, 11, 4, 5, 8, 4, 6, 9, 3];
  ctx.fillStyle = '#0f172a';
  barWidths.forEach((w, idx) => {
    if (idx % 2 === 0) ctx.fillRect(bx, 424, w, 126);
    bx += w + 4;
  });
  ctx.font = '600 18px monospace';
  ctx.fillText('SIDDHI-GOLD-ASSAM', 1116, 578);

  ctx.strokeStyle = '#d9a13b';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 1270, 630);

  return toTexture(canvas);
}

/**
 * Interactive 3D Train Ticket BACK texture
 */
export function createTicketBackTexture() {
  const { canvas, ctx } = makeCanvas(1280, 640);
  const t = JOURNEY_CONFIG.ticket;

  const bg = ctx.createLinearGradient(0, 0, 1280, 640);
  bg.addColorStop(0, '#0f1e42');
  bg.addColorStop(0.5, '#193268');
  bg.addColorStop(1, '#0f1e42');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1280, 640);

  ctx.strokeStyle = '#f5be41';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 1232, 592);
  ctx.lineWidth = 2;
  ctx.strokeRect(40, 40, 1200, 560);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fde68a';
  ctx.font = '800 32px "Outfit", system-ui, sans-serif';
  ctx.fillText('★  SIDDHI’S ROAD TO NATIONALS  ★', 640, 130);

  ctx.strokeStyle = '#f5be41';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(260, 240);
  ctx.lineTo(1020, 240);
  ctx.stroke();

  const stops = [
    { x: 260, label: 'MUMBAI', sub: 'State Champion' },
    { x: 640, label: 'KOLKATA', sub: 'Howrah Crossing' },
    { x: 1020, label: 'ASSAM', sub: 'National Gold!' },
  ];
  stops.forEach((s) => {
    ctx.beginPath();
    ctx.arc(s.x, 240, 22, 0, Math.PI * 2);
    ctx.fillStyle = '#facc15';
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = '#0f1e42';
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '800 28px "Outfit", system-ui, sans-serif';
    ctx.fillText(s.label, s.x, 298);
    ctx.fillStyle = '#fcd34d';
    ctx.font = '600 20px "Outfit", system-ui, sans-serif';
    ctx.fillText(s.sub, s.x, 330);
  });

  ctx.fillStyle = '#fffbeb';
  ctx.font = 'italic 600 32px "Georgia", serif';
  drawWrappedText(ctx, `“${t.backNote}”`, 640, 448, 960, 44);

  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 22px "Outfit", system-ui, sans-serif';
  ctx.fillText('TAP START JOURNEY TO BOARD THE TRAIN!', 640, 548);

  return toTexture(canvas);
}

/**
 * Stylized banner / 3D quote signboard texture
 */
export function createSignboardTexture(title, quote, accent = '#f5be41', bgTop = '#12244d') {
  const { canvas, ctx } = makeCanvas(768, 320);

  const grad = ctx.createLinearGradient(0, 0, 0, 320);
  grad.addColorStop(0, bgTop);
  grad.addColorStop(1, '#09132b');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.roundRect(10, 10, 748, 300, 32);
  ctx.fill();

  ctx.strokeStyle = accent;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.roundRect(14, 14, 740, 292, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = '800 34px "Outfit", system-ui, sans-serif';
  ctx.fillText(`★  ${title}  ★`, 384, 92);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 44px "Outfit", system-ui, sans-serif';
  drawWrappedText(ctx, quote, 384, 200, 660, 54);

  return toTexture(canvas);
}

/**
 * Stylized LHB Indian Railways Express Coach side livery
 */
export function createCoachTexture(label = 'MUMBAI • KOLKATA • ASSAM') {
  const { canvas, ctx } = makeCanvas(1024, 384);

  ctx.fillStyle = '#c82333';
  ctx.fillRect(0, 0, 1024, 384);

  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(0, 92, 1024, 142);

  ctx.fillStyle = '#f5be41';
  ctx.fillRect(0, 82, 1024, 12);
  ctx.fillRect(0, 234, 1024, 12);

  ctx.fillStyle = '#273449';
  ctx.fillRect(0, 324, 1024, 60);

  for (let i = 0; i < 6; i++) {
    const wx = 84 + i * 148;
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(wx - 4, 112, 110, 96, 14);
    ctx.fill();

    const wGrad = ctx.createLinearGradient(wx, 116, wx, 204);
    wGrad.addColorStop(0, '#fff7cc');
    wGrad.addColorStop(0.6, '#fde088');
    wGrad.addColorStop(1, '#f59e0b');
    ctx.fillStyle = wGrad;
    ctx.beginPath();
    ctx.roundRect(wx, 116, 102, 88, 11);
    ctx.fill();

    ctx.fillStyle = 'rgba(30, 58, 138, 0.25)';
    ctx.fillRect(wx, 116, 22, 88);
    ctx.fillRect(wx + 80, 116, 22, 88);
  }

  ctx.fillStyle = '#0f2049';
  ctx.beginPath();
  ctx.roundRect(262, 260, 500, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#fde68a';
  ctx.font = '800 22px "Outfit", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, 512, 290);

  return toTexture(canvas);
}

/**
 * Stylized painterly grass texture (warm Pixar miniature lawn)
 */
export function createGrassTexture(baseHex = '#5ca94e', darkHex = '#488d3e', stripeHex = '#68b858') {
  const { canvas, ctx } = makeCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = stripeHex;
  for (let i = 0; i < 8; i += 2) {
    ctx.fillRect(i * 64, 0, 64, 512);
  }

  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,220,0.08)' : darkHex;
    ctx.globalAlpha = 0.22;
    ctx.fillRect(x, y, 3, 7);
  }
  ctx.globalAlpha = 1;

  return toTexture(canvas, 4, 4);
}
