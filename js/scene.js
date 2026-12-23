// Illustrations: the city above ground and one buried object per job.
import { esc } from './escape.js';

/** Skyline of Bogotá. Each .scene-layer sinks by --d while scrolling (see css/hero.css). */
export function cityMarkup() {
  // Fixed seed: the buildings look the same on every visit
  let seed = 7;
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const tower=(x,w,h,c,s)=>{let o=`<rect x="${x}" y="${520-h}" width="${w}" height="${h+40}" fill="${c}"/><rect x="${x+w*.66}" y="${520-h}" width="${w*.34}" height="${h+40}" fill="${s}"/>`;for(let y=520-h+14;y<505;y+=19)for(let X=x+8;X<x+w-10;X+=15)if(R()>.42)o+=`<rect x="${X}" y="${y}" width="7" height="9" fill="${R()>.35?'#ffe08a':'#ffffff44'}"/>`;return o};
  const row=(gap,lo,hi,cs)=>{let o='',x=-20;while(x<1400){const w=46+R()*50,k=cs[Math.floor(R()*cs.length)];o+=tower(x,w,lo+R()*(hi-lo),k[0],k[1]);x+=w+R()*gap}return o};
  return `<defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#d9818c"/><stop offset="1" stop-color="#f3b09a"/></linearGradient><linearGradient id="h2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2f6f6d"/><stop offset="1" stop-color="#5b9a83"/></linearGradient></defs>
<g class="scene-layer" style="--d:230px"><circle cx="830" cy="205" r="74" fill="#fff3d0"/></g>
<g class="scene-layer" style="--d:130px"><path d="M0 300C130 230 210 250 330 190S560 250 690 210 900 260 1010 180 1240 160 1400 220V560H0Z" fill="url(#h1)"/></g>
<g class="scene-layer" style="--d:80px"><path d="M0 380C120 330 220 350 340 300S560 330 680 300C800 268 900 230 1000 150 1040 118 1075 112 1110 124 1190 160 1270 250 1400 270V560H0Z" fill="url(#h2)"/><path d="M1110 124C1190 160 1270 250 1400 270V560H1190C1220 420 1180 250 1110 124Z" fill="#245957"/>
<path d="M700 470L1060 126" stroke="#33203c" stroke-width="2"/><g class="cabin"><path d="M955 226V236" stroke="#33203c" stroke-width="2"/><rect x="940" y="235" width="30" height="21" rx="5" fill="#d93f3f"/><rect x="945" y="239" width="20" height="8" rx="2" fill="#ffe3bd"/></g>
<path d="M1056 128V98H1072V74L1080 58 1088 74V98H1122V128Z" fill="#fff"/><path d="M1096 98H1122V128H1096Z" fill="#dcd3dd"/><path d="M1075 128V114a5 5 0 0 1 10 0V128Z" fill="#33203c"/></g>
<g class="scene-layer" style="--d:36px">${row(26,60,165,[['#8f4a5b','#74394b'],['#a85a5a','#8a4550']])}</g><g class="scene-layer" style="--d:0px">${row(60,30,115,[['#c4513f','#a03c34'],['#4a2c50','#38203f'],['#e07a4f','#bd5d3c']])}<rect y="516" width="1400" height="50" fill="#33203c"/></g>`;
}

const pipe=(d,c,w=16,f=1)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`+(f?`<path class="flow" d="${d}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 38"/>`:'');

const DRAW = {
  countries: (labels) => `<g>${labels.slice(1, 7).map((n,i)=>{const y=20+i*42;return pipe(`M20 125H150V${y}H262`,'#e8894f',14)+`<circle cx="268" cy="${y}" r="12" fill="#f3bd6b"/><text x="292" y="${y+6}" fill="#fff">${esc(n)}</text>`}).join('')}<circle cx="60" cy="125" r="34" fill="#f3bd6b"/><circle cx="60" cy="125" r="34" fill="none" stroke="#e8894f" stroke-width="7"/><text x="60" y="131" text-anchor="middle" fill="#33203c">${esc(labels[0] ?? '')}</text></g>`,
  bus: (labels) => `<g>${pipe('M90 60V130','#f3bd6b',14)+pipe('M365 60V130','#f3bd6b',14)+pipe('M225 200V130','#f3bd6b',14)+pipe('M-6 130H466','#f3bd6b',34,0)}<path class="flow" d="M-6 146H466" stroke="#c4513f" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 38"/><text x="225" y="134" text-anchor="middle" fill="#33203c">${esc(labels[0] ?? '')}</text>${[[25, 10, labels[1]], [295, 10, labels[2]], [155, 192, labels[3]]].map(([x,y,n])=>`<rect x="${x}" y="${y}" width="140" height="54" rx="12" fill="#33203c"/><rect x="${x+8}" y="${y+8}" width="124" height="5" rx="2" fill="#ffffff33"/><text x="${x+70}" y="${y+36}" text-anchor="middle" fill="#fff">${esc(n ?? '')}</text>`).join('')}</g>`,
  vault: () => `<g><rect x="125" y="20" width="210" height="205" rx="18" fill="#33203c"/><rect x="143" y="38" width="174" height="169" rx="10" fill="#5a2f4e"/><path d="M317 38V207H230Z" fill="#4a2541"/><rect x="116" y="58" width="16" height="36" rx="5" fill="#f3bd6b"/><rect x="116" y="150" width="16" height="36" rx="5" fill="#f3bd6b"/><circle cx="230" cy="122" r="50" fill="#f3bd6b"/><circle cx="230" cy="122" r="34" fill="#33203c"/><path d="M230 80V164M188 122H272M200 92L260 152M260 92L200 152" stroke="#ffe3bd" stroke-width="7" stroke-linecap="round"/><circle cx="230" cy="122" r="12" fill="#f3bd6b"/></g>`,
  sprout: () => `<g><path d="M230 150C226 110 232 70 230 30" stroke="#2f6f6d" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M230 70C180 74 150 44 146 8 196 6 228 30 230 70Z" fill="#2f6f6d"/><path d="M230 46C234 6 270-14 312-10 312 30 276 54 230 46Z" fill="#245957"/><ellipse cx="230" cy="160" rx="40" ry="30" fill="#5a2f4e"/><path d="M230 130a40 30 0 0 1 0 60Z" fill="#43223a"/><path d="M212 184C190 210 150 206 110 232M230 190C226 214 236 230 226 256M248 184C270 206 300 204 350 236M190 204C176 220 170 226 168 246M284 206C292 222 300 230 298 250" stroke="#5a2f4e" stroke-width="7" fill="none" stroke-linecap="round"/></g>`,
  truck: () => `<g><rect x="60" y="60" width="210" height="120" rx="10" fill="#c4513f"/><path d="M60 140H270V170a10 10 0 0 1-10 10H70a10 10 0 0 1-10-10Z" fill="#a03c34"/><path d="M95 60V140M130 60V140M165 60V140M200 60V140M235 60V140" stroke="#a03c34" stroke-width="5"/><path d="M280 92H340C352 92 358 98 364 108L388 146V180H280Z" fill="#33203c"/><path d="M302 108H336C342 108 346 111 349 116L364 142H302Z" fill="#ffe3bd"/><rect x="50" y="176" width="344" height="12" rx="6" fill="#33203c"/>${[112,212,336].map(x=>`<circle cx="${x}" cy="192" r="30" fill="#33203c"/><circle cx="${x}" cy="192" r="13" fill="#e8894f"/>`).join('')}</g>`,
  monitor: () => `<g><rect x="90" y="24" width="280" height="176" rx="18" fill="#1d2b3a"/><rect x="106" y="40" width="248" height="130" rx="8" fill="#123f3f"/><path d="M106 110H170L186 84 206 146 226 62 246 128 258 110H354" fill="none" stroke="#f3bd6b" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="342" cy="185" r="6" fill="#ff9e80"/><rect x="200" y="200" width="60" height="22" fill="#1d2b3a"/><rect x="160" y="218" width="140" height="14" rx="7" fill="#1d2b3a"/></g>`,
  stone: () => `<g><path d="M96 190L122 96 196 44 300 58 366 128 350 200 250 232 140 226Z" fill="#33203c"/><path d="M300 58L366 128 350 200 250 232 262 132Z" fill="#241630"/><path d="M122 96L196 44 300 58 262 132 170 146Z" fill="#5a4366"/></g>`,
};

export const OBJECTS = Object.keys(DRAW);

/** SVG content for a 460x274 viewBox. Unknown names get a plain stone. */
export function objectMarkup(name, labels = []) {
  return (Object.hasOwn(DRAW, name) ? DRAW[name] : DRAW.stone)(labels);
}
