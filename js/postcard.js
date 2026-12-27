// A real, client-side generated shareable postcard (Canvas -> PNG
// download). No backend needed for this — it's just drawing the
// player's actual result data onto a canvas and offering it as a
// file via an <a download> link.

const W = 640, H = 860;

const PALETTE = {
  cream: '#FFF7E9',
  creamDeep: '#F7E9D2',
  border: '#E7D4B3',
  ink: '#3D4951',
  inkSoft: '#6E7B83',
  coral: '#E9A9A0',
  butter: '#F5D98D',
  sage: '#AFC8A6',
  lilac: '#C7B4D9',
  sky: '#9CCFE0'
};

function drawAwning(ctx, x, y, w, h){
  const stripeW = 26;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x, y);
  for (let sx = -h; sx < w + h; sx += stripeW * 2){
    ctx.beginPath();
    ctx.moveTo(sx, h);
    ctx.lineTo(sx + h, 0);
    ctx.lineTo(sx + h + stripeW, 0);
    ctx.lineTo(sx + stripeW, h);
    ctx.closePath();
    ctx.fillStyle = PALETTE.coral;
    ctx.fill();
  }
  ctx.restore();
}

function drawSkylineMotif(ctx, cx, baseY, accent){
  const buildings = [
    { w:60, h:70, color:accent },
    { w:46, h:96, color:PALETTE.sky },
    { w:70, h:58, color:PALETTE.sage },
    { w:50, h:84, color:PALETTE.lilac },
    { w:56, h:66, color:accent }
  ];
  let totalW = buildings.reduce((s,b)=>s+b.w+10,0) - 10;
  let x = cx - totalW/2;
  buildings.forEach(b => {
    ctx.fillStyle = b.color;
    roundRectTop(ctx, x, baseY - b.h, b.w, b.h, 10);
    ctx.fill();
    x += b.w + 10;
  });
}
function roundRectTop(ctx, x, y, w, h, r){
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
}

export async function renderPostcard({ score, standingName, destination, blurb, dateLabel }){
  try{ await document.fonts.ready; }catch(e){}

  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');

  // background
  ctx.fillStyle = PALETTE.cream;
  ctx.fillRect(0, 0, W, H);

  // border frame
  ctx.strokeStyle = PALETTE.border;
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // candy-stripe awning header, echoing the gameplay card
  drawAwning(ctx, 34, 34, W - 68, 40);

  ctx.textAlign = 'center';

  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 36px Quicksand, sans-serif';
  ctx.fillText('BRANDILLION', W/2, 130);

  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '700 13px "Nunito Sans", sans-serif';
  ctx.fillText('A LITTLE TOWN. A LOT TO DISCOVER.', W/2, 156);

  ctx.fillStyle = PALETTE.coral;
  ctx.font = '700 13px "Nunito Sans", sans-serif';
  ctx.fillText("TODAY'S ADVENTURE · " + (dateLabel || ''), W/2, 196);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 72px "Space Mono", monospace';
  ctx.fillText(String(score), W/2, 280);
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '700 13px "Nunito Sans", sans-serif';
  ctx.fillText('POINTS EARNED', W/2, 304);

  // skyline motif
  drawSkylineMotif(ctx, W/2, 470, PALETTE.butter);
  ctx.fillStyle = PALETTE.creamDeep;
  ctx.fillRect(34, 468, W - 68, 6);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = '700 26px Quicksand, sans-serif';
  wrapText(ctx, 'YOU ARE A ' + (standingName || '').toUpperCase() + '.', W/2, 540, W - 100, 32);

  ctx.fillStyle = PALETTE.coral;
  ctx.font = '700 15px "Nunito Sans", sans-serif';
  ctx.fillText('DESTINATION: ' + (destination || '').toUpperCase(), W/2, 598);

  ctx.fillStyle = PALETTE.inkSoft;
  ctx.font = '400 14px "Nunito Sans", sans-serif';
  wrapText(ctx, blurb || '', W/2, 640, W - 140, 20);

  ctx.fillStyle = PALETTE.border;
  ctx.font = '700 11px "Space Mono", monospace';
  ctx.fillText('BRANDILLION.LOCAL', W/2, H - 40);

  return canvas;
}

function wrapText(ctx, text, cx, y, maxWidth, lineHeight){
  const words = String(text).split(' ');
  let line = '';
  let lines = [];
  for (const word of words){
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line){
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((l, i) => ctx.fillText(l, cx, startY + i * lineHeight));
}

export function downloadCanvas(canvas, filename){
  canvas.toBlob(blob => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename || 'brandillion-postcard.png';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }, 'image/png');
}
