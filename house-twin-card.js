var bu=`:host {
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
.looks {
  margin-top: 16px;
}
.looks[hidden] {
  display: none;
}
.looks.walls {
  margin-top: 8px;
}
.looks button {
  flex: 1;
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
/* The plan is a blueprint, with its own colors in light and dark themes. */
.stage > svg.blueprint {
  --ink: #fff;
  --paper: #17436f;
  --soft: #a9c3de;
  background: var(--paper);
}
.drawing :is(rect, path, circle) {
  fill: none;
  stroke: var(--ink);
  stroke-width: 0.05;
}
.drawing :is(.bp-wall, .bp-room) {
  shape-rendering: crispEdges;
}
.drawing .bp-line {
  stroke-width: 0.16;
}
.drawing .bp-wall {
  fill: #8fadcc;
  stroke: none;
}
.drawing .bp-room {
  fill: var(--paper);
  stroke: none;
}
.drawing :is(.bp-thin, .bp-size, .bp-glass) {
  stroke: var(--soft);
}
.drawing .bp-glass {
  stroke: var(--ink);
}
.drawing .bp-solid {
  fill: var(--paper);
  stroke-width: 0.08;
}
.drawing .bp-jamb {
  stroke-width: 0.09;
}
.drawing .bp-outdoor {
  stroke: var(--soft);
  stroke-dasharray: 0.5 0.3;
}
.drawing .bp-under {
  stroke-dasharray: 0.3 0.2;
}
.drawing .bp-frame {
  stroke-width: 0.12;
}
.drawing .bp-ruler {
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
.drawing .window {
  fill: var(--paper);
}
.drawing .lamp {
  fill: var(--paper);
  stroke: var(--soft);
  stroke-width: 0.08;
}
.reading {
  font-weight: 600;
}
`;var cm=({from:i,to:t},e)=>i&&t&&i>t?e>=i||e<=t:(!i||e>=i)&&(!t||e<=t);function hm(i,t,e){return!i||cm(i,t)&&(!i.switch||e(i.switch))}function Mu(i,t,e){let n=new Map(i.structure.floors.flatMap(s=>s.rooms.map(r=>[r.id,{r,floor:s.id}])));return i.items.flatMap(s=>{let r=n.get(s.on);if(!r||!s.spots?.length||!hm(s.show,t,e))return[];let[o,a]=r.r.rect;return[{...s,floor:r.floor,outdoor:r.r.kind==="outdoor",spots:s.spots.map(([l,c])=>[o+l,a+c])}]})}var go=i=>!i.outdoor&&i.type!=="utility_box",ss=i=>i.spots.map(([t,e])=>go(i)?[t+(i.size?.width??0)/2,e+(i.size?.depth??0)/2]:[t,e]),um=["spotlight","ceiling_light","string_lights","radio","scale"],Su=({type:i,entities:t})=>um.includes(i)||!!t?.length;function ec(i,t){return t.filter(e=>e.floor===i.id&&Su(e)).map(({id:e,spots:n,size:s})=>({id:e,at:n.map(([r,o])=>[r+(s?.width??0)/2,o+(s?.depth??0)/2])}))}function wu(i,t){let e=i.rooms.filter(s=>s.kind==="room"&&s.name).map(s=>s.label??s.rect),n=([s,r,o,a])=>e.some(([l,c,h,d])=>Math.abs(s+o/2-l-h/2)<o/2+2&&Math.abs(r+a/2-c-d/2)<a/2+.9);return t.filter(s=>s.floor===i.id&&go(s)&&!Su(s)&&s.size?.width&&s.size.depth).filter(({size:s})=>(s.bottom??0)<1&&(s.height??1)>.1).flatMap(s=>{let{width:r,depth:o}=s.size;return s.spots.map(([a,l])=>{let c=[a,l,r,o];return{name:Math.min(r,o)<1.3||r*o<4||n(c)?"":s.name,rect:c}})})}function nc({areas:i={}},{entities:t={},devices:e={}},n){let s=new Map;for(let[r,o]of Object.entries(t)){if(!o||!r.startsWith(`${n}.`))continue;let a=o.area_id??(o.device_id?e[o.device_id]?.area_id:void 0);a&&s.set(a,[...s.get(a)??[],r])}return new Map(Object.entries(i).map(([r,o])=>[r,s.get(o)??[]]))}function dm(i,t){let{add:e={},ignore:n=[]}=i.lights??{},s=nc(i,t,"light");for(let[r,o]of Object.entries(e))s.set(r,[...s.get(r)??[],...o]);return new Map([...s].map(([r,o])=>[r,[...new Set(o)].filter(a=>!n.includes(a))]))}var Ni=({level:i,accent:t})=>(.35+.65*Math.sqrt(i))*(t?.08:1),fm=[255,190,120];function Tu(i){let t=0,e=0,n=[0,0,0];for(let s of i){if(s?.state!=="on")continue;let{brightness:r,rgb_color:o}=s.attributes??{},a=typeof r=="number"?Math.min(1,Math.max(.01,r/255)):1,l=Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)?o:fm;t=Math.max(t,a),e+=a,l.forEach((c,h)=>n[h]+=c*a)}return e?{level:t,color:n.map(s=>Math.round(s/e))}:void 0}function pm(i,t,e=[]){let n=o=>Tu(i.filter(a=>e.includes(a)===o).map(a=>t[a])),s=n(!1);if(s)return s;let r=n(!0);return r&&{...r,accent:!0}}function mm(i,t,e){let n=(i.a+i.b)/2,s=.5,o={front:[n,s],recess:[n,t.hallY+s],recess_side:[t.recessX+s,n],left:[s,n],right:[t.W-s,n],back:[n,(i.level==="second"?t.back2:t.back1)-s]}[i.wall];if(!o)return;let a;for(let l of e.find(c=>c.id===i.level)?.rooms??[]){if(l.kind!=="room")continue;let[c,h,d,f]=l.rect,p=Math.hypot(Math.max(c-o[0],0,o[0]-c-d),Math.max(h-o[1],0,o[1]-h-f));(!a||p<a.far)&&(a={id:l.id,far:p})}return a?.id}var rs={rooms:new Map,windows:new Map,lamps:new Map};function Eu(i,t){return new Map(i.flatMap(({id:e,entities:n})=>{let s=Tu((n??[]).map(r=>t[r]));return s?[[e,s]]:[]}))}var _o=class{rooms;links;lights=new Map;entities;devices;constructor(t){let{outside:e,floors:n}=t.structure;this.links=t.links??{},this.rooms=e.openings.flatMap(s=>{let r=mm(s,e,n);return r?[[s.id,r]]:[]})}now({entities:t,devices:e,states:n}){(!this.lights.size||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.lights=dm(this.links,{entities:t,devices:e}));let s=new Map;for(let[o,a]of this.lights){let l=pm(a,n,this.links.lights?.accent);l&&s.set(o,l)}let r=new Map(this.rooms.flatMap(([o,a])=>s.has(a)?[[o,s.get(a)]]:[]));return{rooms:s,windows:r}}lightsIn(t,e){return(this.lights.get(t)??[]).filter(n=>e[n]&&!this.entities?.[n]?.hidden).map(n=>{let{state:s,attributes:r}=e[n],o=s==="on"||s==="off";return{id:n,name:String(r?.friendly_name??n),on:s==="on",works:o}})}};var fi="http://www.w3.org/2000/svg",ic=new WeakMap,sc=.2;function xo(i,t,e){let n=i.split(" "),s={lines:[i],size:0};for(let r=1;r<=Math.min(3,n.length);r++){let o=i.length/r,a=[""];for(let h of n){let d=a[a.length-1];d&&a.length<r&&(d+" "+h).length>o+1?a.push(h):a[a.length-1]=d?d+" "+h:h}let l=Math.max(...a.map(h=>h.length)),c=Math.min(1.1,t*.9/(l*.56),e*.9/(a.length*1.15));c>s.size+.01&&(s={lines:a,size:c})}return s}function Au(i){let t=[];for(let{rect:e,open:n}of i.openings){if(!n)continue;let[s,r,o,a]=e;for(let{rect:l,kind:c}of i.rooms){if(c!=="under")continue;let[h,d,f,p]=[Math.max(s,l[0]),Math.min(s+o,l[0]+l[2]),Math.max(r,l[1]),Math.min(r+a,l[1]+l[3])];o>a&&d>h&&p>f-.01&&t.push([h,r,d-h,a]),a>o&&p>f&&d>h-.01&&t.push([s,f,o,p-f])}}return t}function Ru(i,{windows:t,lamps:e}){let n=(s,r,o)=>{s.classList.toggle("lit",!!r),s.style.fill=r?`color-mix(in srgb, rgb(${r.color.join(" ")}) ${Math.round(20+80*Ni(r))}%, ${o})`:""};for(let s of i.querySelectorAll(".window"))n(s,t.get(s.dataset.opening??""),"#17436f");for(let s of i.querySelectorAll(".lamp"))n(s,e.get(s.dataset.item??""),"#17436f")}function Cu(i,t,e,n){if(i.querySelector(".marks")?.remove(),i.classList.toggle("faded",!!e.length),!e.length)return;let s=document.createElementNS(fi,"g");s.setAttribute("class","marks");let r=e.filter(({item:f})=>f.floor===t.id).sort((f,p)=>+(p.item.id===n)-+(f.item.id===n)).map(({item:f,color:p})=>({item:f,color:p,at:f.type==="overhead_line"?[f.spots[0]]:ss(f)})),o=.5,a=1.25,{x:l,width:c}=i.viewBox.baseVal,h=r.flatMap(({at:f})=>f.map(([p,u])=>[p-o,-u-o,2*o,2*o])),d=[];for(let{item:f,color:p,at:u}of r){for(let[S,_]of u){let M=document.createElementNS(fi,"circle");for(let[P,I]of Object.entries({class:"mark",cx:S,cy:-_,r:f.id===n?o*1.6:o}))M.setAttribute(P,String(I));M.style.fill=p,s.append(M)}let[y,g]=u[0],m=f.name.length*a*.55+.3,v=a*1.2,b=[[y+o+.2,-g-v/2],[y-o-.2-m,-g-v/2],[y-m/2,-g+o+.1],[y-m/2,-g-o-.1-v]].find(([S,_])=>S>=l&&S+m<=l+c&&h.every(([M,P,I,z])=>S>M+I||S+m<M||_>P+z||_+v<P));if(!b)continue;h.push([...b,m,v]);let T=document.createElementNS(fi,"text");for(let[S,_]of Object.entries({class:"mark-name",x:b[0]+m/2,y:b[1]+v*.76,"font-size":a}))T.setAttribute(S,String(_));T.textContent=f.name,d.push(T)}s.append(...d),i.append(s)}function Pu(i,t,e,n){let s=i.querySelector(".taps");s||(s=document.createElementNS(fi,"g"),s.setAttribute("class","taps"),i.insertBefore(s,i.querySelector(".marks")));for(let{id:r,name:o,rect:a}of t.rooms){let l=s.querySelector(`[data-tap="${CSS.escape(r)}"]`),c=e.get(r);if(!c?.lights){l?.remove();continue}if(!l){let[h,d,f,p]=a,u=Math.min(f,p)<6?.24:.42,g=t.rooms.some(({kind:w,rect:[b,T,S,_]})=>w==="inset"&&b<h+1&&b+S>h&&T<d+p&&T+_>d+p-1)?h+f-2*u:h+2*u;l=document.createElementNS(fi,"g");let m=document.createElementNS(fi,"rect");for(let[w,b]of Object.entries({x:h,y:-(d+p),width:f,height:p}))m.setAttribute(w,String(b));let v=document.createElementNS(fi,"circle");for(let[w,b]of Object.entries({cx:g,cy:-(d+p)+2*u,r:u}))v.setAttribute(w,String(b));for(let[w,b]of Object.entries({"data-tap":r,role:"button",tabindex:0}))l.setAttribute(w,String(b));l.append(m,v),l.addEventListener("click",()=>n(r)),l.addEventListener("keydown",w=>{w.key!=="Enter"&&w.key!==" "||(w.preventDefault(),n(r))}),s.append(l)}l.setAttribute("class",c.on?"tap on":"tap"),l.setAttribute("aria-label",[o,c.spoken,`${c.on} of ${c.lights} lights on`].filter(Boolean).join(", "))}}function Iu(i,t,e){for(let s of i.querySelectorAll(".reading"))s.remove();let n=[];for(let{room:s,rect:r,name:o,nameHeight:a,sizes:l,sizesHeight:c}of ic.get(i)??[]){let h=e.get(s),[d,f,p,u]=r,y=h?.map(P=>P.text).join("  ")??"",g=Math.min(1.7,p*.9/(y.length*.56||1)),m=Math.min(p,u)<6?u-Math.min(1.2,u*.2):u*.95,v=P=>Math.min(g,Math.max(.5,(m-P)/1.15)),w=!h||v(a+c)>g*.7,b=h?v(a+(w?c:0)):0,T=-(a+(w?c:0)+b*1.15)/2,S=(P,I)=>{P.setAttribute("transform",`translate(${d+p/2} ${T-(f+u/2)})`),T+=I};if(S(o,a),l.style.display=w?"":"none",w&&S(l,c),!h)continue;let _=document.createElementNS(fi,"text");_.setAttribute("class","bp-text reading"),_.setAttribute("font-size",b.toFixed(3)),_.setAttribute("y",String(b*.925)),_.textContent=y,S(_,0),l.after(_);let M=t.rooms.find(P=>P.id===s)?.name;n.push([M,...h.map(P=>`${P.name} ${P.text}`)].filter(Boolean).join(" "))}i.setAttribute("aria-label",[`Floor plan, ${t.name}`,...n].join(". "))}var rc="http://www.w3.org/2000/svg";function oc(i,t=!1){let e=t?Math.round(i*16):Math.round(i)*16,n=Math.floor(e/192),s=e-n*192,[r,o]=[s%16,16];for(;r&&r%2===0;)[r,o]=[r/2,o/2];return`${n}'-${Math.floor(s/16)}${r?` ${r}/${o}`:""}"`}var ac=i=>({text:`~${oc(i*12)}`,measured:!1});function tr(i,t){let e=i.measured?.[t];if(e===void 0)return ac(i.rect[t==="width"?2:3]);let n=i.measured.approximate?.includes(t);return{text:`${n?"about ":""}${oc(e,!n)}`,measured:!0}}var Ui=i=>i.rooms.filter(t=>t.kind==="room"),Lu=(i,t)=>i.stairs.some(e=>e.id===t.id);function gm(i){let e=i.rooms.filter(n=>n.name&&n.kind!=="outdoor"&&!Lu(i,n)).flatMap(n=>[tr(n,"width"),tr(n,"depth")]);return{measured:e.filter(n=>n.measured).length,all:e.length}}function _m(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front"?-1:1,r=l=>s<0?-l[e]:l[e]+l[e+2],o=Ui(i),a=l=>o.some(({rect:c})=>r(c)>r(l)+.01&&c[n]<l[n]+l[n+2]-.01&&c[n]+c[n+2]>l[n]+.01);return o.filter(l=>!a(l.rect)).map(l=>({from:l.rect[n],to:l.rect[n]+l.rect[n+2],size:tr(l,n?"depth":"width")})).sort((l,c)=>l.from-c.from)}function Du(i){let t=Ui(i).map(r=>r.rect),e=i.wall,n=Math.min(...t.map(r=>r[0]))-e,s=Math.min(...t.map(r=>r[1]))-e;return[n,s,Math.max(...t.map(r=>r[0]+r[2]))+e-n,Math.max(...t.map(r=>r[1]+r[3]))+e-s]}function xm(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front",r=Ui(i),o=i.openings.filter(({rect:c,open:h})=>{if(h||c[e+2]>c[n+2])return!1;let d=c[n]+c[n+2]/2,f=p=>s?p[e]<c[e]-.01:p[e]+p[e+2]>c[e]+c[e+2]+.01;return!r.some(({rect:p})=>p[n]<d&&d<p[n]+p[n+2]&&f(p))}).map(({rect:c})=>[c[n],c[n]+c[n+2]]).sort((c,h)=>c[0]-h[0]);if(!o.length)return[];let a=Du(i),l=[a[n],...o.flat(),a[n]+a[n+2]];return l.slice(1).flatMap((c,h)=>c-l[h]>.01?[{from:l[h],to:c,size:ac(c-l[h])}]:[])}function ym(i,[t,e,n,s]){let[r,o]=[t,t+n];for(let{rect:a}of i.built_in)a[1]>e+s/2+1.5||a[1]+a[3]<e+s/2-1.5||a[0]>=o||a[0]+a[2]<=r||(a[0]>t+n/2?o=a[0]:a[0]+a[2]<t+n/2&&(r=a[0]+a[2]));return[r,e,o-r,s]}var vm=1.4,bm=.36,Mm=(i,t)=>i.length*t*.54;function Nu(i,t,e){let n=document.createElementNS(rc,"svg"),s=document.createElementNS(rc,"g");s.setAttribute("class","drawing"),n.append(s);let r=(C,O,V=s)=>{let K=document.createElementNS(rc,C);for(let[X,j]of Object.entries(O))K.setAttribute(X,String(j));return V.append(K),K},o=([C,O,V,K],X,j=0)=>r("rect",{class:X,x:C-j,y:-(O+K)-j,width:V+2*j,height:K+2*j}),a=(C,O,V,K,X)=>r("path",{class:X,d:`M${C} ${-O}L${V} ${-K}`}),l=(C,O,V,K,X="",j=0,J=s)=>{let ct={transform:`translate(${C} ${-O}) rotate(${j})`,y:V*.35},yt=r("text",{class:`bp-text ${X}`,"font-size":V.toFixed(3),...ct},J);for(let vt of K){let kt=r("tspan",typeof vt=="string"?{}:{class:vt.measured?"bp-measured":"bp-estimated"},yt);kt.textContent=typeof vt=="string"?vt:vt.text}},c=t.rooms.filter(C=>C.kind==="outdoor"),h=t.rooms.filter(C=>C.kind==="inset");for(let C of c)o(C.rect,"bp-outdoor");for(let C of Ui(t))o(C.rect,"bp-line",t.wall);for(let C of Ui(t))o(C.rect,"bp-wall",t.wall);for(let C of Ui(t))o(C.rect,"bp-line");for(let C of Ui(t))o(C.rect,"bp-room");for(let C of h)o(C.rect,"bp-line",sc),o(C.rect,"bp-wall",sc),o(C.rect,"bp-line"),o(C.rect,"bp-room");for(let C of t.stairs){let[O,V,K,X]=C.rect;o(C.rect,"bp-thin");for(let j=1;j<C.steps;j++)C.along==="x"?a(O+K*j/C.steps,V,O+K*j/C.steps,V+X,"bp-thin"):a(O,V+X*j/C.steps,O+K,V+X*j/C.steps,"bp-thin")}for(let C of t.rooms)C.kind==="under"&&o(C.rect,"bp-under");for(let C of t.openings)C.open&&o(C.rect,"bp-room");for(let C of Au(t))o(C,"bp-wall");for(let{id:C,rect:O,open:V,kind:K}of t.openings){if(V)continue;let[X,j,J,ct]=O;if(o(O,"bp-room"),K==="window")o(O,"window").setAttribute("data-opening",C),J>ct?a(X,j+ct/2,X+J,j+ct/2,"bp-glass"):a(X+J/2,j,X+J/2,j+ct,"bp-glass");else if(J>ct)for(let yt of[X,X+J])a(yt,j,yt,j+ct,"bp-jamb");else for(let yt of[j,j+ct])a(X,yt,X+J,yt,"bp-jamb")}for(let C of t.built_in){let[O,V,K,X]=C.rect;o(C.rect,"bp-solid"),a(O,V,O+K,V+X,"bp-thin"),a(O,V+X,O+K,V,"bp-thin")}for(let{name:C,rect:O}of wu(t,e).filter(V=>Math.max(V.rect[2],V.rect[3])>=2)){let[V,K,X,j]=O;if(o(O,"bp-thin"),!C)continue;let J=j>X*1.5,{lines:ct,size:yt}=J?xo(C,j,X):xo(C,X,j),vt=Math.min(yt,.7);ct.forEach((kt,lt)=>{let k=(lt-(ct.length-1)/2)*vt*1.15;l(V+X/2+(J?k:0),K+j/2-(J?0:k),vt,[kt],"bp-soft",J?-90:0)})}for(let C of ec(t,e))for(let[O,V]of C.at)r("circle",{class:"lamp",cx:O,cy:-V,r:.32}).setAttribute("data-item",C.id);for(let C of i.structure.flights??[]){let O=C.from===t.id;if(!O&&C.to!==t.id)continue;let V=C.toward[0]===(O?"+":"-")?1:-1,K=C.toward[1]==="x",X=t.stairs.find(({rect:[Et,Pt,Lt,st]})=>{let[_t,wt]=[C.rect[0]+C.rect[2]/2,C.rect[1]+C.rect[3]/2];return Et<=_t&&_t<=Et+Lt&&Pt<=wt&&wt<=Pt+st});if(!X)continue;let[j,J,ct,yt]=O?C.rect:X.rect,[vt,kt]=K?[j,ct]:[J,yt],lt=K?J+yt*.84:j+ct*.84,k=t.rooms.filter(Et=>Et.kind==="under").map(Et=>Et.rect),tt=K?0:1,gt=V>0?Math.min(vt+kt,...k.map(Et=>Et[tt])):Math.max(vt,...k.map(Et=>Et[tt]+Et[tt+2])),[ht,xt]=V>0?[vt+1.6,gt-.4]:[vt+kt-1.6,gt+.4],Ft=(Et,Pt=0)=>K?[Et,lt+Pt]:[lt+Pt,Et];a(...Ft(ht),...Ft(xt),"bp-jamb");for(let Et of[.25,-.25])a(...Ft(xt-V*.45,Et),...Ft(xt),"bp-jamb");l(...Ft(ht-V*.75),.6,[O?"UP":"DN"])}let d=[];for(let C of t.rooms){let O=ym(t,C.label??C.rect),[,,V,K]=O,X=!C.name||Lu(t,C),[j,J]=[tr(C,"width"),tr(C,"depth")],ct=[[j," x ",J]],yt=[[j," x"],[J]],vt=Lt=>Math.max(...Lt.map(st=>st.map(_t=>typeof _t=="string"?_t:_t.text).join("").length)),kt=Lt=>Math.min(.8,V*.92/(vt(Lt)*.54),K*.5/(Lt.length*1.2)),lt=X?[]:kt(yt)>kt(ct)+.01?yt:ct,k=lt.length?kt(lt):0,tt=C.measured?.ceiling;if(tt!==void 0&&lt.length&&K>4){let Lt=C.measured.approximate?.includes("ceiling"),st={text:`${Lt?"about ":""}${oc(tt,!Lt)}`,measured:!0};lt.length>1?lt.push(["Ceiling"],[st]):lt.push(["Ceiling ",st])}let gt=Math.min(k,V*.92/((lt.length?vt(lt):1)*.54)),{lines:ht,size:xt}=xo(C.name,V,K-lt.length*gt*1.2),Ft=r("g",{}),Et=r("g",{});C.name&&ht.forEach((Lt,st)=>l(0,-(st+.5)*xt*1.15,xt,[Lt],"bp-name",0,Ft)),lt.forEach((Lt,st)=>l(0,-(st+.5)*gt*1.2,gt,Lt,"",0,Et));let Pt={nameHeight:C.name?ht.length*xt*1.15:0,sizesHeight:lt.length*gt*1.2};d.push({room:C.id,rect:O,name:Ft,sizes:Et,...Pt})}ic.set(n,d);let f=Du(t),p=[f,...c.map(C=>C.rect),...t.stairs.map(C=>C.rect)],u=ec(t,e).flatMap(C=>C.at),y={left:Math.min(...p.map(C=>C[0])),right:Math.max(...p.map(C=>C[0]+C[2])),front:Math.min(...p.map(C=>C[1]),...u.map(([,C])=>C)),back:Math.max(...p.map(C=>C[1]+C[3]),...u.map(([,C])=>C))};for(let C of["left","right","front","back"]){let O=C==="left"||C==="right",V=C==="left"||C==="front"?-1:1,K=O?1:0,X={from:f[K],to:f[K]+f[K+2]},j=[xm(t,C),O?_m(t,C):[]];V<0&&j.push([{...X,size:ac(X.to-X.from)}]);for(let J of j){if(!J.length)continue;y[C]+=V*vm;let ct=y[C],yt=(vt,kt=0)=>O?[ct+kt,vt]:[vt,ct+kt];for(let{from:vt,to:kt,size:lt}of J){a(...yt(vt),...yt(kt),"bp-size");for(let tt of[vt,kt])a(...yt(tt,-.3),...yt(tt,.3),"bp-size"),a(...O?[ct-.17,tt-.17,ct+.17,tt+.17]:[tt-.17,ct-.17,tt+.17,ct+.17],"bp-jamb");let k=Math.min(.72,.72*(kt-vt)*.96/Mm(lt.text,.72));k>=bm&&l(...O?yt((vt+kt)/2,-.55):yt((vt+kt)/2,.55),k,[lt],"",O?-90:0)}}}let{measured:g,all:m}=gm(t),[v,w,b,T]=[Math.max(y.right+1,...u.map(([C])=>C+.8)),y.front,9.4,13.2];o([v,w,b,T],"bp-frame");let S=(C,O,V,K="")=>l(v+.6,w+C,O,V,`bp-start ${K}`);S(12,Math.min(1.2,(b-1.2)/(t.name.length*.58)),[t.name],"bp-name"),a(v,w+11,v+b,w+11,"bp-thin"),S(10.1,.75,[{text:"Green: measured",measured:!0}]),S(9,.75,[{text:"~ Orange: estimated",measured:!1}]),S(7.9,.75,[`${g} of ${m} measured`]),a(v,w+7.1,v+b,w+7.1,"bp-thin");for(let[C,O]of[!0,!1].entries())o([v+.8+C*2.5,w+1.6,2.5,.35],O?"bp-ruler":"bp-thin");for(let C of[0,5])l(v+.8+C,w+.95,.6,[C?"5 ft":"0"]);let _=-(((i.structure.outside.site.faces??180)+180)%360),M=r("g",{transform:`translate(${v+2.4} ${-(w+4.6)}) rotate(${_})`});r("circle",{class:"bp-size",r:1.5},M),r("path",{class:"bp-ruler",d:"M0 -1.4L0.6 0.9L0 0.45L-0.6 0.9Z"},M),l(v+4.5,w+4.6,.75,["North"],"bp-start");let[P,I]=[y.left-1.1,v+b+.3],[z,H]=[y.front-.6,y.back+1.2];return n.setAttribute("class","blueprint"),n.setAttribute("viewBox",`${P} ${-H} ${I-P} ${H-z}`),n.setAttribute("role","group"),n.setAttribute("aria-label",`Floor plan, ${t.name}`),n}var Sm={rotate:"M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z",systems:"M22,14H20V16H14V13H16V11H14V6A2,2 0 0,0 12,4H4V2H2V10H4V8H10V11H8V13H10V18A2,2 0 0,0 12,20H20V22H22",sky:"M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",down:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",back:"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z"};function er(i){let t="http://www.w3.org/2000/svg",e=document.createElementNS(t,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("class","icon"),e.setAttribute("aria-hidden","true");let n=document.createElementNS(t,"path");return n.setAttribute("d",Sm[i]),e.append(n),e}var Uu=new Map;function yo(i,t){let e=Uu.get(t);if(!e){let s="numeric";e=new Intl.DateTimeFormat("en-US",{timeZone:t,year:s,month:s,day:s,hour:s,minute:s,hourCycle:"h23"}),Uu.set(t,e)}let n=Object.fromEntries(e.formatToParts(i).map(s=>[s.type,Number(s.value)]));return{year:n.year,day:(Date.UTC(n.year,n.month-1,n.day)-Date.UTC(n.year,0,0))/864e5,minutes:n.hour*60+n.minute}}var os=i=>Date.UTC(i.year,0,i.day,0,i.minutes);function Ou(i,t){let e=os(i);for(let n=0;n<2;n++)e+=os(i)-os(yo(new Date(e),t));return new Date(e)}var Fu=i=>(Date.UTC(i+1,0,1)-Date.UTC(i,0,1))/864e5,vo=i=>new Date(os(i)).toISOString().slice(5,10),Bu=i=>new Date(os(i)).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"}),lc=i=>new Date(os(i)).toLocaleTimeString("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"});var nr=["#7d3036","#54262b","#9c4a3a"],wm=[["01-01",{grass:"#a69c6d",trees:{amount:0,colors:nr},shrubs:{amount:.4,colors:nr}}],["03-10",{grass:"#8d9a5b",trees:{amount:.22,colors:["#a7b85e","#8ba04c","#c3cc7c"]},shrubs:{amount:.15,colors:["#93ab58","#7b9249","#b0c072"]}}],["04-10",{grass:"#729a4c",trees:{amount:.8,colors:["#82aa49","#668f3c","#a0c163"]},shrubs:{amount:.75,colors:["#7da24b","#5f8439","#9cbb63"]}}],["05-25",{grass:"#74955a",trees:{amount:1,colors:["#5f8a3c","#476d2e","#7ba34f"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#e6e9cf","#f6ece2","#fbf7ee"]}],["07-01",{grass:"#7c9160",trees:{amount:1,colors:["#557f38","#3f622b","#6f9549"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#f6ece2","#f0bfc6","#cf7488"]}],["08-25",{grass:"#8a9560",trees:{amount:1,colors:["#66823a","#4c652d","#88964a"]},shrubs:{amount:1,colors:["#66793c","#4d5f2f","#86904c"]},blooms:["#cf7488","#b9596c","#c79a80"]}],["10-08",{grass:"#84945a",trees:{amount:.9,colors:["#cf8a2f","#a8552a","#dcb045"]},shrubs:{amount:1,colors:["#96403a","#6b2c33","#bd6a3c"]},blooms:["#c79a80","#a98465","#b89a78"]}],["11-08",{grass:"#93945f",trees:{amount:.25,colors:["#a5662f","#7d4a2a","#b98a45"]},shrubs:{amount:.8,colors:nr},blooms:["#a98465","#94745a","#a08a6c"]}],["12-01",{grass:"#a69c6d",trees:{amount:0,colors:nr},shrubs:{amount:.5,colors:nr}}]],zu=(i,t)=>t<0?{...i,day:(i.day+182-1)%365+1}:i;function cc(i,t){let e=vo(zu(i,t));return wm.filter(([n])=>n<=e).at(-1)[1]}var hc={Spring:115,Summer:196,Fall:293,Winter:15},ku=(i,t,e)=>zu({year:t,day:hc[i],minutes:0},e).day;var{PI:$n,sin:ne,cos:ae,tan:So,asin:wo,atan2:ls,acos:Vu,sqrt:Tm,abs:uc,round:Hu,floor:Em}=Math,de=$n/180,sr=1e3*60*60*24,Wu=2440588,ir=2451545,Am=6378.14;function bo(i){return new Date((i+.5-Wu)*sr)}function rr(i){return i.valueOf()/sr-.5+Wu-ir}function Rm(i){let t=2e3+i/365.2425,e;return t<1920?(e=t-1900,-2.79+e*(1.494119+e*(-.0598939+e*(.0061966-e*197e-6)))):t<1941?(e=t-1920,21.2+e*(.84493+e*(-.0761+e*.0020936))):t<1961?(e=t-1950,29.07+e*(.407+e*(-1/233+e/2547))):t<1986?(e=t-1975,45.45+e*(1.067+e*(-1/260-e/718))):t<2005?(e=t-2e3,63.86+e*(.3345+e*(-.060374+e*(.0017275+e*(651814e-9+e*2373599e-11))))):t<2050?(e=t-2e3,62.92+e*(.32217+e*.005589)):(e=(t-1820)/100,-20+32*e*e-.5628*(2150-t))}function Jn(i){return i+Rm(i)/86400}function Xu(i,t,e){return(ls(ne(i),ae(i)*ne(t)-So(e)*ae(t))/de+540)%360}function fc(i,t,e){return wo(ne(t)*ne(e)+ae(t)*ae(e)*ae(i))}function To(i,t){return de*(280.46061837+360.98564736629*i)-t}function qu(i){return i<0&&(i=0),2967e-7/So(i+.00312536/(i+.08901179))}function pi(i){let t=i/36525,e=de*(280.46646+t*(36000.76983+t*3032e-7)),n=de*(357.52911+t*(35999.05029-t*1537e-7)),s=ne(n),r=ae(n),o=de*((1.914602-t*(.004817+t*14e-6))*s+(.019993-101e-6*t)*2*s*r+289e-6*s*(3-4*s*s)),a=de*(125.04-1934.136*t),l=e+o-de*(.00569+.00478*ne(a)),c=de*(23.439291-t*(.0130042+t*(16e-8-t*504e-9)))+de*.00256*ae(a);return{ra:ls(ae(c)*ne(l),ae(l)),dec:wo(ne(c)*ne(l)),lon:l}}function Yu(i,t,e){let n=de*-e,s=de*t,r=rr(i),o=pi(Jn(r)),a=To(r,n)-o.ra,l=fc(a,s,o.dec);return{azimuth:Xu(a,s,o.dec),altitude:(l+qu(l))/de}}var Gu=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];var Cm=9e-4;function Pm(i){return-2.076*Tm(i)/60}function Im(i){return i-2*$n*Hu(i/(2*$n))}function dc(i,t){for(let e=0;e<3;e++){let n=Im(To(i,t)-pi(Jn(i)).ra);i-=n/(2*$n)}return i}function Mo(i,t,e,n,s,r,o,a,l){let c=ne(i),h=n<s;if(!((n-c)*(s-c)<=0))return NaN;let d=(c-ne(a)*ne(l))/(ae(a)*ae(l)),f=d<=-1?$n:d>=1?0:Vu(d),p=r+(h?-f:f)/(2*$n),u=e-t;for(;;){let y=pi(Jn(p)),g=To(p,o)-y.ra,m=ae(a)*ae(y.dec),v=ne(a)*ne(y.dec)+m*ae(g)-c;v<0===h?t=p:e=p;let w=v/(2*$n*m*ne(g));if(p+w>t&&p+w<e&&uc(w)<=uc(u)/2){if(u=w,p+=w,uc(w)<1e-5)return p}else if(u=(e-t)/2,p=t+u,e-t<1e-8)return p}}function Zu(i,t){let e=t*6e4;return Em((i.valueOf()+e)/sr)*sr-e}function Lm(i,t,e){let n=e===void 0?i.valueOf():Zu(i,e)+sr/2,s=Cm+t/(2*$n);return dc(Hu(rr(n)-s)+s,t)}function Ku(i,t,e,n=0,s){let r=de*-e,o=de*t,a=Pm(n),l=Lm(i,r,s),c=pi(Jn(l)).dec,h=ae(o-c),d=-ae(o+pi(Jn(l-.5)).dec),f=-ae(o+pi(Jn(l+.5)).dec),p=s===void 0?l-.5:rr(Zu(i,s)),u=p+1,y=p<l-.5,g=u>l+.5,m=y?dc(l-1,r):g?dc(l+1,r):l,v=m===l?c:pi(Jn(m)).dec,w=ae(o-v),b={solarNoon:bo(l+ir),nadir:bo((g&&m-.5<u?m:l)-.5+ir)};for(let[T,S,_]of Gu){let M=(T+a)*de,P=Mo(M,l-.5,l,d,h,l,r,o,c),I=Mo(M,l,l+.5,h,f,l,r,o,c);g&&!(P>=p)&&(P=Mo(M,l+.5,m,f,w,m,r,o,v)),y&&!(I<u)&&(I=Mo(M,m,l-.5,w,d,m,r,o,v)),b[S]=P>=p&&P<u?bo(P+ir):null,b[_]=I>=p&&I<u?bo(I+ir):null}if(b.sunrise===null&&b.sunset===null){let T=fc(0,o,c),S=(Gu[0][0]+a)*de;b.alwaysUp=T>S,b.alwaysDown=T<=S}return b}function Dm(i){let t=de*(125.04452-1934.136261*i),e=de*(280.4665+36000.7698*i),n=de*(218.3165+481267.8813*i),s=(-17.2*ne(t)-1.32*ne(2*e)-.23*ne(2*n)+.21*ne(2*t))/3600,r=(9.2*ae(t)+.57*ae(2*e)+.1*ae(2*n)-.09*ae(2*t))/3600,o=23.439291-i*(.0130042+i*(16e-8-i*504e-9));return{dpsi:s,eps:de*(o+r)}}var Oi=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]),as=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function Ju(i){let t=i/36525,e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194e3))),n=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),s=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),r=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),o=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),a=119.75+131.849*t,l=53.09+479264.29*t,c=313.45+481266.484*t,h=1-t*(.002516+t*74e-7),d=de*n,f=de*s,p=de*r,u=de*o,y=0,g=0,m=0;for(let M=0;M<Oi.length;M+=6){let P=Oi[M+1],I=Oi[M]*d+P*f+Oi[M+2]*p+Oi[M+3]*u,z=P===1||P===-1?h:P===2||P===-2?h*h:1;y+=Oi[M+4]*z*ne(I),g+=Oi[M+5]*z*ae(I)}for(let M=0;M<as.length;M+=5){let P=as[M+1],I=as[M]*d+P*f+as[M+2]*p+as[M+3]*u,z=P===1||P===-1?h:P===2||P===-2?h*h:1;m+=as[M+4]*z*ne(I)}let v=de*a,w=de*e;y+=3958*ne(v)+1962*ne(w-u)+318*ne(de*l),m+=-2235*ne(w)+382*ne(de*c)+175*ne(v-u)+175*ne(v+u)+127*ne(w-p)-115*ne(w+p);let{dpsi:b,eps:T}=Dm(t),S=de*(e+y/1e6+b),_=de*(m/1e6);return{ra:ls(ne(S)*ae(T)-So(_)*ne(T),ae(S)),dec:wo(ne(_)*ae(T)+ae(_)*ne(T)*ne(S)),dist:385000.56+g/1e3,lon:S}}function $u(i,t,e){let n=de*-e,s=de*t,r=rr(i),o=Ju(Jn(r)),a=To(r,n)-o.ra,l=fc(a,s,o.dec),c=l-wo(Am/o.dist*ae(l)),h=ls(ne(a),So(s)*ae(o.dec)-ne(o.dec)*ae(a));return{azimuth:Xu(a,s,o.dec),altitude:(c+qu(c))/de,distance:o.dist,parallacticAngle:h/de}}function ju(i=new Date){let t=Jn(rr(i)),e=pi(t),n=Ju(t),s=149598e3,r=Vu(ne(e.dec)*ne(n.dec)+ae(e.dec)*ae(n.dec)*ae(e.ra-n.ra)),o=ls(s*ne(r),n.dist-s*ae(r)),a=ls(ae(e.dec)*ne(e.ra-n.ra),ne(e.dec)*ae(n.dec)-ae(e.dec)*ne(n.dec)*ae(e.ra-n.ra)),l=((n.lon-e.lon)/(2*$n)%1+1)%1,c=l<.5;return{fraction:(1+ae(o))/2,phase:l,angle:a/de,waxing:c}}var{sin:Nn,cos:Sn,PI:Nm}=Math,Fi=Nm/180;function Ao(i,t,e){let n=(i-e)*Fi;return[-Nn(n)*Sn(t*Fi),Nn(t*Fi),Sn(n)*Sn(t*Fi)]}var Ro=i=>i.faces??180;function Um(i,t){return(280.46061837+360.98564736629*(i.getTime()/864e5-10957.5)+t)%360*Fi}function Qu(i,{latitude:t,longitude:e},n){let s=Yu(i,t,e),r=$u(i,t,e),o=Um(i,e),a=t*Fi,l=[-Nn(o),Sn(o),0],c=[-Nn(a)*Sn(o),-Nn(a)*Nn(o),Sn(a)],h=[Sn(a)*Sn(o),Sn(a)*Nn(o),Nn(a)],d=(p,u)=>l.map((y,g)=>y*p+c[g]*u),f=n*Fi;return{sun:{altitude:s.altitude,direction:Ao(s.azimuth,s.altitude,n)},moon:{altitude:r.altitude,direction:Ao(r.azimuth,r.altitude,n),lit:ju(i).fraction},stars:[d(-Sn(f),Nn(f)),h,d(Nn(f),Sn(f))]}}function td(i,{latitude:t,longitude:e},n){let{sunrise:s,sunset:r}=Ku(i,t,e,0,n);return{rise:s,set:r}}var Eo=[{sun:-16,zenith:[7,11,28],horizon:[24,33,58],ambient:1.05},{sun:-8,zenith:[17,28,62],horizon:[58,66,104],ambient:1.05},{sun:-3,zenith:[42,66,118],horizon:[196,132,112],ambient:1.15},{sun:2,zenith:[74,116,172],horizon:[240,184,132],ambient:1.4},{sun:12,zenith:[84,146,206],horizon:[206,222,232],ambient:1.9},{sun:35,zenith:[78,146,214],horizon:[204,228,243],ambient:2.1}],pc=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],cs=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/(e-t)));function mc({sun:i,moon:t}){let e=Eo.findIndex(l=>l.sun>i.altitude),n=e<0?Eo.length-1:Math.max(1,e),[s,r]=[Eo[n-1],Eo[n]],o=cs(i.altitude,s.sun,r.sun),a=i.altitude>-1;return{zenith:pc(s.zenith,r.zenith,o),horizon:pc(s.horizon,r.horizon,o),beam:a?pc([255,138,66],[255,241,216],cs(i.altitude,0,18)):[158,184,232],power:a?3*cs(i.altitude,-1,14)**.7:1.7*t.lit*cs(t.altitude,0,12)*cs(i.altitude,-3,-9),from:a?i.direction:t.direction,ambient:s.ambient+(r.ambient-s.ambient)*o,stars:cs(i.altitude,-5,-13)}}var Om=[{deviceClass:"temperature",areaSetting:"temperature_entity_id",name:"temperature",write:(i,t)=>`${ed(i)}${t.startsWith("\xB0")?"\xB0":` ${t}`}`},{deviceClass:"humidity",areaSetting:"humidity_entity_id",name:"humidity",write:(i,t)=>`${ed(i)}${t}`}],ed=i=>String(Math.round(i)||0).replace("-","\u2212");function nd(i){let t=i.flatMap(n=>{let s=n?.state.trim()?Number(n.state):NaN;return Number.isFinite(s)?[{value:s,unit:String(n.attributes?.unit_of_measurement??"")}]:[]}),e=t.filter(n=>n.unit===t[0].unit);return e.length?{value:e.reduce((n,s)=>n+s.value,0)/e.length,unit:e[0].unit}:void 0}var Co=class{constructor(t){this.links=t;let e=(t.readings?.places??[]).flatMap(({id:n,area:s})=>s?[[n,s]]:[]);this.areas={...t.areas,...Object.fromEntries(e)}}links;areas;sensors;entities;devices;now({entities:t={},devices:e={},areas:n={},states:s}){(!this.sensors||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.sensors=this.find({entities:t,devices:e}));let r=new Map;for(let[o,a]of this.sensors){let l=Om.flatMap(c=>{let h=c.areaSetting&&n[this.areas[o]]?.[c.areaSetting],d=h&&nd([s[h]])||nd(a.map(f=>s[f]).filter(f=>f?.attributes?.device_class===c.deviceClass));return d?[{name:c.name,text:c.write(d.value,d.unit)}]:[]});l.length&&r.set(o,l)}return r}find(t){let{add:e={},ignore:n=[]}=this.links.readings??{},s=nc({areas:this.areas},t,"sensor");for(let[r,o]of s){let a=o.filter(l=>{let c=t.entities?.[l];return!c?.hidden&&!c?.entity_category&&!n.includes(l)});s.set(r,a)}for(let[r,o]of Object.entries(e))s.set(r,[...new Set([...s.get(r)??[],...o])]);return s}};function id(i,t,e){let n=new Set(t.flatMap(s=>s.rooms.map(r=>r.id)));return(i.readings?.places??[]).flatMap(s=>{let r=e.get(s.id);return r&&!n.has(s.id)?[{place:s,readings:r}]:[]})}var sd={electrical:{name:"Electrical",color:"#f0a500"},plumbing:{name:"Plumbing",color:"#1e88e5"},hvac:{name:"Heating and cooling",color:"#e4572e"},gas:{name:"Gas",color:"#b0489e"},network:{name:"Network",color:"#7b5cd6"},security:{name:"Security",color:"#2e9e5b"}},Fm="#7a8288";function Bm(i,t){let e=i.structure.floors.find(a=>a.id===t.floor),[n,s]=ss(t)[0],r=e.rooms.filter(({rect:[a,l,c,h]})=>n>=a&&n<=a+c&&s>=l&&s<=l+h),o=r.find(a=>a.kind!=="outdoor"&&a.kind!=="room")??r.find(a=>a.kind==="room")??r[0]??(go(t)&&t.size?.width?e.rooms.find(a=>a.id===t.on):void 0);return o?o.kind==="outdoor"?o.name||"Outside":o.name?`${o.name}, ${e.name.toLowerCase()}`:e.name:"Outside"}function _c(i,t){let e=new Map(i.structure.floors.flatMap(a=>a.rooms.map(l=>[l.id,l.name]))),n=new Map((i.links?.readings?.places??[]).map(a=>[a.id,a.name])),s=new Map(t.map(a=>[a.id,a])),r=new Map;for(let a of i.items){if(!a.system)continue;let l=s.get(a.id);if(!l&&a.spots?.length&&e.has(a.on))continue;let c=e.get(a.on)??n.get(a.on),h=l?Bm(i,l):c?`${c}, exact spot not known yet`:"Place not known yet";r.set(a.system,[...r.get(a.system)??[],{id:a.id,name:a.name,where:h,detail:a.value,placed:l}])}let o=[...Object.keys(sd),...r.keys()];return[...new Set(o)].flatMap(a=>{let l=r.get(a);if(!l)return[];let{name:c,color:h}=sd[a]??{name:a[0].toUpperCase()+a.slice(1),color:Fm};return[{id:a,name:c,color:h,items:l}]})}function zm(i,t){return i.filter(e=>t.has(e.id)).flatMap(e=>e.items.flatMap(({placed:n})=>n?[{item:n,color:e.color}]:[]))}var Po=class{constructor(t,e,n){this.changed=t;this.picked=e;this.paged=n;this.element.className="systems"}changed;picked;paged;element=document.createElement("div");on=new Set;systems=[];text="";page;get marks(){return zm(this.systems,this.on)}get paging(){return this.page!==void 0}set(t){let e=JSON.stringify(t);if(e===this.text)return!1;this.text=e,this.systems=t;for(let n of this.on)t.some(s=>s.id===n)||this.on.delete(n);return this.page&&!t.some(n=>n.id===this.page)?this.showAll():this.write(),!0}showAll(){let t=this.page;this.turn(void 0),t&&this.element.querySelector(`[data-system="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}open(t){this.on.clear(),this.on.add(t),this.turn(t),this.changed()}turn(t){this.page=t,this.write(),this.element.parentElement&&(this.element.parentElement.scrollTop=0),this.paged(this.paging)}write(){let t=this.systems.find(e=>e.id===this.page);if(t){let e=document.createElement("h3");e.style.setProperty("--system",t.color),e.append(gc(),t.name),this.element.replaceChildren(e,this.list(t));return}this.element.replaceChildren(...this.systems.map(({id:e,name:n,color:s,items:r})=>{let o=document.createElement("div");o.className="system",o.style.setProperty("--system",s);let a=document.createElement("button");a.type="button",a.className="part",a.dataset.system=e;let l=document.createElement("span");l.append(n,rd(`${r.length} ${r.length===1?"item":"items"}`)),a.append(gc(),l),a.addEventListener("click",()=>this.open(e));let c=document.createElement("button");return c.type="button",c.className="switch",c.setAttribute("role","switch"),c.setAttribute("aria-label",`Show ${n}`),c.setAttribute("aria-checked",String(this.on.has(e))),c.addEventListener("click",()=>{this.on.delete(e)||this.on.add(e),c.setAttribute("aria-checked",String(this.on.has(e))),this.changed()}),o.append(a,c),o}))}list({name:t,color:e,items:n}){let s=document.createElement("ul");s.setAttribute("aria-label",t),s.style.setProperty("--system",e);for(let{name:r,where:o,detail:a,placed:l}of n){let c=document.createElement("li"),h=document.createElement(l?"button":"div");h.className=l?"part":"part unplaced";let d=document.createElement("span");d.append(r,rd([o,a].filter(Boolean).join(". "))),h.append(gc(),d),l&&(h.type="button",h.addEventListener("click",()=>this.picked(l))),c.append(h),s.append(c)}return s}};function gc(){let i=document.createElement("i");return i.className="swatch",i}function rd(i){let t=document.createElement("small");return t.textContent=i,t}var od=[2.5,7],ar=["first","second"];function jn(i,{outside:t}){return{z:i.z??(i.id==="second"?t.z2:0),ceiling:i.ceiling??t.z2-1}}function km(i,t){let{W:e,T:n,recessX:s,hallY:r}=t,o=i.b-i.a,a=i.level==="second"?t.back2:t.back1;return{front:[i.a,-n,o,n],recess:[i.a,r-n,o,n],recess_side:[s-n,i.a,n,o],left:[-n,i.a,n,o],right:[e,i.a,n,o],back:[i.a,a,o,n]}[i.wall]}var Qe={high:2.6,share:.56},Gm=.25;function On({rect:[i,t,e,n],faces:s},r,o,a){let[l,c]=[s[0]==="+",s[1]==="x"],h=(c?t+n/2:i+e/2)+r[0],d=r[1]-r[0],[f,p]=l?[o,a]:[-a,-o],u=c?l?i+e:i:l?t+n:t;return c?[u+f,h,p-f,d]:[h,u+f,d,p-f]}var ld=({rect:i,faces:t})=>t[1]==="x"?{deep:i[2],half:i[3]/2}:{deep:i[3],half:i[2]/2};function vc(i){if(i.kind!=="fireplace"||!i.faces)return;let{deep:t,half:e}=ld(i);return On(i,[-e*Qe.share,e*Qe.share],Gm-t,0)}var bc=i=>i.openings.filter(({rect:[t,e,n,s],open:r})=>!r&&i.openings.some(o=>o.open&&rn(o.rect,t+n/2,e+s/2)));function cd(i,t){let{outside:e,door_height:n=7}=t,{z:s,ceiling:r}=jn(i,t),o=e.openings.filter(l=>l.level===i.id),a=new Set([...o,...bc(i)].map(l=>l.id));return[...o.flatMap(l=>{let c=km(l,e);return c?[{rect:c,z0:l.z0-s,z1:l.z1-s,cased:l.kind==="door"}]:[]}),...i.openings.filter(l=>!a.has(l.id)).map(({rect:l,kind:c,open:h,top:d=n})=>h?{rect:l,z0:0,z1:r}:c==="door"?{rect:l,z0:0,z1:d,cased:!0}:{rect:l,z0:od[0],z1:od[1]}),...i.built_in.filter(l=>vc(l)).map(l=>{let{deep:c,half:h}=ld(l),d=h*(Qe.share+.2);return{rect:On(l,[-d,d],-c,0),z0:0,z1:Qe.high+.1}})]}var rn=([i,t,e,n],s,r)=>s>i&&s<i+e&&r>t&&r<t+n,or=([i,t,e,n],s)=>[i-s,t-s,e+2*s,n+2*s];function yc(i,t){return t.reduce((e,[n,s])=>e.flatMap(([r,o])=>[[r,Math.min(o,n)],[Math.max(r,s),o]].filter(([a,l])=>l-a>1e-6)),i)}function hd(i,t,e,n=0,s=[],r){let o=i.rooms.filter(v=>v.kind==="room"),a=i.rooms.filter(v=>v.kind==="inset"),l=[...[...o.map(v=>[v,i.wall]),...a.map(v=>[v,.2])].flatMap(([v,w])=>[v.rect,or(v.rect,w)]),...t.map(v=>v.rect),...s],c=v=>l.flatMap(w=>[w[v],w[v]+w[v+2]]).sort((w,b)=>w-b).filter((w,b,T)=>!b||w-T[b-1]>.004),[h,d]=[c(0),c(1)],f=(v,w)=>[...o,...a].some(b=>rn(or(b.rect,i.wall),v,w)),p=(v,w)=>[...o,...a].some(b=>rn(b.rect,v,w)),u=(v,w)=>{if(!f(v,w)||p(v,w)&&!a.some(S=>rn(or(S.rect,.2),v,w)&&!rn(S.rect,v,w)))return 0;if(!r)return e;let[b,T]=r.viewer.map(S=>-S*i.wall);return!f(v+b,w)||!f(v,w+T)?e:Math.min(e,r.low)},y=(v,w)=>{let b=a.find(_=>rn(_.rect,v,w));if(b)return{room:b.id};let T=a.some(_=>rn(or(_.rect,.2),v,w))?void 0:o.find(_=>rn(_.rect,v,w));if(T)return{room:T.id};if(!f(v,w))return;let S=t.filter(_=>rn(_.rect,v,w)).map(_=>[_.z0,_.z1]);return{solid:yc([[-n,u(v,w)]],S),top:u(v,w),hole:t.findIndex(_=>rn(_.rect,v,w))}},g=h.slice(1).map((v,w)=>d.slice(1).map((b,T)=>y((h[w]+v)/2,(d[T]+b)/2))),m={rooms:new Map,outer:[],reveals:t.map(()=>({sides:[],flats:[]})),thresholds:[],cut:[],ends:[],joints:[],topAt:u};for(let v of[...o,...a])m.rooms.set(v.id,{floor:[],walls:[]});return g.forEach((v,w)=>v.forEach((b,T)=>{if(!b)return;let[S,_,M,P]=[h[w],h[w+1],d[T],d[T+1]],I=[S,M,_-S,P-M];if("room"in b){s.some(H=>rn(H,(S+_)/2,(M+P)/2))||m.rooms.get(b.room).floor.push({rect:I,z:0});return}for(let[H,C]of b.solid)C>=b.top?m.cut.push({rect:I,z:C}):C===0?m.thresholds.push({rect:I,z:0}):m.reveals[b.hole].flats.push({rect:I,z:C}),H>-n&&m.reveals[b.hole].flats.push({rect:I,z:H});(!b.solid.some(([H,C])=>H<=0&&C>=0)||!n&&!b.solid.some(([H])=>H<=0))&&m.thresholds.push({rect:I,z:0});let z=[[g[w-1]?.[T],[S,P],[S,M],-1,0],[g[w+1]?.[T],[_,M],[_,P],1,0],[g[w]?.[T-1],[S,M],[_,M],0,-1],[g[w]?.[T+1],[_,P],[S,P],0,1]];for(let[H,C,O,V,K]of z){let X=H&&"solid"in H?yc(b.solid,H.solid):b.solid;if(!X.length)continue;let j=H?"room"in H?m.rooms.get(H.room).walls:m.reveals[H.hole]?.sides:m.outer;for(let[J,ct]of X){if(H&&"solid"in H&&ct>H.top){let[vt,kt]=[(C[0]+O[0])/2+V*.02,(C[1]+O[1])/2+K*.02];([-1,1].some(k=>!f(vt+k*i.wall,kt)||!f(vt,kt+k*i.wall))?m.ends:m.joints).push({a:C,b:O,nx:V,ny:K,z0:Math.max(J,H.top),z1:ct}),J<H.top&&j?.push({a:C,b:O,nx:V,ny:K,z0:J,z1:H.top});continue}let yt=H&&"room"in H?Math.max(0,J):J;ct>yt&&j?.push({a:C,b:O,nx:V,ny:K,z0:yt,z1:ct})}}})),m}function ud(i,{flights:t=[]}){return t.filter(e=>e.to===i.id).flatMap(({rect:[e,n,s,r]})=>i.stairs.flatMap(({rect:[o,a,l,c]})=>{let[h,d,f,p]=[Math.max(e,o),Math.min(e+s,o+l),Math.max(n,a),Math.min(n+r,a+c)];return d>h&&p>f?[[h,f,d-h,p-f]]:[]}))}var Un=(i,t,e)=>{let n=e.filter(s=>s.type===i);return n.find(s=>s.on===t)??n.find(s=>s.on==="rooms")},xc=(i,t)=>i?.size&&t.every(e=>Number.isFinite(i.size[e]))?i.size:void 0,ad=["base_height","base_depth","shoe_height","shoe_depth","casing_width","casing_head","casing_depth"],Vm=(i,t)=>{let e=i.rooms.filter(n=>rn(n.rect,...t));return e.find(n=>n.kind==="inset")??e.find(n=>n.kind==="room")};function dd(i,{rect:t}){let e=t[2]>t[3]?1:0,n=e?0:1,s=t[n]+t[n+2]/2;return[-1,1].flatMap(r=>{let o=r<0?t[e]:t[e]+t[e+2],a=Vm(i,e?[s,o+r*.05]:[o+r*.05,s]);return a?[{room:a,k:e,at:o,way:r}]:[]})}var Mc=(i,t)=>dd(i,t)[0]?.room.id,Io=.03;function fd(i,t,e,n,s,r){let o=[],a=new Map,l=(d,f,p)=>`${d} ${f} ${p.toFixed(2)}`,c=({room:d,type:f,k:p,at:u,way:y},g,m,v,w,b)=>{if(v-m<.01)return;let T=Math.min(u,u+y*g);o.push({room:d,type:f,rect:p?[m,T,v-m,g]:[T,m,g,v-m],z0:w,z1:b})},h=r??Math.max(0,...t.cut.map(d=>d.z));for(let d of e)if(d.cased)for(let{room:f,k:p,at:u,way:y}of dd(i,d)){let g=xc(Un("trim",f.id,s),ad);if(!g)continue;let m=p?0:1,[v,w]=[d.rect[m],d.rect[m]+d.rect[m+2]],[b,T]=[f.rect[m],f.rect[m]+f.rect[m+2]],[S,_]=[Math.max(b,v-g.casing_width),Math.min(T,w+g.casing_width)],M={room:f.id,type:"trim",k:p,at:u,way:y},P=u-y*.02,I=Math.max(...[v-.02,w+.02].map(C=>p?t.topAt(C,P):t.topAt(P,C))),z=Math.min(d.z1,I-Io);c(M,g.casing_depth,S,v,0,z),c(M,g.casing_depth,w,_,0,z),I>d.z1&&c(M,g.casing_depth,S,_,d.z1,d.z1+g.casing_head);let H=l(f.id,p,u);a.set(H,[...a.get(H)??[],[S,_]])}for(let[d,{walls:f}]of t.rooms){let p=xc(Un("trim",d,s),ad),u=xc(Un("crown",d,s),["height","depth"]);for(let{a:y,b:g,nx:m,ny:v,z0:w,z1:b}of f){let T=m?0:1,S=T?0:1,[_,M]=[Math.min(y[S],g[S]),Math.max(y[S],g[S])],P={room:d,k:T,at:y[T],way:m+v};u&&b>=h&&c({...P,type:"crown"},u.depth,_-u.depth,M+u.depth,h-u.height,h-Io);let I=[(y[0]+g[0])/2+m*.05,(y[1]+g[1])/2+v*.05];if(!(!p||w>0||n.some(z=>rn(z,...I))))for(let[z,H]of yc([[_,M]],a.get(l(d,T,y[T]))??[]))for(let[C,O]of[[p.base_depth,p.base_height],[p.base_depth+p.shoe_depth,p.shoe_height]])c({...P,type:"trim"},C,z===_?_-C:z,H===M?M+C:H,0,O)}}return o}var pd=i=>i.replace(/ floor$/i,"").replace(/^(first|second|third)$/i,t=>({first:"1st",second:"2nd",third:"3rd"})[t.toLowerCase()]),Hm=([i,t,e,n],s)=>[[i-s,t+n/2],[i+e+s,t+n/2],[i+e/2,t-s],[i+e/2,t+n+s]];function md(i,t,e,n){if(e<1)return!1;let[s,r]=[t[0]+t[2]/2,t[1]+t[3]/2];return n.some(o=>Math.abs(o.top-e)<.15&&rn(or(o.rect,.1),s,r))?!1:!Hm(t,.3).some(([o,a])=>i.topAt(o,a)>e)}function gd(i,t){let e=new URL(i),n=t.map(s=>new URL(s.url,e)).filter(s=>s.origin===e.origin&&s.pathname===e.pathname);return n.some(s=>s.href===e.href)?void 0:n[0]?.href}function _d(i,t,e){let n="house-twin-reloaded-for";return new URLSearchParams(e.search).has("edit")||t.getItem(n)===i?!1:(t.setItem(n,i),e.reload(),!0)}function xd(i){let t=i;if(!t||typeof t!="object")throw new Error('House Twin: add the house data under "house".');let{outside:e,floors:n}=t.structure??{};if(!e||!Array.isArray(e.openings))throw new Error('House Twin: "house.structure.outside" is missing or incomplete.');if(!Array.isArray(n)||!n.length)throw new Error('House Twin: "house.structure.floors" needs at least one floor.');if(!Array.isArray(t.items))throw new Error('House Twin: "house.items" is missing.');for(let s of n){if(!s.name||!Array.isArray(s.rooms)||!s.rooms.length)throw new Error("House Twin: every floor needs a name and rooms.");for(let r of s.rooms)if(!Array.isArray(r.rect)||r.rect.length!==4||!r.rect.every(Number.isFinite))throw new Error(`House Twin: room "${r.id}" needs a rect of four numbers.`)}return t}var yd={scale:1,x:0,y:0},wc=6,Wm=8,Lo=(i,t,e)=>Math.min(e,Math.max(t,i));function Xm({scale:i,x:t,y:e},n,s){let r=Lo(i,1,wc);return{scale:r,x:Lo(t,n*(1-r),0),y:Lo(e,s*(1-r),0)}}function Sc(i,t,e,n){let s=Lo(i.scale*t,1,wc),r=s/i.scale;return{scale:s,x:e-(e-i.x)*r,y:n-(n-i.y)*r}}var Do=class{constructor(t,e){this.host=t;this.plan=e;let n=document.createElement("div");n.className="zoom",n.setAttribute("role","group"),n.setAttribute("aria-label","Zoom");let s=(o,a,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o,c.setAttribute("aria-label",a),c.addEventListener("click",()=>this.set(Sc(this.frame,l,t.clientWidth/2,t.clientHeight/2))),n.append(c),c};this.closer=s("+","Zoom in",1.6),this.farther=s("\u2212","Zoom out",1/1.6),t.append(n);let{signal:r}=this.off;t.addEventListener("pointerdown",this.down,{signal:r}),t.addEventListener("pointermove",this.move,{signal:r});for(let o of["pointerup","pointercancel"])t.addEventListener(o,this.up,{signal:r});t.addEventListener("click",o=>this.dragged&&o.detail&&o.stopPropagation(),{signal:r,capture:!0}),t.addEventListener("wheel",this.wheel,{signal:r,passive:!1}),this.resize=new ResizeObserver(()=>this.set(this.frame)),this.resize.observe(t)}host;plan;frame=yd;fingers=new Map;start={x:0,y:0};dragged=!1;off=new AbortController;resize;closer;farther;reset(){this.set(yd)}dispose(){this.off.abort(),this.resize.disconnect(),this.host.classList.remove("zoomed")}set(t){this.frame=Xm(t,this.host.clientWidth,this.host.clientHeight);let{scale:e,x:n,y:s}=this.frame;this.plan.style.transform=e>1?`translate(${n}px, ${s}px) scale(${e})`:"",this.host.classList.toggle("zoomed",e>1),this.closer.disabled=e>=wc,this.farther.disabled=e<=1}at(t){let e=this.host.getBoundingClientRect();return{x:t.clientX-e.left,y:t.clientY-e.top}}down=t=>{if(t.target.closest(".zoom"))return void(this.dragged=!1);t.button||(this.fingers.size||(this.dragged=!1,this.start=this.at(t)),this.fingers.set(t.pointerId,this.at(t)))};move=t=>{let e=this.fingers.get(t.pointerId);if(!e)return;let n=this.at(t),s=[...this.fingers].find(([o])=>o!==t.pointerId)?.[1];if(!this.dragged&&!s&&Math.hypot(n.x-this.start.x,n.y-this.start.y)<Wm)return;(!this.dragged||!this.host.hasPointerCapture(t.pointerId))&&this.host.setPointerCapture(t.pointerId),this.dragged=!0,this.fingers.set(t.pointerId,n);let r=this.frame;if(s){let o=h=>({x:(h.x+s.x)/2,y:(h.y+s.y)/2}),a=h=>Math.max(1,Math.hypot(h.x-s.x,h.y-s.y)),[l,c]=[o(e),o(n)];r=Sc(r,a(n)/a(e),l.x,l.y),r={...r,x:r.x+c.x-l.x,y:r.y+c.y-l.y}}else r={...r,x:r.x+n.x-e.x,y:r.y+n.y-e.y};this.set(r)};up=t=>{this.fingers.delete(t.pointerId)};wheel=t=>{t.preventDefault();let{x:e,y:n}=this.at(t);this.set(Sc(this.frame,Math.exp(-t.deltaY*(t.deltaMode?.05:.0015)),e,n))}};var Ti={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ei={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},af=0,dh=1,lf=2;var Ji=1,cf=2,qs=3,Ai=0,He=1,Ce=2,$i=0,Ys=1,ji=2,fh=3,ph=4,hf=5;var Qi=100,uf=101,df=102,ff=103,pf=104,mf=200,gf=201,_f=202,xf=203,mh=204,gh=205,yf=206,vf=207,bf=208,Mf=209,Sf=210,wf=211,Tf=212,Ef=213,Af=214,pa=0,ma=1,ga=2,Rs=3,_a=4,xa=5,ya=6,va=7,Ja=0,Rf=1,Cf=2,Xn=0,_h=1,xh=2,yh=3,$r=4,vh=5,bh=6,jr=7;var Mh=300,li=301,Ri=302,Qr=303,to=304,yi=1e3,zn=1001,ba=1002,Ee=1003,$a=1004;var Sh=1005;var nn=1006,Pf=1007;var ts=1008;var ln=1009,wh=1010,Th=1011,Zs=1012,ja=1013,Pn=1014,cn=1015,In=1016,Qa=1017,tl=1018,es=1020,Eh=35902,Ah=35899,Rh=1021,Ch=1022,Ln=1023,Gn=1026,qn=1027,Ph=1028,el=1029,Ci=1030,nl=1031;var il=1033,eo=33776,no=33777,io=33778,so=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,ro=37490,fl=37491,pl=37808,ml=37809,gl=37810,_l=37811,xl=37812,yl=37813,vl=37814,bl=37815,Ml=37816,Sl=37817,wl=37818,Tl=37819,El=37820,Al=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Ll=36284,oo=36285,Dl=36286;var vr=2300,Ma=2301,da=2302,$c=2303,jc=2400,Qc=2401,th=2402;var If=3200;var ao=0,Lf=1,ci="",Ne="srgb",br="srgb-linear",Mr="linear",xe="srgb";var fa=7680;var Df=519,Nf=512,Uf=513,Of=514,Ih=515,Ff=516,Bf=517,Lh=518,Dh=519,Nh=35044;var Uh="300 es",vn=2e3,Cs=2001;function qm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ym.Float16Array=Float16Array);function Zm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zf(){let i=Sr("canvas");return i.style.display="block",i}var vd={},Ps=null;function wr(...i){let t="THREE."+i.shift();Ps?Ps("log",t,...i):console.log(t,...i)}function kf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=kf(i);let t="THREE."+i.shift();if(Ps)Ps("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=kf(i);let t="THREE."+i.shift();if(Ps)Ps("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function kn(...i){let t=i.join(" ");t in vd||(vd[t]=!0,$t(...i))}function Gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vf={[pa]:pa,[ga]:ya,[_a]:_a,[Rs]:xa,[ma]:ma,[ya]:ga,[va]:va,[xa]:Rs},Rn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bd=1234567,gr=Math.PI/180,Wi=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function ie(i,t,e){return Math.max(t,Math.min(e,i))}function Oh(i,t){return(i%t+t)%t}function Km(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jm(i,t,e){return i!==t?(e-i)/(t-i):0}function _r(i,t,e){return(1-e)*i+e*t}function $m(i,t,e,n){return _r(i,t,1-Math.exp(-e*n))}function jm(i,t=1){return t-Math.abs(Oh(i,t*2)-t)}function Qm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function t0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function e0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function n0(i,t){return i+Math.random()*(t-i)}function i0(i){return i*(.5-Math.random())}function s0(i){i!==void 0&&(bd=i);let t=bd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r0(i){return i*gr}function o0(i){return i*Wi}function a0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function l0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function c0(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*u,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*u,a*c);break;case"ZYZ":i.set(l*u,l*p,a*h,a*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Pe={DEG2RAD:gr,RAD2DEG:Wi,generateUUID:hi,clamp:ie,euclideanModulo:Oh,mapLinear:Km,inverseLerp:Jm,lerp:_r,damp:$m,pingpong:jm,smoothstep:Qm,smootherstep:t0,randInt:e0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:o0,isPowerOfTwo:a0,ceilPowerOfTwo:l0,floorPowerOfTwo:lo,setQuaternionFromProperEuler:c0,normalize:Bh,denormalize:Fh},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ue=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],u=r[o+2],y=r[o+3];if(d!==y||l!==f||c!==p||h!==u){let g=l*f+c*p+h*u+d*y;g<0&&(f=-f,p=-p,u=-u,y=-y,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);m=Math.sin(m*v)/w,a=Math.sin(a*v)/w,l=l*m+f*a,c=c*m+p*a,h=h*m+u*a,d=d*m+y*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+u*a,d=d*m+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],u=r[o+3];return t[e]=a*u+h*d+l*p-c*f,t[e+1]=l*u+h*f+c*d-a*p,t[e+2]=c*u+h*p+a*f-l*d,t[e+3]=h*u-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"YXZ":this._x=f*h*d+c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"ZXY":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d-f*p*u;break;case"ZYX":this._x=f*h*d-c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d+f*p*u;break;case"YZX":this._x=f*h*d+c*p*u,this._y=c*p*d+f*h*u,this._z=c*h*u-f*p*d,this._w=c*h*d-f*p*u;break;case"XZY":this._x=f*h*d-c*p*u,this._y=c*p*d-f*h*u,this._z=c*h*u+f*p*d,this._w=c*h*d+f*p*u;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new N,Md=new Ue,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],u=n[8],y=s[0],g=s[3],m=s[6],v=s[1],w=s[4],b=s[7],T=s[2],S=s[5],_=s[8];return r[0]=o*y+a*v+l*T,r[3]=o*g+a*w+l*S,r[6]=o*m+a*b+l*_,r[1]=c*y+h*v+d*T,r[4]=c*g+h*w+d*S,r[7]=c*m+h*b+d*_,r[2]=f*y+p*v+u*T,r[5]=f*g+p*w+u*S,r[8]=f*m+p*b+u*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,u=e*d+n*f+s*p;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/u;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ec.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ec.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ec.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new ee,Sd=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let i={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===xe&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xe&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ci?Mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[br]:{primaries:t,whitePoint:n,transfer:Mr,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}}),i}var ue=h0();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=Sr("canvas")),hs.width=t.width,hs.height=t.height;let s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ac(s[o].image)):r.push(Ac(s[o]))}else r=Ac(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var d0=0,Rc=new N,sn=class i extends Rn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zn,s=zn,r=nn,o=ts,a=Ln,l=ln,c=i.DEFAULT_ANISOTROPY,h=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=hi(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yi:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yi:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Mh;sn.DEFAULT_ANISOTROPY=1;var ve=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],u=l[9],y=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(u+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,b=(p+1)/2,T=(m+1)/2,S=(h+f)/4,_=(d+y)/4,M=(u+g)/4;return w>b&&w>T?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=_/n):b>T?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=M/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-u)*(g-u)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-u)/v,this.y=(d-y)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wa=class extends Rn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Tr=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ee,this.minFilter=Ee,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var fe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,f,p,u,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,p,u,y,g)}set(t,e,n,s,r,o,a,l,c,h,d,f,p,u,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=p,m[7]=u,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,u=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+u*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=u+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,u=c*h,y=c*d;e[0]=f+y*a,e[4]=u*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-u,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,u=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=u+p*a,e[1]=p+u*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*d,u=a*h,y=a*d;e[0]=l*h,e[4]=u*c-p,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=p*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,u=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=u*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+u,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,p=o*c,u=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=p*d-u,e[2]=u*d-p,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,p0)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),mi.crossVectors(n,dn),mi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),mi.crossVectors(n,dn)),mi.normalize(),No.crossVectors(dn,mi),s[0]=mi.x,s[4]=No.x,s[8]=dn.x,s[1]=mi.y,s[5]=No.y,s[9]=dn.y,s[2]=mi.z,s[6]=No.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],u=n[2],y=n[6],g=n[10],m=n[14],v=n[3],w=n[7],b=n[11],T=n[15],S=s[0],_=s[4],M=s[8],P=s[12],I=s[1],z=s[5],H=s[9],C=s[13],O=s[2],V=s[6],K=s[10],X=s[14],j=s[3],J=s[7],ct=s[11],yt=s[15];return r[0]=o*S+a*I+l*O+c*j,r[4]=o*_+a*z+l*V+c*J,r[8]=o*M+a*H+l*K+c*ct,r[12]=o*P+a*C+l*X+c*yt,r[1]=h*S+d*I+f*O+p*j,r[5]=h*_+d*z+f*V+p*J,r[9]=h*M+d*H+f*K+p*ct,r[13]=h*P+d*C+f*X+p*yt,r[2]=u*S+y*I+g*O+m*j,r[6]=u*_+y*z+g*V+m*J,r[10]=u*M+y*H+g*K+m*ct,r[14]=u*P+y*C+g*X+m*yt,r[3]=v*S+w*I+b*O+T*j,r[7]=v*_+w*z+b*V+T*J,r[11]=v*M+w*H+b*K+T*ct,r[15]=v*P+w*C+b*X+T*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],u=t[3],y=t[7],g=t[11],m=t[15],v=l*p-c*f,w=a*p-c*d,b=a*f-l*d,T=o*p-c*h,S=o*f-l*h,_=o*d-a*h;return e*(y*v-g*w+m*b)-n*(u*v-g*T+m*S)+s*(u*w-y*T+m*_)-r*(u*b-y*S+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],u=t[12],y=t[13],g=t[14],m=t[15],v=e*a-n*o,w=e*l-s*o,b=e*c-r*o,T=n*l-s*a,S=n*c-r*a,_=s*c-r*l,M=h*y-d*u,P=h*g-f*u,I=h*m-p*u,z=d*g-f*y,H=d*m-p*y,C=f*m-p*g,O=v*C-w*H+b*z+T*I-S*P+_*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return t[0]=(a*C-l*H+c*z)*V,t[1]=(s*H-n*C-r*z)*V,t[2]=(y*_-g*S+m*T)*V,t[3]=(f*S-d*_-p*T)*V,t[4]=(l*I-o*C-c*P)*V,t[5]=(e*C-s*I+r*P)*V,t[6]=(g*b-u*_-m*w)*V,t[7]=(h*_-f*b+p*w)*V,t[8]=(o*H-a*I+c*M)*V,t[9]=(n*I-e*H-r*M)*V,t[10]=(u*S-y*b+m*v)*V,t[11]=(d*b-h*S-p*v)*V,t[12]=(a*P-o*z-l*M)*V,t[13]=(e*z-n*P+s*M)*V,t[14]=(y*w-u*T-g*v)*V,t[15]=(h*T-d*w+f*v)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,u=r*d,y=o*h,g=o*d,m=a*d,v=l*c,w=l*h,b=l*d,T=n.x,S=n.y,_=n.z;return s[0]=(1-(y+m))*T,s[1]=(p+b)*T,s[2]=(u-w)*T,s[3]=0,s[4]=(p-b)*S,s[5]=(1-(f+m))*S,s[6]=(g+v)*S,s[7]=0,s[8]=(u+w)*_,s[9]=(g-v)*_,s[10]=(1-(f+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=us.set(s[0],s[1],s[2]).length(),a=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),wn.copy(this);let c=1/o,h=1/a,d=1/l;return wn.elements[0]*=c,wn.elements[1]*=c,wn.elements[2]*=c,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=d,wn.elements[9]*=d,wn.elements[10]*=d,e.setFromRotationMatrix(wn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=vn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),u,y;if(l)u=r/(o-r),y=o*r/(o-r);else if(a===vn)u=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Cs)u=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=vn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),u,y;if(l)u=1/(o-r),y=o/(o-r);else if(a===vn)u=-2/(o-r),y=-(o+r)/(o-r);else if(a===Cs)u=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=u,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new N,wn=new fe,f0=new N(0,0,0),p0=new N(1,1,1),mi=new N,No=new N,dn=new N,Td=new fe,Ed=new Ue,Vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Td,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,Ad=new N,ds=new Ue,Qn=new fe,Uo=new N,lr=new N,g0=new N,_0=new Ue,Rd=new N(1,0,0),Cd=new N(0,1,0),Pd=new N(0,0,1),Id={type:"added"},x0={type:"removed"},fs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0,Ge=class i extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Vn,n=new Ue,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new ee}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Rd,t)}rotateY(t){return this.rotateOnAxis(Cd,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Ad.copy(t).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rd,t)}translateY(t){return this.translateOnAxis(Cd,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(lr,Uo,this.up):Qn.lookAt(Uo,lr,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(Qn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Id),fs.child=t,this.dispatchEvent(fs),fs.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x0),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Id),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}};Ge.DEFAULT_UP=new N(0,1,0);var Re=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},y0={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,u=.005;c.inputState.pinching&&f>p+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Tn={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function Lc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Oh(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Lc(o,r,t+1/3),this.g=Lc(o,r,t),this.b=Lc(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Ne){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){let n=Hf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ue.workingToColorSpace(Ye.copy(this),t),Math.round(ie(Ye.r*255,0,255))*65536+Math.round(ie(Ye.g*255,0,255))*256+Math.round(ie(Ye.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Ne){ue.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Tn),this.setHSL(Tn.h+t,Tn.s+e,Tn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Tn),t.getHSL(Bi),Tn.s===0&&(Tn.h=Bi.h),Bi.s===0&&(Bi.h=Tn.h);let n=_r(Tn.h,Bi.h,e),s=_r(Tn.s,Bi.s,e),r=_r(Tn.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Qt;Qt.NAMES=Hf;var Er=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ar=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},En=new N,ti=new N,Dc=new N,ei=new N,ps=new N,ms=new N,Ld=new N,Nc=new N,Uc=new N,Oc=new N,Fc=new ve,Bc=new ve,zc=new ve,Ns=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),ti.subVectors(n,e),Dc.subVectors(t,e);let o=En.dot(En),a=En.dot(ti),l=En.dot(Dc),c=ti.dot(ti),h=ti.dot(Dc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,u=(o*h-a*l)*f;return r.set(1-p-u,u,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fc.setScalar(0),Bc.setScalar(0),zc.setScalar(0),Fc.fromBufferAttribute(t,e),Bc.fromBufferAttribute(t,n),zc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fc,r.x),o.addScaledVector(Bc,r.y),o.addScaledVector(zc,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),ti.subVectors(t,e),En.cross(ti).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),En.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),ms.subVectors(r,n),Nc.subVectors(t,n);let l=ps.dot(Nc),c=ms.dot(Nc);if(l<=0&&c<=0)return e.copy(n);Uc.subVectors(t,s);let h=ps.dot(Uc),d=ms.dot(Uc);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ps,o);Oc.subVectors(t,r);let p=ps.dot(Oc),u=ms.dot(Oc);if(u>=0&&p<=u)return e.copy(r);let y=p*c-l*u;if(y<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(ms,a);let g=h*u-p*d;if(g<=0&&d-h>=0&&p-u>=0)return Ld.subVectors(r,s),a=(d-h)/(d-h+(p-u)),e.copy(s).addScaledVector(Ld,a);let m=1/(g+y+f);return o=y*m,a=f*m,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oo.copy(n.boundingBox)),Oo.applyMatrix4(t.matrixWorld),this.union(Oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),Fo.subVectors(this.max,cr),gs.subVectors(t.a,cr),_s.subVectors(t.b,cr),xs.subVectors(t.c,cr),!kc(v0,gs,_s,xs,Fo)))return!1;gi.subVectors(_s,gs),_i.subVectors(xs,_s),zi.subVectors(gs,xs);let e=[0,-gi.z,gi.y,0,-_i.z,_i.y,0,-zi.z,zi.y,gi.z,0,-gi.x,_i.z,0,-_i.x,zi.z,0,-zi.x,-gi.y,gi.x,0,-_i.y,_i.x,0,-zi.y,zi.x,0];return kc(e,gs,_s,xs,Fo)?(Bo.crossVectors(gi,_i),e=[Bo.x,Bo.y,Bo.z],kc(e,gs,_s,xs,Fo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ni=[new N,new N,new N,new N,new N,new N,new N,new N],An=new N,Oo=new mn,gs=new N,_s=new N,xs=new N,gi=new N,_i=new N,zi=new N,cr=new N,Fo=new N,Bo=new N,ki=new N,v0=[1,0,0,0,1,0,0,0,1];function kc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ki.fromArray(i,r);let a=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Le=new N,zo=new bt,b0=0,en=class extends Rn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:b0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nh,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=t!==void 0?Nl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.array)}};var Us=class extends en{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Os=class extends en{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends en{constructor(t,e,n){super(new Float32Array(t),e,n)}},M0=new mn,hr=new N,Gc=new N,Xi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(Gc)),this.expandByPoint(hr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S0=0,yn=new fe,Vc=new Ge,ys=new N,fn=new mn,ur=new mn,Fn=new N,ko=new N,Go=new N,we=class i extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qm(t)?Os:Us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Vc.lookAt(t),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,fn.min),Go.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(ko.addVectors(fn.min,ur.min),Go.addVectors(fn.max,ur.max),fn.expandByPoint(ko),fn.expandByPoint(Go)):(fn.expandByPoint(ur.min),fn.expandByPoint(ur.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fn.fromBufferAttribute(a,c),l&&(ys.fromBufferAttribute(t,c),Fn.add(ys)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new en(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let h=new N,d=new N,f=new N,p=new bt,u=new bt,y=new bt,g=new N,m=new N;function v(P,I,z){c[P]=c[I]=c[z]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,z),p.fromBufferAttribute(r,P),u.fromBufferAttribute(r,I),y.fromBufferAttribute(r,z),d.sub(h),f.sub(h),u.sub(p),y.sub(p);let H=1/(u.x*y.y-y.x*u.y);isFinite(H)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(f,-u.y).multiplyScalar(H),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-y.x).multiplyScalar(H),a[P].add(g),a[I].add(g),a[z].add(g),l[P].add(m),l[I].add(m),l[z].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let P=0,I=w.length;P<I;++P){let z=w[P],H=z.start,C=z.count;for(let O=H,V=Math.min(t.count,H+C);O<V;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let b=new N,T=new N,S=new N,_=new N;function M(P){S.fromBufferAttribute(s,P),_.copy(S);let I=a[P];b.copy(I),b.sub(S.multiplyScalar(S.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(_.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(_,b).normalize()),T.crossVectors(_,I);let H=T.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,H)}for(let P=0,I=n.count;P<I;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let f=0,p=t.count;f<p;f+=3){let u=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,u=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let m=0;m<h;m++)f[u++]=c[p++]}return new en(f,h,d)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Dd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Dd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var tn=new N,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Nl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Fh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bh(t,this.data.array)}},Hc=new N,w0=new N,T0=new ee,ke=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hc.subVectors(n,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||T0.getNormalMatrix(t),s=this.coplanarPoint(Hc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},E0=0,Cn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=Ys,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mh,this.blendDst=gh,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ke().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Bs=class extends Cn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vs,dr=new N,bs=new N,Ms=new N,Ss=new bt,fr=new bt,Wf=new fe,Vo=new N,pr=new N,Ho=new N,Nd=new bt,Wc=new bt,Ud=new bt,Hn=class extends Ge{constructor(t=new Bs){if(super(),this.isSprite=!0,this.type="Sprite",vs===void 0){vs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rr(e,5);vs.setIndex([0,1,2,0,2,3]),vs.setAttribute("position",new Fs(n,3,0,!1)),vs.setAttribute("uv",new Fs(n,2,3,!1))}this.geometry=vs,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Jt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),bs.setFromMatrixScale(this.matrixWorld),Wf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&bs.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Wo(Vo.set(-.5,-.5,0),Ms,o,bs,s,r),Wo(pr.set(.5,-.5,0),Ms,o,bs,s,r),Wo(Ho.set(.5,.5,0),Ms,o,bs,s,r),Nd.set(0,0),Wc.set(1,0),Ud.set(1,1);let a=t.ray.intersectTriangle(Vo,pr,Ho,!1,dr);if(a===null&&(Wo(pr.set(-.5,.5,0),Ms,o,bs,s,r),Wc.set(0,1),a=t.ray.intersectTriangle(Vo,Ho,pr,!1,dr),a===null))return;let l=t.ray.origin.distanceTo(dr);l<t.near||l>t.far||e.push({distance:l,point:dr.clone(),uv:Ns.getInterpolation(dr,Vo,pr,Ho,Nd,Wc,Ud,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Wo(i,t,e,n,s,r){Ss.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(fr.x=r*Ss.x-s*Ss.y,fr.y=s*Ss.x+r*Ss.y):fr.copy(Ss),i.copy(t),i.x+=fr.x,i.y+=fr.y,i.applyMatrix4(Wf)}var ii=new N,Xc=new N,Xo=new N,qo=new N,vi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xc.copy(t).add(e).multiplyScalar(.5),Xo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(Xc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Xo),a=qo.dot(this.direction),l=-qo.dot(Xo),c=qo.lengthSq(),h=Math.abs(1-o*o),d,f,p,u;if(h>0)if(d=o*l-a,f=o*a-l,u=r*h,d>=0)if(f>=-u)if(f<=u){let y=1/h;d*=y,f*=y,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Xc).addScaledVector(Xo,f),p}intersectSphere(t,e){if(t.radius<0)return null;ii.subVectors(t.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,p=t.z-o.z,u=e.x-o.x,y=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,w=n.z-o.z,b=Math.abs(l),T=Math.abs(c),S=Math.abs(h),_,M,P,I,z,H,C,O,V,K,X,j;if(b>=T&&b>=S?(P=l,H=d,V=u,j=m,l>=0?(_=c,M=h,I=f,z=p,C=y,O=g,K=v,X=w):(_=h,M=c,I=p,z=f,C=g,O=y,K=w,X=v)):T>=S?(P=c,H=f,V=y,j=v,c>=0?(_=h,M=l,I=p,z=d,C=g,O=u,K=w,X=m):(_=l,M=h,I=d,z=p,C=u,O=g,K=m,X=w)):(P=h,H=p,V=g,j=w,h>=0?(_=l,M=c,I=d,z=f,C=u,O=y,K=m,X=v):(_=c,M=l,I=f,z=d,C=y,O=u,K=v,X=m)),P===0)return null;let J=_/P,ct=M/P,yt=1/P,vt=I-J*H,kt=z-ct*H,lt=C-J*V,k=O-ct*V,tt=K-J*j,gt=X-ct*j,ht=tt*k-gt*lt,xt=vt*gt-kt*tt,Ft=lt*kt-k*vt;if(s){if(ht<0||xt<0||Ft<0)return null}else if((ht<0||xt<0||Ft<0)&&(ht>0||xt>0||Ft>0))return null;let Et=ht+xt+Ft;if(Et===0)return null;let Pt=yt*(ht*H+xt*V+Ft*j);return(Et>0?Pt<0:Pt>0)?null:this.at(Pt/Et,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ea=class extends Cn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Od=new fe,Gi=new vi,Yo=new Xi,Fd=new N,Zo=new N,Ko=new N,Jo=new N,Bd=new N,zd=new N,kd=new N,$o=new bt,jo=new bt,Qo=new bt,qc=new ve,ta=new ve,Gd=new N,ea=new N,ge=class extends Ge{constructor(t=new we,e=new Ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ta.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(qc.fromBufferAttribute(o[c],e),a?ta.addScaledVector(qc,d):ta.addScaledVector(qc.sub(n),d))}n.add(ta)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Yo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Yo,Fd)===null||Gi.origin.distanceToSquared(Fd)>(t.far-t.near)**2))&&(Od.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Od),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,y=f.length;u<y;u++){let g=f[u],m=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){let S=a.getX(b),_=a.getX(b+1),M=a.getX(b+2);s=na(this,m,t,n,c,h,d,S,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=u,m=y;g<m;g+=3){let v=a.getX(g),w=a.getX(g+1),b=a.getX(g+2);s=na(this,o,t,n,c,h,d,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,y=f.length;u<y;u++){let g=f[u],m=o[g.materialIndex],v=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let b=v,T=w;b<T;b+=3){let S=b,_=b+1,M=b+2;s=na(this,m,t,n,c,h,d,S,_,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=u,m=y;g<m;g+=3){let v=g,w=g+1,b=g+2;s=na(this,o,t,n,c,h,d,v,w,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function A0(i,t,e,n,s,r,o,a){let l;if(t.side===He?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ai,a),l===null)return null;ea.copy(a),ea.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Zo),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,Jo);let h=A0(i,t,e,n,Zo,Ko,Jo,Gd);if(h){let d=new N;Ns.getBarycoord(Gd,Zo,Ko,Jo,d),s&&(i.getVertexAttribute("uv",a,$o),i.getVertexAttribute("uv",l,jo),i.getVertexAttribute("uv",c,Qo),h.uv=new bt().addScaledVector($o,d.x).addScaledVector(jo,d.y).addScaledVector(Qo,d.z)),r&&(i.getVertexAttribute("uv1",a,$o),i.getVertexAttribute("uv1",l,jo),i.getVertexAttribute("uv1",c,Qo),h.uv1=new bt().addScaledVector($o,d.x).addScaledVector(jo,d.y).addScaledVector(Qo,d.z)),o&&(i.getVertexAttribute("normal",a,Bd),i.getVertexAttribute("normal",l,zd),i.getVertexAttribute("normal",c,kd),h.normal=new N().addScaledVector(Bd,d.x).addScaledVector(zd,d.y).addScaledVector(kd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};Ns.getNormal(Zo,Ko,Jo,f.normal),h.face=f,h.barycoord=d}return h}var Aa=class extends sn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ee,h=Ee,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=new Xi,R0=new bt(.5,.5),ia=new N,bi=class{constructor(t=new ke,e=new ke,n=new ke,s=new ke,r=new ke,o=new ke){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],p=r[7],u=r[8],y=r[9],g=r[10],m=r[11],v=r[12],w=r[13],b=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,m-u,T-v).normalize(),s[1].setComponents(c+o,p+h,m+u,T+v).normalize(),s[2].setComponents(c+a,p+d,m+y,T+w).normalize(),s[3].setComponents(c-a,p-d,m-y,T-w).normalize(),n)s[4].setComponents(l,f,g,b).normalize(),s[5].setComponents(c-l,p-f,m-g,T-b).normalize();else if(s[4].setComponents(c-l,p-f,m-g,T-b).normalize(),e===vn)s[5].setComponents(c+l,p+f,m+g,T+b).normalize();else if(e===Cs)s[5].setComponents(l,f,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=R0.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new fe,Ra=class i{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ca=class extends Cn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hd=new fe,eh=new vi,sa=new Xi,ra=new N,Cr=class extends Ge{constructor(t=new we,e=new Ca){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Hd.copy(s).invert(),eh.copy(t.ray).applyMatrix4(Hd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let u=f,y=p;u<y;u++){let g=c.getX(u);ra.fromBufferAttribute(d,g),Wd(ra,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let u=f,y=p;u<y;u++)ra.fromBufferAttribute(d,u),Wd(ra,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wd(i,t,e,n,s,r,o){let a=eh.distanceSqToPoint(i);if(a<e){let l=new N;eh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pr=class extends sn{constructor(t=[],e=li,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ri=class extends sn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends sn{constructor(t,e,n=Pn,s,r,o,a=Ee,l=Ee,c,h=Gn,d=1){if(h!==Gn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends oi{constructor(t,e=Pn,n=li,s,r,o=Ee,a=Ee,l,c=Gn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lr=class extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gn=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2));function u(y,g,m,v,w,b,T,S,_,M,P){let I=b/_,z=T/M,H=b/2,C=T/2,O=S/2,V=_+1,K=M+1,X=0,j=0,J=new N;for(let ct=0;ct<K;ct++){let yt=ct*z-C;for(let vt=0;vt<V;vt++){let kt=vt*I-H;J[y]=kt*v,J[g]=yt*w,J[m]=O,c.push(J.x,J.y,J.z),J[y]=0,J[g]=0,J[m]=S>0?1:-1,h.push(J.x,J.y,J.z),d.push(vt/_),d.push(1-ct/M),X+=1}}for(let ct=0;ct<M;ct++)for(let yt=0;yt<_;yt++){let vt=f+yt+V*ct,kt=f+yt+V*(ct+1),lt=f+(yt+1)+V*(ct+1),k=f+(yt+1)+V*ct;l.push(vt,kt,k),l.push(kt,lt,k),j+=6}a.addGroup(p,j,P),p+=j,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ze=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],p=[],u=0,y=[],g=n/2,m=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new le(d,3)),this.setAttribute("normal",new le(f,3)),this.setAttribute("uv",new le(p,2));function v(){let b=new N,T=new N,S=0,_=(e-t)/n;for(let M=0;M<=r;M++){let P=[],I=M/r,z=I*(e-t)+t;for(let H=0;H<=s;H++){let C=H/s,O=C*l+a,V=Math.sin(O),K=Math.cos(O);T.x=z*V,T.y=-I*n+g,T.z=z*K,d.push(T.x,T.y,T.z),b.set(V,_,K).normalize(),f.push(b.x,b.y,b.z),p.push(C,1-I),P.push(u++)}y.push(P)}for(let M=0;M<s;M++)for(let P=0;P<r;P++){let I=y[P][M],z=y[P+1][M],H=y[P+1][M+1],C=y[P][M+1];(t>0||P!==0)&&(h.push(I,z,C),S+=3),(e>0||P!==r-1)&&(h.push(z,H,C),S+=3)}c.addGroup(m,S,0),m+=S}function w(b){let T=u,S=new bt,_=new N,M=0,P=b===!0?t:e,I=b===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,g*I,0),f.push(0,I,0),p.push(.5,.5),u++;let z=u;for(let H=0;H<=s;H++){let O=H/s*l+a,V=Math.cos(O),K=Math.sin(O);_.x=P*K,_.y=g*I,_.z=P*V,d.push(_.x,_.y,_.z),f.push(0,I,0),S.x=V*.5+.5,S.y=K*.5*I+.5,p.push(S.x,S.y),u++}for(let H=0;H<s;H++){let C=T+H,O=z+H;b===!0?h.push(O,O+1,C):h.push(O+1,O,C),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class i extends Ze{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new fe;for(let p=0;p<=t;p++){let u=p/t;s[p]=this.getTangentAt(u,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,u))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],p*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends _n{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*d+this.aX,c=f*d+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends zs{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xd=new N,qd=new N,Yc=new zh,Zc=new zh,Kc=new zh,Ia=class extends _n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),u<1e-4&&(u=y),g<1e-4&&(g=y),Yc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,u,y,g),Zc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,u,y,g),Kc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,u,y,g)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Zc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Kc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Yc.calc(l),Zc.calc(l),Kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function C0(i,t){let e=1-i;return e*e*t}function P0(i,t){return 2*(1-i)*i*t}function I0(i,t){return i*i*t}function xr(i,t,e,n){return C0(i,t)+P0(i,e)+I0(i,n)}function L0(i,t){let e=1-i;return e*e*e*t}function D0(i,t){let e=1-i;return 3*e*e*i*t}function N0(i,t){return 3*(1-i)*i*i*t}function U0(i,t){return i*i*i*t}function yr(i,t,e,n,s){return L0(i,t)+D0(i,e)+N0(i,n)+U0(i,s)}var Nr=class extends _n{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends _n{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(yr(t,s.x,r.x,o.x,a.x),yr(t,s.y,r.y,o.y,a.y),yr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ur=class extends _n{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends _n{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends _n{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Na=class extends _n{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(xr(t,s.x,r.x,o.x),xr(t,s.y,r.y,o.y),xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qi=class extends _n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Yd(a,l.x,c.x,h.x,d.x),Yd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Ia,CubicBezierCurve:Nr,CubicBezierCurve3:La,EllipseCurve:zs,LineCurve:Ur,LineCurve3:Da,QuadraticBezierCurve:Or,QuadraticBezierCurve3:Na,SplineCurve:qi}),Ua=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yi=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ur(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Or(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Nr(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qi(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new zs(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ks=class extends Yi{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yi().fromJSON(s))}return this}};function O0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Xf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=G0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let f=e;f<s;f+=e){let p=i[f],u=i[f+1];p<a&&(a=p),u<l&&(l=u),p>h&&(h=p),u>d&&(d=u)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Fr(r,o,e,a,l,c,0),o}function Xf(i,t,e,n,s){let r;if(s===j0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Zd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Zd(o/n|0,i[o],i[o+1],r);return r&&Gs(r,r.next)&&(zr(r),r=r.next),r}function Zi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gs(e,e.next)||Te(e.prev,e,e.next)===0)){if(zr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&q0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?B0(i,n,s,r):F0(i)){t.push(l.i,i.i,c.i),zr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=z0(Zi(i),t),Fr(i,t,e,n,s,r,2)):o===2&&k0(i,t,e,n,s,r):Fr(Zi(i),t,e,n,s,r,1);break}}}function F0(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=f&&u.y>=d&&u.y<=p&&mr(s,a,r,l,o,c,u.x,u.y)&&Te(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function B0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,p=Math.min(a,l,c),u=Math.min(h,d,f),y=Math.max(a,l,c),g=Math.max(h,d,f),m=ih(p,u,t,e,n),v=ih(y,g,t,e,n),w=i.prevZ,b=i.nextZ;for(;w&&w.z>=m&&b&&b.z<=v;){if(w.x>=p&&w.x<=y&&w.y>=u&&w.y<=g&&w!==s&&w!==o&&mr(a,h,l,d,c,f,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,b.x>=p&&b.x<=y&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&mr(a,h,l,d,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=y&&w.y>=u&&w.y<=g&&w!==s&&w!==o&&mr(a,h,l,d,c,f,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=y&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&mr(a,h,l,d,c,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function z0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gs(n,s)&&Yf(n,e,e.next,s)&&Br(n,s)&&Br(s,n)&&(t.push(n.i,e.i,s.i),zr(e),zr(e.next),e=i=s),e=e.next}while(e!==i);return Zi(e)}function k0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K0(o,a)){let l=Zf(o,a);o=Zi(o,o.next),l=Zi(l,l.next),Fr(o,t,e,n,s,r,0),Fr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function G0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Z0(c))}s.sort(V0);for(let r=0;r<s.length;r++)e=H0(s[r],e);return e}function V0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function H0(i,t){let e=W0(i,t);if(!e)return t;let n=Zf(e,i);return Zi(n,n.next),Zi(e,e.next)}function W0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Gs(i,e))return e;do{if(Gs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&qf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Br(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&X0(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function X0(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function q0(i,t,e,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Y0(s)}function Y0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function ih(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Z0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function mr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qf(i,t,e,n,s,r,o,a)}function K0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!J0(i,t)&&(Br(i,t)&&Br(t,i)&&$0(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||Gs(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gs(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){let s=aa(Te(i,t,e)),r=aa(Te(i,t,n)),o=aa(Te(e,n,i)),a=aa(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||o===0&&oa(e,i,n)||a===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function J0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Br(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function $0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zf(i,t){let e=sh(i.i,i.x,i.y),n=sh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zd(i,t,e,n){let s=sh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function zr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function j0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var rh=class{static triangulate(t,e,n=2){return O0(t,e,n)}},Hi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Kd(t),Jd(n,t);let o=t.length;e.forEach(Kd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Jd(n,e[l]);let a=rh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var kr=class i extends we{constructor(t=new ks([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Q0,w,b=!1,T,S,_,M;if(m){w=m.getSpacedPoints(h),b=!0,f=!1;let st=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,st),S=new N,_=new N,M=new N}f||(g=0,p=0,u=0,y=0);let P=a.extractPoints(c),I=P.shape,z=P.holes;!Hi.isClockWise(I)&&(I=I.reverse());for(let st=0,_t=z.length;st<_t;st++){let wt=z[st];Hi.isClockWise(wt)&&(z[st]=wt.reverse())}function C(st){let wt=10000000000000001e-36,Nt=st[0];for(let Rt=1;Rt<=st.length;Rt++){let L=Rt%st.length,D=st[L],U=D.x-Nt.x,F=D.y-Nt.y,W=U*U+F*F,R=Math.max(Math.abs(D.x),Math.abs(D.y),Math.abs(Nt.x),Math.abs(Nt.y)),ot=wt*R*R;if(W<=ot){st.splice(L,1),Rt--;continue}Nt=D}}C(I),z.forEach(C);let O=z.length,V=I;for(let st=0;st<O;st++){let _t=z[st];I=I.concat(_t)}function K(st,_t,wt){return _t||Jt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(_t,wt)}let X=I.length;function j(st,_t,wt){let Nt,Rt,L,D=st.x-_t.x,U=st.y-_t.y,F=wt.x-st.x,W=wt.y-st.y,R=D*D+U*U,ot=D*W-U*F;if(Math.abs(ot)>Number.EPSILON){let Y=Math.sqrt(R),q=Math.sqrt(F*F+W*W),Q=_t.x-U/Y,ft=_t.y+D/Y,$=wt.x-W/q,nt=wt.y+F/q,E=(($-Q)*W-(nt-ft)*F)/(D*W-U*F);Nt=Q+D*E-st.x,Rt=ft+U*E-st.y;let x=Nt*Nt+Rt*Rt;if(x<=2)return new bt(Nt,Rt);L=Math.sqrt(x/2)}else{let Y=!1;D>Number.EPSILON?F>Number.EPSILON&&(Y=!0):D<-Number.EPSILON?F<-Number.EPSILON&&(Y=!0):Math.sign(U)===Math.sign(W)&&(Y=!0),Y?(Nt=-U,Rt=D,L=Math.sqrt(R)):(Nt=D,Rt=U,L=Math.sqrt(R/2))}return new bt(Nt/L,Rt/L)}let J=[];for(let st=0,_t=V.length,wt=_t-1,Nt=st+1;st<_t;st++,wt++,Nt++)wt===_t&&(wt=0),Nt===_t&&(Nt=0),J[st]=j(V[st],V[wt],V[Nt]);let ct=[],yt,vt=J.concat();for(let st=0,_t=O;st<_t;st++){let wt=z[st];yt=[];for(let Nt=0,Rt=wt.length,L=Rt-1,D=Nt+1;Nt<Rt;Nt++,L++,D++)L===Rt&&(L=0),D===Rt&&(D=0),yt[Nt]=j(wt[Nt],wt[L],wt[D]);ct.push(yt),vt=vt.concat(yt)}let kt;if(g===0)kt=Hi.triangulateShape(V,z);else{let st=[],_t=[];for(let wt=0;wt<g;wt++){let Nt=wt/g,Rt=p*Math.cos(Nt*Math.PI/2),L=u*Math.sin(Nt*Math.PI/2)+y;for(let D=0,U=V.length;D<U;D++){let F=K(V[D],J[D],L);xt(F.x,F.y,-Rt),Nt===0&&st.push(F)}for(let D=0,U=O;D<U;D++){let F=z[D];yt=ct[D];let W=[];for(let R=0,ot=F.length;R<ot;R++){let Y=K(F[R],yt[R],L);xt(Y.x,Y.y,-Rt),Nt===0&&W.push(Y)}Nt===0&&_t.push(W)}}kt=Hi.triangulateShape(st,_t)}let lt=kt.length,k=u+y;for(let st=0;st<X;st++){let _t=f?K(I[st],vt[st],k):I[st];b?(_.copy(T.normals[0]).multiplyScalar(_t.x),S.copy(T.binormals[0]).multiplyScalar(_t.y),M.copy(w[0]).add(_).add(S),xt(M.x,M.y,M.z)):xt(_t.x,_t.y,0)}for(let st=1;st<=h;st++)for(let _t=0;_t<X;_t++){let wt=f?K(I[_t],vt[_t],k):I[_t];b?(_.copy(T.normals[st]).multiplyScalar(wt.x),S.copy(T.binormals[st]).multiplyScalar(wt.y),M.copy(w[st]).add(_).add(S),xt(M.x,M.y,M.z)):xt(wt.x,wt.y,d/h*st)}for(let st=g-1;st>=0;st--){let _t=st/g,wt=p*Math.cos(_t*Math.PI/2),Nt=u*Math.sin(_t*Math.PI/2)+y;for(let Rt=0,L=V.length;Rt<L;Rt++){let D=K(V[Rt],J[Rt],Nt);xt(D.x,D.y,d+wt)}for(let Rt=0,L=z.length;Rt<L;Rt++){let D=z[Rt];yt=ct[Rt];for(let U=0,F=D.length;U<F;U++){let W=K(D[U],yt[U],Nt);b?xt(W.x,W.y+w[h-1].y,w[h-1].x+wt):xt(W.x,W.y,d+wt)}}}tt(),gt();function tt(){let st=s.length/3;if(f){let _t=0,wt=X*_t;for(let Nt=0;Nt<lt;Nt++){let Rt=kt[Nt];Ft(Rt[2]+wt,Rt[1]+wt,Rt[0]+wt)}_t=h+g*2,wt=X*_t;for(let Nt=0;Nt<lt;Nt++){let Rt=kt[Nt];Ft(Rt[0]+wt,Rt[1]+wt,Rt[2]+wt)}}else{for(let _t=0;_t<lt;_t++){let wt=kt[_t];Ft(wt[2],wt[1],wt[0])}for(let _t=0;_t<lt;_t++){let wt=kt[_t];Ft(wt[0]+X*h,wt[1]+X*h,wt[2]+X*h)}}n.addGroup(st,s.length/3-st,0)}function gt(){let st=s.length/3,_t=0;ht(V,_t),_t+=V.length;for(let wt=0,Nt=z.length;wt<Nt;wt++){let Rt=z[wt];ht(Rt,_t),_t+=Rt.length}n.addGroup(st,s.length/3-st,1)}function ht(st,_t){let wt=st.length;for(;--wt>=0;){let Nt=wt,Rt=wt-1;Rt<0&&(Rt=st.length-1);for(let L=0,D=h+g*2;L<D;L++){let U=X*L,F=X*(L+1),W=_t+Nt+U,R=_t+Rt+U,ot=_t+Rt+F,Y=_t+Nt+F;Et(W,R,ot,Y)}}}function xt(st,_t,wt){l.push(st),l.push(_t),l.push(wt)}function Ft(st,_t,wt){Pt(st),Pt(_t),Pt(wt);let Nt=s.length/3,Rt=v.generateTopUV(n,s,Nt-3,Nt-2,Nt-1);Lt(Rt[0]),Lt(Rt[1]),Lt(Rt[2])}function Et(st,_t,wt,Nt){Pt(st),Pt(_t),Pt(Nt),Pt(_t),Pt(wt),Pt(Nt);let Rt=s.length/3,L=v.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);Lt(L[0]),Lt(L[1]),Lt(L[3]),Lt(L[1]),Lt(L[2]),Lt(L[3])}function Pt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Lt(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nh[s.type]().fromJSON(s)),new i(n,t.options)}},Q0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],p=t[s*3+1],u=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-d),new bt(f,1-u),new bt(y,1-m)]:[new bt(a,1-l),new bt(h,1-d),new bt(p,1-u),new bt(g,1-m)]}};function tg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gr=class i extends we{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new N,f=new bt,p=new N,u=new N,y=new N,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,p.x=m*1,p.y=-g,p.z=m*0,u.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(u)}for(let v=0;v<=e;v++){let w=n+v*h*s,b=Math.sin(w),T=Math.cos(w);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*b,d.y=t[S].y,d.z=t[S].x*T,o.push(d.x,d.y,d.z),f.x=v/e,f.y=S/(t.length-1),a.push(f.x,f.y);let _=l[3*S+0]*b,M=l[3*S+1],P=l[3*S+0]*T;c.push(_,M,P)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let b=w+v*t.length,T=b,S=b+t.length,_=b+t.length+1,M=b+1;r.push(T,S,M),r.push(_,M,S)}this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("uv",new le(a,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Vr=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],u=[],y=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let w=0;w<c;w++){let b=w*d-r;u.push(b,-v,0),y.push(0,0,1),g.push(w/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let w=v+c*m,b=v+c*(m+1),T=v+1+c*(m+1),S=v+1+c*m;p.push(w,b,S),p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ke=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,f=new N,p=[],u=[],y=[],g=[];for(let m=0;m<=n;m++){let v=[],w=m/n,b=o+w*a,T=t*Math.cos(b),S=Math.sqrt(t*t-T*T),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let M=0;M<=e;M++){let P=M/e,I=s+P*r;d.x=-S*Math.cos(I),d.y=T,d.z=S*Math.sin(I),u.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(P+_,1-w),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let w=h[m][v+1],b=h[m][v],T=h[m+1][v],S=h[m+1][v+1];(m!==0||o>0)&&p.push(w,b,S),(m!==n-1||l<Math.PI)&&p.push(b,T,S)}this.setIndex(p),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ai=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new N,p=new N,u=new N;for(let y=0;y<=n;y++){let g=o+y/n*a;for(let m=0;m<=s;m++){let v=m/s*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),u.subVectors(p,f).normalize(),h.push(u.x,u.y,u.z),d.push(m/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,v=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,b=(s+1)*y+g;l.push(m,v,b),l.push(v,w,b)}this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($d(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($d(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=ns(i[e]);for(let s in n)t[s]=n[s]}return t}function $d(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function eg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Kf={clone:ns,merge:Je},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ig=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Cn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=ig,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=eg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new fe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oa=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},an=class extends Cn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Hr=class extends Cn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fa=class extends Cn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends Cn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function la(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends Mi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qc:r=t,a=2*e-n;break;case th:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:o=t,l=2*n-e;break;case th:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,u=(n-e)/(s-e),y=u*u,g=y*u,m=-f*g+2*f*y-f*u,v=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*u+1,w=(-1-p)*g+(1.5+p)*y+.5*u,b=p*g-p*y;for(let T=0;T!==a;++T)r[T]=m*o[h+T]+v*o[c+T]+w*o[l+T]+b*o[d+T];return r}},ka=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Ga=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Va=class extends Mi{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(s-e),y=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*u;return r}let f=a*2,p=t-1;for(let u=0;u!==a;++u){let y=o[c+u],g=o[l+u],m=p*f+u*2,v=d[m],w=d[m+1],b=t*f+u*2,T=h[b],S=h[b+1],_=rg(n,e,v,T,s);r[u]=Jf(_,y,w,S,g)}return r}};function Jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function sg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function rg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Jf(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=sg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),la(t.settings)&&(n.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case vr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case $c:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return $c}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;la(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;la(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Jt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Jt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Jt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let u=0;u!==n;++u){let y=e[d+u];if(y!==e[f+u]||y!==e[p+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ma;var Si=class extends xn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=vr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Wa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="number";var Xa=class extends Mi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ue.slerpFlat(r,0,o,c-a,o,c,l);return r}},Wr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};Wr.prototype.ValueTypeName="quaternion";Wr.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends xn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=vr;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],u=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$f=new Ya,Za=class{constructor(t){this.manager=t!==void 0?t:$f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ki=class extends Ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends Ki{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Jc=new fe,tf=new N,ef=new N,Vs=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tf.setFromMatrixPosition(t.matrixWorld),e.position.copy(tf),ef.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ef),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Jc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ca=new N,ha=new Ue,Bn=new N,qr=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ha,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xi=new N,nf=new bt,sf=new bt,Ve=class extends qr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wi*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,nf,sf),e.subVectors(sf,nf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},oh=class extends Vs{constructor(){super(new Ve(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Wi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Hs=class extends Ki{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},ah=class extends Vs{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0}},Ws=class extends Ki{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yr=class extends qr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lh=class extends Vs{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Ki{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ts=-90,Es=1,Xs=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(Ts,Es,t,e);s.layers=this.layers,this.add(s);let r=new Ve(Ts,Es,t,e);r.layers=this.layers,this.add(r);let o=new Ve(Ts,Es,t,e);o.layers=this.layers,this.add(o);let a=new Ve(Ts,Es,t,e);a.layers=this.layers,this.add(a);let l=new Ve(Ts,Es,t,e);l.layers=this.layers,this.add(l);let c=new Ve(Ts,Es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},Ka=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",og=new RegExp("["+Gh+"]","g"),Vh="[^"+Gh+"]",ag="[^"+Gh.replace("\\.","")+"]",lg=/((?:WC+[\/:])*)/.source.replace("WC",Vh),cg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),dg=new RegExp("^"+lg+cg+hg+ug+"$"),fg=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],ch=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=dg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ch;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hM=new Float32Array(1);var rf=new fe,Kr=class{constructor(t,e,n=0,s=1/0){this.ray=new vi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rf),this}intersectObject(t,e=!0,n=[]){return hh(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)hh(t[s],this,n,e);return n.sort(of),n}};function of(i,t){return i.distance-t.distance}function hh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)hh(r[o],t,e,!0)}}var Wn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var Jr=class extends Rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Hh(i,t,e,n){let s=pg(n);switch(e){case Rh:return i*t;case Ph:return i*t/s.components*s.byteLength;case el:return i*t/s.components*s.byteLength;case Ci:return i*t*2/s.components*s.byteLength;case nl:return i*t*2/s.components*s.byteLength;case Ch:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case il:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(t,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(t,8)/2;case ll:case cl:case ul:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case ro:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oo:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pg(i){switch(i){case ln:case wh:return{byteLength:1,components:1};case Zs:case Th:case In:return{byteLength:2,components:1};case Qa:case tl:return{byteLength:2,components:4};case Pn:case ja:case cn:return{byteLength:4,components:1};case Eh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vg(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let p=0;for(let u=1;u<f.length;u++){let y=f[p],g=f[u];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,f[p]=g)}f.length=p+1;for(let u=0,y=f.length;u<y;u++){let g=f[u];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mg=`#ifdef USE_ALPHAHASH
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
#endif`,Sg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`vec3 transformedNormal = objectNormal;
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
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jg="gl_FragColor = linearToOutputTexel( gl_FragColor );",$g=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jg=`#ifdef USE_ENVMAP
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
#endif`,Qg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,e_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,n_=`#ifdef USE_ENVMAP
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
#endif`,i_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a_=`#ifdef USE_GRADIENTMAP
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
}`,l_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,h_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,d_=`#ifdef USE_ANISOTROPY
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
#endif`,f_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,__=`PhysicalMaterial material;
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
#endif`,x_=`uniform sampler2D dfgLUT;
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
}`,y_=`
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
#endif`,v_=`#if defined( RE_IndirectDiffuse )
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
#endif`,b_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,S_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,A_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,R_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,P_=`#if defined( USE_POINTS_UV )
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
#endif`,I_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N_=`#if defined( USE_MORPHCOLORS )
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
#endif`,U_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`#ifdef USE_MORPHTARGETS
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
#endif`,F_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,W_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,X_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Y_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,J_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,j_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ex=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Ox=`#define LAMBERT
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
}`,Fx=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,zx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Gx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Hx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,Zx=`uniform float size;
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:bg,alphahash_pars_fragment:Mg,alphamap_fragment:Sg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Ig,beginnormal_vertex:Lg,bsdfs:Dg,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Og,clipping_planes_pars_fragment:Fg,clipping_planes_pars_vertex:Bg,clipping_planes_vertex:zg,color_fragment:kg,color_pars_fragment:Gg,color_pars_vertex:Vg,color_vertex:Hg,common:Wg,defaultnormal_vertex:Xg,displacementmap_pars_vertex:qg,displacementmap_vertex:Yg,emissivemap_fragment:Zg,emissivemap_pars_fragment:Kg,colorspace_fragment:Jg,colorspace_pars_fragment:$g,envmap_fragment:jg,envmap_common_pars_fragment:Qg,envmap_pars_fragment:t_,envmap_pars_vertex:e_,envmap_physical_pars_fragment:d_,envmap_vertex:n_,fog_vertex:i_,fog_pars_vertex:s_,fog_fragment:r_,fog_pars_fragment:o_,gradientmap_pars_fragment:a_,lightmap_pars_fragment:l_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:h_,lights_pars_begin:u_,lights_toon_fragment:f_,lights_toon_pars_fragment:p_,lights_phong_fragment:m_,lights_phong_pars_fragment:g_,lights_physical_fragment:__,lights_physical_pars_fragment:x_,lights_fragment_begin:y_,lights_fragment_maps:v_,lights_fragment_end:b_,lightprobes_pars_fragment:M_,logdepthbuf_fragment:S_,logdepthbuf_pars_fragment:w_,logdepthbuf_pars_vertex:T_,logdepthbuf_vertex:E_,map_fragment:A_,map_pars_fragment:R_,map_particle_fragment:C_,map_particle_pars_fragment:P_,metalnessmap_fragment:I_,metalnessmap_pars_fragment:L_,morphinstance_vertex:D_,morphcolor_vertex:N_,morphnormal_vertex:U_,morphtarget_pars_vertex:O_,morphtarget_vertex:F_,normal_fragment_begin:B_,normal_fragment_maps:z_,normal_pars_fragment:k_,normal_pars_vertex:G_,normal_vertex:V_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:W_,clearcoat_normal_fragment_maps:X_,clearcoat_pars_fragment:q_,iridescence_pars_fragment:Y_,opaque_fragment:Z_,packing:K_,premultiplied_alpha_fragment:J_,project_vertex:$_,dithering_fragment:j_,dithering_pars_fragment:Q_,roughnessmap_fragment:tx,roughnessmap_pars_fragment:ex,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:_x,uv_vertex:xx,worldpos_vertex:yx,background_vert:vx,background_frag:bx,backgroundCube_vert:Mx,backgroundCube_frag:Sx,cube_vert:wx,cube_frag:Tx,depth_vert:Ex,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Ox,meshlambert_frag:Fx,meshmatcap_vert:Bx,meshmatcap_frag:zx,meshnormal_vert:kx,meshnormal_frag:Gx,meshphong_vert:Vx,meshphong_frag:Hx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:Zx,points_frag:Kx,shadow_vert:Jx,shadow_frag:$x,sprite_vert:jx,sprite_frag:Qx},uo=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:$i});r.uniforms.tEquirect.value=e;let o=new ge(s,r),a=e.minFilter;return e.minFilter===ts&&(e.minFilter=nn),new Xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Xs(1,10,null),this._boxMesh=new ge(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===li||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,t,e){return new uo(i,{minFilter:ts,generateMipmaps:t,type:In,colorSpace:br,depthBuffer:e})}function Js(i,t,e){return new on({name:i,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:He,blending:$i,depthTest:!1,depthWrite:!1})}function jf(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qf(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ty=256,tp=256,ey=512,qh=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lo(6/r),16),ty),a=Math.min(2*o,tp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bl(o,!1,!1),n.texture.minFilter=nn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ny());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===li||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lo(s),tp),ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ny(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Zn={basic:{uniforms:Je([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Je([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Je([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Je([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Je([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Je([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Je([Gt.points,Gt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Je([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Je([Gt.common,Gt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Je([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Je([Gt.sprite,Gt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:Je([Gt.common,Gt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:Je([Gt.lights,Gt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};Zn.physical={uniforms:Je([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Ul={r:0,b:0,g:0},iy=new fe,vp=new ee;vp.set(-1,0,0,0,1,0,0,0,1);function sy(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,p=new WeakMap,u=null;function y(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let _=S.mapping;(_===li||_===Ri||_===Qr||_===to)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(T):S=t.get(S)}return S}function g(T){let S=T.background,_=p.get(T);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(T,_));let M=T.backgroundBlurriness;if(_.texture!==S||_.version!==S.pmremVersion||_.blurriness!==M){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;u===null&&(u=new qh(i)),_.renderTarget=u.fromTexture(S,M,_.renderTarget),_.texture!==S&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),S.addEventListener("dispose",_.onTextureDispose),_.texture=S),_.version=S.pmremVersion,_.blurriness=M}return _.renderTarget.texture}function m(T){let S=!1,_=y(T);_===null?w(o,a):_&&_.isColor&&(w(_,1),S=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){let _=y(S);_&&_.isCubeTexture?(c===void 0&&(c=new ge(new gn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ns(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(S.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vp),c.material.toneMapped=ue.getTransfer(_.colorSpace)!==xe,(h!==_||d!==_.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ge(new Vr(2,2),new on({name:"BackgroundMaterial",uniforms:ns(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ue.getTransfer(_.colorSpace)!==xe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function w(T,S){T.getRGB(Ul,kh(i)),e.buffers.color.setClear(Ul.r,Ul.g,Ul.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(T,S=1){o.set(T),a=S,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,w(o,a)},render:m,addToRenderList:v,dispose:b}}function ry(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(z,H,C,O,V){let K=!1,X=d(z,O,C,H);r!==X&&(r=X,c(r.object)),K=p(z,O,C,V),K&&u(z,O,C,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,b(z,H,C,O),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function d(z,H,C,O){let V=O.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let X=z.isInstancedMesh===!0?z.id:0,j=K[X];j===void 0&&(j={},K[X]=j);let J=j[C.id];J===void 0&&(J={},j[C.id]=J);let ct=J[V];return ct===void 0&&(ct=f(l()),J[V]=ct),ct}function f(z){let H=[],C=[],O=[];for(let V=0;V<e;V++)H[V]=0,C[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:C,attributeDivisors:O,object:z,attributes:{},index:null}}function p(z,H,C,O){let V=r.attributes,K=H.attributes,X=0,j=C.getAttributes();for(let J in j)if(j[J].location>=0){let yt=V[J],vt=K[J];if(vt===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(vt=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(vt=z.instanceColor)),yt===void 0||yt.attribute!==vt||vt&&yt.data!==vt.data)return!0;X++}return r.attributesNum!==X||r.index!==O}function u(z,H,C,O){let V={},K=H.attributes,X=0,j=C.getAttributes();for(let J in j)if(j[J].location>=0){let yt=K[J];yt===void 0&&(J==="instanceMatrix"&&z.instanceMatrix&&(yt=z.instanceMatrix),J==="instanceColor"&&z.instanceColor&&(yt=z.instanceColor));let vt={};vt.attribute=yt,yt&&yt.data&&(vt.data=yt.data),V[J]=vt,X++}r.attributes=V,r.attributesNum=X,r.index=O}function y(){let z=r.newAttributes;for(let H=0,C=z.length;H<C;H++)z[H]=0}function g(z){m(z,0)}function m(z,H){let C=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;C[z]=1,O[z]===0&&(i.enableVertexAttribArray(z),O[z]=1),V[z]!==H&&(i.vertexAttribDivisor(z,H),V[z]=H)}function v(){let z=r.newAttributes,H=r.enabledAttributes;for(let C=0,O=H.length;C<O;C++)H[C]!==z[C]&&(i.disableVertexAttribArray(C),H[C]=0)}function w(z,H,C,O,V,K,X){X===!0?i.vertexAttribIPointer(z,H,C,V,K):i.vertexAttribPointer(z,H,C,O,V,K)}function b(z,H,C,O){y();let V=O.attributes,K=C.getAttributes(),X=H.defaultAttributeValues;for(let j in K){let J=K[j];if(J.location>=0){let ct=V[j];if(ct===void 0&&(j==="instanceMatrix"&&z.instanceMatrix&&(ct=z.instanceMatrix),j==="instanceColor"&&z.instanceColor&&(ct=z.instanceColor)),ct!==void 0){let yt=ct.normalized,vt=ct.itemSize,kt=t.get(ct);if(kt===void 0)continue;let lt=kt.buffer,k=kt.type,tt=kt.bytesPerElement,gt=k===i.INT||k===i.UNSIGNED_INT||ct.gpuType===ja;if(ct.isInterleavedBufferAttribute){let ht=ct.data,xt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ft=ct.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Et=0;Et<J.locationSize;Et++)m(J.location+Et,ht.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Et=0;Et<J.locationSize;Et++)g(J.location+Et);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Et=0;Et<J.locationSize;Et++)w(J.location+Et,vt/J.locationSize,k,yt,xt*tt,(Ft+vt/J.locationSize*Et)*tt,gt)}else{if(ct.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)m(J.location+ht,ct.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let ht=0;ht<J.locationSize;ht++)g(J.location+ht);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ht=0;ht<J.locationSize;ht++)w(J.location+ht,vt/J.locationSize,k,yt,vt*tt,vt/J.locationSize*ht*tt,gt)}}else if(X!==void 0){let yt=X[j];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(J.location,yt);break;case 3:i.vertexAttrib3fv(J.location,yt);break;case 4:i.vertexAttrib4fv(J.location,yt);break;default:i.vertexAttrib1fv(J.location,yt)}}}}v()}function T(){P();for(let z in n){let H=n[z];for(let C in H){let O=H[C];for(let V in O){let K=O[V];for(let X in K)h(K[X].object),delete K[X];delete O[V]}}delete n[z]}}function S(z){if(n[z.id]===void 0)return;let H=n[z.id];for(let C in H){let O=H[C];for(let V in O){let K=O[V];for(let X in K)h(K[X].object),delete K[X];delete O[V]}}delete n[z.id]}function _(z){for(let H in n){let C=n[H];for(let O in C){let V=C[O];if(V[z.id]===void 0)continue;let K=V[z.id];for(let X in K)h(K[X].object),delete K[X];delete V[z.id]}}}function M(z){for(let H in n){let C=n[H],O=z.isInstancedMesh===!0?z.id:0,V=C[O];if(V!==void 0){for(let K in V){let X=V[K];for(let j in X)h(X[j].object),delete X[j];delete V[K]}delete C[O],Object.keys(C).length===0&&delete n[H]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:v}}function oy(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ay(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Ln&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let M=_===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ln&&_!==cn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:u,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:b,maxSamples:T,samples:S}}function ly(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ke,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let u=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,w=v*4,b=m.clippingState||null;l.value=b,b=h(u,f,w,p);for(let T=0;T!==w;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,u){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,u!==!0||g===null){let m=p+y*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,b=p;w!==y;++w,b+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var ep=256,cy=3,hy=20,bp=256,Mp=16,uy=3,dy=new N,fy=new Qt,zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=dy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,u=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(fy));let g=new Xs(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=u,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ep,lo(t))}_fromTexture(t,e){t.mapping===li||t.mapping===Ri?this._setSize(t.image.length===0?ep:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Bl(t,!1,!1),n=Math.log2(t)-cy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=py(),this._integrationMaterial=my());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Mp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-uy)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function py(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bp}u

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
	`)}function my(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mp}},`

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
	`)}function gy(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hy}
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
	`)}function _y(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qr||p===to)if(t.has(f)){let u=t.get(f).texture;return a(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let y=new uo(u.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),a(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,u=p===Qr||p===to,y=p===li||p===Ri;if(u||y){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return n===null&&(n=new zl(i)),g=u?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return u&&v&&v.height>0||y&&v&&l(v)?(n===null&&(n=new zl(i)),g=u?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,p){return p===Qr?f.mapping=li:p===to&&(f.mapping=Ri),f}function l(f){let p=0,u=6;for(let y=0;y<u;y++)f[y]!==void 0&&p++;return p===u}function c(f){let p=f.target;p.removeEventListener("dispose",c);let u=t.get(p);u!==void 0&&(t.delete(p),u.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let u=e.get(p);u!==void 0&&(e.delete(p),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function xy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&kn("WebGLRenderer: "+n+" extension not supported."),s}}}function yy(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let y=r.get(u);y&&(t.remove(y),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(u){let y=u.attributes;for(let g in y)t.update(y[g],i.ARRAY_BUFFER)}function d(u){let y=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let v=y!==null?y.count:g.count-1,w=g.count>=65535?Os:Us,b=new w(Math.ceil(v/3)*6,1),T=b.array;if(y!==null){let _=y.array;m=y.version;for(let M=0,P=0;M<v;M+=3){let I=_[M+0],z=_[M+1],H=_[M+2];T[P++]=I,T[P++]=z,T[P++]=z,T[P++]=H,T[P++]=H,T[P++]=I}}else{m=g.version;for(let _=0,M=0;_<v;_+=3){let P=_+0,I=_+1,z=_+2;T[M++]=P,T[M++]=I,T[M++]=I,T[M++]=z,T[M++]=z,T[M++]=P}}b.version=m;let S=r.get(u);S&&t.remove(S),r.set(u,b)}function f(u){let y=r.get(u);if(y){let g=u.index;g!==null&&y.version<g.version&&d(u)}else d(u);return r.get(u)}function p(){for(let u in s){let y=s[u].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function vy(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function c(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=f[g];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function by(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function My(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let P=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;p===!0&&(w=1),u===!0&&(w=2),y===!0&&(w=3);let b=a.attributes.position.count*w,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*d),_=new Tr(S,b,T,d);_.type=cn,_.needsUpdate=!0;let M=w*4;for(let I=0;I<d;I++){let z=g[I],H=m[I],C=v[I],O=b*T*4*I;for(let V=0;V<z.count;V++){let K=V*M;p===!0&&(s.fromBufferAttribute(z,V),S[O+K+0]=s.x,S[O+K+1]=s.y,S[O+K+2]=s.z,S[O+K+3]=0),u===!0&&(s.fromBufferAttribute(H,V),S[O+K+4]=s.x,S[O+K+5]=s.y,S[O+K+6]=s.z,S[O+K+7]=0),y===!0&&(s.fromBufferAttribute(C,V),S[O+K+8]=s.x,S[O+K+9]=s.y,S[O+K+10]=s.z,S[O+K+11]=C.itemSize===4?s.w:1)}}f={count:d,texture:_,size:new bt(b,T)},n.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let u=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Sy(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wy={[_h]:"LINEAR_TONE_MAPPING",[xh]:"REINHARD_TONE_MAPPING",[yh]:"CINEON_TONE_MAPPING",[$r]:"ACES_FILMIC_TONE_MAPPING",[bh]:"AGX_TONE_MAPPING",[jr]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function Ty(i,t,e,n,s,r){let o=new pn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new we;h.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new Oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ge(h,d),p=new Yr(-1,1,1,-1,0,1),u=null,y=null,g=!1,m,v=null,w=[],b=!1,T=performance.now();this.setSize=function(S,_){o.setSize(S,_),a!==null&&a.setSize(S,_),l!==null&&l.setSize(S,_);for(let M=0;M<w.length;M++){let P=w[M];P.setSize&&P.setSize(S,_)}},this.setEffects=function(S){w=S,b=w.length>0&&w[0].isRenderPass===!0;let _=o.width,M=o.height;w.length>0&&a===null&&(a=new pn(_,M,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new pn(_,M,{type:In,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&w.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new oi(_,M),r===!0&&(c.format=qn,c.type=es)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<w.length;I++){let z=w[I];z.setSize&&z.setSize(_,M),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(S,_){if(g||S.toneMapping===Xn&&w.length===0)return!1;if(v=_,_!==null){let M=_.width,P=_.height;(o.width!==M||o.height!==P)&&this.setSize(M,P)}return b===!1&&S.setRenderTarget(o),m=S.toneMapping,S.toneMapping=Xn,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=m,g=!0;let _=performance.now(),M=(_-T)/1e3;T=_;let P=o,I=a;for(let z=0;z<w.length;z++){let H=w[z];H.enabled!==!1&&(H.render(S,I,P,M),H.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(u!==S.outputColorSpace||y!==S.toneMapping){u=S.outputColorSpace,y=S.toneMapping,d.defines={},ue.getTransfer(u)===xe&&(d.defines.SRGB_TRANSFER="");let z=wy[y];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(v),S.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Sp=new sn,wp=new oi(1,1),Tp=new Ir(1),Ep=new Tr,Ap=new Ta,Rp=new Pr,np=[],ip=[],sp=new Float32Array(16),rp=new Float32Array(9),op=new Float32Array(4);function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=np[s];if(r===void 0&&(r=new Float32Array(s),np[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gl(i,t){let e=ip[t];e===void 0&&(e=new Int32Array(t),ip[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ay(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;op.set(n),i.uniformMatrix2fv(this.addr,!1,op),Fe(e,n)}}function Iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;rp.set(n),i.uniformMatrix3fv(this.addr,!1,rp),Fe(e,n)}}function Ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Oe(e,n))return;sp.set(n),i.uniformMatrix4fv(this.addr,!1,sp),Fe(e,n)}}function Dy(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function Fy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function By(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function Vl(i){return i.version===0&&(i.compareFunction=Dh,i.needsUpdate=!0),i}function Gy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(wp):r=Sp,e.setTexture2D(t||r,s)}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ap,s)}function Hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(Tp):r=Rp,e.setTextureCube(t||r,s)}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ep,s)}function Xy(i){switch(i){case 5126:return Ey;case 35664:return Ay;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return Fy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(i,t){i.uniform1fv(this.addr,t)}function Yy(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Zy(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function Ky(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Jy(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $y(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jy(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qy(i,t){i.uniform1iv(this.addr,t)}function tv(i,t){i.uniform2iv(this.addr,t)}function ev(i,t){i.uniform3iv(this.addr,t)}function nv(i,t){i.uniform4iv(this.addr,t)}function iv(i,t){i.uniform1uiv(this.addr,t)}function sv(i,t){i.uniform2uiv(this.addr,t)}function rv(i,t){i.uniform3uiv(this.addr,t)}function ov(i,t){i.uniform4uiv(this.addr,t)}function av(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Vl(wp):o=Sp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ap,r[o])}function cv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Vl(Tp):o=Rp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function hv(i,t,e){let n=this.cache,s=t.length,r=Gl(e,s);Oe(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ep,r[o])}function uv(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Ky;case 35674:return Jy;case 35675:return $y;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xy(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function ap(i,t){i.seq.push(t),i.map[t.id]=t}function dv(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ap(e,c===void 0?new Yh(a,i,t):new Zh(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Kh(a),ap(e,d)),e=d}}}var Ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function lp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var fv=37297,pv=0;function mv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cp=new ee;function gv(i){ue._getMatrix(cp,ue.workingColorSpace,i);let t=`mat3( ${cp.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Mr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+mv(i.getShaderSource(t),a)}else return r}function _v(i,t){let e=gv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[_h]:"Linear",[xh]:"Reinhard",[yh]:"Cineon",[$r]:"ACESFilmic",[bh]:"AgX",[jr]:"Neutral",[vh]:"Custom"};function yv(i,t){let e=xv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new N;function vv(){ue.getLuminanceCoefficients(Ol);let i=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function Mv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ho(i){return i!==""}function up(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(wv,Tv)}function Tv(i,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fp(i){return i.replace(Ev,Av)}function Av(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Rv={[Ji]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Cv(i){return Rv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[Ri]:"ENVMAP_MODE_REFRACTION"};function Iv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[Rf]:"ENVMAP_BLENDING_MIX",[Cf]:"ENVMAP_BLENDING_ADD"};function Dv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[i.combine]||"ENVMAP_BLENDING_NONE"}function Nv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Cv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Iv(e),d=Dv(e),f=bv(e),p=Mv(r),u=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ho).join(`
`),g.length>0&&(g+=`
`)):(y=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),g=[pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?oe.tonemapping_pars_fragment:"",e.toneMapping!==Xn?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),vv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ho).join(`
`)),o=Jh(o),o=up(o,e),o=dp(o,e),a=Jh(a),a=up(a,e),a=dp(a,e),o=fp(o),a=fp(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+y+o,w=m+g+a,b=lp(s,s.VERTEX_SHADER,v),T=lp(s,s.FRAGMENT_SHADER,w);s.attachShader(u,b),s.attachShader(u,T),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function S(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(u)||"",H=s.getShaderInfoLog(b)||"",C=s.getShaderInfoLog(T)||"",O=z.trim(),V=H.trim(),K=C.trim(),X=!0,j=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,b,T);else{let J=hp(s,b,"vertex"),ct=hp(s,T,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+J+`
`+ct)}else O!==""?$t("WebGLProgram: Program Info Log:",O):(V===""||K==="")&&(j=!1);j&&(I.diagnostics={runnable:X,programLog:O,vertexShader:{log:V,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(b),s.deleteShader(T),_=new Ks(s,u),M=Sv(s,u)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(u,fv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=T,this}var Uv=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Ov(i){return i===Ci||i===ro||i===oo}function Fv(i,t,e,n,s,r){let o=new Ls,a=new $h,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function u(_,M,P,I,z,H){let C=I.fog,O=z.geometry,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||V,K),j=f[_.type],J=n.precision;_.precision!==null&&(J=n.getMaxPrecision(_.precision),J!==_.precision&&$t("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,yt=ct!==void 0?ct.length:0,vt=0;O.morphAttributes.position!==void 0&&(vt=1),O.morphAttributes.normal!==void 0&&(vt=2),O.morphAttributes.color!==void 0&&(vt=3);let kt,lt,k,tt;if(j){let zt=Zn[j];kt=zt.vertexShader,lt=zt.fragmentShader}else{kt=_.vertexShader,lt=_.fragmentShader;let zt=a.getVertexShaderStage(_),re=a.getFragmentShaderStage(_);a.update(_,zt,re),k=zt.id,tt=re.id}let gt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),xt=z.isInstancedMesh===!0,Ft=z.isBatchedMesh===!0,Et=!!_.map,Pt=!!_.matcap,Lt=!!X,st=Lt&&X.isPMREMTexture===!0,_t=!!_.aoMap,wt=!!_.lightMap,Nt=!!_.bumpMap&&_.wireframe===!1,Rt=!!_.normalMap,L=!!_.displacementMap,D=!!_.emissiveMap,U=!!_.metalnessMap,F=!!_.roughnessMap,W=_.anisotropy>0,R=_.clearcoat>0,ot=_.diffuseRoughness>0,Y=_.dispersion>0,q=_.retroreflectivity>0,Q=_.iridescence>0,ft=_.sheen>0,$=_.transmission>0,nt=W&&!!_.anisotropyMap,E=R&&!!_.clearcoatMap,x=R&&!!_.clearcoatNormalMap,G=R&&!!_.clearcoatRoughnessMap,at=ot&&!!_.diffuseRoughnessMap,et=Q&&!!_.iridescenceMap,St=Q&&!!_.iridescenceThicknessMap,At=ft&&!!_.sheenColorMap,dt=ft&&!!_.sheenRoughnessMap,pt=!!_.specularMap,It=!!_.specularColorMap,Ht=!!_.specularIntensityMap,B=$&&!!_.transmissionMap,mt=$&&!!_.thicknessMap,Mt=!!_.gradientMap,Ct=!!_.alphaMap,Dt=_.alphaTest>0,Bt=!!_.alphaHash,jt=!!_.extensions,Tt=Xn;_.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let se=st?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Zt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:kt,fragmentShader:lt,defines:_.defines,customVertexShaderID:k,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:Ft,batchingColor:Ft&&z._colorsTexture!==null,instancing:xt,instancingColor:xt&&z.instanceColor!==null,instancingMorph:xt&&z.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Pt,envMap:Lt,envMapMode:Lt&&X.mapping,envMapPMREM:st,envMapMaxLod:st?se.length-1:null,envMapSize:st?se[0].width:null,aoMap:_t,lightMap:wt,bumpMap:Nt,normalMap:Rt,displacementMap:L,emissiveMap:D,normalMapObjectSpace:Rt&&_.normalMapType===Lf,normalMapTangentSpace:Rt&&_.normalMapType===ao,packedNormalMap:Rt&&_.normalMapType===ao&&Ov(_.normalMap.format),metalnessMap:U,roughnessMap:F,anisotropy:W,anisotropyMap:nt,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:x,clearcoatRoughnessMap:G,diffuseRoughness:ot,diffuseRoughnessMap:at,dispersion:Y,retroreflection:q,iridescence:Q,iridescenceMap:et,iridescenceThicknessMap:St,sheen:ft,sheenColorMap:At,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:It,specularIntensityMap:Ht,transmission:$,transmissionMap:B,thicknessMap:mt,gradientMap:Mt,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Dt,alphaHash:Bt,combine:_.combine,mapUv:Et&&p(_.map.channel),aoMapUv:_t&&p(_.aoMap.channel),lightMapUv:wt&&p(_.lightMap.channel),bumpMapUv:Nt&&p(_.bumpMap.channel),normalMapUv:Rt&&p(_.normalMap.channel),displacementMapUv:L&&p(_.displacementMap.channel),emissiveMapUv:D&&p(_.emissiveMap.channel),metalnessMapUv:U&&p(_.metalnessMap.channel),roughnessMapUv:F&&p(_.roughnessMap.channel),anisotropyMapUv:nt&&p(_.anisotropyMap.channel),clearcoatMapUv:E&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(_.sheenRoughnessMap.channel),specularMapUv:pt&&p(_.specularMap.channel),specularColorMapUv:It&&p(_.specularColorMap.channel),specularIntensityMapUv:Ht&&p(_.specularIntensityMap.channel),transmissionMapUv:B&&p(_.transmissionMap.channel),thicknessMapUv:mt&&p(_.thicknessMap.channel),alphaMapUv:Ct&&p(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Rt||W),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(Et||Ct),fog:!!C,useFog:_.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&Rt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ht,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:vt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&ue.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:D&&_.emissiveMap.isVideoTexture===!0&&ue.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Ft)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)M.push(P),M.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(g(M,_),m(M,_)),M.push(_.customProgramCacheKey),M.join()}function g(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function v(_){let M=f[_.type],P;if(M){let I=Zn[M];P=Kf.clone(I.uniforms)}else P=_.uniforms;return P}function w(_,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new Nv(i,M,_,s),c.push(P),h.set(M,P)),P}function b(_){if(--_.usedTimes===0){let M=c.indexOf(_);c[M]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function T(_){a.remove(_)}function S(){a.dispose()}return{getParameters:u,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:S}}function Bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function mp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,u,y,g,m){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:u,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:g,group:m},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=u,v.materialVariant=o(f),v.groupOrder=y,v.renderOrder=f.renderOrder,v.z=g,v.group=m),t++,v}function l(f,p,u,y,g,m,v){v.reversedDepth===!0&&(g=-g);let w=a(f,p,u,y,g,m);u.transmission>0?n.push(w):u.transparent===!0?s.push(w):e.push(w)}function c(f,p,u,y,g,m){let v=a(f,p,u,y,g,m);u.transmission>0?n.unshift(v):u.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||zv),n.length>1&&n.sort(p||mp),s.length>1&&s.sort(p||mp)}function d(){for(let f=t,p=i.length;f<p;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function kv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new gp,i.set(n,[o])):s>=r.length?(o=new gp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Gv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Qt};break;case"SpotLight":e={position:new N,direction:new N,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Hv=0;function Wv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xv(i){let t=new Gv,e=Vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new fe,o=new fe;function a(c){let h=0,d=0,f=0,p=0,u=0,y=0,g=0,m=0,v=0,w=0,b=0,T=0,S=0,_=0,M=0,P=0;c.sort(Wv);for(let z=0,H=c.length;z<H;z++){let C=c[z],O=C.color,V=C.intensity,K=C.distance,X=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ci?X=C.shadow.map.texture:X=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*V,d+=O.g*V,f+=O.b*V;else if(C.isSunLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ct=e.get(C);ct.shadowIntensity=J.intensity,ct.shadowBias=J.bias,ct.shadowNormalBias=J.normalBias,ct.shadowRadius=J.radius,ct.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[u]=ct,n.sunShadowMap[u]=X;let yt=J.getViewportCount();for(let vt=0;vt<yt;vt++)n.sunShadowMatrix[y+vt]=J.getMatrix(vt),n.sunShadowCascade[y+vt]=J._cascadeData[vt];y+=yt,u++}n.sun[p]=j,p++}else if(C.isDirectionalLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,ct=e.get(C);ct.shadowIntensity=J.intensity,ct.shadowBias=J.bias,ct.shadowNormalBias=J.normalBias,ct.shadowRadius=J.radius,ct.shadowMapSize=J.mapSize,n.directionalShadow[g]=ct,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=C.shadow.matrix,T++}n.directional[g]=j,g++}else if(C.isSpotLight){let j=t.get(C);j.position.setFromMatrixPosition(C.matrixWorld),j.color.copy(O).multiplyScalar(V),j.distance=K,j.coneCos=Math.cos(C.angle),j.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),j.decay=C.decay,n.spot[v]=j;let J=C.shadow;if(C.map&&(n.spotLightMap[M]=C.map,M++,J.updateMatrices(C),C.castShadow&&P++),n.spotLightMatrix[v]=J.matrix,C.castShadow){let ct=e.get(C);ct.shadowIntensity=J.intensity,ct.shadowBias=J.bias,ct.shadowNormalBias=J.normalBias,ct.shadowRadius=J.radius,ct.shadowMapSize=J.mapSize,n.spotShadow[v]=ct,n.spotShadowMap[v]=X,_++}v++}else if(C.isRectAreaLight){let j=t.get(C);j.color.copy(O).multiplyScalar(V),j.halfWidth.set(C.width*.5,0,0),j.halfHeight.set(0,C.height*.5,0),n.rectArea[w]=j,w++}else if(C.isPointLight){let j=t.get(C);if(j.color.copy(C.color).multiplyScalar(C.intensity),j.distance=C.distance,j.decay=C.decay,C.castShadow){let J=C.shadow,ct=e.get(C);ct.shadowIntensity=J.intensity,ct.shadowBias=J.bias,ct.shadowNormalBias=J.normalBias,ct.shadowRadius=J.radius,ct.shadowMapSize=J.mapSize,ct.shadowCameraNear=J.camera.near,ct.shadowCameraFar=J.camera.far,n.pointShadow[m]=ct,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=C.shadow.matrix,S++}n.point[m]=j,m++}else if(C.isHemisphereLight){let j=t.get(C);j.skyColor.copy(C.color).multiplyScalar(V),j.groundColor.copy(C.groundColor).multiplyScalar(V),n.hemi[b]=j,b++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let I=n.hash;(I.sunLength!==p||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==w||I.hemiLength!==b||I.numSunShadows!==u||I.numDirectionalShadows!==T||I.numPointShadows!==S||I.numSpotShadows!==_||I.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=w,n.point.length=m,n.hemi.length=b,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-P,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=P,I.sunLength=p,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=w,I.hemiLength=b,I.numSunShadows=u,I.numDirectionalShadows=T,I.numPointShadows=S,I.numSpotShadows=_,I.numSpotMaps=M,n.version=Hv++)}function l(c,h){let d=0,f=0,p=0,u=0,y=0,g=0,m=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let b=c[v];if(b.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),f++}else if(b.isSpotLight){let T=n.spot[u];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let T=n.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),y++}else if(b.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function _p(i){let t=new Xv(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function qv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new _p(i),t.set(s,[a])):r>=o.length?(a=new _p(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`,Kv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Jv=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],xp=new fe,co=new N,Xh=new N;function $v(i,t,e){let n=new bi,s=new bt,r=new bt,o=new ve,a=new Fa,l=new Ba,c={},h=e.maxTextureSize,d={[Ai]:He,[He]:Ai,[Ce]:Ce},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Yv,fragmentShader:Zv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let u=new we;u.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ge(u,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ji;let m=this.type;this.render=function(S,_,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===cf&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ji);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),H=i.state;H.setBlending($i),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let C=m!==this.type;C&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let K=S[O],X=K.shadow;if(X===void 0){$t("WebGLShadowMap:",K,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let j=X.getFrameExtents();s.multiply(j),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||C===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===qs){if(K.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new pn(s.x,s.y,{format:Ci,type:In,minFilter:nn,magFilter:nn,generateMipmaps:!1}),X.map.texture.name=K.name+".shadowMap",X.map.depthTexture=new oi(s.x,s.y,cn),X.map.depthTexture.name=K.name+".shadowMapDepth",X.map.depthTexture.format=Gn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee}else K.isPointLight?(X.map=new uo(s.x),X.map.depthTexture=new Ir(s.x,Pn)):(X.map=new pn(s.x,s.y),X.map.depthTexture=new oi(s.x,s.y,Pn)),X.map.depthTexture.name=K.name+".shadowMap",X.map.depthTexture.format=Gn,this.type===Ji?(X.map.depthTexture.compareFunction=J?Lh:Ih,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ee,X.map.depthTexture.magFilter=Ee);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ct=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();K.isPointLight!==!0&&X.updateMatrices(K,M);let yt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let vt=0;vt<ct;vt++){let kt=X.getCamera(vt);if(K.isPointLight){let lt=X.camera,k=X.matrix,tt=K.distance||lt.far;tt!==lt.far&&(lt.far=tt,lt.updateProjectionMatrix()),co.setFromMatrixPosition(K.matrixWorld),lt.position.copy(co),Xh.copy(lt.position),Xh.add(Kv[vt]),lt.up.copy(Jv[vt]),lt.lookAt(Xh),lt.updateMatrixWorld(),k.makeTranslation(-co.x,-co.y,-co.z),xp.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(xp,lt.coordinateSystem,lt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(X.map),i.clear());let lt=X.getViewport(vt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),H.viewport(o)}n=X.getFrustum(vt),b(_,M,kt,K,yt,this.type)}X.isPointLightShadow!==!0&&this.type===qs&&v(X,M),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,z)};function v(S,_){let M=t.update(y);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new pn(s.x,s.y,{format:Ci,type:In}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,M,f,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,M,p,y,null)}function w(S,_,M,P){let I=null,z=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)I=z;else if(I=M.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=I.uuid,C=_.uuid,O=c[H];O===void 0&&(O={},c[H]=O);let V=O[C];V===void 0&&(V=I.clone(),O[C]=V,_.addEventListener("dispose",T)),I=V}if(I.visible=_.visible,I.wireframe=_.wireframe,P===qs?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let H=i.properties.get(I);H.light=M}return I}function b(S,_,M,P,I,z){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let O=t.update(S),V=S.material;if(Array.isArray(V)){let K=O.groups;for(let X=0,j=K.length;X<j;X++){let J=K[X],ct=V[J.materialIndex];if(ct&&ct.visible){let yt=w(S,ct,P,z);S.onBeforeShadow(i,S,_,M,O,yt,J),i.renderBufferDirect(M,null,O,yt,S,J),S.onAfterShadow(i,S,_,M,O,yt,J)}}}else if(V.visible){let K=w(S,V,P,z);S.onBeforeShadow(i,S,_,M,O,K,null),i.renderBufferDirect(M,null,O,K,S,null),S.onAfterShadow(i,S,_,M,O,K,null)}}let C=S.children;for(let O=0,V=C.length;O<V;O++)b(C[O],_,M,P,I,z)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],I=S.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function jv(i,t){function e(){let B=!1,mt=new ve,Mt=null,Ct=new ve(0,0,0,0);return{setMask:function(Dt){Mt!==Dt&&!B&&(i.colorMask(Dt,Dt,Dt,Dt),Mt=Dt)},setLocked:function(Dt){B=Dt},setClear:function(Dt,Bt,jt,Tt,se){se===!0&&(Dt*=Tt,Bt*=Tt,jt*=Tt),mt.set(Dt,Bt,jt,Tt),Ct.equals(mt)===!1&&(i.clearColor(Dt,Bt,jt,Tt),Ct.copy(mt))},reset:function(){B=!1,Mt=null,Ct.set(-1,0,0,0)}}}function n(){let B=!1,mt=!1,Mt=null,Ct=null,Dt=null;return{setReversed:function(Bt){if(mt!==Bt){let jt=t.get("EXT_clip_control");Bt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),mt=Bt;let Tt=Dt;Dt=null,this.setClear(Tt)}},getReversed:function(){return mt},setTest:function(Bt){Bt?ht(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(Bt){Mt!==Bt&&!B&&(i.depthMask(Bt),Mt=Bt)},setFunc:function(Bt){if(mt&&(Bt=Vf[Bt]),Ct!==Bt){switch(Bt){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Bt}},setLocked:function(Bt){B=Bt},setClear:function(Bt){Dt!==Bt&&(Dt=Bt,mt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){B=!1,Mt=null,Ct=null,Dt=null,mt=!1}}}function s(){let B=!1,mt=null,Mt=null,Ct=null,Dt=null,Bt=null,jt=null,Tt=null,se=null;return{setTest:function(Zt){B||(Zt?ht(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(Zt){mt!==Zt&&!B&&(i.stencilMask(Zt),mt=Zt)},setFunc:function(Zt,zt,re){(Mt!==Zt||Ct!==zt||Dt!==re)&&(i.stencilFunc(Zt,zt,re),Mt=Zt,Ct=zt,Dt=re)},setOp:function(Zt,zt,re){(Bt!==Zt||jt!==zt||Tt!==re)&&(i.stencilOp(Zt,zt,re),Bt=Zt,jt=zt,Tt=re)},setLocked:function(Zt){B=Zt},setClear:function(Zt){se!==Zt&&(i.clearStencil(Zt),se=Zt)},reset:function(){B=!1,mt=null,Mt=null,Ct=null,Dt=null,Bt=null,jt=null,Tt=null,se=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},f={},p=new WeakMap,u=[],y=null,g=!1,m=null,v=null,w=null,b=null,T=null,S=null,_=null,M=new Qt(0,0,0),P=0,I=!1,z=null,H=null,C=null,O=null,V=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,j=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=j>=2);let ct=null,yt={},vt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),lt=new ve().fromArray(vt),k=new ve().fromArray(kt);function tt(B,mt,Mt,Ct){let Dt=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(B,Bt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Mt;jt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(mt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Bt}let gt={};gt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(i.DEPTH_TEST),o.setFunc(Rs),Rt(!1),L(dh),ht(i.CULL_FACE),wt($i);function ht(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function xt(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ft(B,mt){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===mt&&f[i.READ_FRAMEBUFFER]===mt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,mt),f[i.DRAW_FRAMEBUFFER]=mt,f[i.READ_FRAMEBUFFER]=mt,!0):f[B]===mt?!1:(i.bindFramebuffer(B,mt),f[B]=mt,!0)}function Et(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function Pt(B,mt){let Mt=u,Ct=!1;if(B){Mt=p.get(mt),Mt===void 0&&(Mt=[],p.set(mt,Mt));let Dt=B.textures;if(Mt.length!==Dt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,jt=Dt.length;Bt<jt;Bt++)Mt[Bt]=i.COLOR_ATTACHMENT0+Bt;Mt.length=Dt.length,Ct=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(Mt)}function Lt(B){return y!==B?(i.useProgram(B),y=B,!0):!1}let st={[Qi]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[df]:i.FUNC_REVERSE_SUBTRACT};st[ff]=i.MIN,st[pf]=i.MAX;let _t={[mf]:i.ZERO,[gf]:i.ONE,[_f]:i.SRC_COLOR,[mh]:i.SRC_ALPHA,[Sf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[gh]:i.ONE_MINUS_SRC_ALPHA,[Mf]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[wf]:i.CONSTANT_COLOR,[Tf]:i.ONE_MINUS_CONSTANT_COLOR,[Ef]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(B,mt,Mt,Ct,Dt,Bt,jt,Tt,se,Zt){if(B===$i){g===!0&&(xt(i.BLEND),g=!1);return}if(g===!1&&(ht(i.BLEND),g=!0),B!==hf){if(B!==m||Zt!==I){if((v!==Qi||T!==Qi)&&(i.blendEquation(i.FUNC_ADD),v=Qi,T=Qi),Zt)switch(B){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFunc(i.ONE,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case fh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",B);break}w=null,b=null,S=null,_=null,M.set(0,0,0),P=0,m=B,I=Zt}return}Dt=Dt||mt,Bt=Bt||Mt,jt=jt||Ct,(mt!==v||Dt!==T)&&(i.blendEquationSeparate(st[mt],st[Dt]),v=mt,T=Dt),(Mt!==w||Ct!==b||Bt!==S||jt!==_)&&(i.blendFuncSeparate(_t[Mt],_t[Ct],_t[Bt],_t[jt]),w=Mt,b=Ct,S=Bt,_=jt),(Tt.equals(M)===!1||se!==P)&&(i.blendColor(Tt.r,Tt.g,Tt.b,se),M.copy(Tt),P=se),m=B,I=!1}function Nt(B,mt){B.side===Ce?xt(i.CULL_FACE):ht(i.CULL_FACE);let Mt=B.side===He;mt&&(Mt=!Mt),Rt(Mt),B.blending===Ys&&B.transparent===!1?wt($i):wt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ct=B.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),U(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ht(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(B){z!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),z=B)}function L(B){B!==af?(ht(i.CULL_FACE),B!==H&&(B===dh?i.cullFace(i.BACK):B===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),H=B}function D(B){B!==C&&(X&&i.lineWidth(B),C=B)}function U(B,mt,Mt){B?(ht(i.POLYGON_OFFSET_FILL),(O!==mt||V!==Mt)&&(O=mt,V=Mt,o.getReversed()&&(mt=-mt,Mt=-Mt),i.polygonOffset(mt,Mt))):xt(i.POLYGON_OFFSET_FILL)}function F(B){B?ht(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function W(B){B===void 0&&(B=i.TEXTURE0+K-1),ct!==B&&(i.activeTexture(B),ct=B)}function R(B,mt,Mt){Mt===void 0&&(ct===null?Mt=i.TEXTURE0+K-1:Mt=ct);let Ct=yt[Mt];Ct===void 0&&(Ct={type:void 0,texture:void 0},yt[Mt]=Ct),(Ct.type!==B||Ct.texture!==mt)&&(ct!==Mt&&(i.activeTexture(Mt),ct=Mt),i.bindTexture(B,mt||gt[B]),Ct.type=B,Ct.texture=mt)}function ot(){let B=yt[ct];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function Q(){try{i.texSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function ft(){try{i.texSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function E(){try{i.texStorage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function x(){try{i.texStorage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function G(){try{i.texImage2D(...arguments)}catch(B){Jt("WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){Jt("WebGLState:",B)}}function et(B){return d[B]!==void 0?d[B]:i.getParameter(B)}function St(B,mt){d[B]!==mt&&(i.pixelStorei(B,mt),d[B]=mt)}function At(B){lt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),lt.copy(B))}function dt(B){k.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function pt(B,mt){let Mt=c.get(mt);Mt===void 0&&(Mt=new WeakMap,c.set(mt,Mt));let Ct=Mt.get(B);Ct===void 0&&(Ct=i.getUniformBlockIndex(mt,B.name),i.uniformBlockBinding(mt,Ct,Ct),Mt.set(B,Ct))}function It(B,mt,Mt){let Dt=c.get(mt).get(B);l[Dt]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,Mt),l[Dt]=Mt)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ct=null,yt={},f={},l={},p=new WeakMap,u=[],y=null,g=!1,m=null,v=null,w=null,b=null,T=null,S=null,_=null,M=new Qt(0,0,0),P=0,I=!1,z=null,H=null,C=null,O=null,V=null,lt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:xt,bindFramebuffer:Ft,getBoundFramebuffer:Et,drawBuffers:Pt,useProgram:Lt,setBlending:wt,setMaterial:Nt,setFlipSided:Rt,setCullFace:L,setLineWidth:D,setPolygonOffset:U,setScissorTest:F,activeTexture:W,bindTexture:R,unbindTexture:ot,compressedTexImage2D:Y,compressedTexImage3D:q,texImage2D:G,texImage3D:at,pixelStorei:St,getParameter:et,updateUBOMapping:pt,uniformBlockBinding:It,texStorage2D:E,texStorage3D:x,texSubImage2D:Q,texSubImage3D:ft,compressedTexSubImage2D:$,compressedTexSubImage3D:nt,scissor:At,viewport:dt,reset:Ht}}function Qv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,f,p=new WeakMap,u=new Set,y=new FinalizationRegistry(E=>u.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,x){return g?new OffscreenCanvas(E,x):Sr("canvas")}function v(E,x,G){let at=1,et=nt(E);if((et.width>G||et.height>G)&&(at=G/Math.max(et.width,et.height)),at<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let St=Math.floor(at*et.width),At=Math.floor(at*et.height);f===void 0&&(f=m(St,At));let dt=x?m(St,At):f;return dt.width=St,dt.height=At,dt.getContext("2d").drawImage(E,0,0,St,At),$t("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+St+"x"+At+")."),dt}else return"data"in E&&$t("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function w(E){return E.type===cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,G,at,et,St=!1){if(E!==null){if(i[E]!==void 0)return i[E];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let At;at&&(At=t.get("EXT_texture_norm16"),At||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=x;if(x===i.RED&&(G===i.FLOAT&&(dt=i.R32F),G===i.HALF_FLOAT&&(dt=i.R16F),G===i.UNSIGNED_BYTE&&(dt=i.R8),G===i.UNSIGNED_SHORT&&At&&(dt=At.R16_EXT),G===i.SHORT&&At&&(dt=At.R16_SNORM_EXT)),x===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(dt=i.R8UI),G===i.UNSIGNED_SHORT&&(dt=i.R16UI),G===i.UNSIGNED_INT&&(dt=i.R32UI),G===i.BYTE&&(dt=i.R8I),G===i.SHORT&&(dt=i.R16I),G===i.INT&&(dt=i.R32I)),x===i.RG&&(G===i.FLOAT&&(dt=i.RG32F),G===i.HALF_FLOAT&&(dt=i.RG16F),G===i.UNSIGNED_BYTE&&(dt=i.RG8),G===i.UNSIGNED_SHORT&&At&&(dt=At.RG16_EXT),G===i.SHORT&&At&&(dt=At.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(dt=i.RG8UI),G===i.UNSIGNED_SHORT&&(dt=i.RG16UI),G===i.UNSIGNED_INT&&(dt=i.RG32UI),G===i.BYTE&&(dt=i.RG8I),G===i.SHORT&&(dt=i.RG16I),G===i.INT&&(dt=i.RG32I)),x===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),G===i.UNSIGNED_INT&&(dt=i.RGB32UI),G===i.BYTE&&(dt=i.RGB8I),G===i.SHORT&&(dt=i.RGB16I),G===i.INT&&(dt=i.RGB32I)),x===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),G===i.UNSIGNED_INT&&(dt=i.RGBA32UI),G===i.BYTE&&(dt=i.RGBA8I),G===i.SHORT&&(dt=i.RGBA16I),G===i.INT&&(dt=i.RGBA32I)),x===i.RGB&&(G===i.UNSIGNED_SHORT&&At&&(dt=At.RGB16_EXT),G===i.SHORT&&At&&(dt=At.RGB16_SNORM_EXT),G===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),x===i.RGBA){let pt=St?Mr:ue.getTransfer(et);G===i.FLOAT&&(dt=i.RGBA32F),G===i.HALF_FLOAT&&(dt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(dt=pt===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT&&At&&(dt=At.RGBA16_EXT),G===i.SHORT&&At&&(dt=At.RGBA16_SNORM_EXT),G===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function _(E,x){let G;return E?x===null||x===Pn||x===es?G=i.DEPTH24_STENCIL8:x===cn?G=i.DEPTH32F_STENCIL8:x===Zs&&(G=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Pn||x===es?G=i.DEPTH_COMPONENT24:x===cn?G=i.DEPTH_COMPONENT32F:x===Zs&&(G=i.DEPTH_COMPONENT16),G}function M(E,x){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ee&&E.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function P(E){let x=new WeakRef(E);n.get(E).__ref=x,u.add(x),y.register(E,x,x)}function I(E){let x=n.get(E).__ref;x!==void 0&&(u.delete(x),y.unregister(x))}function z(E){C(E.target)}function H(E){O(E.target)}function C(E){E.removeEventListener("dispose",z),I(E),K(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function O(E){E.removeEventListener("dispose",H),I(E),j(E)}function V(){for(let E of u){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?O(x):C(x))}u.clear(),d.clear()}function K(E){let x=n.get(E);if(x.__webglInit===void 0)return;let G=E.source,at=p.get(G);if(at){let et=at[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&X(E),Object.keys(at).length===0&&p.delete(G)}n.remove(E)}function X(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let G=E.source,at=p.get(G);delete at[x.__cacheKey],o.memory.textures--}function j(E){let x=n.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&C(G),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(x.__webglFramebuffer[et]))for(let St=0;St<x.__webglFramebuffer[et].length;St++)i.deleteFramebuffer(x.__webglFramebuffer[et][St]);else i.deleteFramebuffer(x.__webglFramebuffer[et]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[et])}else{if(Array.isArray(x.__webglFramebuffer))for(let et=0;et<x.__webglFramebuffer.length;et++)i.deleteFramebuffer(x.__webglFramebuffer[et]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let et=0;et<x.__webglColorRenderbuffer.length;et++)x.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[et]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let at=E.textures;for(let et=0,St=at.length;et<St;et++){let At=n.get(at[et]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(at[et])}n.remove(E)}let J=0;function ct(){J=0}function yt(){return J}function vt(E){J=E}function kt(){let E=J;return E>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,E}function lt(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function k(E,x){let G=n.get(E);if(E.isVideoTexture&&ft(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let at=E.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(G,E,x);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+x)}function tt(E,x){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){wt(G,E,x);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+x)}function gt(E,x){let G=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){wt(G,E,x);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+x)}function ht(E,x){let G=n.get(E);if(E.version>0&&G.__version!==E.version){Nt(G,E,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+x)}let xt={[yi]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},Ft={[Ee]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Pf]:i.LINEAR_MIPMAP_NEAREST,[ts]:i.LINEAR_MIPMAP_LINEAR},Et={[Nf]:i.NEVER,[Dh]:i.ALWAYS,[Uf]:i.LESS,[Ih]:i.LEQUAL,[Of]:i.EQUAL,[Lh]:i.GEQUAL,[Ff]:i.GREATER,[Bf]:i.NOTEQUAL};function Pt(E,x){let G=x.magFilter,at=x.minFilter;if(x.type===cn&&x.format!==Gn&&x.format!==qn&&t.has("OES_texture_float_linear")===!1&&((G!==Ee||at!==Ee&&at!==$a)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Ee,at=at!==Ee&&at!==nn&&x.mipmaps.length>0?$a:Ee),i.texParameteri(E,i.TEXTURE_WRAP_S,xt[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,xt[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,xt[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Ft[G]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Ft[at]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Et[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ee||x.minFilter!==Sh&&x.minFilter!==ts||x.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Lt(E,x){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",z),P(x));let at=x.source,et=p.get(at);et===void 0&&(et={},p.set(at,et));let St=lt(x);if(St!==E.__cacheKey){et[St]===void 0&&(et[St]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[St].usedTimes++;let At=et[E.__cacheKey];At!==void 0&&(et[E.__cacheKey].usedTimes--,At.usedTimes===0&&X(x)),E.__cacheKey=St,E.__webglTexture=et[St].texture}return G}function st(E,x,G){return Math.floor(Math.floor(E/G)/x)}function _t(E,x,G,at){let St=E.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,G,at,x.data);else{St.sort((Ht,B)=>Ht.start-B.start);let At=0;for(let Ht=1;Ht<St.length;Ht++){let B=St[At],mt=St[Ht],Mt=B.start+B.count,Ct=st(mt.start,x.width,4),Dt=st(B.start,x.width,4);mt.start<=Mt+1&&Ct===Dt&&st(mt.start+mt.count-1,x.width,4)===Ct?B.count=Math.max(B.count,mt.start+mt.count-B.start):(++At,St[At]=mt)}St.length=At+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),pt=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ht=0,B=St.length;Ht<B;Ht++){let mt=St[Ht],Mt=Math.floor(mt.start/4),Ct=Math.ceil(mt.count/4),Dt=Mt%x.width,Bt=Math.floor(Mt/x.width),jt=Ct,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,Bt,jt,Tt,G,at,x.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function wt(E,x,G){let at=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(at=i.TEXTURE_3D);let et=Lt(E,x),St=x.source;e.bindTexture(at,E.__webglTexture,i.TEXTURE0+G);let At=n.get(St);if(St.version!==At.__version||et===!0){if(e.activeTexture(i.TEXTURE0+G),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let Tt=ue.getPrimaries(ue.workingColorSpace),se=x.colorSpace===ci?null:ue.getPrimaries(x.colorSpace),Zt=x.colorSpace===ci||Tt===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let pt=v(x.image,!1,s.maxTextureSize);pt=$(x,pt);let It=r.convert(x.format,x.colorSpace),Ht=r.convert(x.type),B=S(x.internalFormat,It,Ht,x.normalized,x.colorSpace,x.isVideoTexture);Pt(at,x);let mt,Mt=x.mipmaps,Ct=x.isVideoTexture!==!0,Dt=At.__version===void 0||et===!0,Bt=St.dataReady,jt=M(x,pt);if(x.isDepthTexture)B=_(x.format===qn,x.type),Dt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,B,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,B,pt.width,pt.height,0,It,Ht,null));else if(x.isDataTexture)if(Mt.length>0){Ct&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,B,Mt[0].width,Mt[0].height);for(let Tt=0,se=Mt.length;Tt<se;Tt++)mt=Mt[Tt],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,mt.width,mt.height,It,Ht,mt.data):e.texImage2D(i.TEXTURE_2D,Tt,B,mt.width,mt.height,0,It,Ht,mt.data);x.generateMipmaps=!1}else Ct?(Dt&&e.texStorage2D(i.TEXTURE_2D,jt,B,pt.width,pt.height),Bt&&_t(x,pt,It,Ht)):e.texImage2D(i.TEXTURE_2D,0,B,pt.width,pt.height,0,It,Ht,pt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ct&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,B,Mt[0].width,Mt[0].height,pt.depth);for(let Tt=0,se=Mt.length;Tt<se;Tt++)if(mt=Mt[Tt],x.format!==Ln)if(It!==null)if(Ct){if(Bt)if(x.layerUpdates.size>0){let Zt=Hh(mt.width,mt.height,x.format,x.type);for(let zt of x.layerUpdates){let re=mt.data.subarray(zt*Zt/mt.data.BYTES_PER_ELEMENT,(zt+1)*Zt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,zt,mt.width,mt.height,1,It,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,pt.depth,It,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,B,mt.width,mt.height,pt.depth,0,mt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,mt.width,mt.height,pt.depth,It,Ht,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,B,mt.width,mt.height,pt.depth,0,It,Ht,mt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Ct&&Dt&&e.texStorage2D(i.TEXTURE_2D,jt,B,Mt[0].width,Mt[0].height);for(let Tt=0,se=Mt.length;Tt<se;Tt++)mt=Mt[Tt],x.format!==Ln?It!==null?Ct?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,mt.width,mt.height,It,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,B,mt.width,mt.height,0,mt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,mt.width,mt.height,It,Ht,mt.data):e.texImage2D(i.TEXTURE_2D,Tt,B,mt.width,mt.height,0,It,Ht,mt.data)}else if(x.isDataArrayTexture)if(Ct){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,B,pt.width,pt.height,pt.depth),Bt)if(x.layerUpdates.size>0){let Tt=Hh(pt.width,pt.height,x.format,x.type);for(let se of x.layerUpdates){let Zt=pt.data.subarray(se*Tt/pt.data.BYTES_PER_ELEMENT,(se+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,pt.width,pt.height,1,It,Ht,Zt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,It,Ht,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,pt.width,pt.height,pt.depth,0,It,Ht,pt.data);else if(x.isData3DTexture)Ct?(Dt&&e.texStorage3D(i.TEXTURE_3D,jt,B,pt.width,pt.height,pt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,It,Ht,pt.data)):e.texImage3D(i.TEXTURE_3D,0,B,pt.width,pt.height,pt.depth,0,It,Ht,pt.data);else if(x.isFramebufferTexture){if(Dt)if(Ct)e.texStorage2D(i.TEXTURE_2D,jt,B,pt.width,pt.height);else{let Tt=pt.width,se=pt.height;for(let Zt=0;Zt<jt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,B,Tt,se,0,It,Ht,null),Tt>>=1,se>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Tt=i.canvas;if(Tt.getAttribute("content")!=="drawable"&&Tt.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==Tt){Tt.appendChild(pt),d.add(x),Tt.onpaint=re=>{let Ie=re.changedElements;for(let bn of d)Ie.includes(bn.image)&&(bn.needsUpdate=!0)},Tt.requestPaint();return}let se;try{se=Tt.getElementImageDefaultSize(pt)}catch(re){if(re.name!=="InvalidStateError")throw re;Tt.requestPaint();return}let Zt=Math.ceil(se.width),zt=Math.ceil(se.height);if(Zt===0||zt===0)return;(Dt||E.__width!==Zt||E.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Zt,E.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,pt,{width:Zt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Ct&&Dt){let Tt=nt(Mt[0]);e.texStorage2D(i.TEXTURE_2D,jt,B,Tt.width,Tt.height)}for(let Tt=0,se=Mt.length;Tt<se;Tt++)mt=Mt[Tt],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,It,Ht,mt):e.texImage2D(i.TEXTURE_2D,Tt,B,It,Ht,mt);x.generateMipmaps=!1}else if(Ct){if(Dt){let Tt=nt(pt);e.texStorage2D(i.TEXTURE_2D,jt,B,Tt.width,Tt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Ht,pt)}else e.texImage2D(i.TEXTURE_2D,0,B,It,Ht,pt);w(x)&&x.mipmapsAutoUpdate===!0&&b(at),At.__version=St.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Nt(E,x,G){if(x.image.length!==6)return;let at=Lt(E,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+G);let St=n.get(et);if(et.version!==St.__version||at===!0){e.activeTexture(i.TEXTURE0+G);let At=ue.getPrimaries(ue.workingColorSpace),dt=x.colorSpace===ci?null:ue.getPrimaries(x.colorSpace),pt=x.colorSpace===ci||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let It=x.isCompressedTexture||x.image[0].isCompressedTexture,Ht=x.image[0]&&x.image[0].isDataTexture,B=[];for(let zt=0;zt<6;zt++)!It&&!Ht?B[zt]=v(x.image[zt],!0,s.maxCubemapSize):B[zt]=Ht?x.image[zt].image:x.image[zt],B[zt]=$(x,B[zt]);let mt=B[0],Mt=r.convert(x.format,x.colorSpace),Ct=r.convert(x.type),Dt=S(x.internalFormat,Mt,Ct,x.normalized,x.colorSpace),Bt=x.isVideoTexture!==!0,jt=St.__version===void 0||at===!0,Tt=et.dataReady,se=M(x,mt);Pt(i.TEXTURE_CUBE_MAP,x);let Zt;if(x.isDepthTexture){if(Dt=_(x.format===qn,x.type),jt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,mt.width,mt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,mt.width,mt.height,0,Mt,Ct,null)}else if(It){Bt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Dt,mt.width,mt.height);for(let zt=0;zt<6;zt++){Zt=B[zt].mipmaps;for(let re=0;re<Zt.length;re++){let Ie=Zt[re];x.format!==Ln?Mt!==null?Bt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re,0,0,Ie.width,Ie.height,Mt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re,Dt,Ie.width,Ie.height,0,Ie.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re,0,0,Ie.width,Ie.height,Mt,Ct,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re,Dt,Ie.width,Ie.height,0,Mt,Ct,Ie.data)}}}else{if(Zt=x.mipmaps,Bt&&jt){Zt.length>0&&se++;let zt=nt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,se,Dt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Ht){Bt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,B[zt].width,B[zt].height,Mt,Ct,B[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,B[zt].width,B[zt].height,0,Mt,Ct,B[zt].data);for(let re=0;re<Zt.length;re++){let bn=Zt[re].image[zt].image;Bt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re+1,0,0,bn.width,bn.height,Mt,Ct,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re+1,Dt,bn.width,bn.height,0,Mt,Ct,bn.data)}}else{Bt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Mt,Ct,B[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Dt,Mt,Ct,B[zt]);for(let re=0;re<Zt.length;re++){let Ie=Zt[re];Bt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re+1,0,0,Mt,Ct,Ie.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,re+1,Dt,Mt,Ct,Ie.image[zt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),St.__version=et.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Rt(E,x,G,at,et,St){let At=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),pt=S(G.internalFormat,At,dt,G.normalized,G.colorSpace),It=n.get(x),Ht=n.get(G);if(Ht.__renderTarget=x,!It.__hasExternalTextures){let B=Math.max(1,x.width>>St),mt=Math.max(1,x.height>>St);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,St,pt,B,mt,x.depth,0,At,dt,null):e.texImage2D(et,St,pt,B,mt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,et,Ht.__webglTexture,0,q(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,et,Ht.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(E,x,G){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let at=x.depthTexture,et=at&&at.isDepthTexture?at.type:null,St=_(x.stencilBuffer,et),At=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Q(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(x),St,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(x),St,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,St,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let at=x.textures;for(let et=0;et<at.length;et++){let St=at[et],At=r.convert(St.format,St.colorSpace),dt=r.convert(St.type),pt=S(St.internalFormat,At,dt,St.normalized,St.colorSpace);Q(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(x),pt,x.width,x.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(x),pt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,pt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(E,x,G){let at=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=n.get(x.depthTexture);et.__renderTarget=x;let St=at?x.depthTexture.image[0]:x.depthTexture.image;(!et.__webglTexture||St.width!==x.width||St.height!==x.height)&&(St.width=x.width,St.height=x.height,x.depthTexture.needsUpdate=!0),at?ht(x.depthTexture,0):k(x.depthTexture,0);let At=et.__webglTexture,dt=q(x),pt=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+G:i.TEXTURE_2D,It=x.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Gn)Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,pt,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,pt,At,0);else if(x.depthTexture.format===qn)Q(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,pt,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,pt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(E){let x=n.get(E),G=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let at=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),at){let et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,at.removeEventListener("dispose",et)};at.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=at}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(G)for(let at=0;at<6;at++)D(x.__webglFramebuffer[at],E,at);else E.texture.mipmaps.length>0?D(x.__webglFramebuffer[0],E,0):D(x.__webglFramebuffer,E,0);else if(G){x.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[at]),x.__webglDepthbuffer[at]===void 0)x.__webglDepthbuffer[at]=i.createRenderbuffer(),L(x.__webglDepthbuffer[at],E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=x.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,St)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),L(x.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(E,x,G){let at=n.get(E);x!==void 0&&Rt(at.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&U(E)}function W(E){let x=E.texture,G=n.get(E),at=n.get(x);E.addEventListener("dispose",H),P(E);let et=E.textures,St=E.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=x.version,o.memory.textures++),St){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let pt=0;pt<x.mipmaps.length;pt++)G.__webglFramebuffer[dt][pt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(x.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<x.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,pt=et.length;dt<pt;dt++){let It=n.get(et[dt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&Q(E)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){let pt=et[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);let It=r.convert(pt.format,pt.colorSpace),Ht=r.convert(pt.type),B=S(pt.internalFormat,It,Ht,pt.normalized,pt.colorSpace,E.isXRRenderTarget===!0),mt=q(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,B,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),L(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,x);for(let dt=0;dt<6;dt++)if(x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Rt(G.__webglFramebuffer[dt][pt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Rt(G.__webglFramebuffer[dt],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);w(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(At){for(let dt=0,pt=et.length;dt<pt;dt++){let It=et[dt],Ht=n.get(It),B=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(B=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Ht.__webglTexture),Pt(B,It),Rt(G.__webglFramebuffer,E,It,i.COLOR_ATTACHMENT0+dt,B,0),w(It)&&b(B)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,at.__webglTexture),Pt(dt,x),x.mipmaps.length>0)for(let pt=0;pt<x.mipmaps.length;pt++)Rt(G.__webglFramebuffer[pt],E,x,i.COLOR_ATTACHMENT0,dt,pt);else Rt(G.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,dt,0);w(x)?b(dt):x.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&U(E)}function R(E){let x=E.textures;for(let G=0,at=x.length;G<at;G++){let et=x[G];if(w(et)&&et.mipmapsAutoUpdate===!0){let St=T(E),At=n.get(et).__webglTexture;e.bindTexture(St,At),b(St),e.unbindTexture()}}}let ot=[];function Y(E){if(E.samples>0){if(Q(E)===!1){let x=E.textures,G=E.width,at=E.height,et=i.COLOR_BUFFER_BIT,St=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),dt=x.length>1;if(dt)for(let It=0;It<x.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<x.length;It++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Ht=n.get(x[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,G,at,0,0,G,at,et,i.NEAREST),l===!0&&(ot.length=0,ot.push(i.COLOR_ATTACHMENT0+It),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ot.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<x.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let Ht=n.get(x[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function q(E){return Math.min(s.maxSamples,E.samples)}function Q(E){let x=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ft(E){let x=o.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function $(E,x){let G=E.colorSpace,at=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==br&&G!==ci&&(ue.getTransfer(G)===xe?(at!==Ln||et!==ln)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",G)),x}function nt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=kt,this.resetTextureUnits=ct,this.getTextureUnits=yt,this.setTextureUnits=vt,this.setTexture2D=k,this.setTexture2DArray=tt,this.setTexture3D=gt,this.setTextureCube=ht,this.rebindTextures=F,this.setupRenderTarget=W,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Q,this.dispose=V}function tb(i,t){function e(n,s=ci){let r,o=ue.getTransfer(s);if(n===ln)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wh)return i.BYTE;if(n===Th)return i.SHORT;if(n===Zs)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===In)return i.HALF_FLOAT;if(n===Rh)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Ln)return i.RGBA;if(n===Gn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Ph)return i.RED;if(n===el)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===ro||n===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return r.COMPRESSED_RG11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===_l||n===xl||n===yl||n===vl||n===bl||n===Ml||n===Sl||n===wl||n===Tl||n===El||n===Al)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===El)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Al)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Rl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===oo||n===Dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:eb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ge(new Vr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends Rn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,u=null,y=typeof XRWebGLBinding<"u",g=new Qh,m={},v=e.getContextAttributes(),w=null,b=null,T=[],S=[],_=new bt,M=null,P=null,I=new Ve;I.viewport=new ve;let z=new Ve;z.viewport=new ve;let H=[I,z],C=new Ka,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let k=T[lt];return k===void 0&&(k=new Ds,T[lt]=k),k.getTargetRaySpace()},this.getControllerGrip=function(lt){let k=T[lt];return k===void 0&&(k=new Ds,T[lt]=k),k.getGripSpace()},this.getHand=function(lt){let k=T[lt];return k===void 0&&(k=new Ds,T[lt]=k),k.getHandSpace()};function K(lt){let k=S.indexOf(lt.inputSource);if(k===-1)return;let tt=T[k];tt!==void 0&&(tt.update(lt.inputSource,lt.frame,c||o),tt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function X(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",j);for(let lt=0;lt<T.length;lt++){let k=S[lt];k!==null&&(S[lt]=null,T[lt].disconnect(k))}O=null,V=null,g.reset();for(let lt in m)delete m[lt];if(t.setRenderTarget(w),p=null,f=null,d=null,s=null,b=null,kt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(_.width,_.height,!1),P!==null){let lt=P.camera;lt.fov=P.fov,lt.zoom=P.zoom,lt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(lt){c=lt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",X),s.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,gt=null,ht=null;v.depth&&(ht=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=v.stencil?qn:Gn,gt=v.stencil?es:Pn);let xt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),b=new pn(f.textureWidth,f.textureHeight,{format:Ln,type:ln,depthTexture:new oi(f.textureWidth,f.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let tt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new pn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:ln,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),kt.setContext(s),kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(lt){for(let k=0;k<lt.removed.length;k++){let tt=lt.removed[k],gt=S.indexOf(tt);gt>=0&&(S[gt]=null,T[gt].disconnect(tt))}for(let k=0;k<lt.added.length;k++){let tt=lt.added[k],gt=S.indexOf(tt);if(gt===-1){for(let xt=0;xt<T.length;xt++)if(xt>=S.length){S.push(tt),gt=xt;break}else if(S[xt]===null){S[xt]=tt,gt=xt;break}if(gt===-1)break}let ht=T[gt];ht&&ht.connect(tt)}}function J(lt,k){k===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(k.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let k=lt.near,tt=lt.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),C.near=z.near=I.near=k,C.far=z.far=I.far=tt,(O!==C.near||V!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),O=C.near,V=C.far),C.layers.mask=lt.layers.mask|6,I.layers.mask=C.layers.mask&-5,z.layers.mask=C.layers.mask&-3;let gt=lt.parent,ht=C.cameras;J(C,gt);for(let xt=0;xt<ht.length;xt++)J(ht[xt],gt);C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&lt.isPerspectiveCamera&&(P={camera:lt,fov:lt.fov,zoom:lt.zoom}),ct(lt,C,gt)};function ct(lt,k,tt){tt===null?lt.matrix.copy(k.matrixWorld):(lt.matrix.copy(tt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(k.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(k.projectionMatrix),lt.projectionMatrixInverse.copy(k.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Wi*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(lt){l=lt,f!==null&&(f.fixedFoveation=lt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=lt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(lt){return m[lt]};let yt=null;function vt(lt,k){if(h=k.getViewerPose(c||o),u=k,h!==null){let tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let gt=!1;tt.length!==C.cameras.length&&(C.cameras.length=0,gt=!0);for(let Et=0;Et<tt.length;Et++){let Pt=tt[Et],Lt=null;if(p!==null)Lt=p.getViewport(Pt);else{let _t=d.getViewSubImage(f,Pt);Lt=_t.viewport,Et===0&&(t.setRenderTargetTextures(b,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(b))}let st=H[Et];st===void 0&&(st=new Ve,st.layers.enable(Et),st.viewport=new ve,H[Et]=st),st.matrix.fromArray(Pt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(Pt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Et===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),gt===!0&&C.cameras.push(st)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Et=d.getDepthInformation(tt[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,s.renderState)}if(ht&&ht.includes("camera-access")&&y){t.state.unbindTexture(),d=n.getBinding();for(let Et=0;Et<tt.length;Et++){let Pt=tt[Et].camera;if(Pt){let Lt=m[Pt];Lt||(Lt=new Lr,m[Pt]=Lt);let st=d.getCameraImage(Pt);Lt.sourceTexture=st}}}}for(let tt=0;tt<T.length;tt++){let gt=S[tt],ht=T[tt];gt!==null&&ht!==void 0&&ht.update(gt,k,c||o)}yt&&yt(lt,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),u=null}let kt=new yp;kt.setAnimationLoop(vt),this.setAnimationLoop=function(lt){yt=lt},this.dispose=function(){}}},ib=new fe,Cp=new ee;Cp.set(-1,0,0,0,1,0,0,0,1);function sb(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,kh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,w,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===He&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===He&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),w=v.envMap,b=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(b)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Cp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===He&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rb(i,t,e,n){let s={},r={};function o(v,w){let b=w.program;n.uniformBlockBinding(v,b,s[v.id])}function a(v,w){let b=s[v.id];b===void 0&&(u(v),b=l(v),s[v.id]=b,v.addEventListener("dispose",g));let T=w.program;n.updateUBOMapping(v,T);let S=t.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let w=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],b=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,_=b.length;S<_;S++){let M=b[S];if(Array.isArray(M))for(let P=0,I=M.length;P<I;P++)h(M[P],S,P,T);else h(M,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,b,T){if(f(v,w,b,T)===!0){let S=v.__offset,_=v.value;if(Array.isArray(_)){let M=0;for(let P=0;P<_.length;P++){let I=_[P],z=y(I,!0);d(I,v.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,w,b){typeof v=="number"||typeof v=="boolean"?w[b]=v:v.isMatrix3?(w[b]=v.elements[0],w[b+1]=v.elements[1],w[b+2]=v.elements[2],w[b+3]=0,w[b+4]=v.elements[3],w[b+5]=v.elements[4],w[b+6]=v.elements[5],w[b+7]=0,w[b+8]=v.elements[6],w[b+9]=v.elements[7],w[b+10]=v.elements[8],w[b+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-b),b):v.toArray(w,b)}function f(v,w,b,T){let S=v.value,_=w+"_"+b;if(Array.isArray(S)){T[_]===void 0&&(T[_]=[]);let M=T[_],P=!1;for(let I=0;I<S.length;I++)p(S[I],M,I)===!0&&(P=!0);return P}return p(S,T,_)}function p(v,w,b){if(w[b]===void 0)return typeof v=="number"||typeof v=="boolean"?w[b]=v:ArrayBuffer.isView(v)?w[b]=v.slice():w[b]=v.clone(),!0;{let T=w[b];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return w[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function u(v){let w=v.uniforms,b=0,T=16;for(let _=0,M=w.length;_<M;_++){let P=Array.isArray(w[_])?w[_]:[w[_]];for(let I=0,z=P.length;I<z;I++){let H=P[I],C=Array.isArray(H.value)?H.value:[H.value],O=Array.isArray(w[_])||Array.isArray(H.value),V=b;for(let X=0,j=C.length;X<j;X++){let J=C[X],ct=y(J,O),yt=b%T,vt=yt%ct.boundary,kt=yt+vt;b+=vt,kt!==0&&T-kt<ct.storage&&(b+=T-kt),X===0&&(V=b),b+=ct.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((b-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}let S=b%T;return S>0&&(b+=T-S),v.__size=b,v.__cache={},this}function y(v,w){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(v){let w=v.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var ob=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function ab(){return Yn===null&&(Yn=new Aa(ob,16,16,Ci,In),Yn.name="DFG_LUT",Yn.minFilter=nn,Yn.magFilter=nn,Yn.wrapS=zn,Yn.wrapT=zn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var kl=class{constructor(t={}){let{canvas:e=zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ln}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let y=p,g=new Set([il,nl,el]),m=new Set([ln,Pn,Zs,es,Qa,tl]),v=new Uint32Array(4),w=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,_=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,H=null,C=null,O=null,V=null;this._outputColorSpace=Ne;let K=0,X=0,j=null,J=-1,ct=null,yt=new ve,vt=new ve,kt=null,lt=new Qt(0),k=0,tt=e.width,gt=e.height,ht=1,xt=null,Ft=null,Et=new ve(0,0,tt,gt),Pt=new ve(0,0,tt,gt),Lt=!1,st=new bi,_t=new Ra,wt=!1,Nt=!1,Rt=new fe,L=new N,D=new ve,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function W(){return j===null?ht:1}let R=n;function ot(A,Z){return e.getContext(A,Z)}let Y,q,Q,ft,$,nt,E,x,G,at,et,St,At,dt,pt,It,Ht,B,mt,Mt,Ct,Dt,Bt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),R===null){let Z="webgl2";if(R=ot(Z,A),R===null)throw ot(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),Jt("WebGLRenderer: "+A.message),A}function jt(){Y=new xy(R),Y.init(),Ct=new tb(R,Y),q=new ay(R,Y,t,Ct),Q=new jv(R,Y),q.reversedDepthBuffer&&f&&Q.buffers.depth.setReversed(!0),C=R.createFramebuffer(),O=R.createFramebuffer(),V=R.createFramebuffer(),ft=new by(R),$=new Bv,nt=new Qv(R,Y,Q,$,q,Ct,ft),E=new _y(I),x=new vg(R),Dt=new ry(R,x),G=new yy(R,x,ft,Dt),at=new Sy(R,G,x,Dt,ft),B=new My(R,q,nt),pt=new ly($),et=new Fv(I,E,Y,q,Dt,pt),St=new sb(I,$),At=new kv,dt=new qv(Y),Ht=new sy(I,E,Q,at,u,l),It=new $v(I,at,q),Bt=new rb(R,ft,q,Q),mt=new oy(R,Y,ft),Mt=new vy(R,Y,ft),ft.programs=et.programs,I.capabilities=q,I.extensions=Y,I.properties=$,I.renderLists=At,I.shadowMap=It,I.state=Q,I.info=ft}y!==ln&&(P=new Ty(y,e.width,e.height,a,s,r));let Tt=new tu(I,R);this.xr=Tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=Y.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Y.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(A){A===void 0||A===ht||(ht=A,this.setSize(tt,gt,!1))},this.getSize=function(A){return A.set(tt,gt)},this.setSize=function(A,Z,ut=!0){if(Tt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}tt=A,gt=Z,e.width=Math.floor(A*ht),e.height=Math.floor(Z*ht),ut===!0&&(e.style.width=A+"px",e.style.height=Z+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.getDrawingBufferSize=function(A){return A.set(tt*ht,gt*ht).floor()},this.setDrawingBufferSize=function(A,Z,ut){tt=A,gt=Z,ht=ut,e.width=Math.floor(A*ut),e.height=Math.floor(Z*ut),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,Z)},this.setEffects=function(A){if(y===ln){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Z=0;Z<A.length;Z++)if(A[Z].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(yt)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,Z,ut,it){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,Z,ut,it),Q.viewport(yt.copy(Et).multiplyScalar(W()).round())},this.getScissor=function(A){return A.copy(Pt)},this.setScissor=function(A,Z,ut,it){A.isVector4?Pt.set(A.x,A.y,A.z,A.w):Pt.set(A,Z,ut,it),Q.scissor(vt.copy(Pt).multiplyScalar(W()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(A){Q.setScissorTest(Lt=A)},this.setOpaqueSort=function(A){xt=A},this.setTransparentSort=function(A){Ft=A},this.getClearColor=function(A){return A.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(A=!0,Z=!0,ut=!0){let it=0;if(A){let rt=!1;if(j!==null){let Ut=j.texture.format;rt=g.has(Ut)}if(rt){let Ut=j.texture.type,Xt=m.has(Ut),Ot=Ht.getClearColor(),Vt=Ht.getClearAlpha(),Kt=Ot.r,te=Ot.g,he=Ot.b;Xt?(v[0]=Kt,v[1]=te,v[2]=he,v[3]=Vt,R.clearBufferuiv(R.COLOR,0,v)):(w[0]=Kt,w[1]=te,w[2]=he,w[3]=Vt,R.clearBufferiv(R.COLOR,0,w))}else it|=R.COLOR_BUFFER_BIT}Z&&(it|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(it|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&R.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),P!==null&&P.dispose(),Ht.dispose(),At.dispose(),dt.dispose(),nt.dispose(),$.dispose(),E.dispose(),at.dispose(),G.dispose(),Dt.dispose(),Bt.dispose(),et.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",uu),Tt.removeEventListener("sessionend",du),Ii.stop()};function se(A){A.preventDefault(),wr("WebGLRenderer: Context Lost."),z=!0}function Zt(){wr("WebGLRenderer: Context Restored."),z=!1;let A=ft.autoReset,Z=It.enabled,ut=It.autoUpdate,it=It.needsUpdate,rt=It.type;jt(),ft.autoReset=A,It.enabled=Z,It.autoUpdate=ut,It.needsUpdate=it,It.type=rt}function zt(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function re(A){let Z=A.target;Z.removeEventListener("dispose",re),Ie(Z)}function Ie(A){bn(A),$.remove(A)}function bn(A){let Z=$.get(A).programs;Z!==void 0&&(Z.forEach(function(ut){et.releaseProgram(ut)}),(A.isShaderMaterial||A.isNodeMaterial)&&et.releaseShaderCache(A))}this.renderBufferDirect=function(A,Z,ut,it,rt,Ut){Z===null&&(Z=U);let Xt=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ot=rm(A,Z,ut,it,rt);Q.setMaterial(it,Xt);let Vt=ut.index,Kt=1;if(it.wireframe===!0){if(Vt=G.getWireframeAttribute(ut),Vt===void 0)return;Kt=2}let te=ut.drawRange,he=ut.attributes.position,Yt=te.start*Kt,ce=(te.start+te.count)*Kt;Ut!==null&&(Yt=Math.max(Yt,Ut.start*Kt),ce=Math.min(ce,(Ut.start+Ut.count)*Kt)),Vt!==null?(Yt=Math.max(Yt,0),ce=Math.min(ce,Vt.count)):he!=null&&(Yt=Math.max(Yt,0),ce=Math.min(ce,he.count));let Ae=ce-Yt;if(Ae<0||Ae===1/0)return;Dt.setup(rt,it,Ot,ut,Vt);let be,ye=mt;if(Vt!==null&&(be=x.get(Vt),ye=Mt,ye.setIndex(be)),rt.isMesh)it.wireframe===!0?(Q.setLineWidth(it.wireframeLinewidth*W()),ye.setMode(R.LINES)):ye.setMode(R.TRIANGLES);else if(rt.isLine){let We=it.linewidth;We===void 0&&(We=1),Q.setLineWidth(We*W()),rt.isLineSegments?ye.setMode(R.LINES):rt.isLineLoop?ye.setMode(R.LINE_LOOP):ye.setMode(R.LINE_STRIP)}else rt.isPoints?ye.setMode(R.POINTS):rt.isSprite&&ye.setMode(R.TRIANGLES);if(rt.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))ye.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let We=rt._multiDrawStarts,qt=rt._multiDrawCounts,je=rt._multiDrawCount,me=Vt?x.get(Vt).bytesPerElement:1,Li=$.get(it).currentProgram.getUniforms();for(let Xe=0;Xe<je;Xe++)Li.setValue(R,"_gl_DrawID",Xe),ye.render(We[Xe]/me,qt[Xe])}else if(rt.isInstancedMesh)ye.renderInstances(Yt,Ae,rt.count);else if(ut.isInstancedBufferGeometry){let We=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,qt=Math.min(ut.instanceCount,We);ye.renderInstances(Yt,Ae,qt)}else ye.render(Yt,Ae)};function hu(A,Z,ut,it){H!==null&&A.isNodeMaterial&&H.setObject(it,A),wt===!0&&pt.setState(A,ut,!1),A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=He,A.needsUpdate=!0,Qs(A,Z,it),A.side=Ai,A.needsUpdate=!0,Qs(A,Z,it),A.side=Ce):Qs(A,Z,it)}this.compile=function(A,Z,ut=null){ut===null&&(ut=A),H!==null&&H.renderStart(A,Z,ut),S=dt.get(ut),S.init(Z),M.push(S),ut.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),A!==ut&&A.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Z.layers)&&(S.pushLight(rt),rt.castShadow&&S.pushShadow(rt))}),S.setupLights(),H!==null&&H.updateLights(S.state.lightsArray),Nt=this.localClippingEnabled,wt=pt.init(this.clippingPlanes,Nt),wt===!0&&pt.setGlobalState(this.clippingPlanes,Z),H!==null&&It.render(S.state.shadowsArray,ut,Z);let it=new Set;return A.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Ut=rt.material;if(Ut)if(Array.isArray(Ut))for(let Xt=0;Xt<Ut.length;Xt++){let Ot=Ut[Xt];hu(Ot,ut,Z,rt),it.add(Ot)}else hu(Ut,ut,Z,rt),it.add(Ut)}),S=M.pop(),H!==null&&H.renderEnd(),it},this.compileAsync=function(A,Z,ut=null){let it=this.compile(A,Z,ut);return new Promise(rt=>{function Ut(){if(it.forEach(function(Xt){let Vt=$.get(Xt).currentProgram;(Vt===void 0||Vt.isReady())&&it.delete(Xt)}),it.size===0){rt(A);return}setTimeout(Ut,10)}Y.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let Ql=null;function im(A){Ql&&Ql(A)}function uu(){Ii.stop()}function du(){Ii.start()}let Ii=new yp;Ii.setAnimationLoop(im),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){Ql=A,Tt.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},Tt.addEventListener("sessionstart",uu),Tt.addEventListener("sessionend",du),this.render=function(A,Z){if(Z!==void 0&&Z.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;H!==null&&H.renderStart(A,Z);let ut=Tt.enabled===!0&&Tt.isPresenting===!0,it=P!==null&&(j===null||ut)&&P.begin(I,j);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Z),Z=Tt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,Z,j),S=dt.get(A,M.length),S.init(Z),S.state.textureUnits=nt.getTextureUnits(),M.push(S),Rt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?_t.setFromArrayCamera(Z):st.setFromProjectionMatrix(Rt,vn,Z.reversedDepth),Nt=this.localClippingEnabled,wt=pt.init(this.clippingPlanes,Nt),T=At.get(A,_.length),T.init(),_.push(T),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let Xt=I.xr.getDepthSensingMesh();Xt!==null&&tc(Xt,Z,-1/0,I.sortObjects)}tc(A,Z,0,I.sortObjects),T.finish(),H!==null&&H.updateLights(S.state.lightsArray),I.sortObjects===!0&&T.sort(xt,Ft),F=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,F&&Ht.addToRenderList(T,A),this.info.autoReset===!0&&this.info.reset(),wt===!0&&pt.beginShadows();let rt=S.state.shadowsArray;if(It.render(rt,A,Z),wt===!0&&pt.endShadows(),(it&&P.hasRenderPass())===!1){let Xt=T.opaque,Ot=T.transmissive;if(S.setupLights(),Z.isArrayCamera){let Vt=Z.cameras;if(Ot.length>0)for(let Kt=0,te=Vt.length;Kt<te;Kt++){let he=Vt[Kt];pu(Xt,Ot,A,he)}F&&Ht.render(A);for(let Kt=0,te=Vt.length;Kt<te;Kt++){let he=Vt[Kt];fu(T,A,he,he.viewport)}}else Ot.length>0&&pu(Xt,Ot,A,Z),F&&Ht.render(A),fu(T,A,Z)}j!==null&&X===0&&(nt.updateMultisampleRenderTarget(j),nt.updateRenderTargetMipmap(j)),it&&P.end(I),A.isScene===!0&&A.onAfterRender(I,A,Z),Dt.resetDefaultState(),J=-1,ct=null,M.pop(),M.length>0?(S=M[M.length-1],nt.setTextureUnits(S.state.textureUnits),wt===!0&&pt.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,H!==null&&H.renderEnd()};function tc(A,Z,ut,it){if(A.visible===!1)return;if(A.layers.test(Z.layers)){if(A.isGroup)ut=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Z);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Xt=Z.isArrayCamera?_t:st;if(!A.frustumCulled||A.intersectsFrustum(Xt)){it&&D.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Rt);let Ot=at.update(A),Vt=A.material;Vt.visible&&T.push(A,Ot,Vt,ut,D.z,null,Z)}}else if(A.isMesh||A.isLine||A.isPoints){let Xt=Z.isArrayCamera?_t:st;if(!A.frustumCulled||A.intersectsFrustum(Xt)){let Ot=at.update(A),Vt=A.material;if(it&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),D.copy(A.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),D.copy(Ot.boundingSphere.center)),D.applyMatrix4(A.matrixWorld).applyMatrix4(Rt)),Array.isArray(Vt)){let Kt=Ot.groups;for(let te=0,he=Kt.length;te<he;te++){let Yt=Kt[te],ce=Vt[Yt.materialIndex];ce&&ce.visible&&T.push(A,Ot,ce,ut,D.z,Yt,Z)}}else Vt.visible&&T.push(A,Ot,Vt,ut,D.z,null,Z)}}}let Ut=A.children;for(let Xt=0,Ot=Ut.length;Xt<Ot;Xt++)tc(Ut[Xt],Z,ut,it)}function fu(A,Z,ut,it){let{opaque:rt,transmissive:Ut,transparent:Xt}=A;S.setupLightsView(ut),wt===!0&&pt.setGlobalState(I.clippingPlanes,ut),it&&Q.viewport(yt.copy(it)),rt.length>0&&po(rt,Z,ut),Ut.length>0&&po(Ut,Z,ut),Xt.length>0&&po(Xt,Z,ut),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function pu(A,Z,ut,it){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[it.id]===void 0){let Yt=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[it.id]=new pn(1,1,{generateMipmaps:!0,type:Yt?In:ln,minFilter:ts,samples:Math.max(4,q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Ut=S.state.transmissionRenderTarget[it.id],Xt=it.viewport||yt;Ut.setSize(Xt.z*I.transmissionResolutionScale,Xt.w*I.transmissionResolutionScale);let Ot=I.getRenderTarget(),Vt=I.getActiveCubeFace(),Kt=I.getActiveMipmapLevel();I.setRenderTarget(Ut),I.getClearColor(lt),k=I.getClearAlpha(),k<1&&I.setClearColor(16777215,.5),I.clear(),F&&Ht.render(ut);let te=I.toneMapping;I.toneMapping=Xn;let he=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),S.setupLightsView(it),wt===!0&&pt.setGlobalState(I.clippingPlanes,it),po(A,ut,it),nt.updateMultisampleRenderTarget(Ut),nt.updateRenderTargetMipmap(Ut),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ce=0,Ae=Z.length;ce<Ae;ce++){let be=Z[ce],{object:ye,geometry:We,material:qt,group:je}=be;if(qt.side===Ce&&ye.layers.test(it.layers)){let me=qt.side;qt.side=He,qt.needsUpdate=!0,mu(ye,ut,it,We,qt,je),qt.side=me,qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(nt.updateMultisampleRenderTarget(Ut),nt.updateRenderTargetMipmap(Ut))}I.setRenderTarget(Ot,Vt,Kt),I.setClearColor(lt,k),he!==void 0&&(it.viewport=he),I.toneMapping=te}function po(A,Z,ut){let it=Z.isScene===!0?Z.overrideMaterial:null;for(let rt=0,Ut=A.length;rt<Ut;rt++){let Xt=A[rt],{object:Ot,geometry:Vt,group:Kt}=Xt,te=Xt.material;te.allowOverride===!0&&it!==null&&(te=it),Ot.layers.test(ut.layers)&&mu(Ot,Z,ut,Vt,te,Kt)}}function mu(A,Z,ut,it,rt,Ut){H!==null&&rt.isNodeMaterial&&H.setObject(A,rt),A.onBeforeRender(I,Z,ut,it,rt,Ut),A.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),rt.onBeforeRender(I,Z,ut,it,A,Ut),rt.transparent===!0&&rt.side===Ce&&rt.forceSinglePass===!1?(rt.side=He,rt.needsUpdate=!0,I.renderBufferDirect(ut,Z,it,rt,A,Ut),rt.side=Ai,rt.needsUpdate=!0,I.renderBufferDirect(ut,Z,it,rt,A,Ut),rt.side=Ce):I.renderBufferDirect(ut,Z,it,rt,A,Ut),A.onAfterRender(I,Z,ut,it,rt,Ut)}function gu(A){let Z=0;for(let ut of A)ut.texture!==null&&Z++;return Z}function Qs(A,Z,ut){Z.isScene!==!0&&(Z=U);let it=$.get(A),rt=S.state.lights,Ut=S.state.shadowsArray,Xt=rt.state.version,Ot=et.getParameters(A,rt.state,Ut,Z,ut,S.state.lightProbeGridArray),Vt=et.getProgramCacheKey(Ot),Kt=it.programs;it.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Z.environment:null,it.fog=Z.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;it.envMap=E.get(A.envMap||it.environment,te),it.envMapRotation=it.environment!==null&&A.envMap===null?Z.environmentRotation:A.envMapRotation,Kt===void 0&&(A.addEventListener("dispose",re),Kt=new Map,it.programs=Kt,it.programVariants=new Map);let he=Kt.get(Vt);if(he!==void 0){if(it.currentProgram===he&&it.lightsStateVersion===Xt)return xu(A,Ot),he}else Ot.uniforms=et.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,ut,Ot),A.onBeforeCompile(Ot,I),he=et.acquireProgram(Ot,Vt),Kt.set(Vt,he),it.uniforms=Ot.uniforms;let Yt=it.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=pt.uniform),xu(A,Ot),it.needsLights=am(A),it.lightsStateVersion=Xt,it.needsLights&&(Yt.ambientLightColor.value=rt.state.ambient,Yt.sunLights.value=rt.state.sun,Yt.sunLightShadows.value=rt.state.sunShadow,Yt.directionalLights.value=rt.state.directional,Yt.directionalLightShadows.value=rt.state.directionalShadow,Yt.spotLights.value=rt.state.spot,Yt.spotLightShadows.value=rt.state.spotShadow,Yt.rectAreaLights.value=rt.state.rectArea,Yt.ltc_1.value=rt.state.rectAreaLTC1,Yt.ltc_2.value=rt.state.rectAreaLTC2,Yt.pointLights.value=rt.state.point,Yt.pointLightShadows.value=rt.state.pointShadow,Yt.hemisphereLights.value=rt.state.hemi,Yt.sunShadowMatrix.value=rt.state.sunShadowMatrix,Yt.sunShadowCascade.value=rt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=rt.state.spotLightMatrix,Yt.spotLightMap.value=rt.state.spotLightMap,Yt.pointShadowMatrix.value=rt.state.pointShadowMatrix),it.numLightProbeGrids=gu(S.state.lightProbeGridArray),it.currentProgram=he,it.uniformsList=null,he}function sm(A,Z,ut,it,rt){let Ut=$.get(A),Xt=Ut.currentProgram.id+","+it+","+rt,Ot=Ut.programVariants.get(Xt);return Ot===void 0?(Ot=Qs(A,Z,ut),Ut.programVariants.set(Xt,Ot)):(Ut.currentProgram=Ot,Ut.uniformsList=null,Ut.outputColorSpace=it,Ut.toneMapping=rt),Ot}function _u(A){if(A.uniformsList===null){let Z=A.currentProgram.getUniforms();A.uniformsList=Ks.seqWithValue(Z.seq,A.uniforms)}return A.uniformsList}function xu(A,Z){let ut=$.get(A);ut.outputColorSpace=Z.outputColorSpace,ut.batching=Z.batching,ut.batchingColor=Z.batchingColor,ut.instancing=Z.instancing,ut.instancingColor=Z.instancingColor,ut.instancingMorph=Z.instancingMorph,ut.skinning=Z.skinning,ut.morphTargets=Z.morphTargets,ut.morphNormals=Z.morphNormals,ut.morphColors=Z.morphColors,ut.morphTargetsCount=Z.morphTargetsCount,ut.numClippingPlanes=Z.numClippingPlanes,ut.numIntersection=Z.numClipIntersection,ut.vertexAlphas=Z.vertexAlphas,ut.vertexTangents=Z.vertexTangents,ut.toneMapping=Z.toneMapping}function rm(A,Z,ut,it,rt){Z.isScene!==!0&&(Z=U),nt.resetTextureUnits();let Ut=Z.fog,Xt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?Z.environment:null,Ot=j===null?I.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ue.workingColorSpace,Vt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,Kt=E.get(it.envMap||Xt,Vt),te=it.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,he=!!ut.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),Yt=!!ut.morphAttributes.position,ce=!!ut.morphAttributes.normal,Ae=!!ut.morphAttributes.color,be=Xn;it.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(be=I.toneMapping);let ye=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,We=ye!==void 0?ye.length:0,qt=$.get(it),je=S.state.lights;if(wt===!0&&(Nt===!0||A!==ct)){let Me=A===ct&&it.id===J;pt.setState(it,A,Me)}let me=!1,Li=!1;it.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==je.state.version||rt.isBatchedMesh&&qt.batching===!1||!rt.isBatchedMesh&&qt.batching===!0||rt.isBatchedMesh&&qt.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&qt.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&qt.instancing===!1||!rt.isInstancedMesh&&qt.instancing===!0||rt.isSkinnedMesh&&qt.skinning===!1||!rt.isSkinnedMesh&&qt.skinning===!0||rt.isInstancedMesh&&qt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&qt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&qt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&qt.instancingMorph===!1&&rt.morphTexture!==null||qt.envMap!==Kt||it.fog===!0&&qt.fog!==Ut||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==pt.numPlanes||qt.numIntersection!==pt.numIntersection)||qt.vertexAlphas!==te||qt.vertexTangents!==he||qt.morphTargets!==Yt||qt.morphNormals!==ce||qt.morphColors!==Ae||qt.morphTargetsCount!==We||qt.numLightProbeGrids!==gu(S.state.lightProbeGridArray)?me=!0:(qt.outputColorSpace!==Ot||qt.toneMapping!==be)&&(Li=!0):(me=!0,qt.__version=it.version);let Xe=qt.currentProgram;(me===!0||Li===!0)&&(Xe=Li===!0?sm(it,Z,rt,Ot,be):Qs(it,Z,rt),H&&it.isNodeMaterial&&H.onUpdateProgram(it,Xe,qt));let mo=!1,di=!1,Di=!1,pe=Xe.getUniforms(),ze=qt.uniforms;if(Q.useProgram(Xe.program)&&(mo=!0,di=!0,Di=!0),it.id!==J&&(J=it.id,di=!0),mo||ct!==A){Q.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),pe.setValue(R,"projectionMatrix",A.projectionMatrix),pe.setValue(R,"viewMatrix",A.matrixWorldInverse);let De=pe.map.cameraPosition;De!==void 0&&De.setValue(R,L.setFromMatrixPosition(A.matrixWorld)),q.logarithmicDepthBuffer&&pe.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&pe.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),ct!==A&&(ct=A,di=!0,Di=!0)}if(qt.needsLights&&(je.state.sunShadowMap.length>0&&pe.setValue(R,"sunShadowMap",je.state.sunShadowMap,nt),je.state.directionalShadowMap.length>0&&pe.setValue(R,"directionalShadowMap",je.state.directionalShadowMap,nt),je.state.spotShadowMap.length>0&&pe.setValue(R,"spotShadowMap",je.state.spotShadowMap,nt),je.state.pointShadowMap.length>0&&pe.setValue(R,"pointShadowMap",je.state.pointShadowMap,nt)),rt.isSkinnedMesh){pe.setOptional(R,rt,"bindMatrix"),pe.setOptional(R,rt,"bindMatrixInverse");let Me=rt.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),pe.setValue(R,"boneTexture",Me.boneTexture,nt))}rt.isBatchedMesh&&(pe.setOptional(R,rt,"batchingTexture"),pe.setValue(R,"batchingTexture",rt._matricesTexture,nt),pe.setOptional(R,rt,"batchingIdTexture"),pe.setValue(R,"batchingIdTexture",rt._indirectTexture,nt),pe.setOptional(R,rt,"batchingColorTexture"),rt._colorsTexture!==null&&pe.setValue(R,"batchingColorTexture",rt._colorsTexture,nt));let Mn=ut.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&B.update(rt,ut,Xe),(di||qt.receiveShadow!==rt.receiveShadow)&&(qt.receiveShadow=rt.receiveShadow,pe.setValue(R,"receiveShadow",rt.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&Z.environment!==null&&(ze.envMapIntensity.value=Z.environmentIntensity),ze.dfgLUT!==void 0&&(ze.dfgLUT.value=ab()),di){if(pe.setValue(R,"toneMappingExposure",I.toneMappingExposure),qt.needsLights&&om(ze,Di),Ut&&it.fog===!0&&St.refreshFogUniforms(ze,Ut),St.refreshMaterialUniforms(ze,it,ht,gt,S.state.transmissionRenderTarget[A.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Me=b,De=0;for(let Dn of S.state.lightProbeGridArray)Dn.texture!==null&&(Me.textures[De]=Dn.texture,Me.min[De]=Dn.boundingBox.min,Me.max[De]=Dn.boundingBox.max,Me.resolution[De]=Dn.resolution,Me.intensity[De]=Dn.intensity,De++);for(let Dn in Me)Me[Dn].length=De;ze.probesSH.value=Me.textures,ze.probesMin.value=Me.min,ze.probesMax.value=Me.max,ze.probesResolution.value=Me.resolution,ze.probesIntensity.value=Me.intensity}Ks.upload(R,_u(qt),ze,nt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(Ks.upload(R,_u(qt),ze,nt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&pe.setValue(R,"center",rt.center),pe.setValue(R,"modelViewMatrix",rt.modelViewMatrix),pe.setValue(R,"normalMatrix",rt.normalMatrix),pe.setValue(R,"modelMatrix",rt.matrixWorld),it.uniformsGroups!==void 0){let Me=it.uniformsGroups;for(let De=0,Dn=Me.length;De<Dn;De++){let vu=Me[De];Bt.update(vu,Xe),Bt.bind(vu,Xe)}}return Xe}function om(A,Z){A.ambientLightColor.needsUpdate=Z,A.sunLights.needsUpdate=Z,A.sunLightShadows.needsUpdate=Z,A.directionalLights.needsUpdate=Z,A.directionalLightShadows.needsUpdate=Z,A.pointLights.needsUpdate=Z,A.pointLightShadows.needsUpdate=Z,A.spotLights.needsUpdate=Z,A.spotLightShadows.needsUpdate=Z,A.rectAreaLights.needsUpdate=Z,A.hemisphereLights.needsUpdate=Z}function am(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(A,Z,ut){let it=$.get(A);it.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),$.get(A.texture).__webglTexture=Z,$.get(A.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ut,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Z){let ut=$.get(A);ut.__webglFramebuffer=Z,ut.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(A,Z=0,ut=0){j=A,K=Z,X=ut;let it=null,rt=!1,Ut=!1;if(A){let Ot=$.get(A);if(Ot.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(R.FRAMEBUFFER,Ot.__webglFramebuffer),yt.copy(A.viewport),vt.copy(A.scissor),kt=A.scissorTest,Q.viewport(yt),Q.scissor(vt),Q.setScissorTest(kt),J=-1;return}else if(Ot.__webglFramebuffer===void 0)nt.setupRenderTarget(A);else if(Ot.__hasExternalTextures)nt.rebindTextures(A,$.get(A.texture).__webglTexture,$.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Ot.__boundDepthTexture!==te){if(te!==null&&$.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(A)}}let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Ut=!0);let Kt=$.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Kt[Z])?it=Kt[Z][ut]:it=Kt[Z],rt=!0):A.samples>0&&nt.useMultisampledRTT(A)===!1?it=$.get(A).__webglMultisampledFramebuffer:Array.isArray(Kt)?it=Kt[ut]:it=Kt,yt.copy(A.viewport),vt.copy(A.scissor),kt=A.scissorTest}else yt.copy(Et).multiplyScalar(ht).round(),vt.copy(Pt).multiplyScalar(ht).round(),kt=Lt;if(ut!==0&&(it=C),Q.bindFramebuffer(R.FRAMEBUFFER,it)&&Q.drawBuffers(A,it),Q.viewport(yt),Q.scissor(vt),Q.setScissorTest(kt),rt){let Ot=$.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ot.__webglTexture,ut)}else if(Ut){let Ot=Z;for(let Vt=0;Vt<A.textures.length;Vt++){let Kt=$.get(A.textures[Vt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Vt,Kt.__webglTexture,ut,Ot)}}else if(A!==null&&ut!==0){let Ot=$.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ot.__webglTexture,ut)}J=-1};function yu(A){let Z=$.get(A);return(Z.__readFormat!==A.format||Z.__readType!==A.type)&&(Z.__readFormat=A.format,Z.__readType=A.type,Z.__formatReadable=q.textureFormatReadable(A.format),Z.__typeReadable=q.textureTypeReadable(A.type)),Z}this.readRenderTargetPixels=function(A,Z,ut,it,rt,Ut,Xt,Ot=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Vt=Vt[Xt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt){let Kt=Q.getBoundFramebuffer(R.READ_FRAMEBUFFER);Q.bindFramebuffer(R.READ_FRAMEBUFFER,Vt);try{let te=A.textures[Ot],he=te.format,Yt=te.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot);let ce=yu(te);if(ce.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=A.width-it&&ut>=0&&ut<=A.height-rt&&R.readPixels(Z,ut,it,rt,Ct.convert(he),Ct.convert(Yt),Ut)}finally{Q.bindFramebuffer(R.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,Z,ut,it,rt,Ut,Xt,Ot=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=$.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Vt=Vt[Xt]),Array.isArray(Vt)&&(Vt=Vt[0]),Vt)if(Z>=0&&Z<=A.width-it&&ut>=0&&ut<=A.height-rt){let Kt=Q.getBoundFramebuffer(R.READ_FRAMEBUFFER);Q.bindFramebuffer(R.READ_FRAMEBUFFER,Vt);let te=A.textures[Ot],he=te.format,Yt=te.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot);let ce=yu(te);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ae),R.bufferData(R.PIXEL_PACK_BUFFER,Ut.byteLength,R.STREAM_READ),R.readPixels(Z,ut,it,rt,Ct.convert(he),Ct.convert(Yt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(R.READ_FRAMEBUFFER,Kt);let be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Gf(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ae),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ut),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ae),R.deleteSync(be),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Z=null,ut=0){let it=Math.pow(2,-ut),rt=Math.floor(A.image.width*it),Ut=Math.floor(A.image.height*it),Xt=Z!==null?Z.x:0,Ot=Z!==null?Z.y:0;nt.setTexture2D(A,0),Q.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,ut,0,0,Xt,Ot,rt,Ut),Q.unbindTexture()},this.copyTextureToTexture=function(A,Z,ut=null,it=null,rt=0,Ut=0){let Xt,Ot,Vt,Kt,te,he,Yt,ce,Ae,be=A.isCompressedTexture?A.mipmaps[Ut]:A.image;if(ut!==null)Xt=ut.max.x-ut.min.x,Ot=ut.max.y-ut.min.y,Vt=ut.isBox3?ut.max.z-ut.min.z:1,Kt=ut.min.x,te=ut.min.y,he=ut.isBox3?ut.min.z:0;else{let pe=Math.pow(2,-rt);Xt=Math.floor(A.width*pe),Ot=Math.floor(A.height*pe),A.isDataArrayTexture?Vt=be.depth:A.isData3DTexture?Vt=Math.floor(be.depth*pe):Vt=1,Kt=0,te=0,he=0}it!==null?(Yt=it.x,ce=it.y,Ae=it.z):(Yt=0,ce=0,Ae=0);let ye=Ct.convert(Z.format),We=Ct.convert(Z.type),qt;Z.isData3DTexture?(nt.setTexture3D(Z,0),qt=R.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(nt.setTexture2DArray(Z,0),qt=R.TEXTURE_2D_ARRAY):(nt.setTexture2D(Z,0),qt=R.TEXTURE_2D),Q.activeTexture(R.TEXTURE0),Q.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Z.flipY),Q.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Q.pixelStorei(R.UNPACK_ALIGNMENT,Z.unpackAlignment);let je=Q.getParameter(R.UNPACK_ROW_LENGTH),me=Q.getParameter(R.UNPACK_IMAGE_HEIGHT),Li=Q.getParameter(R.UNPACK_SKIP_PIXELS),Xe=Q.getParameter(R.UNPACK_SKIP_ROWS),mo=Q.getParameter(R.UNPACK_SKIP_IMAGES);Q.pixelStorei(R.UNPACK_ROW_LENGTH,be.width),Q.pixelStorei(R.UNPACK_IMAGE_HEIGHT,be.height),Q.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),Q.pixelStorei(R.UNPACK_SKIP_ROWS,te),Q.pixelStorei(R.UNPACK_SKIP_IMAGES,he);let di=A.isDataArrayTexture||A.isData3DTexture,Di=Z.isDataArrayTexture||Z.isData3DTexture;if(A.isDepthTexture){let pe=$.get(A),ze=$.get(Z),Mn=$.get(pe.__renderTarget),Me=$.get(ze.__renderTarget);Q.bindFramebuffer(R.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let De=0;De<Vt;De++)di&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,$.get(A).__webglTexture,rt,he+De),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,$.get(Z).__webglTexture,Ut,Ae+De)),R.blitFramebuffer(Kt,te,Kt+Xt,te+Ot,Yt,ce,Yt+Xt,ce+Ot,R.DEPTH_BUFFER_BIT,R.NEAREST);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(rt!==0||A.isRenderTargetTexture||$.has(A)){let pe=$.get(A),ze=$.get(Z);Q.bindFramebuffer(R.READ_FRAMEBUFFER,O),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,V);for(let Mn=0;Mn<Vt;Mn++)di?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pe.__webglTexture,rt,he+Mn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pe.__webglTexture,rt),Di?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.__webglTexture,Ut,Ae+Mn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ze.__webglTexture,Ut),rt!==0?R.blitFramebuffer(Kt,te,Kt+Xt,te+Ot,Yt,ce,Yt+Xt,ce+Ot,R.COLOR_BUFFER_BIT,R.NEAREST):Di?R.copyTexSubImage3D(qt,Ut,Yt,ce,Ae+Mn,Kt,te,Xt,Ot):R.copyTexSubImage2D(qt,Ut,Yt,ce,Kt,te,Xt,Ot);Q.bindFramebuffer(R.READ_FRAMEBUFFER,null),Q.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Di?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(qt,Ut,Yt,ce,Ae,Xt,Ot,Vt,ye,We,be.data):Z.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,Ut,Yt,ce,Ae,be.width,be.height,Vt,ye,be.data):R.texSubImage3D(qt,Ut,Yt,ce,Ae,Xt,Ot,Vt,ye,We,be):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ut,Yt,ce,Xt,Ot,ye,We,be.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ut,Yt,ce,be.width,be.height,ye,be.data):R.texSubImage2D(R.TEXTURE_2D,Ut,Yt,ce,Xt,Ot,ye,We,be);Q.pixelStorei(R.UNPACK_ROW_LENGTH,je),Q.pixelStorei(R.UNPACK_IMAGE_HEIGHT,me),Q.pixelStorei(R.UNPACK_SKIP_PIXELS,Li),Q.pixelStorei(R.UNPACK_SKIP_ROWS,Xe),Q.pixelStorei(R.UNPACK_SKIP_IMAGES,mo),Ut===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&R.generateMipmap(qt),Q.unbindTexture()},this.initRenderTarget=function(A){$.get(A).__webglFramebuffer===void 0&&nt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?nt.setTextureCube(A,0):A.isData3DTexture?nt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?nt.setTexture2DArray(A,0):nt.setTexture2D(A,0),Q.unbindTexture()},this.resetState=function(){K=0,X=0,j=null,Q.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Pp={type:"change"},nu={type:"start"},Lp={type:"end"},Hl=new vi,Ip=new ke,lb=Math.cos(70*Pe.DEG2RAD),Be=new N,hn=2*Math.PI,_e={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},eu=1e-6,Wl=class extends Jr{constructor(t,e=null){super(t,e),this.state=_e.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ti.ROTATE,MIDDLE:Ti.DOLLY,RIGHT:Ti.PAN},this.touches={ONE:Ei.ROTATE,TWO:Ei.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ue,this._lastTargetPosition=new N,this._quat=new Ue().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wn,this._sphericalDelta=new Wn,this._scale=1,this._panOffset=new N,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new N,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=hb.bind(this),this._onPointerDown=cb.bind(this),this._onPointerUp=ub.bind(this),this._onContextMenu=xb.bind(this),this._onMouseWheel=pb.bind(this),this._onKeyDown=mb.bind(this),this._onTouchStart=gb.bind(this),this._onTouchMove=_b.bind(this),this._onMouseDown=db.bind(this),this._onMouseMove=fb.bind(this),this._interceptControlDown=yb.bind(this),this._interceptControlUp=vb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=_e.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Pp),this.update(),this.state=_e.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Be.copy(e).sub(this.target),Be.applyQuaternion(this._quat),this._spherical.setFromVector3(Be),this.autoRotate&&this.state===_e.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hn:n>Math.PI&&(n-=hn),s<-Math.PI?s+=hn:s>Math.PI&&(s-=hn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Be.setFromSpherical(this._spherical),Be.applyQuaternion(this._quatInverse),e.copy(this.target).add(Be),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Be.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Be.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Hl.origin.copy(this.object.position),Hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Hl.direction))<lb?this.object.lookAt(this.target):(Ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),Hl.intersectPlane(Ip,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>eu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>eu||this._lastTargetPosition.distanceToSquared(this.target)>eu?(this.dispatchEvent(Pp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?hn/60*this.autoRotateSpeed*t:hn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Be.setFromMatrixColumn(e,0),Be.multiplyScalar(-t),this._panOffset.add(Be)}_panUp(t,e){this.screenSpacePanning===!0?Be.setFromMatrixColumn(e,1):(Be.setFromMatrixColumn(e,0),Be.crossVectors(this.object.up,Be)),Be.multiplyScalar(t),this._panOffset.add(Be)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Be.copy(s).sub(this.target);let r=Be.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-hn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(hn*this._rotateDelta.x/e.clientHeight),this._rotateUp(hn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function cb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function hb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function ub(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lp),this.state=_e.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function db(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ti.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_e.DOLLY;break;case Ti.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}break;case Ti.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_e.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_e.PAN}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(nu)}function fb(i){switch(this.state){case _e.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _e.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function pb(i){this.enabled===!1||this.enableZoom===!1||this.state!==_e.NONE||(i.preventDefault(),this.dispatchEvent(nu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lp))}function mb(i){this.enabled!==!1&&this._handleKeyDown(i)}function gb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ei.ROTATE:if(this.enableRotate===!1){this.state=_e.NONE;break}this._handleTouchStartRotate(i),this.state=_e.TOUCH_ROTATE;break;case Ei.PAN:if(this.enablePan===!1){this.state=_e.NONE;break}this._handleTouchStartPan(i),this.state=_e.TOUCH_PAN;break;default:this.state=_e.NONE}break;case 2:switch(this.touches.TWO){case Ei.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_e.TOUCH_DOLLY_PAN;break;case Ei.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_e.TOUCH_DOLLY_ROTATE;break;default:this.state=_e.NONE}break;default:this.state=_e.NONE}this.state!==_e.NONE&&this.dispatchEvent(nu)}function _b(i){switch(this._trackPointer(i),this.state){case _e.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _e.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _e.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _e.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_e.NONE}}function xb(i){this.enabled!==!1&&i.preventDefault()}function yb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function vb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Xl(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],f=0,p=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let u=0;u<p.count;++u)d.push(p.getX(u)+h);h+=i[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Dp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let u=Dp(p);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function Dp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?cn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new en(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,p=h.count;f<p;f++)for(let u=0;u<e;u++){let y=h.getComponent(f,u);a.setComponent(f+d,u,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var bb=new Float64Array(1),hw=new Int32Array(bb.buffer);function Np(i,t,e){let n=1+Math.abs(Math.round(i))%99991,s=()=>(n=n*16807%2147483647)/2147483647;s();let r=[],o=[],a=(d,f,p,u,y)=>{let g=d.clone().addScaledVector(f,p);if(r.push({from:d,to:g,thick:[u,u*.62]}),y<3&&o.push(g),!y)return;let m=y>3?4:3,v=s()*6.28;for(let w=0;w<m;w++){let b=v+w/m*6.28+s()*.6,T=w||y<4?.45+s()*.5:.1,S=f.clone().add(new N(Math.cos(b)*T,.1,Math.sin(b)*T));a(g,S.normalize(),p*(.66+s()*.16),u*.58,y-1)}};a(new N,new N(0,1,0),.62,.022*t,4);let l=e/Math.max(...o.map(d=>Math.hypot(d.x,d.z))),c=t/Math.max(...o.map(d=>d.y)),h=new Set(r.flatMap(d=>[d.from,d.to]));for(let d of h)d.set(d.x*l,d.y*c,d.z*l);return{limbs:r,twigs:o,rnd:s}}var Up=i=>new Hr({color:"#5d7f95",emissive:"#33566b",transparent:!0,opacity:i,depthWrite:!1,side:Ce}),ql=class{constructor(t){this.house=t}house;markers=new Re;tags=[];before=new Map;made=[];clear(){for(let[t,{material:e,visible:n}]of this.before)t.material=e,t.visible=n;this.before.clear();for(let t of this.markers.children)t.geometry.dispose();this.markers.clear(),this.made.forEach(t=>t.dispose()),this.made=[],this.tags=[]}show(t,e,n){if(this.clear(),!e.length)return;let s=e.filter(({item:h})=>!n||h.floor===n.id),r=new Map;for(let{item:h,color:d}of s)r.set(h.id,this.make(new an({color:d,emissive:d,emissiveIntensity:.55})));let[o,a]=[this.make(Up(n?.24:.15)),this.make(Up(.22))],l=new Map,c=(h,d,f)=>{let{item:p}=h.userData;p!==void 0&&(d=r.get(p)??d,f=r.has(p),f&&l.set(p,h)),h.name===iu&&(d=a),(h instanceof ge||h instanceof Hn)&&(this.before.set(h,{material:h.material,visible:h.visible}),h instanceof Hn?h.visible=!1:h.material=d);for(let u of h.children)c(u,d,f)};for(let h of t)c(h,o,!1);for(let{item:h,color:d}of s){let f=l.get(h.id),p=f?this.anchor(f,h.type==="overhead_line"?h:void 0):this.mark(h,r.get(h.id));this.tags.push({id:h.id,name:h.name,color:d,at:p})}}make(t){return this.made.push(t),t}anchor(t,e){return e?new N(e.spots[0][0],e.size?.house_z??0,-e.spots[0][1]):new mn().setFromObject(t).getCenter(new N)}mark(t,e){let n=this.house.structure.floors.find(p=>p.id===t.floor),{z:s,ceiling:r}=jn(n,this.house.structure),{width:o,depth:a,height:l,bottom:c=0}=t.size??{},h=!t.outdoor&&o&&a&&l,d=h?s+c+l/2:s+(t.type.startsWith("ceiling_")?r-1:r/2),f=ss(t).map(([p,u])=>new N(p,d,-u));for(let p of f){let u=new ge(h?new gn(o,l,a):new Ke(.45,20,14),e);u.position.copy(p),this.markers.add(u)}return f[0]}},iu="Ground and walks";var Mb=new Set(["downspout","overhead_line","ceiling_light","string_lights"]),Fp=({storey:i,stays:t},e)=>e!==void 0&&i!==void 0&&(t?i>e:i>=e),Op={front:[0,-1],recess:[0,-1],recess_side:[-1,0],left:[-1,0],right:[1,0],back:[0,1]},Bp=({wall:i},t)=>i!==void 0&&Op[i][0]*t[0]+Op[i][1]*t[1]>0;function zp(i,t,e){let n=new Map,s=new Map,r=L=>t.filter(D=>D.type===L);function o(L,D,U){let F=document.createElement("canvas");F.width=L[0],F.height=L[1],D(F.getContext("2d"),...L);let W=new ri(F);return W.wrapS=W.wrapT=yi,W.repeat.set(1/U[0],1/U[1]),W.colorSpace=Ne,W.anisotropy=8,W}let a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=o([512,512],(L,D,U)=>{L.fillStyle="#c3b19f",L.fillRect(0,0,D,U);let F=16,W=8,R=D/W,ot=U/F;for(let Y=0;Y<F;Y++){let q=Array.from({length:W},l);for(let Q=-1;Q<W;Q++){let ft=q[(Q+W)%W];L.fillStyle=`hsl(${9+ft*7} ${46+ft*10}% ${33+ft*10}%)`,L.fillRect(Q*R+Y%2*R/2+2,Y*ot+2,R-4,ot-4)}}},[5.4,3.6]),h=o([256,256],(L,D,U)=>{L.fillStyle="#34353a",L.fillRect(0,0,D,U);for(let F=0;F<8;F++)for(let W=-1;W<8;W++){let R=25+l()*9;L.fillStyle=`hsl(225 5% ${R}%)`,L.fillRect((W+F%2/2)*32,F*32+3,31,29)}},[6,4]),d=o([128,128],(L,D,U)=>{L.fillStyle="#a2988a",L.fillRect(0,0,D,U),L.fillStyle="#7d7468";for(let F=0;F<4;F++)L.fillRect(F*32,0,2,U)},[1.6,1.6]),f=o([256,256],(L,D,U)=>{L.fillStyle="#3b3d40",L.fillRect(0,0,D,U),L.fillStyle="#2f3134",L.fillRect(0,0,D,3),L.fillStyle="#4a4c50",L.fillRect(0,3,D,2)},[10,10]),p=(L,D={})=>new an({color:L,roughness:.9,side:Ce,...D}),u={brick:p("#fff",{map:c}),shingle:p("#fff",{map:h}),rubber:p("#fff",{map:f,roughness:.75}),boards:p("#fff",{map:d}),white:p("#f3f1ea"),cream:p("#ece4cb"),storm:p("#25292b",{roughness:.5}),block:p("#c9d3d2",{roughness:.25}),infill:p("#f0d3bd",{map:c}),shrub:e.shrubs.colors.map(L=>p(L)),tree:e.trees.colors.map(L=>p(L)),blooms:e.blooms?.map(L=>p(L)),bark:p("#6d5f52"),tap:p("#cf7488"),fern:p("#55903a"),fernLight:p("#7db34e"),mulch:p("#4a372c"),awning:p("#4b433e",{roughness:.6}),pipe:p("#6b4334"),street:p("#6c6d6f"),pale:p("#d8d4c6"),found:p("#d9d8cc"),stone:p("#d3c7ab"),concrete:p("#a9aaa6"),iron:p("#17181a",{roughness:.5}),glass:p("#4a5f6e",{roughness:.12,metalness:.55}),black:p("#1d1e21",{roughness:.5}),door:p("#3c2a22",{roughness:.6}),grass:p(e.grass)},y=new Re,g,m=(L,D,U)=>{g={group:new Re,geos:new Map},g.group.name=D,g.group.userData=L,y.add(g.group),U();for(let[F,W]of g.geos){let R=new ge(Xl(W),F);R.castShadow=R.receiveShadow=!0,g.group.add(R),W.forEach(ot=>ot.dispose())}},v=(L,D)=>m({},L,D);function w(L,D,U){let F=L.index?L.toNonIndexed():L;U&&F.applyMatrix4(U),F.computeVertexNormals();let W=F.attributes.position,R=F.attributes.normal,ot=new Float32Array(W.count*2);for(let Y=0;Y<W.count;Y++){let q=new N().fromBufferAttribute(R,Y),Q=new N().fromBufferAttribute(W,Y),ft=Math.abs(q.y)>.99?new N(1,0,0):new N(q.z,0,-q.x).normalize(),$=new N().crossVectors(q,ft);ot[Y*2]=Q.dot(ft),ot[Y*2+1]=Q.dot($)}F.setAttribute("uv",new en(ot,2)),g.geos.has(D)||g.geos.set(D,[]),g.geos.get(D).push(F)}let b=L=>{let D=i.ground;for(let U=1;U<D.length;U++)if(L<=D[U][0]){let[F,W]=D[U-1],[R,ot]=D[U];return W+(ot-W)*(Math.max(L,F)-F)/(R-F)}return D[D.length-1][1]},T=(L,D,U,F,W,R,ot,Y)=>{let q=new gn(D-L,R-W,F-U);q.translate((L+D)/2,(W+R)/2,-(U+F)/2),w(q,ot,Y)},S=(L,...D)=>{let U=[];for(let W of D)for(let R=1;R<W.length-1;R++)for(let[ot,Y,q]of[W[0],W[R],W[R+1]])U.push(ot,q,-Y);let F=new we;F.setAttribute("position",new le(U,3)),w(F,L)},_=(L,D,U,F)=>{let W=new N(L[0],L[2],-L[1]),R=new N(D[0],D[2],-D[1]),ot=R.clone().sub(W),Y=new gn(U,ot.length(),U);w(Y,F,new fe().compose(W.add(R).multiplyScalar(.5),new Ue().setFromUnitVectors(new N(0,1,0),ot.normalize()),new N(1,1,1)))},{W:M,T:P,recessX:I,hallY:z,back1:H,back2:C,top:O}=i,V=i.ground[i.ground.length-1][1],K=-7,X=i.z2,j=-.5;function J(L,D,U,F,W,R,ot,Y){let q=Math.max(R,...Y.map(ft=>ft.z1));Y.length&&ot>q&&(L==="x"?T(D,U,F,W,q,ot,u.brick):T(F,W,D,U,q,ot,u.brick),ot=q);let Q=[...new Set([D,U,...Y.flatMap(ft=>[ft.a,ft.b])])].sort((ft,$)=>ft-$);for(let ft=0;ft<Q.length-1;ft++){let $=Q[ft],nt=Q[ft+1],E=($+nt)/2,x=R,G=(at,et)=>et-at>.001&&(L==="x"?T($,nt,F,W,at,et,u.brick):T(F,W,$,nt,at,et,u.brick));for(let at of Y.filter(et=>et.a<E&&et.b>E).sort((et,St)=>et.z0-St.z0))G(x,at.z0),x=at.z1;G(x,ot)}}let ct=(L,D)=>i.openings.filter(U=>U.wall===L&&U.level===D);for(let[L,D,U,F]of[["first",j,X,H],["second",X,O,C]])m({storey:ar.indexOf(L)},"Brick walls",()=>{J("x",I-P,M+P,-P,0,D,U,ct("front",L)),J("y",0,z,I-P,I,D,U,ct("recess_side",L)),J("x",-P,I,z-P,z,D,U,ct("recess",L)),J("y",z,F,-P,0,D,U,ct("left",L)),J("y",0,F,M,M+P,D,U,ct("right",L)),J("x",-P,M+P,F,F+P,D,U,ct("back",L))});v("Foundation",()=>{T(I-P-.08,M+P+.08,-P-.08,z,K,j,u.found),T(-P-.08,M+P+.08,z-P-.08,H+P+.08,K,j,u.found)});let yt={front:0,recess:0,recess_side:-Math.PI/2,left:-Math.PI/2,right:Math.PI/2,back:Math.PI};for(let L of i.openings.filter(D=>D.wall in yt))m({storey:ar.indexOf(L.level),stays:!0,wall:L.wall},L.name,()=>{let D=L.b-L.a,U=L.z1-L.z0,F=(L.a+L.b)/2,W=yt[L.wall],R={front:[F,-P],recess:[F,z-P],recess_side:[I-P,F],left:[-P,F],right:[M+P,F],back:[F,(L.level==="second"?C:H)+P]}[L.wall],ot=new fe().makeRotationY(W).setPosition(R[0],L.z0,-R[1]),Y=($,nt,E,x,G,at,et)=>T($,nt,E,x,G,at,et,ot),q=D/2,Q=u.glass.clone(),ft=u.block.clone();if(s.set(L.id,L.style==="glass_block"?ft:Q),L.style==="glass_block"){Y(-q-.1,q+.1,-.03,.1,-2.1,0,u.infill),Y(-q-.1,q+.1,-.03,.1,U,U+1,u.infill),Y(-q-.25,q+.25,-.1,.3,-2.4,-2.1,u.white),Y(-q-.3,q+.3,-.05,.3,U+1,U+1.6,u.white),Y(-q,q,.15,.4,0,U,u.white);for(let $=0;$<5;$++)for(let nt=0;nt<5;nt++)Y(-q+($+.06)*D/5,-q+($+.94)*D/5,.1,.2,(nt+.06)*U/5,(nt+.94)*U/5,ft)}else if(L.transom&&L.kind==="window"){let $=L.transom-L.z0,nt=.28;Y(-q-.15,q+.15,-.18,.3,-.3,0,u.white),Y(-q-.25,q+.25,-.04,.3,U,U+.6,u.cream),Y(-q,-q+nt,.1,.5,0,U,u.cream),Y(q-nt,q,.1,.5,0,U,u.cream);for(let E of[0,$-nt/2,U-nt])Y(-q,q,.1,.5,E,E+nt,u.cream);Y(-q,q,.3,.4,0,U,Q)}else if(L.transom){let $=L.transom,nt=.25,E=L.wall==="recess",x=$*(E?.52:.22);Y(-q-.25,q+.25,-.04,.3,U,U+.6,E?u.white:u.cream),Y(-q,-q+nt,.05,.5,0,U,u.cream),Y(q-nt,q,.05,.5,0,U,u.cream);for(let G of[$,U-nt])Y(-q,q,.05,.5,G,G+nt,u.cream);if(Y(-q,q,.3,.4,$,U,Q),Y(-q+nt,q-nt,.2,.4,0,$,u.storm),Y(-q+nt+.3,q-nt-.3,.16,.22,x,$-.35,Q),E)for(let G=0;G<4;G++)Y(-q+nt+.3,q-nt-.3,.16,.22,.35+G*.8,.95+G*.8,u.black);Y(-q-.15,q+.15,-.35,.5,E?-.7:i.frontPorch.floor_z,0,u.white),Y(q-nt-.3,q-nt-.18,.05,.3,3,3.5,u.stone)}else if(L.kind==="window"){Y(-q-.15,q+.15,-.18,.3,-.3,0,u.stone),Y(-q-.25,q+.25,-.04,.3,U,U+.55,u.white),L.panes&&Y(-.35,.35,.12,.5,0,U,u.white);let $=L.panes||Math.max(1,Math.round(D/3)),nt=D/$;for(let E=0;E<$;E++){let x=-q+E*nt,G=x+nt,at=.2;Y(x,x+at,.2,.5,0,U,u.white),Y(G-at,G,.2,.5,0,U,u.white),Y(x,G,.2,.5,0,at,u.white),Y(x,G,.2,.5,U-at,U,u.white),Y(x,G,.22,.45,U/2-.08,U/2+.08,u.white),Y(x,G,.36,.42,0,U,Q)}}else{let $=L.style==="nine_pane",nt=$?u.black:u.door,E=$?u.black:u.white,x=U-.2,G=$?x*.42:x*.55;Y(-q,-q+.2,.1,.5,0,U,E),Y(q-.2,q,.1,.5,0,U,E),Y(-q,q,.1,.5,U-.2,U,E),Y(-q+.2,q-.2,.35,.5,0,x,nt),Y(-q,q,0,.5,-.12,0,u.stone);let at=-q+.55,et=q-.55;if(Y(at,et,.32,.36,G,x-.4,Q),$)for(let St=1;St<3;St++){let At=at+(et-at)*St/3,dt=G+(x-.4-G)*St/3;Y(At-.04,At+.04,.28,.36,G,x-.4,nt),Y(at,et,.28,.36,dt-.04,dt+.04,nt)}Y(q-.5,q-.38,.2,.35,x*.42,x*.42+.12,u.stone)}});function vt(L,D,U=2.8){let F=Math.max(1,Math.round(Math.hypot(D[0]-L[0],D[1]-L[1])/.5)),W=(R,ot)=>[R[0],R[1],R[2]+ot];_(W(L,U),W(D,U),.1,u.iron),_(W(L,.35),W(D,.35),.07,u.iron);for(let R=0;R<=F;R++){let ot=L.map((q,Q)=>q+(D[Q]-q)*R/F),Y=R%F===0;_(W(ot,Y?0:.35),W(ot,U),Y?.13:.055,u.iron)}}function kt(L,D,U,F,W,R){for(let[ot,Y]of[[W,0],[0,R]]){let Q=new fe().makeBasis(new N(ot,0,-Y),new N(0,1,0),new N(-Y,0,-ot)).setPosition(L,0,-D);for(let nt of[0,.75])_([L+ot*nt,D+Y*nt,U],[L+ot*nt,D+Y*nt,F],.09,u.iron);let ft=Math.round((F-U)/.55),$=(F-U)/ft;for(let nt=0;nt<ft;nt++){let E=new ai(.2,.03,4,14,Math.PI*1.6);E.rotateZ(nt%2?Math.PI:0),E.translate(.75/2+(nt%2?.12:-.12),U+(nt+.5)*$,0),w(E,u.iron,Q)}}}function lt(L,D,U,F,W,R,ot,Y,q=V){let Q=(W-q)/(ot+1),ft=R/ot;for(let $=0;$<ot;$++){let nt=U+F*$*ft,E=U+F*($+1)*ft;T(L,D,Math.min(nt,E),Math.max(nt,E),q-.6,W-Q*($+1),Y)}}function k(L,D,U,F,W,R,ot,Y,q=0){let Q=[L,U,W],ft=[D,U,W],$=[D-ot,F,R],nt=[L+ot,F,R];if(q){let E=G=>[G[0],G[1],G[2]-q],x=[Q,ft,$,nt];S(Y,x,x.map(E),...x.map((G,at)=>[G,x[(at+1)%4],E(x[(at+1)%4]),E(G)]))}else S(Y,[Q,ft,$,nt],[Q,nt,[L,F,W]],[ft,$,[D,F,W]],[Q,ft,[D,F,W],[L,F,W]])}{let L=i.frontPorch,[D,U,F,W]=L.rect,R=L.floor_z,ot=L.pier,[Y,q]=L.beam_z,Q=L.pier_top_z+.3,[ft,$,nt]=i.porchSteps,E=b(nt);v("Front porch",()=>{T(D+.1,U-.1,F+.2,W-.1,K,R-.35,u.pale),T(D+.05,U-.05,F+.05,W-.1,R-.35,R,u.pale),T(D,U,W-.1,W,R-.1,j,u.brick);for(let x of[D,U-ot])T(x,x+ot,F-.02,F+ot,K,L.pier_top_z,u.brick),T(x-.1,x+ot+.1,F-.12,F+ot+.1,L.pier_top_z,Q,u.white);kt(D+.4,F+.4,Q,Y,1,1),kt(U-.4,F+.4,Q,Y,-1,1),vt([$,F+.5,R],[U-ot,F+.5,R]),vt([U-.4,F+ot,R],[U-.4,W-.2,R]),vt([D+.4,F+ot,R],[D+.4,W-.2,R])}),v("Front porch steps",()=>{lt(ft,$,F+.05,-1,R,F-nt,L.steps_risers-1,u.pale,E);for(let x of[ft+.08,$-.08])vt([x,F,R],[x,nt+.4,E+.4])}),m({storey:0},"Front porch roof",()=>{let G=L.roof_top_z;T(D+.1,U-.1,F+.1,F+1,Y,q,u.cream);for(let at of[D+.1,U-1])T(at,at+.9,F+1,W,Y,q,u.cream);T(D,U,F,W,Y+.25,Y+.4,u.cream),T(D-.6,U+.6,F-.6,W,q-.05,G-.15,u.cream),T(D-.6-.15,U+.6+.15,F-.6-.15,W,G-.15,G,u.cream),T(D-.6,U+.6,F-.6,W,G,G+.04,u.rubber)})}{let[L,D,U,F]=i.recessSteps,W=-.7,R=i.recessRisers-1,ot=1,Y=b(U);v("Steps to the left door",()=>{T(L,D,F-ot,F-.01,K,W,u.concrete),lt(L,D,F-ot,-1,W,F-ot-U,R,u.concrete,Y),T(-P,I-P-.1,F-.1,F,K,j,u.brick);for(let q of[L-.15,D+.15-.25])vt([q,F-ot,W],[q,U,Y+.5])})}{let[L,D,U,F]=i.lawnSteps.rect,W=b(F),R=b(U);v("Steps up from the sidewalk",()=>{let ot=i.lawnSteps.risers-1;lt(L,D,F,-1,W+.08+(W-R)/ot,F-U,ot,u.concrete,R);let Y=L-.35;for(let[q,Q]of[[F+.4,W],[(U+F)/2,(W+R)/2],[U,R]])_([Y,q,Q-.3],[Y,q,Q+3],.14,u.pipe);_([Y,F+.4,W+3],[Y,U,R+3],.14,u.pipe)})}{let[L,D,U,F]=i.sidePorch.rect,W=-.35,R=i.sideStepsStreet,ot=i.sideStepsYard,Y=D-.09;v("Side porch",()=>{T(L,Y,U,F,V,W,u.concrete),lt(L,Y,U,-1,W,R[3]-R[2],3,u.concrete),lt(L,Y,F,1,W,ot[3]-ot[2],3,u.concrete),vt([L+.2,U+.2,W],[L+.2,F-.2,W]),vt([L+.2,U,W],[L+.2,R[2],V+.3]),vt([L+.2,F,W],[L+.2,ot[3],V+.3]),kt(L+.2,U+.2,W,i.sidePorch.roof_z,1,1),kt(L+.2,F-.2,W,i.sidePorch.roof_z,1,-1)}),m({storey:0},"Side porch awning",()=>{let q=i.sidePorch.roof_z;T(L-.3,Y,U-.4,F+.4,q,q+.4,u.awning),S(u.awning,[[L-.4,U-.5,q+.4],[L-.4,F+.5,q+.4],[D,F+.5,q+1.3],[D,U-.5,q+1.3]],[[L-.4,U-.5,q+.4],[D,U-.5,q+1.3],[D,U-.5,q+.4]],[[L-.4,F+.5,q+.4],[D,F+.5,q+1.3],[D,F+.5,q+.4]])})}{let L=i.backPorch,D=H+P+.1,U=D+L.depth,[F,W]=L.beam_z,R=-P,ot=M+P;v("Back porch",()=>{T(R,ot,D,U+.4,V,V+.2,u.concrete);for(let Y=0;Y<L.posts;Y++){let q=R+(ot-R-.4)*Y/(L.posts-1);T(q,q+.4,U-.45,U-.05,V,F,u.white)}}),m({storey:0},"Back porch roof",()=>{T(R,ot,U-.5,U,F,W,u.white);let Y=1.2,q=(L.roof_high_z-W-.5)/L.depth,Q=W+.5-q*Y;for(let ft=0;ft<=13;ft++){let $=R+.1+(ot-R-.2)*ft/13;_([$,D,L.roof_high_z-.4],[$,U+Y,Q-.4],.17,u.white)}k(R-.3,ot+.3,U+Y,D,Q,L.roof_high_z,0,u.shingle,.15)})}m({storey:0},"Kitchen roof",()=>{let L=i.kitchenRoof,D=C+P+.02,U=H+P+.6;k(-P,M+P,H+P,D,X,L.high_z-.1,0,u.brick),k(-P-.4,M+P+.4,U,D,L.low_z,L.high_z+.15,0,u.rubber,.2)});let tt=-P,gt=M+P,ht=I-P,xt=-P,Ft=z-P,Et=C+P,Pt=(L,D,U,F,W)=>{let R=q=>[[ht-q,xt-q],[gt+q,xt-q],[gt+q,Et+q],[tt-q,Et+q],[tt-q,Ft-q],[ht-q,Ft-q]].map(([Q,ft])=>new bt(Q,ft)),ot=new ks(R(D));L!==null&&ot.holes.push(new Yi(R(L)));let Y=new kr(ot,{depth:F-U,bevelEnabled:!1});Y.rotateX(-Math.PI/2),Y.translate(0,U,0),w(Y,W)};m({storey:1},"Main roof",()=>Pt(null,.1,O,O+.12,u.rubber)),m({storey:1},"Box gutters",()=>{let L=i.roof.gutter_out;Pt(0,.12,O-1.9,O-.75,u.cream),Pt(0,.4,O-.95,O-.75,u.cream),Pt(0,L-.15,O-.75,O-.55,u.cream),Pt(L-.2,L,O-.75,O+.06,u.cream),Pt(L-.1,L+.1,O-.06,O+.06,u.cream),Pt(0,L-.2,O-.55,O-.5,u.rubber)}),m({storey:1},"Front cornice",()=>{let{z0:L,out:D,brackets:U}=i.cornice,F=xt,W=O-.7;T(ht-.1,gt+.1,F-.2,F,L,W,u.cream),T(ht-.15,gt+.15,F-.35,F,L,L+.25,u.cream),T(ht-.35,gt+.35,F-D+.25,F,W,W+.3,u.cream),T(ht-.5,gt+.5,F-D,F,W+.3,O+.14,u.cream);let R=.5,ot=Y=>ht+.15+(gt-ht-.3-R)*Y/(U-1);for(let Y=0;Y<U;Y++)if(T(ot(Y),ot(Y)+R,F-1,F-.2,W-.5,W,u.cream),T(ot(Y)+.05,ot(Y)+R-.05,F-.6,F-.2,W-1.1,W-.5,u.cream),Y<U-1){let q=ot(Y)+R+.45,Q=ot(Y+1)-.45,ft=L+.5,$=W-.3,nt=F-.28;T(q,Q,nt,F,ft,ft+.1,u.cream),T(q,Q,nt,F,$-.1,$,u.cream),T(q,q+.1,nt,F,ft,$,u.cream),T(Q-.1,Q,nt,F,ft,$,u.cream)}});for(let L of i.chimneys)m({storey:1},L.name,()=>{let[D,U,F,W]=L.rect,R=L.top;T(D,U,F,W,O,R,u.brick),T(D-.15,U+.15,F-.15,W+.15,R-.8,R-.4,u.brick),T(D-.2,U+.2,F-.2,W+.2,R,R+.3,u.stone);let ot=new Ze(.38,.42,1,16);ot.translate((D+U)/2,R+.8,-(F+W)/2),w(ot,u.found)});let Lt=(L,D,U,F,W,R,ot)=>{let Y=new Hs("#fff",0,R,Pe.degToRad(W),.7,1);Y.position.set(D[0],D[2],-D[1]),Y.target.position.set(U[0],U[2],-U[1]),Y.castShadow=ot,ot&&(Y.shadow.mapSize.set(512,512),Y.shadow.camera.near=.3,Y.shadow.bias=-.002,Y.shadow.normalBias=.05),g.group.add(Y,Y.target),L.lights.push({light:Y,power:F})},st=(L,[D,U,F],W)=>{let R=new Ke(W,10,8);R.translate(D,F,-U),w(R,L.glass)},_t={downspout:{needs:["width","top"],spots:1,draw:([[L,D]],U)=>{let F=U.width/2,W=b(D);T(L-F,L+F,D-F,D+F,W-.4,U.top,u.white);for(let R of[U.top-.8,(U.top+W)/2,W+1])T(L-F-.03,L+F+.05,D-F-.03,D+F+.03,R,R+.12,u.white)}},overhead_line:{needs:["width","house_z","street_z","down_to"],spots:2,draw:([[L,D],[U,F]],W)=>{let ot=L-.15,Y=q=>[ot+(U-ot)*q,D+(F-D)*q,W.house_z+(W.street_z-W.house_z)*q-3.2*q*(1-q)];for(let q=0;q<16;q++)_(Y(q/16),Y((q+1)/16),W.width,u.black);T(L-.2,L,D-.08,D+.08,W.house_z-.15,W.house_z+.15,u.stone),T(L-.06-W.width,L,D-W.width,D+W.width,W.down_to,W.house_z,u.stone)}},utility_box:{needs:["width","depth","bottom","top"],spots:1,draw:([[L,D]],U)=>{let F=U.width/2,W=L-U.depth;T(W,L,D-F,D+F,U.bottom,U.top,u.stone),T(W-.04,W,D-F+.08,D+F-.08,U.bottom+.08,U.top-.08,u.pale),T(W-.1,W,D-.06,D+.06,U.bottom+.15,U.bottom+.4,u.iron)}},faucet:{needs:["bottom"],spots:1,draw:([[L,D]],U,{style:F})=>{let W=F==="faces_back",R=(G,at,et)=>W?[L+at,D+G,et]:[L-G,D+at,et],ot=U.bottom,[Y,q]=R(0,-.16,0),[Q,ft]=R(.05,.16,0);T(Math.min(Y,Q),Math.max(Y,Q),Math.min(q,ft),Math.max(q,ft),ot-.02,ot+.3,u.stone),_(R(0,0,ot+.15),R(.4,0,ot+.15),.1,u.pipe),_(R(.38,0,ot+.18),R(.46,0,ot-.1),.1,u.pipe),_(R(.25,0,ot+.15),R(.25,0,ot+.38),.05,u.pipe);let $=new ai(.12,.03,6,14),[nt,E,x]=R(.25,0,ot+.38);$.rotateX(Math.PI/2),$.translate(nt,x,-E),w($,u.tap)}},spotlight:{needs:[],spots:1,draw:(L,D,{aim:U},F)=>{let W=Pe.degToRad(U?.turn??0),R=Pe.degToRad(U?.up??50),ot=[Math.sin(W)*Math.cos(R),Math.cos(W)*Math.cos(R),Math.sin(R)],Y=F();for(let[q,Q]of L){let ft=b(Q)+.55,$=nt=>[q+ot[0]*nt,Q+ot[1]*nt,ft+ot[2]*nt];_([q,Q,ft-.8],[q,Q,ft],.07,u.iron),_($(-.22),$(.2),.34,u.iron),_($(.2),$(.24),.28,Y.glass),Lt(Y,$(.3),$(10),45,36,40,!0)}}},ceiling_light:{needs:["top"],spots:1,draw:(L,{top:D},{style:U,hang:F=.8},W)=>{let R=W();for(let[ot,Y]of L){let q=D-.3;if(U==="schoolhouse"){let ft=D-F;q=ft-.48;let $=(nt,E,x)=>{let G=new qi(nt.map(([et,St])=>new bt(et,St))),at=new Gr(G.getPoints(20),32);at.translate(ot,E,-Y),w(at,x)};$([[.02,0],[.24,-.02],[.18,-.1],[0,-.13]],D,u.iron),_([ot,Y,ft],[ot,Y,D],.05,u.iron),$([[.02,.18],[.14,.13],[.2,.02],[.2,-.07]],ft,u.iron),$([[.18,-.02],[.19,-.1],[.37,-.24],[.47,-.46],[.38,-.7],[.18,-.83],[0,-.86]],ft,R.glass)}else T(ot-.3,ot+.3,Y-.3,Y+.3,D-.1,D,u.iron),st(R,[ot,Y,q],.28);let Q=new Ws("#fff",0,26,1);Q.position.set(ot,q,-Y),Q.castShadow=!0,Q.shadow.mapSize.set(512,512),Q.shadow.camera.near=.62,Q.shadow.bias=-.002,Q.shadow.normalBias=.05,g.group.add(Q),R.lights.push({light:Q,power:9})}}},string_lights:{needs:["top","bottom"],spots:2,draw:(L,{top:D,bottom:U},F,W)=>{let R=W(),[ot,Y]=[L[0][1],L[L.length-1][1]],q=([E,x])=>[E,x,Y===ot?D:D+(U-D)*(x-ot)/(Y-ot)];for(let E=1;E<L.length;E++){let[x,G]=[L[E-1],L[E]],at=Math.max(1,Math.round(Math.hypot(G[0]-x[0],G[1]-x[1])/2));_(q(x),q(G),.04,u.black);for(let et=0;et<at;et++){let[St,At,dt]=q([x[0]+(G[0]-x[0])*(et+.5)/at,x[1]+(G[1]-x[1])*(et+.5)/at]);st(R,[St,At,dt-.16],.12)}}let Q=E=>(Math.min(...L.map(x=>x[E]))+Math.max(...L.map(x=>x[E])))/2,[ft,$,nt]=q([Q(0),Q(1)]);Lt(R,[ft,$,nt-.3],[ft,$,nt-5],14,82,26,!1)}}},wt=L=>{let D=_t[L.type];return!!D&&L.spots.length>=D.spots&&D.needs.every(U=>Number.isFinite(L.size?.[U]))};for(let L of t.filter(wt))m({item:L.id,...Mb.has(L.type)&&{storey:0}},L.name,()=>{let D=()=>{let U={glass:p("#e9e4d6",{roughness:.4}),lights:[]};return n.set(L.id,U),U};_t[L.type].draw(L.spots,L.size??{},L,D)});let Nt=r("overhead_line").find(wt);Nt&&m({storey:0},"Cable along the street",()=>{let L=Nt.spots[1][1],D=Nt.size.street_z;_([-70,L,D],[85,L,D],.06,u.black)}),v(iu,()=>{let L=i.ground.map(ft=>ft[0]),D=(ft,$,nt,E,x,G)=>{let at=[nt,...L.filter(et=>et>nt&&et<E),E];for(let et=1;et<at.length;et++){let St=at[et-1],At=at[et],dt=b(St)+x,pt=b(At)+x;S(G,[[ft,St,dt],[$,St,dt],[$,At,pt],[ft,At,pt]])}},{street:U,curb:F,walkX:W,walkY:R}=i.site,[ot,Y,q,Q]=i.lawnSteps.rect;D(-600,600,-900,U[0],0,u.grass),D(-600,600,U[0],U[1],0,u.street),D(-600,600,U[1],900,-.02,u.grass),D(-600,600,F,q,.03,u.concrete);for(let{spots:ft,size:$}of r("bed"))for(let[nt,E]of ft)D(nt,nt+($?.width??0),E,E+($?.depth??0),.05,u.mulch);D(ot,Y,Q,R,.04,u.concrete),D(W,i.porchSteps[1]+.3,R,i.frontPorch.rect[2],.04,u.concrete),D(W,I-P,i.frontPorch.rect[2],z,.04,u.concrete),D(W,tt,z,H+10,.04,u.concrete)});let Rt=[[0,0],[.16,.1],[.34,.16],[.26,.34],[.46,.5],[.3,.6],[.34,.84],[.14,.82],[0,1.08],[-.14,.82],[-.34,.84],[-.3,.6],[-.46,.5],[-.26,.34],[-.34,.16],[-.16,.1]];for(let{px:L,py:D,dims:U}of r("hydrangea").flatMap(F=>F.spots.map(([W,R])=>({px:W,py:R,dims:F.size}))))v("Hydrangea",()=>{let F=b(D),W=.92+l()*.16,R=(U?.radius??1.5)*W,ot=(U?.height??3)*W,Y=[[],[],[]],q=new N(0,1,0);if(e.shrubs.amount>.7){let ft=new Ke(1,12,8);ft.scale(R*.74,ot*.4,R*.74),ft.translate(L,F+ot*.47,-D),w(ft,u.shrub[1])}let Q=(ft,$,nt)=>{let E=Math.sqrt(1-ft*ft);return new N(Math.cos($)*E*R*nt,ot*.5+ft*ot*.46*nt,Math.sin($)*E*R*nt)};for(let ft=0;ft<22;ft++){let $=Q(.1+.85*(ft+.5)/22,ft*2.39996,.92);_([L+$.x*.12,D-$.z*.12,F],[L+$.x,D-$.z,F+$.y],.05,u.bark)}for(let ft=0;ft<150;ft++){let $=l()<e.shrubs.amount,nt=Q(-.85+1.8*(ft+.5)/150,ft*2.39996+l()*.5,.8+l()*.2),E=nt.clone().setY((nt.y-ot*.5)*.7).normalize(),x=E.clone().addScaledVector(q,-.35-l()*.4).normalize(),G=new N().crossVectors(x,E).normalize(),at=.62+l()*.22;G.lengthSq()<.5&&G.set(1,0,0),$&&Y[ft%3].push(Rt.map(([et,St])=>{let At=nt.clone().addScaledVector(G,et*at).addScaledVector(x,(St-.4)*at);return[L+At.x,D-At.z,F+At.y]}))}u.shrub.forEach((ft,$)=>{if(!Y[$].length)return;let nt=E=>E.reduce((x,G)=>x.map((at,et)=>at+G[et]/E.length),[0,0,0]);S(ft,...Y[$].flatMap(E=>{let x=nt(E);return E.map((G,at)=>[x,G,E[(at+1)%E.length]])}))});for(let ft=0;u.blooms&&ft<14;ft++){let $=Q(.12+.86*(ft+.5)/14,ft*2.39996+l()*.4,1),nt=$.clone().setY(0).multiplyScalar(.28).add(q).normalize(),[E,x]=[[u.blooms[1],u.blooms[0]],[u.blooms[2],u.blooms[1]],[u.blooms[1],u.blooms[1]]][ft%3],G=new fe().compose(new N(L+$.x,F+$.y-.1,-D+$.z),new Ue().setFromUnitVectors(q,nt),new N(1,1,1)),at=new Ze(.12,.2,.42,8);at.translate(0,.33,0),w(at,E,G);let et=new Dr(.12,.36,8);et.translate(0,.72,0),w(et,x,G)}});for(let{spots:L,size:D}of r("tree"))for(let[U,F]of L)v("Tree",()=>{let W=new N(U,b(F)-.3,-F),R=new N(0,1,0),ot=[[],[],[]],{limbs:Y,twigs:q,rnd:Q}=Np(U*131+F*977,D?.height??40,D?.radius??14);for(let{from:$,to:nt,thick:E}of Y){let x=nt.clone().sub($),G=new Ze(E[1],E[0],x.length()*1.02,E[0]>.3?9:4,1,!0),at=new Ue().setFromUnitVectors(R,x.normalize());w(G,u.bark,new fe().compose($.clone().lerp(nt,.5).add(W),at,new N(1,1,1)))}let ft=()=>Q()*2-1;for(let $ of q)for(let nt=0;nt<30;nt++){let E=new N(ft(),ft()*.7,ft()).multiplyScalar(2.6).add($).add(W),x=new N(ft(),ft()*.5,ft()).setLength(.55+Q()*.35),G=new N(ft(),ft()*.5,ft()).cross(x).setLength(.4+Q()*.2),at=Math.floor(Q()*3);Q()>=e.trees.amount||ot[at].push([x,G,x.clone().negate(),G.clone().negate()].map(et=>[E.x+et.x,-(E.z+et.z),E.y+et.y]))}ot.forEach(($,nt)=>$.length&&S(u.tree[nt],...$))});for(let{fx:L,fy:D,hang:U,dims:F}of r("hanging_fern").flatMap(W=>W.spots.map(([R,ot])=>({fx:R,fy:ot,hang:W.hang??2,dims:W.size}))))m({storey:0},"Hanging fern",()=>{let W=i.frontPorch.beam_z[0],R=W-U,ot=F?.radius??1.2,Y=[[],[]],q=R+1.2,Q=Math.round((W-q)/.13);for(let $=0;$<Q;$++){let nt=new ai(.055,.017,4,8);nt.scale(.75,1.5,1),$%2&&nt.rotateY(Math.PI/2),nt.translate(L,W-($+.5)*(W-q)/Q,-D),w(nt,u.iron)}for(let $=0;$<3;$++){let nt=$*2.094;_([L,D,q],[L+Math.cos(nt)*.42,D+Math.sin(nt)*.42,R],.025,u.iron)}let ft=new Ze(.46,.3,.5,14);ft.translate(L,R-.25,-D),w(ft,u.mulch);for(let $=0;$<140;$++){let nt=($+.5)/140,E=$*2.39996+l()*.3,x=ot*(.45+.6*Math.sqrt(nt))*(.9+l()*.2),G=.75-.5*nt+l()*.15,at=.35+1.15*nt+l()*.3,et=Math.cos(E),St=Math.sin(E),At=18,dt=.15+l()*.03,pt=It=>[L+et*(.1+x*Math.sin(It*1.45)),D+St*(.1+x*Math.sin(It*1.45)),R+G*Math.sin(Math.min(1,It*2)*Math.PI/2)-at*It**2.2];for(let It=1;It<At;It++){let Ht=It/At,B=pt(Ht),mt=pt(Ht+.8/At),Mt=dt*Math.min(1,Ht*5)*Math.sqrt(1.03-Ht),Ct=pt(Ht+.55/At);for(let Dt of[1,-1])Y[$%2].push([B,mt,[Ct[0]-St*Mt*Dt,Ct[1]+et*Mt*Dt,Ct[2]-.03]])}}S(u.fern,...Y[0]),S(u.fernLight,...Y[1])});return{root:y,brick:u.brick,panes:s,lamps:n}}function fo(i){i.traverse(t=>{if((t instanceof Hs||t instanceof Ws)&&t.dispose(),!(t instanceof ge||t instanceof Hn))return;t instanceof ge&&t.geometry.dispose();let e=t.material;e.map?.dispose(),e.dispose()})}var su={columns:({half:i,box:t,high:e,slab:n})=>{let s=(r,[o,a],l,c)=>{n(r,[o,a],l,c),n(r,[-a,-o],l,c)};s("wood",[t,i],[0,.12],[0,4.1]),n("wood",[-t,t],[0,.12],[e,4.1]),n("wood",[-t-.5,t+.5],[.12,.2],[e+.02,e+.2]),s("wood",[t,t+.1],[.12,.17],[0,e]),s("wood",[i-.38,i],[.12,.4],[0,.42]),s("wood",[i-.34,i-.04],[.12,.27],[.42,2.6]),s("wood",[i-.34,i-.04],[.12,.36],[2.6,3.4]),s("wood",[i-.34,i-.04],[.12,.48],[3.4,4.1]),n("wood",[-t-.1,t+.1],[.12,.17],[3.1,3.8]),n("wood",[-t,t],[.17,.2],[3.18,3.72]),n("wood",[-i-.08,i+.08],[0,.72],[4.1,4.38]),n("iron",[-i,i],[0,1.4],[0,.03])},tile:({half:i,box:t,high:e,slab:n})=>{let s=i-.5;for(let[r,o]of[[t,s],[-s,-t]])n("tile",[r,o],[0,.06],[0,3.4]);n("tile",[-t,t],[0,.06],[e,3.4]);for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n("wood",o(s,i),[0,.28],[0,3.4]),n("wood",o(s-.03,i),[.28,.34],[0,.5]),n("iron",o(t-.16,t),[0,.1],[0,e])}n("iron",[-t,t],[0,.1],[e-.22,e]),n("wood",[-i,i],[0,.28],[3.4,3.9]),n("wood",[-i,i],[0,.4],[3.9,4.05]),n("wood",[-i,i],[0,.6],[4.05,4.2]),n("iron",[-i,i],[0,1.4],[0,.03])}};function kp(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#cfccc4",t.fillRect(0,0,128,128),t.fillStyle="#f7f6f2",t.fillRect(2,2,124,60),t.fillRect(-62,66,124,60),t.fillRect(66,66,124,60);let e=new ri(i);return e.wrapS=e.wrapT=yi,e.repeat.set(2,2),e.colorSpace=Ne,e.anisotropy=8,e}var Wt=(i,t,e)=>new gn(i,t,e),ui=(i,t)=>new Ze(i,i,t,28).rotateX(Math.PI/2),$e=(i,t,e,n=16)=>new Ze(i,t,e,n);function Sb(i,t,e){let[n,s]=[new N(...i),new N(...t)],r=s.clone().sub(n),o=new Ue().setFromUnitVectors(new N(0,1,0),r.clone().normalize()),a=n.add(s).multiplyScalar(.5);return $e(e,e,r.length(),6).applyQuaternion(o).translate(a.x,a.y,a.z)}var ru="#8a5530",Gp={beam:({w:i,d:t,h:e,color:n="#f6f3ec",add:s,paint:r})=>s(Wt(i,e,t),r(n),0,e/2,0),rug:({w:i,d:t,h:e,color:n="#8e3a30",add:s,paint:r})=>{let o=(a,l,c)=>s(Wt(i-2*a,e,t-2*a),r(c,{roughness:1}),0,e/2+l,0);o(0,0,n),o(.35,.006,"#d9cba9"),o(.5,.012,"#2b2d3a"),o(1.05,.018,"#d9cba9"),o(1.15,.024,n)},table:({w:i,d:t,h:e,color:n=ru,add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=Math.min(.24,i*.12);s(Wt(i,.12,t),o,0,e-.06,0),s(Wt(i-a*1.5,.3,t-a*1.5),o,0,e-.27,0);for(let l of[-1,1])for(let c of[-1,1])s(Wt(a,e-.12,a),o,l*(i/2-a),(e-.12)/2,c*(t/2-a))},chair:({w:i,d:t,h:e,color:n="#6b3d24",add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=e*.48;s(Wt(i,.12,t),o,0,a,0);for(let l of[-1,1])s(Wt(.12,a,.12),o,l*(i/2-.1),a/2,t/2-.1),s(Wt(.12,e,.12),o,l*(i/2-.1),e/2,-t/2+.08);s(Wt(i,.32,.1),o,0,e-.16,-t/2+.08);for(let l=-2;l<=2;l++)s(Wt(.08,e-a-.3,.05),o,l*i/6.5,(e+a)/2-.12,-t/2+.08)},hutch:({w:i,d:t,h:e,color:n=ru,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.25}),l=e*.4,c=-t*.12;s(Wt(i,l,t),o,0,l/2,0),s(Wt(i*1.04,.1,t*1.05),o,0,l,0),s(Wt(i*.94,e*.5,t*.72),o,0,l+e*.25,c),s(Wt(i*1.04,.16,t*.85),o,0,e*.91,c),s(Wt(i*.92,e*.05,.1),o,0,e*.94,c),s(ui(e*.05,.1).scale(3,1,1),o,0,e*.95,c);for(let h of[-1,1])s(Wt(i*.34,e*.4,.03),a,h*i*.225,l+e*.25,c+t*.36),s(Wt(i*.36,l*.55,.05),o,h*i*.24,l*.38,t/2),s(Wt(i*.4,l*.18,.05),o,h*i*.24,l*.84,t/2),s(Wt(.12,.06,.06),a,h*i*.24,l*.84,t/2+.04)},sideboard:({w:i,d:t,h:e,color:n=ru,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.3}),l=e*.17;s(Wt(i*.96,e-l-.1,t*.94),o,0,(e+l)/2-.05,0),s(Wt(i,.1,t),o,0,e-.05,0);for(let c of[-1,1]){for(let h of[-1,1])s($e(.13,.08,l),o,c*(i/2-.2),l/2,h*(t/2-.2));s(Wt(i*.34,e*.42,.04),a,c*i*.23,e*.44,t*.47);for(let h of[-1,0,1])for(let d of[-1,1])s(Wt(.05,e*.44,.05).rotateZ(d*.5),o,c*i*.23+h*i*.1,e*.44,t*.48);s(Wt(i*.42,e*.13,.04),o,c*i*.23,e*.8,t*.48),s(ui(.05,.08),a,c*i*.23,e*.8,t*.5)}},tv:({w:i,d:t,h:e,add:n,paint:s})=>{n(Wt(i,e,t),s("#1b1c1f",{roughness:.5}),0,e/2,0),n(Wt(i-.08,e-.08,.02),s("#0b0d12",{roughness:.15}),0,e/2,t/2)},console:({w:i,d:t,h:e,color:n="#5c3420",add:s,paint:r})=>{let o=r(n,{roughness:.5}),a=e*.3,l=(e+a)/2;s(Wt(i,e-a,t),o,0,l,0);for(let c of[-1,1])for(let h of[-1,1])s($e(.09,.05,a),o,c*(i/2-.2),a/2,h*(t/2-.2));s(Wt(i*.32,(e-a)*.84,.03),r("#b39a6c"),-i*.31,l,t/2);for(let c of[-.4,-.31,-.22])s(Wt(.06,(e-a)*.84,.06),o,c*i,l,t/2);s(Wt(i*.54,(e-a)*.84,.03),r("#c9bda2"),i*.17,l,t/2),s(Wt(i*.48,(e-a)*.7,.04),r("#6d6a1e"),i*.17,l,t/2+.01)},plant:({w:i,d:t,h:e,color:n="#b07a5c",style:s,add:r,paint:o})=>{let a=Math.min(e*.38,i*.6),l=Math.min(i,t)*.28;r($e(l,l*.72,a),o(n),0,a/2,0),r($e(l*.9,l*.9,.02),o("#3a2c22"),0,a,0);let[c,h]=[o("#3f6b34",{side:Ce}),o("#5b8a45",{side:Ce})],d=s==="tall"?9:22;for(let f=0;f<d;f++){let p=f*2.4,u=s==="tall"?.18:.35+.65*(f*7%d)/d,y=(e-a)*(s==="tall"?.7+.3*(f*5%d)/d:.55),g=s==="tall"?.12:.24*Math.min(1,i),m=new Ke(.5,6,5).scale(g,y,.04).translate(0,y/2,0);m.rotateX(u*1.1).translate(0,(e-a)*.45*(s==="tall"?0:1-u),u*i*.12).rotateY(p),r(m,f%3?c:h,0,a,0)}s!=="tall"&&r($e(.03,.05,(e-a)*.5,6),c,0,a+(e-a)*.25,0)},picture:({w:i,d:t,h:e,color:n="#3d2a1e",style:s,add:r,paint:o})=>{if(s==="sign"){r(Wt(i,e,t),o("#e8e2d6"),0,e/2,0),r(Wt(i*.86,e*.34,.01),o(n),0,e*.5,t/2);return}let a=Math.min(i,e)*.08;r(Wt(i,e,t),o(n,{roughness:.5}),0,e/2,0),r(Wt(i-2*a,e-2*a,.01),o("#efeade"),0,e/2,t/2),r(Wt(i*.55,e*.55,.01),o("#a79a80"),0,e/2,t/2+.005)},mirror:({w:i,d:t,h:e,color:n="#4a2a1c",style:s,add:r,paint:o})=>{let a=o(n,{roughness:.4}),l=o("#c3ced3",{roughness:.12,metalness:.35});s==="round"?(r(ui(i/2,t),a,0,e/2,0),r(ui(i/2-.16,.01),l,0,e/2,t/2+.005)):(r(Wt(i,e,t),a,0,e/2,0),r(Wt(i-.32,e-.32,.01),l,0,e/2,t/2+.005))},clock:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#2b2b2d");n(ui(i/2,t),s("#8b8f92",{metalness:.4}),0,e/2,0),n(ui(i/2-.06,.02),s("#f1efe8"),0,e/2,t/2),n(Wt(.04,e*.3,.02),r,0,e*.63,t/2+.02),n(Wt(i*.22,.05,.02),r,i*.1,e/2,t/2+.02)},table_radio:({w:i,d:t,h:e,color:n="#4a2c1c",add:s,paint:r})=>{s(Wt(i,e,t),r(n,{roughness:.4}),0,e/2,0),s(Wt(i*.9,e*.5,.02),r("#b49f77"),0,e*.64,t/2),s(Wt(i*.6,e*.18,.02),r("#e3cf9a"),0,e*.22,t/2);for(let o of[-.4,.4])s(ui(e*.08,.06),r("#251a14"),o*i,e*.22,t/2)},table_lamp:({w:i,h:t,color:e="#8d8474",style:n,add:s,paint:r,glass:o})=>{let a=r(e,{roughness:.4});if(n==="dome"){s($e(i*.2,i*.26,t*.06),a,0,t*.03,0),s($e(.03,.03,t*.75),r("#a58a4a",{metalness:.5}),0,t*.4,0),s($e(i*.09,i*.06,t*.3),a,0,t*.66,0),s(new Ke(i/2,24,8,0,Math.PI*2,0,Math.PI/2).scale(1,t*.2/(i/2),1),a,0,t*.8,0),s($e(i*.44,i*.44,.02),o(0,t*.72,0,i*2.2),0,t*.79,0);return}s(new Ke(i*.26,16,12).scale(1,t*.24/(i*.26),1),a,0,t*.24,0),s($e(.03,.03,t*.2),a,0,t*.5,0),s($e(i*.4,i/2,t*.46,24),o(0,t*.75,0,i*2.6),0,t*.77,0)},floor_lamp:({w:i,h:t,color:e="#3f2a1f",add:n,paint:s,glass:r})=>{let o=s(e);for(let a of[.3,2.4,4.5])n(Sb([0,t*.74,0],[Math.cos(a)*i*.48,0,Math.sin(a)*i*.48],.045),o,0,0,0);n($e(i*.38,i*.4,t*.2,28),r(0,t*.88,0,i*2.4),0,t*.88,0)},ceiling_fan:({w:i,h:t,color:e="#5a3a2a",add:n,paint:s,glass:r})=>{let o=s("#a9a7a3",{roughness:.35,metalness:.5}),a=s(e);n($e(.2,.26,t*.2),o,0,t*.9,0),n($e(.06,.06,t*.3),o,0,t*.7,0),n($e(.4,.36,t*.24,24),o,0,t*.52,0);for(let l=0;l<5;l++){let c=i/2-.45;n(Wt(c,.03,.42).rotateX(.18).translate(.45+c/2,0,0).rotateY(l*Math.PI*2/5),a,0,t*.44,0)}n(new Ke(.42,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.75,1),r(0,t*.15,0,1.9),0,t*.36,0)}};var Vp={...Gp,radio:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#8a4f2c",{roughness:.45}),a=s("#96592f",{roughness:.4}),l=t/2;n(Wt(i,e*.07,t),o,0,e*.035,0);let c=i*.14;n(Wt(i*.94,e*.93,t-c-.04),o,0,e*.535,-(c+.04)/2),n(Wt(i*.94-2*c,e*.93,c),o,0,e*.535,l-c/2-.04);for(let f of[-1,1])n(new Ze(c,c,e*.93,20),o,f*(i*.47-c),e*.535,l-c-.04);n(Wt(i*.6,e*.32,.04),a,0,e*.8,l-.03);let h=e*.82,d=i*.36;n(Wt(d,d,.03),r(0,h,l+.12,i*1.1),0,h,l),n(Wt(d*.86,d*.74,.03),s("#15161a",{roughness:.3}),0,h-d*.06,l+.015),n(new ai(d*.3,d*.015,6,28),s("#d8c9a0"),0,h-d*.06,l+.032);for(let f of[-.12,-.04,.04,.12])n(ui(i*.025,.08),s("#2c1a10"),f*i,e*.67,l);for(let f of[-1,1])n(Wt(i*.22,e*.46,.03),s("#8a7440"),f*i*.17,e*.36,l-.03);for(let f of[-.04,.04])n(Wt(i*.05,e*.5,.06),o,f*i,e*.36,l-.02)},scale:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#eeece6",{roughness:.3}),a=new Ze(i*.6,i*.68,e*.26,4).rotateY(Math.PI/4).scale(1,1,t/i);n(a,o,0,e*.13,0),n(Wt(i*.2,e*.07,.03),s("#8f9192",{metalness:.5}),0,e*.15,t*.46),n(Wt(i*.3,e*.1,t*.5),s("#3a3a3c"),0,e*.3,0),n(Wt(i*.92,e*.04,t),o,0,e*.35,0),n(Wt(i*.92,e*.28,t*.2),o,0,e*.5,-t*.32);let l=e*.2;n(new Ze(l,l,i,28).rotateZ(Math.PI/2),o,0,e-l,-t/2+l);let c=-t/2+2*l;n(Wt(i*.88,l*.62,.06),s("#a9a59b",{metalness:.4}),0,e-l*.85,c-.05),n(Wt(i*.82,l*.46,.06),r(0,e-l,c+.12,i*1.25),0,e-l*.85,c-.03),n(Wt(i*.13,l*.5,.05),s("#17171a"),0,e-l*.85,c-.01)},bookcase:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f4f2ee"),o=.08,a=Math.max(1,Math.round(i/1.9)),l=3;n(Wt(i,e,.04),r,0,e/2,-t/2+.16);for(let c=0;c<=a;c++)n(Wt(o,e,t-.1),r,(i-o)*(c/a-.5),e/2,-.05);for(let c=0;c<l;c++)n(Wt(i,c?o:.3,t-.12),r,0,c?.3+(e-.45)*c/l:.15,-.06);n(Wt(i,.15,t),r,0,e-.075,0)}};function wb(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new ri(i)}function Hp(i){let{type:t,name:e,spots:n,size:s,aim:r}=i,{width:o,depth:a,height:l,bottom:c=0}=s??{},h=Object.hasOwn(Vp,t)?Vp[t]:void 0;if(!h||!o||!a||!l)return;let d=new Re;d.name=e;let f=[],p=(w,b)=>{let T=new an({color:w,roughness:.85,...b});return f.push(T),T},u,y=r?.turn??180,g=Math.abs(Math.sin(Pe.degToRad(y)))>.7,[m,v]=g?[a,o]:[o,a];for(let[w,b]of n){let T=new Re;T.position.set(w+o/2,c,-(b+a/2)),T.rotation.y=Pe.degToRad(180-y),h({w:m,d:v,h:l,color:i.color,style:i.style,paint:p,add:(S,_,M,P,I)=>{let z=new ge(S,_);z.position.set(M,P,I),z.castShadow=z.receiveShadow=!0,T.add(z)},glass:(S,_,M,P)=>{u??={glass:p("#e9dcc0",{roughness:.4}),lights:[],halo:new Bs({map:wb(),transparent:!0,opacity:0,depthWrite:!1,blending:ji})};let I=new Hn(u.halo);return I.position.set(S,_,M),I.scale.setScalar(P),T.add(I),u.glass}}),d.add(T)}return{root:d,materials:f,lamp:u}}function Wp(i,t){let e=new Re;e.name=t;let n=new Map;for(let s of i)s.updateMatrixWorld(!0),s.traverse(r=>{if(!(r instanceof ge))return;let o=r.material,a=[o.color.getHexString(),o.roughness,o.metalness,o.side].join(),l=n.get(a)??{material:o,shapes:[]};n.set(a,l);let c=r.geometry.index?r.geometry.toNonIndexed():r.geometry;l.shapes.push(c.applyMatrix4(r.matrixWorld))});for(let{material:s,shapes:r}of n.values()){let o=new ge(Xl(r),s);o.castShadow=o.receiveShadow=!0,e.add(o)}return e}var Tb=[[.27,0,.55],[.22,.55,2.55],[.27,2.55,2.64],[.23,2.64,3.3],[.29,3.3,3.38],[.33,3.38,3.48],[.25,3.48,3.55]],Xp=[[.065,0],[.045,.24],[.06,.3],[.04,.36],[.055,.72],[.035,.76]],Eb=[.3,.07],qp=6;function Yp({rect:i,toward:t,open:e},n,s,r,o=[]){let a=t[1]==="x"?0:1,l=1-a,c=t[0]==="+"?1:-1,h=e[0]==="+"?1:-1,d=n[0].rect[a+2],f=n[0].top,p=c>0?i[a]:i[a]+i[a+2],u=h>0?i[l]+i[l+2]:i[l],y=h>0?i[l]:i[l]+i[l+2],g=(M,P)=>a?[P,M]:[M,P],m=(M,P,I)=>{let[z,H]=g(M,P);return[z-I,H-I,2*I,2*I]},v=M=>f+M*f/d,w=M=>Math.min(n.length*d,(r-M-f)*d/f),b={slopes:[],boxes:[],panels:[],normal:a?[h,0]:[0,h]},T=u-h*.12,S=(M,P,I,z)=>{let H=w(P+z);b.slopes.push({a:[...g(p,M),v(0)+P],b:[...g(p+c*H,M),v(H)+P],wide:I,high:z})};S(T,2.35,.2,.22),S(T,2.35+.22,.27,.06),S(y+h*.04,-.45,.08,1.05);for(let[M,P,I]of Tb)b.boxes.push({rect:m(p-c*.2,T,M),z0:P,z1:I});let _=w(2.35+.28);n.forEach(({rect:M,top:P},I)=>{let[z,H]=[M[a],M[a]+M[a+2]],C=[z,H,...o.flatMap(({rect:O})=>[O[a],O[a]+O[a+2]])].filter(O=>O>=z&&O<=H).sort((O,V)=>O-V);for(let O=1;O<C.length;O++){let[V,K]=[C[O-1],C[O]],X=o.find(({rect:J})=>(V+K)/2>J[a]&&(V+K)/2<J[a]+J[a+2]),j=X?X.top??qp:0;K>V&&P-s>j&&b.panels.push({a:g(V-.005,u+h*.01),b:g(K+.005,u+h*.01),z0:j,z1:P-s})}for(let O of[.22,.72]){let V=(I+O)*d;if(V>_)continue;let K=v(V)+2.35-P;Xp.forEach(([X,j],J)=>b.boxes.push({rect:m(p+c*V,T,X),z0:P+j*K,z1:P+(Xp[J+1]?.[1]??1)*K}))}});for(let{rect:M,top:P=qp}of o){let[I,z]=Eb,[H,C]=[M[a],M[a]+M[a+2]],O=Math.min(u,u+h*z),V=(K,X,j,J)=>b.boxes.push({rect:a?[O,K,z,X-K]:[K,O,X-K,z],z0:j,z1:J});V(H-I,H,0,P),V(C,C+I,0,P),V(H-I,C+I,P,P+I)}return b}var Ab=.5,Zp=.12,un={floor:"#c8ad86",walls:"#ece7dc",trim:"#f6f3ec",cut:"#4b4a4c",steps:"#b08d62",unknown:"#8d8578",hearth:"#2a2524"},ou=class{at=[];normal=[];uv=[];quad(t,e){for(let n of[0,1,2,0,2,3]){let[s,r,o]=t[n];this.at.push(s,o,-r),this.normal.push(e[0],e[2],-e[1]),this.uv.push(...e[2]?[s,r]:[s*e[1]-r*e[0],o])}}flat({rect:[t,e,n,s],z:r}){let o=(a,l)=>[a,l,r];this.quad([o(t,e),o(t+n,e),o(t+n,e+s),o(t,e+s)],[0,0,1])}side({a:t,b:e,nx:n,ny:s,z0:r,z1:o}){this.quad([[...t,r],[...e,r],[...e,o],[...t,o]],[n,s,0])}box([t,e,n,s],r,o){this.flat({rect:[t,e,n,s],z:o}),this.side({a:[t,e],b:[t+n,e],nx:0,ny:-1,z0:r,z1:o}),this.side({a:[t+n,e],b:[t+n,e+s],nx:1,ny:0,z0:r,z1:o}),this.side({a:[t+n,e+s],b:[t,e+s],nx:0,ny:1,z0:r,z1:o}),this.side({a:[t,e+s],b:[t,e],nx:-1,ny:0,z0:r,z1:o})}slope(t,e,n,s){let[r,o]=t[0]===e[0]?[n/2,0]:[0,n/2],a=(h,d,f)=>[h[0]+d*r,h[1]+d*o,h[2]+f],[l,c]=[Math.sign(r),Math.sign(o)];this.quad([a(t,-1,s),a(t,1,s),a(e,1,s),a(e,-1,s)],[0,0,1]),this.quad([a(t,-1,0),a(t,1,0),a(e,1,0),a(e,-1,0)],[0,0,-1]);for(let h of[-1,1])this.quad([a(t,h,0),a(e,h,0),a(e,h,s),a(t,h,s)],[h*l,h*c,0])}mesh(t){if(!this.at.length)return;let e=new we;e.setAttribute("position",new le(this.at,3)),e.setAttribute("normal",new le(this.normal,3)),e.setAttribute("uv",new le(this.uv,2));let n=new ge(e,t);return n.castShadow=n.receiveShadow=!0,n}};function Rb({rect:[i,t,e,n],toward:s,steps:r},o){let a=r-1;return Array.from({length:a},(l,c)=>{let h=s[0]==="+"?c:a-1-c;return{rect:s[1]==="x"?[i+e*h/a,t,e/a,n]:[i,t+n*h/a,e,n/a],top:(c+1)*o/r}})}function Kp(i,{color:t,lamp:e}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{roomLight:t,roomLamp:e}),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 roomLight;
uniform vec3 roomLamp;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toLamp = (viewMatrix * vec4(roomLamp, 1.0)).xyz + vViewPosition;
        float near = 1.0 / (1.0 + dot(toLamp, toLamp) / 60.0);
        totalEmissiveRadiance += diffuseColor.rgb * roomLight * near * (0.4 + 0.6 * abs(dot(normal, normalize(toLamp))));`)},i.customProgramCacheKey=()=>"room",i}function Jp(i,t,e,n,s){let{structure:r}=i,{z:o,ceiling:a}=jn(t,r),l=new Re;l.name=t.name,l.position.y=o;let c=k=>new an({color:k,roughness:.92,side:Ce}),h=(k,tt,gt=l)=>{let ht=new ou;tt(ht);let xt=ht.mesh(k);xt&&gt.add(xt)},d=ud(t,r),f=cd(t,r),p=hd(t,f,a,o===0?Ab:0,d,s),u=new Map,y=new Map;for(let{id:k,rect:tt}of t.rooms){if(!p.rooms.has(k))continue;let[gt,ht,xt,Ft]=tt;u.set(k,{color:{value:new Qt(0)},lamp:{value:new N(gt+xt/2,o+a-1.5,-(ht+Ft/2))}});let Et=new Re;Et.name=k,y.set(k,Et),l.add(Et)}let g=(k,tt,gt)=>{let ht=k===void 0?void 0:u.get(k);h(ht?Kp(tt,ht):tt,gt,ht&&y.get(k))},m=(k,tt)=>Un(k,tt??"",i.items)?.color??un.trim,v=k=>Un("floor",k??"",i.items)?.color??un.floor,w=k=>Un("paint",k??"",i.items)?.color??un.walls,b=fd(t,p,f,d,i.items,a);for(let[k,{floor:tt,walls:gt}]of p.rooms){g(k,c(v(k)),ht=>tt.forEach(xt=>ht.flat(xt))),g(k,c(w(k)),ht=>gt.forEach(xt=>ht.side(xt)));for(let ht of["trim","crown"])g(k,c(m(ht,k)),xt=>b.filter(Ft=>Ft.room===k&&Ft.type===ht).forEach(Ft=>xt.box(Ft.rect,Ft.z0,Ft.z1)))}f.forEach((k,tt)=>{let gt=Mc(t,k);g(gt,c(k.cased?m("trim",gt):un.trim),ht=>{p.reveals[tt].sides.forEach(xt=>ht.side(xt)),p.reveals[tt].flats.forEach(xt=>ht.flat(xt))})});let T=new Map;for(let k of p.thresholds){let[tt,gt,ht,xt]=k.rect,Ft=f.find(({rect:[Pt,Lt,st,_t]})=>tt+ht/2>Pt&&tt+ht/2<Pt+st&&gt+xt/2>Lt&&gt+xt/2<Lt+_t),Et=v(Ft&&Mc(t,Ft));T.set(Et,[...T.get(Et)??[],k])}for(let[k,tt]of T)h(c(k),gt=>tt.forEach(ht=>gt.flat(ht)));h(e,k=>p.outer.forEach(tt=>k.side(tt))),h(c(un.walls),k=>p.joints.forEach(tt=>k.side(tt))),h(c(un.cut),k=>{p.cut.forEach(tt=>k.flat(tt)),p.ends.forEach(tt=>k.side(tt))});let{flights:S=[],floors:_}=r,M=k=>{let tt=_.find(gt=>gt.id===k);return tt&&jn(tt,r).z},P=[],I=(k,tt)=>k[0]<tt[0]+tt[2]&&tt[0]<k[0]+k[2]&&k[1]<tt[1]+tt[3]&&tt[1]<k[1]+k[3],z=t.rooms.filter(k=>k.kind==="under").map(k=>k.rect),H=.9,C=k=>t.rooms.find(tt=>tt.kind==="room"&&I(tt.rect,k))?.id;for(let k of S){let[tt,gt]=[M(k.from),M(k.to)];if(tt===void 0||gt===void 0||k.from!==t.id&&k.to!==t.id)continue;P.push(k.rect);let ht=Rb(k,gt-tt).filter(({top:Pt})=>tt-o+Pt<=a),xt=(Pt,Lt)=>z.some(st=>I(st,[Pt[0]+Pt[2]/2,Pt[1]+Pt[3]/2,.01,.01]))?Math.max(0,Lt-H):0,Ft=C(k.rect),Et=Un("trim",Ft??"",i.items)?.color??un.steps;if(g(Ft,c(Et),Pt=>{for(let{rect:Lt,top:st}of ht){let _t=xt(Lt,st);Pt.box(Lt,tt-o+_t,tt-o+st),_t&&Pt.flat({rect:Lt,z:tt-o+_t})}}),k.from===t.id&&k.open){let{slopes:Pt,boxes:Lt,panels:st,normal:_t}=Yp(k,ht,H,a,bc(t));g(Ft,c(Et),wt=>{Pt.forEach(({a:Nt,b:Rt,wide:L,high:D})=>wt.slope(Nt,Rt,L,D)),Lt.forEach(({rect:Nt,z0:Rt,z1:L})=>wt.box(Nt,Rt,L))}),g(Ft,c(w(Ft)),wt=>st.forEach(({a:Nt,b:Rt,z0:L,z1:D})=>wt.side({a:Nt,b:Rt,nx:_t[0],ny:_t[1],z0:L,z1:D})))}k.from===t.id&&h(c(un.walls),Pt=>{let Lt=k.toward[1]==="x"?0:1;for(let st of z.filter(_t=>I(_t,k.rect)))for(let _t of[st[Lt],st[Lt]+st[Lt+2]]){let wt=ht.find(({rect:D})=>D[Lt]<=_t&&_t<D[Lt]+D[Lt+2]),Nt=wt?Math.max(0,wt.top-H):a,[Rt,L]=[st[1-Lt],st[1-Lt]+st[3-Lt]];Pt.side(Lt?{a:[Rt,_t],b:[L,_t],nx:0,ny:1,z0:0,z1:Nt}:{a:[_t,Rt],b:[_t,L],nx:1,ny:0,z0:0,z1:Nt})}})}h(c(un.walls),k=>{for(let tt of d){let[gt,ht,xt,Ft]=tt,[Et,Pt]=[-a,0];k.side({a:[gt,ht],b:[gt+xt,ht],nx:0,ny:1,z0:Et,z1:Pt}),k.side({a:[gt,ht+Ft],b:[gt+xt,ht+Ft],nx:0,ny:-1,z0:Et,z1:Pt}),k.side({a:[gt,ht],b:[gt,ht+Ft],nx:1,ny:0,z0:Et,z1:Pt}),k.side({a:[gt+xt,ht],b:[gt+xt,ht+Ft],nx:-1,ny:0,z0:Et,z1:Pt})}});let O=t.rooms.filter(k=>k.kind==="room");h(c(un.unknown),k=>{for(let{rect:tt,steps:gt,along:ht}of t.stairs){if(P.some(_t=>I(_t,tt))||!O.some(_t=>I(_t.rect,tt)))continue;let[xt,Ft,Et,Pt]=tt,[Lt,st]=[ht==="x"?Et/gt:Pt/gt,.12];for(let _t=0;_t<gt;_t++)k.flat({rect:ht==="x"?[xt+_t*Lt,Ft,Lt-st,Pt]:[xt,Ft+_t*Lt,Et,Lt-st],z:.03})}});let V=({rect:[k,tt,gt,ht],faces:xt})=>{let[Ft,Et]={"+x":[k+gt+.5,tt+ht/2],"-x":[k-.5,tt+ht/2],"+y":[k+gt/2,tt+ht+.5],"-y":[k+gt/2,tt-.5]}[xt??"-x"];return t.rooms.find(Pt=>Pt.kind==="room"&&I(Pt.rect,[Ft,Et,.01,.01]))?.id},K=({rect:[k,tt,gt,ht]})=>!s||[[k-.3,tt+ht/2],[k+gt+.3,tt+ht/2],[k+gt/2,tt-.3],[k+gt/2,tt+ht+.3],[k+gt/2,tt+ht/2]].some(([xt,Ft])=>p.topAt(xt,Ft)>=a),X=[];for(let k of t.built_in){let[tt,gt]=[V(k),vc(k)],ht=Un("mantel",k.id,i.items),xt=ht?.style!==void 0&&Object.hasOwn(su,ht.style)?su[ht.style]:void 0,Ft=K(k),Et=(Ft?a:Math.max(s.low,gt?Qe.high+(xt?1.5:.5):0))+.02;if(X.push({rect:k.rect,whole:Ft}),g(tt,xt?c(w(tt)):e.clone(),D=>{if(!gt)return D.box(k.rect,0,Et);let U=k.faces[1]==="x"?0:1,F=1-U,W=(Q,ft,$,nt)=>U?[Q,$,ft-Q,nt-$]:[$,Q,nt-$,ft-Q],[R,ot]=[k.rect[U],k.rect[U]+k.rect[U+2]],[Y,q]=[gt[F],gt[F]+gt[F+2]];D.box(W(k.rect[F],Y,R,ot),0,Qe.high),D.box(W(q,k.rect[F]+k.rect[F+2],R,ot),0,Qe.high),D.box(k.rect,Qe.high,Et),D.flat({rect:W(Y,q,R,ot),z:Qe.high}),D.box(k.faces[0]==="-"?W(Y,q,gt[U]+gt[U+2],ot):W(Y,q,R,gt[U]),0,Qe.high)}),!gt)continue;let[Pt,Lt]=k.faces[1]==="x"?[gt[2],k.rect[3]]:[gt[3],k.rect[2]],st=Lt/2,_t=st*Qe.share;if(g(tt,c(un.hearth),D=>{if(D.box(On(k,[-_t,_t],-Pt,.03-Pt),0,Qe.high),D.box(On(k,[-_t,_t],-Pt,0),0,xt?.03:Zp),!!xt)for(let U of[-_t,_t-.02])D.box(On(k,[U,U+.02],-Pt,0),0,Qe.high)}),!xt){g(tt,c(un.trim),D=>{D.box(On(k,[-st*1.06,st*1.06],0,.5),4.1,4.35),D.box(On(k,[-st,st],0,1.3),0,Zp)});continue}let wt={wood:()=>c(ht.color??un.trim),iron:()=>c(un.hearth),tile:()=>new an({map:kp(),roughness:.4})};for(let D of["wood","iron","tile"])g(tt,wt[D](),U=>xt({half:st,box:_t,high:Qe.high,slab:(F,W,R,ot)=>F===D&&U.box(On(k,W,...R),...ot)}));let Nt=Un("crown",tt??"",i.items),{height:Rt=0,depth:L=0}=Nt?.size??{};Rt&&L&&Ft&&g(tt,c(m("crown",tt)),D=>D.box(On(k,[-st-L,st+L],-Pt,L),a-Rt,a-Io))}let j=new Map,J=new Map,ct=({spots:k,size:tt})=>k.map(([gt,ht])=>[gt,ht,tt?.width??0,tt?.depth??0]),yt=n.filter(k=>k.floor===t.id&&!k.outdoor),vt=t.built_in.flatMap(k=>[4.2,4.38].map(tt=>({rect:k.rect,top:tt}))),kt=(k,tt)=>X.some(gt=>gt.whole&&I(gt.rect,k))?!1:md(p,k,tt,vt),lt=[...yt].sort((k,tt)=>(k.size?.bottom??0)-(tt.size?.bottom??0));for(let k of lt){let{bottom:tt=0,height:gt=0}=k.size??{},ht=k.spots.filter((Pt,Lt)=>{let st=ct(k)[Lt];return s&&(k.type==="beam"||kt(st,tt))?!1:(vt.push({rect:st,top:tt+gt}),!0)}),xt={...k,spots:ht},Ft=xt.spots.length?Hp(xt):void 0;if(!Ft)continue;let Et=u.get(xt.on);if(Et)for(let Pt of Ft.materials)Kp(Pt,Et);if(!Ft.lamp&&!xt.system){J.set(xt.on,[...J.get(xt.on)??[],Ft.root]);continue}Ft.root.userData={item:xt.id},(y.get(xt.on)??l).add(Ft.root),Ft.lamp&&j.set(xt.id,Ft.lamp)}for(let[k,tt]of J)(y.get(k)??l).add(Wp(tt,"Furniture"));return{root:l,lights:u,lamps:j}}var Cb=2.5,Yl=class{planes;sides;constructor({W:t,back1:e,ground:n,site:s}){let[r,o,a,l]=[Math.min(s.walkX-5,-12),t+12,s.curb-7,e+15];this.planes=[new ke(new N(1,0,0),-r),new ke(new N(-1,0,0),o),new ke(new N(0,0,-1),-a),new ke(new N(0,0,1),l)];let c=b=>{let T=n.findIndex(I=>I[0]>=b);if(T<=0)return n[T<0?n.length-1:0][1];let[[S,_],[M,P]]=[n[T-1],n[T]];return _+(P-_)*(b-S)/(M-S)},h=[a,...n.map(b=>b[0]).filter(b=>b>a&&b<l),l],d=Math.min(...h.map(c))-Cb,f=[],p=(b,T,S,_)=>{let[M,P]=[c(T),c(_)];f.push(b,d,-T,S,d,-_,S,P,-_,b,d,-T,S,P,-_,b,M,-T)},[u,y,g,m]=[r+.02,o-.02,a+.02,l-.02];p(u,g,y,g),p(y,m,u,m);let v=[g,...h.slice(1,-1),m];v.slice(1).forEach((b,T)=>{p(u,b,u,v[T]),p(y,v[T],y,b)});let w=new we;w.setAttribute("position",new le(f,3)),w.computeVertexNormals(),this.sides=new ge(w,new an({color:"#8d7762",roughness:1,side:Ce}))}dispose(){this.sides.geometry.dispose(),this.sides.material.dispose()}};var Pb="Bkhp7AIpQkQ/wiM4HZh7FjqkX5y2uDxvkMZzLT0oTTjnNT946zdk9kMlp1EgBkxTXxHtvE4YJD+uCE6+A5ZAuVQRsdNkClo+uoQOtlsQDTFZE1/CJY/s8mMR5K8G4WbiuVLYIGqL6fRJ3Ws3e4gNum4QstwQNW4xXpy1uHKCJ2wGDnIfbEoM3ngT0VBeJXsrioUSvXzITruF1H0RzTlxB34SAjqGIX4bWGJNrn8vxTuX/oAWIOz4yIEhlDy5/YIUB1eHyIIamomUQYImUyRuOoRYS8S114Ql/3VdSISSKEwS4YVrHpPKOYYeVllDuoag97udzYZR6j+sNIgwUbMcr4i5tEY4E4koR13jv4ks5NmDvYoc/RqbaItoCUT16osQ52Ta9Yy4nBZ/G4ybN25AF4yZwAfs6o6O0skv4Y4bhZZh1Y6NfgEXIo8kZgy+KY/G0z2r9I8XWJ7nVo+7QPIPyY/Ji7u4Do84dCH/L5AoBxabMZCxDn4UEZIxFQonR5IjYYegxpQm+FUf0ZQNCWOJupQ7KqZOH5UrbGEazZXO645eQJUuSNktL5VrMwdBQpadZb9XPJbABjum/5YXogFRRZdOwZFYwZgXuap95ZgclbPQ15iayZx4yJgZpZuZzpkYqXUTQporVJ26H5qJ2ueSC5vA4rxD0pwXrARszpyU537sPpwsLbeT7Z0uAPbpIJ7O806p3Z4gTeNYSZ5C7mOJv58ajN3PJ5+OLfbSEaAoaCDLBKLLRbGe86IsipSVyKIW13cNGKI1oavK6KIiJzsd66M9fIGPxKMbz4Jx66MdIcv83KQuBaMB9aQh3qeIB6WdYRRiGKY5YjwS2KYc8z+cK6YgHIaV5KaBQg+XRqY4Y5SPFadivZ90zacWzDTeJqi9+3IWxqiCnIb7rqgWzbpL1KgWt02H1KjKu8MM3amy49JwDKm/N62s+6nG7q4WSKmDTXKKtKoSaIdN/qpNojsT+aoTU4761KovYJ4z7ao3D71aBaqdujYK+qs4CbAvGauH77fdEKucsYInu6wVvrpKPayHP6bCz6wSWzqs56x5AbIJJaxplAR4pa1mC7Hv3q0T+MQ14q2OWgLLEa0VrFaF461Wzamrta1InyldJa5D1Lntvq68/rqNxa4acShAHK4fDYvYDK6FXOga7a46HRXZt65FqdLjNK4oFURiGq/KXKOEr68p9O1iua+zsR/F0K81Zsxd569Ofk+3CbAe9YnoLLAddqpm4bAWSSrjLrAUbq4C4rBGm+V5+bB72iC0PrBwX2i+s7FDT/JqI7F94EiwxLKhT4Wl7LInseug/7KJUSor8LPHBjzHGLMZJmjcG7N5CMFZ3LOKB47Z5LSEyr360LRboMs/ELQpCBcAKbQ2DXcmNLSar6MuVLQu47Nq07QUlek31LQgoScAOLQcnEPF3LUYNEsS5LUgzIF+5bWtrzVbM7VeOogwsLYWCZvkLLY7INDEILaVEdmu7rZ3z0dzHbayom6iMLbI5cxKT7eLIcPr1LjGLl/4BriKfXMG7bijsXsmtrgkAtyVyLiMZD4W1rmb3F9NOLk+FrVjvrnDAbgcHbkw2Z+pzrkTvmNOKLrDjWUqvbrCAbgjK7q4tkZhzbse12WPPLtY5LYCTbscHchf4LsdfjZSMLsZ45zbs7tChzMoCLxYTjbJ5by667T8CrycMr6X1LyfTOJsI7yLU/z6WryPzKNe0L0R7K2A+r2JycOa/L2GF+WwUr0UkUhqt74+V9cK/74h3U9Czb6/d5a74L6VuaBf4r7PespPJr4jZigAqb7H/gYqJL+nPrm04r8VYfR27b8vojcC7cAdG23trcAhbqQaRcCdtjB+v8AgXHC2t8AfpUJgGsDI2LnvvcAZwAtAycGA6yCELcHBvoLWQsEwfrdUzcFU07+M9MGL5suT38GdOy3KtsGE3XcVEsEoblPe4sKiVhSdSsIZrzkx/cIQDUgdD8JUtlonR8J+Ms+mA8JICKShy8MVpl2GB8Ns1ZBN/8MzlDukC8QYtG0guMTC4on7A8TFmOw0RMTEwy+ZEsQ6tg89zcTCySqjDsQed5Mmz8QSLqLywsSEYt14SMSDCfKxDMQfGhSqIsVZsKoB08UTl718IMVzU91rssU482HmusUVom1xG8VHxstH+sUetG1KMsYruwjBQ8ZjMgwR9MacwlTpwcYWwaIKJ8aICB3LA8cxfJM6zscX+GulE8clSrKdLceEgBJT7chx+UpE38jVnnjIJsi0WKBVL8iIy8QhysgWS/Pdw8gw3Ejn2cgcPk7DGchNf/OUTciRHNXYFsjFjfPUHMiFsCeP9MmEUGeYC8lcG2oOwMkh5sgZJ8koQ8pE58mbeuxDB8kxwS96FsmNRVjECsm8M3ur2sqH0qj7+8okA7z07cpC2S1l2Modrj2h7soyyJgHysoWvsM8VcpZ4tZxsspzdAOp9cqhRRiiw8ocxXiu7sqX+LNz08oTkVKXHMuFpWBDN8sp/ZqXI8uq4KOC1cvB4k1iE8szithN8cuAbBH8OMyndjj798wdPT2x5cxYWH4RAsxczIM4ucyz8A5p9sySYknMJ8wyf1z7wcwXdWWU0MxNlKYH38yw3LrjuMweOB7yH8weaSSVCsyBjGyG8cyNEYsnrMyfdr0ntMycQxD8Ec2JvSgwHM0htlKB083TXrRczs2zrPWaMc0ecH3Nsc04AdwbEc5SLy5QEs6KmmXnSc5MNagTEs4vLcFNxc4eyu/6/85R8qQcIs5I36Yb3c4WHZZxS88jE9+Au8+lxTOSBs8YFV0c2c8WF9O4Fc+rAvcw58+gkwYpP9AUnRSFw9B8xjUjMNCbC2jAttCNhX3+N9CeIOd57NBIeCOB5tDJmr9GItCGYvjZA9CEUDTcAtAWXD9m79BK81Nz0NCNCKk/BdA3TsE1C9A4f9SCB9B92yXr9NGA+idCHNEe6j+dP9GN4OB6M9HJ1CRoC9Egjp04AtEo2b6mQtGeX+dPpdGNBPQe99HL0RPj89KakK5yFtJGoOKWLNJPvWDPyNKd2L0sA9IsTzvFttJodT6I59KKH0XC99Idf8uG5tKN8s+fPNI3OvDtOtIrWB6BQdPRCSjmMdNSvi6PFNOKODz0/NMV6Fl/stOZjlxVydNrhLPQutPEYNymEtMiveS95dOM6eu0HdNUOExirdONPU+TINOOEGkwRdNFLXQIu9OGpZwWENMszt3f9NMosCGRNNSKJHQYKNSQkXjzJNRlJSII3tReklGX4NQYL6ZaDNRDtM2LPtSHwdfGNtSn/DAv3NSIn28qu9RImafRHtQqAvxxNtSKshU9A9UqWWMhK9Uv6no/UdXJKbBTAtUqWbzqNdUWTm9F7NW6BpWqztUS151fo9W32ycOtNaZ4SfWJdYqvy+1EtaHHl/vuNYegHDoCtYZTHF8x9ZGxYV4q9YYV8G1IdYmcsJS59Y8OtNYUtaBKC1wztaUvT0oxNY57kPR2NZ+SW2jztYt84XIUdYcs4Yex9YtCapaEtZYNsSDGdadQsZX9tasFwoeLdY1dDE979aU4jpv1taZaa1etdaWnLCLo9aEVb+nK9avg+5g/tYiJSiOHNcihF0MytcqGZV/y9cT/Jxf+ddOHKrE3dcU/tMuAddnrAFkyteNLxScFtcjYWl6HteiH6LjxtclLPf6yteMXR+T9diVn0mp49jWjWK2AtgiiYM4/9grrNQdKdiOFWep/tirEXklwNgYL5DS0difOisFB9gr5Vls+9gn/IQjxdgV6KDdyNgaUKar7tiNLK5GNtgZYrU+JNkmhM4W69k/z+ImBtlfqQTQzNk5ORB+xtmJ+x7VPdl0HzES/NkTGlLqqtmP3Hbkutmi4KvH59kjHcBvA9krKAxCv9ocAFLP9NqOdFIS3to4R11GFdqUft8+MNor8hXeVNoohUZv6dqQNSzqN9om2T/TzdqbHWD3MNpWAWL5ttoWsM7my9og6c5n0NoeFdjqN9q5avly6NqU8C4j2Nu7fD7hLduZqE1dsNt0dlyf1tuGEoKhwtsYD6mY2Nskb9WPqtsl3u8HzduO7/KeG9uTeyrxKdsqCuZuNduAVRVN59zDpEKm+NysAG8/qdxNJo9wQNw5bvjBu9xRb2Axstw3lnlXDNxSzKwy6dwwbhJnO9wewTIw/NwZZUsbGNyCTE2g4NwZypy209wYAKuiRNxdMa45xdyUpsdMrNyZjtqXI9xQUV6H392nfoEF491JmcqoEd2U9spG+d2UaRiqJ90q8TXVRt2Eol20Id2NtIn/vN0W+MDuAt1+PNs/Dd0c4P8LCN1Sxyz9995JfH2nB96+z5nDPN5a8/Dd/94gnSEkOt5koFjcpd5ROl0Fzt5/F3kRB94idpODEt7A/Jia094lEZwUxt4Ze/MS8N7FsDTWD96cDVGFH97CwXlH694+H4NcsN7IR4P/tN4XGJ3I1t6wQrW0wd65Lpj4+N9bkqHwyt8YHKMYu98x2e91RN92aghwHN+WMxmKr98rWhxjAN8TbSBR5N84oknk8d+2H2aXut8nS3WO6t+U1smAM9+0DuHO698n7OM1F9+X5TvjCuCHqqhCFeDKNRGGMOBeMR2xOeBba1OoyeAYH8V/xuCMcszm0eCckBxL0eCNVUuu7eAdBlyfzeAzJmma7uCE+HDio+DGmn1OuOCCh6ZJsuCcWcyV0+AsfPUuwuCIXxwAsOEiUC27OOGGbEBOC+E57YA8CuGJfdTwzuGSi9504OHL9O+7zOHFlzna9uGGJkWwF+Edkall7OGMht1j4uFT2vKioOE9b/yYBuFbfSUpD+KXPCgRHOIjB1yvBuIoOYFItOJL2qXAJOIbPKp/H+Kj7+cOHuJSge09LOK5xkxs/+IoirmIK+Ing/z0M+Ihu0BDG+J7108/JeJIcKus8uJWBbqr4+JE3gXASeM1yyiU1eOFqO3h9uOKoJf28+OsPpgCNuMxIbGv1uPCVu3ZQuNE5PFP4OMedJOh1+TAHcgUGORYzjr4BuQaxlQw5eRwn28EK+SDurC7MeQn9/JEDuRanPTe2eSHKyU+RuRSLS8gGuQ21rIjYOSCl9rSSeQ8s+Rms+RZUx7oLOVKVCjB5OVTJFShx+Ub1qvf1OUWeK9f6uU+sMOZU+UfYshw+uWVSMkgt+UZsMk+K+XGc90AJOWRGOMqLuUy4Pfp+OXCkQP6s+ViXlLZIeWYxoyrIOVhyZJH2eVPoJXPAeU0OayoNOUkUrIppeWSzsuR1OVcu+fiROXwUejJOeUcOQwVZeahIRoZyOYaLR3C7+YcQoMOo+Yc/4V3MOZjPrBV1+YXsbzp8OYxKPha9eaXeA1Jr+ZY1isBO+YnATHoC+Y6MDFbMOad9Ta+9eYVZFmcMubDf4nq0OY+OZq1WOa3FOigR+ZXWwxdN+YpvRK7CuaGiyOHzeZvAiam5uYdhC2qw+ZHRjS/TeYnu1/lDeY21Lu50uaURMBPGeZRVuu8S+ZOMQs/CeeHUx3aC+dHbS1sCucjczGpDuc0LTLnGucd5YuExecWS6Plx+cfy86Ay+dLoN3lEueQTfp6B+eSWC+8GudCmGZOX+e9fm+Y2+e3MroA3edQttdKQucz9ONG7OeBcOzhJudXjfYAzedSjiZ5AOhi0DiP8OgRp3HXvuiOvX5E2Oge1acqW+gsM7CI7OiEz+u/7+ggRPAY2ugpHPy0MuggawqZ3egZVxrqCegjCSisHOgdpCjq0+gkMy8CFegt/T/VNejSBF38A+gVjXQBHegq5nsJ/+iKKn4/tegZs4UF7ehP8pjsvegweNhY8eiFjlz4uegcHpr0neiqWqTNK+hH+6uL5+h7Jdy0/uiHfSZ6OOki2zHz6OnIDzvKFenwvEKRIumOlF0g8OmCo2XqGunCiYDOtelEcYyLFOlW4ZNW2ekZg57vzOkZCLny8OksrE92Cum3cYmlxumu/JnSyulTD7jT4Ol9hsFjtek/h8NDKumcjgaEJ+oc2wZaIup/pAyhQOo5Sz33suo+qkWO5OoQAFkzpeqc4WKSvOrIjGYqxuo5o5WPyupkw6Yezuq1C7raBOq89ccSLOo7W8hOFeo36edVFOqc6u/oN+rQESIeF+qPqjNuCuopOEbrweomLkp3ROp9vlaXr+od8V3XBuokyYQhIeqZK6Or3OqWD7t4ZeoqIMTwt+q6k82wLOqm/edM2eojnAU5tuoitQepvOoqpRdeCuqAbyU/OOqxgCvhGeqSEjSc+epCrzfW8OofkD+n1uoY+0kE7Ooi3FaB/OqJaJa+z+oUMdF+/uogWQD0+OvL8ULS1uuK/k3C4usbXHWEzus0jsFkGOsYSdWp1usZb4yC+esn6dYRW+sj9vnP5+u6Mfuv0+sfNBS9yezIzijKTOzjhjsfC+wYAD/DF+xjOURiBew+vFW8AuylEmy3C+y5g6BzAuyPRLTqC+wfEblC5+xPy9EcFex29tF7FOyQh+Ndwew7LApxG+yGN1Ob4ewh8FZy6ewYH8o2sexdS+qOv+xG3UgpweyCpUxyI+ymbZmy0ewWzLqZHuy3u79hI+xOL+PlKOwevPZYWOx4g/g99ewarfjg2eyXWEFPEe0YvEah6u2aE02wy+2tM00e4e0X1Fe40O2dv3WmF+0tRZ483+2xQaieCO1kT8CIAe0t2u41Pe2O1/ltG+1mNCjS8e3IYi0I9+162jT+Pu0mHM3gLe0ZzdWH3+3Mktm5Je2tDt2qEe1G0d0c+u3MmgLQ6e7MqAjkCO6+mS2Buu6U4DHxzu5KfUMnRe4ruFDf5e5cWleS0e7HoVgK1e4+IZvfxO4WxM/nHO6+CBJuBu6vDx4G2u6KhTcX8u4eH0KnEO4WOVzqA+6iBGCoz+5p/nCNvO7IznKeoe4VS3i5++49YbDY5u41bs33Ve6mudCmCO6egBr9Tu43pymK/O5rsjdaA+6dk2F5PO5FZ3dA5e4rcIGixO4Yf69GyO4hAPR52e4kWh086u9YniMLIu/EEzUCAu+xAkXS2e8X2UWYCO8qBVVLxu8W6mDrqu9lYmSvHu+iMGb/PO8rbH4Qy++of5vcIu9Mf5/o+u9IkuK6C+9dwOup0e+v8weVOO8h0yoot+++WS9NEu9CgkjUAu+WFGyR/+8lJ6R8uu85866F6O+MBfZ6BO8dhPYt5O+BrhUYU/A4oDAe3fCJ0keAD/Cd5kw0yfBIBlR10vAV/GtNKfA7kpw9E/AoJNHaOvBQROGy4vDI2OevIfBbzvwWAvA87fz17vAl+/8ns/AgTDzUBPAeMT4uvvCUo115vfAXYm5TvvAe3X2yF/BfEZN1FPBbItiYIPCmtOGs8vCFGuVy5vCBJ+xX2fAtIe2KLvCy3vHjM/CsQgMcK/AtvQxDI/CVEz7qLfCHM2Xf1fC1/mYiuPAhYqcNF/Au1dWKT/CrKd0ow/BEl+Yw6fAWhu/es/Al//5iQ/Cf2h1GIvGXsI6HuPEa745ftPF6uphV8PE1yqCUH/Gk/sEmyvGNh85O7fEwZN16Q/FeUuW0G/HKFfCJMvEfnAU2tvE32wgkMPEaAkBm/PGgT1EF1/EgupexPPE/EboK+vFOyb1j3/Fkwt3DKvEgkPfmOfFGkDgbJ/KlO0YX5fIkr2Wd/vIzFWanKvKDIWbVUfJ2eJ5iFvJwLKLO6PIhHaTO1PIZytQp4PK6k/YHC/LEg/r0DvKGqgCv6/IjUSUARfJZHjZr1vKerUo1WvKw9k8SDvKoQ2lbP/IsYaZQy/IXVa6t4/J0b8Gn3vKGc+eRU/KXZ+6JNvIeBu/7OfIxfh4WKfLDcSoMuPLH0D5cIPInKWEQLfKQCXgRG/LO+pkCy/IZrLuAyfImmd7BH/J7LOHXN/LFmCbO0POOL69yEPMoNq+G5PM/ybyNVPNTu8mKGvN2JsyL0POTK9Q4HPMjoDtU+vMWL2l0yfOdaHIGufPS2ozIufMhz5PZS/PF2qxG3/MXD7x89vM1APnSG/M6WQf+yfSHnSdG1PSf9CiYU/QuGjqhA/QUe1xiS/SeLmXB/PRRJ26Dv/TIkndRufRe0KiNHvR3h6lS4vQh48dsLvQ6MNHX4vQgB/4J3/Qo6S3xOvQsk2ux8PQfv3R71PSNYJ3hE/SJgKSc0vQoXam/MfRgVs4CTfQr";function $p(){let i=new DataView(Uint8Array.from(atob(Pb),t=>t.charCodeAt(0)).buffer);return Array.from({length:i.byteLength/6},(t,e)=>({ra:i.getUint16(e*6,!0)/65535*360,dec:i.getInt16(e*6+2,!0)/300,magnitude:i.getUint8(e*6+4)/40-1.5,color:i.getUint8(e*6+5)/100-.4}))}var is=1100,Zl=.8,au=i=>new N(...i).divideScalar(255),jp="varying vec3 dir; void main() { dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",Ib=`varying vec3 dir; uniform vec3 zenith, horizon, beam, sun; uniform float day;
void main() {
  vec3 d = normalize(dir);
  vec3 c = mix(horizon, zenith, pow(clamp(d.y, 0., 1.), .55));
  float near = degrees(acos(clamp(dot(d, sun), -1., 1.)));
  c = mix(c, beam, day * .55 * exp(-near / 9.));
  c = mix(c, vec3(1., .98, .92), day * (1. - smoothstep(${Zl.toFixed(2)}, ${(Zl+.25).toFixed(2)}, near)));
  gl_FragColor = vec4(c, 1.);
}`,Lb=`varying vec3 dir; uniform vec3 sun; uniform float strength;
void main() {
  vec3 n = normalize(dir);
  float sea = .5 + .5 * sin(n.x * 5. + 1.7 * sin(n.y * 4. + n.z * 3.));
  gl_FragColor = vec4(vec3(.98, .96, .9) * smoothstep(-.04, .16, dot(n, sun)) * (.8 + .2 * sea) * strength, 1.);
}`,Db=`attribute float size; attribute vec3 tint; varying vec3 c; uniform float show, dots;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  float height = normalize(w.xyz - cameraPosition).y;
  c = tint * show * smoothstep(.0, .12, height);
  gl_PointSize = size * dots;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Nb="varying vec3 c; void main() { gl_FragColor = vec4(c * smoothstep(.5, .2, length(gl_PointCoord - .5)), 1.); }",Kl=class{group=new Re;dome={zenith:{value:new N},horizon:{value:new N},beam:{value:new N},sun:{value:new N},day:{value:0}};moonlight={sun:this.dome.sun,strength:{value:1}};night={show:{value:0},dots:{value:1}};moon;stars;constructor(){let t={depthWrite:!1,fog:!1,toneMapped:!1},e={...t,transparent:!0,blending:ji},n=new ge(new Ke(is,32,24),new on({...t,uniforms:this.dome,vertexShader:jp,fragmentShader:Ib,side:He}));n.renderOrder=-1,this.moon=new ge(new Ke(is*.9*Math.tan(Zl*Math.PI/180),32,24),new on({...e,uniforms:this.moonlight,vertexShader:jp,fragmentShader:Lb}));let s=$p(),r=new we,o=[],a=[],l=[];for(let c of s){let[h,d]=[Pe.degToRad(c.ra),Pe.degToRad(c.dec)];o.push(is*.95*Math.cos(d)*Math.cos(h),is*.95*Math.cos(d)*Math.sin(h),is*.95*Math.sin(d));let f=Math.min(1,Math.max(0,(4.8-c.magnitude)/5));a.push(2.6+4.2*f**1.5);let p=Math.min(1,Math.max(0,(c.color+.2)/1.8)),u=[.75+.25*p,.86,1-.38*p].map(y=>y*(.6+.4*Math.sqrt(f)));l.push(...u)}r.setAttribute("position",new le(o,3)),r.setAttribute("size",new le(a,1)),r.setAttribute("tint",new le(l,3)),this.stars=new Cr(r,new on({...e,uniforms:this.night,vertexShader:Db,fragmentShader:Nb})),this.stars.matrixAutoUpdate=!1,this.group.add(n,this.moon,this.stars);for(let c of this.group.children)c.frustumCulled=!1}set(t,e){this.dome.zenith.value.copy(au(e.zenith)),this.dome.horizon.value.copy(au(e.horizon)),this.dome.beam.value.copy(t.sun.altitude>-1?au(e.beam):new N(1,.5,.28)),this.dome.sun.value.set(...t.sun.direction),this.dome.day.value=Pe.smoothstep(t.sun.altitude,-10,0),this.moon.position.set(...t.moon.direction).multiplyScalar(is*.9),this.moon.visible=t.moon.altitude>-Zl,this.moonlight.strength.value=.45+.55*e.stars,this.night.show.value=e.stars,this.stars.visible=e.stars>0;let[n,s,r]=t.stars;this.stars.matrix.set(...n,0,...s,0,...r,0,0,0,0,1),this.stars.matrixWorldNeedsUpdate=!0}follow(t,e){this.group.position.copy(t.position),this.group.scale.setScalar(t.far>1400?t.far*.75/is:1),this.night.dots.value=e}dispose(){for(let t of this.group.children)t.geometry.dispose(),t.material.dispose()}};var nm=["front","left","back","right","top","sky"],jl=["isometric","perspective"],Ub={start:[-.7,.2,.9],front:[-.12,.07,1],left:[-1,.1,0],back:[-.12,.1,-1],right:[1,.1,0],top:[0,1,.02]},Ob={start:[-.28,1.35,.55],front:[0,1,.8],left:[-.8,1,0],back:[0,1,-.8],right:[.8,1,0],top:[0,1,.001]},Fb={start:[-1,1,1],front:[-.2,.72,1],left:[-1,.72,.2],back:[-.2,.72,-1],right:[1,.72,.2],top:[0,1,.03]},Bb={start:[-1,2.4,1],front:[-.2,1.7,1],left:[-1,1.7,.2],back:[-.2,1.7,-1],right:[1,1.7,.2],top:[0,1,.03]},Qp={isometric:1,perspective:36},Pi=i=>Math.tan(Pe.degToRad(i/2)),tm=2.6,zb=1.5,lu=3,Jl=66,js=i=>new Qt().setRGB(i[0]/255,i[1]/255,i[2]/255,Ne);function em(i){i.traverse(t=>{if(t instanceof ge)for(let e of[t.material].flat())Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:1})})}var $l=class{constructor(t,e,n,s,r,o,a,l,c,h){this.plan=e;this.onRoom=a;this.style=l;this.cutaway=c;this.named=h;this.data=e.structure.outside,this.xray=new ql(e),this.open=o,this.names.className="names",this.renderer=new kl({canvas:this.canvas,antialias:!0}),t.append(this.canvas,this.names);let d=this.renderer;d.shadowMap.enabled=!0,d.shadowMap.type=Ji,d.shadowMap.autoUpdate=!1,d.shadowMap.needsUpdate=!0;let{W:f,back1:p}=this.data,u=this.beam;u.target.position.set(f/2,0,-p/2),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-6e-4,u.shadow.normalBias=.16,Object.assign(u.shadow.camera,{left:-Jl,right:Jl,top:Jl,bottom:-Jl,near:1,far:360}),this.scene.fog=new Er("#fff",260,900),this.build(n,s),this.plinth=new Yl(this.data),this.scene.add(this.plinth.sides,this.dome.group,this.xray.markers,this.ambient,u,u.target),this.setSky(r),this.ctl=new Wl(this.cam,this.canvas),this.ctl.addEventListener("change",()=>{this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.draw()}),this.listenForTaps(),this.ctl.addEventListener("start",()=>{this.touched=!0,cancelAnimationFrame(this.flying)}),this.resize=new ResizeObserver(()=>{let y=t.clientWidth,g=t.clientHeight;!y||!g||(d.setPixelRatio(Math.min(devicePixelRatio,2)),d.setSize(y,g,!1),this.cam.aspect=y/g,this.cam.updateProjectionMatrix(),this.touched||this.fly(!0),this.draw())}),this.resize.observe(t)}plan;onRoom;style;cutaway;named;canvas=document.createElement("canvas");renderer;scene=new Ar;cam=new Ve(36,1,2,1400);ctl;house;brick;roomLights=new Map;notes=new Map;panes;lamps;roomLamps=new Map;items=[];glows=rs;beam=new Zr;ambient=new Xr;dome=new Kl;sky;resize;pending=0;flying=0;aim="start";touched=!1;plinth;data;open;rooms;built=new Map;viewer=[-1,-1];names=document.createElement("div");labels=[];xray;marks=[];tags=[];focus;show(t){this.aim=t,this.touched=!1,this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches)}setStyle(t){t!==this.style&&(this.style=t,this.show(this.aim))}isModel=()=>this.style==="isometric"&&this.aim!=="sky";dress(){let t=this.isModel(),e=this.renderer;e.clippingPlanes=t?this.plinth.planes:[],e.toneMapping=t?jr:$r,e.toneMappingExposure=t?1.1:1.15,this.plinth.sides.visible=t&&!this.marks.length,this.lightRooms();let n=this.scene.fog;[n.near,n.far]=t?[1e6,2e6]:[260,900]}openFloor(t){this.open=t,this.showRooms(),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.show("start"),this.draw()}nearest=()=>this.open?7:14;setItems(t,e){this.xray.clear(),this.scene.remove(this.house),fo(this.house),this.build(t,e),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}build(t,e){let{root:n,brick:s,panes:r,lamps:o}=zp(this.data,t,e);this.items=t,this.brick=s,this.house=n,this.panes=r,this.lamps=o,em(n),this.scene.add(n),this.showRooms()}showRooms(){let t=this.open;this.xray.clear();for(let{root:s}of this.built.values())this.scene.remove(s),fo(s);this.built.clear(),this.rooms=void 0;let e=(t?.rooms??[]).filter(s=>s.name&&s.kind!=="outdoor"),n=t?`3D model of the ${t.name.toLowerCase()}: ${e.map(s=>s.name).join(", ")}`:"3D model of the house";this.canvas.setAttribute("aria-label",`${n}. Drag to turn it`),this.roomLights=new Map,this.roomLamps=new Map,this.labels=e.map(({id:s,name:r,rect:o,label:a=o})=>{let[l,c,h,d]=a,f=document.createElement("div");return{id:s,name:r,at:new N(l+h/2,0,-(c+d/2)),area:h*d,el:f}}).sort((s,r)=>r.area-s.area),this.writeNotes(),this.showSystems()}isCut=()=>this.cutaway&&!!this.open&&!this.marks.length;pickWalls(){let t=this.open;if(!t)return;let e=this.isCut(),n=e?this.viewer.join():"",s=this.built.get(n);s||(s=Jp(this.plan,t,this.brick,this.items,e?{low:tm,viewer:this.viewer}:void 0),em(s.root),this.scene.add(s.root),this.built.set(n,s));for(let{root:a}of this.built.values())a.visible=a===s.root;this.rooms=s.root,this.roomLights=s.lights,this.roomLamps=s.lamps;let{z:r,ceiling:o}=jn(t,this.plan.structure);for(let{at:a}of this.labels)a.y=r+(e?tm:o)}turnWalls(){let{x:t,z:e}=this.cam.position.clone().sub(this.ctl.target).normalize(),n=(r,o)=>Math.abs(r)<.05?o:r>0?1:-1,s=[n(t,this.viewer[0]),n(-e,this.viewer[1])];s.join()!==this.viewer.join()&&(this.viewer=s,this.isCut()&&this.showWalls())}showWalls(){this.showSystems(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}setCutaway(t){this.cutaway=t,this.open&&this.showWalls()}setNames(t){this.named=t,this.showNames(),this.draw()}showNames(){this.names.replaceChildren(...[...this.named?this.labels:[],...this.tags].map(t=>t.el))}listenForTaps(){let t;this.canvas.addEventListener("pointerdown",e=>t=e.isPrimary&&e.button===0?e:void 0),this.canvas.addEventListener("pointercancel",()=>t=void 0),this.canvas.addEventListener("pointerup",e=>{let n=t&&e.isPrimary&&e.timeStamp-t.timeStamp<500&&Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<8;t=void 0;let s=n?this.roomAt(e):void 0;s&&this.onRoom(s)})}roomAt({clientX:t,clientY:e}){if(!this.rooms)return;let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a=new Kr;a.setFromCamera(new bt((t-n)/r*2-1,1-(e-s)/o*2),this.cam);let l=a.intersectObject(this.rooms).find(({object:c})=>c instanceof ge);for(let c=l?.object??null;c&&c!==this.rooms;c=c.parent)if(this.notes.get(c.name)?.lights)return c.name}setSystems(t){this.marks=t,this.focus=void 0,this.showSystems(),this.showLights(),this.dress(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}focusOn(t){let e=this.xray.tags.find(r=>r.id===t)?.at;if(!e)return;this.focus=t,this.touched=!0,this.aim==="sky"&&(this.aim="start");let n=Qp[this.style],s=this.cam.position.clone().sub(this.ctl.target).setLength(24*Pi(36)/Pi(n)).add(e);this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches,{from:s,at:e.clone(),fov:n})}showSystems(){this.xray.clear(),this.pickWalls();let t=this.isCut(),e=this.open&&ar.indexOf(this.open.id),n=new Set(this.marks.filter(({item:s})=>s.floor===this.open?.id).map(({item:s})=>s.id));for(let s of this.house.children){let r=s.userData;s.visible=!Fp(r,e)&&!(t&&r.storey===e&&Bp(r,this.viewer))||n.has(r.item??"")}this.xray.show(this.rooms?[this.house,this.rooms]:[this.house],this.marks,this.open),this.beam.castShadow=!this.marks.length,this.tags=this.xray.tags.map(({id:s,name:r,color:o,at:a})=>{let l=document.createElement("div"),c=document.createElement("span");return c.className="tag",c.style.setProperty("--system",o),c.textContent=r,l.append(c),{id:s,at:a,el:l}}),this.showNames()}setNotes(t){this.notes=t,this.writeNotes(),this.draw()}writeNotes(){for(let{id:t,name:e,el:n}of this.labels){let s=this.notes.get(t),r=s?.lights?"button":"span",o=n.firstElementChild;if(o?.localName!==r&&(o=document.createElement(r),r==="button"&&(o.type="button",o.dataset.room=t,o.addEventListener("click",()=>this.onRoom(t))),n.replaceChildren(o)),o.replaceChildren(e),s?.lights){let a=document.createElement("i");a.className=s.on?"bulb on":"bulb",o.prepend(a),o.setAttribute("aria-label",[e,s.spoken,`${s.on} of ${s.lights} lights on`].filter(Boolean).join(", "))}if(s?.text){let a=document.createElement("small");a.textContent=s.text,o.append(a)}}}placeNames(){let{clientWidth:t,clientHeight:e}=this.canvas,n=[],s=({id:c})=>this.notes.has(c)?0:1,r=({id:c})=>c===this.focus?0:1,o=this.named?this.labels:[],a=[...[...this.tags].sort((c,h)=>r(c)-r(h)),...[...o].sort((c,h)=>s(c)-s(h))],l=a.map(({el:c})=>[c.offsetWidth,c.offsetHeight]);a.forEach(({at:c,el:h},d)=>{let f=c.clone().project(this.cam),[p,u]=l[d],y=new DOMRect((f.x+1)/2*t-p/2,(1-f.y)/2*e-u*(d<this.tags.length?1.6:.5),p,u),g=f.z<1&&n.every(m=>y.left>m.right||y.right<m.left||y.top>m.bottom||y.bottom<m.top);g&&n.push(y),h.style.visibility=g?"":"hidden",h.style.transform=`translate(${y.x.toFixed(1)}px, ${y.y.toFixed(1)}px)`})}setGlows(t){this.glows=t,this.showLights(),this.draw()}showLights(){let t=1-Pe.smoothstep(this.sky.sun.altitude,-6,10),e=s=>s?Ni(s)*(.1+1.1*t):0,n=(s,r)=>{s.emissiveIntensity=e(r),r&&s.emissive.copy(js(r.color))};for(let[s,r]of this.panes)n(r,this.glows.windows.get(s));for(let[s,{color:r}]of this.roomLights){let o=this.glows.rooms.get(s);r.value.set(0),o&&r.value.copy(js(o.color)).lerp(new Qt("#fff"),.35),r.value.multiplyScalar(o?Ni(o)*(.35+1.5*t):0)}for(let[s,{glass:r,lights:o,halo:a}]of[...this.lamps,...this.roomLamps]){let l=this.glows.lamps.get(s);n(r,l),a&&(r.emissiveIntensity=l?Ni(l)*(.7+.6*t):0,a.opacity=l?Ni(l)*(.3+.35*t):0,l&&a.color.copy(js(l.color)));for(let{light:c,power:h}of o)c.intensity=h*e(l),l&&c.color.copy(js(l.color))}}setSky(t){this.sky=t;let e=mc(t);this.dome.set(t,e),this.scene.fog.color.copy(js(e.horizon)),this.beam.color.copy(js(e.beam)),this.beam.intensity=e.power,this.beam.position.set(...e.from).multiplyScalar(170).add(this.beam.target.position);let n=e.stars;this.ambient.color.set("#dcebf5").lerp(new Qt("#8fa6d8"),n),this.ambient.groundColor.set("#a39d86").lerp(new Qt("#5a6076"),n),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}lightRooms(){let{ambient:t,stars:e}=mc(this.sky),n=this.open?Math.max(t,zb):t;this.ambient.intensity=n*(this.isModel()?1.25+.5*e:1)}dispose(){cancelAnimationFrame(this.pending),cancelAnimationFrame(this.flying),this.resize.disconnect(),this.ctl.dispose(),this.xray.clear(),fo(this.house);for(let{root:t}of this.built.values())fo(t);this.beam.dispose(),this.dome.dispose(),this.plinth.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove(),this.names.remove()}draw=()=>{this.pending||=requestAnimationFrame(()=>{this.pending=0,this.dome.follow(this.cam,this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.cam),this.placeNames()})};focusLens(){let t=this.cam.position.distanceTo(this.ctl.target),e=Math.max(1,Pi(36)/Pi(this.cam.fov));this.ctl.minDistance=this.nearest()*e,this.ctl.maxDistance=230*e,[this.cam.near,this.cam.far]=t>500?[t*.5,t*2]:[2,1400],this.cam.updateProjectionMatrix()}keepAboveGround(){let{target:t}=this.ctl,e=this.cam.position.distanceTo(t);this.ctl.maxPolarAngle=Math.acos(Pe.clamp((lu-t.y)/e,-.95,.95))}pose(){let{W:t,back1:e}=this.data;if(this.aim==="sky")return this.skyPose();if(this.open)return this.roomPose(this.open,(this.style==="isometric"?Bb:Ob)[this.aim]);if(this.style==="isometric")return this.modelPose(Fb[this.aim]);let n=this.aim==="start"?new N(t/2-3,5,-11):this.aim==="front"?new N(t/2-1,5,0):new N(t/2,8,-e/2+3);return{at:n,from:new N(...Ub[this.aim]).setLength(this.distance(this.aim)).add(n),fov:36}}roomPose(t,e){let{z:n,ceiling:s}=jn(t,this.plan.structure),r=new mn;for(let{kind:o,rect:a}of t.rooms){if(o!=="room")continue;let[l,c,h,d]=a;r.expandByPoint(new N(l-t.wall,n,-(c-t.wall))),r.expandByPoint(new N(l+h+t.wall,n+s,-(c+d+t.wall)))}return this.fit(r,e)}modelPose(t){let{W:e,back1:n,frontPorch:s,top:r}=this.data;return this.fit(new mn(new N(-6,-5,-n-6),new N(e+4,r+2,-s.rect[2]+4)),t,.84)}fit(t,e,n=.94){let s=Qp[this.style],r=t.getCenter(new N),o=new N(...e).normalize(),a=new N(0,1,0).cross(o).normalize(),l=o.clone().cross(a),c=Pi(s)*n,h=0;for(let d=0;d<8;d++){let f=new N(...[0,1,2].map(u=>(d&1<<u?t.max:t.min).getComponent(u))).sub(r),p=Math.max(Math.abs(f.dot(a))/(c*this.cam.aspect),Math.abs(f.dot(l))/c);h=Math.max(h,f.dot(o)+p)}return{at:r,from:o.multiplyScalar(h).add(r),fov:s}}skyPose(){let{W:t,back1:e,site:n}=this.data,{sun:s,moon:r}=this.sky,o=s.altitude>-1?s:r.altitude>3&&r.lit>.03?r:void 0,[a,,l]=o?.direction??Ao(180,0,Ro(n)),c=new N(a,0,l).normalize(),h=new N(t/2,0,-e/2).addScaledVector(c,-75);h.add(new N(-c.z,0,c.x).multiplyScalar(22)).setY(lu);let d=Pe.degToRad(Pe.clamp((o?.altitude??45)-18,12,55));return{from:h,at:h.clone().addScaledVector(c,75).setY(lu+75*Math.tan(d)),fov:60}}distance(t){let e=36*Math.PI/360,n=Math.atan(Math.tan(e)*this.cam.aspect),s={front:14,back:15,start:25,top:24,left:34,right:34}[t],r={front:30,back:34,start:38,top:12,left:12,right:12}[t];return Math.max(s/Math.tan(n),(t==="top"?36:19)/Math.tan(e))+r}fly(t,e=this.pose()){cancelAnimationFrame(this.flying),this.dress();let n=e.at,s=new Wn().setFromVector3(e.from.clone().sub(n)),r=this.cam.fov,o=e.fov/r,a=new Wn().setFromVector3(this.cam.position.clone().sub(this.ctl.target)),l=[a.radius*Pi(r),s.radius*Pi(e.fov)],c=this.ctl.target.clone(),h=performance.now(),d=s.theta-a.theta;d-=Math.round(d/(2*Math.PI))*2*Math.PI;let f=p=>{let u=t?1:Math.min(1,Math.max(0,p-h)/600),y=u*u*(3-2*u);this.cam.fov=r*o**y;let g=(l[0]+(l[1]-l[0])*y)/Pi(this.cam.fov),m=new Wn(g,a.phi+(s.phi-a.phi)*y,a.theta+d*y);this.ctl.target.lerpVectors(c,n,y),this.cam.position.setFromSpherical(m).add(this.ctl.target),this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.ctl.update(),this.draw(),u<1&&(this.flying=requestAnimationFrame(f))};f(h)}};var cu=class extends HTMLElement{house;problem="";versionChecked=!1;houseJson="";lastHass;items=[];lit;glows=rs;sensors;readings=new Map;view="3d";floor=0;inside=!1;style3d="isometric";cutaway=!0;named=!1;three;zoom;stage;places;placesToggle;tabs=[];bar;opened;roomPanel;room;roomText="";notesText="";modes;levels;choices;picked;look;tick=0;skyPanel;back=document.createElement("button");near=!1;systems=new Po(()=>this.showSystems(),t=>this.findItem(t),t=>this.showBack(t));day;time;now;constructor(){super();let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${bu}</style><ha-card><div class="stage"></div>
      <div class="outer" hidden><button type="button" aria-controls="places"></button><dl class="places" id="places" hidden></dl></div>
      <div class="corner"><div class="set modes" role="group" aria-label="View"></div>
      <div class="set levels" role="group" aria-label="Floor"></div></div></ha-card>`;let e=t.querySelector("ha-card");this.stage=t.querySelector(".stage"),this.places=t.querySelector(".places"),this.placesToggle=t.querySelector(".outer button"),this.modes=t.querySelector(".modes"),this.levels=t.querySelector(".levels"),this.bar=document.createElement("div"),this.bar.className="bar";let n=this.addTab("view","View","rotate");n.innerHTML='<div class="sides" role="group" aria-label="Side of the house"></div><div class="set looks" role="group" aria-label="Look of the 3D view"></div><div class="set looks walls" role="group" aria-label="Walls of the rooms"></div>',this.choices=n.querySelector(".sides"),this.addTab("systems","Systems","systems").append(this.systems.element),this.back.type="button",this.back.className="back",this.back.hidden=!0,this.back.append(er("back"),"All systems"),this.back.addEventListener("click",()=>this.systems.showAll()),this.tab("systems").panel.querySelector("header").prepend(this.back),this.skyPanel=this.addTab("sky","Sky","sky"),this.skyPanel.innerHTML=`<div class="seasons"><div class="set" role="group" aria-label="Season"></div><button type="button" class="now">Now</button></div>
      <label>Day <input type="range" class="day" min="1" step="1" /><output></output></label>
      <label>Time <input type="range" class="time" min="0" max="1439" step="5" /><output></output></label>
      <p></p>`;let s=this.makePanel("room","Lights");this.roomPanel=s.querySelector(".content"),e.append(s,...this.tabs.map(o=>o.panel),this.bar),this.day=t.querySelector(".day"),this.time=t.querySelector(".time"),this.now=t.querySelector(".now"),this.placesToggle.addEventListener("click",()=>this.showPlaces(!!this.places.hidden)),this.stage.addEventListener("pointerdown",()=>this.showPlaces(!1)),t.addEventListener("keydown",o=>{o.key==="Escape"&&this.opened&&this.closePanel()}),this.now.addEventListener("click",()=>this.pick(void 0)),this.day.addEventListener("input",()=>this.pick({day:this.day.valueAsNumber})),this.time.addEventListener("input",()=>this.pick({minutes:this.time.valueAsNumber}));let r=Object.keys(hc);this.fill(t.querySelector(".seasons .set"),r.map(o=>[o,()=>this.pick({day:ku(o,this.local().year,this.place().latitude)})]))}addTab(t,e,n){let s=this.makePanel(t,e),r=document.createElement("button");r.type="button",r.setAttribute("aria-controls",`panel-${t}`),r.setAttribute("aria-expanded","false");let o=document.createElement("span");return o.textContent=e,r.append(er(n),o),r.addEventListener("click",()=>{this.opened===t&&t==="systems"&&this.systems.paging?this.systems.showAll():this.openPanel(this.opened===t?void 0:t)}),this.bar.append(r),this.tabs.push({id:t,button:r,label:o,panel:s}),s.querySelector(".content")}tab=t=>this.tabs.find(e=>e.id===t);makePanel(t,e){let n=document.createElement("section");n.className="panel",n.id=`panel-${t}`,n.hidden=!0,n.setAttribute("aria-label",e);let s=document.createElement("header"),r=document.createElement("h2");r.textContent=e;let o=document.createElement("button");o.type="button",o.className="close",o.setAttribute("aria-label","Close"),o.append(er("close")),o.addEventListener("click",()=>this.closePanel()),s.append(r,o);let a=document.createElement("div");return a.className="content",n.append(s,a),n}openPanel(t){t==="sky"&&this.goOutside(),t==="systems"&&this.systems.paging&&this.systems.showAll(),this.opened=t,this.showPlaces(!1),t!=="room"&&(this.room=void 0),this.shadowRoot.querySelector("ha-card").classList.toggle("beside",t!==void 0);for(let e of this.shadowRoot.querySelectorAll(".panel"))e.hidden=e.id!==`panel-${t}`;for(let e of this.tabs)e.button.setAttribute("aria-expanded",String(e.id===t))}goOutside(){this.view==="3d"&&!this.inside||(this.view="3d",this.three?this.pickLevel(void 0):(this.inside=!1,this.render()))}showBack(t){this.back.hidden=!t,this.tab("systems").panel.querySelector("h2").hidden=t,t?this.back.focus({preventScroll:!0}):this.near&&this.three?.show("start"),this.near=!1}closePanel(){let{opened:t,room:e}=this;this.openPanel(void 0),(this.tabs.find(s=>s.id===t)?.button??this.stage.querySelector(`button[data-room="${e}"], [data-tap="${e}"]`)??this.stage.querySelector("canvas"))?.focus({preventScroll:!0})}showPlaces(t){this.places.hidden=!t,this.placesToggle.setAttribute("aria-expanded",String(t))}setConfig(t){if(t.view&&t.view!=="3d"&&t.view!=="2d")throw new Error('House Twin: "view" must be 3d or 2d.');if(t.style&&!jl.includes(t.style))throw new Error('House Twin: "style" must be isometric or perspective.');this.style.setProperty("--house-twin-height",t.height??"");let e=JSON.stringify([t.house,t.view,t.style]);if(e!==this.houseJson){this.houseJson=e,this.versionChecked=!1,this.house=void 0,this.problem="",this.items=[],this.lit=void 0,this.glows=rs,this.sensors=void 0,this.readings=new Map,this.view=t.view??"3d",this.style3d=t.style??"isometric",this.floor=0,this.inside=!1;try{this.house=xd(t.house),this.items=this.itemsNow(),this.systems.set(_c(this.house,this.items)),this.lit=new _o(this.house),this.glows=this.glowsNow(),this.sensors=new Co(this.house.links??{}),this.readings=this.readingsNow()}catch(n){this.problem=n.message}this.isConnected&&this.render()}}set hass(t){let e=JSON.stringify(this.place());this.lastHass=t,this.checkVersion(),JSON.stringify(this.place())!==e?this.refresh():this.refreshItems(),this.refreshGlows(),this.refreshReadings(),this.showNotes(),this.writeRoom()}place(){let{latitude:t=40,longitude:e=0,time_zone:n="UTC"}=this.lastHass?.config??{};return{latitude:t,longitude:e,time_zone:n}}local(){return this.picked??yo(new Date,this.place().time_zone)}moment(){return this.picked?Ou(this.picked,this.place().time_zone):new Date}sky(){return Qu(this.moment(),this.place(),Ro(this.house.structure.outside.site))}itemsNow(){return Mu(this.house,vo(this.local()),t=>this.lastHass?.states[t]?.state==="on")}glowsNow(){return!this.lastHass||!this.lit?rs:{...this.lit.now(this.lastHass),lamps:Eu(this.items,this.lastHass.states)}}refreshGlows(){let t=this.glowsNow(),e=({rooms:n,windows:s,lamps:r})=>JSON.stringify([[...n],[...s],[...r]]);e(t)!==e(this.glows)&&(this.glows=t,this.showGlows())}showGlows(){this.three?.setGlows(this.glows);let t=this.stage.querySelector("svg");t&&Ru(t,this.glows)}readingsNow(){return this.lastHass&&this.sensors?this.sensors.now(this.lastHass):new Map}refreshReadings(){let t=this.readingsNow();JSON.stringify([...t])!==JSON.stringify([...this.readings])&&(this.readings=t,this.showReadings())}showReadings(){if(!this.house)return;let{floors:t}=this.house.structure,e=this.stage.querySelector("svg");e&&Iu(e,t[this.floor],this.readings);let n=id(this.house.links??{},t,this.readings),s=a=>a.map(l=>{let c=document.createElement("dd");return c.textContent=l.text,c.setAttribute("aria-label",`${l.name} ${l.text}`),c}),[r,...o]=n;if(this.placesToggle.parentElement.hidden=!r,this.placesToggle.disabled=!o.length,o.length||this.showPlaces(!1),r){let a=document.createElement("b");a.textContent=r.readings.map(l=>l.text).join("  "),this.placesToggle.replaceChildren(r.place.name,a,...o.length?[er("down")]:[]),this.placesToggle.setAttribute("aria-label",[r.place.name,...r.readings.map(l=>`${l.name} ${l.text}`),...o.length?["more places"]:[]].join(", "))}this.places.replaceChildren(...o.map(({place:a,readings:l})=>{let c=document.createElement("div"),h=document.createElement("dt");return h.textContent=a.name,c.append(h,...s(l)),c}))}pick(t){this.picked=t&&{...this.local(),...t},this.refresh()}refresh(){!this.house||!this.isConnected||(this.writeWhen(),this.refreshItems(),this.three?.setSky(this.sky()))}refreshItems(){if(!this.house)return;let t=this.itemsNow(),e=cc(this.local(),this.place().latitude),n=t.map(r=>r.id).join()===this.items.map(r=>r.id).join();if(n&&e===this.look)return;this.items=t,this.look=e;let s=this.systems.set(_c(this.house,t));this.isConnected&&(this.three?this.three.setItems(t,e):n||this.render(),s&&this.showSystems())}showSystems(t){let{size:e}=this.systems.on,{button:n,label:s}=this.tab("systems");s.textContent=e?`Systems, ${e} on`:"Systems",n.classList.toggle("picked",!!e),this.three?.setSystems(this.systems.marks);let r=this.stage.querySelector("svg");r&&Cu(r,this.house.structure.floors[this.floor],this.systems.marks,t)}findItem(t){let e=this.house.structure.floors.findIndex(n=>n.id===t.floor);(this.view==="2d"||this.inside)&&e!==this.floor&&this.pickLevel(e),this.near=!!this.three,this.three?this.three.focusOn(t.id):(this.zoom?.reset(),this.showSystems(t.id))}writeWhen(){let t=this.local(),e=this.moment(),n=this.place(),[s,r]=[Bu(t),lc(t)],o=this.tab("sky");o.label.textContent=this.picked?`${s}, ${r}`:"Sky",o.button.classList.toggle("picked",!!this.picked),this.now.disabled=!this.picked,this.day.max=String(Fu(t.year));for(let[p,u,y]of[[this.day,t.day,s],[this.time,t.minutes,r]])p.value=String(u),p.setAttribute("aria-valuetext",y),p.nextElementSibling.textContent=y;let a=(Date.UTC(t.year,0,t.day,0,t.minutes)-e.getTime())/6e4,{rise:l,set:c}=td(e,n,Math.round(a)),h=p=>lc(yo(p,n.time_zone)),{moon:d}=this.sky(),f=l&&c?`Sunrise ${h(l)}, sunset ${h(c)}. `:"";this.skyPanel.querySelector("p").textContent=`${f}Moon ${Math.round(d.lit*100)}% lit, ${d.altitude>0?"up":"below the horizon"}.`}onVisible=()=>{!document.hidden&&!this.picked&&this.refresh()};onReturn=()=>{document.hidden||(this.versionChecked=!1,this.checkVersion(),this.onVisible())};async checkVersion(){if(!(this.versionChecked||!this.lastHass||!this.isConnected)){this.versionChecked=!0;try{let t=gd(import.meta.url,await this.lastHass.callWS({type:"lovelace/resources"}));t&&_d(t,sessionStorage,location)}catch(t){console.warn("House Twin: could not check for a new version",t)}}}connectedCallback(){this.versionChecked=!1,(this.house||this.problem)&&this.render(),this.checkVersion(),clearInterval(this.tick),this.tick=window.setInterval(this.onVisible,6e4),document.addEventListener("visibilitychange",this.onReturn)}disconnectedCallback(){this.clear(),clearInterval(this.tick),document.removeEventListener("visibilitychange",this.onReturn)}getCardSize(){return 9}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}clear(){this.opened==="room"&&this.openPanel(void 0),this.three?.dispose(),this.three=void 0,this.zoom?.dispose(),this.zoom=void 0,this.stage.replaceChildren()}render(){if(this.clear(),!this.house){this.openPanel(void 0),this.modes.parentElement.hidden=this.placesToggle.parentElement.hidden=this.bar.hidden=!0,this.stage.textContent=this.problem;return}let{floors:t}=this.house.structure;if(this.modes.parentElement.hidden=this.bar.hidden=!1,this.tab("systems").button.hidden=!this.house.items.some(e=>e.system),this.look=cc(this.local(),this.place().latitude),this.writeWhen(),this.fill(this.modes,[["3D",()=>this.setView("3d")],["2D",()=>this.setView("2d")]],this.view==="3d"?0:1),this.tab("view").button.hidden=this.view==="2d",this.view==="2d"&&this.opened==="view"&&this.openPanel(void 0),this.fillLevels(),this.view==="2d"){let e=Nu(this.house,t[this.floor],this.items);this.stage.append(e),this.zoom=new Do(this.stage,e),this.notesText="",this.showNotes(),this.showGlows(),this.showReadings(),this.showSystems();return}this.fillSides(),this.fillStyles(),this.showReadings();try{this.three=new $l(this.stage,this.house,this.items,this.look,this.sky(),this.floorOpen(),e=>this.openRoom(e),this.style3d,this.cutaway,this.named),this.notesText="",this.showNotes(),this.showGlows(),this.showSystems()}catch(e){console.error("House Twin: 3D view failed",e),this.stage.textContent="This device could not start the 3D view. The 2D floor plan still works."}}floorOpen(){return this.inside?this.house.structure.floors[this.floor]:void 0}fillLevels(){let{floors:t}=this.house.structure,e=t.map((o,a)=>({text:pd(o.name),name:o.name,i:a})).reverse(),n={text:"Outside",name:"Outside",i:void 0},s=this.view==="2d"?e:[n,...e],r=this.view==="2d"||this.inside?this.floor:void 0;this.fill(this.levels,s.map(({text:o,i:a})=>[o,()=>this.pickLevel(a)]),s.findIndex(o=>o.i===r)),s.forEach(({name:o},a)=>this.levels.children[a].setAttribute("aria-label",o))}pickLevel(t){if((this.opened==="room"||this.opened==="sky"&&t!==void 0)&&this.openPanel(void 0),this.inside=t!==void 0,this.floor=t??this.floor,!this.three)return this.render();this.three.openFloor(this.floorOpen()),this.fillLevels(),this.fillSides()}fillSides(){this.fill(this.choices,nm.filter(t=>!this.inside||t!=="sky").map(t=>[t[0].toUpperCase()+t.slice(1),()=>this.three?.show(t)])),this.inside&&this.choices.append(this.labelsButton()),this.fillWalls()}labelsButton(){let t=document.createElement("button");return t.type="button",t.textContent="Labels",t.setAttribute("aria-pressed",String(this.named)),t.addEventListener("click",()=>{this.named=!this.named,t.setAttribute("aria-pressed",String(this.named)),this.three?.setNames(this.named)}),t}fillWalls(){let t=this.tab("view").panel.querySelector(".walls");t.hidden=!this.inside;let e=n=>()=>{this.cutaway=n,this.three?.setCutaway(n),this.fillWalls()};this.fill(t,[["Walls cut away",e(!0)],["Full walls",e(!1)]],this.cutaway?0:1)}fillStyles(){this.fill(this.tab("view").panel.querySelector(".looks"),jl.map(t=>[t[0].toUpperCase()+t.slice(1),()=>{this.style3d=t,this.three?.setStyle(t),this.fillStyles()}]),jl.indexOf(this.style3d))}showNotes(){if(!this.house||!this.lastHass||!this.lit)return;let t=new Map;for(let{id:s}of this.house.structure.floors.flatMap(r=>r.rooms)){let r=this.readings.get(s)??[],o=this.lit.lightsIn(s,this.lastHass.states);!r.length&&!o.length||t.set(s,{text:r.map(a=>a.text).join("  "),spoken:r.map(a=>`${a.name} ${a.text}`).join(", "),lights:o.length,on:o.filter(a=>a.on).length})}let e=JSON.stringify([...t]);if(e===this.notesText)return;this.notesText=e,this.three?.setNotes(t);let n=this.stage.querySelector("svg");n&&Pu(n,this.house.structure.floors[this.floor],t,s=>this.openRoom(s))}openRoom(t){this.room=t,this.roomText="",this.writeRoom(),this.openPanel("room"),this.roomPanel.parentElement.querySelector(".close")?.focus({preventScroll:!0})}writeRoom(){let t=this.room;if(!t||!this.lit||!this.lastHass)return;let e=this.lit.lightsIn(t,this.lastHass.states),n=JSON.stringify(e);if(n===this.roomText)return;this.roomText=n;let s=this.shadowRoot.activeElement?.dataset.light,r=this.house.structure.floors.flatMap(c=>c.rooms).find(c=>c.id===t)?.name??"",o=document.createElement("p");o.setAttribute("role","status");let a=e.map(c=>{let h=document.createElement(c.works?"button":"div");h.className="lamp-row";let d=document.createElement("span");d.textContent=c.name;let f=document.createElement("span");return f.className=c.on?"state on":"state",f.textContent=c.works?c.on?"On":"Off":"Not reachable",h.append(d,f),h instanceof HTMLButtonElement&&(h.type="button",h.dataset.light=c.id,h.setAttribute("role","switch"),h.setAttribute("aria-checked",String(c.on)),h.setAttribute("aria-label",c.name),h.addEventListener("click",async()=>{h.disabled=!0,o.textContent="";try{await this.lastHass.callService(c.id.split(".")[0],c.on?"turn_off":"turn_on",{entity_id:c.id})}catch(p){console.error("House Twin: could not switch",c.id,p),o.textContent=`${c.name} could not be switched.`}h.disabled=!1})),h}),l=this.roomPanel.parentElement;l.setAttribute("aria-label",`Lights in ${r}`),l.querySelector("h2").textContent=r,this.roomPanel.replaceChildren(...a,o),s&&this.roomPanel.querySelector(`[data-light="${s}"]`)?.focus({preventScroll:!0})}setView(t){t!==this.view&&(this.view=t,this.showPlaces(!1),this.opened==="sky"&&this.openPanel(void 0),this.render())}fill(t,e,n){t.replaceChildren(...e.map(([s,r],o)=>{let a=document.createElement("button");return a.type="button",a.textContent=s,n!==void 0&&a.setAttribute("aria-pressed",String(o===n)),a.addEventListener("click",r),a}))}};if(!customElements.get("house-twin-card")){customElements.define("house-twin-card",cu);let i=window;(i.customCards||=[]).push({type:"house-twin-card",name:"House Twin",description:"Shows a house in 3D and as a floor plan"}),console.info("House Twin 0.1.30")}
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
