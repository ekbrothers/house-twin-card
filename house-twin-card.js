var fu=`:host {
  display: block;
  container: card / inline-size;
  height: 100%;
  --ink: var(--primary-text-color, #212121);
  --soft: var(--secondary-text-color, #727272);
  --line: var(--divider-color, #dadada);
  --paper: var(--card-background-color, #fff);
  --accent: var(--primary-color, #03a9f4);
}
ha-card {
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: var(--house-twin-height, 100%);
  min-height: 320px;
  overflow: hidden;
  color: var(--ink);
}
.stage {
  position: relative;
  flex: 1 1 480px;
  min-height: 0;
  overflow: hidden;
  touch-action: none;
}
/* the whole plan lets a finger scroll the dashboard; zoomed in, the finger moves the plan */
.stage:has(> svg) {
  touch-action: pan-y;
}
.stage.zoomed {
  touch-action: none;
  cursor: grab;
}
.stage > svg {
  transform-origin: 0 0;
}
.zoom {
  position: absolute;
  left: 12px;
  bottom: 24px;
  display: grid;
  overflow: hidden;
  border-radius: 22px;
  background: var(--paper);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
}
.zoom button {
  width: 44px;
  padding: 0;
  border-left: 0;
  font-size: 1.375rem;
}
.zoom button + button {
  border-left: 0;
  border-top: 1px solid var(--line);
}
.zoom button:disabled {
  color: var(--soft);
  opacity: 0.5;
  cursor: default;
}
.tap {
  cursor: pointer;
  outline: none;
}
.tap rect {
  fill: transparent;
}
.tap.on rect {
  fill: rgb(255 194 61 / 0.16);
}
@media (hover: hover) {
  .tap:hover rect {
    fill: color-mix(in srgb, var(--accent) 14%, transparent);
  }
}
.tap:focus-visible rect {
  stroke: var(--ink);
  stroke-width: 0.3;
}
.tap circle {
  fill: var(--paper);
  stroke: var(--soft);
  stroke-width: 0.1;
}
.tap.on circle {
  fill: #ffc23d;
  stroke: #b87a00;
}
canvas,
.stage > svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
.icon {
  display: block;
  flex: none;
  width: 24px;
  height: 24px;
  fill: currentColor;
}
canvas {
  cursor: grab;
}
.stage > svg {
  box-sizing: border-box;
  padding: 68px 12px 12px; /* clear of the controls at the top */
}
.names {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}
.names > div {
  position: absolute;
  left: 0;
  top: 0;
}
.names span,
.names button {
  display: block;
  min-height: 0;
  padding: 1px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, var(--paper) 86%, transparent);
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1.35;
  text-align: center;
  white-space: nowrap;
}
.names button {
  position: relative;
  padding: 3px 8px;
  border: 1px solid var(--line);
  pointer-events: auto;
}
/* a larger area to tap than is seen */
.names button::after {
  content: '';
  position: absolute;
  inset: -8px -4px;
}
.names small {
  display: block;
  font-size: 0.8125rem;
  font-weight: 400;
  white-space: pre;
  font-variant-numeric: tabular-nums;
}
.bulb {
  display: inline-block;
  width: 9px;
  height: 9px;
  margin-right: 5px;
  border: 1px solid var(--soft);
  border-radius: 50%;
}
.bulb.on {
  border-color: #b87a00;
  background: #ffc23d;
}
.lamp-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  min-height: 48px;
  padding: 0;
  border-top: 1px solid var(--line);
  text-align: left;
}
#panel-room p {
  color: var(--error-color, #b3261e);
}
.state {
  color: var(--soft);
  white-space: nowrap;
}
button .state {
  min-width: 34px;
  padding: 3px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  text-align: center;
}
button .state.on {
  border-color: #b87a00;
  background: #ffc23d;
  color: #2b1d00;
}
/* Controls lie over the picture, in its corners. */
.outer,
.corner {
  position: absolute;
  top: 12px;
  z-index: 1;
}
.outer {
  left: 12px;
  border-radius: 22px;
  background: var(--paper);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
  font-variant-numeric: tabular-nums;
}
.outer button {
  display: flex;
  align-items: center;
  gap: 6px;
}
.outer button:disabled {
  cursor: default;
}
.outer b {
  font-weight: 600;
  white-space: pre;
}
.outer .icon {
  width: 18px;
  height: 18px;
}
.outer [aria-expanded='true'] .icon {
  rotate: 180deg;
}
.places {
  margin: 0;
  padding: 0 14px 10px;
}
.places div {
  display: flex;
  gap: 6px;
  min-height: 28px;
  align-items: center;
}
.places dt {
  flex: 1;
}
.places dd {
  margin: 0;
  font-weight: 600;
}
.corner {
  right: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}
.corner .set {
  border: 0;
  border-radius: 22px;
  background: var(--paper);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
}
.levels {
  flex-direction: column;
}
.levels button + button {
  border-left: 0;
  border-top: 1px solid var(--line);
}
.bar {
  display: flex;
  justify-content: space-around;
  position: relative;
  z-index: 1;
  background: var(--paper);
  box-shadow: 0 -1px 4px rgb(0 0 0 / 0.15);
}
.bar button {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  min-height: 60px;
  padding: 0 4px;
  border: 0;
  color: var(--soft);
  font-size: 0.8125rem;
}
.bar button[aria-expanded='true'],
.bar button.picked {
  color: var(--ink);
  font-weight: 600;
}
.bar button[aria-expanded='true'] .icon,
.bar button.picked .icon {
  color: var(--accent);
}
.set {
  display: flex;
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
}
/* On a phone the open panel lies under the picture; with more width it stands beside it. */
.panel {
  box-sizing: border-box;
  flex: none;
  display: flex;
  flex-direction: column;
  max-height: min(46%, 300px);
  padding-top: 4px;
  position: relative;
  z-index: 1;
  margin-top: -16px;
  border-radius: 16px 16px 0 0;
  background: var(--paper);
  box-shadow: 0 -1px 4px rgb(0 0 0 / 0.2);
}
.content {
  flex: 0 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 16px 12px;
}
.panel header {
  flex: none;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.panel h2 {
  margin: 0;
  font-size: 1.0625rem;
  font-weight: 600;
}
.panel .close {
  margin-right: -10px;
  padding: 0 10px;
}
.sides {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.sides button {
  border: 1px solid var(--line);
  border-radius: 8px;
}
@container card (min-width: 600px) {
  .beside {
    padding-right: 320px;
  }
  .beside .corner {
    right: 332px;
  }
  .panel {
    position: absolute;
    inset: 0 0 0 auto;
    width: 320px;
    max-height: none;
    margin: 0;
    border-radius: 0;
    box-shadow: -1px 0 4px rgb(0 0 0 / 0.2);
  }
  .bar {
    position: absolute;
    left: 50%;
    bottom: 12px;
    translate: -50% 0;
    padding: 0 8px;
    border-radius: 28px;
    box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
  }
  .beside .bar {
    left: calc(50% - 160px);
  }
  .bar button {
    flex-direction: row;
    gap: 8px;
    min-height: 52px;
    padding: 0 14px;
    font-size: 0.875rem;
    white-space: nowrap;
  }
  .stage > svg {
    padding: 12px 12px 76px;
  }
}
button {
  min-height: 44px;
  padding: 0 13px;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}
.now {
  border: 1px solid var(--line);
  border-radius: 8px;
}
.now:disabled {
  opacity: 0.45;
  cursor: default;
}
[hidden] {
  display: none !important;
}
.seasons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
}
.seasons button {
  padding: 0 9px;
}
.panel label {
  display: grid;
  grid-template-columns: 3em 1fr 5em;
  align-items: center;
  gap: 8px;
}
.panel input {
  height: 40px;
  margin: 0;
  min-width: 0;
  accent-color: var(--accent);
}
.panel output {
  text-align: right;
  font-variant-numeric: tabular-nums;
}
.panel p {
  margin: 0;
  color: var(--soft);
  font-size: 0.875em;
}
.back {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: -10px;
  padding: 0 12px 0 4px;
  font-weight: 600;
}
.systems h3 {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 2px 2px 6px;
  font-size: 1.0625rem;
  font-weight: 600;
}
.system {
  display: flex;
  align-items: center;
}
.system + .system {
  border-top: 1px solid var(--line);
}
.system .part {
  flex: 1;
}
.switch {
  flex: none;
  width: 60px;
  padding: 0 8px;
}
.system .switch {
  border-left: 0;
}
.switch::before {
  content: '';
  display: block;
  box-sizing: border-box;
  width: 44px;
  height: 26px;
  border: 3px solid var(--soft);
  border-radius: 13px;
  background: radial-gradient(circle at 10px 10px, var(--paper) 9px, transparent 9.5px) var(--soft);
}
.switch[aria-checked='true']::before {
  border-color: var(--accent);
  background: radial-gradient(circle at 28px 10px, var(--paper) 9px, transparent 9.5px) var(--accent);
}
.swatch {
  display: inline-block;
  flex: none;
  width: 12px;
  height: 12px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--system);
}
.systems ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.systems li + li {
  border-top: 1px solid var(--line);
}
.systems .part {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  min-height: 48px;
  padding: 4px 2px;
  text-align: left;
}
.part small {
  display: block;
  color: var(--soft);
  font-size: 0.875em;
}
.unplaced .swatch {
  box-sizing: border-box;
  border: 2px solid var(--system);
  background: none;
}
.names .tag {
  border-left: 5px solid var(--system);
}
.faded > :not(.marks) {
  opacity: 0.35;
}
.mark {
  stroke: var(--paper);
  stroke-width: 0.12;
}
.mark-name {
  fill: var(--ink);
  stroke: var(--paper);
  stroke-width: 0.25;
  paint-order: stroke;
  font-weight: 600;
  text-anchor: middle;
}
button + button {
  border-left: 1px solid var(--line);
}
button[aria-pressed='true'] {
  background: var(--accent);
  color: var(--text-primary-color, #fff);
}
button:focus-visible,
input:focus-visible {
  outline: 3px solid var(--ink);
  outline-offset: -3px;
}
rect {
  shape-rendering: crispEdges;
}
.wall {
  fill: color-mix(in srgb, var(--ink) 80%, var(--paper));
}
.room,
.door,
.stairs {
  fill: var(--paper);
}
.outdoor {
  fill: color-mix(in srgb, #5f9a4a 16%, var(--paper));
  stroke: var(--line);
  stroke-width: 0.06;
}
.under {
  fill: none;
  stroke: var(--soft);
  stroke-width: 0.06;
  stroke-dasharray: 0.3 0.2;
}
.window {
  fill: #7fb2d6;
}
.tread {
  stroke: var(--soft);
  stroke-width: 0.05;
}
.fixture {
  fill: color-mix(in srgb, var(--ink) 12%, var(--paper));
  stroke: var(--soft);
  stroke-width: 0.05;
}
.lamp {
  fill: var(--paper);
  stroke: var(--soft);
  stroke-width: 0.08;
}
.label {
  fill: var(--ink);
  font-weight: 500;
  text-anchor: middle;
  paint-order: stroke;
  stroke: var(--paper);
  stroke-width: 0.15;
}
.reading {
  font-weight: 400;
  white-space: pre;
}
.small {
  font-weight: 400;
  stroke: none;
}
/* The blueprint keeps its own colors in light and dark themes. */
.stage > svg.blueprint {
  --ink: #fff;
  --paper: #17436f;
  --soft: #a9c3de;
  background: var(--paper);
}
.blueprint :is(rect, path, circle) {
  fill: none;
  stroke: var(--ink);
  stroke-width: 0.05;
}
.blueprint .bp-line {
  stroke-width: 0.16;
}
.blueprint .bp-wall {
  fill: #8fadcc;
  stroke: none;
}
.blueprint .bp-room {
  fill: var(--paper);
  stroke: none;
}
.blueprint :is(.bp-thin, .bp-size, .bp-glass) {
  stroke: var(--soft);
}
.blueprint .bp-glass {
  stroke: var(--ink);
}
.blueprint .bp-solid {
  fill: var(--paper);
  stroke-width: 0.08;
}
.blueprint .bp-jamb {
  stroke-width: 0.09;
}
.blueprint .bp-outdoor {
  stroke: var(--soft);
  stroke-dasharray: 0.5 0.3;
}
.blueprint .bp-under {
  stroke-dasharray: 0.3 0.2;
}
.blueprint .bp-frame {
  stroke-width: 0.12;
}
.blueprint .bp-ruler {
  fill: var(--ink);
}
.bp-text {
  fill: var(--ink);
  stroke: var(--paper);
  stroke-width: 0.16;
  paint-order: stroke;
  text-anchor: middle;
  white-space: pre;
}
.bp-start {
  text-anchor: start;
}
.bp-name {
  font-weight: 600;
}
.bp-soft {
  fill: var(--soft);
}
.bp-measured {
  fill: #8df0a8;
  font-weight: 600;
}
.bp-estimated {
  fill: #ffc58a;
}
/* on a narrow phone the outside reading and the three views share one line */
@container card (max-width: 400px) {
  .outer button {
    padding: 0 9px 0 12px;
    gap: 4px;
    font-size: 0.875rem;
  }
  .modes button {
    padding: 0 9px;
  }
}
`;var qp=({from:i,to:t},e)=>i&&t&&i>t?e>=i||e<=t:(!i||e>=i)&&(!t||e<=t);function Yp(i,t,e){return!i||qp(i,t)&&(!i.switch||e(i.switch))}function pu(i,t,e){let n=new Map(i.structure.floors.flatMap(s=>s.rooms.map(r=>[r.id,{r,floor:s.id}])));return i.items.flatMap(s=>{let r=n.get(s.on);if(!r||!s.spots?.length||!Yp(s.show,t,e))return[];let[o,a]=r.r.rect;return[{...s,floor:r.floor,outdoor:r.r.kind==="outdoor",spots:s.spots.map(([l,c])=>[o+l,a+c])}]})}var ho=i=>!i.outdoor&&i.type!=="utility_box",es=i=>i.spots.map(([t,e])=>ho(i)?[t+(i.size?.width??0)/2,e+(i.size?.depth??0)/2]:[t,e]),mu=["spotlight","ceiling_light","string_lights","radio","scale"];function gu(i,t){return t.filter(e=>e.floor===i.id&&mu.includes(e.type)).map(({id:e,spots:n,size:s})=>({id:e,at:n.map(([r,o])=>[r+(s?.width??0)/2,o+(s?.depth??0)/2])}))}function uo(i,t){return t.filter(e=>e.floor===i.id&&ho(e)&&!mu.includes(e.type)&&e.size?.width&&e.size.depth).flatMap(e=>e.spots.map(([n,s])=>({name:e.name,rect:[n,s,e.size.width,e.size.depth]})))}function Yl({areas:i={}},{entities:t={},devices:e={}},n){let s=new Map;for(let[r,o]of Object.entries(t)){if(!o||!r.startsWith(`${n}.`))continue;let a=o.area_id??(o.device_id?e[o.device_id]?.area_id:void 0);a&&s.set(a,[...s.get(a)??[],r])}return new Map(Object.entries(i).map(([r,o])=>[r,s.get(o)??[]]))}function Zp(i,t){let{add:e={},ignore:n=[]}=i.lights??{},s=Yl(i,t,"light");for(let[r,o]of Object.entries(e))s.set(r,[...s.get(r)??[],...o]);return new Map([...s].map(([r,o])=>[r,[...new Set(o)].filter(a=>!n.includes(a))]))}var Pi=({level:i,accent:t})=>(.35+.65*Math.sqrt(i))*(t?.08:1),Kp=[255,190,120];function _u(i){let t=0,e=0,n=[0,0,0];for(let s of i){if(s?.state!=="on")continue;let{brightness:r,rgb_color:o}=s.attributes??{},a=typeof r=="number"?Math.min(1,Math.max(.01,r/255)):1,l=Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)?o:Kp;t=Math.max(t,a),e+=a,l.forEach((c,h)=>n[h]+=c*a)}return e?{level:t,color:n.map(s=>Math.round(s/e))}:void 0}function Jp(i,t,e=[]){let n=o=>_u(i.filter(a=>e.includes(a)===o).map(a=>t[a])),s=n(!1);if(s)return s;let r=n(!0);return r&&{...r,accent:!0}}function $p(i,t,e){let n=(i.a+i.b)/2,s=.5,o={front:[n,s],recess:[n,t.hallY+s],recess_side:[t.recessX+s,n],left:[s,n],right:[t.W-s,n],back:[n,(i.level==="second"?t.back2:t.back1)-s]}[i.wall];if(!o)return;let a;for(let l of e.find(c=>c.id===i.level)?.rooms??[]){if(l.kind!=="room")continue;let[c,h,p,d]=l.rect,f=Math.hypot(Math.max(c-o[0],0,o[0]-c-p),Math.max(h-o[1],0,o[1]-h-d));(!a||f<a.far)&&(a={id:l.id,far:f})}return a?.id}var ns={rooms:new Map,windows:new Map,lamps:new Map};function xu(i,t){return new Map(i.flatMap(({id:e,entities:n})=>{let s=_u((n??[]).map(r=>t[r]));return s?[[e,s]]:[]}))}var fo=class{rooms;links;lights=new Map;entities;devices;constructor(t){let{outside:e,floors:n}=t.structure;this.links=t.links??{},this.rooms=e.openings.flatMap(s=>{let r=$p(s,e,n);return r?[[s.id,r]]:[]})}now({entities:t,devices:e,states:n}){(!this.lights.size||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.lights=Zp(this.links,{entities:t,devices:e}));let s=new Map;for(let[o,a]of this.lights){let l=Jp(a,n,this.links.lights?.accent);l&&s.set(o,l)}let r=new Map(this.rooms.flatMap(([o,a])=>s.has(a)?[[o,s.get(a)]]:[]));return{rooms:s,windows:r}}lightsIn(t,e){return(this.lights.get(t)??[]).filter(n=>e[n]&&!this.entities?.[n]?.hidden).map(n=>{let{state:s,attributes:r}=e[n],o=s==="on"||s==="off";return{id:n,name:String(r?.friendly_name??n),on:s==="on",works:o}})}};var Ln="http://www.w3.org/2000/svg",yu=new WeakMap,po=.2;function $s(i,t,e){let n=i.split(" "),s={lines:[i],size:0};for(let r=1;r<=Math.min(3,n.length);r++){let o=i.length/r,a=[""];for(let h of n){let p=a[a.length-1];p&&a.length<r&&(p+" "+h).length>o+1?a.push(h):a[a.length-1]=p?p+" "+h:h}let l=Math.max(...a.map(h=>h.length)),c=Math.min(1.1,t*.9/(l*.56),e*.9/(a.length*1.15));c>s.size+.01&&(s={lines:a,size:c})}return s}function Zl(i){let t=[];for(let{rect:e,open:n}of i.openings){if(!n)continue;let[s,r,o,a]=e;for(let{rect:l,kind:c}of i.rooms){if(c!=="under")continue;let[h,p,d,f]=[Math.max(s,l[0]),Math.min(s+o,l[0]+l[2]),Math.max(r,l[1]),Math.min(r+a,l[1]+l[3])];o>a&&p>h&&f>d-.01&&t.push([h,r,p-h,a]),a>o&&f>d&&p>h-.01&&t.push([s,d,o,f-d])}}return t}function vu(i,t){let e=document.createElementNS(Ln,"svg"),n=(m,g,b=e)=>{let A=document.createElementNS(Ln,m);for(let[M,E]of Object.entries(g))A.setAttribute(M,String(E));return b.append(A),A},s=([m,g,b,A],M,E=0)=>n("rect",{class:M,x:m-E,y:-(g+A)-E,width:b+2*E,height:A+2*E}),r=(m,[g,b,A,M],E="label",S="")=>{let{lines:_,size:v}=$s(m,A,M),I=n("text",{class:E,"font-size":v.toFixed(3)});S&&(I.setAttribute("data-room",S),yu.set(I,{rect:[g,b,A,M],height:m?_.length*v*1.15:0})),_.forEach((L,V)=>{let J=n("tspan",{x:g+A/2,y:-(b+M/2)+(V-(_.length-1)/2)*v*1.15+v*.35},I);J.textContent=L})},o=m=>i.rooms.filter(g=>g.kind===m);for(let m of o("outdoor"))s(m.rect,"outdoor");for(let m of o("room"))s(m.rect,"wall",i.wall);for(let m of o("room"))s(m.rect,"room");for(let m of o("inset"))s(m.rect,"wall",po),s(m.rect,"room");for(let m of i.stairs){let[g,b,A,M]=m.rect;s(m.rect,"stairs");for(let E=1;E<m.steps;E++){let S=m.along==="x"?g+A*E/m.steps:b+M*E/m.steps;n("path",{class:"tread",d:m.along==="x"?`M${S} ${-b}V${-(b+M)}`:`M${g} ${-S}H${g+A}`})}}for(let m of o("under"))s(m.rect,"under");let a=i.openings.filter(m=>m.open);for(let m of a)s(m.rect,m.kind).setAttribute("data-opening",m.id);for(let m of Zl(i))s(m,"wall");for(let m of i.openings)m.open||s(m.rect,m.kind).setAttribute("data-opening",m.id);for(let m of[...i.built_in,...uo(i,t)])s(m.rect,"fixture"),m.name&&r(m.name,m.rect,"label small");let l=gu(i,t);for(let m of l)for(let[g,b]of m.at)n("circle",{class:"lamp",cx:g,cy:-b,r:.32}).setAttribute("data-item",m.id);for(let m of i.rooms)r(m.name,m.label??m.rect,"label",m.id);let c=i.rooms.map(m=>({r:m.rect,g:m.kind==="room"?i.wall:0})),p=[...l.flatMap(m=>m.at.map(([g,b])=>({r:[g,b,0,0],g:.35}))),...c,...i.stairs.map(m=>({r:m.rect,g:0}))],d=Math.min(...p.map(({r:m,g})=>m[0]-g))-.5,f=Math.max(...p.map(({r:m,g})=>m[0]+m[2]+g))+.5,u=Math.min(...p.map(({r:m,g})=>m[1]-g))-.5,y=Math.max(...p.map(({r:m,g})=>m[1]+m[3]+g))+.5;return e.setAttribute("viewBox",`${d} ${-y} ${f-d} ${y-u}`),e.setAttribute("role","group"),e.setAttribute("aria-label",`Floor plan, ${i.name}`),e}function bu(i,{windows:t,lamps:e}){let n=(s,r,o)=>{s.classList.toggle("lit",!!r),s.style.fill=r?`color-mix(in srgb, rgb(${r.color.join(" ")}) ${Math.round(20+80*Pi(r))}%, ${o})`:""};for(let s of i.querySelectorAll(".window"))n(s,t.get(s.dataset.opening??""),"#7fb2d6");for(let s of i.querySelectorAll(".lamp"))n(s,e.get(s.dataset.item??""),"#b9b9b9")}function Mu(i,t,e,n){if(i.querySelector(".marks")?.remove(),i.classList.toggle("faded",!!e.length),!e.length)return;let s=document.createElementNS(Ln,"g");s.setAttribute("class","marks");let r=e.filter(({item:d})=>d.floor===t.id).sort((d,f)=>+(f.item.id===n)-+(d.item.id===n)).map(({item:d,color:f})=>({item:d,color:f,at:d.type==="overhead_line"?[d.spots[0]]:es(d)})),o=.5,a=1.25,{x:l,width:c}=i.viewBox.baseVal,h=r.flatMap(({at:d})=>d.map(([f,u])=>[f-o,-u-o,2*o,2*o])),p=[];for(let{item:d,color:f,at:u}of r){for(let[S,_]of u){let v=document.createElementNS(Ln,"circle");for(let[I,L]of Object.entries({class:"mark",cx:S,cy:-_,r:d.id===n?o*1.6:o}))v.setAttribute(I,String(L));v.style.fill=f,s.append(v)}let[y,m]=u[0],g=d.name.length*a*.55+.3,b=a*1.2,M=[[y+o+.2,-m-b/2],[y-o-.2-g,-m-b/2],[y-g/2,-m+o+.1],[y-g/2,-m-o-.1-b]].find(([S,_])=>S>=l&&S+g<=l+c&&h.every(([v,I,L,V])=>S>v+L||S+g<v||_>I+V||_+b<I));if(!M)continue;h.push([...M,g,b]);let E=document.createElementNS(Ln,"text");for(let[S,_]of Object.entries({class:"mark-name",x:M[0]+g/2,y:M[1]+b*.76,"font-size":a}))E.setAttribute(S,String(_));E.textContent=d.name,p.push(E)}s.append(...p),i.append(s)}function Su(i,t,e,n){let s=i.querySelector(".taps");s||(s=document.createElementNS(Ln,"g"),s.setAttribute("class","taps"),i.insertBefore(s,i.querySelector(".marks")));for(let{id:r,name:o,rect:a}of t.rooms){let l=s.querySelector(`[data-tap="${CSS.escape(r)}"]`),c=e.get(r);if(!c?.lights){l?.remove();continue}if(!l){let[h,p,d,f]=a,u=Math.min(d,f)<6?.24:.42;l=document.createElementNS(Ln,"g");let y=document.createElementNS(Ln,"rect");for(let[g,b]of Object.entries({x:h,y:-(p+f),width:d,height:f}))y.setAttribute(g,String(b));let m=document.createElementNS(Ln,"circle");for(let[g,b]of Object.entries({cx:h+2*u,cy:-(p+f)+2*u,r:u}))m.setAttribute(g,String(b));for(let[g,b]of Object.entries({"data-tap":r,role:"button",tabindex:0}))l.setAttribute(g,String(b));l.append(y,m),l.addEventListener("click",()=>n(r)),l.addEventListener("keydown",g=>{g.key!=="Enter"&&g.key!==" "||(g.preventDefault(),n(r))}),s.append(l)}l.setAttribute("class",c.on?"tap on":"tap"),l.setAttribute("aria-label",[o,c.spoken,`${c.on} of ${c.lights} lights on`].filter(Boolean).join(", "))}}function wu(i,t,e){for(let s of i.querySelectorAll(".reading"))s.remove();let n=[];for(let s of i.querySelectorAll("[data-room]")){let r=e.get(s.dataset.room);if(s.removeAttribute("transform"),!r)continue;let{rect:o,height:a}=yu.get(s),[l,c,h,p]=o,d=r.map(m=>m.text).join("  "),f=Math.min(1.5,h*.9/(d.length*.56),Math.max(.5,(p*.95-a)/1.15));s.setAttribute("transform",`translate(0 ${-f*1.15/2})`);let u=document.createElementNS(Ln,"text");u.setAttribute("class","label reading"),u.setAttribute("font-size",f.toFixed(3)),u.setAttribute("x",String(l+h/2)),u.setAttribute("y",String(-(c+p/2)+a/2+f*.35)),u.textContent=d,s.after(u);let y=t.rooms.find(m=>m.id===s.dataset.room);n.push([y?.name,...r.map(m=>`${m.name} ${m.text}`)].filter(Boolean).join(" "))}i.setAttribute("aria-label",[`Floor plan, ${t.name}`,...n].join(". "))}var Kl="http://www.w3.org/2000/svg";function $l(i,t=!1){let e=t?Math.round(i*16):Math.round(i)*16,n=Math.floor(e/192),s=e-n*192,[r,o]=[s%16,16];for(;r&&r%2===0;)[r,o]=[r/2,o/2];return`${n}'-${Math.floor(s/16)}${r?` ${r}/${o}`:""}"`}var jl=i=>({text:`~${$l(i*12)}`,measured:!1});function Ii(i,t){let e=i.measured?.[t];if(e===void 0)return jl(i.rect[t==="width"?2:3]);let n=i.measured.approximate?.includes(t);return{text:`${n?"about ":""}${$l(e,!n)}`,measured:!0}}var Li=i=>i.rooms.filter(t=>t.kind==="room"),Jl=(i,t)=>i.stairs.some(e=>e.id===t.id);function jp(i){let e=i.rooms.filter(n=>n.name&&n.kind!=="outdoor"&&!Jl(i,n)).flatMap(n=>[Ii(n,"width"),Ii(n,"depth")]);return{measured:e.filter(n=>n.measured).length,all:e.length}}function Qp(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front"?-1:1,r=l=>s<0?-l[e]:l[e]+l[e+2],o=Li(i),a=l=>o.some(({rect:c})=>r(c)>r(l)+.01&&c[n]<l[n]+l[n+2]-.01&&c[n]+c[n+2]>l[n]+.01);return o.filter(l=>!a(l.rect)).map(l=>({from:l.rect[n],to:l.rect[n]+l.rect[n+2],size:Ii(l,n?"depth":"width")})).sort((l,c)=>l.from-c.from)}function Tu(i){let t=Li(i).map(r=>r.rect),e=i.wall,n=Math.min(...t.map(r=>r[0]))-e,s=Math.min(...t.map(r=>r[1]))-e;return[n,s,Math.max(...t.map(r=>r[0]+r[2]))+e-n,Math.max(...t.map(r=>r[1]+r[3]))+e-s]}function tm(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front",r=Li(i),o=i.openings.filter(({rect:c,open:h})=>{if(h||c[e+2]>c[n+2])return!1;let p=c[n]+c[n+2]/2,d=f=>s?f[e]<c[e]-.01:f[e]+f[e+2]>c[e]+c[e+2]+.01;return!r.some(({rect:f})=>f[n]<p&&p<f[n]+f[n+2]&&d(f))}).map(({rect:c})=>[c[n],c[n]+c[n+2]]).sort((c,h)=>c[0]-h[0]);if(!o.length)return[];let a=Tu(i),l=[a[n],...o.flat(),a[n]+a[n+2]];return l.slice(1).flatMap((c,h)=>c-l[h]>.01?[{from:l[h],to:c,size:jl(c-l[h])}]:[])}function em(i,[t,e,n,s]){let[r,o]=[t,t+n];for(let{rect:a}of i.built_in)a[1]>e+s/2+1.5||a[1]+a[3]<e+s/2-1.5||a[0]>=o||a[0]+a[2]<=r||(a[0]>t+n/2?o=a[0]:a[0]+a[2]<t+n/2&&(r=a[0]+a[2]));return[r,e,o-r,s]}var nm=1.5,im=.36,sm=(i,t)=>i.length*t*.54;function Eu(i,t,e){let n=document.createElementNS(Kl,"svg"),s=document.createElementNS(Kl,"g");n.append(s);let r=(P,B,C=s)=>{let N=document.createElementNS(Kl,P);for(let[U,W]of Object.entries(B))N.setAttribute(U,String(W));return C.append(N),N},o=([P,B,C,N],U,W=0)=>r("rect",{class:U,x:P-W,y:-(B+N)-W,width:C+2*W,height:N+2*W}),a=(P,B,C,N,U)=>r("path",{class:U,d:`M${P} ${-B}L${C} ${-N}`}),l=(P,B,C,N,U="",W=0)=>{let X=r("text",{class:`bp-text ${U}`,"font-size":C.toFixed(3),transform:`translate(${P} ${-B}) rotate(${W})`,y:C*.35});for(let $ of N){let mt=r("tspan",typeof $=="string"?{}:{class:$.measured?"bp-measured":"bp-estimated"},X);mt.textContent=typeof $=="string"?$:$.text}},c=t.rooms.filter(P=>P.kind==="outdoor"),h=t.rooms.filter(P=>P.kind==="inset");for(let P of c)o(P.rect,"bp-outdoor");for(let P of Li(t))o(P.rect,"bp-line",t.wall);for(let P of Li(t))o(P.rect,"bp-wall",t.wall);for(let P of Li(t))o(P.rect,"bp-line");for(let P of Li(t))o(P.rect,"bp-room");for(let P of h)o(P.rect,"bp-line",po),o(P.rect,"bp-wall",po),o(P.rect,"bp-line"),o(P.rect,"bp-room");for(let P of t.stairs){let[B,C,N,U]=P.rect;o(P.rect,"bp-thin");for(let W=1;W<P.steps;W++)P.along==="x"?a(B+N*W/P.steps,C,B+N*W/P.steps,C+U,"bp-thin"):a(B,C+U*W/P.steps,B+N,C+U*W/P.steps,"bp-thin")}for(let P of t.rooms)P.kind==="under"&&o(P.rect,"bp-under");for(let P of t.openings)P.open&&o(P.rect,"bp-room");for(let P of Zl(t))o(P,"bp-wall");for(let{rect:P,open:B,kind:C}of t.openings){if(B)continue;let[N,U,W,X]=P;if(o(P,"bp-room"),C==="window")o(P,"bp-glass"),W>X?a(N,U+X/2,N+W,U+X/2,"bp-glass"):a(N+W/2,U,N+W/2,U+X,"bp-glass");else if(W>X)for(let $ of[N,N+W])a($,U,$,U+X,"bp-jamb");else for(let $ of[U,U+X])a(N,$,N+W,$,"bp-jamb")}for(let P of t.built_in){let[B,C,N,U]=P.rect;o(P.rect,"bp-solid"),a(B,C,B+N,C+U,"bp-thin"),a(B,C+U,B+N,C,"bp-thin")}for(let{name:P,rect:B}of uo(t,e).filter(C=>Math.max(C.rect[2],C.rect[3])>=2)){let[C,N,U,W]=B;o(B,"bp-thin");let X=W>U*1.5,{lines:$,size:mt}=X?$s(P,W,U):$s(P,U,W),pt=Math.min(mt,.7);$.forEach((vt,j)=>{let ut=(j-($.length-1)/2)*pt*1.15;l(C+U/2+(X?ut:0),N+W/2-(X?0:ut),pt,[vt],"bp-soft",X?-90:0)})}for(let P of i.structure.flights??[]){let B=P.from===t.id;if(!B&&P.to!==t.id)continue;let C=P.toward[0]===(B?"+":"-")?1:-1,N=P.toward[1]==="x",U=t.stairs.find(({rect:[Pt,zt,Zt,ft]})=>{let[wt,St]=[P.rect[0]+P.rect[2]/2,P.rect[1]+P.rect[3]/2];return Pt<=wt&&wt<=Pt+Zt&&zt<=St&&St<=zt+ft});if(!U)continue;let[W,X,$,mt]=B?P.rect:U.rect,[pt,vt]=N?[W,$]:[X,mt],j=N?X+mt*.84:W+$*.84,ut=t.rooms.filter(Pt=>Pt.kind==="under").map(Pt=>Pt.rect),Et=N?0:1,Nt=C>0?Math.min(pt+vt,...ut.map(Pt=>Pt[Et])):Math.max(pt,...ut.map(Pt=>Pt[Et]+Pt[Et+2])),[gt,At]=C>0?[pt+1.6,Nt-.4]:[pt+vt-1.6,Nt+.4],Wt=(Pt,zt=0)=>N?[Pt,j+zt]:[j+zt,Pt];a(...Wt(gt),...Wt(At),"bp-jamb");for(let Pt of[.25,-.25])a(...Wt(At-C*.45,Pt),...Wt(At),"bp-jamb");l(...Wt(gt-C*.75),.6,[B?"UP":"DN"])}for(let P of t.rooms){if(!P.name)continue;let[B,C,N,U]=em(t,P.label??P.rect),W=Jl(t,P),[X,$]=[Ii(P,"width"),Ii(P,"depth")],mt=[[X," x ",$]],pt=[[X," x"],[$]],vt=zt=>Math.max(...zt.map(Zt=>Zt.map(ft=>typeof ft=="string"?ft:ft.text).join("").length)),j=zt=>Math.min(.8,N*.92/(vt(zt)*.54),U*.5/(zt.length*1.2)),ut=W?[]:j(pt)>j(mt)+.01?pt:mt,Et=ut.length?j(ut):0,Nt=P.measured?.ceiling;if(Nt!==void 0&&ut.length&&U>4){let zt=P.measured.approximate?.includes("ceiling"),Zt={text:`${zt?"about ":""}${$l(Nt,!zt)}`,measured:!0};ut.length>1?ut.push(["Ceiling"],[Zt]):ut.push(["Ceiling ",Zt])}let gt=Math.min(Et,N*.92/((ut.length?vt(ut):1)*.54)),{lines:At,size:Wt}=$s(P.name,N,U-ut.length*gt*1.2),Pt=C+U/2+(At.length*Wt*1.15+ut.length*gt*1.2)/2;for(let zt of At)l(B+N/2,(Pt-=Wt*1.15)+Wt*.575,Wt,[zt],"bp-name");for(let zt of ut)l(B+N/2,(Pt-=gt*1.2)+gt*.6,gt,zt)}let p=Tu(t),d=[p,...c.map(P=>P.rect),...t.stairs.map(P=>P.rect)],f={left:Math.min(...d.map(P=>P[0])),right:Math.max(...d.map(P=>P[0]+P[2])),front:Math.min(...d.map(P=>P[1])),back:Math.max(...d.map(P=>P[1]+P[3]))};for(let P of["left","right","front","back"]){let B=P==="left"||P==="right",C=P==="left"||P==="front"?-1:1,N=B?1:0,U={from:p[N],to:p[N]+p[N+2]},W=[tm(t,P),Qp(t,P)];C<0&&W.push([{...U,size:jl(U.to-U.from)}]);for(let X of W){if(!X.length)continue;f[P]+=C*nm;let $=f[P],mt=(pt,vt=0)=>B?[$+vt,pt]:[pt,$+vt];for(let{from:pt,to:vt,size:j}of X){a(...mt(pt),...mt(vt),"bp-size");for(let Et of[pt,vt])a(...mt(Et,-.3),...mt(Et,.3),"bp-size"),a(...B?[$-.17,Et-.17,$+.17,Et+.17]:[Et-.17,$-.17,Et+.17,$+.17],"bp-jamb");let ut=Math.min(.72,.72*(vt-pt)*.96/sm(j.text,.72));ut>=im&&l(...B?mt((pt+vt)/2,-.55):mt((pt+vt)/2,.55),ut,[j],"",B?-90:0)}}}let{measured:u,all:y}=jp(t),{floors:m,outside:g}=i.structure,[b,A,M,E]=[f.right+1.5,f.front,13,14.5];o([b,A,M,E],"bp-frame");let S=(P,B,C,N="")=>l(b+.8,A+P,B,C,`bp-start ${N}`);S(13.2,Math.min(1.3,11.4/(t.name.length*.56)),[t.name],"bp-name"),S(11.8,.72,[`Sheet ${m.indexOf(t)+1} of ${m.length}`]),a(b,A+11,b+M,A+11,"bp-thin"),S(10,.8,[{text:"Green: measured",measured:!0}]),S(8.8,.8,[{text:"~ Orange: estimated",measured:!1}]),S(7.6,.72,[`${u} of ${y} room sizes measured`]),a(b,A+6.8,b+M,A+6.8,"bp-thin");for(let[P,B]of[!0,!1].entries())o([b+.8+P*5,A+1.6,5,.35],B?"bp-ruler":"bp-thin");for(let P of[0,5,10])l(b+.8+P,A+1,.6,[P===10?"10 ft":String(P)]);let _=r("g",{transform:`translate(${b+3} ${-(A+4.5)}) rotate(${-(((g.site.faces??180)+180)%360)})`});r("circle",{class:"bp-size",r:1.5},_),r("path",{class:"bp-ruler",d:"M0 -1.4L0.6 0.9L0 0.45L-0.6 0.9Z"},_),l(b+5.2,A+4.5,.72,["North"],"bp-start");let[v,I]=[f.left-1.2,b+M+.4],[L,V]=[f.front-.6,f.back+1.2];n.setAttribute("class","blueprint"),n.setAttribute("viewBox",`${v} ${-V} ${I-v} ${V-L}`),n.setAttribute("role","img");let J=t.rooms.filter(P=>P.name&&!Jl(t,P)).map(P=>{let B=C=>C.measured?`${C.text} measured`:`${C.text.replace("~","about ")} estimated`;return`${P.name} ${B(Ii(P,"width"))} by ${B(Ii(P,"depth"))}`});return n.setAttribute("aria-label",[`Blueprint, ${t.name}`,...J].join(". ")),n}var rm={rotate:"M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z",systems:"M22,14H20V16H14V13H16V11H14V6A2,2 0 0,0 12,4H4V2H2V10H4V8H10V11H8V13H10V18A2,2 0 0,0 12,20H20V22H22",sky:"M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",down:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",back:"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"};function js(i){let t="http://www.w3.org/2000/svg",e=document.createElementNS(t,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("class","icon"),e.setAttribute("aria-hidden","true");let n=document.createElementNS(t,"path");return n.setAttribute("d",rm[i]),e.append(n),e}var Au=new Map;function mo(i,t){let e=Au.get(t);if(!e){let s="numeric";e=new Intl.DateTimeFormat("en-US",{timeZone:t,year:s,month:s,day:s,hour:s,minute:s,hourCycle:"h23"}),Au.set(t,e)}let n=Object.fromEntries(e.formatToParts(i).map(s=>[s.type,Number(s.value)]));return{year:n.year,day:(Date.UTC(n.year,n.month-1,n.day)-Date.UTC(n.year,0,0))/864e5,minutes:n.hour*60+n.minute}}var is=i=>Date.UTC(i.year,0,i.day,0,i.minutes);function Ru(i,t){let e=is(i);for(let n=0;n<2;n++)e+=is(i)-is(mo(new Date(e),t));return new Date(e)}var Cu=i=>(Date.UTC(i+1,0,1)-Date.UTC(i,0,1))/864e5,go=i=>new Date(is(i)).toISOString().slice(5,10),Pu=i=>new Date(is(i)).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"}),Ql=i=>new Date(is(i)).toLocaleTimeString("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"});var Qs=["#7d3036","#54262b","#9c4a3a"],om=[["01-01",{grass:"#a69c6d",trees:{amount:0,colors:Qs},shrubs:{amount:.4,colors:Qs}}],["03-10",{grass:"#8d9a5b",trees:{amount:.22,colors:["#a7b85e","#8ba04c","#c3cc7c"]},shrubs:{amount:.15,colors:["#93ab58","#7b9249","#b0c072"]}}],["04-10",{grass:"#729a4c",trees:{amount:.8,colors:["#82aa49","#668f3c","#a0c163"]},shrubs:{amount:.75,colors:["#7da24b","#5f8439","#9cbb63"]}}],["05-25",{grass:"#74955a",trees:{amount:1,colors:["#5f8a3c","#476d2e","#7ba34f"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#e6e9cf","#f6ece2","#fbf7ee"]}],["07-01",{grass:"#7c9160",trees:{amount:1,colors:["#557f38","#3f622b","#6f9549"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#f6ece2","#f0bfc6","#cf7488"]}],["08-25",{grass:"#8a9560",trees:{amount:1,colors:["#66823a","#4c652d","#88964a"]},shrubs:{amount:1,colors:["#66793c","#4d5f2f","#86904c"]},blooms:["#cf7488","#b9596c","#c79a80"]}],["10-08",{grass:"#84945a",trees:{amount:.9,colors:["#cf8a2f","#a8552a","#dcb045"]},shrubs:{amount:1,colors:["#96403a","#6b2c33","#bd6a3c"]},blooms:["#c79a80","#a98465","#b89a78"]}],["11-08",{grass:"#93945f",trees:{amount:.25,colors:["#a5662f","#7d4a2a","#b98a45"]},shrubs:{amount:.8,colors:Qs},blooms:["#a98465","#94745a","#a08a6c"]}],["12-01",{grass:"#a69c6d",trees:{amount:0,colors:Qs},shrubs:{amount:.5,colors:Qs}}]],Iu=(i,t)=>t<0?{...i,day:(i.day+182-1)%365+1}:i;function tc(i,t){let e=go(Iu(i,t));return om.filter(([n])=>n<=e).at(-1)[1]}var ec={Spring:115,Summer:196,Fall:293,Winter:15},Lu=(i,t,e)=>Iu({year:t,day:ec[i],minutes:0},e).day;var{PI:Kn,sin:ee,cos:oe,tan:yo,asin:vo,atan2:rs,acos:Nu,sqrt:am,abs:nc,round:Uu,floor:lm}=Math,ue=Kn/180,er=1e3*60*60*24,Ou=2440588,tr=2451545,cm=6378.14;function _o(i){return new Date((i+.5-Ou)*er)}function nr(i){return i.valueOf()/er-.5+Ou-tr}function hm(i){let t=2e3+i/365.2425,e;return t<1920?(e=t-1900,-2.79+e*(1.494119+e*(-.0598939+e*(.0061966-e*197e-6)))):t<1941?(e=t-1920,21.2+e*(.84493+e*(-.0761+e*.0020936))):t<1961?(e=t-1950,29.07+e*(.407+e*(-1/233+e/2547))):t<1986?(e=t-1975,45.45+e*(1.067+e*(-1/260-e/718))):t<2005?(e=t-2e3,63.86+e*(.3345+e*(-.060374+e*(.0017275+e*(651814e-9+e*2373599e-11))))):t<2050?(e=t-2e3,62.92+e*(.32217+e*.005589)):(e=(t-1820)/100,-20+32*e*e-.5628*(2150-t))}function Zn(i){return i+hm(i)/86400}function Fu(i,t,e){return(rs(ee(i),oe(i)*ee(t)-yo(e)*oe(t))/ue+540)%360}function sc(i,t,e){return vo(ee(t)*ee(e)+oe(t)*oe(e)*oe(i))}function bo(i,t){return ue*(280.46061837+360.98564736629*i)-t}function Bu(i){return i<0&&(i=0),2967e-7/yo(i+.00312536/(i+.08901179))}function ui(i){let t=i/36525,e=ue*(280.46646+t*(36000.76983+t*3032e-7)),n=ue*(357.52911+t*(35999.05029-t*1537e-7)),s=ee(n),r=oe(n),o=ue*((1.914602-t*(.004817+t*14e-6))*s+(.019993-101e-6*t)*2*s*r+289e-6*s*(3-4*s*s)),a=ue*(125.04-1934.136*t),l=e+o-ue*(.00569+.00478*ee(a)),c=ue*(23.439291-t*(.0130042+t*(16e-8-t*504e-9)))+ue*.00256*oe(a);return{ra:rs(oe(c)*ee(l),oe(l)),dec:vo(ee(c)*ee(l)),lon:l}}function zu(i,t,e){let n=ue*-e,s=ue*t,r=nr(i),o=ui(Zn(r)),a=bo(r,n)-o.ra,l=sc(a,s,o.dec);return{azimuth:Fu(a,s,o.dec),altitude:(l+Bu(l))/ue}}var Du=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];var um=9e-4;function dm(i){return-2.076*am(i)/60}function fm(i){return i-2*Kn*Uu(i/(2*Kn))}function ic(i,t){for(let e=0;e<3;e++){let n=fm(bo(i,t)-ui(Zn(i)).ra);i-=n/(2*Kn)}return i}function xo(i,t,e,n,s,r,o,a,l){let c=ee(i),h=n<s;if(!((n-c)*(s-c)<=0))return NaN;let p=(c-ee(a)*ee(l))/(oe(a)*oe(l)),d=p<=-1?Kn:p>=1?0:Nu(p),f=r+(h?-d:d)/(2*Kn),u=e-t;for(;;){let y=ui(Zn(f)),m=bo(f,o)-y.ra,g=oe(a)*oe(y.dec),b=ee(a)*ee(y.dec)+g*oe(m)-c;b<0===h?t=f:e=f;let A=b/(2*Kn*g*ee(m));if(f+A>t&&f+A<e&&nc(A)<=nc(u)/2){if(u=A,f+=A,nc(A)<1e-5)return f}else if(u=(e-t)/2,f=t+u,e-t<1e-8)return f}}function ku(i,t){let e=t*6e4;return lm((i.valueOf()+e)/er)*er-e}function pm(i,t,e){let n=e===void 0?i.valueOf():ku(i,e)+er/2,s=um+t/(2*Kn);return ic(Uu(nr(n)-s)+s,t)}function Gu(i,t,e,n=0,s){let r=ue*-e,o=ue*t,a=dm(n),l=pm(i,r,s),c=ui(Zn(l)).dec,h=oe(o-c),p=-oe(o+ui(Zn(l-.5)).dec),d=-oe(o+ui(Zn(l+.5)).dec),f=s===void 0?l-.5:nr(ku(i,s)),u=f+1,y=f<l-.5,m=u>l+.5,g=y?ic(l-1,r):m?ic(l+1,r):l,b=g===l?c:ui(Zn(g)).dec,A=oe(o-b),M={solarNoon:_o(l+tr),nadir:_o((m&&g-.5<u?g:l)-.5+tr)};for(let[E,S,_]of Du){let v=(E+a)*ue,I=xo(v,l-.5,l,p,h,l,r,o,c),L=xo(v,l,l+.5,h,d,l,r,o,c);m&&!(I>=f)&&(I=xo(v,l+.5,g,d,A,g,r,o,b)),y&&!(L<u)&&(L=xo(v,g,l-.5,A,p,g,r,o,b)),M[S]=I>=f&&I<u?_o(I+tr):null,M[_]=L>=f&&L<u?_o(L+tr):null}if(M.sunrise===null&&M.sunset===null){let E=sc(0,o,c),S=(Du[0][0]+a)*ue;M.alwaysUp=E>S,M.alwaysDown=E<=S}return M}function mm(i){let t=ue*(125.04452-1934.136261*i),e=ue*(280.4665+36000.7698*i),n=ue*(218.3165+481267.8813*i),s=(-17.2*ee(t)-1.32*ee(2*e)-.23*ee(2*n)+.21*ee(2*t))/3600,r=(9.2*oe(t)+.57*oe(2*e)+.1*oe(2*n)-.09*oe(2*t))/3600,o=23.439291-i*(.0130042+i*(16e-8-i*504e-9));return{dpsi:s,eps:ue*(o+r)}}var Di=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]),ss=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function Vu(i){let t=i/36525,e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194e3))),n=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),s=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),r=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),o=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),a=119.75+131.849*t,l=53.09+479264.29*t,c=313.45+481266.484*t,h=1-t*(.002516+t*74e-7),p=ue*n,d=ue*s,f=ue*r,u=ue*o,y=0,m=0,g=0;for(let v=0;v<Di.length;v+=6){let I=Di[v+1],L=Di[v]*p+I*d+Di[v+2]*f+Di[v+3]*u,V=I===1||I===-1?h:I===2||I===-2?h*h:1;y+=Di[v+4]*V*ee(L),m+=Di[v+5]*V*oe(L)}for(let v=0;v<ss.length;v+=5){let I=ss[v+1],L=ss[v]*p+I*d+ss[v+2]*f+ss[v+3]*u,V=I===1||I===-1?h:I===2||I===-2?h*h:1;g+=ss[v+4]*V*ee(L)}let b=ue*a,A=ue*e;y+=3958*ee(b)+1962*ee(A-u)+318*ee(ue*l),g+=-2235*ee(A)+382*ee(ue*c)+175*ee(b-u)+175*ee(b+u)+127*ee(A-f)-115*ee(A+f);let{dpsi:M,eps:E}=mm(t),S=ue*(e+y/1e6+M),_=ue*(g/1e6);return{ra:rs(ee(S)*oe(E)-yo(_)*ee(E),oe(S)),dec:vo(ee(_)*oe(E)+oe(_)*ee(E)*ee(S)),dist:385000.56+m/1e3,lon:S}}function Hu(i,t,e){let n=ue*-e,s=ue*t,r=nr(i),o=Vu(Zn(r)),a=bo(r,n)-o.ra,l=sc(a,s,o.dec),c=l-vo(cm/o.dist*oe(l)),h=rs(ee(a),yo(s)*oe(o.dec)-ee(o.dec)*oe(a));return{azimuth:Fu(a,s,o.dec),altitude:(c+Bu(c))/ue,distance:o.dist,parallacticAngle:h/ue}}function Wu(i=new Date){let t=Zn(nr(i)),e=ui(t),n=Vu(t),s=149598e3,r=Nu(ee(e.dec)*ee(n.dec)+oe(e.dec)*oe(n.dec)*oe(e.ra-n.ra)),o=rs(s*ee(r),n.dist-s*oe(r)),a=rs(oe(e.dec)*ee(e.ra-n.ra),ee(e.dec)*oe(n.dec)-oe(e.dec)*ee(n.dec)*oe(e.ra-n.ra)),l=((n.lon-e.lon)/(2*Kn)%1+1)%1,c=l<.5;return{fraction:(1+oe(o))/2,phase:l,angle:a/ue,waxing:c}}var{sin:Dn,cos:vn,PI:gm}=Math,Ni=gm/180;function So(i,t,e){let n=(i-e)*Ni;return[-Dn(n)*vn(t*Ni),Dn(t*Ni),vn(n)*vn(t*Ni)]}var wo=i=>i.faces??180;function _m(i,t){return(280.46061837+360.98564736629*(i.getTime()/864e5-10957.5)+t)%360*Ni}function Xu(i,{latitude:t,longitude:e},n){let s=zu(i,t,e),r=Hu(i,t,e),o=_m(i,e),a=t*Ni,l=[-Dn(o),vn(o),0],c=[-Dn(a)*vn(o),-Dn(a)*Dn(o),vn(a)],h=[vn(a)*vn(o),vn(a)*Dn(o),Dn(a)],p=(f,u)=>l.map((y,m)=>y*f+c[m]*u),d=n*Ni;return{sun:{altitude:s.altitude,direction:So(s.azimuth,s.altitude,n)},moon:{altitude:r.altitude,direction:So(r.azimuth,r.altitude,n),lit:Wu(i).fraction},stars:[p(-vn(d),Dn(d)),h,p(Dn(d),vn(d))]}}function qu(i,{latitude:t,longitude:e},n){let{sunrise:s,sunset:r}=Gu(i,t,e,0,n);return{rise:s,set:r}}var Mo=[{sun:-16,zenith:[7,11,28],horizon:[24,33,58],ambient:1.05},{sun:-8,zenith:[17,28,62],horizon:[58,66,104],ambient:1.05},{sun:-3,zenith:[42,66,118],horizon:[196,132,112],ambient:1.15},{sun:2,zenith:[74,116,172],horizon:[240,184,132],ambient:1.4},{sun:12,zenith:[84,146,206],horizon:[206,222,232],ambient:1.9},{sun:35,zenith:[78,146,214],horizon:[204,228,243],ambient:2.1}],rc=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],os=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/(e-t)));function oc({sun:i,moon:t}){let e=Mo.findIndex(l=>l.sun>i.altitude),n=e<0?Mo.length-1:Math.max(1,e),[s,r]=[Mo[n-1],Mo[n]],o=os(i.altitude,s.sun,r.sun),a=i.altitude>-1;return{zenith:rc(s.zenith,r.zenith,o),horizon:rc(s.horizon,r.horizon,o),beam:a?rc([255,138,66],[255,241,216],os(i.altitude,0,18)):[158,184,232],power:a?3*os(i.altitude,-1,14)**.7:1.7*t.lit*os(t.altitude,0,12)*os(i.altitude,-3,-9),from:a?i.direction:t.direction,ambient:s.ambient+(r.ambient-s.ambient)*o,stars:os(i.altitude,-5,-13)}}var xm=[{deviceClass:"temperature",areaSetting:"temperature_entity_id",name:"temperature",write:(i,t)=>`${Yu(i)}${t.startsWith("\xB0")?"\xB0":` ${t}`}`},{deviceClass:"humidity",areaSetting:"humidity_entity_id",name:"humidity",write:(i,t)=>`${Yu(i)}${t}`}],Yu=i=>String(Math.round(i)||0).replace("-","\u2212");function Zu(i){let t=i.flatMap(n=>{let s=n?.state.trim()?Number(n.state):NaN;return Number.isFinite(s)?[{value:s,unit:String(n.attributes?.unit_of_measurement??"")}]:[]}),e=t.filter(n=>n.unit===t[0].unit);return e.length?{value:e.reduce((n,s)=>n+s.value,0)/e.length,unit:e[0].unit}:void 0}var To=class{constructor(t){this.links=t;let e=(t.readings?.places??[]).flatMap(({id:n,area:s})=>s?[[n,s]]:[]);this.areas={...t.areas,...Object.fromEntries(e)}}links;areas;sensors;entities;devices;now({entities:t={},devices:e={},areas:n={},states:s}){(!this.sensors||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.sensors=this.find({entities:t,devices:e}));let r=new Map;for(let[o,a]of this.sensors){let l=xm.flatMap(c=>{let h=c.areaSetting&&n[this.areas[o]]?.[c.areaSetting],p=h&&Zu([s[h]])||Zu(a.map(d=>s[d]).filter(d=>d?.attributes?.device_class===c.deviceClass));return p?[{name:c.name,text:c.write(p.value,p.unit)}]:[]});l.length&&r.set(o,l)}return r}find(t){let{add:e={},ignore:n=[]}=this.links.readings??{},s=Yl({areas:this.areas},t,"sensor");for(let[r,o]of s){let a=o.filter(l=>{let c=t.entities?.[l];return!c?.hidden&&!c?.entity_category&&!n.includes(l)});s.set(r,a)}for(let[r,o]of Object.entries(e))s.set(r,[...new Set([...s.get(r)??[],...o])]);return s}};function Ku(i,t,e){let n=new Set(t.flatMap(s=>s.rooms.map(r=>r.id)));return(i.readings?.places??[]).flatMap(s=>{let r=e.get(s.id);return r&&!n.has(s.id)?[{place:s,readings:r}]:[]})}var Ju={electrical:{name:"Electrical",color:"#f0a500"},plumbing:{name:"Plumbing",color:"#1e88e5"},hvac:{name:"Heating and cooling",color:"#e4572e"},gas:{name:"Gas",color:"#b0489e"},network:{name:"Network",color:"#7b5cd6"},security:{name:"Security",color:"#2e9e5b"}},ym="#7a8288";function vm(i,t){let e=i.structure.floors.find(a=>a.id===t.floor),[n,s]=es(t)[0],r=e.rooms.filter(({rect:[a,l,c,h]})=>n>=a&&n<=a+c&&s>=l&&s<=l+h),o=r.find(a=>a.kind!=="outdoor"&&a.kind!=="room")??r.find(a=>a.kind==="room")??r[0]??(ho(t)&&t.size?.width?e.rooms.find(a=>a.id===t.on):void 0);return o?o.kind==="outdoor"?o.name||"Outside":o.name?`${o.name}, ${e.name.toLowerCase()}`:e.name:"Outside"}function lc(i,t){let e=new Map(i.structure.floors.flatMap(a=>a.rooms.map(l=>[l.id,l.name]))),n=new Map((i.links?.readings?.places??[]).map(a=>[a.id,a.name])),s=new Map(t.map(a=>[a.id,a])),r=new Map;for(let a of i.items){if(!a.system)continue;let l=s.get(a.id);if(!l&&a.spots?.length&&e.has(a.on))continue;let c=e.get(a.on)??n.get(a.on),h=l?vm(i,l):c?`${c}, exact spot not known yet`:"Place not known yet";r.set(a.system,[...r.get(a.system)??[],{id:a.id,name:a.name,where:h,detail:a.value,placed:l}])}let o=[...Object.keys(Ju),...r.keys()];return[...new Set(o)].flatMap(a=>{let l=r.get(a);if(!l)return[];let{name:c,color:h}=Ju[a]??{name:a[0].toUpperCase()+a.slice(1),color:ym};return[{id:a,name:c,color:h,items:l}]})}function bm(i,t){return i.filter(e=>t.has(e.id)).flatMap(e=>e.items.flatMap(({placed:n})=>n?[{item:n,color:e.color}]:[]))}var Eo=class{constructor(t,e,n){this.changed=t;this.picked=e;this.paged=n;this.element.className="systems"}changed;picked;paged;element=document.createElement("div");on=new Set;systems=[];text="";page;get marks(){return bm(this.systems,this.on)}get paging(){return this.page!==void 0}set(t){let e=JSON.stringify(t);if(e===this.text)return!1;this.text=e,this.systems=t;for(let n of this.on)t.some(s=>s.id===n)||this.on.delete(n);return this.page&&!t.some(n=>n.id===this.page)?this.showAll():this.write(),!0}showAll(){let t=this.page;this.turn(void 0),t&&this.element.querySelector(`[data-system="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}open(t){this.on.clear(),this.on.add(t),this.turn(t),this.changed()}turn(t){this.page=t,this.write(),this.element.parentElement&&(this.element.parentElement.scrollTop=0),this.paged(this.paging)}write(){let t=this.systems.find(e=>e.id===this.page);if(t){let e=document.createElement("h3");e.style.setProperty("--system",t.color),e.append(ac(),t.name),this.element.replaceChildren(e,this.list(t));return}this.element.replaceChildren(...this.systems.map(({id:e,name:n,color:s,items:r})=>{let o=document.createElement("div");o.className="system",o.style.setProperty("--system",s);let a=document.createElement("button");a.type="button",a.className="part",a.dataset.system=e;let l=document.createElement("span");l.append(n,$u(`${r.length} ${r.length===1?"item":"items"}`)),a.append(ac(),l),a.addEventListener("click",()=>this.open(e));let c=document.createElement("button");return c.type="button",c.className="switch",c.setAttribute("role","switch"),c.setAttribute("aria-label",`Show ${n}`),c.setAttribute("aria-checked",String(this.on.has(e))),c.addEventListener("click",()=>{this.on.delete(e)||this.on.add(e),c.setAttribute("aria-checked",String(this.on.has(e))),this.changed()}),o.append(a,c),o}))}list({name:t,color:e,items:n}){let s=document.createElement("ul");s.setAttribute("aria-label",t),s.style.setProperty("--system",e);for(let{name:r,where:o,detail:a,placed:l}of n){let c=document.createElement("li"),h=document.createElement(l?"button":"div");h.className=l?"part":"part unplaced";let p=document.createElement("span");p.append(r,$u([o,a].filter(Boolean).join(". "))),h.append(ac(),p),l&&(h.type="button",h.addEventListener("click",()=>this.picked(l))),c.append(h),s.append(c)}return s}};function ac(){let i=document.createElement("i");return i.className="swatch",i}function $u(i){let t=document.createElement("small");return t.textContent=i,t}var ju=[2.5,7],ir=["first","second"];function $n(i,{outside:t}){return{z:i.z??(i.id==="second"?t.z2:0),ceiling:i.ceiling??t.z2-1}}function Mm(i,t){let{W:e,T:n,recessX:s,hallY:r}=t,o=i.b-i.a,a=i.level==="second"?t.back2:t.back1;return{front:[i.a,-n,o,n],recess:[i.a,r-n,o,n],recess_side:[s-n,i.a,n,o],left:[-n,i.a,n,o],right:[e,i.a,n,o],back:[i.a,a,o,n]}[i.wall]}var tn={high:2.6,share:.56},Sm=.25;function Un({rect:[i,t,e,n],faces:s},r,o,a){let[l,c]=[s[0]==="+",s[1]==="x"],h=(c?t+n/2:i+e/2)+r[0],p=r[1]-r[0],[d,f]=l?[o,a]:[-a,-o],u=c?l?i+e:i:l?t+n:t;return c?[u+d,h,f-d,p]:[h,u+d,p,f-d]}var td=({rect:i,faces:t})=>t[1]==="x"?{deep:i[2],half:i[3]/2}:{deep:i[3],half:i[2]/2};function dc(i){if(i.kind!=="fireplace"||!i.faces)return;let{deep:t,half:e}=td(i);return Un(i,[-e*tn.share,e*tn.share],Sm-t,0)}var fc=i=>i.openings.filter(({rect:[t,e,n,s],open:r})=>!r&&i.openings.some(o=>o.open&&Nn(o.rect,t+n/2,e+s/2)));function ed(i,t){let{outside:e,door_height:n=7}=t,{z:s,ceiling:r}=$n(i,t),o=e.openings.filter(l=>l.level===i.id),a=new Set([...o,...fc(i)].map(l=>l.id));return[...o.flatMap(l=>{let c=Mm(l,e);return c?[{rect:c,z0:l.z0-s,z1:l.z1-s,cased:l.kind==="door"}]:[]}),...i.openings.filter(l=>!a.has(l.id)).map(({rect:l,kind:c,open:h,top:p=n})=>h?{rect:l,z0:0,z1:r}:c==="door"?{rect:l,z0:0,z1:p,cased:!0}:{rect:l,z0:ju[0],z1:ju[1]}),...i.built_in.filter(l=>dc(l)).map(l=>{let{deep:c,half:h}=td(l),p=h*(tn.share+.2);return{rect:Un(l,[-p,p],-c,0),z0:0,z1:tn.high+.1}})]}var Nn=([i,t,e,n],s,r)=>s>i&&s<i+e&&r>t&&r<t+n,cc=([i,t,e,n],s)=>[i-s,t-s,e+2*s,n+2*s];function uc(i,t){return t.reduce((e,[n,s])=>e.flatMap(([r,o])=>[[r,Math.min(o,n)],[Math.max(r,s),o]].filter(([a,l])=>l-a>1e-6)),i)}function nd(i,t,e,n=0,s=[]){let r=i.rooms.filter(u=>u.kind==="room"),o=i.rooms.filter(u=>u.kind==="inset"),a=[...[...r.map(u=>[u,i.wall]),...o.map(u=>[u,.2])].flatMap(([u,y])=>[u.rect,cc(u.rect,y)]),...t.map(u=>u.rect),...s],l=u=>a.flatMap(y=>[y[u],y[u]+y[u+2]]).sort((y,m)=>y-m).filter((y,m,g)=>!m||y-g[m-1]>.004),[c,h]=[l(0),l(1)],p=(u,y)=>{let m=o.find(A=>Nn(A.rect,u,y));if(m)return{room:m.id};let g=o.some(A=>Nn(cc(A.rect,.2),u,y))?void 0:r.find(A=>Nn(A.rect,u,y));if(g)return{room:g.id};if(![...r,...o].some(A=>Nn(cc(A.rect,i.wall),u,y)))return;let b=t.filter(A=>Nn(A.rect,u,y)).map(A=>[A.z0,A.z1]);return{solid:uc([[-n,e]],b),hole:t.findIndex(A=>Nn(A.rect,u,y))}},d=c.slice(1).map((u,y)=>h.slice(1).map((m,g)=>p((c[y]+u)/2,(h[g]+m)/2))),f={rooms:new Map,outer:[],reveals:t.map(()=>({sides:[],flats:[]})),thresholds:[],cut:[]};for(let u of[...r,...o])f.rooms.set(u.id,{floor:[],walls:[]});return d.forEach((u,y)=>u.forEach((m,g)=>{if(!m)return;let[b,A,M,E]=[c[y],c[y+1],h[g],h[g+1]],S=[b,M,A-b,E-M];if("room"in m){s.some(v=>Nn(v,(b+A)/2,(M+E)/2))||f.rooms.get(m.room).floor.push({rect:S,z:0});return}for(let[v,I]of m.solid)I>=e?f.cut.push({rect:S,z:e}):I===0?f.thresholds.push({rect:S,z:0}):f.reveals[m.hole].flats.push({rect:S,z:I}),v>-n&&f.reveals[m.hole].flats.push({rect:S,z:v});(!m.solid.some(([v,I])=>v<=0&&I>=0)||!n&&!m.solid.some(([v])=>v<=0))&&f.thresholds.push({rect:S,z:0});let _=[[d[y-1]?.[g],[b,E],[b,M],-1,0],[d[y+1]?.[g],[A,M],[A,E],1,0],[d[y]?.[g-1],[b,M],[A,M],0,-1],[d[y]?.[g+1],[A,E],[b,E],0,1]];for(let[v,I,L,V,J]of _){let P=v&&"solid"in v?uc(m.solid,v.solid):m.solid;if(!P.length)continue;let B=v?"room"in v?f.rooms.get(v.room).walls:f.reveals[v.hole].sides:f.outer;for(let[C,N]of P){let U=v&&"room"in v?Math.max(0,C):C;N>U&&B.push({a:I,b:L,nx:V,ny:J,z0:U,z1:N})}}})),f}function id(i,{flights:t=[]}){return t.filter(e=>e.to===i.id).flatMap(({rect:[e,n,s,r]})=>i.stairs.flatMap(({rect:[o,a,l,c]})=>{let[h,p,d,f]=[Math.max(e,o),Math.min(e+s,o+l),Math.max(n,a),Math.min(n+r,a+c)];return p>h&&f>d?[[h,d,p-h,f-d]]:[]}))}var Jn=(i,t,e)=>{let n=e.filter(s=>s.type===i);return n.find(s=>s.on===t)??n.find(s=>s.on==="rooms")},hc=(i,t)=>i?.size&&t.every(e=>Number.isFinite(i.size[e]))?i.size:void 0,Qu=["base_height","base_depth","shoe_height","shoe_depth","casing_width","casing_head","casing_depth"],wm=(i,t)=>{let e=i.rooms.filter(n=>Nn(n.rect,...t));return e.find(n=>n.kind==="inset")??e.find(n=>n.kind==="room")};function sd(i,{rect:t}){let e=t[2]>t[3]?1:0,n=e?0:1,s=t[n]+t[n+2]/2;return[-1,1].flatMap(r=>{let o=r<0?t[e]:t[e]+t[e+2],a=wm(i,e?[s,o+r*.05]:[o+r*.05,s]);return a?[{room:a,k:e,at:o,way:r}]:[]})}var pc=(i,t)=>sd(i,t)[0]?.room.id;function rd(i,t,e,n,s){let r=[],o=new Map,a=(h,p,d)=>`${h} ${p} ${d.toFixed(2)}`,l=({room:h,type:p,k:d,at:f,way:u},y,m,g,b,A)=>{if(g-m<.01)return;let M=Math.min(f,f+u*y);r.push({room:h,type:p,rect:d?[m,M,g-m,y]:[M,m,y,g-m],z0:b,z1:A})};for(let h of e)if(h.cased)for(let{room:p,k:d,at:f,way:u}of sd(i,h)){let y=hc(Jn("trim",p.id,s),Qu);if(!y)continue;let m=d?0:1,[g,b]=[h.rect[m],h.rect[m]+h.rect[m+2]],[A,M]=[p.rect[m],p.rect[m]+p.rect[m+2]],[E,S]=[Math.max(A,g-y.casing_width),Math.min(M,b+y.casing_width)],_={room:p.id,type:"trim",k:d,at:f,way:u};l(_,y.casing_depth,E,g,0,h.z1),l(_,y.casing_depth,b,S,0,h.z1),l(_,y.casing_depth,E,S,h.z1,h.z1+y.casing_head);let v=a(p.id,d,f);o.set(v,[...o.get(v)??[],[E,S]])}let c=Math.max(0,...t.cut.map(h=>h.z));for(let[h,{walls:p}]of t.rooms){let d=hc(Jn("trim",h,s),Qu),f=hc(Jn("crown",h,s),["height","depth"]);for(let{a:u,b:y,nx:m,ny:g,z0:b,z1:A}of p){let M=m?0:1,E=M?0:1,[S,_]=[Math.min(u[E],y[E]),Math.max(u[E],y[E])],v={room:h,k:M,at:u[M],way:m+g};f&&A>=c&&l({...v,type:"crown"},f.depth,S-f.depth,_+f.depth,c-f.height,c);let I=[(u[0]+y[0])/2+m*.05,(u[1]+y[1])/2+g*.05];if(!(!d||b>0||n.some(L=>Nn(L,...I))))for(let[L,V]of uc([[S,_]],o.get(a(h,M,u[M]))??[]))for(let[J,P]of[[d.base_depth,d.base_height],[d.base_depth+d.shoe_depth,d.shoe_height]])l({...v,type:"trim"},J,L===S?S-J:L,V===_?_+J:V,0,P)}}return r}var od=i=>i.replace(/ floor$/i,"").replace(/^(first|second|third)$/i,t=>({first:"1st",second:"2nd",third:"3rd"})[t.toLowerCase()]);function ad(i,t){let e=new URL(i),n=t.map(s=>new URL(s.url,e)).filter(s=>s.origin===e.origin&&s.pathname===e.pathname);return n.some(s=>s.href===e.href)?void 0:n[0]?.href}function ld(i,t,e){let n="house-twin-reloaded-for";return new URLSearchParams(e.search).has("edit")||t.getItem(n)===i?!1:(t.setItem(n,i),e.reload(),!0)}function cd(i){let t=i;if(!t||typeof t!="object")throw new Error('House Twin: add the house data under "house".');let{outside:e,floors:n}=t.structure??{};if(!e||!Array.isArray(e.openings))throw new Error('House Twin: "house.structure.outside" is missing or incomplete.');if(!Array.isArray(n)||!n.length)throw new Error('House Twin: "house.structure.floors" needs at least one floor.');if(!Array.isArray(t.items))throw new Error('House Twin: "house.items" is missing.');for(let s of n){if(!s.name||!Array.isArray(s.rooms)||!s.rooms.length)throw new Error("House Twin: every floor needs a name and rooms.");for(let r of s.rooms)if(!Array.isArray(r.rect)||r.rect.length!==4||!r.rect.every(Number.isFinite))throw new Error(`House Twin: room "${r.id}" needs a rect of four numbers.`)}return t}var hd={scale:1,x:0,y:0},gc=6,Tm=8,Ao=(i,t,e)=>Math.min(e,Math.max(t,i));function Em({scale:i,x:t,y:e},n,s){let r=Ao(i,1,gc);return{scale:r,x:Ao(t,n*(1-r),0),y:Ao(e,s*(1-r),0)}}function mc(i,t,e,n){let s=Ao(i.scale*t,1,gc),r=s/i.scale;return{scale:s,x:e-(e-i.x)*r,y:n-(n-i.y)*r}}var Ro=class{constructor(t,e){this.host=t;this.plan=e;let n=document.createElement("div");n.className="zoom",n.setAttribute("role","group"),n.setAttribute("aria-label","Zoom");let s=(o,a,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o,c.setAttribute("aria-label",a),c.addEventListener("click",()=>this.set(mc(this.frame,l,t.clientWidth/2,t.clientHeight/2))),n.append(c),c};this.closer=s("+","Zoom in",1.6),this.farther=s("\u2212","Zoom out",1/1.6),t.append(n);let{signal:r}=this.off;t.addEventListener("pointerdown",this.down,{signal:r}),t.addEventListener("pointermove",this.move,{signal:r});for(let o of["pointerup","pointercancel"])t.addEventListener(o,this.up,{signal:r});t.addEventListener("click",o=>this.dragged&&o.detail&&o.stopPropagation(),{signal:r,capture:!0}),t.addEventListener("wheel",this.wheel,{signal:r,passive:!1}),this.resize=new ResizeObserver(()=>this.set(this.frame)),this.resize.observe(t)}host;plan;frame=hd;fingers=new Map;start={x:0,y:0};dragged=!1;off=new AbortController;resize;closer;farther;reset(){this.set(hd)}dispose(){this.off.abort(),this.resize.disconnect(),this.host.classList.remove("zoomed")}set(t){this.frame=Em(t,this.host.clientWidth,this.host.clientHeight);let{scale:e,x:n,y:s}=this.frame;this.plan.style.transform=e>1?`translate(${n}px, ${s}px) scale(${e})`:"",this.host.classList.toggle("zoomed",e>1),this.closer.disabled=e>=gc,this.farther.disabled=e<=1}at(t){let e=this.host.getBoundingClientRect();return{x:t.clientX-e.left,y:t.clientY-e.top}}down=t=>{if(t.target.closest(".zoom"))return void(this.dragged=!1);t.button||(this.fingers.size||(this.dragged=!1,this.start=this.at(t)),this.fingers.set(t.pointerId,this.at(t)))};move=t=>{let e=this.fingers.get(t.pointerId);if(!e)return;let n=this.at(t),s=[...this.fingers].find(([o])=>o!==t.pointerId)?.[1];if(!this.dragged&&!s&&Math.hypot(n.x-this.start.x,n.y-this.start.y)<Tm)return;(!this.dragged||!this.host.hasPointerCapture(t.pointerId))&&this.host.setPointerCapture(t.pointerId),this.dragged=!0,this.fingers.set(t.pointerId,n);let r=this.frame;if(s){let o=h=>({x:(h.x+s.x)/2,y:(h.y+s.y)/2}),a=h=>Math.max(1,Math.hypot(h.x-s.x,h.y-s.y)),[l,c]=[o(e),o(n)];r=mc(r,a(n)/a(e),l.x,l.y),r={...r,x:r.x+c.x-l.x,y:r.y+c.y-l.y}}else r={...r,x:r.x+n.x-e.x,y:r.y+n.y-e.y};this.set(r)};up=t=>{this.fingers.delete(t.pointerId)};wheel=t=>{t.preventDefault();let{x:e,y:n}=this.at(t);this.set(mc(this.frame,Math.exp(-t.deltaY*(t.deltaMode?.05:.0015)),e,n))}};var bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kd=0,ih=1,Jd=2;var Zi=1,$d=2,Vs=3,Si=0,Ge=1,qe=2,Ki=0,Hs=1,Ji=2,sh=3,rh=4,jd=5;var $i=100,Qd=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,oh=204,ah=205,lf=206,cf=207,hf=208,uf=209,df=210,ff=211,pf=212,mf=213,gf=214,ca=0,ha=1,ua=2,Ts=3,da=4,fa=5,pa=6,ma=7,Xa=0,_f=1,xf=2,Wn=0,lh=1,ch=2,hh=3,Yr=4,uh=5,dh=6,fh=7;var ph=300,ai=301,wi=302,Zr=303,Kr=304,gi=1e3,Bn=1001,ga=1002,we=1003,qa=1004;var mh=1005;var $e=1006,yf=1007;var ji=1008;var sn=1009,gh=1010,_h=1011,Ws=1012,Ya=1013,Rn=1014,rn=1015,Cn=1016,Za=1017,Ka=1018,Qi=1020,xh=35902,yh=35899,vh=1021,bh=1022,Pn=1023,kn=1026,Xn=1027,Mh=1028,Ja=1029,Ti=1030,$a=1031;var ja=1033,Jr=33776,$r=33777,jr=33778,Qr=33779,Qa=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37488,al=37489,to=37490,ll=37491,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,yl=37818,vl=37819,bl=37820,Ml=37821,Sl=36492,wl=36494,Tl=36495,El=36283,Al=36284,eo=36285,Rl=36286;var gr=2300,_a=2301,aa=2302,Hc=2303,Wc=2400,Xc=2401,qc=2402;var vf=3200;var no=0,bf=1,li="",Le="srgb",_r="srgb-linear",xr="linear",ge="srgb";var la=7680;var Mf=519,Sf=512,wf=513,Tf=514,Sh=515,Ef=516,Af=517,wh=518,Th=519,Eh=35044;var Ah="300 es",mn=2e3,Es=2001;function Am(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rm.Float16Array=Float16Array);function Cm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=yr("canvas");return i.style.display="block",i}var ud={},As=null;function vr(...i){let t="THREE."+i.shift();As?As("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Cf(i);let t="THREE."+i.shift();if(As)As("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Cf(i);let t="THREE."+i.shift();if(As)As("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in ud||(ud[t]=!0,Jt(...i))}function Pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[ca]:ca,[ua]:pa,[da]:da,[Ts]:fa,[ha]:ha,[pa]:ua,[ma]:ma,[fa]:Ts},Tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,dr=Math.PI/180,Gi=180/Math.PI;function ci(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Rh(i,t){return(i%t+t)%t}function Pm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Im(i,t,e){return i!==t?(e-i)/(t-i):0}function fr(i,t,e){return(1-e)*i+e*t}function Lm(i,t,e,n){return fr(i,t,1-Math.exp(-e*n))}function Dm(i,t=1){return t-Math.abs(Rh(i,t*2)-t)}function Nm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Um(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Om(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fm(i,t){return i+Math.random()*(t-i)}function Bm(i){return i*(.5-Math.random())}function zm(i){i!==void 0&&(dd=i);let t=dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function km(i){return i*dr}function Gm(i){return i*Gi}function Vm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wm(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),p=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*p,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*p,a*c);break;case"ZXZ":i.set(l*p,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*u,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*u,a*c);break;case"ZYZ":i.set(l*u,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ch(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ph(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Cl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pe={DEG2RAD:dr,RAD2DEG:Gi,generateUUID:ci,clamp:ne,euclideanModulo:Rh,mapLinear:Pm,inverseLerp:Im,lerp:fr,damp:Lm,pingpong:Dm,smoothstep:Nm,smootherstep:Um,randInt:Om,randFloat:Fm,randFloatSpread:Bm,seededRandom:zm,degToRad:km,radToDeg:Gm,isPowerOfTwo:Vm,ceilPowerOfTwo:Hm,floorPowerOfTwo:io,setQuaternionFromProperEuler:Wm,normalize:Ph,denormalize:Ch},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],d=r[o+0],f=r[o+1],u=r[o+2],y=r[o+3];if(p!==y||l!==d||c!==f||h!==u){let m=l*d+c*f+h*u+p*y;m<0&&(d=-d,f=-f,u=-u,y=-y,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A,l=l*g+d*a,c=c*g+f*a,h=h*g+u*a,p=p*g+y*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+u*a,p=p*g+y*a;let b=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=b,c*=b,h*=b,p*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[o],d=r[o+1],f=r[o+2],u=r[o+3];return t[e]=a*u+h*p+l*f-c*d,t[e+1]=l*u+h*d+c*p-a*f,t[e+2]=c*u+h*f+a*d-l*p,t[e+3]=h*u-a*p-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),p=a(r/2),d=l(n/2),f=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"YXZ":this._x=d*h*p+c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"ZXY":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p-d*f*u;break;case"ZYX":this._x=d*h*p-c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p+d*f*u;break;case"YZX":this._x=d*h*p+c*f*u,this._y=c*f*p+d*h*u,this._z=c*h*u-d*f*p,this._w=c*h*p-d*f*u;break;case"XZY":this._x=d*h*p-c*f*u,this._y=c*f*p-d*h*u,this._z=c*h*u+d*f*p,this._w=c*h*p+d*f*u;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],p=e[10],d=n+a+p;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>p){let f=2*Math.sqrt(1+n-a-p);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>p){let f=2*Math.sqrt(1+a-n-p);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+p-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*h,this.y=n+l*h+a*c-r*p,this.z=s+l*p+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_c=new F,fd=new ke,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],p=n[7],d=n[2],f=n[5],u=n[8],y=s[0],m=s[3],g=s[6],b=s[1],A=s[4],M=s[7],E=s[2],S=s[5],_=s[8];return r[0]=o*y+a*b+l*E,r[3]=o*m+a*A+l*S,r[6]=o*g+a*M+l*_,r[1]=c*y+h*b+p*E,r[4]=c*m+h*A+p*S,r[7]=c*g+h*M+p*_,r[2]=d*y+f*b+u*E,r[5]=d*m+f*A+u*S,r[8]=d*g+f*M+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=h*o-a*c,d=a*l-h*r,f=c*r-o*l,u=e*p+n*d+s*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return t[0]=p*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xc=new te,pd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),md=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xm(){let i={enabled:!0,workingColorSpace:_r,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=ii(s.r),s.g=ii(s.g),s.b=ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===li?xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_r]:{primaries:t,whitePoint:n,transfer:xr,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ge,toXYZ:pd,fromXYZ:md,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}var he=Xm();function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=yr("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qm=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Ym=0,vc=new F,je=class i extends Tn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=$e,o=ji,a=Pn,l=sn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=ci(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gi:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gi:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=ph;je.DEFAULT_ANISOTROPY=1;var xe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],d=l[1],f=l[5],u=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-y)<.01&&Math.abs(u-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+y)<.1&&Math.abs(u+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(f+1)/2,E=(g+1)/2,S=(h+d)/4,_=(p+y)/4,v=(u+m)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=_/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=v/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=_/r,s=v/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-u)*(m-u)+(p-y)*(p-y)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-u)/b,this.y=(p-y)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends Tn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},br=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var va=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,p,d,f,u,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,p,d,f,u,y,m)}set(t,e,n,s,r,o,a,l,c,h,p,d,f,u,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=d,g[3]=f,g[7]=u,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*p,u=a*h,y=a*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=f+u*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=u+f*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,f=l*p,u=c*h,y=c*p;e[0]=d+y*a,e[4]=u*a-f,e[8]=o*c,e[1]=o*p,e[5]=o*h,e[9]=-a,e[2]=f*a-u,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,f=l*p,u=c*h,y=c*p;e[0]=d-y*a,e[4]=-o*p,e[8]=u+f*a,e[1]=f+u*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,f=o*p,u=a*h,y=a*p;e[0]=l*h,e[4]=u*c-f,e[8]=d*c+y,e[1]=l*p,e[5]=y*c+d,e[9]=f*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,f=o*c,u=a*l,y=a*c;e[0]=l*h,e[4]=y-d*p,e[8]=u*p+f,e[1]=p,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*p+u,e[10]=d-y*p}else if(t.order==="XZY"){let d=o*l,f=o*c,u=a*l,y=a*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=d*p+y,e[5]=o*h,e[9]=f*p-u,e[2]=u*p-f,e[6]=a*h,e[10]=y*p+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zm,t,Km)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),di.crossVectors(n,an),di.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),di.crossVectors(n,an)),di.normalize(),Co.crossVectors(an,di),s[0]=di.x,s[4]=Co.x,s[8]=an.x,s[1]=di.y,s[5]=Co.y,s[9]=an.y,s[2]=di.z,s[6]=Co.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],p=n[5],d=n[9],f=n[13],u=n[2],y=n[6],m=n[10],g=n[14],b=n[3],A=n[7],M=n[11],E=n[15],S=s[0],_=s[4],v=s[8],I=s[12],L=s[1],V=s[5],J=s[9],P=s[13],B=s[2],C=s[6],N=s[10],U=s[14],W=s[3],X=s[7],$=s[11],mt=s[15];return r[0]=o*S+a*L+l*B+c*W,r[4]=o*_+a*V+l*C+c*X,r[8]=o*v+a*J+l*N+c*$,r[12]=o*I+a*P+l*U+c*mt,r[1]=h*S+p*L+d*B+f*W,r[5]=h*_+p*V+d*C+f*X,r[9]=h*v+p*J+d*N+f*$,r[13]=h*I+p*P+d*U+f*mt,r[2]=u*S+y*L+m*B+g*W,r[6]=u*_+y*V+m*C+g*X,r[10]=u*v+y*J+m*N+g*$,r[14]=u*I+y*P+m*U+g*mt,r[3]=b*S+A*L+M*B+E*W,r[7]=b*_+A*V+M*C+E*X,r[11]=b*v+A*J+M*N+E*$,r[15]=b*I+A*P+M*U+E*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],p=t[6],d=t[10],f=t[14],u=t[3],y=t[7],m=t[11],g=t[15],b=l*f-c*d,A=a*f-c*p,M=a*d-l*p,E=o*f-c*h,S=o*d-l*h,_=o*p-a*h;return e*(y*b-m*A+g*M)-n*(u*b-m*E+g*S)+s*(u*A-y*E+g*_)-r*(u*M-y*S+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],p=t[9],d=t[10],f=t[11],u=t[12],y=t[13],m=t[14],g=t[15],b=e*a-n*o,A=e*l-s*o,M=e*c-r*o,E=n*l-s*a,S=n*c-r*a,_=s*c-r*l,v=h*y-p*u,I=h*m-d*u,L=h*g-f*u,V=p*m-d*y,J=p*g-f*y,P=d*g-f*m,B=b*P-A*J+M*V+E*L-S*I+_*v;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/B;return t[0]=(a*P-l*J+c*V)*C,t[1]=(s*J-n*P-r*V)*C,t[2]=(y*_-m*S+g*E)*C,t[3]=(d*S-p*_-f*E)*C,t[4]=(l*L-o*P-c*I)*C,t[5]=(e*P-s*L+r*I)*C,t[6]=(m*M-u*_-g*A)*C,t[7]=(h*_-d*M+f*A)*C,t[8]=(o*J-a*L+c*v)*C,t[9]=(n*L-e*J-r*v)*C,t[10]=(u*S-y*M+g*b)*C,t[11]=(p*M-h*S-f*b)*C,t[12]=(a*I-o*V-l*v)*C,t[13]=(e*V-n*I+s*v)*C,t[14]=(y*A-u*E-m*b)*C,t[15]=(h*E-p*A+d*b)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,p=a+a,d=r*c,f=r*h,u=r*p,y=o*h,m=o*p,g=a*p,b=l*c,A=l*h,M=l*p,E=n.x,S=n.y,_=n.z;return s[0]=(1-(y+g))*E,s[1]=(f+M)*E,s[2]=(u-A)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(m+b)*S,s[7]=0,s[8]=(u+A)*_,s[9]=(m-b)*_,s[10]=(1-(d+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(o=-o),bn.copy(this);let c=1/o,h=1/a,p=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,e.setFromRotationMatrix(bn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=mn,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,y;if(l)u=r/(o-r),y=o*r/(o-r);else if(a===mn)u=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Es)u=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=mn,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),u,y;if(l)u=1/(o-r),y=o/(o-r);else if(a===mn)u=-2/(o-r),y=-(o+r)/(o-r);else if(a===Es)u=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new F,bn=new fe,Zm=new F(0,0,0),Km=new F(1,1,1),di=new F,Co=new F,an=new F,gd=new fe,_d=new ke,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],p=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Jm=0,xd=new F,cs=new ke,jn=new fe,Po=new F,sr=new F,$m=new F,jm=new ke,yd=new F(1,0,0),vd=new F(0,1,0),bd=new F(0,0,1),Md={type:"added"},Qm={type:"removed"},hs={type:"childadded",child:null},bc={type:"childremoved",child:null},Mc=!0,Sc=!0,Be=class i extends Tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Gn,n=new ke,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new te}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Mc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(yd,t)}rotateY(t){return this.rotateOnAxis(vd,t)}rotateZ(t){return this.rotateOnAxis(bd,t)}translateOnAxis(t,e){return xd.copy(t).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yd,t)}translateY(t){return this.translateOnAxis(vd,t)}translateZ(t){return this.translateOnAxis(bd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(sr,Po,this.up):jn.lookAt(Po,sr,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(jn),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Md),hs.child=t,this.dispatchEvent(hs),hs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qm),bc.child=t,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Md),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,$m),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,jm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),p=o(t.shapes),d=o(t.skeletons),f=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};Be.DEFAULT_UP=new F(0,1,0);var Ce=class extends Be{constructor(){super(),this.isGroup=!0,this.type="Group"}},t0={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),f=.02,u=.005;c.inputState.pinching&&d>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Rh(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=wc(o,r,t+1/3),this.g=wc(o,r,t),this.b=wc(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Le){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return he.workingToColorSpace(Xe.copy(this),t),Math.round(ne(Xe.r*255,0,255))*65536+Math.round(ne(Xe.g*255,0,255))*256+Math.round(ne(Xe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=h<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Le){he.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mn),this.setHSL(Mn.h+t,Mn.s+e,Mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mn),t.getHSL(Ui),Mn.s===0&&(Mn.h=Ui.h),Ui.s===0&&(Ui.h=Mn.h);let n=fr(Mn.h,Ui.h,e),s=fr(Mn.s,Ui.s,e),r=fr(Mn.l,Ui.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new jt;jt.NAMES=Lf;var Sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},wr=class extends Be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sn=new F,Qn=new F,Tc=new F,ti=new F,us=new F,ds=new F,Sd=new F,Ec=new F,Ac=new F,Rc=new F,Cc=new xe,Pc=new xe,Ic=new xe,Ps=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Sn.subVectors(t,e),s.cross(Sn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Sn.subVectors(s,e),Qn.subVectors(n,e),Tc.subVectors(t,e);let o=Sn.dot(Sn),a=Sn.dot(Qn),l=Sn.dot(Tc),c=Qn.dot(Qn),h=Qn.dot(Tc),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let d=1/p,f=(c*l-a*h)*d,u=(o*h-a*l)*d;return r.set(1-f-u,u,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(o,ti.y),l.addScaledVector(a,ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Cc,r.x),o.addScaledVector(Pc,r.y),o.addScaledVector(Ic,r.z),o}static isFrontFacing(t,e,n,s){return Sn.subVectors(n,e),Qn.subVectors(t,e),Sn.cross(Qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Sn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;us.subVectors(s,n),ds.subVectors(r,n),Ec.subVectors(t,n);let l=us.dot(Ec),c=ds.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=us.dot(Ac),p=ds.dot(Ac);if(h>=0&&p<=h)return e.copy(s);let d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(us,o);Rc.subVectors(t,r);let f=us.dot(Rc),u=ds.dot(Rc);if(u>=0&&f<=u)return e.copy(r);let y=f*c-l*u;if(y<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ds,a);let m=h*u-f*p;if(m<=0&&p-h>=0&&f-u>=0)return Sd.subVectors(r,s),a=(p-h)/(p-h+(f-u)),e.copy(s).addScaledVector(Sd,a);let g=1/(m+y+d);return o=y*g,a=d*g,e.copy(n).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(t.matrixWorld),this.union(Io)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(rr),Lo.subVectors(this.max,rr),fs.subVectors(t.a,rr),ps.subVectors(t.b,rr),ms.subVectors(t.c,rr),!Lc(e0,fs,ps,ms,Lo)))return!1;fi.subVectors(ps,fs),pi.subVectors(ms,ps),Oi.subVectors(fs,ms);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Oi.z,Oi.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Oi.z,0,-Oi.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Oi.y,Oi.x,0];return Lc(e,fs,ps,ms,Lo)?(Do.crossVectors(fi,pi),e=[Do.x,Do.y,Do.z],Lc(e,fs,ps,ms,Lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new F,new F,new F,new F,new F,new F,new F,new F],wn=new F,Io=new gn,fs=new F,ps=new F,ms=new F,fi=new F,pi=new F,Oi=new F,rr=new F,Lo=new F,Do=new F,Fi=new F,e0=[1,0,0,0,1,0,0,0,1];function Lc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Fi.fromArray(i,r);let a=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),l=t.dot(Fi),c=e.dot(Fi),h=n.dot(Fi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Re=new F,No=new _t,n0=0,Je=class extends Tn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Eh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Cl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ch(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ph(t,this.array)}};var Is=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ls=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},i0=new gn,or=new F,Dc=new F,Vi=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):i0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Dc)),this.expandByPoint(or.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},s0=0,pn=new fe,Nc=new Be,gs=new F,ln=new gn,ar=new gn,On=new F,Uo=new F,Oo=new F,Te=class i extends Tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Am(t)?Ls:Is)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Uo.addVectors(this.boundingBox.min,ln.min),Oo.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Uo),this.boundingBox.expandByPoint(Oo)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Uo.addVectors(ln.min,ar.min),Oo.addVectors(ln.max,ar.max),ln.expandByPoint(Uo),ln.expandByPoint(Oo)):(ln.expandByPoint(ar.min),ln.expandByPoint(ar.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),On.add(gs)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new F,l[I]=new F;let h=new F,p=new F,d=new F,f=new _t,u=new _t,y=new _t,m=new F,g=new F;function b(I,L,V){c[I]=c[L]=c[V]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,L),d.fromBufferAttribute(n,V),f.fromBufferAttribute(r,I),u.fromBufferAttribute(r,L),y.fromBufferAttribute(r,V),p.sub(h),d.sub(h),u.sub(f),y.sub(f);let J=1/(u.x*y.y-y.x*u.y);isFinite(J)&&(m.copy(p).multiplyScalar(y.y).addScaledVector(d,-u.y).multiplyScalar(J),g.copy(d).multiplyScalar(u.x).addScaledVector(p,-y.x).multiplyScalar(J),a[I].add(m),a[L].add(m),a[V].add(m),l[I].add(g),l[L].add(g),l[V].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,L=A.length;I<L;++I){let V=A[I],J=V.start,P=V.count;for(let B=J,C=Math.min(t.count,J+P);B<C;B+=3)b(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new F,E=new F,S=new F,_=new F;function v(I){S.fromBufferAttribute(s,I),_.copy(S);let L=a[I];M.copy(L),M.sub(S.multiplyScalar(S.dot(L))).normalize(),M.lengthSq()===0&&(Math.abs(_.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(_,M).normalize()),E.crossVectors(_,L);let J=E.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,J)}for(let I=0,L=n.count;I<L;++I)c[I]&&v(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,p=new F;if(t)for(let d=0,f=t.count;d<f;d+=3){let u=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),p.subVectors(s,r),h.cross(p),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,p=a.normalized,d=new c.constructor(l.length*h),f=0,u=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?f=l[y]*a.data.stride+a.offset:f=l[y]*h;for(let g=0;g<h;g++)d[u++]=c[f++]}return new Je(d,h,p)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,p=c.length;h<p;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){let f=c[p];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let d=0,f=p.length;d<f;d++)h.push(p[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Eh,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ke=new F,Ds=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Cl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ch(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ph(t,this.data.array)}},Uc=new F,r0=new F,o0=new te,cn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Uc.subVectors(n,e).cross(r0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Uc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||o0.getNormalMatrix(t),s=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},a0=0,En=class extends Tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Hs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=ah,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new _t().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends En{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_s,lr=new F,xs=new F,ys=new F,vs=new _t,cr=new _t,Df=new fe,Fo=new F,hr=new F,Bo=new F,Td=new _t,Oc=new _t,Ed=new _t,Vn=class extends Be{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Te;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tr(e,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Ds(n,3,0,!1)),_s.setAttribute("uv",new Ds(n,2,3,!1))}this.geometry=_s,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),Df.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;zo(Fo.set(-.5,-.5,0),ys,o,xs,s,r),zo(hr.set(.5,-.5,0),ys,o,xs,s,r),zo(Bo.set(.5,.5,0),ys,o,xs,s,r),Td.set(0,0),Oc.set(1,0),Ed.set(1,1);let a=t.ray.intersectTriangle(Fo,hr,Bo,!1,lr);if(a===null&&(zo(hr.set(-.5,.5,0),ys,o,xs,s,r),Oc.set(0,1),a=t.ray.intersectTriangle(Fo,Bo,hr,!1,lr),a===null))return;let l=t.ray.origin.distanceTo(lr);l<t.near||l>t.far||e.push({distance:l,point:lr.clone(),uv:Ps.getInterpolation(lr,Fo,hr,Bo,Td,Oc,Ed,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function zo(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(cr.x=r*vs.x-s*vs.y,cr.y=s*vs.x+r*vs.y):cr.copy(vs),i.copy(t),i.x+=cr.x,i.y+=cr.y,i.applyMatrix4(Df)}var ni=new F,Fc=new F,ko=new F,Go=new F,Hi=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),ko.copy(e).sub(t).normalize(),Go.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ko),a=Go.dot(this.direction),l=-Go.dot(ko),c=Go.lengthSq(),h=Math.abs(1-o*o),p,d,f,u;if(h>0)if(p=o*l-a,d=o*a-l,u=r*h,p>=0)if(d>=-u)if(d<=u){let y=1/h;p*=y,d*=y,f=p*(p+o*d+2*a)+d*(o*p+d+2*l)+c}else d=r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d=-r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;else d<=-u?(p=Math.max(0,-(-o*r+a)),d=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c):d<=u?(p=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(p=Math.max(0,-(o*r+a)),d=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+d*(d+2*l)+c);else d=o>0?-r:r,p=Math.max(0,-(o*d+a)),f=-p*p+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fc).addScaledVector(ko,d),f}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(a=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,p=t.x-o.x,d=t.y-o.y,f=t.z-o.z,u=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,b=n.y-o.y,A=n.z-o.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),_,v,I,L,V,J,P,B,C,N,U,W;if(M>=E&&M>=S?(I=l,J=p,C=u,W=g,l>=0?(_=c,v=h,L=d,V=f,P=y,B=m,N=b,U=A):(_=h,v=c,L=f,V=d,P=m,B=y,N=A,U=b)):E>=S?(I=c,J=d,C=y,W=b,c>=0?(_=h,v=l,L=f,V=p,P=m,B=u,N=A,U=g):(_=l,v=h,L=p,V=f,P=u,B=m,N=g,U=A)):(I=h,J=f,C=m,W=A,h>=0?(_=l,v=c,L=p,V=d,P=u,B=y,N=g,U=b):(_=c,v=l,L=d,V=p,P=y,B=u,N=b,U=g)),I===0)return null;let X=_/I,$=v/I,mt=1/I,pt=L-X*J,vt=V-$*J,j=P-X*C,ut=B-$*C,Et=N-X*W,Nt=U-$*W,gt=Et*ut-Nt*j,At=pt*Nt-vt*Et,Wt=j*vt-ut*pt;if(s){if(gt<0||At<0||Wt<0)return null}else if((gt<0||At<0||Wt<0)&&(gt>0||At>0||Wt>0))return null;let Pt=gt+At+Wt;if(Pt===0)return null;let zt=mt*(gt*J+At*C+Wt*W);return(Pt>0?zt<0:zt>0)?null:this.at(zt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ba=class extends En{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ad=new fe,Bi=new Hi,Vo=new Vi,Rd=new F,Ho=new F,Wo=new F,Xo=new F,Cd=new F,Pd=new F,Id=new F,qo=new _t,Yo=new _t,Zo=new _t,Bc=new xe,Ko=new xe,Ld=new F,Jo=new F,Me=class extends Be{constructor(t=new Te,e=new ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ko.setScalar(0);for(let c=0,h=o.length;c<h;c++){let p=l[c];p!==0&&(Bc.fromBufferAttribute(o[c],e),a?Ko.addScaledVector(Bc,p):Ko.addScaledVector(Bc.sub(n),p))}n.add(Ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Vo.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Vo,Rd)===null||Bi.origin.distanceToSquared(Rd)>(t.far-t.near)**2))&&(Ad.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,y=d.length;u<y;u++){let m=d[u],g=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=A;M<E;M+=3){let S=a.getX(M),_=a.getX(M+1),v=a.getX(M+2);s=$o(this,g,t,n,c,h,p,S,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=u,g=y;m<g;m+=3){let b=a.getX(m),A=a.getX(m+1),M=a.getX(m+2);s=$o(this,o,t,n,c,h,p,b,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,y=d.length;u<y;u++){let m=d[u],g=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,E=A;M<E;M+=3){let S=M,_=M+1,v=M+2;s=$o(this,g,t,n,c,h,p,S,_,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=u,g=y;m<g;m+=3){let b=m,A=m+1,M=m+2;s=$o(this,o,t,n,c,h,p,b,A,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function l0(i,t,e,n,s,r,o,a){let l;if(t.side===Ge?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;Jo.copy(a),Jo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jo);return c<e.near||c>e.far?null:{distance:c,point:Jo.clone(),object:i}}function $o(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ho),i.getVertexAttribute("position",l,Wo),i.getVertexAttribute("position",c,Xo);let h=l0(i,t,e,n,Ho,Wo,Xo,Ld);if(h){let p=new F;Ps.getBarycoord(Ld,Ho,Wo,Xo,p),s&&(i.getVertexAttribute("uv",a,qo),i.getVertexAttribute("uv",l,Yo),i.getVertexAttribute("uv",c,Zo),h.uv=new _t().addScaledVector(qo,p.x).addScaledVector(Yo,p.y).addScaledVector(Zo,p.z)),r&&(i.getVertexAttribute("uv1",a,qo),i.getVertexAttribute("uv1",l,Yo),i.getVertexAttribute("uv1",c,Zo),h.uv1=new _t().addScaledVector(qo,p.x).addScaledVector(Yo,p.y).addScaledVector(Zo,p.z)),o&&(i.getVertexAttribute("normal",a,Cd),i.getVertexAttribute("normal",l,Pd),i.getVertexAttribute("normal",c,Id),h.normal=new F().addScaledVector(Cd,p.x).addScaledVector(Pd,p.y).addScaledVector(Id,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Ps.getNormal(Ho,Wo,Xo,d.normal),h.face=d,h.barycoord=p}return h}var Ma=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=we,h=we,p,d){super(null,o,a,l,c,h,s,r,p,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zi=new Vi,c0=new _t(.5,.5),jo=new F,_i=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],p=r[5],d=r[6],f=r[7],u=r[8],y=r[9],m=r[10],g=r[11],b=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-o,f-h,g-u,E-b).normalize(),s[1].setComponents(c+o,f+h,g+u,E+b).normalize(),s[2].setComponents(c+a,f+p,g+y,E+A).normalize(),s[3].setComponents(c-a,f-p,g-y,E-A).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,E-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,E-M).normalize(),e===mn)s[5].setComponents(c+l,f+d,g+m,E+M).normalize();else if(e===Es)s[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){zi.center.set(0,0,0);let e=c0.distanceTo(t.center);return zi.radius=.7071067811865476+e,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(jo.x=s.normal.x>0?t.max.x:t.min.x,jo.y=s.normal.y>0?t.max.y:t.min.y,jo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dd=new fe,Sa=class i{constructor(){this.coordinateSystem=mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(Dd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new _i),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var wa=class extends En{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nd=new fe,Yc=new Hi,Qo=new Vi,ta=new F,Er=class extends Be{constructor(t=new Te,e=new wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Nd.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(Nd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,p=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let u=d,y=f;u<y;u++){let m=c.getX(u);ta.fromBufferAttribute(p,m),Ud(ta,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let u=d,y=f;u<y;u++)ta.fromBufferAttribute(p,u),Ud(ta,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ud(i,t,e,n,s,r,o){let a=Yc.distanceSqToPoint(i);if(a<e){let l=new F;Yc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ar=class extends je{constructor(t=[],e=ai,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},si=class extends je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends je{constructor(t,e,n=Rn,s,r,o,a=we,l=we,c,h=kn,p=1){if(h!==kn&&h!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:p};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Rr=class extends ri{constructor(t,e=Rn,n=ai,s,r,o=we,a=we,l,c=kn){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Cr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},un=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],p=[],d=0,f=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(p,2));function u(y,m,g,b,A,M,E,S,_,v,I){let L=M/_,V=E/v,J=M/2,P=E/2,B=S/2,C=_+1,N=v+1,U=0,W=0,X=new F;for(let $=0;$<N;$++){let mt=$*V-P;for(let pt=0;pt<C;pt++){let vt=pt*L-J;X[y]=vt*b,X[m]=mt*A,X[g]=B,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[g]=S>0?1:-1,h.push(X.x,X.y,X.z),p.push(pt/_),p.push(1-$/v),U+=1}}for(let $=0;$<v;$++)for(let mt=0;mt<_;mt++){let pt=d+mt+C*$,vt=d+mt+C*($+1),j=d+(mt+1)+C*($+1),ut=d+(mt+1)+C*$;l.push(pt,vt,ut),l.push(vt,j,ut),W+=6}a.addGroup(f,W,I),f+=W,d+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var en=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],d=[],f=[],u=0,y=[],m=n/2,g=0;b(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new le(p,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function b(){let M=new F,E=new F,S=0,_=(e-t)/n;for(let v=0;v<=r;v++){let I=[],L=v/r,V=L*(e-t)+t;for(let J=0;J<=s;J++){let P=J/s,B=P*l+a,C=Math.sin(B),N=Math.cos(B);E.x=V*C,E.y=-L*n+m,E.z=V*N,p.push(E.x,E.y,E.z),M.set(C,_,N).normalize(),d.push(M.x,M.y,M.z),f.push(P,1-L),I.push(u++)}y.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let L=y[I][v],V=y[I+1][v],J=y[I+1][v+1],P=y[I][v+1];(t>0||I!==0)&&(h.push(L,V,P),S+=3),(e>0||I!==r-1)&&(h.push(V,J,P),S+=3)}c.addGroup(g,S,0),g+=S}function A(M){let E=u,S=new _t,_=new F,v=0,I=M===!0?t:e,L=M===!0?1:-1;for(let J=1;J<=s;J++)p.push(0,m*L,0),d.push(0,L,0),f.push(.5,.5),u++;let V=u;for(let J=0;J<=s;J++){let B=J/s*l+a,C=Math.cos(B),N=Math.sin(B);_.x=I*N,_.y=m*L,_.z=I*C,p.push(_.x,_.y,_.z),d.push(0,L,0),S.x=C*.5+.5,S.y=N*.5*L+.5,f.push(S.x,S.y),u++}for(let J=0;J<s;J++){let P=E+J,B=V+J;M===!0?h.push(B,B+1,P):h.push(B+1,B,P),v+=3}c.addGroup(g,v,M===!0?1:2),g+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Pr=class i extends en{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new fe;for(let f=0;f<=t;f++){let u=f/t;s[f]=this.getTangentAt(u,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,u))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],f*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Us=class extends dn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*p+this.aX,c=d*p+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends Us{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,p){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+p)+(l-a)/p;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Od=new F,Fd=new F,zc=new Ih,kc=new Ih,Gc=new Ih,Ea=class extends dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Fd.subVectors(s[0],s[1]).add(s[0]),c=Fd);let p=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(p),f),y=Math.pow(p.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),u<1e-4&&(u=y),m<1e-4&&(m=y),zc.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,u,y,m),kc.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,u,y,m),Gc.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,u,y,m)}else this.curveType==="catmullrom"&&(zc.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),kc.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),Gc.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return n.set(zc.calc(l),kc.calc(l),Gc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function h0(i,t){let e=1-i;return e*e*t}function u0(i,t){return 2*(1-i)*i*t}function d0(i,t){return i*i*t}function pr(i,t,e,n){return h0(i,t)+u0(i,e)+d0(i,n)}function f0(i,t){let e=1-i;return e*e*e*t}function p0(i,t){let e=1-i;return 3*e*e*i*t}function m0(i,t){return 3*(1-i)*i*i*t}function g0(i,t){return i*i*i*t}function mr(i,t,e,n,s){return f0(i,t)+p0(i,e)+m0(i,n)+g0(i,s)}var Ir=class extends dn{constructor(t=new _t,e=new _t,n=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends dn{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,s.x,r.x,o.x,a.x),mr(t,s.y,r.y,o.y,a.y),mr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lr=class extends dn{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends dn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends dn{constructor(t=new _t,e=new _t,n=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new _t){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends dn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,s.x,r.x,o.x),pr(t,s.y,r.y,o.y),pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wi=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],p=s[o>s.length-3?s.length-1:o+2];return n.set(Bd(a,l.x,c.x,h.x,p.x),Bd(a,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},Zc=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Ea,CubicBezierCurve:Ir,CubicBezierCurve3:Aa,EllipseCurve:Us,LineCurve:Lr,LineCurve3:Ra,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:Ca,SplineCurve:Wi}),Pa=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Zc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xi=class extends Pa{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Lr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Dr(this.currentPoint.clone(),new _t(t,e),new _t(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ir(this.currentPoint.clone(),new _t(t,e),new _t(n,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Us(t,e,n,s,r,o,a,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class extends Xi{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Xi().fromJSON(s))}return this}};function _0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Nf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=M0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,p=l;for(let d=e;d<s;d+=e){let f=i[d],u=i[d+1];f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>p&&(p=u)}c=Math.max(h-a,p-l),c=c!==0?32767/c:0}return Nr(r,o,e,a,l,c,0),o}function Nf(i,t,e,n,s){let r;if(s===D0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=zd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zd(o/n|0,i[o],i[o+1],r);return r&&Fs(r,r.next)&&(Or(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Se(e.prev,e,e.next)===0)){if(Or(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Nr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?y0(i,n,s,r):x0(i)){t.push(l.i,i.i,c.i),Or(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=v0(qi(i),t),Nr(i,t,e,n,s,r,2)):o===2&&b0(i,t,e,n,s,r):Nr(qi(i),t,e,n,s,r,1);break}}}function x0(i){let t=i.prev,e=i,n=i.next;if(Se(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),p=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=d&&u.y>=p&&u.y<=f&&ur(s,a,r,l,o,c,u.x,u.y)&&Se(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function y0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,p=r.y,d=o.y,f=Math.min(a,l,c),u=Math.min(h,p,d),y=Math.max(a,l,c),m=Math.max(h,p,d),g=Kc(f,u,t,e,n),b=Kc(y,m,t,e,n),A=i.prevZ,M=i.nextZ;for(;A&&A.z>=g&&M&&M.z<=b;){if(A.x>=f&&A.x<=y&&A.y>=u&&A.y<=m&&A!==s&&A!==o&&ur(a,h,l,p,c,d,A.x,A.y)&&Se(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=y&&M.y>=u&&M.y<=m&&M!==s&&M!==o&&ur(a,h,l,p,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=y&&A.y>=u&&A.y<=m&&A!==s&&A!==o&&ur(a,h,l,p,c,d,A.x,A.y)&&Se(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=y&&M.y>=u&&M.y<=m&&M!==s&&M!==o&&ur(a,h,l,p,c,d,M.x,M.y)&&Se(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function v0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Fs(n,s)&&Of(n,e,e.next,s)&&Ur(n,s)&&Ur(s,n)&&(t.push(n.i,e.i,s.i),Or(e),Or(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function b0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&P0(o,a)){let l=Ff(o,a);o=qi(o,o.next),l=qi(l,l.next),Nr(o,t,e,n,s,r,0),Nr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function M0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(C0(c))}s.sort(S0);for(let r=0;r<s.length;r++)e=w0(s[r],e);return e}function S0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function w0(i,t){let e=T0(i,t);if(!e)return t;let n=Ff(e,i);return qi(n,n.next),qi(e,e.next)}function T0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,o=e.x<e.next.x?e:e.next,p===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Uf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Ur(e,i)&&(p<h||p===h&&(e.x>o.x||e.x===o.x&&E0(o,e)))&&(o=e,h=p)}e=e.next}while(e!==a);return o}function E0(i,t){return Se(i.prev,i,t.prev)<0&&Se(t.next,i,i.next)<0}function A0(i,t,e,n){let s=i;do s.z===0&&(s.z=Kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R0(s)}function R0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Uf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ur(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Uf(i,t,e,n,s,r,o,a)}function P0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I0(i,t)&&(Ur(i,t)&&Ur(t,i)&&L0(i,t)&&(Se(i.prev,i,t.prev)||Se(i,t.prev,t))||Fs(i,t)&&Se(i.prev,i,i.next)>0&&Se(t.prev,t,t.next)>0)}function Se(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Of(i,t,e,n){let s=na(Se(i,t,e)),r=na(Se(i,t,n)),o=na(Se(e,n,i)),a=na(Se(e,n,t));return!!(s!==r&&o!==a||s===0&&ea(i,e,t)||r===0&&ea(i,n,t)||o===0&&ea(e,i,n)||a===0&&ea(e,t,n))}function ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function na(i){return i>0?1:i<0?-1:0}function I0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Of(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return Se(i.prev,i,i.next)<0?Se(i,t,i.next)>=0&&Se(i,i.prev,t)>=0:Se(i,t,i.prev)<0||Se(i,i.next,t)<0}function L0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ff(i,t){let e=Jc(i.i,i.x,i.y),n=Jc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zd(i,t,e,n){let s=Jc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Or(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var $c=class{static triangulate(t,e,n=2){return _0(t,e,n)}},ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kd(t),Gd(n,t);let o=t.length;e.forEach(kd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Gd(n,e[l]);let a=$c.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fr=class i extends Te{constructor(t=new Os([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:N0,A,M=!1,E,S,_,v;if(g){A=g.getSpacedPoints(h),M=!0,d=!1;let ft=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,ft),S=new F,_=new F,v=new F}d||(m=0,f=0,u=0,y=0);let I=a.extractPoints(c),L=I.shape,V=I.holes;!ki.isClockWise(L)&&(L=L.reverse());for(let ft=0,wt=V.length;ft<wt;ft++){let St=V[ft];ki.isClockWise(St)&&(V[ft]=St.reverse())}function P(ft){let St=10000000000000001e-36,Ft=ft[0];for(let Ct=1;Ct<=ft.length;Ct++){let D=Ct%ft.length,O=ft[D],z=O.x-Ft.x,H=O.y-Ft.y,Y=z*z+H*H,R=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(Ft.x),Math.abs(Ft.y)),ot=St*R*R;if(Y<=ot){ft.splice(D,1),Ct--;continue}Ft=O}}P(L),V.forEach(P);let B=V.length,C=L;for(let ft=0;ft<B;ft++){let wt=V[ft];L=L.concat(wt)}function N(ft,wt,St){return wt||Kt("ExtrudeGeometry: vec does not exist"),ft.clone().addScaledVector(wt,St)}let U=L.length;function W(ft,wt,St){let Ft,Ct,D,O=ft.x-wt.x,z=ft.y-wt.y,H=St.x-ft.x,Y=St.y-ft.y,R=O*O+z*z,ot=O*Y-z*H;if(Math.abs(ot)>Number.EPSILON){let K=Math.sqrt(R),Z=Math.sqrt(H*H+Y*Y),tt=wt.x-z/K,dt=wt.y+O/K,Q=St.x-Y/Z,it=St.y+H/Z,w=((Q-tt)*Y-(it-dt)*H)/(O*Y-z*H);Ft=tt+O*w-ft.x,Ct=dt+z*w-ft.y;let x=Ft*Ft+Ct*Ct;if(x<=2)return new _t(Ft,Ct);D=Math.sqrt(x/2)}else{let K=!1;O>Number.EPSILON?H>Number.EPSILON&&(K=!0):O<-Number.EPSILON?H<-Number.EPSILON&&(K=!0):Math.sign(z)===Math.sign(Y)&&(K=!0),K?(Ft=-z,Ct=O,D=Math.sqrt(R)):(Ft=O,Ct=z,D=Math.sqrt(R/2))}return new _t(Ft/D,Ct/D)}let X=[];for(let ft=0,wt=C.length,St=wt-1,Ft=ft+1;ft<wt;ft++,St++,Ft++)St===wt&&(St=0),Ft===wt&&(Ft=0),X[ft]=W(C[ft],C[St],C[Ft]);let $=[],mt,pt=X.concat();for(let ft=0,wt=B;ft<wt;ft++){let St=V[ft];mt=[];for(let Ft=0,Ct=St.length,D=Ct-1,O=Ft+1;Ft<Ct;Ft++,D++,O++)D===Ct&&(D=0),O===Ct&&(O=0),mt[Ft]=W(St[Ft],St[D],St[O]);$.push(mt),pt=pt.concat(mt)}let vt;if(m===0)vt=ki.triangulateShape(C,V);else{let ft=[],wt=[];for(let St=0;St<m;St++){let Ft=St/m,Ct=f*Math.cos(Ft*Math.PI/2),D=u*Math.sin(Ft*Math.PI/2)+y;for(let O=0,z=C.length;O<z;O++){let H=N(C[O],X[O],D);At(H.x,H.y,-Ct),Ft===0&&ft.push(H)}for(let O=0,z=B;O<z;O++){let H=V[O];mt=$[O];let Y=[];for(let R=0,ot=H.length;R<ot;R++){let K=N(H[R],mt[R],D);At(K.x,K.y,-Ct),Ft===0&&Y.push(K)}Ft===0&&wt.push(Y)}}vt=ki.triangulateShape(ft,wt)}let j=vt.length,ut=u+y;for(let ft=0;ft<U;ft++){let wt=d?N(L[ft],pt[ft],ut):L[ft];M?(_.copy(E.normals[0]).multiplyScalar(wt.x),S.copy(E.binormals[0]).multiplyScalar(wt.y),v.copy(A[0]).add(_).add(S),At(v.x,v.y,v.z)):At(wt.x,wt.y,0)}for(let ft=1;ft<=h;ft++)for(let wt=0;wt<U;wt++){let St=d?N(L[wt],pt[wt],ut):L[wt];M?(_.copy(E.normals[ft]).multiplyScalar(St.x),S.copy(E.binormals[ft]).multiplyScalar(St.y),v.copy(A[ft]).add(_).add(S),At(v.x,v.y,v.z)):At(St.x,St.y,p/h*ft)}for(let ft=m-1;ft>=0;ft--){let wt=ft/m,St=f*Math.cos(wt*Math.PI/2),Ft=u*Math.sin(wt*Math.PI/2)+y;for(let Ct=0,D=C.length;Ct<D;Ct++){let O=N(C[Ct],X[Ct],Ft);At(O.x,O.y,p+St)}for(let Ct=0,D=V.length;Ct<D;Ct++){let O=V[Ct];mt=$[Ct];for(let z=0,H=O.length;z<H;z++){let Y=N(O[z],mt[z],Ft);M?At(Y.x,Y.y+A[h-1].y,A[h-1].x+St):At(Y.x,Y.y,p+St)}}}Et(),Nt();function Et(){let ft=s.length/3;if(d){let wt=0,St=U*wt;for(let Ft=0;Ft<j;Ft++){let Ct=vt[Ft];Wt(Ct[2]+St,Ct[1]+St,Ct[0]+St)}wt=h+m*2,St=U*wt;for(let Ft=0;Ft<j;Ft++){let Ct=vt[Ft];Wt(Ct[0]+St,Ct[1]+St,Ct[2]+St)}}else{for(let wt=0;wt<j;wt++){let St=vt[wt];Wt(St[2],St[1],St[0])}for(let wt=0;wt<j;wt++){let St=vt[wt];Wt(St[0]+U*h,St[1]+U*h,St[2]+U*h)}}n.addGroup(ft,s.length/3-ft,0)}function Nt(){let ft=s.length/3,wt=0;gt(C,wt),wt+=C.length;for(let St=0,Ft=V.length;St<Ft;St++){let Ct=V[St];gt(Ct,wt),wt+=Ct.length}n.addGroup(ft,s.length/3-ft,1)}function gt(ft,wt){let St=ft.length;for(;--St>=0;){let Ft=St,Ct=St-1;Ct<0&&(Ct=ft.length-1);for(let D=0,O=h+m*2;D<O;D++){let z=U*D,H=U*(D+1),Y=wt+Ft+z,R=wt+Ct+z,ot=wt+Ct+H,K=wt+Ft+H;Pt(Y,R,ot,K)}}}function At(ft,wt,St){l.push(ft),l.push(wt),l.push(St)}function Wt(ft,wt,St){zt(ft),zt(wt),zt(St);let Ft=s.length/3,Ct=b.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);Zt(Ct[0]),Zt(Ct[1]),Zt(Ct[2])}function Pt(ft,wt,St,Ft){zt(ft),zt(wt),zt(Ft),zt(wt),zt(St),zt(Ft);let Ct=s.length/3,D=b.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);Zt(D[0]),Zt(D[1]),Zt(D[3]),Zt(D[1]),Zt(D[2]),Zt(D[3])}function zt(ft){s.push(l[ft*3+0]),s.push(l[ft*3+1]),s.push(l[ft*3+2])}function Zt(ft){r.push(ft.x),r.push(ft.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Zc[s.type]().fromJSON(s)),new i(n,t.options)}},N0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],d=t[s*3],f=t[s*3+1],u=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-p),new _t(d,1-u),new _t(y,1-g)]:[new _t(a,1-l),new _t(h,1-p),new _t(f,1-u),new _t(m,1-g)]}};function U0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Br=class i extends Te{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,p=new F,d=new _t,f=new F,u=new F,y=new F,m=0,g=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[b+1].x-t[b].x,g=t[b+1].y-t[b].y,f.x=g*1,f.y=-m,f.z=g*0,u.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(u)}for(let b=0;b<=e;b++){let A=n+b*h*s,M=Math.sin(A),E=Math.cos(A);for(let S=0;S<=t.length-1;S++){p.x=t[S].x*M,p.y=t[S].y,p.z=t[S].x*E,o.push(p.x,p.y,p.z),d.x=b/e,d.y=S/(t.length-1),a.push(d.x,d.y);let _=l[3*S+0]*M,v=l[3*S+1],I=l[3*S+0]*E;c.push(_,v,I)}}for(let b=0;b<e;b++)for(let A=0;A<t.length-1;A++){let M=A+b*t.length,E=M,S=M+t.length,_=M+t.length+1,v=M+1;r.push(E,S,v),r.push(_,v,S)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var zr=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,p=t/a,d=e/l,f=[],u=[],y=[],m=[];for(let g=0;g<h;g++){let b=g*d-o;for(let A=0;A<c;A++){let M=A*p-r;u.push(M,-b,0),y.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let A=b+c*g,M=b+c*(g+1),E=b+1+c*(g+1),S=b+1+c*g;f.push(A,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var An=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],p=new F,d=new F,f=[],u=[],y=[],m=[];for(let g=0;g<=n;g++){let b=[],A=g/n,M=o+A*a,E=t*Math.cos(M),S=Math.sqrt(t*t-E*E),_=0;g===0&&o===0?_=.5/e:g===n&&l===Math.PI&&(_=-.5/e);for(let v=0;v<=e;v++){let I=v/e,L=s+I*r;p.x=-S*Math.cos(L),p.y=E,p.z=S*Math.sin(L),u.push(p.x,p.y,p.z),d.copy(p).normalize(),y.push(d.x,d.y,d.z),m.push(I+_,1-A),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<e;b++){let A=h[g][b+1],M=h[g][b],E=h[g+1][b],S=h[g+1][b+1];(g!==0||o>0)&&f.push(A,M,S),(g!==n-1||l<Math.PI)&&f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],d=new F,f=new F,u=new F;for(let y=0;y<=n;y++){let m=o+y/n*a;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(b),f.y=(t+e*Math.cos(m))*Math.sin(b),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(b),d.y=t*Math.sin(b),u.subVectors(f,d).normalize(),h.push(u.x,u.y,u.z),p.push(g/s),p.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,b=(s+1)*(y-1)+m-1,A=(s+1)*(y-1)+m,M=(s+1)*y+m;l.push(g,b,M),l.push(b,A,M)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Vd(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Vd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=ts(i[e]);for(let s in n)t[s]=n[s]}return t}function Vd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function O0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Lh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var Bf={clone:ts,merge:Ye},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends En{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=B0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ts(t.uniforms),this.uniformsGroups=O0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends En{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var kr=class extends En{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=no,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},La=class extends En{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends En{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ia(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wc,endingEnd:Wc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xc:r=t,a=2*e-n;break;case qc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xc:o=t,l=2*n-e;break;case qc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,f=this._weightNext,u=(n-e)/(s-e),y=u*u,m=y*u,g=-d*m+2*d*y-d*u,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*u+1,A=(-1-f)*m+(1.5+f)*y+.5*u,M=f*m-f*y;for(let E=0;E!==a;++E)r[E]=g*o[h+E]+b*o[c+E]+A*o[l+E]+M*o[p+E];return r}},Ua=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),p=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*p+o[l+d]*h;return r}},Oa=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends xi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,p=this.outTangents;if(!h||!p){let u=(n-e)/(s-e),y=1-u;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*u;return r}let d=a*2,f=t-1;for(let u=0;u!==a;++u){let y=o[c+u],m=o[l+u],g=f*d+u*2,b=p[g],A=p[g+1],M=t*d+u*2,E=h[M],S=h[M+1],_=k0(n,e,b,E,s);r[u]=zf(_,y,A,S,m)}return r}};function zf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function z0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function k0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=zf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=z0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ia(t.settings)&&(n.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ia(this.settings)&&(Hd(this.settings.inTangents,t),Hd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ia(this.settings)&&(Wd(this.settings.inTangents,t),Wd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Cm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,d=p-n,f=p+n;for(let u=0;u!==n;++u){let y=e[p+u];if(y!==e[d+u]||y!==e[f+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[p+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ia(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Wd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}fn.prototype.ValueTypeName="";fn.prototype.TimeBufferType=Float32Array;fn.prototype.ValueBufferType=Float32Array;fn.prototype.DefaultInterpolation=_a;var yi=class extends fn{constructor(t,e,n){super(t,e,n)}};yi.prototype.ValueTypeName="bool";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=gr;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="color";var za=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="number";var ka=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},Gr=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends fn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=gr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends fn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,d=c.length;p<d;p+=2){let f=c[p],u=c[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kf=new Va,Ha=class{constructor(t){this.manager=t!==void 0?t:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends Be{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vc=new fe,Xd=new F,qd=new F,Bs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _i,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xd),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Es||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sa=new F,ra=new ke,Fn=new F,Hr=class extends Be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(sa,ra,Fn),Fn.x===1&&Fn.y===1&&Fn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Fn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},mi=new F,Yd=new _t,Zd=new _t,ze=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gi*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Yd,Zd),e.subVectors(Zd,Yd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},jc=class extends Bs{constructor(){super(new ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Gi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},zs=class extends Yi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new jc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Qc=class extends Bs{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0}},ks=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Wr=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},th=class extends Bs{constructor(){super(new Wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xr=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Be.DEFAULT_UP),this.updateMatrix(),this.target=new Be,this.shadow=new th}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ms=-90,Ss=1,Gs=class extends Be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(Ms,Ss,t,e);s.layers=this.layers,this.add(s);let r=new ze(Ms,Ss,t,e);r.layers=this.layers,this.add(r);let o=new ze(Ms,Ss,t,e);o.layers=this.layers,this.add(o);let a=new ze(Ms,Ss,t,e);a.layers=this.layers,this.add(a);let l=new ze(Ms,Ss,t,e);l.layers=this.layers,this.add(l);let c=new ze(Ms,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Es)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,d,f),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Wa=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Dh="\\[\\]\\.:\\/",G0=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",V0="[^"+Dh.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",Nh),W0=/(WCOD+)?/.source.replace("WCOD",V0),X0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Y0=new RegExp("^"+H0+W0+X0+q0+"$"),Z0=["material","materials","bones","map"],oa=["__proto__","constructor","prototype"],eh=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G0,"")}static parseTrackName(t){let e=Y0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oa.includes(n)||oa.includes(e.objectIndex)||oa.includes(s)||oa.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=eh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vb=new Float32Array(1);var Hn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ne(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ne(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var qr=class extends Tn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Uh(i,t,e,n){let s=K0(n);switch(e){case vh:return i*t;case Mh:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case Ti:return i*t*2/s.components*s.byteLength;case $a:return i*t*2/s.components*s.byteLength;case bh:return i*t*3/s.components*s.byteLength;case Pn:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jr:case Qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(i,16)*Math.max(t,8)/4;case Qa:case el:return Math.max(i,8)*Math.max(t,8)/2;case il:case sl:case ol:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rl:case to:case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case wl:case Tl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case El:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case eo:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case sn:case gh:return{byteLength:1,components:1};case Ws:case _h:case Cn:return{byteLength:2,components:1};case Za:case Ka:return{byteLength:2,components:4};case Rn:case Ya:case rn:return{byteLength:4,components:1};case xh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function eg(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,p),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let p=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,p);else{d.sort(s);let f=0;for(let u=1;u<d.length;u++){let y=d[f],m=d[u];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let u=0,y=d.length;u<y;u++){let m=d[u];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ig=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,mg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,gg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,u_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,v_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,w_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,T_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,k_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,H_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,J_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,tx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,lx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,cx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,hx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,px=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_x=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,vx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Mx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Sx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ex=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ax=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Px=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ix=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Dx=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,re={alphahash_fragment:ng,alphahash_pars_fragment:ig,alphamap_fragment:sg,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:ag,aomap_fragment:lg,aomap_pars_fragment:cg,batching_pars_vertex:hg,batching_vertex:ug,begin_vertex:dg,beginnormal_vertex:fg,bsdfs:pg,iridescence_fragment:mg,bumpmap_pars_fragment:gg,clipping_planes_fragment:_g,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:yg,clipping_planes_vertex:vg,color_fragment:bg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:wg,common:Tg,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Ag,displacementmap_vertex:Rg,emissivemap_fragment:Cg,emissivemap_pars_fragment:Pg,colorspace_fragment:Ig,colorspace_pars_fragment:Lg,envmap_fragment:Dg,envmap_common_pars_fragment:Ng,envmap_pars_fragment:Ug,envmap_pars_vertex:Og,envmap_physical_pars_fragment:Yg,envmap_vertex:Fg,fog_vertex:Bg,fog_pars_vertex:zg,fog_fragment:kg,fog_pars_fragment:Gg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Hg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Xg,lights_pars_begin:qg,lights_toon_fragment:Zg,lights_toon_pars_fragment:Kg,lights_phong_fragment:Jg,lights_phong_pars_fragment:$g,lights_physical_fragment:jg,lights_physical_pars_fragment:Qg,lights_fragment_begin:t_,lights_fragment_maps:e_,lights_fragment_end:n_,lightprobes_pars_fragment:i_,logdepthbuf_fragment:s_,logdepthbuf_pars_fragment:r_,logdepthbuf_pars_vertex:o_,logdepthbuf_vertex:a_,map_fragment:l_,map_pars_fragment:c_,map_particle_fragment:h_,map_particle_pars_fragment:u_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:f_,morphinstance_vertex:p_,morphcolor_vertex:m_,morphnormal_vertex:g_,morphtarget_pars_vertex:__,morphtarget_vertex:x_,normal_fragment_begin:y_,normal_fragment_maps:v_,normal_pars_fragment:b_,normal_pars_vertex:M_,normal_vertex:S_,normalmap_pars_fragment:w_,clearcoat_normal_fragment_begin:T_,clearcoat_normal_fragment_maps:E_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:R_,opaque_fragment:C_,packing:P_,premultiplied_alpha_fragment:I_,project_vertex:L_,dithering_fragment:D_,dithering_pars_fragment:N_,roughnessmap_fragment:U_,roughnessmap_pars_fragment:O_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:B_,shadowmap_vertex:z_,shadowmask_pars_fragment:k_,skinbase_vertex:G_,skinning_pars_vertex:V_,skinning_vertex:H_,skinnormal_vertex:W_,specularmap_fragment:X_,specularmap_pars_fragment:q_,tonemapping_fragment:Y_,tonemapping_pars_fragment:Z_,transmission_fragment:K_,transmission_pars_fragment:J_,uv_pars_fragment:$_,uv_pars_vertex:j_,uv_vertex:Q_,worldpos_vertex:tx,background_vert:ex,background_frag:nx,backgroundCube_vert:ix,backgroundCube_frag:sx,cube_vert:rx,cube_frag:ox,depth_vert:ax,depth_frag:lx,distance_vert:cx,distance_frag:hx,equirect_vert:ux,equirect_frag:dx,linedashed_vert:fx,linedashed_frag:px,meshbasic_vert:mx,meshbasic_frag:gx,meshlambert_vert:_x,meshlambert_frag:xx,meshmatcap_vert:yx,meshmatcap_frag:vx,meshnormal_vert:bx,meshnormal_frag:Mx,meshphong_vert:Sx,meshphong_frag:wx,meshphysical_vert:Tx,meshphysical_frag:Ex,meshtoon_vert:Ax,meshtoon_frag:Rx,points_vert:Cx,points_frag:Px,shadow_vert:Ix,shadow_frag:Lx,sprite_vert:Dx,sprite_frag:Nx},oo=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new un(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Ki});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===ji&&(e.minFilter=$e),new Gs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Me(new un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ai||t.mapping===wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(i,t,e){return new oo(i,{minFilter:ji,generateMipmaps:t,type:Cn,colorSpace:_r,depthBuffer:e})}function qs(i,t,e){return new nn({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:Ge,blending:Ki,depthTest:!1,depthWrite:!1})}function Gf(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Vf(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ux=256,Hf=256,Ox=512,Bh=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(io(6/r),16),Ux),a=Math.min(2*o,Hf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Dl(o,!1,!1),n.texture.minFilter=$e);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Fx());let d=this._blurMaterial.uniforms;return d.envMap.value=p.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(p.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ai||t.mapping===wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(io(s),Hf),Ox);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Fx(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Yn={basic:{uniforms:Ye([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:Ye([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:Ye([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:Ye([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:Ye([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:Ye([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:Ye([Bt.points,Bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:Ye([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:Ye([Bt.common,Bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:Ye([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:Ye([Bt.sprite,Bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:Ye([Bt.common,Bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:Ye([Bt.lights,Bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Yn.physical={uniforms:Ye([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Pl={r:0,b:0,g:0},Bx=new fe,cp=new te;cp.set(-1,0,0,0,1,0,0,0,1);function zx(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,p=0,d=null,f=new WeakMap,u=null;function y(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let _=S.mapping;(_===ai||_===wi||_===Zr||_===Kr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,_=f.get(E);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(E,_));let v=E.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==v){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;u===null&&(u=new Bh(i)),_.renderTarget=u.fromTexture(S,v,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=v}return _.renderTarget.texture}function g(E){let S=!1,_=y(E);_===null?A(o,a):_&&_.isColor&&(A(_,1),S=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(E,S){let _=y(S);_&&_.isCubeTexture?(c===void 0&&(c=new Me(new un(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ts(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(cp),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ge,(h!==_||p!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new zr(2,2),new nn({name:"BackgroundMaterial",uniforms:ts(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ge,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||p!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,p=_.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,S){E.getRGB(Pl,Lh(i)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(E,S=1){o.set(E),a=S,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,A(o,a)},render:g,addToRenderList:b,dispose:M}}function kx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(V,J,P,B,C){let N=!1,U=p(V,B,P,J);r!==U&&(r=U,c(r.object)),N=f(V,B,P,C),N&&u(V,B,P,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(V,J,P,B),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function h(V){return i.deleteVertexArray(V)}function p(V,J,P,B){let C=B.wireframe===!0,N=n[J.id];N===void 0&&(N={},n[J.id]=N);let U=V.isInstancedMesh===!0?V.id:0,W=N[U];W===void 0&&(W={},N[U]=W);let X=W[P.id];X===void 0&&(X={},W[P.id]=X);let $=X[C];return $===void 0&&($=d(l()),X[C]=$),$}function d(V){let J=[],P=[],B=[];for(let C=0;C<e;C++)J[C]=0,P[C]=0,B[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:P,attributeDivisors:B,object:V,attributes:{},index:null}}function f(V,J,P,B){let C=r.attributes,N=J.attributes,U=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let mt=C[X],pt=N[X];if(pt===void 0&&(X==="instanceMatrix"&&V.instanceMatrix&&(pt=V.instanceMatrix),X==="instanceColor"&&V.instanceColor&&(pt=V.instanceColor)),mt===void 0||mt.attribute!==pt||pt&&mt.data!==pt.data)return!0;U++}return r.attributesNum!==U||r.index!==B}function u(V,J,P,B){let C={},N=J.attributes,U=0,W=P.getAttributes();for(let X in W)if(W[X].location>=0){let mt=N[X];mt===void 0&&(X==="instanceMatrix"&&V.instanceMatrix&&(mt=V.instanceMatrix),X==="instanceColor"&&V.instanceColor&&(mt=V.instanceColor));let pt={};pt.attribute=mt,mt&&mt.data&&(pt.data=mt.data),C[X]=pt,U++}r.attributes=C,r.attributesNum=U,r.index=B}function y(){let V=r.newAttributes;for(let J=0,P=V.length;J<P;J++)V[J]=0}function m(V){g(V,0)}function g(V,J){let P=r.newAttributes,B=r.enabledAttributes,C=r.attributeDivisors;P[V]=1,B[V]===0&&(i.enableVertexAttribArray(V),B[V]=1),C[V]!==J&&(i.vertexAttribDivisor(V,J),C[V]=J)}function b(){let V=r.newAttributes,J=r.enabledAttributes;for(let P=0,B=J.length;P<B;P++)J[P]!==V[P]&&(i.disableVertexAttribArray(P),J[P]=0)}function A(V,J,P,B,C,N,U){U===!0?i.vertexAttribIPointer(V,J,P,C,N):i.vertexAttribPointer(V,J,P,B,C,N)}function M(V,J,P,B){y();let C=B.attributes,N=P.getAttributes(),U=J.defaultAttributeValues;for(let W in N){let X=N[W];if(X.location>=0){let $=C[W];if($===void 0&&(W==="instanceMatrix"&&V.instanceMatrix&&($=V.instanceMatrix),W==="instanceColor"&&V.instanceColor&&($=V.instanceColor)),$!==void 0){let mt=$.normalized,pt=$.itemSize,vt=t.get($);if(vt===void 0)continue;let j=vt.buffer,ut=vt.type,Et=vt.bytesPerElement,Nt=ut===i.INT||ut===i.UNSIGNED_INT||$.gpuType===Ya;if($.isInterleavedBufferAttribute){let gt=$.data,At=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Wt=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Pt=0;Pt<X.locationSize;Pt++)g(X.location+Pt,gt.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Pt=0;Pt<X.locationSize;Pt++)m(X.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Pt=0;Pt<X.locationSize;Pt++)A(X.location+Pt,pt/X.locationSize,ut,mt,At*Et,(Wt+pt/X.locationSize*Pt)*Et,Nt)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<X.locationSize;gt++)g(X.location+gt,$.meshPerAttribute);V.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<X.locationSize;gt++)m(X.location+gt);i.bindBuffer(i.ARRAY_BUFFER,j);for(let gt=0;gt<X.locationSize;gt++)A(X.location+gt,pt/X.locationSize,ut,mt,pt*Et,pt/X.locationSize*gt*Et,Nt)}}else if(U!==void 0){let mt=U[W];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(X.location,mt);break;case 3:i.vertexAttrib3fv(X.location,mt);break;case 4:i.vertexAttrib4fv(X.location,mt);break;default:i.vertexAttrib1fv(X.location,mt)}}}}b()}function E(){I();for(let V in n){let J=n[V];for(let P in J){let B=J[P];for(let C in B){let N=B[C];for(let U in N)h(N[U].object),delete N[U];delete B[C]}}delete n[V]}}function S(V){if(n[V.id]===void 0)return;let J=n[V.id];for(let P in J){let B=J[P];for(let C in B){let N=B[C];for(let U in N)h(N[U].object),delete N[U];delete B[C]}}delete n[V.id]}function _(V){for(let J in n){let P=n[J];for(let B in P){let C=P[B];if(C[V.id]===void 0)continue;let N=C[V.id];for(let U in N)h(N[U].object),delete N[U];delete C[V.id]}}}function v(V){for(let J in n){let P=n[J],B=V.isInstancedMesh===!0?V.id:0,C=P[B];if(C!==void 0){for(let N in C){let U=C[N];for(let W in U)h(U[W].object),delete U[W];delete C[N]}delete P[B],Object.keys(P).length===0&&delete n[J]}}}function I(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:L,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:v,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function Gx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Vx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Pn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let v=_===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==sn&&_!==rn&&!v&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Hx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let f=p.length!==0||d||n!==0||s;return s=d,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,d){e=h(p,d,0)},this.setState=function(p,d,f){let u=p.clippingPlanes,y=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||u===null||u.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,A=b*4,M=g.clippingState||null;l.value=M,M=h(u,d,A,f);for(let E=0;E!==A;++E)M[E]=e[E];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,d,f,u){let y=p!==null?p.length:0,m=null;if(y!==0){if(m=l.value,u!==!0||m===null){let g=f+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,M=f;A!==y;++A,M+=4)o.copy(p[A]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Wf=256,Wx=3,Xx=20,hp=256,up=16,qx=3,Yx=new F,Zx=new jt,Nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Yx}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Zx));let m=new Gs(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=u,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wf,io(t))}_fromTexture(t,e){t.mapping===ai||t.mapping===wi?this._setSize(t.image.length===0?Wf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-Wx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=Jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/up);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-qx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(hp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$x());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kx(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hp}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jx(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:up}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $x(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function jx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zr||f===Kr)if(t.has(d)){let u=t.get(d).texture;return a(u,d.mapping)}else{let u=d.image;if(u&&u.height>0){let y=new oo(u.height);return y.fromEquirectangularTexture(i,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,u=f===Zr||f===Kr,y=f===ai||f===wi;if(u||y){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Nl(i)),m=u?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return u&&b&&b.height>0||y&&b&&l(b)?(n===null&&(n=new Nl(i)),m=u?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===Zr?d.mapping=ai:f===Kr&&(d.mapping=wi),d}function l(d){let f=0,u=6;for(let y=0;y<u;y++)d[y]!==void 0&&f++;return f===u}function c(d){let f=d.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Qx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function ty(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let y=r.get(u);y&&(t.remove(y),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(u){let y=u.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function p(u){let y=u.index,m=u.attributes.position,g=0;if(m===void 0)return;let b=y!==null?y.count:m.count-1,A=m.count>=65535?Ls:Is,M=new A(Math.ceil(b/3)*6,1),E=M.array;if(y!==null){let _=y.array;g=y.version;for(let v=0,I=0;v<b;v+=3){let L=_[v+0],V=_[v+1],J=_[v+2];E[I++]=L,E[I++]=V,E[I++]=V,E[I++]=J,E[I++]=J,E[I++]=L}}else{g=m.version;for(let _=0,v=0;_<b;_+=3){let I=_+0,L=_+1,V=_+2;E[v++]=I,E[v++]=L,E[v++]=L,E[v++]=V,E[v++]=V,E[v++]=I}}M.version=g;let S=r.get(u);S&&t.remove(S),r.set(u,M)}function d(u){let y=r.get(u);if(y){let m=u.index;m!==null&&y.version<m.version&&p(u)}else p(u);return r.get(u)}function f(){for(let u in s){let y=s[u].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function ey(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*o),e.update(d,n,1)}function c(p,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,p*o,f),e.update(d,n,f))}function h(p,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ny(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function iy(i,t,e){let n=new WeakMap,s=new xe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==p){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;f===!0&&(A=1),u===!0&&(A=2),y===!0&&(A=3);let M=a.attributes.position.count*A,E=1;M>t.maxTextureSize&&(E=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*E*4*p),_=new br(S,M,E,p);_.type=rn,_.needsUpdate=!0;let v=A*4;for(let L=0;L<p;L++){let V=m[L],J=g[L],P=b[L],B=M*E*4*L;for(let C=0;C<V.count;C++){let N=C*v;f===!0&&(s.fromBufferAttribute(V,C),S[B+N+0]=s.x,S[B+N+1]=s.y,S[B+N+2]=s.z,S[B+N+3]=0),u===!0&&(s.fromBufferAttribute(J,C),S[B+N+4]=s.x,S[B+N+5]=s.y,S[B+N+6]=s.z,S[B+N+7]=0),y===!0&&(s.fromBufferAttribute(P,C),S[B+N+8]=s.x,S[B+N+9]=s.y,S[B+N+10]=s.z,S[B+N+11]=P.itemSize===4?s.w:1)}}d={count:p,texture:_,size:new _t(M,E)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let u=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,p=c.geometry,d=t.get(c,p);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ry={[lh]:"LINEAR_TONE_MAPPING",[ch]:"REINHARD_TONE_MAPPING",[hh]:"CINEON_TONE_MAPPING",[Yr]:"ACES_FILMIC_TONE_MAPPING",[dh]:"AGX_TONE_MAPPING",[fh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};function oy(i,t,e,n,s,r){let o=new hn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Te;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let p=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Me(h,p),f=new Wr(-1,1,1,-1,0,1),u=null,y=null,m=!1,g,b=null,A=[],M=!1,E=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let v=0;v<A.length;v++){let I=A[v];I.setSize&&I.setSize(S,_)}},this.setEffects=function(S){A=S,M=A.length>0&&A[0].isRenderPass===!0;let _=o.width,v=o.height;A.length>0&&a===null&&(a=new hn(_,v,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new hn(_,v,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(L=>L.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new ri(_,v),r===!0&&(c.format=Xn,c.type=Qi)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let L=0;L<A.length;L++){let V=A[L];V.setSize&&V.setSize(_,v),I&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(S,_){if(m||S.toneMapping===Wn&&A.length===0)return!1;if(b=_,_!==null){let v=_.width,I=_.height;(o.width!==v||o.height!==I)&&this.setSize(v,I)}return M===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=Wn,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let _=performance.now(),v=(_-E)/1e3;E=_;let I=o,L=a;for(let V=0;V<A.length;V++){let J=A[V];J.enabled!==!1&&(J.render(S,L,I,v),J.needsSwap!==!1&&(I=L,L=L===a?l:a))}if(u!==S.outputColorSpace||y!==S.toneMapping){u=S.outputColorSpace,y=S.toneMapping,p.defines={},he.getTransfer(u)===ge&&(p.defines.SRGB_TRANSFER="");let V=ry[y];V&&(p.defines[V]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(b),S.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),p.dispose()}}var dp=new je,fp=new ri(1,1),pp=new Rr(1),mp=new br,gp=new va,_p=new Ar,Xf=[],qf=[],Yf=new Float32Array(16),Zf=new Float32Array(9),Kf=new Float32Array(4);function Ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xf[s];if(r===void 0&&(r=new Float32Array(s),Xf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ol(i,t){let e=qf[t];e===void 0&&(e=new Int32Array(t),qf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ly(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function uy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Ne(e,n)}}function dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Zf.set(n),i.uniformMatrix3fv(this.addr,!1,Zf),Ne(e,n)}}function fy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Yf.set(n),i.uniformMatrix4fv(this.addr,!1,Yf),Ne(e,n)}}function py(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function _y(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function xy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function yy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function vy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function by(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=Th,i.needsUpdate=!0),i}function My(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(fp):r=dp,e.setTexture2D(t||r,s)}function Sy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gp,s)}function wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(pp):r=_p,e.setTextureCube(t||r,s)}function Ty(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mp,s)}function Ey(i){switch(i){case 5126:return ay;case 35664:return ly;case 35665:return cy;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return yy;case 36295:return vy;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return My;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(i,t){i.uniform1fv(this.addr,t)}function Ry(i,t){let e=Ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Cy(i,t){let e=Ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Py(i,t){let e=Ys(t,this.size,4);i.uniform4fv(this.addr,e)}function Iy(i,t){let e=Ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ly(i,t){let e=Ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dy(i,t){let e=Ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ny(i,t){i.uniform1iv(this.addr,t)}function Uy(i,t){i.uniform2iv(this.addr,t)}function Oy(i,t){i.uniform3iv(this.addr,t)}function Fy(i,t){i.uniform4iv(this.addr,t)}function By(i,t){i.uniform1uiv(this.addr,t)}function zy(i,t){i.uniform2uiv(this.addr,t)}function ky(i,t){i.uniform3uiv(this.addr,t)}function Gy(i,t){i.uniform4uiv(this.addr,t)}function Vy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Fl(fp):o=dp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Hy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gp,r[o])}function Wy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Fl(pp):o=_p;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Xy(i,t,e){let n=this.cache,s=t.length,r=Ol(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mp,r[o])}function qy(i){switch(i){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Iy;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Oy;case 35669:case 35673:return Fy;case 5125:return By;case 36294:return zy;case 36295:return ky;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}var zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ey(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qy(e.type)}},Gh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function Jf(i,t){i.seq.push(t),i.map[t.id]=t}function Yy(i,t,e){let n=i.name,s=n.length;for(Oh.lastIndex=0;;){let r=Oh.exec(n),o=Oh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Jf(e,c===void 0?new zh(a,i,t):new kh(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Gh(a),Jf(e,p)),e=p}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Yy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $f(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zy=37297,Ky=0;function Jy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var jf=new te;function $y(i){he._getMatrix(jf,he.workingColorSpace,i);let t=`mat3( ${jf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case xr:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jy(i.getShaderSource(t),a)}else return r}function jy(i,t){let e=$y(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qy={[lh]:"Linear",[ch]:"Reinhard",[hh]:"Cineon",[Yr]:"ACESFilmic",[dh]:"AgX",[fh]:"Neutral",[uh]:"Custom"};function tv(i,t){let e=Qy[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new F;function ev(){he.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function iv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ro(i){return i!==""}function tp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ep(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(rv,ov)}function ov(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}var av=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function np(i){return i.replace(av,lv)}function lv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ip(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var cv={[Zi]:"SHADOWMAP_TYPE_PCF",[Vs]:"SHADOWMAP_TYPE_VSM"};function hv(i){return cv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[wi]:"ENVMAP_MODE_REFRACTION"};function dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var fv={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function pv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":fv[i.combine]||"ENVMAP_BLENDING_NONE"}function mv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=hv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=dv(e),p=pv(e),d=nv(e),f=iv(r),u=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ro).join(`
`),m.length>0&&(m+=`
`)):(y=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),m=[ip(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?re.tonemapping_pars_fragment:"",e.toneMapping!==Wn?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,jy("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ro).join(`
`)),o=Vh(o),o=tp(o,e),o=ep(o,e),a=Vh(a),a=tp(a,e),a=ep(a,e),o=np(o),a=np(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+y+o,A=g+m+a,M=$f(s,s.VERTEX_SHADER,b),E=$f(s,s.FRAGMENT_SHADER,A);s.attachShader(u,M),s.attachShader(u,E),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(L){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(u)||"",J=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(E)||"",B=V.trim(),C=J.trim(),N=P.trim(),U=!0,W=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,M,E);else{let X=Qf(s,M,"vertex"),$=Qf(s,E,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+X+`
`+$)}else B!==""?Jt("WebGLProgram: Program Info Log:",B):(C===""||N==="")&&(W=!1);W&&(L.diagnostics={runnable:U,programLog:B,vertexShader:{log:C,prefix:y},fragmentShader:{log:N,prefix:m}})}s.deleteShader(M),s.deleteShader(E),_=new Xs(s,u),v=sv(s,u)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let v;this.getAttributes=function(){return v===void 0&&S(this),v};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(u,Zy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ky++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=E,this}var gv=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wh(t),e.set(t,n)),n}},Wh=class{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}};function _v(i){return i===Ti||i===to||i===eo}function xv(i,t,e,n,s,r){let o=new Mr,a=new Hh,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,v,I,L,V,J){let P=L.fog,B=V.geometry,C=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=t.get(_.envMap||C,N),W=d[_.type],X=n.precision;_.precision!==null&&(X=n.getMaxPrecision(_.precision),X!==_.precision&&Jt("WebGLProgram.getParameters:",_.precision,"not supported, using",X,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=$!==void 0?$.length:0,pt=0;B.morphAttributes.position!==void 0&&(pt=1),B.morphAttributes.normal!==void 0&&(pt=2),B.morphAttributes.color!==void 0&&(pt=3);let vt,j,ut,Et;if(W){let Ot=Yn[W];vt=Ot.vertexShader,j=Ot.fragmentShader}else{vt=_.vertexShader,j=_.fragmentShader;let Ot=a.getVertexShaderStage(_),se=a.getFragmentShaderStage(_);a.update(_,Ot,se),ut=Ot.id,Et=se.id}let Nt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),At=V.isInstancedMesh===!0,Wt=V.isBatchedMesh===!0,Pt=!!_.map,zt=!!_.matcap,Zt=!!U,ft=Zt&&U.isPMREMTexture===!0,wt=!!_.aoMap,St=!!_.lightMap,Ft=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,D=!!_.displacementMap,O=!!_.emissiveMap,z=!!_.metalnessMap,H=!!_.roughnessMap,Y=_.anisotropy>0,R=_.clearcoat>0,ot=_.diffuseRoughness>0,K=_.dispersion>0,Z=_.retroreflectivity>0,tt=_.iridescence>0,dt=_.sheen>0,Q=_.transmission>0,it=Y&&!!_.anisotropyMap,w=R&&!!_.clearcoatMap,x=R&&!!_.clearcoatNormalMap,G=R&&!!_.clearcoatRoughnessMap,rt=ot&&!!_.diffuseRoughnessMap,et=tt&&!!_.iridescenceMap,yt=tt&&!!_.iridescenceThicknessMap,Mt=dt&&!!_.sheenColorMap,lt=dt&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Rt=!!_.specularColorMap,Gt=!!_.specularIntensityMap,k=Q&&!!_.transmissionMap,ht=Q&&!!_.thicknessMap,xt=!!_.gradientMap,Tt=!!_.alphaMap,It=_.alphaTest>0,Ut=!!_.alphaHash,$t=!!_.extensions,bt=Wn;_.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(bt=i.toneMapping);let ie=ft?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,qt={shaderID:W,shaderType:_.type,shaderName:_.name,vertexShader:vt,fragmentShader:j,defines:_.defines,customVertexShaderID:ut,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:X,batching:Wt,batchingColor:Wt&&V._colorsTexture!==null,instancing:At,instancingColor:At&&V.instanceColor!==null,instancingMorph:At&&V.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Pt,matcap:zt,envMap:Zt,envMapMode:Zt&&U.mapping,envMapPMREM:ft,envMapMaxLod:ft?ie.length-1:null,envMapSize:ft?ie[0].width:null,aoMap:wt,lightMap:St,bumpMap:Ft,normalMap:Ct,displacementMap:D,emissiveMap:O,normalMapObjectSpace:Ct&&_.normalMapType===bf,normalMapTangentSpace:Ct&&_.normalMapType===no,packedNormalMap:Ct&&_.normalMapType===no&&_v(_.normalMap.format),metalnessMap:z,roughnessMap:H,anisotropy:Y,anisotropyMap:it,clearcoat:R,clearcoatMap:w,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:ot,diffuseRoughnessMap:rt,dispersion:K,retroreflection:Z,iridescence:tt,iridescenceMap:et,iridescenceThicknessMap:yt,sheen:dt,sheenColorMap:Mt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Rt,specularIntensityMap:Gt,transmission:Q,transmissionMap:k,thicknessMap:ht,gradientMap:xt,opaque:_.transparent===!1&&_.blending===Hs&&_.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Ut,combine:_.combine,mapUv:Pt&&f(_.map.channel),aoMapUv:wt&&f(_.aoMap.channel),lightMapUv:St&&f(_.lightMap.channel),bumpMapUv:Ft&&f(_.bumpMap.channel),normalMapUv:Ct&&f(_.normalMap.channel),displacementMapUv:D&&f(_.displacementMap.channel),emissiveMapUv:O&&f(_.emissiveMap.channel),metalnessMapUv:z&&f(_.metalnessMap.channel),roughnessMapUv:H&&f(_.roughnessMap.channel),anisotropyMapUv:it&&f(_.anisotropyMap.channel),clearcoatMapUv:w&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(_.sheenRoughnessMap.channel),specularMapUv:ct&&f(_.specularMap.channel),specularColorMapUv:Rt&&f(_.specularColorMap.channel),specularIntensityMapUv:Gt&&f(_.specularIntensityMap.channel),transmissionMapUv:k&&f(_.transmissionMap.channel),thicknessMapUv:ht&&f(_.thicknessMap.channel),alphaMapUv:Tt&&f(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ct||Y),vertexNormals:!!B.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!B.attributes.uv&&(Pt||Tt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||B.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:gt,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:pt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:Pt&&_.map.isVideoTexture===!0&&he.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:O&&_.emissiveMap.isVideoTexture===!0&&he.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qe,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:$t&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&_.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function y(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)v.push(I),v.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(m(v,_),g(v,_)),v.push(_.customProgramCacheKey),v.join()}function m(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapPMREM),_.push(v.envMapMaxLod),_.push(v.envMapSize),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.diffuseRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.numSunLights),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numSunLightShadows),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbeGrids),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function g(_,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let v=d[_.type],I;if(v){let L=Yn[v];I=Bf.clone(L.uniforms)}else I=_.uniforms;return I}function A(_,v){let I=h.get(v);return I!==void 0?++I.usedTimes:(I=new mv(i,v,_,s),c.push(I),h.set(v,I)),I}function M(_){if(--_.usedTimes===0){let v=c.indexOf(_);c[v]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:b,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function yv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function sp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function rp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,u,y,m,g){let b=i[t];return b===void 0?(b={id:d.id,object:d,geometry:f,material:u,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},i[t]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=u,b.materialVariant=o(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=m,b.group=g),t++,b}function l(d,f,u,y,m,g,b){b.reversedDepth===!0&&(m=-m);let A=a(d,f,u,y,m,g);u.transmission>0?n.push(A):u.transparent===!0?s.push(A):e.push(A)}function c(d,f,u,y,m,g){let b=a(d,f,u,y,m,g);u.transmission>0?n.unshift(b):u.transparent===!0?s.unshift(b):e.unshift(b)}function h(d,f){e.length>1&&e.sort(d||vv),n.length>1&&n.sort(f||sp),s.length>1&&s.sort(f||sp)}function p(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function bv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new rp,i.set(n,[o])):s>=r.length?(o=new rp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new jt};break;case"SpotLight":e={position:new F,direction:new F,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var wv=0;function Tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ev(i){let t=new Mv,e=Sv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new fe,o=new fe;function a(c){let h=0,p=0,d=0,f=0,u=0,y=0,m=0,g=0,b=0,A=0,M=0,E=0,S=0,_=0,v=0,I=0;c.sort(Tv);for(let V=0,J=c.length;V<J;V++){let P=c[V],B=P.color,C=P.intensity,N=P.distance,U=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ti?U=P.shadow.map.texture:U=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*C,p+=B.g*C,d+=B.b*C;else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=e.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[u]=$,n.sunShadowMap[u]=U;let mt=X.getViewportCount();for(let pt=0;pt<mt;pt++)n.sunShadowMatrix[y+pt]=X.getMatrix(pt),n.sunShadowCascade[y+pt]=X._cascadeData[pt];y+=mt,u++}n.sun[f]=W,f++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,$=e.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=U,n.directionalShadowMatrix[m]=P.shadow.matrix,E++}n.directional[m]=W,m++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(C),W.distance=N,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[b]=W;let X=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,X.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[b]=X.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=U,_++}b++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(B).multiplyScalar(C),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=W,A++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let X=P.shadow,$=e.get(P);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=P.shadow.matrix,S++}n.point[g]=W,g++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(C),W.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[M]=W,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==A||L.hemiLength!==M||L.numSunShadows!==u||L.numDirectionalShadows!==E||L.numPointShadows!==S||L.numSpotShadows!==_||L.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=g,n.hemi.length=M,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=b,L.rectAreaLength=A,L.hemiLength=M,L.numSunShadows=u,L.numDirectionalShadows=E,L.numPointShadows=S,L.numSpotShadows=_,L.numSpotMaps=v,n.version=wv++)}function l(c,h){let p=0,d=0,f=0,u=0,y=0,m=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let M=c[b];if(M.isSunLight){let E=n.sun[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let E=n.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(M.isSpotLight){let E=n.spot[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let E=n.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function op(i){let t=new Ev(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Av(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new op(i),t.set(s,[a])):r>=o.length?(a=new op(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Iv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ap=new fe,so=new F,Fh=new F;function Lv(i,t,e){let n=new _i,s=new _t,r=new _t,o=new xe,a=new La,l=new Da,c={},h=e.maxTextureSize,p={[Si]:Ge,[Ge]:Si,[qe]:qe},d=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let u=new Te;u.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Me(u,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zi;let g=this.type;this.render=function(S,_,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$d&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zi);let I=i.getRenderTarget(),L=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Ki),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let P=g!==this.type;P&&_.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(C=>C.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,C=S.length;B<C;B++){let N=S[B],U=N.shadow;if(U===void 0){Jt("WebGLShadowMap:",N,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let W=U.getFrameExtents();s.multiply(W),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,U.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=X,U.map===null||P===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Vs){if(N.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new hn(s.x,s.y,{format:Ti,type:Cn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),U.map.texture.name=N.name+".shadowMap",U.map.depthTexture=new ri(s.x,s.y,rn),U.map.depthTexture.name=N.name+".shadowMapDepth",U.map.depthTexture.format=kn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=we,U.map.depthTexture.magFilter=we}else N.isPointLight?(U.map=new oo(s.x),U.map.depthTexture=new Rr(s.x,Rn)):(U.map=new hn(s.x,s.y),U.map.depthTexture=new ri(s.x,s.y,Rn)),U.map.depthTexture.name=N.name+".shadowMap",U.map.depthTexture.format=kn,this.type===Zi?(U.map.depthTexture.compareFunction=X?wh:Sh,U.map.depthTexture.minFilter=$e,U.map.depthTexture.magFilter=$e):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=we,U.map.depthTexture.magFilter=we);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let $=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();N.isPointLight!==!0&&U.updateMatrices(N,v);let mt=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:v.layers;for(let pt=0;pt<$;pt++){let vt=U.getCamera(pt);if(N.isPointLight){let j=U.camera,ut=U.matrix,Et=N.distance||j.far;Et!==j.far&&(j.far=Et,j.updateProjectionMatrix()),so.setFromMatrixPosition(N.matrixWorld),j.position.copy(so),Fh.copy(j.position),Fh.add(Pv[pt]),j.up.copy(Iv[pt]),j.lookAt(Fh),j.updateMatrixWorld(),ut.makeTranslation(-so.x,-so.y,-so.z),ap.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),U._frustum.setFromProjectionMatrix(ap,j.coordinateSystem,j.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,pt),i.clear();else{pt===0&&(i.setRenderTarget(U.map),i.clear());let j=U.getViewport(pt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),J.viewport(o)}n=U.getFrustum(pt),M(_,v,vt,N,mt,this.type)}U.isPointLightShadow!==!0&&this.type===Vs&&b(U,v),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,L,V)};function b(S,_){let v=t.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new hn(s.x,s.y,{format:Ti,type:Cn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,v,d,y,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,v,f,y,null)}function A(S,_,v,I){let L=null,V=v.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(V!==void 0)L=V;else if(L=v.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let J=L.uuid,P=_.uuid,B=c[J];B===void 0&&(B={},c[J]=B);let C=B[P];C===void 0&&(C=L.clone(),B[P]=C,_.addEventListener("dispose",E)),L=C}if(L.visible=_.visible,L.wireframe=_.wireframe,I===Vs?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:p[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,v.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let J=i.properties.get(L);J.light=v}return L}function M(S,_,v,I,L,V){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&V===Vs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,S.matrixWorld);let B=t.update(S),C=S.material;if(Array.isArray(C)){let N=B.groups;for(let U=0,W=N.length;U<W;U++){let X=N[U],$=C[X.materialIndex];if($&&$.visible){let mt=A(S,$,I,V);S.onBeforeShadow(i,S,_,v,B,mt,X),i.renderBufferDirect(v,null,B,mt,S,X),S.onAfterShadow(i,S,_,v,B,mt,X)}}}else if(C.visible){let N=A(S,C,I,V);S.onBeforeShadow(i,S,_,v,B,N,null),i.renderBufferDirect(v,null,B,N,S,null),S.onAfterShadow(i,S,_,v,B,N,null)}}let P=S.children;for(let B=0,C=P.length;B<C;B++)M(P[B],_,v,I,L,V)}function E(S){S.target.removeEventListener("dispose",E);for(let v in c){let I=c[v],L=S.target.uuid;L in I&&(I[L].dispose(),delete I[L])}}}function Dv(i,t){function e(){let k=!1,ht=new xe,xt=null,Tt=new xe(0,0,0,0);return{setMask:function(It){xt!==It&&!k&&(i.colorMask(It,It,It,It),xt=It)},setLocked:function(It){k=It},setClear:function(It,Ut,$t,bt,ie){ie===!0&&(It*=bt,Ut*=bt,$t*=bt),ht.set(It,Ut,$t,bt),Tt.equals(ht)===!1&&(i.clearColor(It,Ut,$t,bt),Tt.copy(ht))},reset:function(){k=!1,xt=null,Tt.set(-1,0,0,0)}}}function n(){let k=!1,ht=!1,xt=null,Tt=null,It=null;return{setReversed:function(Ut){if(ht!==Ut){let $t=t.get("EXT_clip_control");Ut?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),ht=Ut;let bt=It;It=null,this.setClear(bt)}},getReversed:function(){return ht},setTest:function(Ut){Ut?gt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Ut){xt!==Ut&&!k&&(i.depthMask(Ut),xt=Ut)},setFunc:function(Ut){if(ht&&(Ut=If[Ut]),Tt!==Ut){switch(Ut){case ca:i.depthFunc(i.NEVER);break;case ha:i.depthFunc(i.ALWAYS);break;case ua:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case da:i.depthFunc(i.EQUAL);break;case fa:i.depthFunc(i.GEQUAL);break;case pa:i.depthFunc(i.GREATER);break;case ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Ut}},setLocked:function(Ut){k=Ut},setClear:function(Ut){It!==Ut&&(It=Ut,ht&&(Ut=1-Ut),i.clearDepth(Ut))},reset:function(){k=!1,xt=null,Tt=null,It=null,ht=!1}}}function s(){let k=!1,ht=null,xt=null,Tt=null,It=null,Ut=null,$t=null,bt=null,ie=null;return{setTest:function(qt){k||(qt?gt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(qt){ht!==qt&&!k&&(i.stencilMask(qt),ht=qt)},setFunc:function(qt,Ot,se){(xt!==qt||Tt!==Ot||It!==se)&&(i.stencilFunc(qt,Ot,se),xt=qt,Tt=Ot,It=se)},setOp:function(qt,Ot,se){(Ut!==qt||$t!==Ot||bt!==se)&&(i.stencilOp(qt,Ot,se),Ut=qt,$t=Ot,bt=se)},setLocked:function(qt){k=qt},setClear:function(qt){ie!==qt&&(i.clearStencil(qt),ie=qt)},reset:function(){k=!1,ht=null,xt=null,Tt=null,It=null,Ut=null,$t=null,bt=null,ie=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},p={},d={},f=new WeakMap,u=[],y=null,m=!1,g=null,b=null,A=null,M=null,E=null,S=null,_=null,v=new jt(0,0,0),I=0,L=!1,V=null,J=null,P=null,B=null,C=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,W=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(X)[1]),U=W>=1):X.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),U=W>=2);let $=null,mt={},pt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),j=new xe().fromArray(pt),ut=new xe().fromArray(vt);function Et(k,ht,xt,Tt){let It=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(k,Ut),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<xt;$t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(ht+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Ut}let Nt={};Nt[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Ts),Ct(!1),D(ih),gt(i.CULL_FACE),St(Ki);function gt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function At(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Wt(k,ht){return k===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ht&&d[i.READ_FRAMEBUFFER]===ht?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ht),d[i.DRAW_FRAMEBUFFER]=ht,d[i.READ_FRAMEBUFFER]=ht,!0):d[k]===ht?!1:(i.bindFramebuffer(k,ht),d[k]=ht,!0)}function Pt(k){return k===i.FRAMEBUFFER&&(k=i.DRAW_FRAMEBUFFER),d[k]||null}function zt(k,ht){let xt=u,Tt=!1;if(k){xt=f.get(ht),xt===void 0&&(xt=[],f.set(ht,xt));let It=k.textures;if(xt.length!==It.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,$t=It.length;Ut<$t;Ut++)xt[Ut]=i.COLOR_ATTACHMENT0+Ut;xt.length=It.length,Tt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(xt)}function Zt(k){return y!==k?(i.useProgram(k),y=k,!0):!1}let ft={[$i]:i.FUNC_ADD,[Qd]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};ft[ef]=i.MIN,ft[nf]=i.MAX;let wt={[sf]:i.ZERO,[rf]:i.ONE,[of]:i.SRC_COLOR,[oh]:i.SRC_ALPHA,[df]:i.SRC_ALPHA_SATURATE,[hf]:i.DST_COLOR,[lf]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[ah]:i.ONE_MINUS_SRC_ALPHA,[uf]:i.ONE_MINUS_DST_COLOR,[cf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[pf]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function St(k,ht,xt,Tt,It,Ut,$t,bt,ie,qt){if(k===Ki){m===!0&&(At(i.BLEND),m=!1);return}if(m===!1&&(gt(i.BLEND),m=!0),k!==jd){if(k!==g||qt!==L){if((b!==$i||E!==$i)&&(i.blendEquation(i.FUNC_ADD),b=$i,E=$i),qt)switch(k){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",k);break}else switch(k){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",k);break}A=null,M=null,S=null,_=null,v.set(0,0,0),I=0,g=k,L=qt}return}It=It||ht,Ut=Ut||xt,$t=$t||Tt,(ht!==b||It!==E)&&(i.blendEquationSeparate(ft[ht],ft[It]),b=ht,E=It),(xt!==A||Tt!==M||Ut!==S||$t!==_)&&(i.blendFuncSeparate(wt[xt],wt[Tt],wt[Ut],wt[$t]),A=xt,M=Tt,S=Ut,_=$t),(bt.equals(v)===!1||ie!==I)&&(i.blendColor(bt.r,bt.g,bt.b,ie),v.copy(bt),I=ie),g=k,L=!1}function Ft(k,ht){k.side===qe?At(i.CULL_FACE):gt(i.CULL_FACE);let xt=k.side===Ge;ht&&(xt=!xt),Ct(xt),k.blending===Hs&&k.transparent===!1?St(Ki):St(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Tt=k.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),z(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ct(k){V!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),V=k)}function D(k){k!==Kd?(gt(i.CULL_FACE),k!==J&&(k===ih?i.cullFace(i.BACK):k===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),J=k}function O(k){k!==P&&(U&&i.lineWidth(k),P=k)}function z(k,ht,xt){k?(gt(i.POLYGON_OFFSET_FILL),(B!==ht||C!==xt)&&(B=ht,C=xt,o.getReversed()&&(ht=-ht,xt=-xt),i.polygonOffset(ht,xt))):At(i.POLYGON_OFFSET_FILL)}function H(k){k?gt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Y(k){k===void 0&&(k=i.TEXTURE0+N-1),$!==k&&(i.activeTexture(k),$=k)}function R(k,ht,xt){xt===void 0&&($===null?xt=i.TEXTURE0+N-1:xt=$);let Tt=mt[xt];Tt===void 0&&(Tt={type:void 0,texture:void 0},mt[xt]=Tt),(Tt.type!==k||Tt.texture!==ht)&&($!==xt&&(i.activeTexture(xt),$=xt),i.bindTexture(k,ht||Nt[k]),Tt.type=k,Tt.texture=ht)}function ot(){let k=mt[$];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function tt(){try{i.texSubImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function dt(){try{i.texSubImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function w(){try{i.texStorage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function x(){try{i.texStorage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function G(){try{i.texImage2D(...arguments)}catch(k){Kt("WebGLState:",k)}}function rt(){try{i.texImage3D(...arguments)}catch(k){Kt("WebGLState:",k)}}function et(k){return p[k]!==void 0?p[k]:i.getParameter(k)}function yt(k,ht){p[k]!==ht&&(i.pixelStorei(k,ht),p[k]=ht)}function Mt(k){j.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),j.copy(k))}function lt(k){ut.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ut.copy(k))}function ct(k,ht){let xt=c.get(ht);xt===void 0&&(xt=new WeakMap,c.set(ht,xt));let Tt=xt.get(k);Tt===void 0&&(Tt=i.getUniformBlockIndex(ht,k.name),i.uniformBlockBinding(ht,Tt,Tt),xt.set(k,Tt))}function Rt(k,ht,xt){let It=c.get(ht).get(k);l[It]!==xt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,xt),l[It]=xt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},$=null,mt={},d={},l={},f=new WeakMap,u=[],y=null,m=!1,g=null,b=null,A=null,M=null,E=null,S=null,_=null,v=new jt(0,0,0),I=0,L=!1,V=null,J=null,P=null,B=null,C=null,j.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:At,bindFramebuffer:Wt,getBoundFramebuffer:Pt,drawBuffers:zt,useProgram:Zt,setBlending:St,setMaterial:Ft,setFlipSided:Ct,setCullFace:D,setLineWidth:O,setPolygonOffset:z,setScissorTest:H,activeTexture:Y,bindTexture:R,unbindTexture:ot,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:G,texImage3D:rt,pixelStorei:yt,getParameter:et,updateUBOMapping:ct,uniformBlockBinding:Rt,texStorage2D:w,texStorage3D:x,texSubImage2D:tt,texSubImage3D:dt,compressedTexSubImage2D:Q,compressedTexSubImage3D:it,scissor:Mt,viewport:lt,reset:Gt}}function Nv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,p=new Set,d,f=new WeakMap,u=new Set,y=new FinalizationRegistry(w=>u.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return m?new OffscreenCanvas(w,x):yr("canvas")}function b(w,x,G){let rt=1,et=it(w);if((et.width>G||et.height>G)&&(rt=G/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let yt=Math.floor(rt*et.width),Mt=Math.floor(rt*et.height);d===void 0&&(d=g(yt,Mt));let lt=x?g(yt,Mt):d;return lt.width=yt,lt.height=Mt,lt.getContext("2d").drawImage(w,0,0,yt,Mt),Jt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+yt+"x"+Mt+")."),lt}else return"data"in w&&Jt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),w;return w}function A(w){return w.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function M(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,x,G,rt,et,yt=!1){if(w!==null){if(i[w]!==void 0)return i[w];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Mt;rt&&(Mt=t.get("EXT_texture_norm16"),Mt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=x;if(x===i.RED&&(G===i.FLOAT&&(lt=i.R32F),G===i.HALF_FLOAT&&(lt=i.R16F),G===i.UNSIGNED_BYTE&&(lt=i.R8),G===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.R16_EXT),G===i.SHORT&&Mt&&(lt=Mt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.R8UI),G===i.UNSIGNED_SHORT&&(lt=i.R16UI),G===i.UNSIGNED_INT&&(lt=i.R32UI),G===i.BYTE&&(lt=i.R8I),G===i.SHORT&&(lt=i.R16I),G===i.INT&&(lt=i.R32I)),x===i.RG&&(G===i.FLOAT&&(lt=i.RG32F),G===i.HALF_FLOAT&&(lt=i.RG16F),G===i.UNSIGNED_BYTE&&(lt=i.RG8),G===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RG16_EXT),G===i.SHORT&&Mt&&(lt=Mt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RG8UI),G===i.UNSIGNED_SHORT&&(lt=i.RG16UI),G===i.UNSIGNED_INT&&(lt=i.RG32UI),G===i.BYTE&&(lt=i.RG8I),G===i.SHORT&&(lt=i.RG16I),G===i.INT&&(lt=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),G===i.UNSIGNED_INT&&(lt=i.RGB32UI),G===i.BYTE&&(lt=i.RGB8I),G===i.SHORT&&(lt=i.RGB16I),G===i.INT&&(lt=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),G===i.UNSIGNED_INT&&(lt=i.RGBA32UI),G===i.BYTE&&(lt=i.RGBA8I),G===i.SHORT&&(lt=i.RGBA16I),G===i.INT&&(lt=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGB16_EXT),G===i.SHORT&&Mt&&(lt=Mt.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),x===i.RGBA){let ct=yt?xr:he.getTransfer(et);G===i.FLOAT&&(lt=i.RGBA32F),G===i.HALF_FLOAT&&(lt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(lt=ct===ge?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&Mt&&(lt=Mt.RGBA16_EXT),G===i.SHORT&&Mt&&(lt=Mt.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function _(w,x){let G;return w?x===null||x===Rn||x===Qi?G=i.DEPTH24_STENCIL8:x===rn?G=i.DEPTH32F_STENCIL8:x===Ws&&(G=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Rn||x===Qi?G=i.DEPTH_COMPONENT24:x===rn?G=i.DEPTH_COMPONENT32F:x===Ws&&(G=i.DEPTH_COMPONENT16),G}function v(w,x){return A(w)===!0||w.isFramebufferTexture&&w.minFilter!==we&&w.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function I(w){let x=new WeakRef(w);n.get(w).__ref=x,u.add(x),y.register(w,x,x)}function L(w){let x=n.get(w).__ref;x!==void 0&&(u.delete(x),y.unregister(x))}function V(w){P(w.target)}function J(w){B(w.target)}function P(w){w.removeEventListener("dispose",V),L(w),N(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&p.delete(w)}function B(w){w.removeEventListener("dispose",J),L(w),W(w)}function C(){for(let w of u){let x=w.deref();x!==void 0&&(x.isRenderTarget===!0?B(x):P(x))}u.clear(),p.clear()}function N(w){let x=n.get(w);if(x.__webglInit===void 0)return;let G=w.source,rt=f.get(G);if(rt){let et=rt[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(w),Object.keys(rt).length===0&&f.delete(G)}n.remove(w)}function U(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let G=w.source,rt=f.get(G);delete rt[x.__cacheKey],o.memory.textures--}function W(w){let x=n.get(w);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&P(G),w.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let yt=0;yt<x.__webglFramebuffer[et].length;yt++)i.deleteFramebuffer(x.__webglFramebuffer[et][yt]);else i.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)i.deleteFramebuffer(x.__webglFramebuffer[et]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let rt=w.textures;for(let et=0,yt=rt.length;et<yt;et++){let Mt=n.get(rt[et]);Mt.__webglTexture&&(i.deleteTexture(Mt.__webglTexture),o.memory.textures--),n.remove(rt[et])}n.remove(w)}let X=0;function $(){X=0}function mt(){return X}function pt(w){X=w}function vt(){let w=X;return w>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,w}function j(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.mipmapsAutoUpdate),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function ut(w,x){let G=n.get(w);if(w.isVideoTexture&&dt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let rt=w.image;if(rt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{St(G,w,x);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function Et(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){St(G,w,x);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function Nt(w,x){let G=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){St(G,w,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function gt(w,x){let G=n.get(w);if(w.version>0&&G.__version!==w.version){Ft(G,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let At={[gi]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[ga]:i.MIRRORED_REPEAT},Wt={[we]:i.NEAREST,[qa]:i.NEAREST_MIPMAP_NEAREST,[mh]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[yf]:i.LINEAR_MIPMAP_NEAREST,[ji]:i.LINEAR_MIPMAP_LINEAR},Pt={[Sf]:i.NEVER,[Th]:i.ALWAYS,[wf]:i.LESS,[Sh]:i.LEQUAL,[Tf]:i.EQUAL,[wh]:i.GEQUAL,[Ef]:i.GREATER,[Af]:i.NOTEQUAL};function zt(w,x){let G=x.magFilter,rt=x.minFilter;if(x.type===rn&&x.format!==kn&&x.format!==Xn&&t.has("OES_texture_float_linear")===!1&&((G!==we||rt!==we&&rt!==qa)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=we,rt=rt!==we&&rt!==$e&&x.mipmaps.length>0?qa:we),i.texParameteri(w,i.TEXTURE_WRAP_S,At[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,At[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,At[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Wt[G]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Wt[rt]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Pt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===we||x.minFilter!==mh&&x.minFilter!==ji||x.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Zt(w,x){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",V),I(x));let rt=x.source,et=f.get(rt);et===void 0&&(et={},f.set(rt,et));let yt=j(x);if(yt!==w.__cacheKey){et[yt]===void 0&&(et[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[yt].usedTimes++;let Mt=et[w.__cacheKey];Mt!==void 0&&(et[w.__cacheKey].usedTimes--,Mt.usedTimes===0&&U(x)),w.__cacheKey=yt,w.__webglTexture=et[yt].texture}return G}function ft(w,x,G){return Math.floor(Math.floor(w/G)/x)}function wt(w,x,G,rt){let yt=w.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,rt,x.data);else{yt.sort((Gt,k)=>Gt.start-k.start);let Mt=0;for(let Gt=1;Gt<yt.length;Gt++){let k=yt[Mt],ht=yt[Gt],xt=k.start+k.count,Tt=ft(ht.start,x.width,4),It=ft(k.start,x.width,4);ht.start<=xt+1&&Tt===It&&ft(ht.start+ht.count-1,x.width,4)===Tt?k.count=Math.max(k.count,ht.start+ht.count-k.start):(++Mt,yt[Mt]=ht)}yt.length=Mt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Gt=0,k=yt.length;Gt<k;Gt++){let ht=yt[Gt],xt=Math.floor(ht.start/4),Tt=Math.ceil(ht.count/4),It=xt%x.width,Ut=Math.floor(xt/x.width),$t=Tt,bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,It,Ut,$t,bt,G,rt,x.data)}w.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function St(w,x,G){let rt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(rt=i.TEXTURE_3D);let et=Zt(w,x),yt=x.source;e.bindTexture(rt,w.__webglTexture,i.TEXTURE0+G);let Mt=n.get(yt);if(yt.version!==Mt.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let bt=he.getPrimaries(he.workingColorSpace),ie=x.colorSpace===li?null:he.getPrimaries(x.colorSpace),qt=x.colorSpace===li||bt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ct=b(x.image,!1,s.maxTextureSize);ct=Q(x,ct);let Rt=r.convert(x.format,x.colorSpace),Gt=r.convert(x.type),k=S(x.internalFormat,Rt,Gt,x.normalized,x.colorSpace,x.isVideoTexture);zt(rt,x);let ht,xt=x.mipmaps,Tt=x.isVideoTexture!==!0,It=Mt.__version===void 0||et===!0,Ut=yt.dataReady,$t=v(x,ct);if(x.isDepthTexture)k=_(x.format===Xn,x.type),It&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,k,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,k,ct.width,ct.height,0,Rt,Gt,null));else if(x.isDataTexture)if(xt.length>0){Tt&&It&&e.texStorage2D(i.TEXTURE_2D,$t,k,xt[0].width,xt[0].height);for(let bt=0,ie=xt.length;bt<ie;bt++)ht=xt[bt],Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,Rt,Gt,ht.data):e.texImage2D(i.TEXTURE_2D,bt,k,ht.width,ht.height,0,Rt,Gt,ht.data);x.generateMipmaps=!1}else Tt?(It&&e.texStorage2D(i.TEXTURE_2D,$t,k,ct.width,ct.height),Ut&&wt(x,ct,Rt,Gt)):e.texImage2D(i.TEXTURE_2D,0,k,ct.width,ct.height,0,Rt,Gt,ct.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Tt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,xt[0].width,xt[0].height,ct.depth);for(let bt=0,ie=xt.length;bt<ie;bt++)if(ht=xt[bt],x.format!==Pn)if(Rt!==null)if(Tt){if(Ut)if(x.layerUpdates.size>0){let qt=Uh(ht.width,ht.height,x.format,x.type);for(let Ot of x.layerUpdates){let se=ht.data.subarray(Ot*qt/ht.data.BYTES_PER_ELEMENT,(Ot+1)*qt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,Ot,ht.width,ht.height,1,Rt,se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,ct.depth,Rt,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,bt,k,ht.width,ht.height,ct.depth,0,ht.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,bt,0,0,0,ht.width,ht.height,ct.depth,Rt,Gt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,bt,k,ht.width,ht.height,ct.depth,0,Rt,Gt,ht.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Tt&&It&&e.texStorage2D(i.TEXTURE_2D,$t,k,xt[0].width,xt[0].height);for(let bt=0,ie=xt.length;bt<ie;bt++)ht=xt[bt],x.format!==Pn?Rt!==null?Tt?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,Rt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,bt,k,ht.width,ht.height,0,ht.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,ht.width,ht.height,Rt,Gt,ht.data):e.texImage2D(i.TEXTURE_2D,bt,k,ht.width,ht.height,0,Rt,Gt,ht.data)}else if(x.isDataArrayTexture)if(Tt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,k,ct.width,ct.height,ct.depth),Ut)if(x.layerUpdates.size>0){let bt=Uh(ct.width,ct.height,x.format,x.type);for(let ie of x.layerUpdates){let qt=ct.data.subarray(ie*bt/ct.data.BYTES_PER_ELEMENT,(ie+1)*bt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ct.width,ct.height,1,Rt,Gt,qt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Gt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,k,ct.width,ct.height,ct.depth,0,Rt,Gt,ct.data);else if(x.isData3DTexture)Tt?(It&&e.texStorage3D(i.TEXTURE_3D,$t,k,ct.width,ct.height,ct.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Rt,Gt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,k,ct.width,ct.height,ct.depth,0,Rt,Gt,ct.data);else if(x.isFramebufferTexture){if(It)if(Tt)e.texStorage2D(i.TEXTURE_2D,$t,k,ct.width,ct.height);else{let bt=ct.width,ie=ct.height;for(let qt=0;qt<$t;qt++)e.texImage2D(i.TEXTURE_2D,qt,k,bt,ie,0,Rt,Gt,null),bt>>=1,ie>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let bt=i.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==bt){bt.appendChild(ct),p.add(x),bt.onpaint=se=>{let Ae=se.changedElements;for(let xn of p)Ae.includes(xn.image)&&(xn.needsUpdate=!0)},bt.requestPaint();return}let ie;try{ie=bt.getElementImageDefaultSize(ct)}catch(se){if(se.name!=="InvalidStateError")throw se;bt.requestPaint();return}let qt=Math.ceil(ie.width),Ot=Math.ceil(ie.height);if(qt===0||Ot===0)return;(It||w.__width!==qt||w.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=qt,w.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:qt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xt.length>0){if(Tt&&It){let bt=it(xt[0]);e.texStorage2D(i.TEXTURE_2D,$t,k,bt.width,bt.height)}for(let bt=0,ie=xt.length;bt<ie;bt++)ht=xt[bt],Tt?Ut&&e.texSubImage2D(i.TEXTURE_2D,bt,0,0,Rt,Gt,ht):e.texImage2D(i.TEXTURE_2D,bt,k,Rt,Gt,ht);x.generateMipmaps=!1}else if(Tt){if(It){let bt=it(ct);e.texStorage2D(i.TEXTURE_2D,$t,k,bt.width,bt.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,Gt,ct)}else e.texImage2D(i.TEXTURE_2D,0,k,Rt,Gt,ct);A(x)&&x.mipmapsAutoUpdate===!0&&M(rt),Mt.__version=yt.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ft(w,x,G){if(x.image.length!==6)return;let rt=Zt(w,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+G);let yt=n.get(et);if(et.version!==yt.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let Mt=he.getPrimaries(he.workingColorSpace),lt=x.colorSpace===li?null:he.getPrimaries(x.colorSpace),ct=x.colorSpace===li||Mt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Rt=x.isCompressedTexture||x.image[0].isCompressedTexture,Gt=x.image[0]&&x.image[0].isDataTexture,k=[];for(let Ot=0;Ot<6;Ot++)!Rt&&!Gt?k[Ot]=b(x.image[Ot],!0,s.maxCubemapSize):k[Ot]=Gt?x.image[Ot].image:x.image[Ot],k[Ot]=Q(x,k[Ot]);let ht=k[0],xt=r.convert(x.format,x.colorSpace),Tt=r.convert(x.type),It=S(x.internalFormat,xt,Tt,x.normalized,x.colorSpace),Ut=x.isVideoTexture!==!0,$t=yt.__version===void 0||rt===!0,bt=et.dataReady,ie=v(x,ht);zt(i.TEXTURE_CUBE_MAP,x);let qt;if(x.isDepthTexture){if(It=_(x.format===Xn,x.type),$t)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ht.width,ht.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,ht.width,ht.height,0,xt,Tt,null)}else if(Rt){Ut&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,ht.width,ht.height);for(let Ot=0;Ot<6;Ot++){qt=k[Ot].mipmaps;for(let se=0;se<qt.length;se++){let Ae=qt[se];x.format!==Pn?xt!==null?Ut?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,0,0,Ae.width,Ae.height,xt,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,It,Ae.width,Ae.height,0,Ae.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,0,0,Ae.width,Ae.height,xt,Tt,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se,It,Ae.width,Ae.height,0,xt,Tt,Ae.data)}}}else{if(qt=x.mipmaps,Ut&&$t){qt.length>0&&ie++;let Ot=it(k[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,It,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Gt){Ut?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,k[Ot].width,k[Ot].height,xt,Tt,k[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,k[Ot].width,k[Ot].height,0,xt,Tt,k[Ot].data);for(let se=0;se<qt.length;se++){let xn=qt[se].image[Ot].image;Ut?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,0,0,xn.width,xn.height,xt,Tt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,It,xn.width,xn.height,0,xt,Tt,xn.data)}}else{Ut?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,xt,Tt,k[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,xt,Tt,k[Ot]);for(let se=0;se<qt.length;se++){let Ae=qt[se];Ut?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,0,0,xt,Tt,Ae.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,se+1,It,xt,Tt,Ae.image[Ot])}}}A(x)&&x.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),yt.__version=et.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function Ct(w,x,G,rt,et,yt){let Mt=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),ct=S(G.internalFormat,Mt,lt,G.normalized,G.colorSpace),Rt=n.get(x),Gt=n.get(G);if(Gt.__renderTarget=x,!Rt.__hasExternalTextures){let k=Math.max(1,x.width>>yt),ht=Math.max(1,x.height>>yt);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,yt,ct,k,ht,x.depth,0,Mt,lt,null):e.texImage2D(et,yt,ct,k,ht,0,Mt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,et,Gt.__webglTexture,0,Z(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,et,Gt.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function D(w,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let rt=x.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,yt=_(x.stencilBuffer,et),Mt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;tt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(x),yt,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(x),yt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,yt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,w)}else{let rt=x.textures;for(let et=0;et<rt.length;et++){let yt=rt[et],Mt=r.convert(yt.format,yt.colorSpace),lt=r.convert(yt.type),ct=S(yt.internalFormat,Mt,lt,yt.normalized,yt.colorSpace);tt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(x),ct,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(x),ct,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ct,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function O(w,x,G){let rt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(x.depthTexture);et.__renderTarget=x;let yt=rt?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||yt.width!==x.width||yt.height!==x.height)&&(yt.width=x.width,yt.height=x.height,x.depthTexture.needsUpdate=!0),rt?gt(x.depthTexture,0):ut(x.depthTexture,0);let Mt=et.__webglTexture,lt=Z(x),ct=rt?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,Rt=x.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===kn)tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,Mt,0);else if(x.depthTexture.format===Xn)tt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ct,Mt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ct,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function z(w){let x=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let rt=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),rt){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=rt}if(w.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let rt=0;rt<6;rt++)O(x.__webglFramebuffer[rt],w,rt);else w.texture.mipmaps.length>0?O(x.__webglFramebuffer[0],w,0):O(x.__webglFramebuffer,w,0);else if(G){x.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[rt]),x.__webglDepthbuffer[rt]===void 0)x.__webglDepthbuffer[rt]=i.createRenderbuffer(),D(x.__webglDepthbuffer[rt],w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),D(x.__webglDepthbuffer,w,!1);else{let et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(w,x,G){let rt=n.get(w);x!==void 0&&Ct(rt.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&z(w)}function Y(w){let x=w.texture,G=n.get(w),rt=n.get(x);w.addEventListener("dispose",J),I(w);let et=w.textures,yt=w.isWebGLCubeRenderTarget===!0,Mt=et.length>1;if(Mt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=x.version,o.memory.textures++),yt){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(x.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let ct=0;ct<x.mipmaps.length;ct++)G.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else G.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<x.mipmaps.length;lt++)G.__webglFramebuffer[lt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Mt)for(let lt=0,ct=et.length;lt<ct;lt++){let Rt=n.get(et[lt]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&tt(w)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<et.length;lt++){let ct=et[lt];G.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let Rt=r.convert(ct.format,ct.colorSpace),Gt=r.convert(ct.type),k=S(ct.internalFormat,Rt,Gt,ct.normalized,ct.colorSpace,w.isXRRenderTarget===!0),ht=Z(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,k,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),D(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,x);for(let lt=0;lt<6;lt++)if(x.mipmaps.length>0)for(let ct=0;ct<x.mipmaps.length;ct++)Ct(G.__webglFramebuffer[lt][ct],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Ct(G.__webglFramebuffer[lt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);A(x)?M(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let lt=0,ct=et.length;lt<ct;lt++){let Rt=et[lt],Gt=n.get(Rt),k=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(k=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(k,Gt.__webglTexture),zt(k,Rt),Ct(G.__webglFramebuffer,w,Rt,i.COLOR_ATTACHMENT0+lt,k,0),A(Rt)&&M(k)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(lt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,rt.__webglTexture),zt(lt,x),x.mipmaps.length>0)for(let ct=0;ct<x.mipmaps.length;ct++)Ct(G.__webglFramebuffer[ct],w,x,i.COLOR_ATTACHMENT0,lt,ct);else Ct(G.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,lt,0);A(x)?M(lt):x.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&z(w)}function R(w){let x=w.textures;for(let G=0,rt=x.length;G<rt;G++){let et=x[G];if(A(et)&&et.mipmapsAutoUpdate===!0){let yt=E(w),Mt=n.get(et).__webglTexture;e.bindTexture(yt,Mt),M(yt),e.unbindTexture()}}}let ot=[];function K(w){if(w.samples>0){if(tt(w)===!1){let x=w.textures,G=w.width,rt=w.height,et=i.COLOR_BUFFER_BIT,yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=n.get(w),lt=x.length>1;if(lt)for(let Rt=0;Rt<x.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Rt=0;Rt<x.length;Rt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Rt]);let Gt=n.get(x[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,G,rt,0,0,G,rt,et,i.NEAREST),l===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+Rt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ot.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<x.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Mt.__webglColorRenderbuffer[Rt]);let Gt=n.get(x[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Z(w){return Math.min(s.maxSamples,w.samples)}function tt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function dt(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Q(w,x){let G=w.colorSpace,rt=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==_r&&G!==li&&(he.getTransfer(G)===ge?(rt!==Pn||et!==sn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",G)),x}function it(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=$,this.getTextureUnits=mt,this.setTextureUnits=pt,this.setTexture2D=ut,this.setTexture2DArray=Et,this.setTexture3D=Nt,this.setTextureCube=gt,this.rebindTextures=H,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=tt,this.dispose=C}function Uv(i,t){function e(n,s=li){let r,o=he.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Za)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gh)return i.BYTE;if(n===_h)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Ya)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===bh)return i.RGB;if(n===Pn)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===Ti)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===jr||n===Qr)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===tl||n===el||n===nl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===il||n===sl||n===rl||n===ol||n===al||n===to||n===ll)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===il||n===sl)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ol)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===to)return r.COMPRESSED_RG11_EAC;if(n===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===bl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===cl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===wl||n===Tl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===El||n===Al||n===eo||n===Rl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===El)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Cr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:Ov,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new zr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Tn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,p=null,d=null,f=null,u=null,y=typeof XRWebGLBinding<"u",m=new Xh,g={},b=e.getContextAttributes(),A=null,M=null,E=[],S=[],_=new _t,v=null,I=null,L=new ze;L.viewport=new xe;let V=new ze;V.viewport=new xe;let J=[L,V],P=new Wa,B=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ut=E[j];return ut===void 0&&(ut=new Cs,E[j]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(j){let ut=E[j];return ut===void 0&&(ut=new Cs,E[j]=ut),ut.getGripSpace()},this.getHand=function(j){let ut=E[j];return ut===void 0&&(ut=new Cs,E[j]=ut),ut.getHandSpace()};function N(j){let ut=S.indexOf(j.inputSource);if(ut===-1)return;let Et=E[ut];Et!==void 0&&(Et.update(j.inputSource,j.frame,c||o),Et.dispatchEvent({type:j.type,data:j.inputSource}))}function U(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",W);for(let j=0;j<E.length;j++){let ut=S[j];ut!==null&&(S[j]=null,E[j].disconnect(ut))}B=null,C=null,m.reset();for(let j in g)delete g[j];if(t.setRenderTarget(A),f=null,d=null,p=null,s=null,M=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(_.width,_.height,!1),I!==null){let j=I.camera;j.fov=I.fov,j.zoom=I.zoom,j.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",U),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Nt=null,gt=null;b.depth&&(gt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?Xn:kn,Nt=b.stencil?Qi:Rn);let At={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};p=this.getBinding(),d=p.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new hn(d.textureWidth,d.textureHeight,{format:Pn,type:sn,depthTexture:new ri(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new hn(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(j){for(let ut=0;ut<j.removed.length;ut++){let Et=j.removed[ut],Nt=S.indexOf(Et);Nt>=0&&(S[Nt]=null,E[Nt].disconnect(Et))}for(let ut=0;ut<j.added.length;ut++){let Et=j.added[ut],Nt=S.indexOf(Et);if(Nt===-1){for(let At=0;At<E.length;At++)if(At>=S.length){S.push(Et),Nt=At;break}else if(S[At]===null){S[At]=Et,Nt=At;break}if(Nt===-1)break}let gt=E[Nt];gt&&gt.connect(Et)}}function X(j,ut){ut===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ut.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let ut=j.near,Et=j.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(Et=m.depthFar)),P.near=V.near=L.near=ut,P.far=V.far=L.far=Et,(B!==P.near||C!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,C=P.far),P.layers.mask=j.layers.mask|6,L.layers.mask=P.layers.mask&-5,V.layers.mask=P.layers.mask&-3;let Nt=j.parent,gt=P.cameras;X(P,Nt);for(let At=0;At<gt.length;At++)X(gt[At],Nt);P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrixInverse.copy(L.projectionMatrixInverse),I===null&&j.isPerspectiveCamera&&(I={camera:j,fov:j.fov,zoom:j.zoom}),$(j,P,Nt)};function $(j,ut,Et){Et===null?j.matrix.copy(ut.matrixWorld):(j.matrix.copy(Et.matrixWorld),j.matrix.invert(),j.matrix.multiply(ut.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ut.projectionMatrix),j.projectionMatrixInverse.copy(ut.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Gi*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return g[j]};let mt=null;function pt(j,ut){if(h=ut.getViewerPose(c||o),u=ut,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Nt=!1;Et.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let Pt=0;Pt<Et.length;Pt++){let zt=Et[Pt],Zt=null;if(f!==null)Zt=f.getViewport(zt);else{let wt=p.getViewSubImage(d,zt);Zt=wt.viewport,Pt===0&&(t.setRenderTargetTextures(M,wt.colorTexture,wt.depthStencilTexture),t.setRenderTarget(M))}let ft=J[Pt];ft===void 0&&(ft=new ze,ft.layers.enable(Pt),ft.viewport=new xe,J[Pt]=ft),ft.matrix.fromArray(zt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(zt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Pt===0&&(P.matrix.copy(ft.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(ft)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=n.getBinding();let Pt=p.getDepthInformation(Et[0]);Pt&&Pt.isValid&&Pt.texture&&m.init(Pt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),p=n.getBinding();for(let Pt=0;Pt<Et.length;Pt++){let zt=Et[Pt].camera;if(zt){let Zt=g[zt];Zt||(Zt=new Cr,g[zt]=Zt);let ft=p.getCameraImage(zt);Zt.sourceTexture=ft}}}}for(let Et=0;Et<E.length;Et++){let Nt=S[Et],gt=E[Et];Nt!==null&&gt!==void 0&&gt.update(Nt,ut,c||o)}mt&&mt(j,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),u=null}let vt=new lp;vt.setAnimationLoop(pt),this.setAnimationLoop=function(j){mt=j},this.dispose=function(){}}},Bv=new fe,xp=new te;xp.set(-1,0,0,0,1,0,0,0,1);function zv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Lh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,A,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),u(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ge&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ge&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=t.get(g),A=b.envMap,M=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Bv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(xp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function u(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let b=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,t,e,n){let s={},r={};function o(b,A){let M=A.program;n.uniformBlockBinding(b,M,s[b.id])}function a(b,A){let M=s[b.id];M===void 0&&(u(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",m));let E=A.program;n.updateUBOMapping(b,E);let S=t.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function l(b){let A=i.createBuffer(),M=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],M=b.uniforms,E=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,_=M.length;S<_;S++){let v=M[S];if(Array.isArray(v))for(let I=0,L=v.length;I<L;I++)h(v[I],S,I,E);else h(v,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,M,E){if(d(b,A,M,E)===!0){let S=b.__offset,_=b.value;if(Array.isArray(_)){let v=0;for(let I=0;I<_.length;I++){let L=_[I],V=y(L,!0);p(L,b.__data,v),v+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,b.__data)}}function p(b,A,M){typeof b=="number"||typeof b=="boolean"?A[M]=b:b.isMatrix3?(A[M]=b.elements[0],A[M+1]=b.elements[1],A[M+2]=b.elements[2],A[M+3]=0,A[M+4]=b.elements[3],A[M+5]=b.elements[4],A[M+6]=b.elements[5],A[M+7]=0,A[M+8]=b.elements[6],A[M+9]=b.elements[7],A[M+10]=b.elements[8],A[M+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-M),M):b.toArray(A,M)}function d(b,A,M,E){let S=b.value,_=A+"_"+M;if(Array.isArray(S)){E[_]===void 0&&(E[_]=[]);let v=E[_],I=!1;for(let L=0;L<S.length;L++)f(S[L],v,L)===!0&&(I=!0);return I}return f(S,E,_)}function f(b,A,M){if(A[M]===void 0)return typeof b=="number"||typeof b=="boolean"?A[M]=b:ArrayBuffer.isView(b)?A[M]=b.slice():A[M]=b.clone(),!0;{let E=A[M];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return A[M]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function u(b){let A=b.uniforms,M=0,E=16;for(let _=0,v=A.length;_<v;_++){let I=Array.isArray(A[_])?A[_]:[A[_]];for(let L=0,V=I.length;L<V;L++){let J=I[L],P=Array.isArray(J.value)?J.value:[J.value],B=Array.isArray(A[_])||Array.isArray(J.value),C=M;for(let U=0,W=P.length;U<W;U++){let X=P[U],$=y(X,B),mt=M%E,pt=mt%$.boundary,vt=mt+pt;M+=pt,vt!==0&&E-vt<$.storage&&(M+=E-vt),U===0&&(C=M),M+=$.storage}let N=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new N((M-C)/Float32Array.BYTES_PER_ELEMENT),J.__offset=C}}let S=M%E;return S>0&&(M+=E-S),b.__size=M,b.__cache={},this}function y(b,A){let M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=16,M.storage=48):b.isMatrix4?(M.boundary=16,M.storage=64):b.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(M.boundary=16,M.storage=b.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var Gv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function Vv(){return qn===null&&(qn=new Ma(Gv,16,16,Ti,Cn),qn.name="DFG_LUT",qn.minFilter=$e,qn.magFilter=$e,qn.wrapS=Bn,qn.wrapT=Bn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var Ul=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:f=sn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let y=f,m=new Set([ja,$a,Ja]),g=new Set([sn,Rn,Ws,Qi,Za,Ka]),b=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,_=[],v=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,V=!1,J=null,P=null,B=null,C=null;this._outputColorSpace=Le;let N=0,U=0,W=null,X=-1,$=null,mt=new xe,pt=new xe,vt=null,j=new jt(0),ut=0,Et=e.width,Nt=e.height,gt=1,At=null,Wt=null,Pt=new xe(0,0,Et,Nt),zt=new xe(0,0,Et,Nt),Zt=!1,ft=new _i,wt=new Sa,St=!1,Ft=!1,Ct=new fe,D=new F,O=new xe,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},H=!1;function Y(){return W===null?gt:1}let R=n;function ot(T,q){return e.getContext(T,q)}let K,Z,tt,dt,Q,it,w,x,G,rt,et,yt,Mt,lt,ct,Rt,Gt,k,ht,xt,Tt,It,Ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),R===null){let q="webgl2";if(R=ot(q,T),R===null)throw ot(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(T){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Kt("WebGLRenderer: "+T.message),T}function $t(){K=new Qx(R),K.init(),Tt=new Uv(R,K),Z=new Vx(R,K,t,Tt),tt=new Dv(R,K),Z.reversedDepthBuffer&&d&&tt.buffers.depth.setReversed(!0),P=R.createFramebuffer(),B=R.createFramebuffer(),C=R.createFramebuffer(),dt=new ny(R),Q=new yv,it=new Nv(R,K,tt,Q,Z,Tt,dt),w=new jx(L),x=new eg(R),It=new kx(R,x),G=new ty(R,x,dt,It),rt=new sy(R,G,x,It,dt),k=new iy(R,Z,it),ct=new Hx(Q),et=new xv(L,w,K,Z,It,ct),yt=new zv(L,Q),Mt=new bv,lt=new Av(K),Gt=new zx(L,w,tt,rt,u,l),Rt=new Lv(L,rt,Z),Ut=new kv(R,dt,Z,tt),ht=new Gx(R,K,dt),xt=new ey(R,K,dt),dt.programs=et.programs,L.capabilities=Z,L.extensions=K,L.properties=Q,L.renderLists=Mt,L.shadowMap=Rt,L.state=tt,L.info=dt}y!==sn&&(I=new oy(y,e.width,e.height,a,s,r));let bt=new qh(L,R);this.xr=bt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=K.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=K.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T===void 0||T===gt||(gt=T,this.setSize(Et,Nt,!1))},this.getSize=function(T){return T.set(Et,Nt)},this.setSize=function(T,q,at=!0){if(bt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=T,Nt=q,e.width=Math.floor(T*gt),e.height=Math.floor(q*gt),at===!0&&(e.style.width=T+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(Et*gt,Nt*gt).floor()},this.setDrawingBufferSize=function(T,q,at){Et=T,Nt=q,gt=at,e.width=Math.floor(T*at),e.height=Math.floor(q*at),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,T,q)},this.setEffects=function(T){if(y===sn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let q=0;q<T.length;q++)if(T[q].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(mt)},this.getViewport=function(T){return T.copy(Pt)},this.setViewport=function(T,q,at,nt){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,q,at,nt),tt.viewport(mt.copy(Pt).multiplyScalar(Y()).round())},this.getScissor=function(T){return T.copy(zt)},this.setScissor=function(T,q,at,nt){T.isVector4?zt.set(T.x,T.y,T.z,T.w):zt.set(T,q,at,nt),tt.scissor(pt.copy(zt).multiplyScalar(Y()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){tt.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){At=T},this.setTransparentSort=function(T){Wt=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(T=!0,q=!0,at=!0){let nt=0;if(T){let st=!1;if(W!==null){let Lt=W.texture.format;st=m.has(Lt)}if(st){let Lt=W.texture.type,Vt=g.has(Lt),Dt=Gt.getClearColor(),kt=Gt.getClearAlpha(),Yt=Dt.r,Qt=Dt.g,ce=Dt.b;Vt?(b[0]=Yt,b[1]=Qt,b[2]=ce,b[3]=kt,R.clearBufferuiv(R.COLOR,0,b)):(A[0]=Yt,A[1]=Qt,A[2]=ce,A[3]=kt,R.clearBufferiv(R.COLOR,0,A))}else nt|=R.COLOR_BUFFER_BIT}q&&(nt|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(nt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&R.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),J=T},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),I!==null&&I.dispose(),Gt.dispose(),Mt.dispose(),lt.dispose(),it.dispose(),Q.dispose(),w.dispose(),rt.dispose(),G.dispose(),It.dispose(),Ut.dispose(),et.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",iu),bt.removeEventListener("sessionend",su),Ai.stop()};function ie(T){T.preventDefault(),vr("WebGLRenderer: Context Lost."),V=!0}function qt(){vr("WebGLRenderer: Context Restored."),V=!1;let T=dt.autoReset,q=Rt.enabled,at=Rt.autoUpdate,nt=Rt.needsUpdate,st=Rt.type;$t(),dt.autoReset=T,Rt.enabled=q,Rt.autoUpdate=at,Rt.needsUpdate=nt,Rt.type=st}function Ot(T){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function se(T){let q=T.target;q.removeEventListener("dispose",se),Ae(q)}function Ae(T){xn(T),Q.remove(T)}function xn(T){let q=Q.get(T).programs;q!==void 0&&(q.forEach(function(at){et.releaseProgram(at)}),(T.isShaderMaterial||T.isNodeMaterial)&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,at,nt,st,Lt){q===null&&(q=z);let Vt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Dt=Vp(T,q,at,nt,st);tt.setMaterial(nt,Vt);let kt=at.index,Yt=1;if(nt.wireframe===!0){if(kt=G.getWireframeAttribute(at),kt===void 0)return;Yt=2}let Qt=at.drawRange,ce=at.attributes.position,Xt=Qt.start*Yt,ae=(Qt.start+Qt.count)*Yt;Lt!==null&&(Xt=Math.max(Xt,Lt.start*Yt),ae=Math.min(ae,(Lt.start+Lt.count)*Yt)),kt!==null?(Xt=Math.max(Xt,0),ae=Math.min(ae,kt.count)):ce!=null&&(Xt=Math.max(Xt,0),ae=Math.min(ae,ce.count));let Ee=ae-Xt;if(Ee<0||Ee===1/0)return;It.setup(st,nt,Dt,at,kt);let ye,_e=ht;if(kt!==null&&(ye=x.get(kt),_e=xt,_e.setIndex(ye)),st.isMesh)nt.wireframe===!0?(tt.setLineWidth(nt.wireframeLinewidth*Y()),_e.setMode(R.LINES)):_e.setMode(R.TRIANGLES);else if(st.isLine){let Ve=nt.linewidth;Ve===void 0&&(Ve=1),tt.setLineWidth(Ve*Y()),st.isLineSegments?_e.setMode(R.LINES):st.isLineLoop?_e.setMode(R.LINE_LOOP):_e.setMode(R.LINE_STRIP)}else st.isPoints?_e.setMode(R.POINTS):st.isSprite&&_e.setMode(R.TRIANGLES);if(st.isBatchedMesh)if(K.get("WEBGL_multi_draw"))_e.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Ve=st._multiDrawStarts,Ht=st._multiDrawCounts,Ze=st._multiDrawCount,pe=kt?x.get(kt).bytesPerElement:1,Ri=Q.get(nt).currentProgram.getUniforms();for(let He=0;He<Ze;He++)Ri.setValue(R,"_gl_DrawID",He),_e.render(Ve[He]/pe,Ht[He])}else if(st.isInstancedMesh)_e.renderInstances(Xt,Ee,st.count);else if(at.isInstancedBufferGeometry){let Ve=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Ht=Math.min(at.instanceCount,Ve);_e.renderInstances(Xt,Ee,Ht)}else _e.render(Xt,Ee)};function nu(T,q,at,nt){J!==null&&T.isNodeMaterial&&J.setObject(nt,T),St===!0&&ct.setState(T,at,!1),T.transparent===!0&&T.side===qe&&T.forceSinglePass===!1?(T.side=Ge,T.needsUpdate=!0,Js(T,q,nt),T.side=Si,T.needsUpdate=!0,Js(T,q,nt),T.side=qe):Js(T,q,nt)}this.compile=function(T,q,at=null){at===null&&(at=T),J!==null&&J.renderStart(T,q,at),S=lt.get(at),S.init(q),v.push(S),at.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),T!==at&&T.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(S.pushLight(st),st.castShadow&&S.pushShadow(st))}),S.setupLights(),J!==null&&J.updateLights(S.state.lightsArray),Ft=this.localClippingEnabled,St=ct.init(this.clippingPlanes,Ft),St===!0&&ct.setGlobalState(this.clippingPlanes,q),J!==null&&Rt.render(S.state.shadowsArray,at,q);let nt=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Lt=st.material;if(Lt)if(Array.isArray(Lt))for(let Vt=0;Vt<Lt.length;Vt++){let Dt=Lt[Vt];nu(Dt,at,q,st),nt.add(Dt)}else nu(Lt,at,q,st),nt.add(Lt)}),S=v.pop(),J!==null&&J.renderEnd(),nt},this.compileAsync=function(T,q,at=null){let nt=this.compile(T,q,at);return new Promise(st=>{function Lt(){if(nt.forEach(function(Vt){let kt=Q.get(Vt).currentProgram;(kt===void 0||kt.isReady())&&nt.delete(Vt)}),nt.size===0){st(T);return}setTimeout(Lt,10)}K.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Xl=null;function kp(T){Xl&&Xl(T)}function iu(){Ai.stop()}function su(){Ai.start()}let Ai=new lp;Ai.setAnimationLoop(kp),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(T){Xl=T,bt.setAnimationLoop(T),T===null?Ai.stop():Ai.start()},bt.addEventListener("sessionstart",iu),bt.addEventListener("sessionend",su),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;J!==null&&J.renderStart(T,q);let at=bt.enabled===!0&&bt.isPresenting===!0,nt=I!==null&&(W===null||at)&&I.begin(L,W);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(q),q=bt.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,q,W),S=lt.get(T,v.length),S.init(q),S.state.textureUnits=it.getTextureUnits(),v.push(S),Ct.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?wt.setFromArrayCamera(q):ft.setFromProjectionMatrix(Ct,mn,q.reversedDepth),Ft=this.localClippingEnabled,St=ct.init(this.clippingPlanes,Ft),E=Mt.get(T,_.length),E.init(),_.push(E),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let Vt=L.xr.getDepthSensingMesh();Vt!==null&&ql(Vt,q,-1/0,L.sortObjects)}ql(T,q,0,L.sortObjects),E.finish(),J!==null&&J.updateLights(S.state.lightsArray),L.sortObjects===!0&&E.sort(At,Wt),H=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,H&&Gt.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),St===!0&&ct.beginShadows();let st=S.state.shadowsArray;if(Rt.render(st,T,q),St===!0&&ct.endShadows(),(nt&&I.hasRenderPass())===!1){let Vt=E.opaque,Dt=E.transmissive;if(S.setupLights(),q.isArrayCamera){let kt=q.cameras;if(Dt.length>0)for(let Yt=0,Qt=kt.length;Yt<Qt;Yt++){let ce=kt[Yt];ou(Vt,Dt,T,ce)}H&&Gt.render(T);for(let Yt=0,Qt=kt.length;Yt<Qt;Yt++){let ce=kt[Yt];ru(E,T,ce,ce.viewport)}}else Dt.length>0&&ou(Vt,Dt,T,q),H&&Gt.render(T),ru(E,T,q)}W!==null&&U===0&&(it.updateMultisampleRenderTarget(W),it.updateRenderTargetMipmap(W)),nt&&I.end(L),T.isScene===!0&&T.onAfterRender(L,T,q),It.resetDefaultState(),X=-1,$=null,v.pop(),v.length>0?(S=v[v.length-1],it.setTextureUnits(S.state.textureUnits),St===!0&&ct.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,J!==null&&J.renderEnd()};function ql(T,q,at,nt){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)at=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Vt=q.isArrayCamera?wt:ft;if(!T.frustumCulled||T.intersectsFrustum(Vt)){nt&&O.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ct);let Dt=rt.update(T),kt=T.material;kt.visible&&E.push(T,Dt,kt,at,O.z,null,q)}}else if(T.isMesh||T.isLine||T.isPoints){let Vt=q.isArrayCamera?wt:ft;if(!T.frustumCulled||T.intersectsFrustum(Vt)){let Dt=rt.update(T),kt=T.material;if(nt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),O.copy(T.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),O.copy(Dt.boundingSphere.center)),O.applyMatrix4(T.matrixWorld).applyMatrix4(Ct)),Array.isArray(kt)){let Yt=Dt.groups;for(let Qt=0,ce=Yt.length;Qt<ce;Qt++){let Xt=Yt[Qt],ae=kt[Xt.materialIndex];ae&&ae.visible&&E.push(T,Dt,ae,at,O.z,Xt,q)}}else kt.visible&&E.push(T,Dt,kt,at,O.z,null,q)}}}let Lt=T.children;for(let Vt=0,Dt=Lt.length;Vt<Dt;Vt++)ql(Lt[Vt],q,at,nt)}function ru(T,q,at,nt){let{opaque:st,transmissive:Lt,transparent:Vt}=T;S.setupLightsView(at),St===!0&&ct.setGlobalState(L.clippingPlanes,at),nt&&tt.viewport(mt.copy(nt)),st.length>0&&lo(st,q,at),Lt.length>0&&lo(Lt,q,at),Vt.length>0&&lo(Vt,q,at),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function ou(T,q,at,nt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[nt.id]===void 0){let Xt=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[nt.id]=new hn(1,1,{generateMipmaps:!0,type:Xt?Cn:sn,minFilter:ji,samples:Math.max(4,Z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Lt=S.state.transmissionRenderTarget[nt.id],Vt=nt.viewport||mt;Lt.setSize(Vt.z*L.transmissionResolutionScale,Vt.w*L.transmissionResolutionScale);let Dt=L.getRenderTarget(),kt=L.getActiveCubeFace(),Yt=L.getActiveMipmapLevel();L.setRenderTarget(Lt),L.getClearColor(j),ut=L.getClearAlpha(),ut<1&&L.setClearColor(16777215,.5),L.clear(),H&&Gt.render(at);let Qt=L.toneMapping;L.toneMapping=Wn;let ce=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),S.setupLightsView(nt),St===!0&&ct.setGlobalState(L.clippingPlanes,nt),lo(T,at,nt),it.updateMultisampleRenderTarget(Lt),it.updateRenderTargetMipmap(Lt),K.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let ae=0,Ee=q.length;ae<Ee;ae++){let ye=q[ae],{object:_e,geometry:Ve,material:Ht,group:Ze}=ye;if(Ht.side===qe&&_e.layers.test(nt.layers)){let pe=Ht.side;Ht.side=Ge,Ht.needsUpdate=!0,au(_e,at,nt,Ve,Ht,Ze),Ht.side=pe,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(it.updateMultisampleRenderTarget(Lt),it.updateRenderTargetMipmap(Lt))}L.setRenderTarget(Dt,kt,Yt),L.setClearColor(j,ut),ce!==void 0&&(nt.viewport=ce),L.toneMapping=Qt}function lo(T,q,at){let nt=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Lt=T.length;st<Lt;st++){let Vt=T[st],{object:Dt,geometry:kt,group:Yt}=Vt,Qt=Vt.material;Qt.allowOverride===!0&&nt!==null&&(Qt=nt),Dt.layers.test(at.layers)&&au(Dt,q,at,kt,Qt,Yt)}}function au(T,q,at,nt,st,Lt){J!==null&&st.isNodeMaterial&&J.setObject(T,st),T.onBeforeRender(L,q,at,nt,st,Lt),T.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(L,q,at,nt,T,Lt),st.transparent===!0&&st.side===qe&&st.forceSinglePass===!1?(st.side=Ge,st.needsUpdate=!0,L.renderBufferDirect(at,q,nt,st,T,Lt),st.side=Si,st.needsUpdate=!0,L.renderBufferDirect(at,q,nt,st,T,Lt),st.side=qe):L.renderBufferDirect(at,q,nt,st,T,Lt),T.onAfterRender(L,q,at,nt,st,Lt)}function lu(T){let q=0;for(let at of T)at.texture!==null&&q++;return q}function Js(T,q,at){q.isScene!==!0&&(q=z);let nt=Q.get(T),st=S.state.lights,Lt=S.state.shadowsArray,Vt=st.state.version,Dt=et.getParameters(T,st.state,Lt,q,at,S.state.lightProbeGridArray),kt=et.getProgramCacheKey(Dt),Yt=nt.programs;nt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?q.environment:null,nt.fog=q.fog;let Qt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;nt.envMap=w.get(T.envMap||nt.environment,Qt),nt.envMapRotation=nt.environment!==null&&T.envMap===null?q.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",se),Yt=new Map,nt.programs=Yt,nt.programVariants=new Map);let ce=Yt.get(kt);if(ce!==void 0){if(nt.currentProgram===ce&&nt.lightsStateVersion===Vt)return hu(T,Dt),ce}else Dt.uniforms=et.getUniforms(T),J!==null&&T.isNodeMaterial&&J.build(T,at,Dt),T.onBeforeCompile(Dt,L),ce=et.acquireProgram(Dt,kt),Yt.set(kt,ce),nt.uniforms=Dt.uniforms;let Xt=nt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Xt.clippingPlanes=ct.uniform),hu(T,Dt),nt.needsLights=Wp(T),nt.lightsStateVersion=Vt,nt.needsLights&&(Xt.ambientLightColor.value=st.state.ambient,Xt.sunLights.value=st.state.sun,Xt.sunLightShadows.value=st.state.sunShadow,Xt.directionalLights.value=st.state.directional,Xt.directionalLightShadows.value=st.state.directionalShadow,Xt.spotLights.value=st.state.spot,Xt.spotLightShadows.value=st.state.spotShadow,Xt.rectAreaLights.value=st.state.rectArea,Xt.ltc_1.value=st.state.rectAreaLTC1,Xt.ltc_2.value=st.state.rectAreaLTC2,Xt.pointLights.value=st.state.point,Xt.pointLightShadows.value=st.state.pointShadow,Xt.hemisphereLights.value=st.state.hemi,Xt.sunShadowMatrix.value=st.state.sunShadowMatrix,Xt.sunShadowCascade.value=st.state.sunShadowCascade,Xt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Xt.spotLightMatrix.value=st.state.spotLightMatrix,Xt.spotLightMap.value=st.state.spotLightMap,Xt.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=lu(S.state.lightProbeGridArray),nt.currentProgram=ce,nt.uniformsList=null,ce}function Gp(T,q,at,nt,st){let Lt=Q.get(T),Vt=Lt.currentProgram.id+","+nt+","+st,Dt=Lt.programVariants.get(Vt);return Dt===void 0?(Dt=Js(T,q,at),Lt.programVariants.set(Vt,Dt)):(Lt.currentProgram=Dt,Lt.uniformsList=null,Lt.outputColorSpace=nt,Lt.toneMapping=st),Dt}function cu(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Xs.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function hu(T,q){let at=Q.get(T);at.outputColorSpace=q.outputColorSpace,at.batching=q.batching,at.batchingColor=q.batchingColor,at.instancing=q.instancing,at.instancingColor=q.instancingColor,at.instancingMorph=q.instancingMorph,at.skinning=q.skinning,at.morphTargets=q.morphTargets,at.morphNormals=q.morphNormals,at.morphColors=q.morphColors,at.morphTargetsCount=q.morphTargetsCount,at.numClippingPlanes=q.numClippingPlanes,at.numIntersection=q.numClipIntersection,at.vertexAlphas=q.vertexAlphas,at.vertexTangents=q.vertexTangents,at.toneMapping=q.toneMapping}function Vp(T,q,at,nt,st){q.isScene!==!0&&(q=z),it.resetTextureUnits();let Lt=q.fog,Vt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?q.environment:null,Dt=W===null?L.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:he.workingColorSpace,kt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Yt=w.get(nt.envMap||Vt,kt),Qt=nt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ce=!!at.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Xt=!!at.morphAttributes.position,ae=!!at.morphAttributes.normal,Ee=!!at.morphAttributes.color,ye=Wn;nt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ye=L.toneMapping);let _e=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Ve=_e!==void 0?_e.length:0,Ht=Q.get(nt),Ze=S.state.lights;if(St===!0&&(Ft===!0||T!==$)){let ve=T===$&&nt.id===X;ct.setState(nt,T,ve)}let pe=!1,Ri=!1;nt.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Ze.state.version||st.isBatchedMesh&&Ht.batching===!1||!st.isBatchedMesh&&Ht.batching===!0||st.isBatchedMesh&&Ht.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Ht.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Ht.instancing===!1||!st.isInstancedMesh&&Ht.instancing===!0||st.isSkinnedMesh&&Ht.skinning===!1||!st.isSkinnedMesh&&Ht.skinning===!0||st.isInstancedMesh&&Ht.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Ht.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Ht.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Ht.instancingMorph===!1&&st.morphTexture!==null||Ht.envMap!==Yt||nt.fog===!0&&Ht.fog!==Lt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ct.numPlanes||Ht.numIntersection!==ct.numIntersection)||Ht.vertexAlphas!==Qt||Ht.vertexTangents!==ce||Ht.morphTargets!==Xt||Ht.morphNormals!==ae||Ht.morphColors!==Ee||Ht.morphTargetsCount!==Ve||Ht.numLightProbeGrids!==lu(S.state.lightProbeGridArray)?pe=!0:(Ht.outputColorSpace!==Dt||Ht.toneMapping!==ye)&&(Ri=!0):(pe=!0,Ht.__version=nt.version);let He=Ht.currentProgram;(pe===!0||Ri===!0)&&(He=Ri===!0?Gp(nt,q,st,Dt,ye):Js(nt,q,st),J&&nt.isNodeMaterial&&J.onUpdateProgram(nt,He,Ht));let co=!1,hi=!1,Ci=!1,de=He.getUniforms(),Fe=Ht.uniforms;if(tt.useProgram(He.program)&&(co=!0,hi=!0,Ci=!0),nt.id!==X&&(X=nt.id,hi=!0),co||$!==T){tt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),de.setValue(R,"projectionMatrix",T.projectionMatrix),de.setValue(R,"viewMatrix",T.matrixWorldInverse);let Ie=de.map.cameraPosition;Ie!==void 0&&Ie.setValue(R,D.setFromMatrixPosition(T.matrixWorld)),Z.logarithmicDepthBuffer&&de.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&de.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),$!==T&&($=T,hi=!0,Ci=!0)}if(Ht.needsLights&&(Ze.state.sunShadowMap.length>0&&de.setValue(R,"sunShadowMap",Ze.state.sunShadowMap,it),Ze.state.directionalShadowMap.length>0&&de.setValue(R,"directionalShadowMap",Ze.state.directionalShadowMap,it),Ze.state.spotShadowMap.length>0&&de.setValue(R,"spotShadowMap",Ze.state.spotShadowMap,it),Ze.state.pointShadowMap.length>0&&de.setValue(R,"pointShadowMap",Ze.state.pointShadowMap,it)),st.isSkinnedMesh){de.setOptional(R,st,"bindMatrix"),de.setOptional(R,st,"bindMatrixInverse");let ve=st.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),de.setValue(R,"boneTexture",ve.boneTexture,it))}st.isBatchedMesh&&(de.setOptional(R,st,"batchingTexture"),de.setValue(R,"batchingTexture",st._matricesTexture,it),de.setOptional(R,st,"batchingIdTexture"),de.setValue(R,"batchingIdTexture",st._indirectTexture,it),de.setOptional(R,st,"batchingColorTexture"),st._colorsTexture!==null&&de.setValue(R,"batchingColorTexture",st._colorsTexture,it));let yn=at.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&k.update(st,at,He),(hi||Ht.receiveShadow!==st.receiveShadow)&&(Ht.receiveShadow=st.receiveShadow,de.setValue(R,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&q.environment!==null&&(Fe.envMapIntensity.value=q.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=Vv()),hi){if(de.setValue(R,"toneMappingExposure",L.toneMappingExposure),Ht.needsLights&&Hp(Fe,Ci),Lt&&nt.fog===!0&&yt.refreshFogUniforms(Fe,Lt),yt.refreshMaterialUniforms(Fe,nt,gt,Nt,S.state.transmissionRenderTarget[T.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let ve=M,Ie=0;for(let In of S.state.lightProbeGridArray)In.texture!==null&&(ve.textures[Ie]=In.texture,ve.min[Ie]=In.boundingBox.min,ve.max[Ie]=In.boundingBox.max,ve.resolution[Ie]=In.resolution,ve.intensity[Ie]=In.intensity,Ie++);for(let In in ve)ve[In].length=Ie;Fe.probesSH.value=ve.textures,Fe.probesMin.value=ve.min,Fe.probesMax.value=ve.max,Fe.probesResolution.value=ve.resolution,Fe.probesIntensity.value=ve.intensity}Xs.upload(R,cu(Ht),Fe,it)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Xs.upload(R,cu(Ht),Fe,it),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&de.setValue(R,"center",st.center),de.setValue(R,"modelViewMatrix",st.modelViewMatrix),de.setValue(R,"normalMatrix",st.normalMatrix),de.setValue(R,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let ve=nt.uniformsGroups;for(let Ie=0,In=ve.length;Ie<In;Ie++){let du=ve[Ie];Ut.update(du,He),Ut.bind(du,He)}}return He}function Hp(T,q){T.ambientLightColor.needsUpdate=q,T.sunLights.needsUpdate=q,T.sunLightShadows.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Wp(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(T,q,at){let nt=Q.get(T);nt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Q.get(T.texture).__webglTexture=q,Q.get(T.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:at,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,q){let at=Q.get(T);at.__webglFramebuffer=q,at.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,at=0){W=T,N=q,U=at;let nt=null,st=!1,Lt=!1;if(T){let Dt=Q.get(T);if(Dt.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(R.FRAMEBUFFER,Dt.__webglFramebuffer),mt.copy(T.viewport),pt.copy(T.scissor),vt=T.scissorTest,tt.viewport(mt),tt.scissor(pt),tt.setScissorTest(vt),X=-1;return}else if(Dt.__webglFramebuffer===void 0)it.setupRenderTarget(T);else if(Dt.__hasExternalTextures)it.rebindTextures(T,Q.get(T.texture).__webglTexture,Q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Qt=T.depthTexture;if(Dt.__boundDepthTexture!==Qt){if(Qt!==null&&Q.has(Qt)&&(T.width!==Qt.image.width||T.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(T)}}let kt=T.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(Lt=!0);let Yt=Q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[q])?nt=Yt[q][at]:nt=Yt[q],st=!0):T.samples>0&&it.useMultisampledRTT(T)===!1?nt=Q.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?nt=Yt[at]:nt=Yt,mt.copy(T.viewport),pt.copy(T.scissor),vt=T.scissorTest}else mt.copy(Pt).multiplyScalar(gt).round(),pt.copy(zt).multiplyScalar(gt).round(),vt=Zt;if(at!==0&&(nt=P),tt.bindFramebuffer(R.FRAMEBUFFER,nt)&&tt.drawBuffers(T,nt),tt.viewport(mt),tt.scissor(pt),tt.setScissorTest(vt),st){let Dt=Q.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+q,Dt.__webglTexture,at)}else if(Lt){let Dt=q;for(let kt=0;kt<T.textures.length;kt++){let Yt=Q.get(T.textures[kt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+kt,Yt.__webglTexture,at,Dt)}}else if(T!==null&&at!==0){let Dt=Q.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dt.__webglTexture,at)}X=-1};function uu(T){let q=Q.get(T);return(q.__readFormat!==T.format||q.__readType!==T.type)&&(q.__readFormat=T.format,q.__readType=T.type,q.__formatReadable=Z.textureFormatReadable(T.format),q.__typeReadable=Z.textureTypeReadable(T.type)),q}this.readRenderTargetPixels=function(T,q,at,nt,st,Lt,Vt,Dt=0){if(!(T&&T.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(kt=kt[Vt]),Array.isArray(kt)&&(kt=kt[0]),kt){let Yt=tt.getBoundFramebuffer(R.READ_FRAMEBUFFER);tt.bindFramebuffer(R.READ_FRAMEBUFFER,kt);try{let Qt=T.textures[Dt],ce=Qt.format,Xt=Qt.type;T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Dt);let ae=uu(Qt);if(ae.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-nt&&at>=0&&at<=T.height-st&&R.readPixels(q,at,nt,st,Tt.convert(ce),Tt.convert(Xt),Lt)}finally{tt.bindFramebuffer(R.READ_FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(T,q,at,nt,st,Lt,Vt,Dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Vt!==void 0&&(kt=kt[Vt]),Array.isArray(kt)&&(kt=kt[0]),kt)if(q>=0&&q<=T.width-nt&&at>=0&&at<=T.height-st){let Yt=tt.getBoundFramebuffer(R.READ_FRAMEBUFFER);tt.bindFramebuffer(R.READ_FRAMEBUFFER,kt);let Qt=T.textures[Dt],ce=Qt.format,Xt=Qt.type;T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Dt);let ae=uu(Qt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ee),R.bufferData(R.PIXEL_PACK_BUFFER,Lt.byteLength,R.STREAM_READ),R.readPixels(q,at,nt,st,Tt.convert(ce),Tt.convert(Xt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),tt.bindFramebuffer(R.READ_FRAMEBUFFER,Yt);let ye=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Pf(R,ye,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ee),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Lt),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ee),R.deleteSync(ye),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,q=null,at=0){let nt=Math.pow(2,-at),st=Math.floor(T.image.width*nt),Lt=Math.floor(T.image.height*nt),Vt=q!==null?q.x:0,Dt=q!==null?q.y:0;it.setTexture2D(T,0),tt.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,at,0,0,Vt,Dt,st,Lt),tt.unbindTexture()},this.copyTextureToTexture=function(T,q,at=null,nt=null,st=0,Lt=0){let Vt,Dt,kt,Yt,Qt,ce,Xt,ae,Ee,ye=T.isCompressedTexture?T.mipmaps[Lt]:T.image;if(at!==null)Vt=at.max.x-at.min.x,Dt=at.max.y-at.min.y,kt=at.isBox3?at.max.z-at.min.z:1,Yt=at.min.x,Qt=at.min.y,ce=at.isBox3?at.min.z:0;else{let de=Math.pow(2,-st);Vt=Math.floor(T.width*de),Dt=Math.floor(T.height*de),T.isDataArrayTexture?kt=ye.depth:T.isData3DTexture?kt=Math.floor(ye.depth*de):kt=1,Yt=0,Qt=0,ce=0}nt!==null?(Xt=nt.x,ae=nt.y,Ee=nt.z):(Xt=0,ae=0,Ee=0);let _e=Tt.convert(q.format),Ve=Tt.convert(q.type),Ht;q.isData3DTexture?(it.setTexture3D(q,0),Ht=R.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(it.setTexture2DArray(q,0),Ht=R.TEXTURE_2D_ARRAY):(it.setTexture2D(q,0),Ht=R.TEXTURE_2D),tt.activeTexture(R.TEXTURE0),tt.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,q.flipY),tt.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),tt.pixelStorei(R.UNPACK_ALIGNMENT,q.unpackAlignment);let Ze=tt.getParameter(R.UNPACK_ROW_LENGTH),pe=tt.getParameter(R.UNPACK_IMAGE_HEIGHT),Ri=tt.getParameter(R.UNPACK_SKIP_PIXELS),He=tt.getParameter(R.UNPACK_SKIP_ROWS),co=tt.getParameter(R.UNPACK_SKIP_IMAGES);tt.pixelStorei(R.UNPACK_ROW_LENGTH,ye.width),tt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ye.height),tt.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),tt.pixelStorei(R.UNPACK_SKIP_ROWS,Qt),tt.pixelStorei(R.UNPACK_SKIP_IMAGES,ce);let hi=T.isDataArrayTexture||T.isData3DTexture,Ci=q.isDataArrayTexture||q.isData3DTexture;if(T.isDepthTexture){let de=Q.get(T),Fe=Q.get(q),yn=Q.get(de.__renderTarget),ve=Q.get(Fe.__renderTarget);tt.bindFramebuffer(R.READ_FRAMEBUFFER,yn.__webglFramebuffer),tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<kt;Ie++)hi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Q.get(T).__webglTexture,st,ce+Ie),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Q.get(q).__webglTexture,Lt,Ee+Ie)),R.blitFramebuffer(Yt,Qt,Yt+Vt,Qt+Dt,Xt,ae,Xt+Vt,ae+Dt,R.DEPTH_BUFFER_BIT,R.NEAREST);tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||Q.has(T)){let de=Q.get(T),Fe=Q.get(q);tt.bindFramebuffer(R.READ_FRAMEBUFFER,B),tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,C);for(let yn=0;yn<kt;yn++)hi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,de.__webglTexture,st,ce+yn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,de.__webglTexture,st),Ci?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Fe.__webglTexture,Lt,Ee+yn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Fe.__webglTexture,Lt),st!==0?R.blitFramebuffer(Yt,Qt,Yt+Vt,Qt+Dt,Xt,ae,Xt+Vt,ae+Dt,R.COLOR_BUFFER_BIT,R.NEAREST):Ci?R.copyTexSubImage3D(Ht,Lt,Xt,ae,Ee+yn,Yt,Qt,Vt,Dt):R.copyTexSubImage2D(Ht,Lt,Xt,ae,Yt,Qt,Vt,Dt);tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Ci?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ht,Lt,Xt,ae,Ee,Vt,Dt,kt,_e,Ve,ye.data):q.isCompressedArrayTexture?R.compressedTexSubImage3D(Ht,Lt,Xt,ae,Ee,ye.width,ye.height,kt,_e,ye.data):R.texSubImage3D(Ht,Lt,Xt,ae,Ee,Vt,Dt,kt,_e,Ve,ye):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Lt,Xt,ae,Vt,Dt,_e,Ve,ye.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Lt,Xt,ae,ye.width,ye.height,_e,ye.data):R.texSubImage2D(R.TEXTURE_2D,Lt,Xt,ae,Vt,Dt,_e,Ve,ye);tt.pixelStorei(R.UNPACK_ROW_LENGTH,Ze),tt.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe),tt.pixelStorei(R.UNPACK_SKIP_PIXELS,Ri),tt.pixelStorei(R.UNPACK_SKIP_ROWS,He),tt.pixelStorei(R.UNPACK_SKIP_IMAGES,co),Lt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&R.generateMipmap(Ht),tt.unbindTexture()},this.initRenderTarget=function(T){Q.get(T).__webglFramebuffer===void 0&&it.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?it.setTextureCube(T,0):T.isData3DTexture?it.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?it.setTexture2DArray(T,0):it.setTexture2D(T,0),tt.unbindTexture()},this.resetState=function(){N=0,U=0,W=null,tt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var yp={type:"change"},Zh={type:"start"},bp={type:"end"},Bl=new Hi,vp=new cn,Hv=Math.cos(70*Pe.DEG2RAD),Ue=new F,on=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yh=1e-6,zl=class extends qr{constructor(t,e=null){super(t,e),this.state=me.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:bi.ROTATE,MIDDLE:bi.DOLLY,RIGHT:bi.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new ke,this._lastTargetPosition=new F,this._quat=new ke().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hn,this._sphericalDelta=new Hn,this._scale=1,this._panOffset=new F,this._rotateStart=new _t,this._rotateEnd=new _t,this._rotateDelta=new _t,this._panStart=new _t,this._panEnd=new _t,this._panDelta=new _t,this._dollyStart=new _t,this._dollyEnd=new _t,this._dollyDelta=new _t,this._dollyDirection=new F,this._mouse=new _t,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Xv.bind(this),this._onPointerDown=Wv.bind(this),this._onPointerUp=qv.bind(this),this._onContextMenu=Qv.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Jv.bind(this),this._onTouchStart=$v.bind(this),this._onTouchMove=jv.bind(this),this._onMouseDown=Yv.bind(this),this._onMouseMove=Zv.bind(this),this._interceptControlDown=tb.bind(this),this._interceptControlUp=eb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=me.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yp),this.update(),this.state=me.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=on:n>Math.PI&&(n-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ue.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Bl.origin.copy(this.object.position),Bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bl.direction))<Hv?this.object.lookAt(this.target):(vp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bl.intersectPlane(vp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Yh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yh||this._lastTargetPosition.distanceToSquared(this.target)>Yh?(this.dispatchEvent(yp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ue.copy(s).sub(this.target);let r=Ue.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-on*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new _t,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Wv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Xv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function qv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bp),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=me.DOLLY;break;case bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}break;case bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Zh)}function Zv(i){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(i.preventDefault(),this.dispatchEvent(Zh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(bp))}function Jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function $v(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1){this.state=me.NONE;break}this._handleTouchStartRotate(i),this.state=me.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1){this.state=me.NONE;break}this._handleTouchStartPan(i),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=me.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Zh)}function jv(i){switch(this._trackPointer(i),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=me.NONE}}function Qv(i){this.enabled!==!1&&i.preventDefault()}function tb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function eb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Sp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let p=i[h],d=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in p.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(p.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in p.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(p.morphAttributes[u]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=p.index.count;else if(p.attributes.position!==void 0)u=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,p=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let u=0;u<f.count;++u)p.push(f.getX(u)+h);h+=i[d].attributes.position.count}l.setIndex(p)}for(let h in r){let p=Mp(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in o){let p=o[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<p;++d){let f=[];for(let y=0;y<o[h].length;++y)f.push(o[h][y][d]);let u=Mp(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Mp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?rn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Je(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let p=l/e;for(let d=0,f=h.count;d<f;d++)for(let u=0;u<e;u++){let y=h.getComponent(d,u);a.setComponent(d+p,u,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var nb=new Float64Array(1),H1=new Int32Array(nb.buffer);function wp(i,t,e){let n=1+Math.abs(Math.round(i))%99991,s=()=>(n=n*16807%2147483647)/2147483647;s();let r=[],o=[],a=(p,d,f,u,y)=>{let m=p.clone().addScaledVector(d,f);if(r.push({from:p,to:m,thick:[u,u*.62]}),y<3&&o.push(m),!y)return;let g=y>3?4:3,b=s()*6.28;for(let A=0;A<g;A++){let M=b+A/g*6.28+s()*.6,E=A||y<4?.45+s()*.5:.1,S=d.clone().add(new F(Math.cos(M)*E,.1,Math.sin(M)*E));a(m,S.normalize(),f*(.66+s()*.16),u*.58,y-1)}};a(new F,new F(0,1,0),.62,.022*t,4);let l=e/Math.max(...o.map(p=>Math.hypot(p.x,p.z))),c=t/Math.max(...o.map(p=>p.y)),h=new Set(r.flatMap(p=>[p.from,p.to]));for(let p of h)p.set(p.x*l,p.y*c,p.z*l);return{limbs:r,twigs:o,rnd:s}}var Tp=i=>new kr({color:"#5d7f95",emissive:"#33566b",transparent:!0,opacity:i,depthWrite:!1,side:qe}),kl=class{constructor(t){this.house=t}house;markers=new Ce;tags=[];before=new Map;made=[];clear(){for(let[t,{material:e,visible:n}]of this.before)t.material=e,t.visible=n;this.before.clear();for(let t of this.markers.children)t.geometry.dispose();this.markers.clear(),this.made.forEach(t=>t.dispose()),this.made=[],this.tags=[]}show(t,e,n){if(this.clear(),!e.length)return;let s=e.filter(({item:h})=>!n||h.floor===n.id),r=new Map;for(let{item:h,color:p}of s)r.set(h.id,this.make(new _n({color:p,emissive:p,emissiveIntensity:.55})));let[o,a]=[this.make(Tp(n?.24:.15)),this.make(Tp(.22))],l=new Map,c=(h,p,d)=>{let{item:f}=h.userData;f!==void 0&&(p=r.get(f)??p,d=r.has(f),d&&l.set(f,h)),h.name===Kh&&(p=a),(h instanceof Me||h instanceof Vn)&&(this.before.set(h,{material:h.material,visible:h.visible}),h instanceof Vn?h.visible=!1:h.material=p);for(let u of h.children)c(u,p,d)};for(let h of t)c(h,o,!1);for(let{item:h,color:p}of s){let d=l.get(h.id),f=d?this.anchor(d,h.type==="overhead_line"?h:void 0):this.mark(h,r.get(h.id));this.tags.push({id:h.id,name:h.name,color:p,at:f})}}make(t){return this.made.push(t),t}anchor(t,e){return e?new F(e.spots[0][0],e.size?.house_z??0,-e.spots[0][1]):new gn().setFromObject(t).getCenter(new F)}mark(t,e){let n=this.house.structure.floors.find(f=>f.id===t.floor),{z:s,ceiling:r}=$n(n,this.house.structure),{width:o,depth:a,height:l,bottom:c=0}=t.size??{},h=!t.outdoor&&o&&a&&l,p=h?s+c+l/2:s+(t.type.startsWith("ceiling_")?r-1:r/2),d=es(t).map(([f,u])=>new F(f,p,-u));for(let f of d){let u=new Me(h?new un(o,l,a):new An(.45,20,14),e);u.position.copy(f),this.markers.add(u)}return d[0]}},Kh="Ground and walks";var ib=new Set(["downspout","overhead_line","ceiling_light","string_lights"]),Ep=({storey:i,stays:t},e)=>e!==void 0&&i!==void 0&&(t?i>e:i>=e);function Ap(i,t,e){let n=new Map,s=new Map,r=D=>t.filter(O=>O.type===D);function o(D,O,z){let H=document.createElement("canvas");H.width=D[0],H.height=D[1],O(H.getContext("2d"),...D);let Y=new si(H);return Y.wrapS=Y.wrapT=gi,Y.repeat.set(1/z[0],1/z[1]),Y.colorSpace=Le,Y.anisotropy=8,Y}let a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=o([512,512],(D,O,z)=>{D.fillStyle="#c3b19f",D.fillRect(0,0,O,z);let H=16,Y=8,R=O/Y,ot=z/H;for(let K=0;K<H;K++){let Z=Array.from({length:Y},l);for(let tt=-1;tt<Y;tt++){let dt=Z[(tt+Y)%Y];D.fillStyle=`hsl(${9+dt*7} ${46+dt*10}% ${33+dt*10}%)`,D.fillRect(tt*R+K%2*R/2+2,K*ot+2,R-4,ot-4)}}},[5.4,3.6]),h=o([256,256],(D,O,z)=>{D.fillStyle="#34353a",D.fillRect(0,0,O,z);for(let H=0;H<8;H++)for(let Y=-1;Y<8;Y++){let R=25+l()*9;D.fillStyle=`hsl(225 5% ${R}%)`,D.fillRect((Y+H%2/2)*32,H*32+3,31,29)}},[6,4]),p=o([128,128],(D,O,z)=>{D.fillStyle="#a2988a",D.fillRect(0,0,O,z),D.fillStyle="#7d7468";for(let H=0;H<4;H++)D.fillRect(H*32,0,2,z)},[1.6,1.6]),d=o([256,256],(D,O,z)=>{D.fillStyle="#3b3d40",D.fillRect(0,0,O,z),D.fillStyle="#2f3134",D.fillRect(0,0,O,3),D.fillStyle="#4a4c50",D.fillRect(0,3,O,2)},[10,10]),f=(D,O={})=>new _n({color:D,roughness:.9,side:qe,...O}),u={brick:f("#fff",{map:c}),shingle:f("#fff",{map:h}),rubber:f("#fff",{map:d,roughness:.75}),boards:f("#fff",{map:p}),white:f("#f3f1ea"),cream:f("#ece4cb"),storm:f("#25292b",{roughness:.5}),block:f("#c9d3d2",{roughness:.25}),infill:f("#f0d3bd",{map:c}),shrub:e.shrubs.colors.map(D=>f(D)),tree:e.trees.colors.map(D=>f(D)),blooms:e.blooms?.map(D=>f(D)),bark:f("#6d5f52"),tap:f("#cf7488"),fern:f("#55903a"),fernLight:f("#7db34e"),mulch:f("#4a372c"),awning:f("#4b433e",{roughness:.6}),pipe:f("#6b4334"),street:f("#6c6d6f"),pale:f("#d8d4c6"),found:f("#d9d8cc"),stone:f("#d3c7ab"),concrete:f("#a9aaa6"),iron:f("#17181a",{roughness:.5}),glass:f("#4a5f6e",{roughness:.12,metalness:.55}),black:f("#1d1e21",{roughness:.5}),door:f("#3c2a22",{roughness:.6}),grass:f(e.grass)},y=new Ce,m,g=(D,O,z)=>{m={group:new Ce,geos:new Map},m.group.name=O,m.group.userData=D,y.add(m.group),z();for(let[H,Y]of m.geos){let R=new Me(Sp(Y),H);R.castShadow=R.receiveShadow=!0,m.group.add(R),Y.forEach(ot=>ot.dispose())}},b=(D,O)=>g({},D,O);function A(D,O,z){let H=D.index?D.toNonIndexed():D;z&&H.applyMatrix4(z),H.computeVertexNormals();let Y=H.attributes.position,R=H.attributes.normal,ot=new Float32Array(Y.count*2);for(let K=0;K<Y.count;K++){let Z=new F().fromBufferAttribute(R,K),tt=new F().fromBufferAttribute(Y,K),dt=Math.abs(Z.y)>.99?new F(1,0,0):new F(Z.z,0,-Z.x).normalize(),Q=new F().crossVectors(Z,dt);ot[K*2]=tt.dot(dt),ot[K*2+1]=tt.dot(Q)}H.setAttribute("uv",new Je(ot,2)),m.geos.has(O)||m.geos.set(O,[]),m.geos.get(O).push(H)}let M=D=>{let O=i.ground;for(let z=1;z<O.length;z++)if(D<=O[z][0]){let[H,Y]=O[z-1],[R,ot]=O[z];return Y+(ot-Y)*(Math.max(D,H)-H)/(R-H)}return O[O.length-1][1]},E=(D,O,z,H,Y,R,ot,K)=>{let Z=new un(O-D,R-Y,H-z);Z.translate((D+O)/2,(Y+R)/2,-(z+H)/2),A(Z,ot,K)},S=(D,...O)=>{let z=[];for(let Y of O)for(let R=1;R<Y.length-1;R++)for(let[ot,K,Z]of[Y[0],Y[R],Y[R+1]])z.push(ot,Z,-K);let H=new Te;H.setAttribute("position",new le(z,3)),A(H,D)},_=(D,O,z,H)=>{let Y=new F(D[0],D[2],-D[1]),R=new F(O[0],O[2],-O[1]),ot=R.clone().sub(Y),K=new un(z,ot.length(),z);A(K,H,new fe().compose(Y.add(R).multiplyScalar(.5),new ke().setFromUnitVectors(new F(0,1,0),ot.normalize()),new F(1,1,1)))},{W:v,T:I,recessX:L,hallY:V,back1:J,back2:P,top:B}=i,C=i.ground[i.ground.length-1][1],N=-7,U=i.z2,W=-.5;function X(D,O,z,H,Y,R,ot,K){let Z=Math.max(R,...K.map(dt=>dt.z1));K.length&&ot>Z&&(D==="x"?E(O,z,H,Y,Z,ot,u.brick):E(H,Y,O,z,Z,ot,u.brick),ot=Z);let tt=[...new Set([O,z,...K.flatMap(dt=>[dt.a,dt.b])])].sort((dt,Q)=>dt-Q);for(let dt=0;dt<tt.length-1;dt++){let Q=tt[dt],it=tt[dt+1],w=(Q+it)/2,x=R,G=(rt,et)=>et-rt>.001&&(D==="x"?E(Q,it,H,Y,rt,et,u.brick):E(H,Y,Q,it,rt,et,u.brick));for(let rt of K.filter(et=>et.a<w&&et.b>w).sort((et,yt)=>et.z0-yt.z0))G(x,rt.z0),x=rt.z1;G(x,ot)}}let $=(D,O)=>i.openings.filter(z=>z.wall===D&&z.level===O);for(let[D,O,z,H]of[["first",W,U,J],["second",U,B,P]])g({storey:ir.indexOf(D)},"Brick walls",()=>{X("x",L-I,v+I,-I,0,O,z,$("front",D)),X("y",0,V,L-I,L,O,z,$("recess_side",D)),X("x",-I,L,V-I,V,O,z,$("recess",D)),X("y",V,H,-I,0,O,z,$("left",D)),X("y",0,H,v,v+I,O,z,$("right",D)),X("x",-I,v+I,H,H+I,O,z,$("back",D))});b("Foundation",()=>{E(L-I-.08,v+I+.08,-I-.08,V,N,W,u.found),E(-I-.08,v+I+.08,V-I-.08,J+I+.08,N,W,u.found)});let mt={front:0,recess:0,recess_side:-Math.PI/2,left:-Math.PI/2,right:Math.PI/2,back:Math.PI};for(let D of i.openings.filter(O=>O.wall in mt))g({storey:ir.indexOf(D.level),stays:!0},D.name,()=>{let O=D.b-D.a,z=D.z1-D.z0,H=(D.a+D.b)/2,Y=mt[D.wall],R={front:[H,-I],recess:[H,V-I],recess_side:[L-I,H],left:[-I,H],right:[v+I,H],back:[H,(D.level==="second"?P:J)+I]}[D.wall],ot=new fe().makeRotationY(Y).setPosition(R[0],D.z0,-R[1]),K=(Q,it,w,x,G,rt,et)=>E(Q,it,w,x,G,rt,et,ot),Z=O/2,tt=u.glass.clone(),dt=u.block.clone();if(s.set(D.id,D.style==="glass_block"?dt:tt),D.style==="glass_block"){K(-Z-.1,Z+.1,-.03,.1,-2.1,0,u.infill),K(-Z-.1,Z+.1,-.03,.1,z,z+1,u.infill),K(-Z-.25,Z+.25,-.1,.3,-2.4,-2.1,u.white),K(-Z-.3,Z+.3,-.05,.3,z+1,z+1.6,u.white),K(-Z,Z,.15,.4,0,z,u.white);for(let Q=0;Q<5;Q++)for(let it=0;it<5;it++)K(-Z+(Q+.06)*O/5,-Z+(Q+.94)*O/5,.1,.2,(it+.06)*z/5,(it+.94)*z/5,dt)}else if(D.transom&&D.kind==="window"){let Q=D.transom-D.z0,it=.28;K(-Z-.15,Z+.15,-.18,.3,-.3,0,u.white),K(-Z-.25,Z+.25,-.04,.3,z,z+.6,u.cream),K(-Z,-Z+it,.1,.5,0,z,u.cream),K(Z-it,Z,.1,.5,0,z,u.cream);for(let w of[0,Q-it/2,z-it])K(-Z,Z,.1,.5,w,w+it,u.cream);K(-Z,Z,.3,.4,0,z,tt)}else if(D.transom){let Q=D.transom,it=.25,w=D.wall==="recess",x=Q*(w?.52:.22);K(-Z-.25,Z+.25,-.04,.3,z,z+.6,w?u.white:u.cream),K(-Z,-Z+it,.05,.5,0,z,u.cream),K(Z-it,Z,.05,.5,0,z,u.cream);for(let G of[Q,z-it])K(-Z,Z,.05,.5,G,G+it,u.cream);if(K(-Z,Z,.3,.4,Q,z,tt),K(-Z+it,Z-it,.2,.4,0,Q,u.storm),K(-Z+it+.3,Z-it-.3,.16,.22,x,Q-.35,tt),w)for(let G=0;G<4;G++)K(-Z+it+.3,Z-it-.3,.16,.22,.35+G*.8,.95+G*.8,u.black);K(-Z-.15,Z+.15,-.35,.5,w?-.7:i.frontPorch.floor_z,0,u.white),K(Z-it-.3,Z-it-.18,.05,.3,3,3.5,u.stone)}else if(D.kind==="window"){K(-Z-.15,Z+.15,-.18,.3,-.3,0,u.stone),K(-Z-.25,Z+.25,-.04,.3,z,z+.55,u.white),D.panes&&K(-.35,.35,.12,.5,0,z,u.white);let Q=D.panes||Math.max(1,Math.round(O/3)),it=O/Q;for(let w=0;w<Q;w++){let x=-Z+w*it,G=x+it,rt=.2;K(x,x+rt,.2,.5,0,z,u.white),K(G-rt,G,.2,.5,0,z,u.white),K(x,G,.2,.5,0,rt,u.white),K(x,G,.2,.5,z-rt,z,u.white),K(x,G,.22,.45,z/2-.08,z/2+.08,u.white),K(x,G,.36,.42,0,z,tt)}}else{let Q=D.style==="nine_pane",it=Q?u.black:u.door,w=Q?u.black:u.white,x=z-.2,G=Q?x*.42:x*.55;K(-Z,-Z+.2,.1,.5,0,z,w),K(Z-.2,Z,.1,.5,0,z,w),K(-Z,Z,.1,.5,z-.2,z,w),K(-Z+.2,Z-.2,.35,.5,0,x,it),K(-Z,Z,0,.5,-.12,0,u.stone);let rt=-Z+.55,et=Z-.55;if(K(rt,et,.32,.36,G,x-.4,tt),Q)for(let yt=1;yt<3;yt++){let Mt=rt+(et-rt)*yt/3,lt=G+(x-.4-G)*yt/3;K(Mt-.04,Mt+.04,.28,.36,G,x-.4,it),K(rt,et,.28,.36,lt-.04,lt+.04,it)}K(Z-.5,Z-.38,.2,.35,x*.42,x*.42+.12,u.stone)}});function pt(D,O,z=2.8){let H=Math.max(1,Math.round(Math.hypot(O[0]-D[0],O[1]-D[1])/.5)),Y=(R,ot)=>[R[0],R[1],R[2]+ot];_(Y(D,z),Y(O,z),.1,u.iron),_(Y(D,.35),Y(O,.35),.07,u.iron);for(let R=0;R<=H;R++){let ot=D.map((Z,tt)=>Z+(O[tt]-Z)*R/H),K=R%H===0;_(Y(ot,K?0:.35),Y(ot,z),K?.13:.055,u.iron)}}function vt(D,O,z,H,Y,R){for(let[ot,K]of[[Y,0],[0,R]]){let tt=new fe().makeBasis(new F(ot,0,-K),new F(0,1,0),new F(-K,0,-ot)).setPosition(D,0,-O);for(let it of[0,.75])_([D+ot*it,O+K*it,z],[D+ot*it,O+K*it,H],.09,u.iron);let dt=Math.round((H-z)/.55),Q=(H-z)/dt;for(let it=0;it<dt;it++){let w=new oi(.2,.03,4,14,Math.PI*1.6);w.rotateZ(it%2?Math.PI:0),w.translate(.75/2+(it%2?.12:-.12),z+(it+.5)*Q,0),A(w,u.iron,tt)}}}function j(D,O,z,H,Y,R,ot,K,Z=C){let tt=(Y-Z)/(ot+1),dt=R/ot;for(let Q=0;Q<ot;Q++){let it=z+H*Q*dt,w=z+H*(Q+1)*dt;E(D,O,Math.min(it,w),Math.max(it,w),Z-.6,Y-tt*(Q+1),K)}}function ut(D,O,z,H,Y,R,ot,K,Z=0){let tt=[D,z,Y],dt=[O,z,Y],Q=[O-ot,H,R],it=[D+ot,H,R];if(Z){let w=G=>[G[0],G[1],G[2]-Z],x=[tt,dt,Q,it];S(K,x,x.map(w),...x.map((G,rt)=>[G,x[(rt+1)%4],w(x[(rt+1)%4]),w(G)]))}else S(K,[tt,dt,Q,it],[tt,it,[D,H,Y]],[dt,Q,[O,H,Y]],[tt,dt,[O,H,Y],[D,H,Y]])}{let D=i.frontPorch,[O,z,H,Y]=D.rect,R=D.floor_z,ot=D.pier,[K,Z]=D.beam_z,tt=D.pier_top_z+.3,[dt,Q,it]=i.porchSteps,w=M(it);b("Front porch",()=>{E(O+.1,z-.1,H+.2,Y-.1,N,R-.35,u.pale),E(O+.05,z-.05,H+.05,Y-.1,R-.35,R,u.pale),E(O,z,Y-.1,Y,R-.1,W,u.brick);for(let x of[O,z-ot])E(x,x+ot,H-.02,H+ot,N,D.pier_top_z,u.brick),E(x-.1,x+ot+.1,H-.12,H+ot+.1,D.pier_top_z,tt,u.white);vt(O+.4,H+.4,tt,K,1,1),vt(z-.4,H+.4,tt,K,-1,1),pt([Q,H+.5,R],[z-ot,H+.5,R]),pt([z-.4,H+ot,R],[z-.4,Y-.2,R]),pt([O+.4,H+ot,R],[O+.4,Y-.2,R])}),b("Front porch steps",()=>{j(dt,Q,H+.05,-1,R,H-it,D.steps_risers-1,u.pale,w);for(let x of[dt+.08,Q-.08])pt([x,H,R],[x,it+.4,w+.4])}),g({storey:0},"Front porch roof",()=>{let G=D.roof_top_z;E(O+.1,z-.1,H+.1,H+1,K,Z,u.cream);for(let rt of[O+.1,z-1])E(rt,rt+.9,H+1,Y,K,Z,u.cream);E(O,z,H,Y,K+.25,K+.4,u.cream),E(O-.6,z+.6,H-.6,Y,Z-.05,G-.15,u.cream),E(O-.6-.15,z+.6+.15,H-.6-.15,Y,G-.15,G,u.cream),E(O-.6,z+.6,H-.6,Y,G,G+.04,u.rubber)})}{let[D,O,z,H]=i.recessSteps,Y=-.7,R=i.recessRisers-1,ot=1,K=M(z);b("Steps to the left door",()=>{E(D,O,H-ot,H-.01,N,Y,u.concrete),j(D,O,H-ot,-1,Y,H-ot-z,R,u.concrete,K),E(-I,L-I-.1,H-.1,H,N,W,u.brick);for(let Z of[D-.15,O+.15-.25])pt([Z,H-ot,Y],[Z,z,K+.5])})}{let[D,O,z,H]=i.lawnSteps.rect,Y=M(H),R=M(z);b("Steps up from the sidewalk",()=>{let ot=i.lawnSteps.risers-1;j(D,O,H,-1,Y+.08+(Y-R)/ot,H-z,ot,u.concrete,R);let K=D-.35;for(let[Z,tt]of[[H+.4,Y],[(z+H)/2,(Y+R)/2],[z,R]])_([K,Z,tt-.3],[K,Z,tt+3],.14,u.pipe);_([K,H+.4,Y+3],[K,z,R+3],.14,u.pipe)})}{let[D,O,z,H]=i.sidePorch.rect,Y=-.35,R=i.sideStepsStreet,ot=i.sideStepsYard,K=O-.09;b("Side porch",()=>{E(D,K,z,H,C,Y,u.concrete),j(D,K,z,-1,Y,R[3]-R[2],3,u.concrete),j(D,K,H,1,Y,ot[3]-ot[2],3,u.concrete),pt([D+.2,z+.2,Y],[D+.2,H-.2,Y]),pt([D+.2,z,Y],[D+.2,R[2],C+.3]),pt([D+.2,H,Y],[D+.2,ot[3],C+.3]),vt(D+.2,z+.2,Y,i.sidePorch.roof_z,1,1),vt(D+.2,H-.2,Y,i.sidePorch.roof_z,1,-1)}),g({storey:0},"Side porch awning",()=>{let Z=i.sidePorch.roof_z;E(D-.3,K,z-.4,H+.4,Z,Z+.4,u.awning),S(u.awning,[[D-.4,z-.5,Z+.4],[D-.4,H+.5,Z+.4],[O,H+.5,Z+1.3],[O,z-.5,Z+1.3]],[[D-.4,z-.5,Z+.4],[O,z-.5,Z+1.3],[O,z-.5,Z+.4]],[[D-.4,H+.5,Z+.4],[O,H+.5,Z+1.3],[O,H+.5,Z+.4]])})}{let D=i.backPorch,O=J+I+.1,z=O+D.depth,[H,Y]=D.beam_z,R=-I,ot=v+I;b("Back porch",()=>{E(R,ot,O,z+.4,C,C+.2,u.concrete);for(let K=0;K<D.posts;K++){let Z=R+(ot-R-.4)*K/(D.posts-1);E(Z,Z+.4,z-.45,z-.05,C,H,u.white)}}),g({storey:0},"Back porch roof",()=>{E(R,ot,z-.5,z,H,Y,u.white);let K=1.2,Z=(D.roof_high_z-Y-.5)/D.depth,tt=Y+.5-Z*K;for(let dt=0;dt<=13;dt++){let Q=R+.1+(ot-R-.2)*dt/13;_([Q,O,D.roof_high_z-.4],[Q,z+K,tt-.4],.17,u.white)}ut(R-.3,ot+.3,z+K,O,tt,D.roof_high_z,0,u.shingle,.15)})}g({storey:0},"Kitchen roof",()=>{let D=i.kitchenRoof,O=P+I+.02,z=J+I+.6;ut(-I,v+I,J+I,O,U,D.high_z-.1,0,u.brick),ut(-I-.4,v+I+.4,z,O,D.low_z,D.high_z+.15,0,u.rubber,.2)});let Et=-I,Nt=v+I,gt=L-I,At=-I,Wt=V-I,Pt=P+I,zt=(D,O,z,H,Y)=>{let R=Z=>[[gt-Z,At-Z],[Nt+Z,At-Z],[Nt+Z,Pt+Z],[Et-Z,Pt+Z],[Et-Z,Wt-Z],[gt-Z,Wt-Z]].map(([tt,dt])=>new _t(tt,dt)),ot=new Os(R(O));D!==null&&ot.holes.push(new Xi(R(D)));let K=new Fr(ot,{depth:H-z,bevelEnabled:!1});K.rotateX(-Math.PI/2),K.translate(0,z,0),A(K,Y)};g({storey:1},"Main roof",()=>zt(null,.1,B,B+.12,u.rubber)),g({storey:1},"Box gutters",()=>{let D=i.roof.gutter_out;zt(0,.12,B-1.9,B-.75,u.cream),zt(0,.4,B-.95,B-.75,u.cream),zt(0,D-.15,B-.75,B-.55,u.cream),zt(D-.2,D,B-.75,B+.06,u.cream),zt(D-.1,D+.1,B-.06,B+.06,u.cream),zt(0,D-.2,B-.55,B-.5,u.rubber)}),g({storey:1},"Front cornice",()=>{let{z0:D,out:O,brackets:z}=i.cornice,H=At,Y=B-.7;E(gt-.1,Nt+.1,H-.2,H,D,Y,u.cream),E(gt-.15,Nt+.15,H-.35,H,D,D+.25,u.cream),E(gt-.35,Nt+.35,H-O+.25,H,Y,Y+.3,u.cream),E(gt-.5,Nt+.5,H-O,H,Y+.3,B+.14,u.cream);let R=.5,ot=K=>gt+.15+(Nt-gt-.3-R)*K/(z-1);for(let K=0;K<z;K++)if(E(ot(K),ot(K)+R,H-1,H-.2,Y-.5,Y,u.cream),E(ot(K)+.05,ot(K)+R-.05,H-.6,H-.2,Y-1.1,Y-.5,u.cream),K<z-1){let Z=ot(K)+R+.45,tt=ot(K+1)-.45,dt=D+.5,Q=Y-.3,it=H-.28;E(Z,tt,it,H,dt,dt+.1,u.cream),E(Z,tt,it,H,Q-.1,Q,u.cream),E(Z,Z+.1,it,H,dt,Q,u.cream),E(tt-.1,tt,it,H,dt,Q,u.cream)}});for(let D of i.chimneys)g({storey:1},D.name,()=>{let[O,z,H,Y]=D.rect,R=D.top;E(O,z,H,Y,B,R,u.brick),E(O-.15,z+.15,H-.15,Y+.15,R-.8,R-.4,u.brick),E(O-.2,z+.2,H-.2,Y+.2,R,R+.3,u.stone);let ot=new en(.38,.42,1,16);ot.translate((O+z)/2,R+.8,-(H+Y)/2),A(ot,u.found)});let Zt=(D,O,z,H,Y,R,ot)=>{let K=new zs("#fff",0,R,Pe.degToRad(Y),.7,1);K.position.set(O[0],O[2],-O[1]),K.target.position.set(z[0],z[2],-z[1]),K.castShadow=ot,ot&&(K.shadow.mapSize.set(512,512),K.shadow.camera.near=.3,K.shadow.bias=-.002,K.shadow.normalBias=.05),m.group.add(K,K.target),D.lights.push({light:K,power:H})},ft=(D,[O,z,H],Y)=>{let R=new An(Y,10,8);R.translate(O,H,-z),A(R,D.glass)},wt={downspout:{needs:["width","top"],spots:1,draw:([[D,O]],z)=>{let H=z.width/2,Y=M(O);E(D-H,D+H,O-H,O+H,Y-.4,z.top,u.white);for(let R of[z.top-.8,(z.top+Y)/2,Y+1])E(D-H-.03,D+H+.05,O-H-.03,O+H+.03,R,R+.12,u.white)}},overhead_line:{needs:["width","house_z","street_z","down_to"],spots:2,draw:([[D,O],[z,H]],Y)=>{let ot=D-.15,K=Z=>[ot+(z-ot)*Z,O+(H-O)*Z,Y.house_z+(Y.street_z-Y.house_z)*Z-3.2*Z*(1-Z)];for(let Z=0;Z<16;Z++)_(K(Z/16),K((Z+1)/16),Y.width,u.black);E(D-.2,D,O-.08,O+.08,Y.house_z-.15,Y.house_z+.15,u.stone),E(D-.06-Y.width,D,O-Y.width,O+Y.width,Y.down_to,Y.house_z,u.stone)}},utility_box:{needs:["width","depth","bottom","top"],spots:1,draw:([[D,O]],z)=>{let H=z.width/2,Y=D-z.depth;E(Y,D,O-H,O+H,z.bottom,z.top,u.stone),E(Y-.04,Y,O-H+.08,O+H-.08,z.bottom+.08,z.top-.08,u.pale),E(Y-.1,Y,O-.06,O+.06,z.bottom+.15,z.bottom+.4,u.iron)}},faucet:{needs:["bottom"],spots:1,draw:([[D,O]],z,{style:H})=>{let Y=H==="faces_back",R=(G,rt,et)=>Y?[D+rt,O+G,et]:[D-G,O+rt,et],ot=z.bottom,[K,Z]=R(0,-.16,0),[tt,dt]=R(.05,.16,0);E(Math.min(K,tt),Math.max(K,tt),Math.min(Z,dt),Math.max(Z,dt),ot-.02,ot+.3,u.stone),_(R(0,0,ot+.15),R(.4,0,ot+.15),.1,u.pipe),_(R(.38,0,ot+.18),R(.46,0,ot-.1),.1,u.pipe),_(R(.25,0,ot+.15),R(.25,0,ot+.38),.05,u.pipe);let Q=new oi(.12,.03,6,14),[it,w,x]=R(.25,0,ot+.38);Q.rotateX(Math.PI/2),Q.translate(it,x,-w),A(Q,u.tap)}},spotlight:{needs:[],spots:1,draw:(D,O,{aim:z},H)=>{let Y=Pe.degToRad(z?.turn??0),R=Pe.degToRad(z?.up??50),ot=[Math.sin(Y)*Math.cos(R),Math.cos(Y)*Math.cos(R),Math.sin(R)],K=H();for(let[Z,tt]of D){let dt=M(tt)+.55,Q=it=>[Z+ot[0]*it,tt+ot[1]*it,dt+ot[2]*it];_([Z,tt,dt-.8],[Z,tt,dt],.07,u.iron),_(Q(-.22),Q(.2),.34,u.iron),_(Q(.2),Q(.24),.28,K.glass),Zt(K,Q(.3),Q(10),45,36,40,!0)}}},ceiling_light:{needs:["top"],spots:1,draw:(D,{top:O},{style:z,hang:H=.8},Y)=>{let R=Y();for(let[ot,K]of D){let Z=O-.3;if(z==="schoolhouse"){let dt=O-H;Z=dt-.48;let Q=(it,w,x)=>{let G=new Wi(it.map(([et,yt])=>new _t(et,yt))),rt=new Br(G.getPoints(20),32);rt.translate(ot,w,-K),A(rt,x)};Q([[.02,0],[.24,-.02],[.18,-.1],[0,-.13]],O,u.iron),_([ot,K,dt],[ot,K,O],.05,u.iron),Q([[.02,.18],[.14,.13],[.2,.02],[.2,-.07]],dt,u.iron),Q([[.18,-.02],[.19,-.1],[.37,-.24],[.47,-.46],[.38,-.7],[.18,-.83],[0,-.86]],dt,R.glass)}else E(ot-.3,ot+.3,K-.3,K+.3,O-.1,O,u.iron),ft(R,[ot,K,Z],.28);let tt=new ks("#fff",0,26,1);tt.position.set(ot,Z,-K),tt.castShadow=!0,tt.shadow.mapSize.set(512,512),tt.shadow.camera.near=.62,tt.shadow.bias=-.002,tt.shadow.normalBias=.05,m.group.add(tt),R.lights.push({light:tt,power:9})}}},string_lights:{needs:["top","bottom"],spots:2,draw:(D,{top:O,bottom:z},H,Y)=>{let R=Y(),[ot,K]=[D[0][1],D[D.length-1][1]],Z=([w,x])=>[w,x,K===ot?O:O+(z-O)*(x-ot)/(K-ot)];for(let w=1;w<D.length;w++){let[x,G]=[D[w-1],D[w]],rt=Math.max(1,Math.round(Math.hypot(G[0]-x[0],G[1]-x[1])/2));_(Z(x),Z(G),.04,u.black);for(let et=0;et<rt;et++){let[yt,Mt,lt]=Z([x[0]+(G[0]-x[0])*(et+.5)/rt,x[1]+(G[1]-x[1])*(et+.5)/rt]);ft(R,[yt,Mt,lt-.16],.12)}}let tt=w=>(Math.min(...D.map(x=>x[w]))+Math.max(...D.map(x=>x[w])))/2,[dt,Q,it]=Z([tt(0),tt(1)]);Zt(R,[dt,Q,it-.3],[dt,Q,it-5],14,82,26,!1)}}},St=D=>{let O=wt[D.type];return!!O&&D.spots.length>=O.spots&&O.needs.every(z=>Number.isFinite(D.size?.[z]))};for(let D of t.filter(St))g({item:D.id,...ib.has(D.type)&&{storey:0}},D.name,()=>{let O=()=>{let z={glass:f("#e9e4d6",{roughness:.4}),lights:[]};return n.set(D.id,z),z};wt[D.type].draw(D.spots,D.size??{},D,O)});let Ft=r("overhead_line").find(St);Ft&&g({storey:0},"Cable along the street",()=>{let D=Ft.spots[1][1],O=Ft.size.street_z;_([-70,D,O],[85,D,O],.06,u.black)}),b(Kh,()=>{let D=i.ground.map(dt=>dt[0]),O=(dt,Q,it,w,x,G)=>{let rt=[it,...D.filter(et=>et>it&&et<w),w];for(let et=1;et<rt.length;et++){let yt=rt[et-1],Mt=rt[et],lt=M(yt)+x,ct=M(Mt)+x;S(G,[[dt,yt,lt],[Q,yt,lt],[Q,Mt,ct],[dt,Mt,ct]])}},{street:z,curb:H,walkX:Y,walkY:R}=i.site,[ot,K,Z,tt]=i.lawnSteps.rect;O(-600,600,-900,z[0],0,u.grass),O(-600,600,z[0],z[1],0,u.street),O(-600,600,z[1],900,-.02,u.grass),O(-600,600,H,Z,.03,u.concrete);for(let{spots:dt,size:Q}of r("bed"))for(let[it,w]of dt)O(it,it+(Q?.width??0),w,w+(Q?.depth??0),.05,u.mulch);O(ot,K,tt,R,.04,u.concrete),O(Y,i.porchSteps[1]+.3,R,i.frontPorch.rect[2],.04,u.concrete),O(Y,L-I,i.frontPorch.rect[2],V,.04,u.concrete),O(Y,Et,V,J+10,.04,u.concrete)});let Ct=[[0,0],[.16,.1],[.34,.16],[.26,.34],[.46,.5],[.3,.6],[.34,.84],[.14,.82],[0,1.08],[-.14,.82],[-.34,.84],[-.3,.6],[-.46,.5],[-.26,.34],[-.34,.16],[-.16,.1]];for(let{px:D,py:O,dims:z}of r("hydrangea").flatMap(H=>H.spots.map(([Y,R])=>({px:Y,py:R,dims:H.size}))))b("Hydrangea",()=>{let H=M(O),Y=.92+l()*.16,R=(z?.radius??1.5)*Y,ot=(z?.height??3)*Y,K=[[],[],[]],Z=new F(0,1,0);if(e.shrubs.amount>.7){let dt=new An(1,12,8);dt.scale(R*.74,ot*.4,R*.74),dt.translate(D,H+ot*.47,-O),A(dt,u.shrub[1])}let tt=(dt,Q,it)=>{let w=Math.sqrt(1-dt*dt);return new F(Math.cos(Q)*w*R*it,ot*.5+dt*ot*.46*it,Math.sin(Q)*w*R*it)};for(let dt=0;dt<22;dt++){let Q=tt(.1+.85*(dt+.5)/22,dt*2.39996,.92);_([D+Q.x*.12,O-Q.z*.12,H],[D+Q.x,O-Q.z,H+Q.y],.05,u.bark)}for(let dt=0;dt<150;dt++){let Q=l()<e.shrubs.amount,it=tt(-.85+1.8*(dt+.5)/150,dt*2.39996+l()*.5,.8+l()*.2),w=it.clone().setY((it.y-ot*.5)*.7).normalize(),x=w.clone().addScaledVector(Z,-.35-l()*.4).normalize(),G=new F().crossVectors(x,w).normalize(),rt=.62+l()*.22;G.lengthSq()<.5&&G.set(1,0,0),Q&&K[dt%3].push(Ct.map(([et,yt])=>{let Mt=it.clone().addScaledVector(G,et*rt).addScaledVector(x,(yt-.4)*rt);return[D+Mt.x,O-Mt.z,H+Mt.y]}))}u.shrub.forEach((dt,Q)=>{if(!K[Q].length)return;let it=w=>w.reduce((x,G)=>x.map((rt,et)=>rt+G[et]/w.length),[0,0,0]);S(dt,...K[Q].flatMap(w=>{let x=it(w);return w.map((G,rt)=>[x,G,w[(rt+1)%w.length]])}))});for(let dt=0;u.blooms&&dt<14;dt++){let Q=tt(.12+.86*(dt+.5)/14,dt*2.39996+l()*.4,1),it=Q.clone().setY(0).multiplyScalar(.28).add(Z).normalize(),[w,x]=[[u.blooms[1],u.blooms[0]],[u.blooms[2],u.blooms[1]],[u.blooms[1],u.blooms[1]]][dt%3],G=new fe().compose(new F(D+Q.x,H+Q.y-.1,-O+Q.z),new ke().setFromUnitVectors(Z,it),new F(1,1,1)),rt=new en(.12,.2,.42,8);rt.translate(0,.33,0),A(rt,w,G);let et=new Pr(.12,.36,8);et.translate(0,.72,0),A(et,x,G)}});for(let{spots:D,size:O}of r("tree"))for(let[z,H]of D)b("Tree",()=>{let Y=new F(z,M(H)-.3,-H),R=new F(0,1,0),ot=[[],[],[]],{limbs:K,twigs:Z,rnd:tt}=wp(z*131+H*977,O?.height??40,O?.radius??14);for(let{from:Q,to:it,thick:w}of K){let x=it.clone().sub(Q),G=new en(w[1],w[0],x.length()*1.02,w[0]>.3?9:4,1,!0),rt=new ke().setFromUnitVectors(R,x.normalize());A(G,u.bark,new fe().compose(Q.clone().lerp(it,.5).add(Y),rt,new F(1,1,1)))}let dt=()=>tt()*2-1;for(let Q of Z)for(let it=0;it<30;it++){let w=new F(dt(),dt()*.7,dt()).multiplyScalar(2.6).add(Q).add(Y),x=new F(dt(),dt()*.5,dt()).setLength(.55+tt()*.35),G=new F(dt(),dt()*.5,dt()).cross(x).setLength(.4+tt()*.2),rt=Math.floor(tt()*3);tt()>=e.trees.amount||ot[rt].push([x,G,x.clone().negate(),G.clone().negate()].map(et=>[w.x+et.x,-(w.z+et.z),w.y+et.y]))}ot.forEach((Q,it)=>Q.length&&S(u.tree[it],...Q))});for(let{fx:D,fy:O,hang:z,dims:H}of r("hanging_fern").flatMap(Y=>Y.spots.map(([R,ot])=>({fx:R,fy:ot,hang:Y.hang??2,dims:Y.size}))))g({storey:0},"Hanging fern",()=>{let Y=i.frontPorch.beam_z[0],R=Y-z,ot=H?.radius??1.2,K=[[],[]],Z=R+1.2,tt=Math.round((Y-Z)/.13);for(let Q=0;Q<tt;Q++){let it=new oi(.055,.017,4,8);it.scale(.75,1.5,1),Q%2&&it.rotateY(Math.PI/2),it.translate(D,Y-(Q+.5)*(Y-Z)/tt,-O),A(it,u.iron)}for(let Q=0;Q<3;Q++){let it=Q*2.094;_([D,O,Z],[D+Math.cos(it)*.42,O+Math.sin(it)*.42,R],.025,u.iron)}let dt=new en(.46,.3,.5,14);dt.translate(D,R-.25,-O),A(dt,u.mulch);for(let Q=0;Q<140;Q++){let it=(Q+.5)/140,w=Q*2.39996+l()*.3,x=ot*(.45+.6*Math.sqrt(it))*(.9+l()*.2),G=.75-.5*it+l()*.15,rt=.35+1.15*it+l()*.3,et=Math.cos(w),yt=Math.sin(w),Mt=18,lt=.15+l()*.03,ct=Rt=>[D+et*(.1+x*Math.sin(Rt*1.45)),O+yt*(.1+x*Math.sin(Rt*1.45)),R+G*Math.sin(Math.min(1,Rt*2)*Math.PI/2)-rt*Rt**2.2];for(let Rt=1;Rt<Mt;Rt++){let Gt=Rt/Mt,k=ct(Gt),ht=ct(Gt+.8/Mt),xt=lt*Math.min(1,Gt*5)*Math.sqrt(1.03-Gt),Tt=ct(Gt+.55/Mt);for(let It of[1,-1])K[Q%2].push([k,ht,[Tt[0]-yt*xt*It,Tt[1]+et*xt*It,Tt[2]-.03]])}}S(u.fern,...K[0]),S(u.fernLight,...K[1])});return{root:y,brick:u.brick,panes:s,lamps:n}}function ao(i){i.traverse(t=>{if((t instanceof zs||t instanceof ks)&&t.dispose(),!(t instanceof Me||t instanceof Vn))return;t instanceof Me&&t.geometry.dispose();let e=t.material;e.map?.dispose(),e.dispose()})}var Jh={columns:({half:i,box:t,high:e,slab:n})=>{let s=(r,[o,a],l,c)=>{n(r,[o,a],l,c),n(r,[-a,-o],l,c)};s("wood",[t,i],[0,.12],[0,4.1]),n("wood",[-t,t],[0,.12],[e,4.1]),n("wood",[-t-.5,t+.5],[.12,.2],[e+.02,e+.2]),s("wood",[t,t+.1],[.12,.17],[0,e]),s("wood",[i-.38,i],[.12,.4],[0,.42]),s("wood",[i-.34,i-.04],[.12,.27],[.42,2.6]),s("wood",[i-.34,i-.04],[.12,.36],[2.6,3.4]),s("wood",[i-.34,i-.04],[.12,.48],[3.4,4.1]),n("wood",[-t-.1,t+.1],[.12,.17],[3.1,3.8]),n("wood",[-t,t],[.17,.2],[3.18,3.72]),n("wood",[-i-.08,i+.08],[0,.72],[4.1,4.38]),n("iron",[-i,i],[0,1.4],[0,.03])},tile:({half:i,box:t,high:e,slab:n})=>{let s=i-.5;for(let[r,o]of[[t,s],[-s,-t]])n("tile",[r,o],[0,.06],[0,3.4]);n("tile",[-t,t],[0,.06],[e,3.4]);for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n("wood",o(s,i),[0,.28],[0,3.4]),n("wood",o(s-.03,i),[.28,.34],[0,.5]),n("iron",o(t-.16,t),[0,.1],[0,e])}n("iron",[-t,t],[0,.1],[e-.22,e]),n("wood",[-i,i],[0,.28],[3.4,3.9]),n("wood",[-i,i],[0,.4],[3.9,4.05]),n("wood",[-i,i],[0,.6],[4.05,4.2]),n("iron",[-i,i],[0,1.4],[0,.03])}};function Rp(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#cfccc4",t.fillRect(0,0,128,128),t.fillStyle="#f7f6f2",t.fillRect(2,2,124,60),t.fillRect(-62,66,124,60),t.fillRect(66,66,124,60);let e=new si(i);return e.wrapS=e.wrapT=gi,e.repeat.set(2,2),e.colorSpace=Le,e.anisotropy=8,e}var Oe=(i,t,e)=>new un(i,t,e),sb=(i,t)=>new en(i,i,t,28).rotateX(Math.PI/2),Cp={radio:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#8a4f2c",{roughness:.45}),a=s("#96592f",{roughness:.4}),l=t/2;n(Oe(i,e*.07,t),o,0,e*.035,0);let c=i*.14;n(Oe(i*.94,e*.93,t-c-.04),o,0,e*.535,-(c+.04)/2),n(Oe(i*.94-2*c,e*.93,c),o,0,e*.535,l-c/2-.04);for(let d of[-1,1])n(new en(c,c,e*.93,20),o,d*(i*.47-c),e*.535,l-c-.04);n(Oe(i*.6,e*.32,.04),a,0,e*.8,l-.03);let h=e*.82,p=i*.36;n(Oe(p,p,.03),r(0,h,l+.12,i*1.1),0,h,l),n(Oe(p*.86,p*.74,.03),s("#15161a",{roughness:.3}),0,h-p*.06,l+.015),n(new oi(p*.3,p*.015,6,28),s("#d8c9a0"),0,h-p*.06,l+.032);for(let d of[-.12,-.04,.04,.12])n(sb(i*.025,.08),s("#2c1a10"),d*i,e*.67,l);for(let d of[-1,1])n(Oe(i*.22,e*.46,.03),s("#8a7440"),d*i*.17,e*.36,l-.03);for(let d of[-.04,.04])n(Oe(i*.05,e*.5,.06),o,d*i,e*.36,l-.02)},scale:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#eeece6",{roughness:.3}),a=new en(i*.6,i*.68,e*.26,4).rotateY(Math.PI/4).scale(1,1,t/i);n(a,o,0,e*.13,0),n(Oe(i*.2,e*.07,.03),s("#8f9192",{metalness:.5}),0,e*.15,t*.46),n(Oe(i*.3,e*.1,t*.5),s("#3a3a3c"),0,e*.3,0),n(Oe(i*.92,e*.04,t),o,0,e*.35,0),n(Oe(i*.92,e*.28,t*.2),o,0,e*.5,-t*.32);let l=e*.2;n(new en(l,l,i,28).rotateZ(Math.PI/2),o,0,e-l,-t/2+l);let c=-t/2+2*l;n(Oe(i*.88,l*.62,.06),s("#a9a59b",{metalness:.4}),0,e-l*.85,c-.05),n(Oe(i*.82,l*.46,.06),r(0,e-l,c+.12,i*1.25),0,e-l*.85,c-.03),n(Oe(i*.13,l*.5,.05),s("#17171a"),0,e-l*.85,c-.01)},bookcase:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f4f2ee"),o=.08,a=Math.max(1,Math.round(i/1.9)),l=3;n(Oe(i,e,.04),r,0,e/2,-t/2+.16);for(let c=0;c<=a;c++)n(Oe(o,e,t-.1),r,(i-o)*(c/a-.5),e/2,-.05);for(let c=0;c<l;c++)n(Oe(i,c?o:.3,t-.12),r,0,c?.3+(e-.45)*c/l:.15,-.06);n(Oe(i,.15,t),r,0,e-.075,0)}};function rb(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new si(i)}function Pp(i){let{type:t,name:e,spots:n,size:s,aim:r}=i,{width:o,depth:a,height:l,bottom:c=0}=s??{},h=Object.hasOwn(Cp,t)?Cp[t]:void 0;if(!h||!o||!a||!l)return;let p=new Ce;p.name=e;let d=[],f=(A,M)=>{let E=new _n({color:A,roughness:.85,...M});return d.push(E),E},u,y=r?.turn??180,m=Math.abs(Math.sin(Pe.degToRad(y)))>.7,[g,b]=m?[a,o]:[o,a];for(let[A,M]of n){let E=new Ce;E.position.set(A+o/2,c,-(M+a/2)),E.rotation.y=Pe.degToRad(180-y),h({w:g,d:b,h:l,paint:f,add:(S,_,v,I,L)=>{let V=new Me(S,_);V.position.set(v,I,L),V.castShadow=V.receiveShadow=!0,E.add(V)},glass:(S,_,v,I)=>{u??={glass:f("#e9dcc0",{roughness:.4}),lights:[],halo:new Ns({map:rb(),transparent:!0,opacity:0,depthWrite:!1,blending:Ji})};let L=new Vn(u.halo);return L.position.set(S,_,v),L.scale.setScalar(I),E.add(L),u.glass}}),p.add(E)}return{root:p,materials:d,lamp:u}}var ob=[[.27,0,.55],[.22,.55,2.55],[.27,2.55,2.64],[.23,2.64,3.3],[.29,3.3,3.38],[.33,3.38,3.48],[.25,3.48,3.55]],Ip=[[.065,0],[.045,.24],[.06,.3],[.04,.36],[.055,.72],[.035,.76]],ab=[.3,.07],Lp=6;function Dp({rect:i,toward:t,open:e},n,s,r,o=[]){let a=t[1]==="x"?0:1,l=1-a,c=t[0]==="+"?1:-1,h=e[0]==="+"?1:-1,p=n[0].rect[a+2],d=n[0].top,f=c>0?i[a]:i[a]+i[a+2],u=h>0?i[l]+i[l+2]:i[l],y=h>0?i[l]:i[l]+i[l+2],m=(v,I)=>a?[I,v]:[v,I],g=(v,I,L)=>{let[V,J]=m(v,I);return[V-L,J-L,2*L,2*L]},b=v=>d+v*d/p,A=v=>Math.min(n.length*p,(r-v-d)*p/d),M={slopes:[],boxes:[],panels:[],normal:a?[h,0]:[0,h]},E=u-h*.12,S=(v,I,L,V)=>{let J=A(I+V);M.slopes.push({a:[...m(f,v),b(0)+I],b:[...m(f+c*J,v),b(J)+I],wide:L,high:V})};S(E,2.35,.2,.22),S(E,2.35+.22,.27,.06),S(y+h*.04,-.45,.08,1.05);for(let[v,I,L]of ob)M.boxes.push({rect:g(f-c*.2,E,v),z0:I,z1:L});let _=A(2.35+.28);n.forEach(({rect:v,top:I},L)=>{let[V,J]=[v[a],v[a]+v[a+2]],P=[V,J,...o.flatMap(({rect:B})=>[B[a],B[a]+B[a+2]])].filter(B=>B>=V&&B<=J).sort((B,C)=>B-C);for(let B=1;B<P.length;B++){let[C,N]=[P[B-1],P[B]],U=o.find(({rect:X})=>(C+N)/2>X[a]&&(C+N)/2<X[a]+X[a+2]),W=U?U.top??Lp:0;N>C&&I-s>W&&M.panels.push({a:m(C-.005,u+h*.01),b:m(N+.005,u+h*.01),z0:W,z1:I-s})}for(let B of[.22,.72]){let C=(L+B)*p;if(C>_)continue;let N=b(C)+2.35-I;Ip.forEach(([U,W],X)=>M.boxes.push({rect:g(f+c*C,E,U),z0:I+W*N,z1:I+(Ip[X+1]?.[1]??1)*N}))}});for(let{rect:v,top:I=Lp}of o){let[L,V]=ab,[J,P]=[v[a],v[a]+v[a+2]],B=Math.min(u,u+h*V),C=(N,U,W,X)=>M.boxes.push({rect:a?[B,N,V,U-N]:[N,B,U-N,V],z0:W,z1:X});C(J-L,J,0,I),C(P,P+L,0,I),C(J-L,P+L,I,I+L)}return M}var lb=.5,Np=.12,Qe={floor:"#c8ad86",walls:"#ece7dc",trim:"#f6f3ec",cut:"#4b4a4c",steps:"#b08d62",unknown:"#8d8578",hearth:"#2a2524"},$h=class{at=[];normal=[];uv=[];quad(t,e){for(let n of[0,1,2,0,2,3]){let[s,r,o]=t[n];this.at.push(s,o,-r),this.normal.push(e[0],e[2],-e[1]),this.uv.push(...e[2]?[s,r]:[s*e[1]-r*e[0],o])}}flat({rect:[t,e,n,s],z:r}){let o=(a,l)=>[a,l,r];this.quad([o(t,e),o(t+n,e),o(t+n,e+s),o(t,e+s)],[0,0,1])}side({a:t,b:e,nx:n,ny:s,z0:r,z1:o}){this.quad([[...t,r],[...e,r],[...e,o],[...t,o]],[n,s,0])}box([t,e,n,s],r,o){this.flat({rect:[t,e,n,s],z:o}),this.side({a:[t,e],b:[t+n,e],nx:0,ny:-1,z0:r,z1:o}),this.side({a:[t+n,e],b:[t+n,e+s],nx:1,ny:0,z0:r,z1:o}),this.side({a:[t+n,e+s],b:[t,e+s],nx:0,ny:1,z0:r,z1:o}),this.side({a:[t,e+s],b:[t,e],nx:-1,ny:0,z0:r,z1:o})}slope(t,e,n,s){let[r,o]=t[0]===e[0]?[n/2,0]:[0,n/2],a=(h,p,d)=>[h[0]+p*r,h[1]+p*o,h[2]+d],[l,c]=[Math.sign(r),Math.sign(o)];this.quad([a(t,-1,s),a(t,1,s),a(e,1,s),a(e,-1,s)],[0,0,1]),this.quad([a(t,-1,0),a(t,1,0),a(e,1,0),a(e,-1,0)],[0,0,-1]);for(let h of[-1,1])this.quad([a(t,h,0),a(e,h,0),a(e,h,s),a(t,h,s)],[h*l,h*c,0])}mesh(t){if(!this.at.length)return;let e=new Te;e.setAttribute("position",new le(this.at,3)),e.setAttribute("normal",new le(this.normal,3)),e.setAttribute("uv",new le(this.uv,2));let n=new Me(e,t);return n.castShadow=n.receiveShadow=!0,n}};function cb({rect:[i,t,e,n],toward:s,steps:r},o){let a=r-1;return Array.from({length:a},(l,c)=>{let h=s[0]==="+"?c:a-1-c;return{rect:s[1]==="x"?[i+e*h/a,t,e/a,n]:[i,t+n*h/a,e,n/a],top:(c+1)*o/r}})}function Up(i,{color:t,lamp:e}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{roomLight:t,roomLamp:e}),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 roomLight;
uniform vec3 roomLamp;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toLamp = (viewMatrix * vec4(roomLamp, 1.0)).xyz + vViewPosition;
        float near = 1.0 / (1.0 + dot(toLamp, toLamp) / 60.0);
        totalEmissiveRadiance += diffuseColor.rgb * roomLight * near * (0.4 + 0.6 * abs(dot(normal, normalize(toLamp))));`)},i.customProgramCacheKey=()=>"room",i}function Op(i,t,e,n){let{structure:s}=i,{z:r,ceiling:o}=$n(t,s),a=new Ce;a.name=t.name,a.position.y=r;let l=C=>new _n({color:C,roughness:.92,side:qe}),c=(C,N,U=a)=>{let W=new $h;N(W);let X=W.mesh(C);X&&U.add(X)},h=id(t,s),p=ed(t,s),d=nd(t,p,o,r===0?lb:0,h),f=new Map,u=new Map;for(let{id:C,rect:N}of t.rooms){if(!d.rooms.has(C))continue;let[U,W,X,$]=N;f.set(C,{color:{value:new jt(0)},lamp:{value:new F(U+X/2,r+o-1.5,-(W+$/2))}});let mt=new Ce;mt.name=C,u.set(C,mt),a.add(mt)}let y=(C,N,U)=>{let W=C===void 0?void 0:f.get(C);c(W?Up(N,W):N,U,W&&u.get(C))},m=(C,N)=>Jn(C,N??"",i.items)?.color??Qe.trim,g=C=>Jn("floor",C??"",i.items)?.color??Qe.floor,b=rd(t,d,p,h,i.items);for(let[C,{floor:N,walls:U}]of d.rooms){y(C,l(g(C)),W=>N.forEach(X=>W.flat(X))),y(C,l(Qe.walls),W=>U.forEach(X=>W.side(X)));for(let W of["trim","crown"])y(C,l(m(W,C)),X=>b.filter($=>$.room===C&&$.type===W).forEach($=>X.box($.rect,$.z0,$.z1)))}p.forEach((C,N)=>{let U=pc(t,C);y(U,l(C.cased?m("trim",U):Qe.trim),W=>{d.reveals[N].sides.forEach(X=>W.side(X)),d.reveals[N].flats.forEach(X=>W.flat(X))})});let A=new Map;for(let C of d.thresholds){let[N,U,W,X]=C.rect,$=p.find(({rect:[pt,vt,j,ut]})=>N+W/2>pt&&N+W/2<pt+j&&U+X/2>vt&&U+X/2<vt+ut),mt=g($&&pc(t,$));A.set(mt,[...A.get(mt)??[],C])}for(let[C,N]of A)c(l(C),U=>N.forEach(W=>U.flat(W)));c(e,C=>d.outer.forEach(N=>C.side(N))),c(l(Qe.cut),C=>d.cut.forEach(N=>C.flat(N)));let{flights:M=[],floors:E}=s,S=C=>{let N=E.find(U=>U.id===C);return N&&$n(N,s).z},_=[],v=(C,N)=>C[0]<N[0]+N[2]&&N[0]<C[0]+C[2]&&C[1]<N[1]+N[3]&&N[1]<C[1]+C[3],I=t.rooms.filter(C=>C.kind==="under").map(C=>C.rect),L=.9,V=C=>t.rooms.find(N=>N.kind==="room"&&v(N.rect,C))?.id;for(let C of M){let[N,U]=[S(C.from),S(C.to)];if(N===void 0||U===void 0||C.from!==t.id&&C.to!==t.id)continue;_.push(C.rect);let W=cb(C,U-N).filter(({top:pt})=>N-r+pt<=o),X=(pt,vt)=>I.some(j=>v(j,[pt[0]+pt[2]/2,pt[1]+pt[3]/2,.01,.01]))?Math.max(0,vt-L):0,$=V(C.rect),mt=Jn("trim",$??"",i.items)?.color??Qe.steps;if(y($,l(mt),pt=>{for(let{rect:vt,top:j}of W){let ut=X(vt,j);pt.box(vt,N-r+ut,N-r+j),ut&&pt.flat({rect:vt,z:N-r+ut})}}),C.from===t.id&&C.open){let{slopes:pt,boxes:vt,panels:j,normal:ut}=Dp(C,W,L,o,fc(t));y($,l(mt),Et=>{pt.forEach(({a:Nt,b:gt,wide:At,high:Wt})=>Et.slope(Nt,gt,At,Wt)),vt.forEach(({rect:Nt,z0:gt,z1:At})=>Et.box(Nt,gt,At))}),y($,l(Qe.walls),Et=>j.forEach(({a:Nt,b:gt,z0:At,z1:Wt})=>Et.side({a:Nt,b:gt,nx:ut[0],ny:ut[1],z0:At,z1:Wt})))}C.from===t.id&&c(l(Qe.walls),pt=>{let vt=C.toward[1]==="x"?0:1;for(let j of I.filter(ut=>v(ut,C.rect)))for(let ut of[j[vt],j[vt]+j[vt+2]]){let Et=W.find(({rect:Wt})=>Wt[vt]<=ut&&ut<Wt[vt]+Wt[vt+2]),Nt=Et?Math.max(0,Et.top-L):o,[gt,At]=[j[1-vt],j[1-vt]+j[3-vt]];pt.side(vt?{a:[gt,ut],b:[At,ut],nx:0,ny:1,z0:0,z1:Nt}:{a:[ut,gt],b:[ut,At],nx:1,ny:0,z0:0,z1:Nt})}})}c(l(Qe.walls),C=>{for(let N of h){let[U,W,X,$]=N,[mt,pt]=[-o,0];C.side({a:[U,W],b:[U+X,W],nx:0,ny:1,z0:mt,z1:pt}),C.side({a:[U,W+$],b:[U+X,W+$],nx:0,ny:-1,z0:mt,z1:pt}),C.side({a:[U,W],b:[U,W+$],nx:1,ny:0,z0:mt,z1:pt}),C.side({a:[U+X,W],b:[U+X,W+$],nx:-1,ny:0,z0:mt,z1:pt})}});let J=t.rooms.filter(C=>C.kind==="room");c(l(Qe.unknown),C=>{for(let{rect:N,steps:U,along:W}of t.stairs){if(_.some(ut=>v(ut,N))||!J.some(ut=>v(ut.rect,N)))continue;let[X,$,mt,pt]=N,[vt,j]=[W==="x"?mt/U:pt/U,.12];for(let ut=0;ut<U;ut++)C.flat({rect:W==="x"?[X+ut*vt,$,vt-j,pt]:[X,$+ut*vt,mt,vt-j],z:.03})}});let P=({rect:[C,N,U,W],faces:X})=>{let[$,mt]={"+x":[C+U+.5,N+W/2],"-x":[C-.5,N+W/2],"+y":[C+U/2,N+W+.5],"-y":[C+U/2,N-.5]}[X??"-x"];return t.rooms.find(pt=>pt.kind==="room"&&v(pt.rect,[$,mt,.01,.01]))?.id};for(let C of t.built_in){let[N,U]=[P(C),dc(C)],W=o+.02,X=Jn("mantel",C.id,i.items),$=X?.style!==void 0&&Object.hasOwn(Jh,X.style)?Jh[X.style]:void 0;if(y(N,$?l(Qe.walls):e.clone(),At=>{if(!U)return At.box(C.rect,0,W);let Wt=C.faces[1]==="x"?0:1,Pt=1-Wt,zt=(Ft,Ct,D,O)=>Wt?[Ft,D,Ct-Ft,O-D]:[D,Ft,O-D,Ct-Ft],[Zt,ft]=[C.rect[Wt],C.rect[Wt]+C.rect[Wt+2]],[wt,St]=[U[Pt],U[Pt]+U[Pt+2]];At.box(zt(C.rect[Pt],wt,Zt,ft),0,tn.high),At.box(zt(St,C.rect[Pt]+C.rect[Pt+2],Zt,ft),0,tn.high),At.box(C.rect,tn.high,W),At.flat({rect:zt(wt,St,Zt,ft),z:tn.high}),At.box(C.faces[0]==="-"?zt(wt,St,U[Wt]+U[Wt+2],ft):zt(wt,St,Zt,U[Wt]),0,tn.high)}),!U)continue;let[mt,pt]=C.faces[1]==="x"?[U[2],C.rect[3]]:[U[3],C.rect[2]],vt=pt/2,j=vt*tn.share;if(y(N,l(Qe.hearth),At=>{if(At.box(Un(C,[-j,j],-mt,.03-mt),0,tn.high),At.box(Un(C,[-j,j],-mt,0),0,$?.03:Np),!!$)for(let Wt of[-j,j-.02])At.box(Un(C,[Wt,Wt+.02],-mt,0),0,tn.high)}),!$){y(N,l(Qe.trim),At=>{At.box(Un(C,[-vt*1.06,vt*1.06],0,.5),4.1,4.35),At.box(Un(C,[-vt,vt],0,1.3),0,Np)});continue}let ut={wood:()=>l(X.color??Qe.trim),iron:()=>l(Qe.hearth),tile:()=>new _n({map:Rp(),roughness:.4})};for(let At of["wood","iron","tile"])y(N,ut[At](),Wt=>$({half:vt,box:j,high:tn.high,slab:(Pt,zt,Zt,ft)=>Pt===At&&Wt.box(Un(C,zt,...Zt),...ft)}));let Et=Jn("crown",N??"",i.items),{height:Nt=0,depth:gt=0}=Et?.size??{};Nt&&gt&&y(N,l(m("crown",N)),At=>At.box(Un(C,[-vt-gt,vt+gt],-mt,gt),o-Nt,o))}let B=new Map;for(let C of n){let N=C.floor===t.id&&!C.outdoor?Pp(C):void 0;if(!N)continue;let U=f.get(C.on);if(U)for(let W of N.materials)Up(W,U);N.root.userData={item:C.id},(u.get(C.on)??a).add(N.root),N.lamp&&B.set(C.id,N.lamp)}return{root:a,lights:f,lamps:B}}var hb="Bkhp7AIpQkQ/wiM4HZh7FjqkX5y2uDxvkMZzLT0oTTjnNT946zdk9kMlp1EgBkxTXxHtvE4YJD+uCE6+A5ZAuVQRsdNkClo+uoQOtlsQDTFZE1/CJY/s8mMR5K8G4WbiuVLYIGqL6fRJ3Ws3e4gNum4QstwQNW4xXpy1uHKCJ2wGDnIfbEoM3ngT0VBeJXsrioUSvXzITruF1H0RzTlxB34SAjqGIX4bWGJNrn8vxTuX/oAWIOz4yIEhlDy5/YIUB1eHyIIamomUQYImUyRuOoRYS8S114Ql/3VdSISSKEwS4YVrHpPKOYYeVllDuoag97udzYZR6j+sNIgwUbMcr4i5tEY4E4koR13jv4ks5NmDvYoc/RqbaItoCUT16osQ52Ta9Yy4nBZ/G4ybN25AF4yZwAfs6o6O0skv4Y4bhZZh1Y6NfgEXIo8kZgy+KY/G0z2r9I8XWJ7nVo+7QPIPyY/Ji7u4Do84dCH/L5AoBxabMZCxDn4UEZIxFQonR5IjYYegxpQm+FUf0ZQNCWOJupQ7KqZOH5UrbGEazZXO645eQJUuSNktL5VrMwdBQpadZb9XPJbABjum/5YXogFRRZdOwZFYwZgXuap95ZgclbPQ15iayZx4yJgZpZuZzpkYqXUTQporVJ26H5qJ2ueSC5vA4rxD0pwXrARszpyU537sPpwsLbeT7Z0uAPbpIJ7O806p3Z4gTeNYSZ5C7mOJv58ajN3PJ5+OLfbSEaAoaCDLBKLLRbGe86IsipSVyKIW13cNGKI1oavK6KIiJzsd66M9fIGPxKMbz4Jx66MdIcv83KQuBaMB9aQh3qeIB6WdYRRiGKY5YjwS2KYc8z+cK6YgHIaV5KaBQg+XRqY4Y5SPFadivZ90zacWzDTeJqi9+3IWxqiCnIb7rqgWzbpL1KgWt02H1KjKu8MM3amy49JwDKm/N62s+6nG7q4WSKmDTXKKtKoSaIdN/qpNojsT+aoTU4761KovYJ4z7ao3D71aBaqdujYK+qs4CbAvGauH77fdEKucsYInu6wVvrpKPayHP6bCz6wSWzqs56x5AbIJJaxplAR4pa1mC7Hv3q0T+MQ14q2OWgLLEa0VrFaF461Wzamrta1InyldJa5D1Lntvq68/rqNxa4acShAHK4fDYvYDK6FXOga7a46HRXZt65FqdLjNK4oFURiGq/KXKOEr68p9O1iua+zsR/F0K81Zsxd569Ofk+3CbAe9YnoLLAddqpm4bAWSSrjLrAUbq4C4rBGm+V5+bB72iC0PrBwX2i+s7FDT/JqI7F94EiwxLKhT4Wl7LInseug/7KJUSor8LPHBjzHGLMZJmjcG7N5CMFZ3LOKB47Z5LSEyr360LRboMs/ELQpCBcAKbQ2DXcmNLSar6MuVLQu47Nq07QUlek31LQgoScAOLQcnEPF3LUYNEsS5LUgzIF+5bWtrzVbM7VeOogwsLYWCZvkLLY7INDEILaVEdmu7rZ3z0dzHbayom6iMLbI5cxKT7eLIcPr1LjGLl/4BriKfXMG7bijsXsmtrgkAtyVyLiMZD4W1rmb3F9NOLk+FrVjvrnDAbgcHbkw2Z+pzrkTvmNOKLrDjWUqvbrCAbgjK7q4tkZhzbse12WPPLtY5LYCTbscHchf4LsdfjZSMLsZ45zbs7tChzMoCLxYTjbJ5by667T8CrycMr6X1LyfTOJsI7yLU/z6WryPzKNe0L0R7K2A+r2JycOa/L2GF+WwUr0UkUhqt74+V9cK/74h3U9Czb6/d5a74L6VuaBf4r7PespPJr4jZigAqb7H/gYqJL+nPrm04r8VYfR27b8vojcC7cAdG23trcAhbqQaRcCdtjB+v8AgXHC2t8AfpUJgGsDI2LnvvcAZwAtAycGA6yCELcHBvoLWQsEwfrdUzcFU07+M9MGL5suT38GdOy3KtsGE3XcVEsEoblPe4sKiVhSdSsIZrzkx/cIQDUgdD8JUtlonR8J+Ms+mA8JICKShy8MVpl2GB8Ns1ZBN/8MzlDukC8QYtG0guMTC4on7A8TFmOw0RMTEwy+ZEsQ6tg89zcTCySqjDsQed5Mmz8QSLqLywsSEYt14SMSDCfKxDMQfGhSqIsVZsKoB08UTl718IMVzU91rssU482HmusUVom1xG8VHxstH+sUetG1KMsYruwjBQ8ZjMgwR9MacwlTpwcYWwaIKJ8aICB3LA8cxfJM6zscX+GulE8clSrKdLceEgBJT7chx+UpE38jVnnjIJsi0WKBVL8iIy8QhysgWS/Pdw8gw3Ejn2cgcPk7DGchNf/OUTciRHNXYFsjFjfPUHMiFsCeP9MmEUGeYC8lcG2oOwMkh5sgZJ8koQ8pE58mbeuxDB8kxwS96FsmNRVjECsm8M3ur2sqH0qj7+8okA7z07cpC2S1l2Modrj2h7soyyJgHysoWvsM8VcpZ4tZxsspzdAOp9cqhRRiiw8ocxXiu7sqX+LNz08oTkVKXHMuFpWBDN8sp/ZqXI8uq4KOC1cvB4k1iE8szithN8cuAbBH8OMyndjj798wdPT2x5cxYWH4RAsxczIM4ucyz8A5p9sySYknMJ8wyf1z7wcwXdWWU0MxNlKYH38yw3LrjuMweOB7yH8weaSSVCsyBjGyG8cyNEYsnrMyfdr0ntMycQxD8Ec2JvSgwHM0htlKB083TXrRczs2zrPWaMc0ecH3Nsc04AdwbEc5SLy5QEs6KmmXnSc5MNagTEs4vLcFNxc4eyu/6/85R8qQcIs5I36Yb3c4WHZZxS88jE9+Au8+lxTOSBs8YFV0c2c8WF9O4Fc+rAvcw58+gkwYpP9AUnRSFw9B8xjUjMNCbC2jAttCNhX3+N9CeIOd57NBIeCOB5tDJmr9GItCGYvjZA9CEUDTcAtAWXD9m79BK81Nz0NCNCKk/BdA3TsE1C9A4f9SCB9B92yXr9NGA+idCHNEe6j+dP9GN4OB6M9HJ1CRoC9Egjp04AtEo2b6mQtGeX+dPpdGNBPQe99HL0RPj89KakK5yFtJGoOKWLNJPvWDPyNKd2L0sA9IsTzvFttJodT6I59KKH0XC99Idf8uG5tKN8s+fPNI3OvDtOtIrWB6BQdPRCSjmMdNSvi6PFNOKODz0/NMV6Fl/stOZjlxVydNrhLPQutPEYNymEtMiveS95dOM6eu0HdNUOExirdONPU+TINOOEGkwRdNFLXQIu9OGpZwWENMszt3f9NMosCGRNNSKJHQYKNSQkXjzJNRlJSII3tReklGX4NQYL6ZaDNRDtM2LPtSHwdfGNtSn/DAv3NSIn28qu9RImafRHtQqAvxxNtSKshU9A9UqWWMhK9Uv6no/UdXJKbBTAtUqWbzqNdUWTm9F7NW6BpWqztUS151fo9W32ycOtNaZ4SfWJdYqvy+1EtaHHl/vuNYegHDoCtYZTHF8x9ZGxYV4q9YYV8G1IdYmcsJS59Y8OtNYUtaBKC1wztaUvT0oxNY57kPR2NZ+SW2jztYt84XIUdYcs4Yex9YtCapaEtZYNsSDGdadQsZX9tasFwoeLdY1dDE979aU4jpv1taZaa1etdaWnLCLo9aEVb+nK9avg+5g/tYiJSiOHNcihF0MytcqGZV/y9cT/Jxf+ddOHKrE3dcU/tMuAddnrAFkyteNLxScFtcjYWl6HteiH6LjxtclLPf6yteMXR+T9diVn0mp49jWjWK2AtgiiYM4/9grrNQdKdiOFWep/tirEXklwNgYL5DS0difOisFB9gr5Vls+9gn/IQjxdgV6KDdyNgaUKar7tiNLK5GNtgZYrU+JNkmhM4W69k/z+ImBtlfqQTQzNk5ORB+xtmJ+x7VPdl0HzES/NkTGlLqqtmP3Hbkutmi4KvH59kjHcBvA9krKAxCv9ocAFLP9NqOdFIS3to4R11GFdqUft8+MNor8hXeVNoohUZv6dqQNSzqN9om2T/TzdqbHWD3MNpWAWL5ttoWsM7my9og6c5n0NoeFdjqN9q5avly6NqU8C4j2Nu7fD7hLduZqE1dsNt0dlyf1tuGEoKhwtsYD6mY2Nskb9WPqtsl3u8HzduO7/KeG9uTeyrxKdsqCuZuNduAVRVN59zDpEKm+NysAG8/qdxNJo9wQNw5bvjBu9xRb2Axstw3lnlXDNxSzKwy6dwwbhJnO9wewTIw/NwZZUsbGNyCTE2g4NwZypy209wYAKuiRNxdMa45xdyUpsdMrNyZjtqXI9xQUV6H392nfoEF491JmcqoEd2U9spG+d2UaRiqJ90q8TXVRt2Eol20Id2NtIn/vN0W+MDuAt1+PNs/Dd0c4P8LCN1Sxyz9995JfH2nB96+z5nDPN5a8/Dd/94gnSEkOt5koFjcpd5ROl0Fzt5/F3kRB94idpODEt7A/Jia094lEZwUxt4Ze/MS8N7FsDTWD96cDVGFH97CwXlH694+H4NcsN7IR4P/tN4XGJ3I1t6wQrW0wd65Lpj4+N9bkqHwyt8YHKMYu98x2e91RN92aghwHN+WMxmKr98rWhxjAN8TbSBR5N84oknk8d+2H2aXut8nS3WO6t+U1smAM9+0DuHO698n7OM1F9+X5TvjCuCHqqhCFeDKNRGGMOBeMR2xOeBba1OoyeAYH8V/xuCMcszm0eCckBxL0eCNVUuu7eAdBlyfzeAzJmma7uCE+HDio+DGmn1OuOCCh6ZJsuCcWcyV0+AsfPUuwuCIXxwAsOEiUC27OOGGbEBOC+E57YA8CuGJfdTwzuGSi9504OHL9O+7zOHFlzna9uGGJkWwF+Edkall7OGMht1j4uFT2vKioOE9b/yYBuFbfSUpD+KXPCgRHOIjB1yvBuIoOYFItOJL2qXAJOIbPKp/H+Kj7+cOHuJSge09LOK5xkxs/+IoirmIK+Ing/z0M+Ihu0BDG+J7108/JeJIcKus8uJWBbqr4+JE3gXASeM1yyiU1eOFqO3h9uOKoJf28+OsPpgCNuMxIbGv1uPCVu3ZQuNE5PFP4OMedJOh1+TAHcgUGORYzjr4BuQaxlQw5eRwn28EK+SDurC7MeQn9/JEDuRanPTe2eSHKyU+RuRSLS8gGuQ21rIjYOSCl9rSSeQ8s+Rms+RZUx7oLOVKVCjB5OVTJFShx+Ub1qvf1OUWeK9f6uU+sMOZU+UfYshw+uWVSMkgt+UZsMk+K+XGc90AJOWRGOMqLuUy4Pfp+OXCkQP6s+ViXlLZIeWYxoyrIOVhyZJH2eVPoJXPAeU0OayoNOUkUrIppeWSzsuR1OVcu+fiROXwUejJOeUcOQwVZeahIRoZyOYaLR3C7+YcQoMOo+Yc/4V3MOZjPrBV1+YXsbzp8OYxKPha9eaXeA1Jr+ZY1isBO+YnATHoC+Y6MDFbMOad9Ta+9eYVZFmcMubDf4nq0OY+OZq1WOa3FOigR+ZXWwxdN+YpvRK7CuaGiyOHzeZvAiam5uYdhC2qw+ZHRjS/TeYnu1/lDeY21Lu50uaURMBPGeZRVuu8S+ZOMQs/CeeHUx3aC+dHbS1sCucjczGpDuc0LTLnGucd5YuExecWS6Plx+cfy86Ay+dLoN3lEueQTfp6B+eSWC+8GudCmGZOX+e9fm+Y2+e3MroA3edQttdKQucz9ONG7OeBcOzhJudXjfYAzedSjiZ5AOhi0DiP8OgRp3HXvuiOvX5E2Oge1acqW+gsM7CI7OiEz+u/7+ggRPAY2ugpHPy0MuggawqZ3egZVxrqCegjCSisHOgdpCjq0+gkMy8CFegt/T/VNejSBF38A+gVjXQBHegq5nsJ/+iKKn4/tegZs4UF7ehP8pjsvegweNhY8eiFjlz4uegcHpr0neiqWqTNK+hH+6uL5+h7Jdy0/uiHfSZ6OOki2zHz6OnIDzvKFenwvEKRIumOlF0g8OmCo2XqGunCiYDOtelEcYyLFOlW4ZNW2ekZg57vzOkZCLny8OksrE92Cum3cYmlxumu/JnSyulTD7jT4Ol9hsFjtek/h8NDKumcjgaEJ+oc2wZaIup/pAyhQOo5Sz33suo+qkWO5OoQAFkzpeqc4WKSvOrIjGYqxuo5o5WPyupkw6Yezuq1C7raBOq89ccSLOo7W8hOFeo36edVFOqc6u/oN+rQESIeF+qPqjNuCuopOEbrweomLkp3ROp9vlaXr+od8V3XBuokyYQhIeqZK6Or3OqWD7t4ZeoqIMTwt+q6k82wLOqm/edM2eojnAU5tuoitQepvOoqpRdeCuqAbyU/OOqxgCvhGeqSEjSc+epCrzfW8OofkD+n1uoY+0kE7Ooi3FaB/OqJaJa+z+oUMdF+/uogWQD0+OvL8ULS1uuK/k3C4usbXHWEzus0jsFkGOsYSdWp1usZb4yC+esn6dYRW+sj9vnP5+u6Mfuv0+sfNBS9yezIzijKTOzjhjsfC+wYAD/DF+xjOURiBew+vFW8AuylEmy3C+y5g6BzAuyPRLTqC+wfEblC5+xPy9EcFex29tF7FOyQh+Ndwew7LApxG+yGN1Ob4ewh8FZy6ewYH8o2sexdS+qOv+xG3UgpweyCpUxyI+ymbZmy0ewWzLqZHuy3u79hI+xOL+PlKOwevPZYWOx4g/g99ewarfjg2eyXWEFPEe0YvEah6u2aE02wy+2tM00e4e0X1Fe40O2dv3WmF+0tRZ483+2xQaieCO1kT8CIAe0t2u41Pe2O1/ltG+1mNCjS8e3IYi0I9+162jT+Pu0mHM3gLe0ZzdWH3+3Mktm5Je2tDt2qEe1G0d0c+u3MmgLQ6e7MqAjkCO6+mS2Buu6U4DHxzu5KfUMnRe4ruFDf5e5cWleS0e7HoVgK1e4+IZvfxO4WxM/nHO6+CBJuBu6vDx4G2u6KhTcX8u4eH0KnEO4WOVzqA+6iBGCoz+5p/nCNvO7IznKeoe4VS3i5++49YbDY5u41bs33Ve6mudCmCO6egBr9Tu43pymK/O5rsjdaA+6dk2F5PO5FZ3dA5e4rcIGixO4Yf69GyO4hAPR52e4kWh086u9YniMLIu/EEzUCAu+xAkXS2e8X2UWYCO8qBVVLxu8W6mDrqu9lYmSvHu+iMGb/PO8rbH4Qy++of5vcIu9Mf5/o+u9IkuK6C+9dwOup0e+v8weVOO8h0yoot+++WS9NEu9CgkjUAu+WFGyR/+8lJ6R8uu85866F6O+MBfZ6BO8dhPYt5O+BrhUYU/A4oDAe3fCJ0keAD/Cd5kw0yfBIBlR10vAV/GtNKfA7kpw9E/AoJNHaOvBQROGy4vDI2OevIfBbzvwWAvA87fz17vAl+/8ns/AgTDzUBPAeMT4uvvCUo115vfAXYm5TvvAe3X2yF/BfEZN1FPBbItiYIPCmtOGs8vCFGuVy5vCBJ+xX2fAtIe2KLvCy3vHjM/CsQgMcK/AtvQxDI/CVEz7qLfCHM2Xf1fC1/mYiuPAhYqcNF/Au1dWKT/CrKd0ow/BEl+Yw6fAWhu/es/Al//5iQ/Cf2h1GIvGXsI6HuPEa745ftPF6uphV8PE1yqCUH/Gk/sEmyvGNh85O7fEwZN16Q/FeUuW0G/HKFfCJMvEfnAU2tvE32wgkMPEaAkBm/PGgT1EF1/EgupexPPE/EboK+vFOyb1j3/Fkwt3DKvEgkPfmOfFGkDgbJ/KlO0YX5fIkr2Wd/vIzFWanKvKDIWbVUfJ2eJ5iFvJwLKLO6PIhHaTO1PIZytQp4PK6k/YHC/LEg/r0DvKGqgCv6/IjUSUARfJZHjZr1vKerUo1WvKw9k8SDvKoQ2lbP/IsYaZQy/IXVa6t4/J0b8Gn3vKGc+eRU/KXZ+6JNvIeBu/7OfIxfh4WKfLDcSoMuPLH0D5cIPInKWEQLfKQCXgRG/LO+pkCy/IZrLuAyfImmd7BH/J7LOHXN/LFmCbO0POOL69yEPMoNq+G5PM/ybyNVPNTu8mKGvN2JsyL0POTK9Q4HPMjoDtU+vMWL2l0yfOdaHIGufPS2ozIufMhz5PZS/PF2qxG3/MXD7x89vM1APnSG/M6WQf+yfSHnSdG1PSf9CiYU/QuGjqhA/QUe1xiS/SeLmXB/PRRJ26Dv/TIkndRufRe0KiNHvR3h6lS4vQh48dsLvQ6MNHX4vQgB/4J3/Qo6S3xOvQsk2ux8PQfv3R71PSNYJ3hE/SJgKSc0vQoXam/MfRgVs4CTfQr";function Fp(){let i=new DataView(Uint8Array.from(atob(hb),t=>t.charCodeAt(0)).buffer);return Array.from({length:i.byteLength/6},(t,e)=>({ra:i.getUint16(e*6,!0)/65535*360,dec:i.getInt16(e*6+2,!0)/300,magnitude:i.getUint8(e*6+4)/40-1.5,color:i.getUint8(e*6+5)/100-.4}))}var Zs=1100,Gl=.8,jh=i=>new F(...i).divideScalar(255),Bp="varying vec3 dir; void main() { dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",ub=`varying vec3 dir; uniform vec3 zenith, horizon, beam, sun; uniform float day;
void main() {
  vec3 d = normalize(dir);
  vec3 c = mix(horizon, zenith, pow(clamp(d.y, 0., 1.), .55));
  float near = degrees(acos(clamp(dot(d, sun), -1., 1.)));
  c = mix(c, beam, day * .55 * exp(-near / 9.));
  c = mix(c, vec3(1., .98, .92), day * (1. - smoothstep(${Gl.toFixed(2)}, ${(Gl+.25).toFixed(2)}, near)));
  gl_FragColor = vec4(c, 1.);
}`,db=`varying vec3 dir; uniform vec3 sun; uniform float strength;
void main() {
  vec3 n = normalize(dir);
  float sea = .5 + .5 * sin(n.x * 5. + 1.7 * sin(n.y * 4. + n.z * 3.));
  gl_FragColor = vec4(vec3(.98, .96, .9) * smoothstep(-.04, .16, dot(n, sun)) * (.8 + .2 * sea) * strength, 1.);
}`,fb=`attribute float size; attribute vec3 tint; varying vec3 c; uniform float show, dots;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  float height = normalize(w.xyz - cameraPosition).y;
  c = tint * show * smoothstep(.0, .12, height);
  gl_PointSize = size * dots;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,pb="varying vec3 c; void main() { gl_FragColor = vec4(c * smoothstep(.5, .2, length(gl_PointCoord - .5)), 1.); }",Vl=class{group=new Ce;dome={zenith:{value:new F},horizon:{value:new F},beam:{value:new F},sun:{value:new F},day:{value:0}};moonlight={sun:this.dome.sun,strength:{value:1}};night={show:{value:0},dots:{value:1}};moon;stars;constructor(){let t={depthWrite:!1,fog:!1,toneMapped:!1},e={...t,transparent:!0,blending:Ji},n=new Me(new An(Zs,32,24),new nn({...t,uniforms:this.dome,vertexShader:Bp,fragmentShader:ub,side:Ge}));n.renderOrder=-1,this.moon=new Me(new An(Zs*.9*Math.tan(Gl*Math.PI/180),32,24),new nn({...e,uniforms:this.moonlight,vertexShader:Bp,fragmentShader:db}));let s=Fp(),r=new Te,o=[],a=[],l=[];for(let c of s){let[h,p]=[Pe.degToRad(c.ra),Pe.degToRad(c.dec)];o.push(Zs*.95*Math.cos(p)*Math.cos(h),Zs*.95*Math.cos(p)*Math.sin(h),Zs*.95*Math.sin(p));let d=Math.min(1,Math.max(0,(4.8-c.magnitude)/5));a.push(2.6+4.2*d**1.5);let f=Math.min(1,Math.max(0,(c.color+.2)/1.8)),u=[.75+.25*f,.86,1-.38*f].map(y=>y*(.6+.4*Math.sqrt(d)));l.push(...u)}r.setAttribute("position",new le(o,3)),r.setAttribute("size",new le(a,1)),r.setAttribute("tint",new le(l,3)),this.stars=new Er(r,new nn({...e,uniforms:this.night,vertexShader:fb,fragmentShader:pb})),this.stars.matrixAutoUpdate=!1,this.group.add(n,this.moon,this.stars);for(let c of this.group.children)c.frustumCulled=!1}set(t,e){this.dome.zenith.value.copy(jh(e.zenith)),this.dome.horizon.value.copy(jh(e.horizon)),this.dome.beam.value.copy(t.sun.altitude>-1?jh(e.beam):new F(1,.5,.28)),this.dome.sun.value.set(...t.sun.direction),this.dome.day.value=Pe.smoothstep(t.sun.altitude,-10,0),this.moon.position.set(...t.moon.direction).multiplyScalar(Zs*.9),this.moon.visible=t.moon.altitude>-Gl,this.moonlight.strength.value=.45+.55*e.stars,this.night.show.value=e.stars,this.stars.visible=e.stars>0;let[n,s,r]=t.stars;this.stars.matrix.set(...n,0,...s,0,...r,0,0,0,0,1),this.stars.matrixWorldNeedsUpdate=!0}follow(t,e){this.group.position.copy(t.position),this.night.dots.value=e}dispose(){for(let t of this.group.children)t.geometry.dispose(),t.material.dispose()}};var zp=["front","left","back","right","top","sky"],mb={start:[-.7,.2,.9],front:[-.12,.07,1],left:[-1,.1,0],back:[-.12,.1,-1],right:[1,.1,0],top:[0,1,.02]},gb={start:[-.28,1.35,.55],front:[0,1,.8],left:[-.8,1,0],back:[0,1,-.8],right:[.8,1,0],top:[0,1,.001]},_b=1.5,Qh=3,Hl=66,Ks=i=>new jt().setRGB(i[0]/255,i[1]/255,i[2]/255,Le),Wl=class{constructor(t,e,n,s,r,o,a){this.plan=e;this.onRoom=a;this.data=e.structure.outside,this.xray=new kl(e),this.open=o,this.names.className="names",this.renderer=new Ul({canvas:this.canvas,antialias:!0}),t.append(this.canvas,this.names);let l=this.renderer;l.shadowMap.enabled=!0,l.shadowMap.type=Zi,l.shadowMap.autoUpdate=!1,l.shadowMap.needsUpdate=!0,l.toneMapping=Yr,l.toneMappingExposure=1.15;let{W:c,back1:h}=this.data,p=this.beam;p.target.position.set(c/2,0,-h/2),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.bias=-6e-4,p.shadow.normalBias=.16,Object.assign(p.shadow.camera,{left:-Hl,right:Hl,top:Hl,bottom:-Hl,near:1,far:360}),this.scene.fog=new Sr("#fff",260,900),this.build(n,s),this.scene.add(this.dome.group,this.xray.markers,this.ambient,p,p.target),this.setSky(r),this.ctl=new zl(this.cam,this.canvas),this.ctl.minDistance=this.nearest(),this.ctl.maxDistance=230,this.ctl.addEventListener("change",()=>{this.keepAboveGround(),this.draw()}),this.ctl.addEventListener("start",()=>{this.touched=!0,cancelAnimationFrame(this.flying)}),this.resize=new ResizeObserver(()=>{let d=t.clientWidth,f=t.clientHeight;!d||!f||(l.setPixelRatio(Math.min(devicePixelRatio,2)),l.setSize(d,f,!1),this.cam.aspect=d/f,this.cam.updateProjectionMatrix(),this.touched||this.fly(!0),this.draw())}),this.resize.observe(t)}plan;onRoom;canvas=document.createElement("canvas");renderer;scene=new wr;cam=new ze(36,1,2,1400);ctl;house;brick;roomLights=new Map;notes=new Map;panes;lamps;roomLamps=new Map;items=[];glows=ns;beam=new Xr;ambient=new Vr;dome=new Vl;sky;resize;pending=0;flying=0;aim="start";touched=!1;data;open;rooms;names=document.createElement("div");labels=[];xray;marks=[];tags=[];focus;show(t){this.aim=t,this.touched=!1,this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches)}openFloor(t){this.open=t,this.showRooms(),this.lightRooms(),this.showLights(),this.ctl.minDistance=this.nearest(),this.renderer.shadowMap.needsUpdate=!0,this.show("start"),this.draw()}nearest=()=>this.open?7:14;setItems(t,e){this.xray.clear(),this.scene.remove(this.house),ao(this.house),this.build(t,e),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}build(t,e){let{root:n,brick:s,panes:r,lamps:o}=Ap(this.data,t,e);this.items=t,this.brick=s,this.house=n,this.panes=r,this.lamps=o,this.scene.add(n),this.showRooms()}showRooms(){let t=this.open;this.xray.clear(),this.rooms&&(this.scene.remove(this.rooms),ao(this.rooms),this.rooms=void 0);let e=(t?.rooms??[]).filter(o=>o.name&&o.kind!=="outdoor"),n=t?`3D model of the ${t.name.toLowerCase()}: ${e.map(o=>o.name).join(", ")}`:"3D model of the house";if(this.canvas.setAttribute("aria-label",`${n}. Drag to turn it`),this.roomLights=new Map,this.roomLamps=new Map,t){let{root:o,lights:a,lamps:l}=Op(this.plan,t,this.brick,this.items);this.rooms=o,this.roomLights=a,this.roomLamps=l,this.scene.add(o)}let{z:s,ceiling:r}=t?$n(t,this.plan.structure):{z:0,ceiling:0};this.labels=e.map(({id:o,name:a,rect:l,label:c=l})=>{let[h,p,d,f]=c,u=document.createElement("div");return{id:o,name:a,at:new F(h+d/2,s+r,-(p+f/2)),area:d*f,el:u}}).sort((o,a)=>a.area-o.area),this.writeNotes(),this.showSystems()}setSystems(t){this.marks=t,this.focus=void 0,this.showSystems(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}focusOn(t){let e=this.xray.tags.find(s=>s.id===t)?.at;if(!e)return;this.focus=t,this.touched=!0;let n=this.cam.position.clone().sub(this.ctl.target).setLength(24).add(e);this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches,{from:n,at:e.clone(),fov:36})}showSystems(){let t=this.open&&ir.indexOf(this.open.id),e=new Set(this.marks.filter(({item:n})=>n.floor===this.open?.id).map(({item:n})=>n.id));for(let n of this.house.children){let s=n.userData;n.visible=!Ep(s,t)||e.has(s.item??"")}this.xray.show(this.rooms?[this.house,this.rooms]:[this.house],this.marks,this.open),this.beam.castShadow=!this.marks.length,this.tags=this.xray.tags.map(({id:n,name:s,color:r,at:o})=>{let a=document.createElement("div"),l=document.createElement("span");return l.className="tag",l.style.setProperty("--system",r),l.textContent=s,a.append(l),{id:n,at:o,el:a}}),this.names.replaceChildren(...[...this.labels,...this.tags].map(n=>n.el))}setNotes(t){this.notes=t,this.writeNotes(),this.draw()}writeNotes(){for(let{id:t,name:e,el:n}of this.labels){let s=this.notes.get(t),r=s?.lights?"button":"span",o=n.firstElementChild;if(o?.localName!==r&&(o=document.createElement(r),r==="button"&&(o.type="button",o.dataset.room=t,o.addEventListener("click",()=>this.onRoom(t))),n.replaceChildren(o)),o.replaceChildren(e),s?.lights){let a=document.createElement("i");a.className=s.on?"bulb on":"bulb",o.prepend(a),o.setAttribute("aria-label",[e,s.spoken,`${s.on} of ${s.lights} lights on`].filter(Boolean).join(", "))}if(s?.text){let a=document.createElement("small");a.textContent=s.text,o.append(a)}}}placeNames(){let{clientWidth:t,clientHeight:e}=this.canvas,n=[],s=({id:l})=>this.notes.has(l)?0:1,r=({id:l})=>l===this.focus?0:1,o=[...[...this.tags].sort((l,c)=>r(l)-r(c)),...[...this.labels].sort((l,c)=>s(l)-s(c))],a=o.map(({el:l})=>[l.offsetWidth,l.offsetHeight]);o.forEach(({at:l,el:c},h)=>{let p=l.clone().project(this.cam),[d,f]=a[h],u=new DOMRect((p.x+1)/2*t-d/2,(1-p.y)/2*e-f*(h<this.tags.length?1.6:.5),d,f),y=p.z<1&&n.every(m=>u.left>m.right||u.right<m.left||u.top>m.bottom||u.bottom<m.top);y&&n.push(u),c.style.visibility=y?"":"hidden",c.style.transform=`translate(${u.x.toFixed(1)}px, ${u.y.toFixed(1)}px)`})}setGlows(t){this.glows=t,this.showLights(),this.draw()}showLights(){let t=1-Pe.smoothstep(this.sky.sun.altitude,-6,10),e=s=>s?Pi(s)*(.1+1.1*t):0,n=(s,r)=>{s.emissiveIntensity=e(r),r&&s.emissive.copy(Ks(r.color))};for(let[s,r]of this.panes)n(r,this.glows.windows.get(s));for(let[s,{color:r}]of this.roomLights){let o=this.glows.rooms.get(s);r.value.set(0),o&&r.value.copy(Ks(o.color)).lerp(new jt("#fff"),.35),r.value.multiplyScalar(o?Pi(o)*(.35+1.5*t):0)}for(let[s,{glass:r,lights:o,halo:a}]of[...this.lamps,...this.roomLamps]){let l=this.glows.lamps.get(s);n(r,l),a&&(r.emissiveIntensity=l?Pi(l)*(.7+.6*t):0,a.opacity=l?Pi(l)*(.3+.35*t):0,l&&a.color.copy(Ks(l.color)));for(let{light:c,power:h}of o)c.intensity=h*e(l),l&&c.color.copy(Ks(l.color))}}setSky(t){this.sky=t;let e=oc(t);this.dome.set(t,e),this.scene.fog.color.copy(Ks(e.horizon)),this.beam.color.copy(Ks(e.beam)),this.beam.intensity=e.power,this.beam.position.set(...e.from).multiplyScalar(170).add(this.beam.target.position);let n=e.stars;this.ambient.color.set("#dcebf5").lerp(new jt("#8fa6d8"),n),this.ambient.groundColor.set("#a39d86").lerp(new jt("#5a6076"),n),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}lightRooms(){let{ambient:t}=oc(this.sky);this.ambient.intensity=this.open?Math.max(t,_b):t}dispose(){cancelAnimationFrame(this.pending),cancelAnimationFrame(this.flying),this.resize.disconnect(),this.ctl.dispose(),this.xray.clear(),ao(this.house),this.rooms&&ao(this.rooms),this.beam.dispose(),this.dome.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove(),this.names.remove()}draw=()=>{this.pending||=requestAnimationFrame(()=>{this.pending=0,this.dome.follow(this.cam,this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.cam),this.placeNames()})};keepAboveGround(){let{target:t}=this.ctl,e=this.cam.position.distanceTo(t);this.ctl.maxPolarAngle=Math.acos(Pe.clamp((Qh-t.y)/e,-.95,.95))}pose(){let{W:t,back1:e}=this.data;if(this.aim==="sky")return this.skyPose();if(this.open)return this.roomPose(this.open,gb[this.aim]);let n=this.aim==="start"?new F(t/2-3,5,-11):this.aim==="front"?new F(t/2-1,5,0):new F(t/2,8,-e/2+3);return{at:n,from:new F(...mb[this.aim]).setLength(this.distance(this.aim)).add(n),fov:36}}roomPose(t,e){let{z:n,ceiling:s}=$n(t,this.plan.structure),r=new gn;for(let{kind:d,rect:f}of t.rooms){if(d!=="room")continue;let[u,y,m,g]=f;r.expandByPoint(new F(u-t.wall,n,-(y-t.wall))),r.expandByPoint(new F(u+m+t.wall,n+s,-(y+g+t.wall)))}let o=r.getCenter(new F),a=new F(...e).normalize(),l=new F(0,1,0).cross(a).normalize(),c=a.clone().cross(l),h=Math.tan(36*Math.PI/360)*.94,p=0;for(let d=0;d<8;d++){let f=new F(...[0,1,2].map(y=>(d&1<<y?r.max:r.min).getComponent(y))).sub(o),u=Math.max(Math.abs(f.dot(l))/(h*this.cam.aspect),Math.abs(f.dot(c))/h);p=Math.max(p,f.dot(a)+u)}return{at:o,from:a.multiplyScalar(p).add(o),fov:36}}skyPose(){let{W:t,back1:e,site:n}=this.data,{sun:s,moon:r}=this.sky,o=s.altitude>-1?s:r.altitude>3&&r.lit>.03?r:void 0,[a,,l]=o?.direction??So(180,0,wo(n)),c=new F(a,0,l).normalize(),h=new F(t/2,0,-e/2).addScaledVector(c,-75);h.add(new F(-c.z,0,c.x).multiplyScalar(22)).setY(Qh);let p=Pe.degToRad(Pe.clamp((o?.altitude??45)-18,12,55));return{from:h,at:h.clone().addScaledVector(c,75).setY(Qh+75*Math.tan(p)),fov:60}}distance(t){let e=36*Math.PI/360,n=Math.atan(Math.tan(e)*this.cam.aspect),s={front:14,back:15,start:25,top:24,left:34,right:34}[t],r={front:30,back:34,start:38,top:12,left:12,right:12}[t];return Math.max(s/Math.tan(n),(t==="top"?36:19)/Math.tan(e))+r}fly(t,e=this.pose()){cancelAnimationFrame(this.flying);let n=e.at,s=new Hn().setFromVector3(e.from.clone().sub(n)),r=this.cam.fov,o=new Hn().setFromVector3(this.cam.position.clone().sub(this.ctl.target)),a=this.ctl.target.clone(),l=performance.now(),c=s.theta-o.theta;c-=Math.round(c/(2*Math.PI))*2*Math.PI;let h=p=>{let d=t?1:Math.min(1,Math.max(0,p-l)/600),f=d*d*(3-2*d),u=new Hn(o.radius+(s.radius-o.radius)*f,o.phi+(s.phi-o.phi)*f,o.theta+c*f);this.ctl.target.lerpVectors(a,n,f),this.cam.position.setFromSpherical(u).add(this.ctl.target),this.cam.fov=r+(e.fov-r)*f,this.cam.updateProjectionMatrix(),this.keepAboveGround(),this.ctl.update(),this.draw(),d<1&&(this.flying=requestAnimationFrame(h))};h(l)}};var tu=[["3D","3d"],["2D","2d"],["Plans","blueprint"]],eu=class extends HTMLElement{house;problem="";versionChecked=!1;houseJson="";lastHass;items=[];lit;glows=ns;sensors;readings=new Map;view="3d";floor=0;inside=!1;three;zoom;stage;places;placesToggle;tabs=[];bar;opened;roomPanel;room;roomText="";notesText="";modes;levels;choices;picked;look;tick=0;skyPanel;back=document.createElement("button");near=!1;systems=new Eo(()=>this.showSystems(),t=>this.findItem(t),t=>this.showBack(t));day;time;now;constructor(){super();let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${fu}</style><ha-card><div class="stage"></div>
      <div class="outer" hidden><button type="button" aria-controls="places"></button><dl class="places" id="places" hidden></dl></div>
      <div class="corner"><div class="set modes" role="group" aria-label="View"></div>
      <div class="set levels" role="group" aria-label="Floor"></div></div></ha-card>`;let e=t.querySelector("ha-card");this.stage=t.querySelector(".stage"),this.places=t.querySelector(".places"),this.placesToggle=t.querySelector(".outer button"),this.modes=t.querySelector(".modes"),this.levels=t.querySelector(".levels"),this.bar=document.createElement("div"),this.bar.className="bar";let n=this.addTab("view","View","rotate");n.innerHTML='<div class="sides" role="group" aria-label="Side of the house"></div>',this.choices=n.querySelector(".sides"),this.addTab("systems","Systems","systems").append(this.systems.element),this.back.type="button",this.back.className="back",this.back.hidden=!0,this.back.append(js("back"),"All systems"),this.back.addEventListener("click",()=>this.systems.showAll()),this.tab("systems").panel.querySelector("header").prepend(this.back),this.skyPanel=this.addTab("sky","Sky","sky"),this.skyPanel.innerHTML=`<div class="seasons"><div class="set" role="group" aria-label="Season"></div><button type="button" class="now">Now</button></div>
      <label>Day <input type="range" class="day" min="1" step="1" /><output></output></label>
      <label>Time <input type="range" class="time" min="0" max="1439" step="5" /><output></output></label>
      <p></p>`;let s=this.makePanel("room","Lights");this.roomPanel=s.querySelector(".content"),e.append(s,...this.tabs.map(o=>o.panel),this.bar),this.day=t.querySelector(".day"),this.time=t.querySelector(".time"),this.now=t.querySelector(".now"),this.placesToggle.addEventListener("click",()=>this.showPlaces(!!this.places.hidden)),this.stage.addEventListener("pointerdown",()=>this.showPlaces(!1)),t.addEventListener("keydown",o=>{o.key==="Escape"&&this.opened&&this.closePanel()}),this.now.addEventListener("click",()=>this.pick(void 0)),this.day.addEventListener("input",()=>this.pick({day:this.day.valueAsNumber})),this.time.addEventListener("input",()=>this.pick({minutes:this.time.valueAsNumber}));let r=Object.keys(ec);this.fill(t.querySelector(".seasons .set"),r.map(o=>[o,()=>this.pick({day:Lu(o,this.local().year,this.place().latitude)})]))}addTab(t,e,n){let s=this.makePanel(t,e),r=document.createElement("button");r.type="button",r.setAttribute("aria-controls",`panel-${t}`),r.setAttribute("aria-expanded","false");let o=document.createElement("span");return o.textContent=e,r.append(js(n),o),r.addEventListener("click",()=>{this.opened===t&&t==="systems"&&this.systems.paging?this.systems.showAll():this.openPanel(this.opened===t?void 0:t)}),this.bar.append(r),this.tabs.push({id:t,button:r,label:o,panel:s}),s.querySelector(".content")}tab=t=>this.tabs.find(e=>e.id===t);makePanel(t,e){let n=document.createElement("section");n.className="panel",n.id=`panel-${t}`,n.hidden=!0,n.setAttribute("aria-label",e);let s=document.createElement("header"),r=document.createElement("h2");r.textContent=e;let o=document.createElement("button");o.type="button",o.className="close",o.setAttribute("aria-label","Close"),o.append(js("close")),o.addEventListener("click",()=>this.closePanel()),s.append(r,o);let a=document.createElement("div");return a.className="content",n.append(s,a),n}openPanel(t){t==="sky"&&this.goOutside(),t==="systems"&&this.systems.paging&&this.systems.showAll(),this.opened=t,this.showPlaces(!1),t!=="room"&&(this.room=void 0),this.shadowRoot.querySelector("ha-card").classList.toggle("beside",t!==void 0);for(let e of this.shadowRoot.querySelectorAll(".panel"))e.hidden=e.id!==`panel-${t}`;for(let e of this.tabs)e.button.setAttribute("aria-expanded",String(e.id===t))}goOutside(){this.view==="3d"&&!this.inside||(this.view="3d",this.three?this.pickLevel(void 0):(this.inside=!1,this.render()))}showBack(t){this.back.hidden=!t,this.tab("systems").panel.querySelector("h2").hidden=t,t?this.back.focus({preventScroll:!0}):this.near&&this.three?.show("start"),this.near=!1}closePanel(){let{opened:t,room:e}=this;this.openPanel(void 0),(this.tabs.find(s=>s.id===t)?.button??this.stage.querySelector(`button[data-room="${e}"], [data-tap="${e}"]`)??this.stage.querySelector("canvas"))?.focus({preventScroll:!0})}showPlaces(t){this.places.hidden=!t,this.placesToggle.setAttribute("aria-expanded",String(t))}setConfig(t){if(t.view&&!tu.some(([,n])=>n===t.view))throw new Error('House Twin: "view" must be 3d, 2d or blueprint.');this.style.setProperty("--house-twin-height",t.height??"");let e=JSON.stringify([t.house,t.view]);if(e!==this.houseJson){this.houseJson=e,this.versionChecked=!1,this.house=void 0,this.problem="",this.items=[],this.lit=void 0,this.glows=ns,this.sensors=void 0,this.readings=new Map,this.view=t.view??"3d",this.floor=0,this.inside=!1;try{this.house=cd(t.house),this.items=this.itemsNow(),this.systems.set(lc(this.house,this.items)),this.lit=new fo(this.house),this.glows=this.glowsNow(),this.sensors=new To(this.house.links??{}),this.readings=this.readingsNow()}catch(n){this.problem=n.message}this.isConnected&&this.render()}}set hass(t){let e=JSON.stringify(this.place());this.lastHass=t,this.checkVersion(),JSON.stringify(this.place())!==e?this.refresh():this.refreshItems(),this.refreshGlows(),this.refreshReadings(),this.showNotes(),this.writeRoom()}place(){let{latitude:t=40,longitude:e=0,time_zone:n="UTC"}=this.lastHass?.config??{};return{latitude:t,longitude:e,time_zone:n}}local(){return this.picked??mo(new Date,this.place().time_zone)}moment(){return this.picked?Ru(this.picked,this.place().time_zone):new Date}sky(){return Xu(this.moment(),this.place(),wo(this.house.structure.outside.site))}itemsNow(){return pu(this.house,go(this.local()),t=>this.lastHass?.states[t]?.state==="on")}glowsNow(){return!this.lastHass||!this.lit?ns:{...this.lit.now(this.lastHass),lamps:xu(this.items,this.lastHass.states)}}refreshGlows(){let t=this.glowsNow(),e=({rooms:n,windows:s,lamps:r})=>JSON.stringify([[...n],[...s],[...r]]);e(t)!==e(this.glows)&&(this.glows=t,this.showGlows())}showGlows(){this.three?.setGlows(this.glows);let t=this.stage.querySelector("svg");t&&this.view==="2d"&&bu(t,this.glows)}readingsNow(){return this.lastHass&&this.sensors?this.sensors.now(this.lastHass):new Map}refreshReadings(){let t=this.readingsNow();JSON.stringify([...t])!==JSON.stringify([...this.readings])&&(this.readings=t,this.showReadings())}showReadings(){if(!this.house)return;let{floors:t}=this.house.structure,e=this.stage.querySelector("svg");e&&this.view==="2d"&&wu(e,t[this.floor],this.readings);let n=Ku(this.house.links??{},t,this.readings),s=a=>a.map(l=>{let c=document.createElement("dd");return c.textContent=l.text,c.setAttribute("aria-label",`${l.name} ${l.text}`),c}),[r,...o]=n;if(this.placesToggle.parentElement.hidden=!r,this.placesToggle.disabled=!o.length,o.length||this.showPlaces(!1),r){let a=document.createElement("b");a.textContent=r.readings.map(l=>l.text).join("  "),this.placesToggle.replaceChildren(r.place.name,a,...o.length?[js("down")]:[]),this.placesToggle.setAttribute("aria-label",[r.place.name,...r.readings.map(l=>`${l.name} ${l.text}`),...o.length?["more places"]:[]].join(", "))}this.places.replaceChildren(...o.map(({place:a,readings:l})=>{let c=document.createElement("div"),h=document.createElement("dt");return h.textContent=a.name,c.append(h,...s(l)),c}))}pick(t){this.picked=t&&{...this.local(),...t},this.refresh()}refresh(){!this.house||!this.isConnected||(this.writeWhen(),this.refreshItems(),this.three?.setSky(this.sky()))}refreshItems(){if(!this.house)return;let t=this.itemsNow(),e=tc(this.local(),this.place().latitude),n=t.map(r=>r.id).join()===this.items.map(r=>r.id).join();if(n&&e===this.look)return;this.items=t,this.look=e;let s=this.systems.set(lc(this.house,t));this.isConnected&&(this.three?this.three.setItems(t,e):n||this.render(),s&&this.showSystems())}showSystems(t){let{size:e}=this.systems.on,{button:n,label:s}=this.tab("systems");s.textContent=e?`Systems, ${e} on`:"Systems",n.classList.toggle("picked",!!e),this.three?.setSystems(this.systems.marks);let r=this.stage.querySelector("svg");r&&Mu(r,this.house.structure.floors[this.floor],this.systems.marks,t)}findItem(t){let e=this.house.structure.floors.findIndex(n=>n.id===t.floor);(this.view!=="3d"||this.inside)&&e!==this.floor&&this.pickLevel(e),this.near=!!this.three,this.three?this.three.focusOn(t.id):(this.zoom?.reset(),this.showSystems(t.id))}writeWhen(){let t=this.local(),e=this.moment(),n=this.place(),[s,r]=[Pu(t),Ql(t)],o=this.tab("sky");o.label.textContent=this.picked?`${s}, ${r}`:"Sky",o.button.classList.toggle("picked",!!this.picked),this.now.disabled=!this.picked,this.day.max=String(Cu(t.year));for(let[f,u,y]of[[this.day,t.day,s],[this.time,t.minutes,r]])f.value=String(u),f.setAttribute("aria-valuetext",y),f.nextElementSibling.textContent=y;let a=(Date.UTC(t.year,0,t.day,0,t.minutes)-e.getTime())/6e4,{rise:l,set:c}=qu(e,n,Math.round(a)),h=f=>Ql(mo(f,n.time_zone)),{moon:p}=this.sky(),d=l&&c?`Sunrise ${h(l)}, sunset ${h(c)}. `:"";this.skyPanel.querySelector("p").textContent=`${d}Moon ${Math.round(p.lit*100)}% lit, ${p.altitude>0?"up":"below the horizon"}.`}onVisible=()=>{!document.hidden&&!this.picked&&this.refresh()};onReturn=()=>{document.hidden||(this.versionChecked=!1,this.checkVersion(),this.onVisible())};async checkVersion(){if(!(this.versionChecked||!this.lastHass||!this.isConnected)){this.versionChecked=!0;try{let t=ad(import.meta.url,await this.lastHass.callWS({type:"lovelace/resources"}));t&&ld(t,sessionStorage,location)}catch(t){console.warn("House Twin: could not check for a new version",t)}}}connectedCallback(){this.versionChecked=!1,(this.house||this.problem)&&this.render(),this.checkVersion(),clearInterval(this.tick),this.tick=window.setInterval(this.onVisible,6e4),document.addEventListener("visibilitychange",this.onReturn)}disconnectedCallback(){this.clear(),clearInterval(this.tick),document.removeEventListener("visibilitychange",this.onReturn)}getCardSize(){return 9}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}clear(){this.opened==="room"&&this.openPanel(void 0),this.three?.dispose(),this.three=void 0,this.zoom?.dispose(),this.zoom=void 0,this.stage.replaceChildren()}render(){if(this.clear(),!this.house){this.openPanel(void 0),this.modes.parentElement.hidden=this.placesToggle.parentElement.hidden=this.bar.hidden=!0,this.stage.textContent=this.problem;return}let{floors:t}=this.house.structure;if(this.modes.parentElement.hidden=this.bar.hidden=!1,this.tab("systems").button.hidden=!this.house.items.some(e=>e.system),this.look=tc(this.local(),this.place().latitude),this.writeWhen(),this.fill(this.modes,tu.map(([e,n])=>[e,()=>this.setView(n)]),tu.findIndex(([,e])=>e===this.view)),this.tab("view").button.hidden=this.view!=="3d",this.view!=="3d"&&this.opened==="view"&&this.openPanel(void 0),this.fillLevels(),this.view!=="3d"){let e=t[this.floor],n=this.view==="2d"?vu(e,this.items):Eu(this.house,e,this.items);this.stage.append(n),this.zoom=new Ro(this.stage,n),this.notesText="",this.showNotes(),this.showGlows(),this.showReadings(),this.showSystems();return}this.fillSides(),this.showReadings();try{this.three=new Wl(this.stage,this.house,this.items,this.look,this.sky(),this.floorOpen(),e=>this.openRoom(e)),this.notesText="",this.showNotes(),this.showGlows(),this.showSystems()}catch(e){console.error("House Twin: 3D view failed",e),this.stage.textContent="This device could not start the 3D view. The 2D floor plan still works."}}floorOpen(){return this.inside?this.house.structure.floors[this.floor]:void 0}fillLevels(){let{floors:t}=this.house.structure,e=t.map((o,a)=>({text:od(o.name),name:o.name,i:a})).reverse(),n={text:"Outside",name:"Outside",i:void 0},s=this.view!=="3d"?e:[n,...e],r=this.view!=="3d"||this.inside?this.floor:void 0;this.fill(this.levels,s.map(({text:o,i:a})=>[o,()=>this.pickLevel(a)]),s.findIndex(o=>o.i===r)),s.forEach(({name:o},a)=>this.levels.children[a].setAttribute("aria-label",o))}pickLevel(t){if((this.opened==="room"||this.opened==="sky"&&t!==void 0)&&this.openPanel(void 0),this.inside=t!==void 0,this.floor=t??this.floor,!this.three)return this.render();this.three.openFloor(this.floorOpen()),this.fillLevels(),this.fillSides()}fillSides(){this.fill(this.choices,zp.filter(t=>!this.inside||t!=="sky").map(t=>[t[0].toUpperCase()+t.slice(1),()=>this.three?.show(t)]))}showNotes(){if(!this.house||!this.lastHass||!this.lit)return;let t=new Map;for(let{id:s}of this.house.structure.floors.flatMap(r=>r.rooms)){let r=this.readings.get(s)??[],o=this.lit.lightsIn(s,this.lastHass.states);!r.length&&!o.length||t.set(s,{text:r.map(a=>a.text).join("  "),spoken:r.map(a=>`${a.name} ${a.text}`).join(", "),lights:o.length,on:o.filter(a=>a.on).length})}let e=JSON.stringify([...t]);if(e===this.notesText)return;this.notesText=e,this.three?.setNotes(t);let n=this.stage.querySelector("svg");n&&this.view==="2d"&&Su(n,this.house.structure.floors[this.floor],t,s=>this.openRoom(s))}openRoom(t){this.room=t,this.roomText="",this.writeRoom(),this.openPanel("room"),this.roomPanel.parentElement.querySelector(".close")?.focus({preventScroll:!0})}writeRoom(){let t=this.room;if(!t||!this.lit||!this.lastHass)return;let e=this.lit.lightsIn(t,this.lastHass.states),n=JSON.stringify(e);if(n===this.roomText)return;this.roomText=n;let s=this.shadowRoot.activeElement?.dataset.light,r=this.house.structure.floors.flatMap(c=>c.rooms).find(c=>c.id===t)?.name??"",o=document.createElement("p");o.setAttribute("role","status");let a=e.map(c=>{let h=document.createElement(c.works?"button":"div");h.className="lamp-row";let p=document.createElement("span");p.textContent=c.name;let d=document.createElement("span");return d.className=c.on?"state on":"state",d.textContent=c.works?c.on?"On":"Off":"Not reachable",h.append(p,d),h instanceof HTMLButtonElement&&(h.type="button",h.dataset.light=c.id,h.setAttribute("role","switch"),h.setAttribute("aria-checked",String(c.on)),h.setAttribute("aria-label",c.name),h.addEventListener("click",async()=>{h.disabled=!0,o.textContent="";try{await this.lastHass.callService(c.id.split(".")[0],c.on?"turn_off":"turn_on",{entity_id:c.id})}catch(f){console.error("House Twin: could not switch",c.id,f),o.textContent=`${c.name} could not be switched.`}h.disabled=!1})),h}),l=this.roomPanel.parentElement;l.setAttribute("aria-label",`Lights in ${r}`),l.querySelector("h2").textContent=r,this.roomPanel.replaceChildren(...a,o),s&&this.roomPanel.querySelector(`[data-light="${s}"]`)?.focus({preventScroll:!0})}setView(t){t!==this.view&&(this.view=t,this.showPlaces(!1),this.opened==="sky"&&this.openPanel(void 0),this.render())}fill(t,e,n){t.replaceChildren(...e.map(([s,r],o)=>{let a=document.createElement("button");return a.type="button",a.textContent=s,n!==void 0&&a.setAttribute("aria-pressed",String(o===n)),a.addEventListener("click",r),a}))}};if(!customElements.get("house-twin-card")){customElements.define("house-twin-card",eu);let i=window;(i.customCards||=[]).push({type:"house-twin-card",name:"House Twin",description:"Shows a house in 3D and as a floor plan"}),console.info("House Twin 0.1.24")}
/*!
SunCalc (https://github.com/mourner/suncalc)
Copyright (c) 2026, Volodymyr Agafonkin
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are
permitted provided that the following conditions are met:

   1. Redistributions of source code must retain the above copyright notice, this list of
      conditions and the following disclaimer.

   2. Redistributions in binary form must reproduce the above copyright notice, this list
      of conditions and the following disclaimer in the documentation and/or other materials
      provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE
COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR
TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/*!
Star positions from d3-celestial (https://github.com/ofrohn/d3-celestial)
Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
