var Dd=`:host {
  display: block;
  container: card / inline-size;
  position: relative;
  height: var(--house-twin-height, 100%);
  min-height: 480px;
  --ink: var(--primary-text-color, #212121);
  --soft: var(--secondary-text-color, #727272);
  --line: var(--divider-color, #dadada);
  --paper: var(--card-background-color, #fff);
  --accent: var(--primary-color, #03a9f4);
}
/* Home Assistant gives the space its layout has */
:host([fills]) {
  min-height: 320px;
}
/* Out of the flow: a panel view only has a least height, so a long panel in here would make the whole page grow and push the house out of sight. */
ha-card {
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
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
/* the sheet goes on beyond its edge */
.stage:has(> svg) {
  background: #17436f;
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
.bar button:disabled {
  opacity: 0.4;
  cursor: default;
}
.bar button > * {
  flex: none;
  position: relative;
  font-style: normal;
  white-space: nowrap;
}
/* on: a dot, or how many */
.badge {
  position: absolute;
  top: -3px;
  left: 17px;
  box-sizing: border-box;
  min-width: 17px;
  height: 17px;
  padding: 0 4px;
  border-radius: 9px;
  background: var(--accent);
  color: #06222f;
  font-size: 0.75rem;
  font-weight: 700;
  line-height: 17px;
  text-align: center;
}
.badge:empty {
  min-width: 11px;
  height: 11px;
  padding: 0;
  border: 2px solid var(--paper);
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
.panel header :is(.ids, .labels, .off) {
  margin-left: auto;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
}
/* the two stand together at the right */
.panel header .ids:not([hidden]) + .labels {
  margin-left: 6px;
}
.panel header :is(.ids, .labels) {
  padding: 0 10px;
}
.panel .close {
  margin-right: -10px;
  padding: 0 10px;
  border-left: 0;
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
.looks:is(.walls, .porch) {
  margin-top: 8px;
}
.boards table {
  margin-top: 16px;
}
.boards p {
  margin: 8px 0 0;
  color: var(--soft);
  font-size: 0.875rem;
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
  /* no wider than what the panel leaves free */
  .bar {
    position: absolute;
    box-sizing: border-box;
    max-width: calc(100% - 24px);
    left: 50%;
    bottom: 12px;
    translate: -50% 0;
    padding: 0 8px;
    border-radius: 28px;
    box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
  }
  .beside .bar {
    left: calc(50% - 160px);
    max-width: calc(100% - 344px);
  }
  .bar button {
    flex-direction: row;
    gap: 14px; /* room for the badge */
    min-height: 52px;
    padding: 0 14px;
    font-size: 0.875rem;
    white-space: nowrap;
  }
  .stage > svg {
    padding: 12px 12px 76px;
  }
}
/* beside an open panel there is no room for five names next to their icons */
@container card (600px <= width < 980px) {
  .beside .bar {
    width: 100%;
  }
  .beside .zoom {
    bottom: 76px;
  }
  .beside .bar button {
    flex-direction: column;
    gap: 2px;
    min-width: 0;
    padding: 0;
    font-size: 0.75rem;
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
/* the categories of a system: a filled box with a tick is on */
.categories {
  display: flex;
  gap: 6px;
  margin: 0 -16px 10px;
  padding: 0 16px;
  overflow-x: auto;
  scrollbar-width: none;
}
.category {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 4px 12px 4px 10px;
  border: 1px solid var(--line);
  border-radius: 22px;
  font-size: 0.875rem;
  color: var(--soft);
}
.category::before {
  content: '';
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid var(--soft);
  border-radius: 5px;
}
.category[aria-checked='true'] {
  color: var(--ink);
  border-color: var(--system);
}
.category[aria-checked='true']::before {
  content: '\\2713';
  border-color: var(--system);
  background: var(--system);
  color: #1b1b1b;
  font: 700 13px/14px sans-serif;
  text-align: center;
}
.category small {
  color: var(--soft);
}
.hidden-items {
  margin: 0;
  padding: 10px 2px;
  color: var(--soft);
}
/* the breakers as they sit in the panel */
.breakers {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  margin-bottom: 8px;
}
.breaker {
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  min-width: 0;
  min-height: 48px;
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 8px;
  font-size: 0.875rem;
  line-height: 1.2;
  text-align: left;
}
.breaker b {
  flex: none;
  min-width: 1.4em;
}
.breaker span {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.breaker.feeds {
  border-color: var(--system);
  box-shadow: inset 0 0 0 2px var(--system);
}
.breaker[aria-pressed='true'] {
  color: var(--ink);
  border-color: var(--system);
  background: color-mix(in srgb, var(--system) 28%, transparent);
}
/* what the chosen breaker feeds */
.answer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}
.answer button {
  flex: none;
}
.panel .fed {
  color: var(--ink);
  margin: 0 0 4px;
  padding: 4px 2px;
  font-weight: 600;
}
.fed small {
  display: block;
  color: var(--soft);
  font-weight: 400;
}
/* the floors at one spot */
.levels-at {
  margin: 0 0 12px;
  padding: 0;
  list-style: none;
}
.levels-at li {
  display: flex;
  gap: 12px;
  padding: 8px 0;
  border-top: 1px solid var(--line);
}
.levels-at span {
  flex: none;
  width: 5em;
  color: var(--soft);
}
.levels-at small {
  display: block;
  color: var(--soft);
  font-size: 0.875em;
}
.names .air {
  padding: 4px 10px;
  border-radius: 14px;
  font-weight: 600;
  white-space: pre;
  font-variant-numeric: tabular-nums;
}
.live {
  position: absolute;
  top: 68px;
  left: 12px;
  z-index: 0; /* below the list of places */
  display: grid;
  gap: 8px;
  justify-items: start;
}
.outer[hidden] ~ .live {
  top: 12px;
}
.live > div {
  display: contents;
}
.live button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  font-size: 0.9375rem;
  border: 0;
  border-radius: 22px;
  background: var(--paper);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.3);
  white-space: nowrap;
}
.live .icon {
  width: 18px;
  height: 18px;
}
.live [aria-expanded='true'] .icon {
  rotate: 180deg;
}
.live i {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--running);
  animation: beat 1.8s ease-in-out infinite;
}
.live .alert i {
  background: #ffb020;
  animation: none;
}
.live .alert.now {
  background: #d92d20;
  color: #fff;
  font-weight: 600;
}
.live .alert.now i {
  background: #fff;
}
.live .alert.example {
  background: #1b1b1b;
}
/* the mark of a cue: red now, amber soon, plain when it is no trouble */
.cue {
  --face: #ffb020;
  --sign: #2b1d00;
}
.cue.now {
  --face: #d92d20;
  --sign: #fff;
}
.cue.info {
  --face: #fff;
  --sign: #37474f;
}
.cue.past {
  --face: #dfe4e7;
  --sign: #78868d;
}
i.cue {
  display: grid;
  flex: none;
  place-items: center;
  box-sizing: border-box;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--face);
  color: var(--sign);
  box-shadow: 0 1px 4px rgb(0 0 0 / 0.45);
}
i.cue .icon {
  width: 20px;
  height: 20px;
}
.names .pin {
  position: relative;
  display: flex;
  gap: 3px;
  min-width: 0;
  padding: 0 0 7px;
  border: 0;
  background: none;
}
/* its foot points to the spot */
.names .pin::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: calc(50% - 5px);
  border: 5px solid transparent;
  border-top: 7px solid #fff;
  border-bottom: 0;
  filter: drop-shadow(0 1px 1px rgb(0 0 0 / 0.4));
}
.pins [role='button'] {
  cursor: pointer;
  outline: none;
}
.pins circle {
  fill: var(--face);
  stroke: #0c2946;
  stroke-width: 0.1;
}
.pins path {
  fill: var(--sign);
}
.pins [role='button']:focus-visible circle {
  stroke: #fff;
  stroke-width: 0.3;
}
.cue-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 6px 0;
  border-top: 1px solid var(--line);
}
.cue-row:first-child {
  border-top: 0;
}
.cue-row .part {
  flex: 1;
  min-width: 0;
}
.cue-row .switch {
  border-left: 0;
}
.cues .example {
  width: 100%;
  margin-top: 8px;
}
@keyframes beat {
  50% {
    opacity: 0.35;
    scale: 0.7;
  }
}
/* an appliance that runs, on the plan */
.runs {
  pointer-events: none;
}
.runs rect {
  transform-box: fill-box;
  transform-origin: center;
  fill: none;
  stroke: var(--running);
  stroke-width: 0.18;
}
.runs .body {
  fill: color-mix(in srgb, var(--running) 45%, transparent);
  animation: beat-fill 1.8s ease-in-out infinite;
}
.runs .wave {
  animation: wave 1.8s linear infinite;
}
.runs .late {
  animation-delay: -0.9s;
}
@keyframes beat-fill {
  50% {
    fill-opacity: 0.45;
  }
}
@keyframes wave {
  to {
    transform: scale(1.8);
    opacity: 0;
  }
}
.runs .said {
  fill: #00695c;
  stroke: none;
}
.runs text {
  fill: #fff;
  font-weight: 600;
}
@media (prefers-reduced-motion: reduce) {
  .live i,
  .runs :is(.body, .wave) {
    animation: none;
  }
}
.outer small {
  color: var(--soft);
}
.spot path,
.spot circle {
  fill: none;
  stroke: #ffb300;
  stroke-width: 0.2;
}
.spot path {
  stroke-dasharray: 0.6 0.4;
  stroke-width: 0.1;
}
.spot rect {
  fill: transparent;
  cursor: crosshair;
}
/* the heat map */
.heat-map .set {
  margin-bottom: 12px;
}
.heat-map .set button {
  flex: 1;
  padding: 0 6px;
}
.ramp {
  height: 14px;
  border-radius: 7px;
}
.ends {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 0 8px;
  font-size: 0.875rem;
}
:is(.heat-map, .boards) table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
:is(.heat-map, .boards) :is(th, td) {
  height: 36px;
  padding: 0 0 0 8px;
  border-top: 1px solid var(--line);
  font-weight: 400;
  text-align: right;
}
:is(.heat-map, .boards) th:first-child {
  padding-left: 20px;
  text-indent: -20px;
  text-align: left;
}
.heat-map thead th {
  white-space: nowrap;
  color: var(--soft);
  font-size: 0.875rem;
}
.heat-map td:nth-child(2) {
  font-weight: 600;
}
.heat-map .swatch {
  box-shadow: 0 0 0 1px var(--line);
}
.names .degrees {
  border-left: 5px solid var(--system);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}
.names .degrees small {
  color: var(--soft);
}
.unplaced .swatch {
  box-sizing: border-box;
  border: 2px solid var(--system);
  background: none;
}
.names .tag {
  border-left: 5px solid var(--system);
  white-space: pre;
}
/* the names and temperatures of the rooms stay clear */
.faded > :not(.marks, .runs, .words),
.faded .sizes {
  opacity: 0.35;
}
.faded.heated > .drawing {
  opacity: 0.7;
}
.mark {
  stroke: var(--paper);
  stroke-width: 0.12;
}
g.mark {
  stroke: none;
}
.mark .plate {
  fill: #fbf7ec;
}
.mark .socket {
  fill: #d5cdb9;
}
.mark .slots {
  fill: none;
  stroke: #2b2a28;
  stroke-width: 0.05;
  stroke-linecap: round;
}
/* a pipe or duct */
.mark-line {
  fill: none;
  stroke-linejoin: round;
  opacity: 0.85;
}
/* takes taps but isn't seen */
.mark-tap {
  fill: transparent;
  pointer-events: all;
  cursor: pointer;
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
/* a wall is not to be taken for a cold room */
.heated .drawing .bp-wall,
.drawing.heated .bp-wall {
  fill: #0c2946;
}
/* the names must stand out from every color of the scale */
.heated .bp-text {
  stroke-width: 0.32;
}
.drawing .heat rect {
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
.drawing .bp-overhead {
  fill: none;
  stroke: var(--ink);
  stroke-width: 0.1;
  stroke-dasharray: 0.6 0.35;
}
.drawing .bp-pipe {
  fill: none;
  stroke: var(--soft);
  stroke-width: 0.14;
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
@container card (width < 600px) {
  /* five floors fit above an open panel on a small phone */
  .outer,
  .corner {
    top: 8px;
  }
  .corner {
    gap: 8px;
  }
  .live {
    top: 60px;
  }
  .outer[hidden] ~ .live {
    top: 8px;
  }
  .levels button {
    padding: 0 8px;
    font-size: 0.8125rem;
  }
  /* below the floors, on the side the house leaves free */
  .zoom {
    left: auto;
    right: 12px;
    bottom: 20px;
  }
}
`;var ng=({from:i,to:t},e)=>i&&t&&i>t?e>=i||e<=t:(!i||e>=i)&&(!t||e<=t);function ig(i,t,e){return!i||ng(i,t)&&(!i.switch||e(i.switch))}function Od(i,t,e){let n=new Map(i.structure.floors.flatMap(s=>s.rooms.map(r=>[r.id,{r,floor:s.id}])));return i.items.flatMap(s=>{let r=n.get(s.on),o=s.spots??s.paths?.map(([[c,h]])=>[c,h]);if(!r||!o?.length||!ig(s.show,t,e))return[];let[a,l]=r.r.rect;return[{...s,floor:s.level??r.floor,outdoor:r.r.kind==="outdoor",spots:o.map(([c,h])=>[a+c,l+h]),...s.paths&&{paths:s.paths.map(c=>c.map(([h,u,p])=>[a+h,l+u,p]))}}]})}var bs=i=>!i.outdoor&&!i.paths&&i.type!=="utility_box",An=i=>i.spots.map(([t,e])=>bs(i)?[t+(i.size?.width??0)/2,e+(i.size?.depth??0)/2]:[t,e]),sg=["spotlight","ceiling_light","string_lights","radio","scale"],Ud=({type:i,entities:t})=>sg.includes(i)||!!t?.length;function Kc(i,t){return t.filter(e=>e.floor===i.id&&Ud(e)).map(({id:e,spots:n,size:s})=>({id:e,at:n.map(([r,o])=>[r+(s?.width??0)/2,o+(s?.depth??0)/2])}))}function Fd(i,t){let e=i.rooms.filter(s=>s.kind==="room"&&s.name).map(s=>s.label??s.rect),n=([s,r,o,a])=>e.some(([l,c,h,u])=>Math.abs(s+o/2-l-h/2)<o/2+2&&Math.abs(r+a/2-c-u/2)<a/2+.9);return t.filter(s=>s.floor===i.id&&bs(s)&&!Ud(s)&&s.size?.width&&s.size.depth).filter(({size:s})=>(s.bottom??0)<1&&(s.height??1)>.1).flatMap(s=>{let{width:r,depth:o}=s.size;return s.spots.map(([a,l])=>{let c=[a,l,r,o];return{name:Math.min(r,o)<1.3||r*o<4||n(c)?"":s.name,rect:c}})})}var Ho=({type:i,style:t})=>i==="wire"||t==="in_wall";var Bd=[2.5,7],Er=["first","second"];function Xe(i,{outside:t}){return{z:i.z??(i.id==="second"?t.z2:0),ceiling:i.ceiling??t.z2-1}}function rg(i,t){let{W:e,T:n,recessX:s,hallY:r}=t,o=i.b-i.a,a=i.level==="second"?t.back2:t.back1;return{front:[i.a,-n,o,n],recess:[i.a,r-n,o,n],recess_side:[s-n,i.a,n,o],left:[-n,i.a,n,o],right:[e,i.a,n,o],back:[i.a,a,o,n]}[i.wall]}var og=2/3;function Xo(i,t,e=.04){let[n,s]=[i,t].map(a=>Math.max(1,Math.round(a/og))),[r,o]=[i/n,t/s];return Array.from({length:n*s},(a,l)=>{let[c,h]=[l%n*r,Math.floor(l/n)*o];return[c+e,c+r-e,h+e,h+o-e]})}var an={high:2.6,share:.56},ag=.25;function Xn({rect:[i,t,e,n],faces:s},r,o,a){let[l,c]=[s[0]==="+",s[1]==="x"],h=(c?t+n/2:i+e/2)+r[0],u=r[1]-r[0],[p,f]=l?[o,a]:[-a,-o],d=c?l?i+e:i:l?t+n:t;return c?[d+p,h,f-p,u]:[h,d+p,u,f-p]}var zd=({rect:i,faces:t})=>t[1]==="x"?{deep:i[2],half:i[3]/2}:{deep:i[3],half:i[2]/2};function jc(i){if(i.kind!=="fireplace"||!i.faces)return;let{deep:t,half:e}=zd(i);return Xn(i,[-e*an.share,e*an.share],ag-t,0)}function qo({rect:[i,t,e,n]},s){let r=Math.min(.2,e/2,n/2),o=(l,c)=>s.rooms.some(h=>h.kind==="room"&&on(h.rect,l,c));return[[o(i-.05,t+n/2),[i,t,r,n]],[o(i+e+.05,t+n/2),[i+e-r,t,r,n]],[o(i+e/2,t-.05),[i,t,e,r]],[o(i+e/2,t+n+.05),[i,t+n-r,e,r]]].filter(([l])=>l).map(([,l])=>l)}var Qc=i=>i.openings.filter(({rect:[t,e,n,s],open:r})=>!r&&i.openings.some(o=>o.open&&on(o.rect,t+n/2,e+s/2)));function Gd(i,t){let{outside:e,door_height:n=7}=t,{z:s,ceiling:r}=Xe(i,t),o=e.openings.filter(c=>c.level===i.id),a=new Map(i.openings.map(c=>[c.id,c.rect])),l=new Set([...o,...Qc(i)].map(c=>c.id));return[...o.flatMap(c=>{let h=s<0&&a.get(c.id)||rg(c,e);return h?[{rect:h,z0:c.z0-s,z1:c.z1-s,cased:c.kind==="door",block:s<0&&c.style==="glass_block"}]:[]}),...i.openings.filter(c=>!l.has(c.id)).map(({rect:c,kind:h,open:u,top:p=n})=>u?{rect:c,z0:0,z1:r}:h==="door"?{rect:c,z0:0,z1:p,cased:!0}:{rect:c,z0:Bd[0],z1:Bd[1]}),...i.built_in.filter(c=>jc(c)).map(c=>{let{deep:h,half:u}=zd(c),p=u*(an.share+.2);return{rect:Xn(c,[-p,p],-h,0),z0:0,z1:an.high+.1}})]}var on=([i,t,e,n],s,r)=>s>i&&s<i+e&&r>t&&r<t+n,Tr=([i,t,e,n],s)=>[i-s,t-s,e+2*s,n+2*s];function Jc(i,t){return t.reduce((e,[n,s])=>e.flatMap(([r,o])=>[[r,Math.min(o,n)],[Math.max(r,s),o]].filter(([a,l])=>l-a>1e-6)),i)}function Vd(i,t,e,n=0,s=[],r){let o=i.rooms.filter(v=>v.kind==="room"),a=i.rooms.filter(v=>v.kind==="inset"),l=[...[...o.map(v=>[v,i.wall]),...a.map(v=>[v,.2])].flatMap(([v,y])=>[v.rect,Tr(v.rect,y)]),...t.map(v=>v.rect),...s],c=v=>l.flatMap(y=>[y[v],y[v]+y[v+2]]).sort((y,M)=>y-M).filter((y,M,w)=>!M||y-w[M-1]>.004),[h,u]=[c(0),c(1)],p=(v,y)=>[...o,...a].some(M=>on(Tr(M.rect,i.wall),v,y)),f=(v,y)=>[...o,...a].some(M=>on(M.rect,v,y)),d=(v,y)=>{if(!p(v,y)||f(v,y)&&!a.some(T=>on(Tr(T.rect,.2),v,y)&&!on(T.rect,v,y)))return 0;if(!r)return e;let[M,w]=r.viewer.map(T=>-T*i.wall);return!p(v+M,y)||!p(v,y+w)?e:Math.min(e,r.low)},_=(v,y)=>{let M=a.find(x=>on(x.rect,v,y));if(M)return{room:M.id};let w=a.some(x=>on(Tr(x.rect,.2),v,y))?void 0:o.find(x=>on(x.rect,v,y));if(w)return{room:w.id};if(!p(v,y))return;let T=t.filter(x=>on(x.rect,v,y)).map(x=>[x.z0,x.z1]);return{solid:Jc([[-n,d(v,y)]],T),top:d(v,y),hole:t.findIndex(x=>on(x.rect,v,y))}},g=h.slice(1).map((v,y)=>u.slice(1).map((M,w)=>_((h[y]+v)/2,(u[w]+M)/2))),m={rooms:new Map,outer:[],reveals:t.map(()=>({sides:[],flats:[]})),thresholds:[],cut:[],ends:[],joints:[],topAt:d};for(let v of[...o,...a])m.rooms.set(v.id,{floor:[],walls:[]});return g.forEach((v,y)=>v.forEach((M,w)=>{if(!M)return;let[T,x,S,P]=[h[y],h[y+1],u[w],u[w+1]],I=[T,S,x-T,P-S];if("room"in M){s.some(W=>on(W,(T+x)/2,(S+P)/2))||m.rooms.get(M.room).floor.push({rect:I,z:0});return}for(let[W,k]of M.solid)k>=M.top?m.cut.push({rect:I,z:k}):k===0?m.thresholds.push({rect:I,z:0}):m.reveals[M.hole].flats.push({rect:I,z:k}),W>-n&&m.reveals[M.hole].flats.push({rect:I,z:W});(!M.solid.some(([W,k])=>W<=0&&k>=0)||!n&&!M.solid.some(([W])=>W<=0))&&m.thresholds.push({rect:I,z:0});let B=[[g[y-1]?.[w],[T,P],[T,S],-1,0],[g[y+1]?.[w],[x,S],[x,P],1,0],[g[y]?.[w-1],[T,S],[x,S],0,-1],[g[y]?.[w+1],[x,P],[T,P],0,1]];for(let[W,k,A,O,z]of B){let G=W&&"solid"in W?Jc(M.solid,W.solid):M.solid;if(!G.length)continue;let J=W?"room"in W?m.rooms.get(W.room).walls:m.reveals[W.hole]?.sides:m.outer;for(let[Y,Q]of G){if(W&&"solid"in W&&Q>W.top){let[yt,Dt]=[(k[0]+A[0])/2+O*.02,(k[1]+A[1])/2+z*.02];([-1,1].some(bt=>!p(yt+bt*i.wall,Dt)||!p(yt,Dt+bt*i.wall))?m.ends:m.joints).push({a:k,b:A,nx:O,ny:z,z0:Math.max(Y,W.top),z1:Q}),Y<W.top&&J?.push({a:k,b:A,nx:O,ny:z,z0:Y,z1:W.top});continue}let ft=W&&"room"in W?Math.max(0,Y):Y;Q>ft&&J?.push({a:k,b:A,nx:O,ny:z,z0:ft,z1:Q})}}})),m}var lg=.083,Rn={wide:.125,high:.82};function Yo({rect:[i,t,e,n],toward:s,steps:r,bottom:o},a){let l=r-1,c=s[1]==="x"?e:n,h=o??{rise:a/r,run:c/l},[u,p]=[(a-h.rise)/l,(c-h.run)/(l-1)];return Array.from({length:l},(f,d)=>{let _=d?p:h.run,g=d?h.run+(d-1)*p:0,m=s[0]==="+"?g:c-g-_;return{rect:s[1]==="x"?[i+m,t,_,n]:[i,t+m,e,_],top:h.rise+d*u}})}function Hd(i,t,e){let n=i.toward[1]==="x"?0:1,s=1-n,r=y=>{let M=[...y];return M[s]+=Rn.wide,M[s+2]-=2*Rn.wide,M},o=t.map(({rect:y,top:M},w)=>({rect:r(y),z0:w?M-lg:0,z1:M})),[a,l]=[t[1],t[2]];if(!l)return{boards:o,stringers:[]};let c=i.toward[0]==="+"?1:-1,h=a.rect[n+2],u=(l.top-a.top)/h,p=c>0?a.rect[n]:a.rect[n]+h,f=Math.min((t.length-1)*h,(e-a.top)/u),d=a.top-(Rn.high-.02),_=(y,M,w)=>n?[M,y,w]:[y,M,w],[g,m]=[i.rect[s],i.rect[s]+i.rect[s+2]],v=[g+Rn.wide/2,m-Rn.wide/2].map(y=>({a:_(p,y,d),b:_(p+c*f,y,d+f*u)}));return{boards:o,stringers:v}}function Wd(i,{flights:t=[]}){return t.filter(e=>e.to===i.id).flatMap(({rect:[e,n,s,r]})=>i.stairs.flatMap(({rect:[o,a,l,c]})=>{let[h,u,p,f]=[Math.max(e,o),Math.min(e+s,o+l),Math.max(n,a),Math.min(n+r,a+c)];return u>h&&f>p?[[h,p,u-h,f-p]]:[]}))}var Wn=(i,t,e)=>{let n=e.filter(s=>s.type===i);return n.find(s=>s.on===t)??n.find(s=>s.on==="rooms")},$c=(i,t)=>i?.size&&t.every(e=>Number.isFinite(i.size[e]))?i.size:void 0,kd=["base_height","base_depth","shoe_height","shoe_depth","casing_width","casing_head","casing_depth"],cg=(i,t)=>{let e=i.rooms.filter(n=>on(n.rect,...t));return e.find(n=>n.kind==="inset")??e.find(n=>n.kind==="room")};function Xd(i,{rect:t}){let e=t[2]>t[3]?1:0,n=e?0:1,s=t[n]+t[n+2]/2;return[-1,1].flatMap(r=>{let o=r<0?t[e]:t[e]+t[e+2],a=cg(i,e?[s,o+r*.05]:[o+r*.05,s]);return a?[{room:a,k:e,at:o,way:r}]:[]})}var th=(i,t)=>Xd(i,t)[0]?.room.id,Wo=.03;function qd(i,t,e,n,s,r){let o=[],a=new Map,l=(u,p,f)=>`${u} ${p} ${f.toFixed(2)}`,c=({room:u,type:p,k:f,at:d,way:_},g,m,v,y,M)=>{if(v-m<.01)return;let w=Math.min(d,d+_*g);o.push({room:u,type:p,rect:f?[m,w,v-m,g]:[w,m,g,v-m],z0:y,z1:M})},h=r??Math.max(0,...t.cut.map(u=>u.z));for(let u of e)if(u.cased)for(let{room:p,k:f,at:d,way:_}of Xd(i,u)){let g=$c(Wn("trim",p.id,s),kd);if(!g)continue;let m=f?0:1,[v,y]=[u.rect[m],u.rect[m]+u.rect[m+2]],[M,w]=[p.rect[m],p.rect[m]+p.rect[m+2]],[T,x]=[Math.max(M,v-g.casing_width),Math.min(w,y+g.casing_width)],S={room:p.id,type:"trim",k:f,at:d,way:_},P=d-_*.02,I=Math.max(...[v-.02,y+.02].map(k=>f?t.topAt(k,P):t.topAt(P,k))),B=Math.min(u.z1,I-Wo);c(S,g.casing_depth,T,v,0,B),c(S,g.casing_depth,y,x,0,B),I>u.z1&&c(S,g.casing_depth,T,x,u.z1,u.z1+g.casing_head);let W=l(p.id,f,d);a.set(W,[...a.get(W)??[],[T,x]])}for(let[u,{walls:p}]of t.rooms){let f=$c(Wn("trim",u,s),kd),d=$c(Wn("crown",u,s),["height","depth"]);for(let{a:_,b:g,nx:m,ny:v,z0:y,z1:M}of p){let w=m?0:1,T=w?0:1,[x,S]=[Math.min(_[T],g[T]),Math.max(_[T],g[T])],P={room:u,k:w,at:_[w],way:m+v};d&&M>=h&&c({...P,type:"crown"},d.depth,x-d.depth,S+d.depth,h-d.height,h-Wo);let I=[(_[0]+g[0])/2+m*.05,(_[1]+g[1])/2+v*.05];if(!(!f||y>0||n.some(B=>on(B,...I))))for(let[B,W]of Jc([[x,S]],a.get(l(u,w,_[w]))??[]))for(let[k,A]of[[f.base_depth,f.base_height],[f.base_depth+f.shoe_depth,f.shoe_height]])c({...P,type:"trim"},k,B===x?x-k:B,W===S?S+k:W,0,A)}}return o}var eh=i=>i.replace(/ floor$/i,"").replace(/^(first|second|third)$/i,t=>({first:"1st",second:"2nd",third:"3rd"})[t.toLowerCase()]),hg=([i,t,e,n],s)=>[[i-s,t+n/2],[i+e+s,t+n/2],[i+e/2,t-s],[i+e/2,t+n+s]];function Yd(i,t,e,n){if(e<1)return!1;let[s,r]=[t[0]+t[2]/2,t[1]+t[3]/2];return n.some(o=>Math.abs(o.top-e)<.15&&on(Tr(o.rect,.1),s,r))?!1:!hg(t,.3).some(([o,a])=>i.topAt(o,a)>e)}function nh({areas:i={}},{entities:t={},devices:e={}},n){let s=new Map;for(let[r,o]of Object.entries(t)){if(!o||!r.startsWith(`${n}.`))continue;let a=o.area_id??(o.device_id?e[o.device_id]?.area_id:void 0);a&&s.set(a,[...s.get(a)??[],r])}return new Map(Object.entries(i).map(([r,o])=>[r,s.get(o)??[]]))}function ug(i,t){let{add:e={},ignore:n=[]}=i.lights??{},s=nh(i,t,"light");for(let[r,o]of Object.entries(e))s.set(r,[...s.get(r)??[],...o]);return new Map([...s].map(([r,o])=>[r,[...new Set(o)].filter(a=>!n.includes(a))]))}var qi=({level:i,accent:t})=>(.35+.65*Math.sqrt(i))*(t?.08:1),dg=[255,190,120];function Zd(i){let t=0,e=0,n=[0,0,0];for(let s of i){if(s?.state!=="on")continue;let{brightness:r,rgb_color:o}=s.attributes??{},a=typeof r=="number"?Math.min(1,Math.max(.01,r/255)):1,l=Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)?o:dg;t=Math.max(t,a),e+=a,l.forEach((c,h)=>n[h]+=c*a)}return e?{level:t,color:n.map(s=>Math.round(s/e))}:void 0}function fg(i,t,e=[]){let n=o=>Zd(i.filter(a=>e.includes(a)===o).map(a=>t[a])),s=n(!1);if(s)return s;let r=n(!0);return r&&{...r,accent:!0}}function pg(i,t,e){let n=(i.a+i.b)/2,s=.5,o={front:[n,s],recess:[n,t.hallY+s],recess_side:[t.recessX+s,n],left:[s,n],right:[t.W-s,n],back:[n,(i.level==="second"?t.back2:t.back1)-s]}[i.wall];if(!o)return;let a;for(let l of e.find(c=>c.id===i.level)?.rooms??[]){if(l.kind!=="room")continue;let[c,h,u,p]=l.rect,f=Math.hypot(Math.max(c-o[0],0,o[0]-c-u),Math.max(h-o[1],0,o[1]-h-p));(!a||f<a.far)&&(a={id:l.id,far:f})}return a?.id}var Ms={rooms:new Map,windows:new Map,lamps:new Map};function Kd(i,t){return new Map(i.flatMap(({id:e,entities:n})=>{let s=Zd((n??[]).map(r=>t[r]));return s?[[e,s]]:[]}))}var Zo=class{rooms;links;lights=new Map;entities;devices;constructor(t){let{outside:e,floors:n}=t.structure;this.links=t.links??{},this.rooms=e.openings.flatMap(s=>{let r=pg(s,e,n);return r?[[s.id,r]]:[]})}now({entities:t,devices:e,states:n}){(!this.lights.size||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.lights=ug(this.links,{entities:t,devices:e}));let s=new Map;for(let[o,a]of this.lights){let l=fg(a,n,this.links.lights?.accent);l&&s.set(o,l)}let r=new Map(this.rooms.flatMap(([o,a])=>s.has(a)?[[o,s.get(a)]]:[]));return{rooms:s,windows:r}}lightsIn(t,e){return(this.lights.get(t)??[]).filter(n=>e[n]&&!this.entities?.[n]?.hidden).map(n=>{let{state:s,attributes:r}=e[n],o=s==="on"||s==="off";return{id:n,name:String(r?.friendly_name??n),on:s==="on",works:o}})}};var mg=[{deviceClass:"temperature",areaSetting:"temperature_entity_id",name:"temperature",write:(i,t)=>`${Ko(i)}${t.startsWith("\xB0")?"":" "}${t}`},{deviceClass:"humidity",areaSetting:"humidity_entity_id",name:"humidity",write:(i,t)=>`${Ko(i)}${t}`}],Ko=i=>String(Math.round(i)||0).replace("-","\u2212"),ih=i=>`${Math.round(i)>0?"+":""}${Ko(i)}\xB0`;function $d(i){let t=i.flatMap(n=>{let s=n?.state.trim()?Number(n.state):NaN;return Number.isFinite(s)?[{value:s,unit:String(n.attributes?.unit_of_measurement??"")}]:[]}),e=t.filter(n=>n.unit===t[0].unit);return e.length?{value:e.reduce((n,s)=>n+s.value,0)/e.length,unit:e[0].unit}:void 0}var $o=class{constructor(t){this.links=t;let e=(t.readings?.places??[]).flatMap(({id:n,area:s})=>s?[[n,s]]:[]);this.areas={...t.areas,...Object.fromEntries(e)}}links;areas;sensors;entities;devices;now({entities:t={},devices:e={},areas:n={},states:s}){(!this.sensors||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.sensors=this.find({entities:t,devices:e}));let r=new Map;for(let[o,a]of this.sensors){let l=mg.flatMap(c=>{let h=c.areaSetting&&n[this.areas[o]]?.[c.areaSetting],u=h&&$d([s[h]])||$d(a.map(p=>s[p]).filter(p=>p?.attributes?.device_class===c.deviceClass));return u?[{name:c.name,...u,text:c.write(u.value,u.unit),write:p=>c.write(p,u.unit)}]:[]});l.length&&r.set(o,l)}return r}find(t){let{add:e={},ignore:n=[]}=this.links.readings??{},s=nh({areas:this.areas},t,"sensor");for(let[r,o]of s){let a=o.filter(l=>{let c=t.entities?.[l];return!c?.hidden&&!c?.entity_category&&!n.includes(l)});s.set(r,a)}for(let[r,o]of Object.entries(e))s.set(r,[...new Set([...s.get(r)??[],...o])]);return s}},qn="outdoors";function Jo(i,t,e){let n=new Set(t.flatMap(s=>s.rooms.map(r=>r.id)));return(i.readings?.places??[]).flatMap(s=>{let r=e.get(s.id);return r&&!n.has(s.id)?[{place:s,readings:r}]:[]})}function Jd(i){return Object.entries(i).flatMap(([t,e])=>{let n=e&&t.startsWith("climate.")?gg[e.state]:void 0;if(!n)return[];let{temperature:s,target_temp_low:r,target_temp_high:o,temperature_unit:a="\xB0F",hvac_action:l}=e.attributes??{},c=typeof s=="number"?[s]:[r,o].filter(h=>typeof h=="number");return c.length?[{text:`${n} set to ${c.map(h=>Ko(h)).join(" to ")}${a}`,running:["heating","cooling","preheating","drying"].includes(String(l))}]:[]})}var gg={heat:"Heat",cool:"Cooling",heat_cool:"Heat and cooling",auto:"Heat and cooling"};var jo=i=>i==="on",Cn=[{id:"smoke",name:"Smoke and gas",level:"now",icon:"fire",classes:["smoke","carbon_monoxide","gas"],domains:["binary_sensor"],holds:jo,on:!0,one:"Smoke or gas",many:"smoke or gas alarms",calm:"Clear"},{id:"leak",name:"Water leaks",level:"now",icon:"water",classes:["moisture"],domains:["binary_sensor"],holds:jo,on:!0,one:"Water leak",many:"water leaks",calm:"Dry"},{id:"battery",name:"Low batteries",level:"soon",icon:"battery",classes:["battery"],domains:["binary_sensor","sensor"],holds:i=>jo(i)||i.trim()!==""&&Number(i)<=20,on:!0,one:"Low battery",many:"low batteries",calm:"None low"},{id:"presence",name:"People, last 30 minutes",level:"info",icon:"person",classes:["occupancy","presence","motion"],domains:["binary_sensor"],except:/pet_detection|cell_motion|motion_alarm|vehicle|tamper/,holds:jo,minutes:30,on:!0,one:"Someone",many:"rooms with someone",calm:"Nobody seen"}],sh=i=>!!i&&i.state!=="unavailable"&&i.state!=="unknown",Qo=class{constructor(t,e){this.house=t;let{links:n={},structure:s}=t,{floors:r}=s;for(let o of r)for(let{id:a,name:l,rect:c}of o.rooms)this.spots.set(a,{id:a,name:l||o.name,floor:o.id,at:xg(c)});for(let{id:o,name:a,above:l}of n.readings?.places??[]){let c=r.find(u=>u.id===o)??r.find(u=>u.id===l),h=r.find(u=>(u.z??0)>=0)??r[0];c?this.spots.set(o,{id:o,name:a,floor:c.id,at:_g(c),...c.id===o?{}:{off:"above"}}):o===qn?this.spots.set(o,{id:o,name:a,floor:h.id,at:[s.outside.W+3,2],off:"outside"}):this.spots.set(o,{id:o,name:a})}for(let o of e)this.spots.set(o.id,{id:o.id,name:o.name,floor:o.floor,at:An(o)[0]});for(let{id:o,area:a}of n.readings?.places??[])a&&this.areas.set(a,o);for(let[o,a]of Object.entries(n.areas??{}))this.areas.has(a)||this.areas.set(a,o);for(let[o,a]of Object.entries(n.cues?.add??{}))for(let l of a)this.added.set(l,o)}house;spots=new Map;areas=new Map;added=new Map;found;seen=new Map;lasted=new Set;entities;devices;looked=0;get lasting(){return Cn.flatMap(t=>t.minutes?(this.found?.get(t.id)??[]).map(({id:e})=>e):[])}learn(t,e=Date.now()){for(let[n,s=[]]of Object.entries(t))s.forEach(({s:r},o)=>{if(r!=="on")return;let a=s[o+1];this.see(n,a?(a.lc??a.lu)*1e3:e)})}see(t,e){this.seen.set(t,Math.max(e,this.seen.get(t)??0))}now({entities:t={},devices:e={},states:n},s=Date.now()){return(!this.found||t!==this.entities||e!==this.devices||Math.abs(s-this.looked)>6e4)&&([this.entities,this.devices,this.looked]=[t,e,s],this.found=this.find({entities:t,devices:e},n)),Cn.map(r=>{let o=this.found.get(r.id),a=new Map;for(let{id:f,spot:d}of o){let _=n[f],g;if(sh(_)&&r.holds(_.state))g=0,r.minutes&&(this.lasted.add(f),this.see(f,s));else if(r.minutes){this.lasted.delete(f)&&_?.last_changed&&this.see(f,Math.min(s,Date.parse(_.last_changed)||s));let v=(s-(this.seen.get(f)??-1/0))/6e4;v<=r.minutes&&(g=Math.max(1,Math.floor(v)))}let m=a.get(d.id);g!==void 0&&(!m||g<m.ago)&&a.set(d.id,{kind:r,spot:d,ago:g})}let l=new Set(o.filter(({id:f})=>sh(n[f])).map(({spot:f})=>f.id)),c=f=>this.spots.get(f)?.name??"",h=[...new Set(o.filter(({spot:f})=>!l.has(f.id)).map(({spot:f})=>f.name))],u=this.house.structure.floors.flatMap(f=>l.has(f.id)?[]:f.rooms),p=this.house.links?.areas??{};return{kind:r,cues:[...a.values()].sort((f,d)=>f.ago-d.ago||f.spot.name.localeCompare(d.spot.name)),working:o.filter(({id:f})=>sh(n[f])).length,silent:h,blind:r.minutes?u.filter(f=>f.kind==="room"&&p[f.id]&&!l.has(f.id)).map(f=>c(f.id)):[]}})}find({entities:t={},devices:e={}},n){let s=new Set(this.house.links?.cues?.ignore),r=new Map(Cn.map(o=>[o.id,[]]));for(let[o,a]of Object.entries(n)){if(s.has(o))continue;let l=Cn.find(p=>p.classes.includes(String(a?.attributes?.device_class))&&p.domains.includes(o.slice(0,o.indexOf(".")))&&!p.except?.test(o));if(!l)continue;let c=t[o],h=c?.area_id??(c?.device_id?e[c.device_id]?.area_id:void 0),u=this.spots.get(this.added.get(o)??(h&&this.areas.get(h))??"");l.level!=="now"&&(!u||c?.hidden&&!this.added.has(o))||r.get(l.id).push({id:o,spot:u??{id:o,name:String(a?.attributes?.friendly_name??o)}})}return r}examples(){let t=l=>Cn.find(c=>c.id===l),{floors:e}=this.house.structure,n=e.find(l=>(l.z??0)>=0)??e[0],s=([,,l,c])=>l*c,r=n.rooms.filter(l=>l.kind==="room"&&l.name).sort((l,c)=>s(c.rect)-s(l.rect))[0],o=r&&this.spots.get(r.id),a=this.found?.get("leak")?.find(({spot:l})=>l.at)?.spot??o;return[...o?[{kind:t("smoke"),spot:o,ago:0,example:!0}]:[],...a?[{kind:t("leak"),spot:a,ago:0,example:!0}]:[]]}},xg=([i,t,e,n])=>[i+e/2,t+n/2];function _g({rooms:i}){let t=i.filter(o=>o.kind==="room").map(o=>o.rect),[e,n]=[0,1].map(o=>Math.min(...t.map(a=>a[o]))),[s,r]=[0,1].map(o=>Math.max(...t.map(a=>a[o]+a[o+2])));return[(e+s)/2,(n+r)/2]}var jd=({ago:i})=>i?`${i} min ago`:"now";function Qd(i){return["now","soon"].flatMap(t=>{let e=i.filter(n=>n.kind.level===t);return Cn.flatMap(n=>{let s=e.filter(r=>r.kind===n);return s.length?[{level:t,text:s.length>1?`${s.length} ${n.many}`:`${n.one}: ${s[0].spot.name}`}]:[]})})}function tf({kind:i,cues:t,working:e,silent:n,blind:s}){let r=t.map(a=>i.minutes?`${a.spot.name} ${jd(a)}`:a.spot.name).join(", "),o=!e&&!n.length;return[r||(o?"No sensor yet. A new one shows by itself.":e?i.calm:""),s.length?`Not known: ${[...new Set(s)].join(", ")}`:"",!i.minutes&&n.length?`Not reporting: ${n.join(", ")}`:""].filter(Boolean)}function ef(i){let t=new Map;for(let n of i){if(!n.spot.at)continue;let s=t.get(n.spot.id)??{spot:n.spot,cues:[]};s.cues.push(n),t.set(n.spot.id,s)}let e=n=>Math.min(...n.cues.map(s=>["now","soon","info"].indexOf(s.kind.level)));return[...t.values()].sort((n,s)=>e(n)-e(s))}var ta=({spot:i,cues:t})=>`${i.name}: ${t.map(e=>e.kind.one.toLowerCase()+(e.kind.minutes?` ${jd(e)}`:"")+(e.example?", an example":"")).join(", ")}`;var nf={rotate:"M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z",systems:"M22,14H20V16H14V13H16V11H14V6A2,2 0 0,0 12,4H4V2H2V10H4V8H10V11H8V13H10V18A2,2 0 0,0 12,20H20V22H22",sky:"M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",heat:"M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",floors:"M12,16L19.36,10.27L21,9L12,2L3,9L4.63,10.27M12,18.54L4.62,12.81L3,14.07L12,21.07L21,14.07L19.37,12.8L12,18.54Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",down:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",back:"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",bell:"M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z",fire:"M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",water:"M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",battery:"M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z",person:"M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"},sf=i=>nf[i];function oi(i){let t="http://www.w3.org/2000/svg",e=document.createElementNS(t,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("class","icon"),e.setAttribute("aria-hidden","true");let n=document.createElementNS(t,"path");return n.setAttribute("d",nf[i]),e.append(n),e}var Oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ui={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Kf=0,Zh=1,$f=2;var ls=1,Jf=2,ar=3,Fi=0,$e=1,we=2,cs=0,lr=1,hs=2,Kh=3,$h=4,jf=5;var us=100,Qf=101,tp=102,ep=103,np=104,ip=200,sp=201,rp=202,op=203,Jh=204,jh=205,ap=206,lp=207,cp=208,hp=209,up=210,dp=211,fp=212,pp=213,mp=214,za=0,Ga=1,Va=2,Vs=3,Ha=4,Wa=5,Xa=6,qa=7,wl=0,gp=1,xp=2,ti=0,Qh=1,tu=2,eu=3,mo=4,nu=5,iu=6,go=7;var su=300,xi=301,Bi=302,xo=303,_o=304,Ri=1e3,Kn=1001,Ya=1002,Pe=1003,Tl=1004;var ru=1005;var hn=1006,_p=1007;var ds=1008;var fn=1009,ou=1010,au=1011,cr=1012,El=1013,Bn=1014,pn=1015,kn=1016,Al=1017,Rl=1018,fs=1020,lu=35902,cu=35899,hu=1021,uu=1022,zn=1023,Jn=1026,ei=1027,du=1028,Cl=1029,ki=1030,Pl=1031;var Il=1033,yo=33776,vo=33777,bo=33778,Mo=33779,Ll=35840,Nl=35841,Dl=35842,Ol=35843,Ul=36196,Fl=37492,Bl=37496,kl=37488,zl=37489,So=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Kl=37815,$l=37816,Jl=37817,jl=37818,Ql=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,oc=36284,wo=36285,ac=36286;var kr=2300,Za=2301,Ba=2302,Nh=2303,Dh=2400,Oh=2401,Uh=2402;var yp=3200;var To=0,vp=1,_i="",ke="srgb",zr="srgb-linear",Gr="linear",ye="srgb";var ka=7680;var bp=519,Mp=512,Sp=513,wp=514,fu=515,Tp=516,Ep=517,pu=518,mu=519,gu=35044;var xu="300 es",Sn=2e3,Hs=2001;function yg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vg.Float16Array=Float16Array);function bg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){let i=Vr("canvas");return i.style.display="block",i}var rf={},Ws=null;function Hr(...i){let t="THREE."+i.shift();Ws?Ws("log",t,...i):console.log(t,...i)}function Rp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Rp(i);let t="THREE."+i.shift();if(Ws)Ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function $t(...i){i=Rp(i);let t="THREE."+i.shift();if(Ws)Ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $n(...i){let t=i.join(" ");t in rf||(rf[t]=!0,Jt(...i))}function Cp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pp={[za]:za,[Va]:Xa,[Ha]:Ha,[Vs]:Wa,[Ga]:Ga,[Xa]:Va,[qa]:qa,[Wa]:Vs},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=1234567,zs=Math.PI/180,Qi=180/Math.PI;function yi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function _u(i,t){return(i%t+t)%t}function Mg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Sg(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function wg(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function Tg(i,t=1){return t-Math.abs(_u(i,t*2)-t)}function Eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ag(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Cg(i,t){return i+Math.random()*(t-i)}function Pg(i){return i*(.5-Math.random())}function Ig(i){i!==void 0&&(of=i);let t=of+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lg(i){return i*zs}function Ng(i){return i*Qi}function Dg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Og(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Eo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ug(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function vu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Re={DEG2RAD:zs,RAD2DEG:Qi,generateUUID:yi,clamp:re,euclideanModulo:_u,mapLinear:Mg,inverseLerp:Sg,lerp:Ur,damp:wg,pingpong:Tg,smoothstep:Eg,smootherstep:Ag,randInt:Rg,randFloat:Cg,randFloatSpread:Pg,seededRandom:Ig,degToRad:Lg,radToDeg:Ng,isPowerOfTwo:Dg,ceilPowerOfTwo:Og,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:Ug,normalize:vu,denormalize:yu},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],p=r[o+0],f=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||l!==p||c!==f||h!==d){let g=l*p+c*f+h*d+u*_;g<0&&(p=-p,f=-f,d=-d,_=-_,g=-g);let m=1-a;if(g<.9995){let v=Math.acos(g),y=Math.sin(v);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y,l=l*m+p*a,c=c*m+f*a,h=h*m+d*a,u=u*m+_*a}else{l=l*m+p*a,c=c*m+f*a,h=h*m+d*a,u=u*m+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return t[e]=a*d+h*u+l*f-c*p,t[e+1]=l*d+h*p+c*u-a*f,t[e+2]=c*d+h*f+a*p-l*u,t[e+3]=h*d-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),p=l(n/2),f=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(af.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(af.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rh=new N,af=new Ne,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],_=s[0],g=s[3],m=s[6],v=s[1],y=s[4],M=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*_+a*v+l*w,r[3]=o*g+a*y+l*T,r[6]=o*m+a*M+l*x,r[1]=c*_+h*v+u*w,r[4]=c*g+h*y+u*T,r[7]=c*m+h*M+u*x,r[2]=p*_+f*v+d*w,r[5]=p*g+f*y+d*T,r[8]=p*m+f*M+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=e*u+n*p+s*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},oh=new ne,lf=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cf=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fg(){let i={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ye&&(s.r=di(s.r),s.g=di(s.g),s.b=di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ye&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_i?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:lf,fromXYZ:cf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var fe=Fg();function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ss===void 0&&(Ss=Vr("canvas")),Ss.width=t.width,Ss.height=t.height;let s=Ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bg=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=yi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ah(s[o].image)):r.push(ah(s[o]))}else r=ah(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ah(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var kg=0,lh=new N,un=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Kn,s=Kn,r=hn,o=ds,a=zn,l=fn,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=yi(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==su)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ri:t.x=t.x-Math.floor(t.x);break;case Kn:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ri:t.y=t.y-Math.floor(t.y);break;case Kn:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=su;un.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,w=(m+1)/2,T=(h+p)/4,x=(u+_)/4,S=(d+g)/4;return y>M&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=x/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-d)*(g-d)+(u-_)*(u-_)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(g-d)/v,this.y=(u-_)/v,this.z=(p-h)/v,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$a=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends $a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ja=class extends un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ce=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,p,f,d,_,g)}set(t,e,n,s,r,o,a,l,c,h,u,p,f,d,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=d,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ws.setFromMatrixColumn(t,0).length(),r=1/ws.setFromMatrixColumn(t,1).length(),o=1/ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,d=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+d*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=d+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,d=c*h,_=c*u;e[0]=p+_*a,e[4]=d*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-d,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,d=c*h,_=c*u;e[0]=p-_*a,e[4]=-o*u,e[8]=d+f*a,e[1]=f+d*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,d=a*h,_=a*u;e[0]=l*h,e[4]=d*c-f,e[8]=p*c+_,e[1]=l*u,e[5]=_*c+p,e[9]=f*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-p*u,e[8]=d*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+d,e[10]=p-_*u}else if(t.order==="XZY"){let p=o*l,f=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+_,e[5]=o*h,e[9]=f*u-d,e[2]=d*u-f,e[6]=a*h,e[10]=_*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zg,t,Gg)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),wi.crossVectors(n,gn),wi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),wi.crossVectors(n,gn)),wi.normalize(),ea.crossVectors(gn,wi),s[0]=wi.x,s[4]=ea.x,s[8]=gn.x,s[1]=wi.y,s[5]=ea.y,s[9]=gn.y,s[2]=wi.z,s[6]=ea.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],_=n[6],g=n[10],m=n[14],v=n[3],y=n[7],M=n[11],w=n[15],T=s[0],x=s[4],S=s[8],P=s[12],I=s[1],B=s[5],W=s[9],k=s[13],A=s[2],O=s[6],z=s[10],G=s[14],J=s[3],Y=s[7],Q=s[11],ft=s[15];return r[0]=o*T+a*I+l*A+c*J,r[4]=o*x+a*B+l*O+c*Y,r[8]=o*S+a*W+l*z+c*Q,r[12]=o*P+a*k+l*G+c*ft,r[1]=h*T+u*I+p*A+f*J,r[5]=h*x+u*B+p*O+f*Y,r[9]=h*S+u*W+p*z+f*Q,r[13]=h*P+u*k+p*G+f*ft,r[2]=d*T+_*I+g*A+m*J,r[6]=d*x+_*B+g*O+m*Y,r[10]=d*S+_*W+g*z+m*Q,r[14]=d*P+_*k+g*G+m*ft,r[3]=v*T+y*I+M*A+w*J,r[7]=v*x+y*B+M*O+w*Y,r[11]=v*S+y*W+M*z+w*Q,r[15]=v*P+y*k+M*G+w*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],d=t[3],_=t[7],g=t[11],m=t[15],v=l*f-c*p,y=a*f-c*u,M=a*p-l*u,w=o*f-c*h,T=o*p-l*h,x=o*u-a*h;return e*(_*v-g*y+m*M)-n*(d*v-g*w+m*T)+s*(d*y-_*w+m*x)-r*(d*M-_*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],d=t[12],_=t[13],g=t[14],m=t[15],v=e*a-n*o,y=e*l-s*o,M=e*c-r*o,w=n*l-s*a,T=n*c-r*a,x=s*c-r*l,S=h*_-u*d,P=h*g-p*d,I=h*m-f*d,B=u*g-p*_,W=u*m-f*_,k=p*m-f*g,A=v*k-y*W+M*B+w*I-T*P+x*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/A;return t[0]=(a*k-l*W+c*B)*O,t[1]=(s*W-n*k-r*B)*O,t[2]=(_*x-g*T+m*w)*O,t[3]=(p*T-u*x-f*w)*O,t[4]=(l*I-o*k-c*P)*O,t[5]=(e*k-s*I+r*P)*O,t[6]=(g*M-d*x-m*y)*O,t[7]=(h*x-p*M+f*y)*O,t[8]=(o*W-a*I+c*S)*O,t[9]=(n*I-e*W-r*S)*O,t[10]=(d*T-_*M+m*v)*O,t[11]=(u*M-h*T-f*v)*O,t[12]=(a*P-o*B-l*S)*O,t[13]=(e*B-n*P+s*S)*O,t[14]=(_*y-d*w-g*v)*O,t[15]=(h*w-u*y+p*v)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,_=o*h,g=o*u,m=a*u,v=l*c,y=l*h,M=l*u,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+M)*w,s[2]=(d-y)*w,s[3]=0,s[4]=(f-M)*T,s[5]=(1-(p+m))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(d+y)*x,s[9]=(g-v)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ws.set(s[0],s[1],s[2]).length(),a=ws.set(s[4],s[5],s[6]).length(),l=ws.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Pn.copy(this);let c=1/o,h=1/a,u=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,e.setFromRotationMatrix(Pn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===Sn)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hs)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Sn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===Sn)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hs)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ws=new N,Pn=new ce,zg=new N(0,0,0),Gg=new N(1,1,1),wi=new N,ea=new N,gn=new N,hf=new ce,uf=new Ne,jn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jn.DEFAULT_ORDER="XYZ";var qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vg=0,df=new N,Ts=new Ne,ai=new ce,na=new N,Ar=new N,Hg=new N,Wg=new Ne,ff=new N(1,0,0),pf=new N(0,1,0),mf=new N(0,0,1),gf={type:"added"},Xg={type:"removed"},Es={type:"childadded",child:null},ch={type:"childremoved",child:null},hh=!0,uh=!0,ze=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new jn,n=new Ne,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new ne}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=hh,this.matrixWorldAutoUpdate=uh,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Ar,na,this.up):ai.lookAt(na,Ar,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(ai),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),Es.child=t,this.dispatchEvent(Es),Es.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,t,Hg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,Wg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uh=t}};ze.DEFAULT_UP=new N(0,1,0);var _e=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Yi={h:0,s:0,l:0};function dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=_u(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dh(o,r,t+1/3),this.g=dh(o,r,t),this.b=dh(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return fe.workingToColorSpace(tn.copy(this),t),Math.round(re(tn.r*255,0,255))*65536+Math.round(re(tn.g*255,0,255))*256+Math.round(re(tn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=ke){fe.workingToColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(In),this.setHSL(In.h+t,In.s+e,In.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(In),t.getHSL(Yi),In.s===0&&(In.h=Yi.h),Yi.s===0&&(Yi.h=In.h);let n=Ur(In.h,Yi.h,e),s=Ur(In.s,Yi.s,e),r=Ur(In.l,Yi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new jt;jt.NAMES=Ip;var Xr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ln=new N,li=new N,fh=new N,ci=new N,As=new N,Rs=new N,xf=new N,ph=new N,mh=new N,gh=new N,xh=new Me,_h=new Me,yh=new Me,ts=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),li.subVectors(n,e),fh.subVectors(t,e);let o=Ln.dot(Ln),a=Ln.dot(li),l=Ln.dot(fh),c=li.dot(li),h=li.dot(fh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return xh.setScalar(0),_h.setScalar(0),yh.setScalar(0),xh.fromBufferAttribute(t,e),_h.fromBufferAttribute(t,n),yh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xh,r.x),o.addScaledVector(_h,r.y),o.addScaledVector(yh,r.z),o}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),li.subVectors(t,e),Ln.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Ln.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,n),Rs.subVectors(r,n),ph.subVectors(t,n);let l=As.dot(ph),c=Rs.dot(ph);if(l<=0&&c<=0)return e.copy(n);mh.subVectors(t,s);let h=As.dot(mh),u=Rs.dot(mh);if(h>=0&&u<=h)return e.copy(s);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(As,o);gh.subVectors(t,r);let f=As.dot(gh),d=Rs.dot(gh);if(d>=0&&f<=d)return e.copy(r);let _=f*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Rs,a);let g=h*d-f*u;if(g<=0&&u-h>=0&&f-d>=0)return xf.subVectors(r,s),a=(u-h)/(u-h+(f-d)),e.copy(s).addScaledVector(xf,a);let m=1/(g+_+p);return o=_*m,a=p*m,e.copy(n).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},en=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Rr),sa.subVectors(this.max,Rr),Cs.subVectors(t.a,Rr),Ps.subVectors(t.b,Rr),Is.subVectors(t.c,Rr),!vh(Yg,Cs,Ps,Is,sa)))return!1;Ti.subVectors(Ps,Cs),Ei.subVectors(Is,Ps),Zi.subVectors(Cs,Is);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Zi.z,Zi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Zi.z,0,-Zi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Zi.y,Zi.x,0];return vh(e,Cs,Ps,Is,sa)?(ra.crossVectors(Ti,Ei),e=[ra.x,ra.y,ra.z],vh(e,Cs,Ps,Is,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hi=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,ia=new en,Cs=new N,Ps=new N,Is=new N,Ti=new N,Ei=new N,Zi=new N,Rr=new N,sa=new N,ra=new N,Ki=new N,Yg=[1,0,0,0,1,0,0,0,1];function vh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=t.dot(Ki),c=e.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ue=new N,oa=new Mt,Zg=0,cn=class extends Dn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gu,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oa.fromBufferAttribute(this,e),oa.applyMatrix3(t),this.setXY(e,oa.x,oa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vu(t,this.array)}};var Zs=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ks=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kg=new en,Cr=new N,bh=new N,Ci=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);let e=Cr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(bh)),this.expandByPoint(Cr.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$g=0,Mn=new ce,Mh=new ze,Ls=new N,xn=new en,Pr=new en,Yn=new N,aa=new N,la=new N,ve=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yg(t)?Ks:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Mh.lookAt(t),Mh.updateMatrix(),this.applyMatrix4(Mh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,xn.min),la.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(aa.addVectors(xn.min,Pr.min),la.addVectors(xn.max,Pr.max),xn.expandByPoint(aa),xn.expandByPoint(la)):(xn.expandByPoint(Pr.min),xn.expandByPoint(Pr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Yn.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(t,c),Yn.add(Ls)),s=Math.max(s,n.distanceToSquared(Yn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let h=new N,u=new N,p=new N,f=new Mt,d=new Mt,_=new Mt,g=new N,m=new N;function v(P,I,B){c[P]=c[I]=c[B]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,I),p.fromBufferAttribute(n,B),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,I),_.fromBufferAttribute(r,B),u.sub(h),p.sub(h),d.sub(f),_.sub(f);let W=1/(d.x*_.y-_.x*d.y);isFinite(W)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(W),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(W),a[P].add(g),a[I].add(g),a[B].add(g),l[P].add(m),l[I].add(m),l[B].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,I=y.length;P<I;++P){let B=y[P],W=B.start,k=B.count;for(let A=W,O=Math.min(t.count,W+k);A<O;A+=3)v(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let M=new N,w=new N,T=new N,x=new N;function S(P){T.fromBufferAttribute(s,P),x.copy(T);let I=a[P];M.copy(I),M.sub(T.multiplyScalar(T.dot(I))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),w.crossVectors(x,I);let W=w.dot(l[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,W)}for(let P=0,I=n.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let p=0,f=t.count;p<f;p+=3){let d=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yn.fromBufferAttribute(t,e),Yn.normalize(),t.setXYZ(e,Yn.x,Yn.y,Yn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)p[d++]=c[f++]}return new cn(p,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gu,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=_f(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _f(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=yi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ln=new N,$s=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?lc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):vu(t,this.data.array)}},Sh=new N,Jg=new N,jg=new ne,Fe=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sh.subVectors(n,e).cross(Jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||jg.getNormalMatrix(t),s=this.coplanarPoint(Sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qg=0,wn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=lr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=jh,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Mt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Js=class extends wn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ns,Ir=new N,Ds=new N,Os=new N,Us=new Mt,Lr=new Mt,Lp=new ce,ca=new N,Nr=new N,ha=new N,yf=new Mt,wh=new Mt,vf=new Mt,On=class extends ze{constructor(t=new Js){if(super(),this.isSprite=!0,this.type="Sprite",Ns===void 0){Ns=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yr(e,5);Ns.setIndex([0,1,2,0,2,3]),Ns.setAttribute("position",new $s(n,3,0,!1)),Ns.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Ns,this.material=t,this.center=new Mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&$t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ds.setFromMatrixScale(this.matrixWorld),Lp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ds.multiplyScalar(-Os.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ua(ca.set(-.5,-.5,0),Os,o,Ds,s,r),ua(Nr.set(.5,-.5,0),Os,o,Ds,s,r),ua(ha.set(.5,.5,0),Os,o,Ds,s,r),yf.set(0,0),wh.set(1,0),vf.set(1,1);let a=t.ray.intersectTriangle(ca,Nr,ha,!1,Ir);if(a===null&&(ua(Nr.set(-.5,.5,0),Os,o,Ds,s,r),wh.set(0,1),a=t.ray.intersectTriangle(ca,ha,Nr,!1,Ir),a===null))return;let l=t.ray.origin.distanceTo(Ir);l<t.near||l>t.far||e.push({distance:l,point:Ir.clone(),uv:ts.getInterpolation(Ir,ca,Nr,ha,yf,wh,vf,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ua(i,t,e,n,s,r){Us.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*Us.x-s*Us.y,Lr.y=s*Us.x+r*Us.y):Lr.copy(Us),i.copy(t),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(Lp)}var ui=new N,Th=new N,da=new N,fa=new N,fi=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Th.copy(t).add(e).multiplyScalar(.5),da.copy(e).sub(t).normalize(),fa.copy(this.origin).sub(Th);let r=t.distanceTo(e)*.5,o=-this.direction.dot(da),a=fa.dot(this.direction),l=-fa.dot(da),c=fa.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let _=1/h;u*=_,p*=_,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Th).addScaledVector(da,p),f}intersectSphere(t,e){if(t.radius<0)return null;ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,d=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,v=n.y-o.y,y=n.z-o.z,M=Math.abs(l),w=Math.abs(c),T=Math.abs(h),x,S,P,I,B,W,k,A,O,z,G,J;if(M>=w&&M>=T?(P=l,W=u,O=d,J=m,l>=0?(x=c,S=h,I=p,B=f,k=_,A=g,z=v,G=y):(x=h,S=c,I=f,B=p,k=g,A=_,z=y,G=v)):w>=T?(P=c,W=p,O=_,J=v,c>=0?(x=h,S=l,I=f,B=u,k=g,A=d,z=y,G=m):(x=l,S=h,I=u,B=f,k=d,A=g,z=m,G=y)):(P=h,W=f,O=g,J=y,h>=0?(x=l,S=c,I=u,B=p,k=d,A=_,z=m,G=v):(x=c,S=l,I=p,B=u,k=_,A=d,z=v,G=m)),P===0)return null;let Y=x/P,Q=S/P,ft=1/P,yt=I-Y*W,Dt=B-Q*W,nt=k-Y*O,bt=A-Q*O,Ot=z-Y*J,H=G-Q*J,j=Ot*bt-H*nt,_t=yt*H-Dt*Ot,Tt=nt*Dt-bt*yt;if(s){if(j<0||_t<0||Tt<0)return null}else if((j<0||_t<0||Tt<0)&&(j>0||_t>0||Tt>0))return null;let St=j+_t+Tt;if(St===0)return null;let wt=ft*(j*W+_t*O+Tt*J);return(St>0?wt<0:wt>0)?null:this.at(wt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class extends wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new ce,$i=new fi,pa=new Ci,Mf=new N,ma=new N,ga=new N,xa=new N,Sf=new N,wf=new N,Tf=new N,_a=new Mt,ya=new Mt,va=new Mt,Eh=new Me,ba=new Me,Ef=new N,Ma=new N,ie=class extends ze{constructor(t=new ve,e=new Un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ba.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Eh.fromBufferAttribute(o[c],e),a?ba.addScaledVector(Eh,u):ba.addScaledVector(Eh.sub(n),u))}n.add(ba)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(pa.containsPoint($i.origin)===!1&&($i.intersectSphere(pa,Mf)===null||$i.origin.distanceToSquared(Mf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),$i.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,w=y;M<w;M+=3){let T=a.getX(M),x=a.getX(M+1),S=a.getX(M+2);s=Sa(this,m,t,n,c,h,u,T,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=d,m=_;g<m;g+=3){let v=a.getX(g),y=a.getX(g+1),M=a.getX(g+2);s=Sa(this,o,t,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=p.length;d<_;d++){let g=p[d],m=o[g.materialIndex],v=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=v,w=y;M<w;M+=3){let T=M,x=M+1,S=M+2;s=Sa(this,m,t,n,c,h,u,T,x,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=d,m=_;g<m;g+=3){let v=g,y=g+1,M=g+2;s=Sa(this,o,t,n,c,h,u,v,y,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function tx(i,t,e,n,s,r,o,a){let l;if(t.side===$e?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:i}}function Sa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,xa);let h=tx(i,t,e,n,ma,ga,xa,Ef);if(h){let u=new N;ts.getBarycoord(Ef,ma,ga,xa,u),s&&(i.getVertexAttribute("uv",a,_a),i.getVertexAttribute("uv",l,ya),i.getVertexAttribute("uv",c,va),h.uv=new Mt().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(va,u.z)),r&&(i.getVertexAttribute("uv1",a,_a),i.getVertexAttribute("uv1",l,ya),i.getVertexAttribute("uv1",c,va),h.uv1=new Mt().addScaledVector(_a,u.x).addScaledVector(ya,u.y).addScaledVector(va,u.z)),o&&(i.getVertexAttribute("normal",a,Sf),i.getVertexAttribute("normal",l,wf),i.getVertexAttribute("normal",c,Tf),h.normal=new N().addScaledVector(Sf,u.x).addScaledVector(wf,u.y).addScaledVector(Tf,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};ts.getNormal(ma,ga,xa,p.normal),h.face=p,h.barycoord=u}return h}var ja=class extends un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pe,h=Pe,u,p){super(null,o,a,l,c,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=new Ci,ex=new Mt(.5,.5),wa=new N,Pi=class{constructor(t=new Fe,e=new Fe,n=new Fe,s=new Fe,r=new Fe,o=new Fe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Sn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],_=r[9],g=r[10],m=r[11],v=r[12],y=r[13],M=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-d,w-v).normalize(),s[1].setComponents(c+o,f+h,m+d,w+v).normalize(),s[2].setComponents(c+a,f+u,m+_,w+y).normalize(),s[3].setComponents(c-a,f-u,m-_,w-y).normalize(),n)s[4].setComponents(l,p,g,M).normalize(),s[5].setComponents(c-l,f-p,m-g,w-M).normalize();else if(s[4].setComponents(c-l,f-p,m-g,w-M).normalize(),e===Sn)s[5].setComponents(c+l,f+p,m+g,w+M).normalize();else if(e===Hs)s[5].setComponents(l,p,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){Ji.center.set(0,0,0);let e=ex.distanceTo(t.center);return Ji.radius=.7071067811865476+e,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new ce,Qa=class i{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Pi),n[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Pi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var js=class extends wn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},tl=new N,el=new N,Rf=new ce,Dr=new fi,Ta=new Ci,Ah=new N,Cf=new N,nl=class extends ze{constructor(t=new ve,e=new js){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)tl.fromBufferAttribute(e,s-1),el.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=tl.distanceTo(el);t.setAttribute("lineDistance",new ee(n,1))}else Jt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;Rf.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(Rf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=c){let m=h.getX(_),v=h.getX(_+1),y=Ea(this,t,Dr,l,m,v,_);y&&e.push(y)}if(this.isLineLoop){let _=h.getX(d-1),g=h.getX(f),m=Ea(this,t,Dr,l,_,g,d-1);m&&e.push(m)}}else{let f=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=c){let m=Ea(this,t,Dr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Ea(this,t,Dr,l,d-1,f,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ea(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),el.fromBufferAttribute(a,r),e.distanceSqToSegment(tl,el,Ah,Cf)>n)return;Ah.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ah);if(!(c<t.near||c>t.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Pf=new N,If=new N,es=class extends nl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pf.fromBufferAttribute(e,s),If.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pf.distanceTo(If);t.setAttribute("lineDistance",new ee(n,1))}else Jt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var il=class extends wn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Lf=new ce,Fh=new fi,Aa=new Ci,Ra=new N,Zr=class extends ze{constructor(t=new ve,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Lf.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(Lf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let d=p,_=f;d<_;d++){let g=c.getX(d);Ra.fromBufferAttribute(u,g),Nf(Ra,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let d=p,_=f;d<_;d++)Ra.fromBufferAttribute(u,d),Nf(Ra,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(i,t,e,n,s,r,o){let a=Fh.distanceSqToPoint(i);if(a<e){let l=new N;Fh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Kr=class extends un{constructor(t=[],e=xi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pi=class extends un{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mi=class extends un{constructor(t,e,n=Bn,s,r,o,a=Pe,l=Pe,c,h=Jn,u=1){if(h!==Jn&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends mi{constructor(t,e=Bn,n=xi,s,r,o=Pe,a=Pe,l,c=Jn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function d(_,g,m,v,y,M,w,T,x,S,P){let I=M/x,B=w/S,W=M/2,k=w/2,A=T/2,O=x+1,z=S+1,G=0,J=0,Y=new N;for(let Q=0;Q<z;Q++){let ft=Q*B-k;for(let yt=0;yt<O;yt++){let Dt=yt*I-W;Y[_]=Dt*v,Y[g]=ft*y,Y[m]=A,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[g]=0,Y[m]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(yt/x),u.push(1-Q/S),G+=1}}for(let Q=0;Q<S;Q++)for(let ft=0;ft<x;ft++){let yt=p+ft+O*Q,Dt=p+ft+O*(Q+1),nt=p+(ft+1)+O*(Q+1),bt=p+(ft+1)+O*Q;l.push(yt,Dt,bt),l.push(Dt,nt,bt),J+=6}a.addGroup(f,J,P),f+=J,p+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qs=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,_=[],g=n/2,m=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(f,2));function v(){let M=new N,w=new N,T=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,B=I*(e-t)+t;for(let W=0;W<=s;W++){let k=W/s,A=k*l+a,O=Math.sin(A),z=Math.cos(A);w.x=B*O,w.y=-I*n+g,w.z=B*z,u.push(w.x,w.y,w.z),M.set(O,x,z).normalize(),p.push(M.x,M.y,M.z),f.push(k,1-I),P.push(d++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=_[P][S],B=_[P+1][S],W=_[P+1][S+1],k=_[P][S+1];(t>0||P!==0)&&(h.push(I,B,k),T+=3),(e>0||P!==r-1)&&(h.push(B,W,k),T+=3)}c.addGroup(m,T,0),m+=T}function y(M){let w=d,T=new Mt,x=new N,S=0,P=M===!0?t:e,I=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,g*I,0),p.push(0,I,0),f.push(.5,.5),d++;let B=d;for(let W=0;W<=s;W++){let A=W/s*l+a,O=Math.cos(A),z=Math.sin(A);x.x=P*z,x.y=g*I,x.z=P*O,u.push(x.x,x.y,x.z),p.push(0,I,0),T.x=O*.5+.5,T.y=z*.5*I+.5,f.push(T.x,T.y),d++}for(let W=0;W<s;W++){let k=w+W,A=B+W;M===!0?h.push(A,A+1,k):h.push(A+1,A,k),S+=3}c.addGroup(m,S,M===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},jr=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ca=new N,Pa=new N,Rh=new N,Ia=new ts,Qr=class extends ve{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(zs*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p=new Map,f=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:_,b:g,c:m}=Ia;if(_.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Ia.getNormal(Rh),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){let y=(v+1)%3,M=u[v],w=u[y],T=Ia[h[v]],x=Ia[h[y]],S=`${M}_${w}`,P=`${w}_${M}`,I=p.get(P);I?(Rh.dot(I.normal)<=r&&(f.push(T.x,T.y,T.z),f.push(x.x,x.y,x.z)),p.set(P,null)):p.has(S)||p.set(S,{index0:c[v],index1:c[y],normal:Rh.clone()})}}for(let d of p.values())if(d){let{index0:_,index1:g}=d;Ca.fromBufferAttribute(a,_),Pa.fromBufferAttribute(a,g),f.push(Ca.x,Ca.y,Ca.z),f.push(Pa.x,Pa.y,Pa.z)}this.setAttribute("position",new ee(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new ce;for(let f=0;f<=t;f++){let d=f/t;s[f]=this.getTangentAt(d,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],f*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},tr=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends tr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Df=new N,Of=new N,Ch=new bu,Ph=new bu,Ih=new bu,rl=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Of.subVectors(s[0],s[1]).add(s[0]),c=Of);let u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Df.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Df),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),Ch.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,d,_,g),Ph.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,d,_,g),Ih.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,d,_,g)}else this.curveType==="catmullrom"&&(Ch.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Ph.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Ih.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Ch.calc(l),Ph.calc(l),Ih.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function nx(i,t){let e=1-i;return e*e*t}function ix(i,t){return 2*(1-i)*i*t}function sx(i,t){return i*i*t}function Fr(i,t,e,n){return nx(i,t)+ix(i,e)+sx(i,n)}function rx(i,t){let e=1-i;return e*e*e*t}function ox(i,t){let e=1-i;return 3*e*e*i*t}function ax(i,t){return 3*(1-i)*i*i*t}function lx(i,t){return i*i*i*t}function Br(i,t,e,n,s){return rx(i,t)+ox(i,e)+ax(i,n)+lx(i,s)}var to=class extends yn{constructor(t=new Mt,e=new Mt,n=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ol=class extends yn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends yn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends yn{constructor(t=new Mt,e=new Mt,n=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ll=class extends yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ns=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uf(a,l.x,c.x,h.x,u.x),Uf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Bh=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:rl,CubicBezierCurve:to,CubicBezierCurve3:ol,EllipseCurve:tr,LineCurve:eo,LineCurve3:al,QuadraticBezierCurve:no,QuadraticBezierCurve3:ll,SplineCurve:ns}),cl=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Bh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},is=class extends cl{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new eo(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new no(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new to(this.currentPoint.clone(),new Mt(t,e),new Mt(n,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ns(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new tr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends is{constructor(t){super(t),this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new is().fromJSON(s))}return this}};function cx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Np(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=px(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,u=l;for(let p=e;p<s;p+=e){let f=i[p],d=i[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return io(r,o,e,a,l,c,0),o}function Np(i,t,e,n,s){let r;if(s===Tx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ff(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ff(o/n|0,i[o],i[o+1],r);return r&&er(r,r.next)&&(ro(r),r=r.next),r}function ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(er(e,e.next)||Ce(e.prev,e,e.next)===0)){if(ro(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function io(i,t,e,n,s,r,o){if(!i)return;!o&&r&&yx(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ux(i,n,s,r):hx(i)){t.push(l.i,i.i,c.i),ro(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=dx(ss(i),t),io(i,t,e,n,s,r,2)):o===2&&fx(i,t,e,n,s,r):io(ss(i),t,e,n,s,r,1);break}}}function hx(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&Or(s,a,r,l,o,c,d.x,d.y)&&Ce(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ux(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),_=Math.max(a,l,c),g=Math.max(h,u,p),m=kh(f,d,t,e,n),v=kh(_,g,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=m&&M&&M.z<=v;){if(y.x>=f&&y.x<=_&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&Or(a,h,l,u,c,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&Or(a,h,l,u,c,p,M.x,M.y)&&Ce(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=_&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&Or(a,h,l,u,c,p,y.x,y.y)&&Ce(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&Or(a,h,l,u,c,p,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function dx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!er(n,s)&&Op(n,e,e.next,s)&&so(n,s)&&so(s,n)&&(t.push(n.i,e.i,s.i),ro(e),ro(e.next),e=i=s),e=e.next}while(e!==i);return ss(e)}function fx(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Mx(o,a)){let l=Up(o,a);o=ss(o,o.next),l=ss(l,l.next),io(o,t,e,n,s,r,0),io(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function px(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Np(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(bx(c))}s.sort(mx);for(let r=0;r<s.length;r++)e=gx(s[r],e);return e}function mx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gx(i,t){let e=xx(i,t);if(!e)return t;let n=Up(e,i);return ss(n,n.next),ss(e,e.next)}function xx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(er(i,e))return e;do{if(er(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);so(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&_x(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function _x(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function yx(i,t,e,n){let s=i;do s.z===0&&(s.z=kh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,vx(s)}function vx(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function bx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Or(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Dp(i,t,e,n,s,r,o,a)}function Mx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Sx(i,t)&&(so(i,t)&&so(t,i)&&wx(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||er(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function er(i,t){return i.x===t.x&&i.y===t.y}function Op(i,t,e,n){let s=Na(Ce(i,t,e)),r=Na(Ce(i,t,n)),o=Na(Ce(e,n,i)),a=Na(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&La(i,e,t)||r===0&&La(i,n,t)||o===0&&La(e,i,n)||a===0&&La(e,t,n))}function La(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Na(i){return i>0?1:i<0?-1:0}function Sx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function so(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function wx(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Up(i,t){let e=zh(i.i,i.x,i.y),n=zh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=zh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ro(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Tx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gh=class{static triangulate(t,e,n=2){return cx(t,e,n)}},ji=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bf(t),kf(n,t);let o=t.length;e.forEach(Bf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,kf(n,e[l]);let a=Gh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Bf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function kf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var rs=class i extends ve{constructor(t=new Ii([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Ex,y,M=!1,w,T,x,S;if(m){y=m.getSpacedPoints(h),M=!0,p=!1;let et=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,et),T=new N,x=new N,S=new N}p||(g=0,f=0,d=0,_=0);let P=a.extractPoints(c),I=P.shape,B=P.holes;!ji.isClockWise(I)&&(I=I.reverse());for(let et=0,xt=B.length;et<xt;et++){let pt=B[et];ji.isClockWise(pt)&&(B[et]=pt.reverse())}function k(et){let pt=10000000000000001e-36,vt=et[0];for(let Pt=1;Pt<=et.length;Pt++){let L=Pt%et.length,D=et[L],U=D.x-vt.x,F=D.y-vt.y,X=U*U+F*F,R=Math.max(Math.abs(D.x),Math.abs(D.y),Math.abs(vt.x),Math.abs(vt.y)),at=pt*R*R;if(X<=at){et.splice(L,1),Pt--;continue}vt=D}}k(I),B.forEach(k);let A=B.length,O=I;for(let et=0;et<A;et++){let xt=B[et];I=I.concat(xt)}function z(et,xt,pt){return xt||$t("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(xt,pt)}let G=I.length;function J(et,xt,pt){let vt,Pt,L,D=et.x-xt.x,U=et.y-xt.y,F=pt.x-et.x,X=pt.y-et.y,R=D*D+U*U,at=D*X-U*F;if(Math.abs(at)>Number.EPSILON){let K=Math.sqrt(R),Z=Math.sqrt(F*F+X*X),it=xt.x-U/K,ut=xt.y+D/K,tt=pt.x-X/Z,st=pt.y+F/Z,E=((tt-it)*X-(st-ut)*F)/(D*X-U*F);vt=it+D*E-et.x,Pt=ut+U*E-et.y;let b=vt*vt+Pt*Pt;if(b<=2)return new Mt(vt,Pt);L=Math.sqrt(b/2)}else{let K=!1;D>Number.EPSILON?F>Number.EPSILON&&(K=!0):D<-Number.EPSILON?F<-Number.EPSILON&&(K=!0):Math.sign(U)===Math.sign(X)&&(K=!0),K?(vt=-U,Pt=D,L=Math.sqrt(R)):(vt=D,Pt=U,L=Math.sqrt(R/2))}return new Mt(vt/L,Pt/L)}let Y=[];for(let et=0,xt=O.length,pt=xt-1,vt=et+1;et<xt;et++,pt++,vt++)pt===xt&&(pt=0),vt===xt&&(vt=0),Y[et]=J(O[et],O[pt],O[vt]);let Q=[],ft,yt=Y.concat();for(let et=0,xt=A;et<xt;et++){let pt=B[et];ft=[];for(let vt=0,Pt=pt.length,L=Pt-1,D=vt+1;vt<Pt;vt++,L++,D++)L===Pt&&(L=0),D===Pt&&(D=0),ft[vt]=J(pt[vt],pt[L],pt[D]);Q.push(ft),yt=yt.concat(ft)}let Dt;if(g===0)Dt=ji.triangulateShape(O,B);else{let et=[],xt=[];for(let pt=0;pt<g;pt++){let vt=pt/g,Pt=f*Math.cos(vt*Math.PI/2),L=d*Math.sin(vt*Math.PI/2)+_;for(let D=0,U=O.length;D<U;D++){let F=z(O[D],Y[D],L);_t(F.x,F.y,-Pt),vt===0&&et.push(F)}for(let D=0,U=A;D<U;D++){let F=B[D];ft=Q[D];let X=[];for(let R=0,at=F.length;R<at;R++){let K=z(F[R],ft[R],L);_t(K.x,K.y,-Pt),vt===0&&X.push(K)}vt===0&&xt.push(X)}}Dt=ji.triangulateShape(et,xt)}let nt=Dt.length,bt=d+_;for(let et=0;et<G;et++){let xt=p?z(I[et],yt[et],bt):I[et];M?(x.copy(w.normals[0]).multiplyScalar(xt.x),T.copy(w.binormals[0]).multiplyScalar(xt.y),S.copy(y[0]).add(x).add(T),_t(S.x,S.y,S.z)):_t(xt.x,xt.y,0)}for(let et=1;et<=h;et++)for(let xt=0;xt<G;xt++){let pt=p?z(I[xt],yt[xt],bt):I[xt];M?(x.copy(w.normals[et]).multiplyScalar(pt.x),T.copy(w.binormals[et]).multiplyScalar(pt.y),S.copy(y[et]).add(x).add(T),_t(S.x,S.y,S.z)):_t(pt.x,pt.y,u/h*et)}for(let et=g-1;et>=0;et--){let xt=et/g,pt=f*Math.cos(xt*Math.PI/2),vt=d*Math.sin(xt*Math.PI/2)+_;for(let Pt=0,L=O.length;Pt<L;Pt++){let D=z(O[Pt],Y[Pt],vt);_t(D.x,D.y,u+pt)}for(let Pt=0,L=B.length;Pt<L;Pt++){let D=B[Pt];ft=Q[Pt];for(let U=0,F=D.length;U<F;U++){let X=z(D[U],ft[U],vt);M?_t(X.x,X.y+y[h-1].y,y[h-1].x+pt):_t(X.x,X.y,u+pt)}}}Ot(),H();function Ot(){let et=s.length/3;if(p){let xt=0,pt=G*xt;for(let vt=0;vt<nt;vt++){let Pt=Dt[vt];Tt(Pt[2]+pt,Pt[1]+pt,Pt[0]+pt)}xt=h+g*2,pt=G*xt;for(let vt=0;vt<nt;vt++){let Pt=Dt[vt];Tt(Pt[0]+pt,Pt[1]+pt,Pt[2]+pt)}}else{for(let xt=0;xt<nt;xt++){let pt=Dt[xt];Tt(pt[2],pt[1],pt[0])}for(let xt=0;xt<nt;xt++){let pt=Dt[xt];Tt(pt[0]+G*h,pt[1]+G*h,pt[2]+G*h)}}n.addGroup(et,s.length/3-et,0)}function H(){let et=s.length/3,xt=0;j(O,xt),xt+=O.length;for(let pt=0,vt=B.length;pt<vt;pt++){let Pt=B[pt];j(Pt,xt),xt+=Pt.length}n.addGroup(et,s.length/3-et,1)}function j(et,xt){let pt=et.length;for(;--pt>=0;){let vt=pt,Pt=pt-1;Pt<0&&(Pt=et.length-1);for(let L=0,D=h+g*2;L<D;L++){let U=G*L,F=G*(L+1),X=xt+vt+U,R=xt+Pt+U,at=xt+Pt+F,K=xt+vt+F;St(X,R,at,K)}}}function _t(et,xt,pt){l.push(et),l.push(xt),l.push(pt)}function Tt(et,xt,pt){wt(et),wt(xt),wt(pt);let vt=s.length/3,Pt=v.generateTopUV(n,s,vt-3,vt-2,vt-1);Gt(Pt[0]),Gt(Pt[1]),Gt(Pt[2])}function St(et,xt,pt,vt){wt(et),wt(xt),wt(vt),wt(xt),wt(pt),wt(vt);let Pt=s.length/3,L=v.generateSideWallUV(n,s,Pt-6,Pt-3,Pt-2,Pt-1);Gt(L[0]),Gt(L[1]),Gt(L[3]),Gt(L[1]),Gt(L[2]),Gt(L[3])}function wt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Gt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ax(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Bh[s.type]().fromJSON(s)),new i(n,t.options)}},Ex={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[s*3],f=t[s*3+1],d=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-u),new Mt(p,1-d),new Mt(_,1-m)]:[new Mt(a,1-l),new Mt(h,1-u),new Mt(f,1-d),new Mt(g,1-m)]}};function Ax(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var oo=class i extends ve{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,p=new Mt,f=new N,d=new N,_=new N,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,f.x=m*1,f.y=-g,f.z=m*0,d.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(d)}for(let v=0;v<=e;v++){let y=n+v*h*s,M=Math.sin(y),w=Math.cos(y);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*M,u.y=t[T].y,u.z=t[T].x*w,o.push(u.x,u.y,u.z),p.x=v/e,p.y=T/(t.length-1),a.push(p.x,p.y);let x=l[3*T+0]*M,S=l[3*T+1],P=l[3*T+0]*w;c.push(x,S,P)}}for(let v=0;v<e;v++)for(let y=0;y<t.length-1;y++){let M=y+v*t.length,w=M,T=M+t.length,x=M+t.length+1,S=M+1;r.push(w,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new ee(o,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Fn=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,p=e/l,f=[],d=[],_=[],g=[];for(let m=0;m<h;m++){let v=m*p-o;for(let y=0;y<c;y++){let M=y*u-r;d.push(M,-v,0),_.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let y=v+c*m,M=v+c*(m+1),w=v+1+c*(m+1),T=v+1+c*m;f.push(y,M,T),f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},os=class i extends ve{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=t,p=(e-t)/s,f=new N,d=new Mt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/e+1)/2,d.y=(f.y/e+1)/2,h.push(d.x,d.y)}u+=p}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let v=m+g,y=v,M=v+n+1,w=v+n+2,T=v+1;a.push(y,M,T),a.push(M,w,T)}}this.setIndex(a),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qe=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,p=new N,f=[],d=[],_=[],g=[];for(let m=0;m<=n;m++){let v=[],y=m/n,M=o+y*a,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,I=s+P*r;u.x=-T*Math.cos(I),u.y=w,u.z=T*Math.sin(I),d.push(u.x,u.y,u.z),p.copy(u).normalize(),_.push(p.x,p.y,p.z),g.push(P+x,1-y),v.push(c++)}h.push(v)}for(let m=0;m<n;m++)for(let v=0;v<e;v++){let y=h[m][v+1],M=h[m][v],w=h[m+1][v],T=h[m+1][v+1];(m!==0||o>0)&&f.push(y,M,T),(m!==n-1||l<Math.PI)&&f.push(M,w,T)}this.setIndex(f),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(_,3)),this.setAttribute("uv",new ee(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gi=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],p=new N,f=new N,d=new N;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let v=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(v),f.y=(t+e*Math.cos(g))*Math.sin(v),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,y=(s+1)*(_-1)+g,M=(s+1)*_+g;l.push(m,v,M),l.push(v,y,M)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Rx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var Fp={clone:ps,merge:nn},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=Rx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hl=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ye=class extends wn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ao=class extends wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=To,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ul=class extends wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Da(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends Li{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dh,endingEnd:Dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oh:r=t,a=2*e-n;break;case Uh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oh:o=t,l=2*n-e;break;case Uh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-e)/(s-e),_=d*d,g=_*d,m=-p*g+2*p*_-p*d,v=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,y=(-1-f)*g+(1.5+f)*_+.5*d,M=f*g-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+v*o[c+w]+y*o[l+w]+M*o[u+w];return r}},pl=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},ml=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},gl=class extends Li{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),_=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*d;return r}let p=a*2,f=t-1;for(let d=0;d!==a;++d){let _=o[c+d],g=o[l+d],m=f*p+d*2,v=u[m],y=u[m+1],M=t*p+d*2,w=h[M],T=h[M+1],x=Lx(n,e,v,w,s);r[d]=Bp(x,_,y,T,g)}return r}};function Bp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Ix(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Lx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Bp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Ix(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Da(t.settings)&&(n.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case kr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Ba:e=this.InterpolantFactoryMethodSmooth;break;case Nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return kr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Ba;case this.InterpolantFactoryMethodBezier:return Nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Da(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Da(this.settings)&&(Vf(this.settings.inTangents,t),Vf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&bg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ba,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[p+d]||_!==e[f+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Za;var Ni=class extends vn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="bool";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=kr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="color";var _l=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="number";var yl=class extends Li{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},lo=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}};lo.prototype.ValueTypeName="quaternion";lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends vn{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=kr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};vl.prototype.ValueTypeName="vector";var bl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kp=new bl,Ml=class{constructor(t){this.manager=t!==void 0?t:kp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var as=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},co=class extends as{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lh=new ce,Hf=new N,Wf=new N,nr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pi,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Wf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Lh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oa=new N,Ua=new Ne,Zn=new N,ho=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oa,Ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ua,Zn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Oa,Ua,Zn),Zn.x===1&&Zn.y===1&&Zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,Ua,Zn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new N,Xf=new Mt,qf=new Mt,Ke=class extends ho{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qi*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Xf,qf),e.subVectors(qf,Xf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vh=class extends nr{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Qi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ir=class extends as{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Hh=class extends nr{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},sr=class extends as{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},uo=class extends ho{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wh=class extends nr{constructor(){super(new uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fo=class extends as{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Wh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bs=-90,ks=1,rr=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Bs,ks,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Bs,ks,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Bs,ks,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Bs,ks,t,e);a.layers=this.layers,this.add(a);let l=new Ke(Bs,ks,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Bs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Sn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Sl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Su="\\[\\]\\.:\\/",Nx=new RegExp("["+Su+"]","g"),wu="[^"+Su+"]",Dx="[^"+Su.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",wu),Ux=/(WCOD+)?/.source.replace("WCOD",Dx),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wu),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wu),kx=new RegExp("^"+Ox+Ux+Fx+Bx+"$"),zx=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],Xh=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Nx,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(n)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Xh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var SS=new Float32Array(1);var Yf=new ce,or=class{constructor(t,e,n=0,s=1/0){this.ray=new fi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yf),this}intersectObject(t,e=!0,n=[]){return qh(t,this,n,e),n.sort(Zf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)qh(t[s],this,n,e);return n.sort(Zf),n}};function Zf(i,t){return i.distance-t.distance}function qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)qh(r[o],t,e,!0)}}var Qn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var po=class extends Dn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Tu(i,t,e,n){let s=Gx(n);switch(e){case hu:return i*t;case du:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case ki:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case uu:return i*t*3/s.components*s.byteLength;case zn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case yo:case vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Ul:case Fl:case kl:case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case So:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wo:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gx(i){switch(i){case fn:case ou:return{byteLength:1,components:1};case cr:case au:case kn:return{byteLength:2,components:1};case Al:case Rl:return{byteLength:2,components:4};case Bn:case El:case pn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function am(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,u);else{p.sort(s);let f=0;for(let d=1;d<p.length;d++){let _=p[f],g=p[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,p[f]=g)}p.length=f+1;for(let d=0,_=p.length;d<_;d++){let g=p[d];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n_=`#ifdef USE_BATCHING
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
#endif`,i_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,x_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S_="gl_FragColor = linearToOutputTexel( gl_FragColor );",w_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D_=`#ifdef USE_GRADIENTMAP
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
}`,O_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,k_=`#ifdef USE_ANISOTROPY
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
#endif`,z_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
}`,q_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ey=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iy=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ry=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cy=`#ifdef USE_MORPHTARGETS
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
#endif`,hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gy=`#ifdef USE_NORMALMAP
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
#endif`,xy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,by=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,My=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ty=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ry=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ly=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dy=`#ifdef USE_SKINNING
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
#endif`,Oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ky=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Vy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$y=`uniform float backgroundBlurriness;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qy=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,dv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,_v=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,vv=`#define TOON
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
}`,bv=`uniform float size;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,wv=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Zx,alphahash_pars_fragment:Kx,alphamap_fragment:$x,alphamap_pars_fragment:Jx,alphatest_fragment:jx,alphatest_pars_fragment:Qx,aomap_fragment:t_,aomap_pars_fragment:e_,batching_pars_vertex:n_,batching_vertex:i_,begin_vertex:s_,beginnormal_vertex:r_,bsdfs:o_,iridescence_fragment:a_,bumpmap_pars_fragment:l_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:u_,clipping_planes_vertex:d_,color_fragment:f_,color_pars_fragment:p_,color_pars_vertex:m_,color_vertex:g_,common:x_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:v_,emissivemap_fragment:b_,emissivemap_pars_fragment:M_,colorspace_fragment:S_,colorspace_pars_fragment:w_,envmap_fragment:T_,envmap_common_pars_fragment:E_,envmap_pars_fragment:A_,envmap_pars_vertex:R_,envmap_physical_pars_fragment:k_,envmap_vertex:C_,fog_vertex:P_,fog_pars_vertex:I_,fog_fragment:L_,fog_pars_fragment:N_,gradientmap_pars_fragment:D_,lightmap_pars_fragment:O_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:F_,lights_pars_begin:B_,lights_toon_fragment:z_,lights_toon_pars_fragment:G_,lights_phong_fragment:V_,lights_phong_pars_fragment:H_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:K_,logdepthbuf_fragment:$_,logdepthbuf_pars_fragment:J_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:Q_,map_fragment:ty,map_pars_fragment:ey,map_particle_fragment:ny,map_particle_pars_fragment:iy,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ry,morphinstance_vertex:oy,morphcolor_vertex:ay,morphnormal_vertex:ly,morphtarget_pars_vertex:cy,morphtarget_vertex:hy,normal_fragment_begin:uy,normal_fragment_maps:dy,normal_pars_fragment:fy,normal_pars_vertex:py,normal_vertex:my,normalmap_pars_fragment:gy,clearcoat_normal_fragment_begin:xy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:yy,iridescence_pars_fragment:vy,opaque_fragment:by,packing:My,premultiplied_alpha_fragment:Sy,project_vertex:wy,dithering_fragment:Ty,dithering_pars_fragment:Ey,roughnessmap_fragment:Ay,roughnessmap_pars_fragment:Ry,shadowmap_pars_fragment:Cy,shadowmap_pars_vertex:Py,shadowmap_vertex:Iy,shadowmask_pars_fragment:Ly,skinbase_vertex:Ny,skinning_pars_vertex:Dy,skinning_vertex:Oy,skinnormal_vertex:Uy,specularmap_fragment:Fy,specularmap_pars_fragment:By,tonemapping_fragment:ky,tonemapping_pars_fragment:zy,transmission_fragment:Gy,transmission_pars_fragment:Vy,uv_pars_fragment:Hy,uv_pars_vertex:Wy,uv_vertex:Xy,worldpos_vertex:qy,background_vert:Yy,background_frag:Zy,backgroundCube_vert:Ky,backgroundCube_frag:$y,cube_vert:Jy,cube_frag:jy,depth_vert:Qy,depth_frag:tv,distance_vert:ev,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:uv,meshmatcap_frag:dv,meshnormal_vert:fv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:_v,meshtoon_vert:yv,meshtoon_frag:vv,points_vert:bv,points_frag:Mv,shadow_vert:Sv,shadow_frag:wv,sprite_vert:Tv,sprite_frag:Ev},Co=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:cs});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===ds&&(e.minFilter=hn),new rr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},uc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new ie(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xi||t.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dc(i,t,e){return new Co(i,{minFilter:ds,generateMipmaps:t,type:kn,colorSpace:zr,depthBuffer:e})}function ur(i,t,e){return new dn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:$e,blending:cs,depthTest:!1,depthWrite:!1})}function zp(i){return ur(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gp(i){return ur(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Av=256,Vp=256,Rv=512,Ru=class{constructor(t){this._cubeMapGenerator=new uc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Eo(6/r),16),Av),a=Math.min(2*o,Vp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=dc(o,!1,!1),n.texture.minFilter=hn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Cv());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xi||t.mapping===Bi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Eo(s),Vp),Rv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Cv(){return ur("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},ii={basic:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:nn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:nn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:nn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:nn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:nn([Vt.points,Vt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:nn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:nn([Vt.common,Vt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:nn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:nn([Vt.sprite,Vt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:nn([Vt.common,Vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:nn([Vt.lights,Vt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ii.physical={uniforms:nn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var cc={r:0,b:0,g:0},Pv=new ce,lm=new ne;lm.set(-1,0,0,0,1,0,0,0,1);function Iv(i,t,e,n,s,r){let o=new jt(0),a=s===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,d=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===xi||x===Bi||x===xo||x===_o)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(w):T=t.get(T)}return T}function g(w){let T=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new Ru(i)),x.renderTarget=d.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let T=!1,x=_(w);x===null?y(o,a):x&&x.isColor&&(y(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(w,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new De(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:ps(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lm),c.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,(h!==x||u!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new Fn(2,2),new dn({name:"BackgroundMaterial",uniforms:ps(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==ye,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function y(w,T){w.getRGB(cc,Mu(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,T,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,y(o,a)},render:m,addToRenderList:v,dispose:M}}function Lv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(B,W,k,A,O){let z=!1,G=u(B,A,k,W);r!==G&&(r=G,c(r.object)),z=f(B,A,k,O),z&&d(B,A,k,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(B,W,k,A),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function u(B,W,k,A){let O=A.wireframe===!0,z=n[W.id];z===void 0&&(z={},n[W.id]=z);let G=B.isInstancedMesh===!0?B.id:0,J=z[G];J===void 0&&(J={},z[G]=J);let Y=J[k.id];Y===void 0&&(Y={},J[k.id]=Y);let Q=Y[O];return Q===void 0&&(Q=p(l()),Y[O]=Q),Q}function p(B){let W=[],k=[],A=[];for(let O=0;O<e;O++)W[O]=0,k[O]=0,A[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:k,attributeDivisors:A,object:B,attributes:{},index:null}}function f(B,W,k,A){let O=r.attributes,z=W.attributes,G=0,J=k.getAttributes();for(let Y in J)if(J[Y].location>=0){let ft=O[Y],yt=z[Y];if(yt===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(yt=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(yt=B.instanceColor)),ft===void 0||ft.attribute!==yt||yt&&ft.data!==yt.data)return!0;G++}return r.attributesNum!==G||r.index!==A}function d(B,W,k,A){let O={},z=W.attributes,G=0,J=k.getAttributes();for(let Y in J)if(J[Y].location>=0){let ft=z[Y];ft===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(ft=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(ft=B.instanceColor));let yt={};yt.attribute=ft,ft&&ft.data&&(yt.data=ft.data),O[Y]=yt,G++}r.attributes=O,r.attributesNum=G,r.index=A}function _(){let B=r.newAttributes;for(let W=0,k=B.length;W<k;W++)B[W]=0}function g(B){m(B,0)}function m(B,W){let k=r.newAttributes,A=r.enabledAttributes,O=r.attributeDivisors;k[B]=1,A[B]===0&&(i.enableVertexAttribArray(B),A[B]=1),O[B]!==W&&(i.vertexAttribDivisor(B,W),O[B]=W)}function v(){let B=r.newAttributes,W=r.enabledAttributes;for(let k=0,A=W.length;k<A;k++)W[k]!==B[k]&&(i.disableVertexAttribArray(k),W[k]=0)}function y(B,W,k,A,O,z,G){G===!0?i.vertexAttribIPointer(B,W,k,O,z):i.vertexAttribPointer(B,W,k,A,O,z)}function M(B,W,k,A){_();let O=A.attributes,z=k.getAttributes(),G=W.defaultAttributeValues;for(let J in z){let Y=z[J];if(Y.location>=0){let Q=O[J];if(Q===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(Q=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(Q=B.instanceColor)),Q!==void 0){let ft=Q.normalized,yt=Q.itemSize,Dt=t.get(Q);if(Dt===void 0)continue;let nt=Dt.buffer,bt=Dt.type,Ot=Dt.bytesPerElement,H=bt===i.INT||bt===i.UNSIGNED_INT||Q.gpuType===El;if(Q.isInterleavedBufferAttribute){let j=Q.data,_t=j.isInterleavedBuffer===!0?j.stride:j.itemSize,Tt=Q.offset;if(j.isInstancedInterleavedBuffer||j.isInstancedBufferAttribute){for(let St=0;St<Y.locationSize;St++)m(Y.location+St,j.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let St=0;St<Y.locationSize;St++)g(Y.location+St);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let St=0;St<Y.locationSize;St++)y(Y.location+St,yt/Y.locationSize,bt,ft,_t*Ot,(Tt+yt/Y.locationSize*St)*Ot,H)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)m(Y.location+j,Q.meshPerAttribute);B.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<Y.locationSize;j++)g(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let j=0;j<Y.locationSize;j++)y(Y.location+j,yt/Y.locationSize,bt,ft,yt*Ot,yt/Y.locationSize*j*Ot,H)}}else if(G!==void 0){let ft=G[J];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(Y.location,ft);break;case 3:i.vertexAttrib3fv(Y.location,ft);break;case 4:i.vertexAttrib4fv(Y.location,ft);break;default:i.vertexAttrib1fv(Y.location,ft)}}}}v()}function w(){P();for(let B in n){let W=n[B];for(let k in W){let A=W[k];for(let O in A){let z=A[O];for(let G in z)h(z[G].object),delete z[G];delete A[O]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let W=n[B.id];for(let k in W){let A=W[k];for(let O in A){let z=A[O];for(let G in z)h(z[G].object),delete z[G];delete A[O]}}delete n[B.id]}function x(B){for(let W in n){let k=n[W];for(let A in k){let O=k[A];if(O[B.id]===void 0)continue;let z=O[B.id];for(let G in z)h(z[G].object),delete z[G];delete O[B.id]}}}function S(B){for(let W in n){let k=n[W],A=B.isInstancedMesh===!0?B.id:0,O=k[A];if(O!==void 0){for(let z in O){let G=O[z];for(let J in G)h(G[J].object),delete G[J];delete O[z]}delete k[A],Object.keys(k).length===0&&delete n[W]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function Nv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==zn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==pn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:w,samples:T}}function Ov(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fe,a=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let d=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,M=m.clippingState||null;l.value=M,M=h(d,p,y,f);for(let w=0;w!==y;++w)M[w]=e[w];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,d){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let m=f+_*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,M=f;y!==_;++y,M+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Hp=256,Uv=3,Fv=20,cm=256,hm=16,Bv=3,kv=new N,zv=new jt,fc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new uc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=kv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zv));let g=new rr(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hp,Eo(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===Bi?this._setSize(t.image.length===0?Hp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=dc(t,!1,!1),n=Math.log2(t)-Uv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gv(),this._integrationMaterial=Vv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/hm);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Bv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(cm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Hv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Gv(){return ur("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cm}u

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
	`)}function Vv(){return ur("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hm}},`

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
	`)}function Hv(){return ur("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fv}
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
	`)}function Wv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===xo||f===_o)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let _=new Co(d.height);return _.fromEquirectangularTexture(i,p),t.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,d=f===xo||f===_o,_=f===xi||f===Bi;if(d||_){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new fc(i)),g=d?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let v=p.image;return d&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new fc(i)),g=d?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,f){return f===xo?p.mapping=xi:f===_o&&(p.mapping=Bi),p}function l(p){let f=0,d=6;for(let _=0;_<d;_++)p[_]!==void 0&&f++;return f===d}function c(p){let f=p.target;f.removeEventListener("dispose",c);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Xv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function qv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(d){let _=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,y=g.count>=65535?Ks:Zs,M=new y(Math.ceil(v/3)*6,1),w=M.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,P=0;S<v;S+=3){let I=x[S+0],B=x[S+1],W=x[S+2];w[P++]=I,w[P++]=B,w[P++]=B,w[P++]=W,w[P++]=W,w[P++]=I}}else{m=g.version;for(let x=0,S=0;x<v;x+=3){let P=x+0,I=x+1,B=x+2;w[S++]=P,w[S++]=I,w[S++]=I,w[S++]=B,w[S++]=B,w[S++]=P}}M.version=m;let T=r.get(d);T&&t.remove(T),r.set(d,M)}function p(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&u(d)}else u(d);return r.get(d)}function f(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function Yv(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){i.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=p[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Zv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;f===!0&&(y=1),d===!0&&(y=2),_===!0&&(y=3);let M=a.attributes.position.count*y,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*u),x=new Wr(T,M,w,u);x.type=pn,x.needsUpdate=!0;let S=y*4;for(let I=0;I<u;I++){let B=g[I],W=m[I],k=v[I],A=M*w*4*I;for(let O=0;O<B.count;O++){let z=O*S;f===!0&&(s.fromBufferAttribute(B,O),T[A+z+0]=s.x,T[A+z+1]=s.y,T[A+z+2]=s.z,T[A+z+3]=0),d===!0&&(s.fromBufferAttribute(W,O),T[A+z+4]=s.x,T[A+z+5]=s.y,T[A+z+6]=s.z,T[A+z+7]=0),_===!0&&(s.fromBufferAttribute(k,O),T[A+z+8]=s.x,T[A+z+9]=s.y,T[A+z+10]=s.z,T[A+z+11]=k.itemSize===4?s.w:1)}}p={count:u,texture:x,size:new Mt(M,w)},n.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let d=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function $v(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Jv={[Qh]:"LINEAR_TONE_MAPPING",[tu]:"REINHARD_TONE_MAPPING",[eu]:"CINEON_TONE_MAPPING",[mo]:"ACES_FILMIC_TONE_MAPPING",[iu]:"AGX_TONE_MAPPING",[go]:"NEUTRAL_TONE_MAPPING",[nu]:"CUSTOM_TONE_MAPPING"};function jv(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new hl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ie(h,u),f=new uo(-1,1,1,-1,0,1),d=null,_=null,g=!1,m,v=null,y=[],M=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let S=0;S<y.length;S++){let P=y[S];P.setSize&&P.setSize(T,x)}},this.setEffects=function(T){y=T,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,S=o.height;y.length>0&&a===null&&(a=new _n(x,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,S,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&y.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new mi(x,S),r===!0&&(c.format=ei,c.type=fs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<y.length;I++){let B=y[I];B.setSize&&B.setSize(x,S),P&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===ti&&y.length===0)return!1;if(v=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return M===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let P=o,I=a;for(let B=0;B<y.length;B++){let W=y[B];W.enabled!==!1&&(W.render(T,I,P,S),W.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(d!==T.outputColorSpace||_!==T.toneMapping){d=T.outputColorSpace,_=T.toneMapping,u.defines={},fe.getTransfer(d)===ye&&(u.defines.SRGB_TRANSFER="");let B=Jv[_];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(v),T.render(p,f),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var um=new un,dm=new mi(1,1),fm=new $r(1),pm=new Wr,mm=new Ja,gm=new Kr,Wp=[],Xp=[],qp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Wp[s];if(r===void 0&&(r=new Float32Array(s),Wp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function mc(i,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function ib(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Zp.set(n),i.uniformMatrix2fv(this.addr,!1,Zp),Ve(e,n)}}function sb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Yp.set(n),i.uniformMatrix3fv(this.addr,!1,Yp),Ve(e,n)}}function rb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;qp.set(n),i.uniformMatrix4fv(this.addr,!1,qp),Ve(e,n)}}function ob(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function hb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function gc(i){return i.version===0&&(i.compareFunction=mu,i.needsUpdate=!0),i}function pb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=gc(dm):r=um,e.setTexture2D(t||r,s)}function mb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mm,s)}function gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=gc(fm):r=gm,e.setTextureCube(t||r,s)}function xb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pm,s)}function _b(i){switch(i){case 5126:return Qv;case 35664:return tb;case 35665:return eb;case 35666:return nb;case 35674:return ib;case 35675:return sb;case 35676:return rb;case 5124:case 35670:return ob;case 35667:case 35671:return ab;case 35668:case 35672:return lb;case 35669:case 35673:return cb;case 5125:return hb;case 36294:return ub;case 36295:return db;case 36296:return fb;case 35678:case 36198:case 36298:case 36306:case 35682:return pb;case 35679:case 36299:case 36307:return mb;case 35680:case 36300:case 36308:case 36293:return gb;case 36289:case 36303:case 36311:case 36292:return xb}}function yb(i,t){i.uniform1fv(this.addr,t)}function vb(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function bb(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function Mb(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function Sb(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wb(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tb(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Eb(i,t){i.uniform1iv(this.addr,t)}function Ab(i,t){i.uniform2iv(this.addr,t)}function Rb(i,t){i.uniform3iv(this.addr,t)}function Cb(i,t){i.uniform4iv(this.addr,t)}function Pb(i,t){i.uniform1uiv(this.addr,t)}function Ib(i,t){i.uniform2uiv(this.addr,t)}function Lb(i,t){i.uniform3uiv(this.addr,t)}function Nb(i,t){i.uniform4uiv(this.addr,t)}function Db(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=gc(dm):o=um;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Ob(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||mm,r[o])}function Ub(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=gc(fm):o=gm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fb(i,t,e){let n=this.cache,s=t.length,r=mc(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||pm,r[o])}function Bb(i){switch(i){case 5126:return yb;case 35664:return vb;case 35665:return bb;case 35666:return Mb;case 35674:return Sb;case 35675:return wb;case 35676:return Tb;case 5124:case 35670:return Eb;case 35667:case 35671:return Ab;case 35668:case 35672:return Rb;case 35669:case 35673:return Cb;case 5125:return Pb;case 36294:return Ib;case 36295:return Lb;case 36296:return Nb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}var Cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_b(e.type)}},Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bb(e.type)}},Iu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Kp(i,t){i.seq.push(t),i.map[t.id]=t}function kb(i,t,e){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let r=Eu.exec(n),o=Eu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Cu(a,i,t):new Pu(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Iu(a),Kp(e,u)),e=u}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);kb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function $p(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zb=37297,Gb=0;function Vb(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jp=new ne;function Hb(i){fe._getMatrix(Jp,fe.workingColorSpace,i);let t=`mat3( ${Jp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Gr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function jp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Vb(i.getShaderSource(t),a)}else return r}function Wb(i,t){let e=Hb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xb={[Qh]:"Linear",[tu]:"Reinhard",[eu]:"Cineon",[mo]:"ACESFilmic",[iu]:"AgX",[go]:"Neutral",[nu]:"Custom"};function qb(i,t){let e=Xb[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new N;function Yb(){fe.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ro).join(`
`)}function Kb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $b(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ro(i){return i!==""}function Qp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(Jb,jb)}function jb(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lu(e)}var Qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function em(i){return i.replace(Qb,t1)}function t1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var e1={[ls]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function n1(i){return e1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var i1={[Bi]:"ENVMAP_MODE_REFRACTION"};function s1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":i1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var r1={[wl]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[xp]:"ENVMAP_BLENDING_ADD"};function o1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":r1[i.combine]||"ENVMAP_BLENDING_NONE"}function a1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=n1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=s1(e),u=o1(e),p=Zb(e),f=Kb(r),d=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ro).join(`
`),g.length>0&&(g+=`
`)):(_=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ro).join(`
`),g=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ti?"#define TONE_MAPPING":"",e.toneMapping!==ti?le.tonemapping_pars_fragment:"",e.toneMapping!==ti?qb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,Wb("linearToOutputTexel",e.outputColorSpace),Yb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ro).join(`
`)),o=Lu(o),o=Qp(o,e),o=tm(o,e),a=Lu(a),a=Qp(a,e),a=tm(a,e),o=em(o),a=em(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=m+_+o,y=m+g+a,M=$p(s,s.VERTEX_SHADER,v),w=$p(s,s.FRAGMENT_SHADER,y);s.attachShader(d,M),s.attachShader(d,w),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function T(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(d)||"",W=s.getShaderInfoLog(M)||"",k=s.getShaderInfoLog(w)||"",A=B.trim(),O=W.trim(),z=k.trim(),G=!0,J=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,M,w);else{let Y=jp(s,M,"vertex"),Q=jp(s,w,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+A+`
`+Y+`
`+Q)}else A!==""?Jt("WebGLProgram: Program Info Log:",A):(O===""||z==="")&&(J=!1);J&&(I.diagnostics={runnable:G,programLog:A,vertexShader:{log:O,prefix:_},fragmentShader:{log:z,prefix:g}})}s.deleteShader(M),s.deleteShader(w),x=new hr(s,d),S=$b(s,d)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(d,zb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gb++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=w,this}var l1=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Du(t),e.set(t,n)),n}},Du=class{constructor(t){this.id=l1++,this.code=t,this.usedTimes=0}};function c1(i){return i===ki||i===So||i===wo}function h1(i,t,e,n,s,r){let o=new qs,a=new Nu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,S,P,I,B,W){let k=I.fog,A=B.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=t.get(x.envMap||O,z),J=p[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let Q=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,ft=Q!==void 0?Q.length:0,yt=0;A.morphAttributes.position!==void 0&&(yt=1),A.morphAttributes.normal!==void 0&&(yt=2),A.morphAttributes.color!==void 0&&(yt=3);let Dt,nt,bt,Ot;if(J){let zt=ii[J];Dt=zt.vertexShader,nt=zt.fragmentShader}else{Dt=x.vertexShader,nt=x.fragmentShader;let zt=a.getVertexShaderStage(x),ae=a.getFragmentShaderStage(x);a.update(x,zt,ae),bt=zt.id,Ot=ae.id}let H=i.getRenderTarget(),j=i.state.buffers.depth.getReversed(),_t=B.isInstancedMesh===!0,Tt=B.isBatchedMesh===!0,St=!!x.map,wt=!!x.matcap,Gt=!!G,et=Gt&&G.isPMREMTexture===!0,xt=!!x.aoMap,pt=!!x.lightMap,vt=!!x.bumpMap&&x.wireframe===!1,Pt=!!x.normalMap,L=!!x.displacementMap,D=!!x.emissiveMap,U=!!x.metalnessMap,F=!!x.roughnessMap,X=x.anisotropy>0,R=x.clearcoat>0,at=x.diffuseRoughness>0,K=x.dispersion>0,Z=x.retroreflectivity>0,it=x.iridescence>0,ut=x.sheen>0,tt=x.transmission>0,st=X&&!!x.anisotropyMap,E=R&&!!x.clearcoatMap,b=R&&!!x.clearcoatNormalMap,q=R&&!!x.clearcoatRoughnessMap,ct=at&&!!x.diffuseRoughnessMap,rt=it&&!!x.iridescenceMap,At=it&&!!x.iridescenceThicknessMap,It=ut&&!!x.sheenColorMap,dt=ut&&!!x.sheenRoughnessMap,mt=!!x.specularMap,Nt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,V=tt&&!!x.transmissionMap,gt=tt&&!!x.thicknessMap,Et=!!x.gradientMap,Lt=!!x.alphaMap,Ut=x.alphaTest>0,kt=!!x.alphaHash,Qt=!!x.extensions,Rt=ti;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let oe=et?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Zt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:nt,defines:x.defines,customVertexShaderID:bt,customFragmentShaderID:Ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:Tt,batchingColor:Tt&&B._colorsTexture!==null,instancing:_t,instancingColor:_t&&B.instanceColor!==null,instancingMorph:_t&&B.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:wt,envMap:Gt,envMapMode:Gt&&G.mapping,envMapPMREM:et,envMapMaxLod:et?oe.length-1:null,envMapSize:et?oe[0].width:null,aoMap:xt,lightMap:pt,bumpMap:vt,normalMap:Pt,displacementMap:L,emissiveMap:D,normalMapObjectSpace:Pt&&x.normalMapType===vp,normalMapTangentSpace:Pt&&x.normalMapType===To,packedNormalMap:Pt&&x.normalMapType===To&&c1(x.normalMap.format),metalnessMap:U,roughnessMap:F,anisotropy:X,anisotropyMap:st,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:at,diffuseRoughnessMap:ct,dispersion:K,retroreflection:Z,iridescence:it,iridescenceMap:rt,iridescenceThicknessMap:At,sheen:ut,sheenColorMap:It,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Nt,specularIntensityMap:Wt,transmission:tt,transmissionMap:V,thicknessMap:gt,gradientMap:Et,opaque:x.transparent===!1&&x.blending===lr&&x.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ut,alphaHash:kt,combine:x.combine,mapUv:St&&f(x.map.channel),aoMapUv:xt&&f(x.aoMap.channel),lightMapUv:pt&&f(x.lightMap.channel),bumpMapUv:vt&&f(x.bumpMap.channel),normalMapUv:Pt&&f(x.normalMap.channel),displacementMapUv:L&&f(x.displacementMap.channel),emissiveMapUv:D&&f(x.emissiveMap.channel),metalnessMapUv:U&&f(x.metalnessMap.channel),roughnessMapUv:F&&f(x.roughnessMap.channel),anisotropyMapUv:st&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:At&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:It&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(x.sheenRoughnessMap.channel),specularMapUv:mt&&f(x.specularMap.channel),specularColorMapUv:Nt&&f(x.specularColorMap.channel),specularIntensityMapUv:Wt&&f(x.specularIntensityMap.channel),transmissionMapUv:V&&f(x.transmissionMap.channel),thicknessMapUv:gt&&f(x.thicknessMap.channel),alphaMapUv:Lt&&f(x.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Pt||X),vertexNormals:!!A.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!A.attributes.uv&&(St||Lt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||A.attributes.normal===void 0&&Pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:j,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===ye,decodeVideoTextureEmissive:D&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===ye,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Qt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&x.extensions.multiDraw===!0||Tt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=p[x.type],P;if(S){let I=ii[S];P=Fp.clone(I.uniforms)}else P=x.uniforms;return P}function y(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new a1(i,S,x,s),c.push(P),h.set(S,P)),P}function M(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:T}}function u1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function im(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function sm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,d,_,g,m){let v=i[t];return v===void 0?(v={id:p.id,object:p,geometry:f,material:d,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:m},i[t]=v):(v.id=p.id,v.object=p,v.geometry=f,v.material=d,v.materialVariant=o(p),v.groupOrder=_,v.renderOrder=p.renderOrder,v.z=g,v.group=m),t++,v}function l(p,f,d,_,g,m,v){v.reversedDepth===!0&&(g=-g);let y=a(p,f,d,_,g,m);d.transmission>0?n.push(y):d.transparent===!0?s.push(y):e.push(y)}function c(p,f,d,_,g,m){let v=a(p,f,d,_,g,m);d.transmission>0?n.unshift(v):d.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,f){e.length>1&&e.sort(p||d1),n.length>1&&n.sort(f||im),s.length>1&&s.sort(f||im)}function u(){for(let p=t,f=i.length;p<f;p++){let d=i[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function f1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new sm,i.set(n,[o])):s>=r.length?(o=new sm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new jt};break;case"SpotLight":e={position:new N,direction:new N,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function m1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var g1=0;function x1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _1(i){let t=new p1,e=m1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ce,o=new ce;function a(c){let h=0,u=0,p=0,f=0,d=0,_=0,g=0,m=0,v=0,y=0,M=0,w=0,T=0,x=0,S=0,P=0;c.sort(x1);for(let B=0,W=c.length;B<W;B++){let k=c[B],A=k.color,O=k.intensity,z=k.distance,G=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===ki?G=k.shadow.map.texture:G=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=A.r*O,u+=A.g*O,p+=A.b*O;else if(k.isSunLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,Q=e.get(k);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[d]=Q,n.sunShadowMap[d]=G;let ft=Y.getViewportCount();for(let yt=0;yt<ft;yt++)n.sunShadowMatrix[_+yt]=Y.getMatrix(yt),n.sunShadowCascade[_+yt]=Y._cascadeData[yt];_+=ft,d++}n.sun[f]=J,f++}else if(k.isDirectionalLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let Y=k.shadow,Q=e.get(k);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=k.shadow.matrix,w++}n.directional[g]=J,g++}else if(k.isSpotLight){let J=t.get(k);J.position.setFromMatrixPosition(k.matrixWorld),J.color.copy(A).multiplyScalar(O),J.distance=z,J.coneCos=Math.cos(k.angle),J.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),J.decay=k.decay,n.spot[v]=J;let Y=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,Y.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[v]=Y.matrix,k.castShadow){let Q=e.get(k);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[v]=Q,n.spotShadowMap[v]=G,x++}v++}else if(k.isRectAreaLight){let J=t.get(k);J.color.copy(A).multiplyScalar(O),J.halfWidth.set(k.width*.5,0,0),J.halfHeight.set(0,k.height*.5,0),n.rectArea[y]=J,y++}else if(k.isPointLight){let J=t.get(k);if(J.color.copy(k.color).multiplyScalar(k.intensity),J.distance=k.distance,J.decay=k.decay,k.castShadow){let Y=k.shadow,Q=e.get(k);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[m]=Q,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=k.shadow.matrix,T++}n.point[m]=J,m++}else if(k.isHemisphereLight){let J=t.get(k);J.skyColor.copy(k.color).multiplyScalar(O),J.groundColor.copy(k.groundColor).multiplyScalar(O),n.hemi[M]=J,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==v||I.rectAreaLength!==y||I.hemiLength!==M||I.numSunShadows!==d||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=v,n.rectArea.length=y,n.point.length=m,n.hemi.length=M,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=v,I.rectAreaLength=y,I.hemiLength=M,I.numSunShadows=d,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=S,n.version=g1++)}function l(c,h){let u=0,p=0,f=0,d=0,_=0,g=0,m=h.matrixWorldInverse;for(let v=0,y=c.length;v<y;v++){let M=c[v];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),u++}else if(M.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(M.isSpotLight){let w=n.spot[d];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),d++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function rm(i){let t=new _1(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),s.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function y1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new rm(i),t.set(s,[a])):r>=o.length?(a=new rm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var v1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b1=`uniform sampler2D shadow_pass;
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
}`,M1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],S1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],om=new ce,Ao=new N,Au=new N;function w1(i,t,e){let n=new Pi,s=new Mt,r=new Mt,o=new Me,a=new ul,l=new dl,c={},h=e.maxTextureSize,u={[Fi]:$e,[$e]:Fi,[we]:we},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:v1,fragmentShader:b1}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new ve;d.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let m=this.type;this.render=function(T,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Jf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),W=i.state;W.setBlending(cs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(O=>O.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,O=T.length;A<O;A++){let z=T[A],G=z.shadow;if(G===void 0){Jt("WebGLShadowMap:",z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let J=G.getFrameExtents();s.multiply(J),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,G.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=Y,G.map===null||k===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===ar){if(z.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new _n(s.x,s.y,{format:ki,type:kn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),G.map.texture.name=z.name+".shadowMap",G.map.depthTexture=new mi(s.x,s.y,pn),G.map.depthTexture.name=z.name+".shadowMapDepth",G.map.depthTexture.format=Jn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe}else z.isPointLight?(G.map=new Co(s.x),G.map.depthTexture=new $r(s.x,Bn)):(G.map=new _n(s.x,s.y),G.map.depthTexture=new mi(s.x,s.y,Bn)),G.map.depthTexture.name=z.name+".shadowMap",G.map.depthTexture.format=Jn,this.type===ls?(G.map.depthTexture.compareFunction=Y?pu:fu,G.map.depthTexture.minFilter=hn,G.map.depthTexture.magFilter=hn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pe,G.map.depthTexture.magFilter=Pe);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let Q=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();z.isPointLight!==!0&&G.updateMatrices(z,S);let ft=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:S.layers;for(let yt=0;yt<Q;yt++){let Dt=G.getCamera(yt);if(z.isPointLight){let nt=G.camera,bt=G.matrix,Ot=z.distance||nt.far;Ot!==nt.far&&(nt.far=Ot,nt.updateProjectionMatrix()),Ao.setFromMatrixPosition(z.matrixWorld),nt.position.copy(Ao),Au.copy(nt.position),Au.add(M1[yt]),nt.up.copy(S1[yt]),nt.lookAt(Au),nt.updateMatrixWorld(),bt.makeTranslation(-Ao.x,-Ao.y,-Ao.z),om.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),G._frustum.setFromProjectionMatrix(om,nt.coordinateSystem,nt.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(G.map),i.clear());let nt=G.getViewport(yt);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),W.viewport(o)}n=G.getFrustum(yt),M(x,S,Dt,z,ft,this.type)}G.isPointLightShadow!==!0&&this.type===ar&&v(G,S),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,B)};function v(T,x){let S=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new _n(s.x,s.y,{format:ki,type:kn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,p,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function y(T,x,S,P){let I=null,B=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)I=B;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=I.uuid,k=x.uuid,A=c[W];A===void 0&&(A={},c[W]=A);let O=A[k];O===void 0&&(O=I.clone(),A[k]=O,x.addEventListener("dispose",w)),I=O}if(I.visible=x.visible,I.wireframe=x.wireframe,P===ar?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:u[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=S}return I}function M(T,x,S,P,I,B){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===ar)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let A=t.update(T),O=T.material;if(Array.isArray(O)){let z=A.groups;for(let G=0,J=z.length;G<J;G++){let Y=z[G],Q=O[Y.materialIndex];if(Q&&Q.visible){let ft=y(T,Q,P,B);T.onBeforeShadow(i,T,x,S,A,ft,Y),i.renderBufferDirect(S,null,A,ft,T,Y),T.onAfterShadow(i,T,x,S,A,ft,Y)}}}else if(O.visible){let z=y(T,O,P,B);T.onBeforeShadow(i,T,x,S,A,z,null),i.renderBufferDirect(S,null,A,z,T,null),T.onAfterShadow(i,T,x,S,A,z,null)}}let k=T.children;for(let A=0,O=k.length;A<O;A++)M(k[A],x,S,P,I,B)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function T1(i,t){function e(){let V=!1,gt=new Me,Et=null,Lt=new Me(0,0,0,0);return{setMask:function(Ut){Et!==Ut&&!V&&(i.colorMask(Ut,Ut,Ut,Ut),Et=Ut)},setLocked:function(Ut){V=Ut},setClear:function(Ut,kt,Qt,Rt,oe){oe===!0&&(Ut*=Rt,kt*=Rt,Qt*=Rt),gt.set(Ut,kt,Qt,Rt),Lt.equals(gt)===!1&&(i.clearColor(Ut,kt,Qt,Rt),Lt.copy(gt))},reset:function(){V=!1,Et=null,Lt.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,Et=null,Lt=null,Ut=null;return{setReversed:function(kt){if(gt!==kt){let Qt=t.get("EXT_clip_control");kt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),gt=kt;let Rt=Ut;Ut=null,this.setClear(Rt)}},getReversed:function(){return gt},setTest:function(kt){kt?j(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(kt){Et!==kt&&!V&&(i.depthMask(kt),Et=kt)},setFunc:function(kt){if(gt&&(kt=Pp[kt]),Lt!==kt){switch(kt){case za:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Wa:i.depthFunc(i.GEQUAL);break;case Xa:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=kt}},setLocked:function(kt){V=kt},setClear:function(kt){Ut!==kt&&(Ut=kt,gt&&(kt=1-kt),i.clearDepth(kt))},reset:function(){V=!1,Et=null,Lt=null,Ut=null,gt=!1}}}function s(){let V=!1,gt=null,Et=null,Lt=null,Ut=null,kt=null,Qt=null,Rt=null,oe=null;return{setTest:function(Zt){V||(Zt?j(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Zt){gt!==Zt&&!V&&(i.stencilMask(Zt),gt=Zt)},setFunc:function(Zt,zt,ae){(Et!==Zt||Lt!==zt||Ut!==ae)&&(i.stencilFunc(Zt,zt,ae),Et=Zt,Lt=zt,Ut=ae)},setOp:function(Zt,zt,ae){(kt!==Zt||Qt!==zt||Rt!==ae)&&(i.stencilOp(Zt,zt,ae),kt=Zt,Qt=zt,Rt=ae)},setLocked:function(Zt){V=Zt},setClear:function(Zt){oe!==Zt&&(i.clearStencil(Zt),oe=Zt)},reset:function(){V=!1,gt=null,Et=null,Lt=null,Ut=null,kt=null,Qt=null,Rt=null,oe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,d=[],_=null,g=!1,m=null,v=null,y=null,M=null,w=null,T=null,x=null,S=new jt(0,0,0),P=0,I=!1,B=null,W=null,k=null,A=null,O=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),G=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),G=J>=2);let Q=null,ft={},yt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),nt=new Me().fromArray(yt),bt=new Me().fromArray(Dt);function Ot(V,gt,Et,Lt){let Ut=new Uint8Array(4),kt=i.createTexture();i.bindTexture(V,kt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<Et;Qt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(gt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return kt}let H={};H[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(i.DEPTH_TEST),o.setFunc(Vs),Pt(!1),L(Zh),j(i.CULL_FACE),pt(cs);function j(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function _t(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Tt(V,gt){return V===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===gt&&p[i.READ_FRAMEBUFFER]===gt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,gt),p[i.DRAW_FRAMEBUFFER]=gt,p[i.READ_FRAMEBUFFER]=gt,!0):p[V]===gt?!1:(i.bindFramebuffer(V,gt),p[V]=gt,!0)}function St(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),p[V]||null}function wt(V,gt){let Et=d,Lt=!1;if(V){Et=f.get(gt),Et===void 0&&(Et=[],f.set(gt,Et));let Ut=V.textures;if(Et.length!==Ut.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,Qt=Ut.length;kt<Qt;kt++)Et[kt]=i.COLOR_ATTACHMENT0+kt;Et.length=Ut.length,Lt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(Et)}function Gt(V){return _!==V?(i.useProgram(V),_=V,!0):!1}let et={[us]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};et[ep]=i.MIN,et[np]=i.MAX;let xt={[ip]:i.ZERO,[sp]:i.ONE,[rp]:i.SRC_COLOR,[Jh]:i.SRC_ALPHA,[up]:i.SRC_ALPHA_SATURATE,[cp]:i.DST_COLOR,[ap]:i.DST_ALPHA,[op]:i.ONE_MINUS_SRC_COLOR,[jh]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[lp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[fp]:i.ONE_MINUS_CONSTANT_COLOR,[pp]:i.CONSTANT_ALPHA,[mp]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(V,gt,Et,Lt,Ut,kt,Qt,Rt,oe,Zt){if(V===cs){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),V!==jf){if(V!==m||Zt!==I){if((v!==us||w!==us)&&(i.blendEquation(i.FUNC_ADD),v=us,w=us),Zt)switch(V){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $h:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:$t("WebGLState: Invalid blending: ",V);break}else switch(V){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $h:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",V);break}y=null,M=null,T=null,x=null,S.set(0,0,0),P=0,m=V,I=Zt}return}Ut=Ut||gt,kt=kt||Et,Qt=Qt||Lt,(gt!==v||Ut!==w)&&(i.blendEquationSeparate(et[gt],et[Ut]),v=gt,w=Ut),(Et!==y||Lt!==M||kt!==T||Qt!==x)&&(i.blendFuncSeparate(xt[Et],xt[Lt],xt[kt],xt[Qt]),y=Et,M=Lt,T=kt,x=Qt),(Rt.equals(S)===!1||oe!==P)&&(i.blendColor(Rt.r,Rt.g,Rt.b,oe),S.copy(Rt),P=oe),m=V,I=!1}function vt(V,gt){V.side===we?_t(i.CULL_FACE):j(i.CULL_FACE);let Et=V.side===$e;gt&&(Et=!Et),Pt(Et),V.blending===lr&&V.transparent===!1?pt(cs):pt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Lt=V.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),U(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(V){B!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),B=V)}function L(V){V!==Kf?(j(i.CULL_FACE),V!==W&&(V===Zh?i.cullFace(i.BACK):V===$f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),W=V}function D(V){V!==k&&(G&&i.lineWidth(V),k=V)}function U(V,gt,Et){V?(j(i.POLYGON_OFFSET_FILL),(A!==gt||O!==Et)&&(A=gt,O=Et,o.getReversed()&&(gt=-gt,Et=-Et),i.polygonOffset(gt,Et))):_t(i.POLYGON_OFFSET_FILL)}function F(V){V?j(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function X(V){V===void 0&&(V=i.TEXTURE0+z-1),Q!==V&&(i.activeTexture(V),Q=V)}function R(V,gt,Et){Et===void 0&&(Q===null?Et=i.TEXTURE0+z-1:Et=Q);let Lt=ft[Et];Lt===void 0&&(Lt={type:void 0,texture:void 0},ft[Et]=Lt),(Lt.type!==V||Lt.texture!==gt)&&(Q!==Et&&(i.activeTexture(Et),Q=Et),i.bindTexture(V,gt||H[V]),Lt.type=V,Lt.texture=gt)}function at(){let V=ft[Q];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function it(){try{i.texSubImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function ut(){try{i.texSubImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function E(){try{i.texStorage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function b(){try{i.texStorage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function q(){try{i.texImage2D(...arguments)}catch(V){$t("WebGLState:",V)}}function ct(){try{i.texImage3D(...arguments)}catch(V){$t("WebGLState:",V)}}function rt(V){return u[V]!==void 0?u[V]:i.getParameter(V)}function At(V,gt){u[V]!==gt&&(i.pixelStorei(V,gt),u[V]=gt)}function It(V){nt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),nt.copy(V))}function dt(V){bt.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),bt.copy(V))}function mt(V,gt){let Et=c.get(gt);Et===void 0&&(Et=new WeakMap,c.set(gt,Et));let Lt=Et.get(V);Lt===void 0&&(Lt=i.getUniformBlockIndex(gt,V.name),i.uniformBlockBinding(gt,Lt,Lt),Et.set(V,Lt))}function Nt(V,gt,Et){let Ut=c.get(gt).get(V);l[Ut]!==Et&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Et),l[Ut]=Et)}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ft={},p={},l={},f=new WeakMap,d=[],_=null,g=!1,m=null,v=null,y=null,M=null,w=null,T=null,x=null,S=new jt(0,0,0),P=0,I=!1,B=null,W=null,k=null,A=null,O=null,nt.set(0,0,i.canvas.width,i.canvas.height),bt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:_t,bindFramebuffer:Tt,getBoundFramebuffer:St,drawBuffers:wt,useProgram:Gt,setBlending:pt,setMaterial:vt,setFlipSided:Pt,setCullFace:L,setLineWidth:D,setPolygonOffset:U,setScissorTest:F,activeTexture:X,bindTexture:R,unbindTexture:at,compressedTexImage2D:K,compressedTexImage3D:Z,texImage2D:q,texImage3D:ct,pixelStorei:At,getParameter:rt,updateUBOMapping:mt,uniformBlockBinding:Nt,texStorage2D:E,texStorage3D:b,texSubImage2D:it,texSubImage3D:ut,compressedTexSubImage2D:tt,compressedTexSubImage3D:st,scissor:It,viewport:dt,reset:Wt}}function E1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,_=new FinalizationRegistry(E=>d.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return g?new OffscreenCanvas(E,b):Vr("canvas")}function v(E,b,q){let ct=1,rt=st(E);if((rt.width>q||rt.height>q)&&(ct=q/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let At=Math.floor(ct*rt.width),It=Math.floor(ct*rt.height);p===void 0&&(p=m(At,It));let dt=b?m(At,It):p;return dt.width=At,dt.height=It,dt.getContext("2d").drawImage(E,0,0,At,It),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+At+"x"+It+")."),dt}else return"data"in E&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function y(E){return E.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function M(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,b,q,ct,rt,At=!1){if(E!==null){if(i[E]!==void 0)return i[E];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let It;ct&&(It=t.get("EXT_texture_norm16"),It||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=b;if(b===i.RED&&(q===i.FLOAT&&(dt=i.R32F),q===i.HALF_FLOAT&&(dt=i.R16F),q===i.UNSIGNED_BYTE&&(dt=i.R8),q===i.UNSIGNED_SHORT&&It&&(dt=It.R16_EXT),q===i.SHORT&&It&&(dt=It.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(dt=i.R8UI),q===i.UNSIGNED_SHORT&&(dt=i.R16UI),q===i.UNSIGNED_INT&&(dt=i.R32UI),q===i.BYTE&&(dt=i.R8I),q===i.SHORT&&(dt=i.R16I),q===i.INT&&(dt=i.R32I)),b===i.RG&&(q===i.FLOAT&&(dt=i.RG32F),q===i.HALF_FLOAT&&(dt=i.RG16F),q===i.UNSIGNED_BYTE&&(dt=i.RG8),q===i.UNSIGNED_SHORT&&It&&(dt=It.RG16_EXT),q===i.SHORT&&It&&(dt=It.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(dt=i.RG8UI),q===i.UNSIGNED_SHORT&&(dt=i.RG16UI),q===i.UNSIGNED_INT&&(dt=i.RG32UI),q===i.BYTE&&(dt=i.RG8I),q===i.SHORT&&(dt=i.RG16I),q===i.INT&&(dt=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),q===i.UNSIGNED_INT&&(dt=i.RGB32UI),q===i.BYTE&&(dt=i.RGB8I),q===i.SHORT&&(dt=i.RGB16I),q===i.INT&&(dt=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),q===i.UNSIGNED_INT&&(dt=i.RGBA32UI),q===i.BYTE&&(dt=i.RGBA8I),q===i.SHORT&&(dt=i.RGBA16I),q===i.INT&&(dt=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&It&&(dt=It.RGB16_EXT),q===i.SHORT&&It&&(dt=It.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),b===i.RGBA){let mt=At?Gr:fe.getTransfer(rt);q===i.FLOAT&&(dt=i.RGBA32F),q===i.HALF_FLOAT&&(dt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(dt=mt===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&It&&(dt=It.RGBA16_EXT),q===i.SHORT&&It&&(dt=It.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(E,b){let q;return E?b===null||b===Bn||b===fs?q=i.DEPTH24_STENCIL8:b===pn?q=i.DEPTH32F_STENCIL8:b===cr&&(q=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bn||b===fs?q=i.DEPTH_COMPONENT24:b===pn?q=i.DEPTH_COMPONENT32F:b===cr&&(q=i.DEPTH_COMPONENT16),q}function S(E,b){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pe&&E.minFilter!==hn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function P(E){let b=new WeakRef(E);n.get(E).__ref=b,d.add(b),_.register(E,b,b)}function I(E){let b=n.get(E).__ref;b!==void 0&&(d.delete(b),_.unregister(b))}function B(E){k(E.target)}function W(E){A(E.target)}function k(E){E.removeEventListener("dispose",B),I(E),z(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function A(E){E.removeEventListener("dispose",W),I(E),J(E)}function O(){for(let E of d){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?A(b):k(b))}d.clear(),u.clear()}function z(E){let b=n.get(E);if(b.__webglInit===void 0)return;let q=E.source,ct=f.get(q);if(ct){let rt=ct[b.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&G(E),Object.keys(ct).length===0&&f.delete(q)}n.remove(E)}function G(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let q=E.source,ct=f.get(q);delete ct[b.__cacheKey],o.memory.textures--}function J(E){let b=n.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=E.depthTexture;if(q&&q.renderTarget===E&&k(q),E.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let At=0;At<b.__webglFramebuffer[rt].length;At++)i.deleteFramebuffer(b.__webglFramebuffer[rt][At]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ct=E.textures;for(let rt=0,At=ct.length;rt<At;rt++){let It=n.get(ct[rt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(E)}let Y=0;function Q(){Y=0}function ft(){return Y}function yt(E){Y=E}function Dt(){let E=Y;return E>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,E}function nt(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function bt(E,b){let q=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&q.__version!==E.version){let ct=E.image;if(ct===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(q,E,b);return}}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function Ot(E,b){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){pt(q,E,b);return}else E.isExternalTexture&&(q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function H(E,b){let q=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&q.__version!==E.version){pt(q,E,b);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function j(E,b){let q=n.get(E);if(E.version>0&&q.__version!==E.version){vt(q,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let _t={[Ri]:i.REPEAT,[Kn]:i.CLAMP_TO_EDGE,[Ya]:i.MIRRORED_REPEAT},Tt={[Pe]:i.NEAREST,[Tl]:i.NEAREST_MIPMAP_NEAREST,[ru]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[_p]:i.LINEAR_MIPMAP_NEAREST,[ds]:i.LINEAR_MIPMAP_LINEAR},St={[Mp]:i.NEVER,[mu]:i.ALWAYS,[Sp]:i.LESS,[fu]:i.LEQUAL,[wp]:i.EQUAL,[pu]:i.GEQUAL,[Tp]:i.GREATER,[Ep]:i.NOTEQUAL};function wt(E,b){let q=b.magFilter,ct=b.minFilter;if(b.type===pn&&b.format!==Jn&&b.format!==ei&&t.has("OES_texture_float_linear")===!1&&((q!==Pe||ct!==Pe&&ct!==Tl)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Pe,ct=ct!==Pe&&ct!==hn&&b.mipmaps.length>0?Tl:Pe),i.texParameteri(E,i.TEXTURE_WRAP_S,_t[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,_t[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,_t[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Tt[q]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Tt[ct]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pe||b.minFilter!==ru&&b.minFilter!==ds||b.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Gt(E,b){let q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",B),P(b));let ct=b.source,rt=f.get(ct);rt===void 0&&(rt={},f.set(ct,rt));let At=nt(b);if(At!==E.__cacheKey){rt[At]===void 0&&(rt[At]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[At].usedTimes++;let It=rt[E.__cacheKey];It!==void 0&&(rt[E.__cacheKey].usedTimes--,It.usedTimes===0&&G(b)),E.__cacheKey=At,E.__webglTexture=rt[At].texture}return q}function et(E,b,q){return Math.floor(Math.floor(E/q)/b)}function xt(E,b,q,ct){let At=E.updateRanges;if(At.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,ct,b.data);else{At.sort((Wt,V)=>Wt.start-V.start);let It=0;for(let Wt=1;Wt<At.length;Wt++){let V=At[It],gt=At[Wt],Et=V.start+V.count,Lt=et(gt.start,b.width,4),Ut=et(V.start,b.width,4);gt.start<=Et+1&&Lt===Ut&&et(gt.start+gt.count-1,b.width,4)===Lt?V.count=Math.max(V.count,gt.start+gt.count-V.start):(++It,At[It]=gt)}At.length=It+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Wt=0,V=At.length;Wt<V;Wt++){let gt=At[Wt],Et=Math.floor(gt.start/4),Lt=Math.ceil(gt.count/4),Ut=Et%b.width,kt=Math.floor(Et/b.width),Qt=Lt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,kt,Qt,Rt,q,ct,b.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function pt(E,b,q){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Gt(E,b),At=b.source;e.bindTexture(ct,E.__webglTexture,i.TEXTURE0+q);let It=n.get(At);if(At.version!==It.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Rt=fe.getPrimaries(fe.workingColorSpace),oe=b.colorSpace===_i?null:fe.getPrimaries(b.colorSpace),Zt=b.colorSpace===_i||Rt===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let mt=v(b.image,!1,s.maxTextureSize);mt=tt(b,mt);let Nt=r.convert(b.format,b.colorSpace),Wt=r.convert(b.type),V=T(b.internalFormat,Nt,Wt,b.normalized,b.colorSpace,b.isVideoTexture);wt(ct,b);let gt,Et=b.mipmaps,Lt=b.isVideoTexture!==!0,Ut=It.__version===void 0||rt===!0,kt=At.dataReady,Qt=S(b,mt);if(b.isDepthTexture)V=x(b.format===ei,b.type),Ut&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,V,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,V,mt.width,mt.height,0,Nt,Wt,null));else if(b.isDataTexture)if(Et.length>0){Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,V,Et[0].width,Et[0].height);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)gt=Et[Rt],Lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,gt.width,gt.height,Nt,Wt,gt.data):e.texImage2D(i.TEXTURE_2D,Rt,V,gt.width,gt.height,0,Nt,Wt,gt.data);b.generateMipmaps=!1}else Lt?(Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,V,mt.width,mt.height),kt&&xt(b,mt,Nt,Wt)):e.texImage2D(i.TEXTURE_2D,0,V,mt.width,mt.height,0,Nt,Wt,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Lt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,V,Et[0].width,Et[0].height,mt.depth);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)if(gt=Et[Rt],b.format!==zn)if(Nt!==null)if(Lt){if(kt)if(b.layerUpdates.size>0){let Zt=Tu(gt.width,gt.height,b.format,b.type);for(let zt of b.layerUpdates){let ae=gt.data.subarray(zt*Zt/gt.data.BYTES_PER_ELEMENT,(zt+1)*Zt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,zt,gt.width,gt.height,1,Nt,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,gt.width,gt.height,mt.depth,Nt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,V,gt.width,gt.height,mt.depth,0,gt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?kt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,gt.width,gt.height,mt.depth,Nt,Wt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,V,gt.width,gt.height,mt.depth,0,Nt,Wt,gt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,Qt,V,Et[0].width,Et[0].height);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)gt=Et[Rt],b.format!==zn?Nt!==null?Lt?kt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,V,gt.width,gt.height,0,gt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,gt.width,gt.height,Nt,Wt,gt.data):e.texImage2D(i.TEXTURE_2D,Rt,V,gt.width,gt.height,0,Nt,Wt,gt.data)}else if(b.isDataArrayTexture)if(Lt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,V,mt.width,mt.height,mt.depth),kt)if(b.layerUpdates.size>0){let Rt=Tu(mt.width,mt.height,b.format,b.type);for(let oe of b.layerUpdates){let Zt=mt.data.subarray(oe*Rt/mt.data.BYTES_PER_ELEMENT,(oe+1)*Rt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,mt.width,mt.height,1,Nt,Wt,Zt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Wt,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,mt.width,mt.height,mt.depth,0,Nt,Wt,mt.data);else if(b.isData3DTexture)Lt?(Ut&&e.texStorage3D(i.TEXTURE_3D,Qt,V,mt.width,mt.height,mt.depth),kt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Nt,Wt,mt.data)):e.texImage3D(i.TEXTURE_3D,0,V,mt.width,mt.height,mt.depth,0,Nt,Wt,mt.data);else if(b.isFramebufferTexture){if(Ut)if(Lt)e.texStorage2D(i.TEXTURE_2D,Qt,V,mt.width,mt.height);else{let Rt=mt.width,oe=mt.height;for(let Zt=0;Zt<Qt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,V,Rt,oe,0,Nt,Wt,null),Rt>>=1,oe>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Rt=i.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==Rt){Rt.appendChild(mt),u.add(b),Rt.onpaint=ae=>{let Oe=ae.changedElements;for(let Tn of u)Oe.includes(Tn.image)&&(Tn.needsUpdate=!0)},Rt.requestPaint();return}let oe;try{oe=Rt.getElementImageDefaultSize(mt)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;Rt.requestPaint();return}let Zt=Math.ceil(oe.width),zt=Math.ceil(oe.height);if(Zt===0||zt===0)return;(Ut||E.__width!==Zt||E.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Zt,E.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Zt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Lt&&Ut){let Rt=st(Et[0]);e.texStorage2D(i.TEXTURE_2D,Qt,V,Rt.width,Rt.height)}for(let Rt=0,oe=Et.length;Rt<oe;Rt++)gt=Et[Rt],Lt?kt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,Nt,Wt,gt):e.texImage2D(i.TEXTURE_2D,Rt,V,Nt,Wt,gt);b.generateMipmaps=!1}else if(Lt){if(Ut){let Rt=st(mt);e.texStorage2D(i.TEXTURE_2D,Qt,V,Rt.width,Rt.height)}kt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,Wt,mt)}else e.texImage2D(i.TEXTURE_2D,0,V,Nt,Wt,mt);y(b)&&b.mipmapsAutoUpdate===!0&&M(ct),It.__version=At.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function vt(E,b,q){if(b.image.length!==6)return;let ct=Gt(E,b),rt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+q);let At=n.get(rt);if(rt.version!==At.__version||ct===!0){e.activeTexture(i.TEXTURE0+q);let It=fe.getPrimaries(fe.workingColorSpace),dt=b.colorSpace===_i?null:fe.getPrimaries(b.colorSpace),mt=b.colorSpace===_i||It===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Nt=b.isCompressedTexture||b.image[0].isCompressedTexture,Wt=b.image[0]&&b.image[0].isDataTexture,V=[];for(let zt=0;zt<6;zt++)!Nt&&!Wt?V[zt]=v(b.image[zt],!0,s.maxCubemapSize):V[zt]=Wt?b.image[zt].image:b.image[zt],V[zt]=tt(b,V[zt]);let gt=V[0],Et=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),Ut=T(b.internalFormat,Et,Lt,b.normalized,b.colorSpace),kt=b.isVideoTexture!==!0,Qt=At.__version===void 0||ct===!0,Rt=rt.dataReady,oe=S(b,gt);wt(i.TEXTURE_CUBE_MAP,b);let Zt;if(b.isDepthTexture){if(Ut=x(b.format===ei,b.type),Qt)if(kt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,gt.width,gt.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,gt.width,gt.height,0,Et,Lt,null)}else if(Nt){kt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ut,gt.width,gt.height);for(let zt=0;zt<6;zt++){Zt=V[zt].mipmaps;for(let ae=0;ae<Zt.length;ae++){let Oe=Zt[ae];b.format!==zn?Et!==null?kt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae,0,0,Oe.width,Oe.height,Et,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae,Ut,Oe.width,Oe.height,0,Oe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae,0,0,Oe.width,Oe.height,Et,Lt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae,Ut,Oe.width,Oe.height,0,Et,Lt,Oe.data)}}}else{if(Zt=b.mipmaps,kt&&Qt){Zt.length>0&&oe++;let zt=st(V[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ut,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Wt){kt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,V[zt].width,V[zt].height,Et,Lt,V[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,V[zt].width,V[zt].height,0,Et,Lt,V[zt].data);for(let ae=0;ae<Zt.length;ae++){let Tn=Zt[ae].image[zt].image;kt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae+1,0,0,Tn.width,Tn.height,Et,Lt,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae+1,Ut,Tn.width,Tn.height,0,Et,Lt,Tn.data)}}else{kt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,Et,Lt,V[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Ut,Et,Lt,V[zt]);for(let ae=0;ae<Zt.length;ae++){let Oe=Zt[ae];kt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae+1,0,0,Et,Lt,Oe.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,ae+1,Ut,Et,Lt,Oe.image[zt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),At.__version=rt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Pt(E,b,q,ct,rt,At){let It=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),mt=T(q.internalFormat,It,dt,q.normalized,q.colorSpace),Nt=n.get(b),Wt=n.get(q);if(Wt.__renderTarget=b,!Nt.__hasExternalTextures){let V=Math.max(1,b.width>>At),gt=Math.max(1,b.height>>At);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,At,mt,V,gt,b.depth,0,It,dt,null):e.texImage2D(rt,At,mt,V,gt,0,It,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,Wt.__webglTexture,0,Z(b)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,Wt.__webglTexture,At),e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(E,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let ct=b.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,At=x(b.stencilBuffer,rt),It=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;it(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),At,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),At,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,At,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,E)}else{let ct=b.textures;for(let rt=0;rt<ct.length;rt++){let At=ct[rt],It=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),mt=T(At.internalFormat,It,dt,At.normalized,At.colorSpace);it(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z(b),mt,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z(b),mt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,mt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(E,b,q){let ct=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(b.depthTexture);rt.__renderTarget=b;let At=ct?b.depthTexture.image[0]:b.depthTexture.image;(!rt.__webglTexture||At.width!==b.width||At.height!==b.height)&&(At.width=b.width,At.height=b.height,b.depthTexture.needsUpdate=!0),ct?j(b.depthTexture,0):bt(b.depthTexture,0);let It=rt.__webglTexture,dt=Z(b),mt=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Nt=b.depthTexture.format===ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Jn)it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,It,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,It,0);else if(b.depthTexture.format===ei)it(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,mt,It,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,mt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(E){let b=n.get(E),q=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ct=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){let rt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),b.__depthDisposeCallback=rt}b.__boundDepthTexture=ct}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let ct=0;ct<6;ct++)D(b.__webglFramebuffer[ct],E,ct);else E.texture.mipmaps.length>0?D(b.__webglFramebuffer[0],E,0):D(b.__webglFramebuffer,E,0);else if(q){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),L(b.__webglDepthbuffer[ct],E,!1);else{let rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,At)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),L(b.__webglDepthbuffer,E,!1);else{let rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,At),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,At)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(E,b,q){let ct=n.get(E);b!==void 0&&Pt(ct.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&U(E)}function X(E){let b=E.texture,q=n.get(E),ct=n.get(b);E.addEventListener("dispose",W),P(E);let rt=E.textures,At=E.isWebGLCubeRenderTarget===!0,It=rt.length>1;if(It||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,o.memory.textures++),At){q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps.length>0){q.__webglFramebuffer[dt]=[];for(let mt=0;mt<b.mipmaps.length;mt++)q.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else q.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)q.__webglFramebuffer[dt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(It)for(let dt=0,mt=rt.length;dt<mt;dt++){let Nt=n.get(rt[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&it(E)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let mt=rt[dt];q.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let Nt=r.convert(mt.format,mt.colorSpace),Wt=r.convert(mt.type),V=T(mt.internalFormat,Nt,Wt,mt.normalized,mt.colorSpace,E.isXRRenderTarget===!0),gt=Z(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,V,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,q.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),L(q.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(At){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),wt(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)Pt(q.__webglFramebuffer[dt][mt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else Pt(q.__webglFramebuffer[dt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(It){for(let dt=0,mt=rt.length;dt<mt;dt++){let Nt=rt[dt],Wt=n.get(Nt),V=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(V=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(V,Wt.__webglTexture),wt(V,Nt),Pt(q.__webglFramebuffer,E,Nt,i.COLOR_ATTACHMENT0+dt,V,0),y(Nt)&&M(V)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,ct.__webglTexture),wt(dt,b),b.mipmaps.length>0)for(let mt=0;mt<b.mipmaps.length;mt++)Pt(q.__webglFramebuffer[mt],E,b,i.COLOR_ATTACHMENT0,dt,mt);else Pt(q.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,dt,0);y(b)?M(dt):b.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&U(E)}function R(E){let b=E.textures;for(let q=0,ct=b.length;q<ct;q++){let rt=b[q];if(y(rt)&&rt.mipmapsAutoUpdate===!0){let At=w(E),It=n.get(rt).__webglTexture;e.bindTexture(At,It),M(At),e.unbindTexture()}}}let at=[];function K(E){if(E.samples>0){if(it(E)===!1){let b=E.textures,q=E.width,ct=E.height,rt=i.COLOR_BUFFER_BIT,At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(E),dt=b.length>1;if(dt)for(let Nt=0;Nt<b.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Nt=0;Nt<b.length;Nt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let Wt=n.get(b[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Wt,0)}i.blitFramebuffer(0,0,q,ct,0,0,q,ct,rt,i.NEAREST),l===!0&&(at.length=0,at.push(i.COLOR_ATTACHMENT0+Nt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&at.push(At),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<b.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Nt]);let Wt=n.get(b[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Wt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(E){return Math.min(s.maxSamples,E.samples)}function it(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(E){let b=o.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function tt(E,b){let q=E.colorSpace,ct=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||q!==zr&&q!==_i&&(fe.getTransfer(q)===ye?(ct!==zn||rt!==fn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",q)),b}function st(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=Q,this.getTextureUnits=ft,this.setTextureUnits=yt,this.setTexture2D=bt,this.setTexture2DArray=Ot,this.setTexture3D=H,this.setTextureCube=j,this.rebindTextures=F,this.setupRenderTarget=X,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=it,this.dispose=O}function A1(i,t){function e(n,s=_i){let r,o=fe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===Al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===Bn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===kn)return i.HALF_FLOAT;if(n===hu)return i.ALPHA;if(n===uu)return i.RGB;if(n===zn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===ei)return i.DEPTH_STENCIL;if(n===du)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===yo||n===vo||n===bo||n===Mo)if(o===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Nl||n===Dl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ul||n===Fl||n===Bl||n===kl||n===zl||n===So||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ul||n===Fl)return o===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===kl)return r.COMPRESSED_R11_EAC;if(n===zl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===So)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Kl||n===$l||n===Jl||n===jl||n===Ql||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Kl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===jl)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ql)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return o===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===oc||n===wo||n===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var R1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C1=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:R1,fragmentShader:C1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uu=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new Ou,m={},v=e.getContextAttributes(),y=null,M=null,w=[],T=[],x=new Mt,S=null,P=null,I=new Ke;I.viewport=new Me;let B=new Ke;B.viewport=new Me;let W=[I,B],k=new Sl,A=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let bt=w[nt];return bt===void 0&&(bt=new Ys,w[nt]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(nt){let bt=w[nt];return bt===void 0&&(bt=new Ys,w[nt]=bt),bt.getGripSpace()},this.getHand=function(nt){let bt=w[nt];return bt===void 0&&(bt=new Ys,w[nt]=bt),bt.getHandSpace()};function z(nt){let bt=T.indexOf(nt.inputSource);if(bt===-1)return;let Ot=w[bt];Ot!==void 0&&(Ot.update(nt.inputSource,nt.frame,c||o),Ot.dispatchEvent({type:nt.type,data:nt.inputSource}))}function G(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let nt=0;nt<w.length;nt++){let bt=T[nt];bt!==null&&(T[nt]=null,w[nt].disconnect(bt))}A=null,O=null,g.reset();for(let nt in m)delete m[nt];if(t.setRenderTarget(y),f=null,p=null,u=null,s=null,M=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let nt=P.camera;nt.fov=P.fov,nt.zoom=P.zoom,nt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,H=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=v.stencil?ei:Jn,H=v.stencil?fs:Bn);let _t={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(_t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new _n(p.textureWidth,p.textureHeight,{format:zn,type:fn,depthTexture:new mi(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ot={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:zn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(nt){for(let bt=0;bt<nt.removed.length;bt++){let Ot=nt.removed[bt],H=T.indexOf(Ot);H>=0&&(T[H]=null,w[H].disconnect(Ot))}for(let bt=0;bt<nt.added.length;bt++){let Ot=nt.added[bt],H=T.indexOf(Ot);if(H===-1){for(let _t=0;_t<w.length;_t++)if(_t>=T.length){T.push(Ot),H=_t;break}else if(T[_t]===null){T[_t]=Ot,H=_t;break}if(H===-1)break}let j=w[H];j&&j.connect(Ot)}}function Y(nt,bt){bt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(bt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let bt=nt.near,Ot=nt.far;g.texture!==null&&(g.depthNear>0&&(bt=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),k.near=B.near=I.near=bt,k.far=B.far=I.far=Ot,(A!==k.near||O!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,O=k.far),k.layers.mask=nt.layers.mask|6,I.layers.mask=k.layers.mask&-5,B.layers.mask=k.layers.mask&-3;let H=nt.parent,j=k.cameras;Y(k,H);for(let _t=0;_t<j.length;_t++)Y(j[_t],H);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&nt.isPerspectiveCamera&&(P={camera:nt,fov:nt.fov,zoom:nt.zoom}),Q(nt,k,H)};function Q(nt,bt,Ot){Ot===null?nt.matrix.copy(bt.matrixWorld):(nt.matrix.copy(Ot.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(bt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(bt.projectionMatrix),nt.projectionMatrixInverse.copy(bt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Qi*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(nt){return m[nt]};let ft=null;function yt(nt,bt){if(h=bt.getViewerPose(c||o),d=bt,h!==null){let Ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let H=!1;Ot.length!==k.cameras.length&&(k.cameras.length=0,H=!0);for(let St=0;St<Ot.length;St++){let wt=Ot[St],Gt=null;if(f!==null)Gt=f.getViewport(wt);else{let xt=u.getViewSubImage(p,wt);Gt=xt.viewport,St===0&&(t.setRenderTargetTextures(M,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(M))}let et=W[St];et===void 0&&(et=new Ke,et.layers.enable(St),et.viewport=new Me,W[St]=et),et.matrix.fromArray(wt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(wt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),St===0&&(k.matrix.copy(et.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),H===!0&&k.cameras.push(et)}let j=s.enabledFeatures;if(j&&j.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let St=u.getDepthInformation(Ot[0]);St&&St.isValid&&St.texture&&g.init(St,s.renderState)}if(j&&j.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let St=0;St<Ot.length;St++){let wt=Ot[St].camera;if(wt){let Gt=m[wt];Gt||(Gt=new Jr,m[wt]=Gt);let et=u.getCameraImage(wt);Gt.sourceTexture=et}}}}for(let Ot=0;Ot<w.length;Ot++){let H=T[Ot],j=w[Ot];H!==null&&j!==void 0&&j.update(H,bt,c||o)}ft&&ft(nt,bt),bt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:bt}),d=null}let Dt=new am;Dt.setAnimationLoop(yt),this.setAnimationLoop=function(nt){ft=nt},this.dispose=function(){}}},P1=new ce,xm=new ne;xm.set(-1,0,0,0,1,0,0,0,1);function I1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Mu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,y,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===$e&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===$e&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),y=v.envMap,M=v.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(P1.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xm),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,v){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L1(i,t,e,n){let s={},r={};function o(v,y){let M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,y){let M=s[v.id];M===void 0&&(d(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let y=i.createBuffer(),M=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(v){let y=s[v.id],M=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,x=M.length;T<x;T++){let S=M[T];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)h(S[P],T,P,w);else h(S,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,y,M,w){if(p(v,y,M,w)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let I=x[P],B=_(I,!0);u(I,v.__data,S),S+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,v.__data)}}function u(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function p(v,y,M,w){let T=v.value,x=y+"_"+M;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let S=w[x],P=!1;for(let I=0;I<T.length;I++)f(T[I],S,I)===!0&&(P=!0);return P}return f(T,w,x)}function f(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let w=y[M];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function d(v){let y=v.uniforms,M=0,w=16;for(let x=0,S=y.length;x<S;x++){let P=Array.isArray(y[x])?y[x]:[y[x]];for(let I=0,B=P.length;I<B;I++){let W=P[I],k=Array.isArray(W.value)?W.value:[W.value],A=Array.isArray(y[x])||Array.isArray(W.value),O=M;for(let G=0,J=k.length;G<J;G++){let Y=k[G],Q=_(Y,A),ft=M%w,yt=ft%Q.boundary,Dt=ft+yt;M+=yt,Dt!==0&&w-Dt<Q.storage&&(M+=w-Dt),G===0&&(O=M),M+=Q.storage}let z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new z((M-O)/Float32Array.BYTES_PER_ELEMENT),W.__offset=O}}let T=M%w;return T>0&&(M+=w-T),v.__size=M,v.__cache={},this}function _(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(v){let y=v.target;y.removeEventListener("dispose",g),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:m}}var N1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function D1(){return ni===null&&(ni=new ja(N1,16,16,ki,kn),ni.name="DFG_LUT",ni.minFilter=hn,ni.magFilter=hn,ni.wrapS=Kn,ni.wrapT=Kn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var pc=class{constructor(t={}){let{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=f,g=new Set([Il,Pl,Cl]),m=new Set([fn,Bn,cr,fs,Al,Rl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,B=!1,W=null,k=null,A=null,O=null;this._outputColorSpace=ke;let z=0,G=0,J=null,Y=-1,Q=null,ft=new Me,yt=new Me,Dt=null,nt=new jt(0),bt=0,Ot=e.width,H=e.height,j=1,_t=null,Tt=null,St=new Me(0,0,Ot,H),wt=new Me(0,0,Ot,H),Gt=!1,et=new Pi,xt=new Qa,pt=!1,vt=!1,Pt=new ce,L=new N,D=new Me,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function X(){return J===null?j:1}let R=n;function at(C,$){return e.getContext(C,$)}let K,Z,it,ut,tt,st,E,b,q,ct,rt,At,It,dt,mt,Nt,Wt,V,gt,Et,Lt,Ut,kt;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),R===null){let $="webgl2";if(R=at($,C),R===null)throw at($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(C){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),$t("WebGLRenderer: "+C.message),C}function Qt(){K=new Xv(R),K.init(),Lt=new A1(R,K),Z=new Dv(R,K,t,Lt),it=new T1(R,K),Z.reversedDepthBuffer&&p&&it.buffers.depth.setReversed(!0),k=R.createFramebuffer(),A=R.createFramebuffer(),O=R.createFramebuffer(),ut=new Zv(R),tt=new u1,st=new E1(R,K,it,tt,Z,Lt,ut),E=new Wv(I),b=new Yx(R),Ut=new Lv(R,b),q=new qv(R,b,ut,Ut),ct=new $v(R,q,b,Ut,ut),V=new Kv(R,Z,st),mt=new Ov(tt),rt=new h1(I,E,K,Z,Ut,mt),At=new I1(I,tt),It=new f1,dt=new y1(K),Wt=new Iv(I,E,it,ct,d,l),Nt=new w1(I,ct,Z),kt=new L1(R,ut,Z,it),gt=new Nv(R,K,ut),Et=new Yv(R,K,ut),ut.programs=rt.programs,I.capabilities=Z,I.extensions=K,I.properties=tt,I.renderLists=It,I.shadowMap=Nt,I.state=it,I.info=ut}_!==fn&&(P=new jv(_,e.width,e.height,a,s,r));let Rt=new Uu(I,R);this.xr=Rt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let C=K.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=K.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C===void 0||C===j||(j=C,this.setSize(Ot,H,!1))},this.getSize=function(C){return C.set(Ot,H)},this.setSize=function(C,$,ht=!0){if(Rt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=C,H=$,e.width=Math.floor(C*j),e.height=Math.floor($*j),ht===!0&&(e.style.width=C+"px",e.style.height=$+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(Ot*j,H*j).floor()},this.setDrawingBufferSize=function(C,$,ht){Ot=C,H=$,j=ht,e.width=Math.floor(C*ht),e.height=Math.floor($*ht),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(_===fn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ft)},this.getViewport=function(C){return C.copy(St)},this.setViewport=function(C,$,ht,ot){C.isVector4?St.set(C.x,C.y,C.z,C.w):St.set(C,$,ht,ot),it.viewport(ft.copy(St).multiplyScalar(X()).round())},this.getScissor=function(C){return C.copy(wt)},this.setScissor=function(C,$,ht,ot){C.isVector4?wt.set(C.x,C.y,C.z,C.w):wt.set(C,$,ht,ot),it.scissor(yt.copy(wt).multiplyScalar(X()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(C){it.setScissorTest(Gt=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){Tt=C},this.getClearColor=function(C){return C.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ht=!0){let ot=0;if(C){let lt=!1;if(J!==null){let Ft=J.texture.format;lt=g.has(Ft)}if(lt){let Ft=J.texture.type,Xt=m.has(Ft),Bt=Wt.getClearColor(),Ht=Wt.getClearAlpha(),Kt=Bt.r,te=Bt.g,de=Bt.b;Xt?(v[0]=Kt,v[1]=te,v[2]=de,v[3]=Ht,R.clearBufferuiv(R.COLOR,0,v)):(y[0]=Kt,y[1]=te,y[2]=de,y[3]=Ht,R.clearBufferiv(R.COLOR,0,y))}else ot|=R.COLOR_BUFFER_BIT}$&&(ot|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(ot|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&R.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),W=C},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),P!==null&&P.dispose(),Wt.dispose(),It.dispose(),dt.dispose(),st.dispose(),tt.dispose(),E.dispose(),ct.dispose(),q.dispose(),Ut.dispose(),kt.dispose(),rt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",wd),Rt.removeEventListener("sessionend",Td),Hi.stop()};function oe(C){C.preventDefault(),Hr("WebGLRenderer: Context Lost."),B=!0}function Zt(){Hr("WebGLRenderer: Context Restored."),B=!1;let C=ut.autoReset,$=Nt.enabled,ht=Nt.autoUpdate,ot=Nt.needsUpdate,lt=Nt.type;Qt(),ut.autoReset=C,Nt.enabled=$,Nt.autoUpdate=ht,Nt.needsUpdate=ot,Nt.type=lt}function zt(C){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){let $=C.target;$.removeEventListener("dispose",ae),Oe($)}function Oe(C){Tn(C),tt.remove(C)}function Tn(C){let $=tt.get(C).programs;$!==void 0&&($.forEach(function(ht){rt.releaseProgram(ht)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ht,ot,lt,Ft){$===null&&($=U);let Xt=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Bt=j0(C,$,ht,ot,lt);it.setMaterial(ot,Xt);let Ht=ht.index,Kt=1;if(ot.wireframe===!0){if(Ht=q.getWireframeAttribute(ht),Ht===void 0)return;Kt=2}let te=ht.drawRange,de=ht.attributes.position,Yt=te.start*Kt,ue=(te.start+te.count)*Kt;Ft!==null&&(Yt=Math.max(Yt,Ft.start*Kt),ue=Math.min(ue,(Ft.start+Ft.count)*Kt)),Ht!==null?(Yt=Math.max(Yt,0),ue=Math.min(ue,Ht.count)):de!=null&&(Yt=Math.max(Yt,0),ue=Math.min(ue,de.count));let Le=ue-Yt;if(Le<0||Le===1/0)return;Ut.setup(lt,ot,Bt,ht,Ht);let Se,be=gt;if(Ht!==null&&(Se=b.get(Ht),be=Et,be.setIndex(Se)),lt.isMesh)ot.wireframe===!0?(it.setLineWidth(ot.wireframeLinewidth*X()),be.setMode(R.LINES)):be.setMode(R.TRIANGLES);else if(lt.isLine){let Je=ot.linewidth;Je===void 0&&(Je=1),it.setLineWidth(Je*X()),lt.isLineSegments?be.setMode(R.LINES):lt.isLineLoop?be.setMode(R.LINE_LOOP):be.setMode(R.LINE_STRIP)}else lt.isPoints?be.setMode(R.POINTS):lt.isSprite&&be.setMode(R.TRIANGLES);if(lt.isBatchedMesh)if(K.get("WEBGL_multi_draw"))be.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Je=lt._multiDrawStarts,qt=lt._multiDrawCounts,rn=lt._multiDrawCount,ge=Ht?b.get(Ht).bytesPerElement:1,Wi=tt.get(ot).currentProgram.getUniforms();for(let je=0;je<rn;je++)Wi.setValue(R,"_gl_DrawID",je),be.render(Je[je]/ge,qt[je])}else if(lt.isInstancedMesh)be.renderInstances(Yt,Le,lt.count);else if(ht.isInstancedBufferGeometry){let Je=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,qt=Math.min(ht.instanceCount,Je);be.renderInstances(Yt,Le,qt)}else be.render(Yt,Le)};function Sd(C,$,ht,ot){W!==null&&C.isNodeMaterial&&W.setObject(ot,C),pt===!0&&mt.setState(C,ht,!1),C.transparent===!0&&C.side===we&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,wr(C,$,ot),C.side=Fi,C.needsUpdate=!0,wr(C,$,ot),C.side=we):wr(C,$,ot)}this.compile=function(C,$,ht=null){ht===null&&(ht=C),W!==null&&W.renderStart(C,$,ht),T=dt.get(ht),T.init($),S.push(T),ht.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),C!==ht&&C.traverseVisible(function(lt){lt.isLight&&lt.layers.test($.layers)&&(T.pushLight(lt),lt.castShadow&&T.pushShadow(lt))}),T.setupLights(),W!==null&&W.updateLights(T.state.lightsArray),vt=this.localClippingEnabled,pt=mt.init(this.clippingPlanes,vt),pt===!0&&mt.setGlobalState(this.clippingPlanes,$),W!==null&&Nt.render(T.state.shadowsArray,ht,$);let ot=new Set;return C.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Ft=lt.material;if(Ft)if(Array.isArray(Ft))for(let Xt=0;Xt<Ft.length;Xt++){let Bt=Ft[Xt];Sd(Bt,ht,$,lt),ot.add(Bt)}else Sd(Ft,ht,$,lt),ot.add(Ft)}),T=S.pop(),W!==null&&W.renderEnd(),ot},this.compileAsync=function(C,$,ht=null){let ot=this.compile(C,$,ht);return new Promise(lt=>{function Ft(){if(ot.forEach(function(Xt){let Ht=tt.get(Xt).currentProgram;(Ht===void 0||Ht.isReady())&&ot.delete(Xt)}),ot.size===0){lt(C);return}setTimeout(Ft,10)}K.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Yc=null;function $0(C){Yc&&Yc(C)}function wd(){Hi.stop()}function Td(){Hi.start()}let Hi=new am;Hi.setAnimationLoop($0),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(C){Yc=C,Rt.setAnimationLoop(C),C===null?Hi.stop():Hi.start()},Rt.addEventListener("sessionstart",wd),Rt.addEventListener("sessionend",Td),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(C,$);let ht=Rt.enabled===!0&&Rt.isPresenting===!0,ot=P!==null&&(J===null||ht)&&P.begin(I,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,$,J),T=dt.get(C,S.length),T.init($),T.state.textureUnits=st.getTextureUnits(),S.push(T),Pt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?xt.setFromArrayCamera($):et.setFromProjectionMatrix(Pt,Sn,$.reversedDepth),vt=this.localClippingEnabled,pt=mt.init(this.clippingPlanes,vt),w=It.get(C,x.length),w.init(),x.push(w),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Xt=I.xr.getDepthSensingMesh();Xt!==null&&Zc(Xt,$,-1/0,I.sortObjects)}Zc(C,$,0,I.sortObjects),w.finish(),W!==null&&W.updateLights(T.state.lightsArray),I.sortObjects===!0&&w.sort(_t,Tt),F=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,F&&Wt.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),pt===!0&&mt.beginShadows();let lt=T.state.shadowsArray;if(Nt.render(lt,C,$),pt===!0&&mt.endShadows(),(ot&&P.hasRenderPass())===!1){let Xt=w.opaque,Bt=w.transmissive;if(T.setupLights(),$.isArrayCamera){let Ht=$.cameras;if(Bt.length>0)for(let Kt=0,te=Ht.length;Kt<te;Kt++){let de=Ht[Kt];Ad(Xt,Bt,C,de)}F&&Wt.render(C);for(let Kt=0,te=Ht.length;Kt<te;Kt++){let de=Ht[Kt];Ed(w,C,de,de.viewport)}}else Bt.length>0&&Ad(Xt,Bt,C,$),F&&Wt.render(C),Ed(w,C,$)}J!==null&&G===0&&(st.updateMultisampleRenderTarget(J),st.updateRenderTargetMipmap(J)),ot&&P.end(I),C.isScene===!0&&C.onAfterRender(I,C,$),Ut.resetDefaultState(),Y=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],st.setTextureUnits(T.state.textureUnits),pt===!0&&mt.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,W!==null&&W.renderEnd()};function Zc(C,$,ht,ot){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ht=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let Xt=$.isArrayCamera?xt:et;if(!C.frustumCulled||C.intersectsFrustum(Xt)){ot&&D.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);let Bt=ct.update(C),Ht=C.material;Ht.visible&&w.push(C,Bt,Ht,ht,D.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){let Xt=$.isArrayCamera?xt:et;if(!C.frustumCulled||C.intersectsFrustum(Xt)){let Bt=ct.update(C),Ht=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),D.copy(C.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),D.copy(Bt.boundingSphere.center)),D.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Ht)){let Kt=Bt.groups;for(let te=0,de=Kt.length;te<de;te++){let Yt=Kt[te],ue=Ht[Yt.materialIndex];ue&&ue.visible&&w.push(C,Bt,ue,ht,D.z,Yt,$)}}else Ht.visible&&w.push(C,Bt,Ht,ht,D.z,null,$)}}}let Ft=C.children;for(let Xt=0,Bt=Ft.length;Xt<Bt;Xt++)Zc(Ft[Xt],$,ht,ot)}function Ed(C,$,ht,ot){let{opaque:lt,transmissive:Ft,transparent:Xt}=C;T.setupLightsView(ht),pt===!0&&mt.setGlobalState(I.clippingPlanes,ht),ot&&it.viewport(ft.copy(ot)),lt.length>0&&Go(lt,$,ht),Ft.length>0&&Go(Ft,$,ht),Xt.length>0&&Go(Xt,$,ht),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Ad(C,$,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let Yt=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new _n(1,1,{generateMipmaps:!0,type:Yt?kn:fn,minFilter:ds,samples:Math.max(4,Z.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Ft=T.state.transmissionRenderTarget[ot.id],Xt=ot.viewport||ft;Ft.setSize(Xt.z*I.transmissionResolutionScale,Xt.w*I.transmissionResolutionScale);let Bt=I.getRenderTarget(),Ht=I.getActiveCubeFace(),Kt=I.getActiveMipmapLevel();I.setRenderTarget(Ft),I.getClearColor(nt),bt=I.getClearAlpha(),bt<1&&I.setClearColor(16777215,.5),I.clear(),F&&Wt.render(ht);let te=I.toneMapping;I.toneMapping=ti;let de=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),pt===!0&&mt.setGlobalState(I.clippingPlanes,ot),Go(C,ht,ot),st.updateMultisampleRenderTarget(Ft),st.updateRenderTargetMipmap(Ft),K.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let ue=0,Le=$.length;ue<Le;ue++){let Se=$[ue],{object:be,geometry:Je,material:qt,group:rn}=Se;if(qt.side===we&&be.layers.test(ot.layers)){let ge=qt.side;qt.side=$e,qt.needsUpdate=!0,Rd(be,ht,ot,Je,qt,rn),qt.side=ge,qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(st.updateMultisampleRenderTarget(Ft),st.updateRenderTargetMipmap(Ft))}I.setRenderTarget(Bt,Ht,Kt),I.setClearColor(nt,bt),de!==void 0&&(ot.viewport=de),I.toneMapping=te}function Go(C,$,ht){let ot=$.isScene===!0?$.overrideMaterial:null;for(let lt=0,Ft=C.length;lt<Ft;lt++){let Xt=C[lt],{object:Bt,geometry:Ht,group:Kt}=Xt,te=Xt.material;te.allowOverride===!0&&ot!==null&&(te=ot),Bt.layers.test(ht.layers)&&Rd(Bt,$,ht,Ht,te,Kt)}}function Rd(C,$,ht,ot,lt,Ft){W!==null&&lt.isNodeMaterial&&W.setObject(C,lt),C.onBeforeRender(I,$,ht,ot,lt,Ft),C.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),lt.onBeforeRender(I,$,ht,ot,C,Ft),lt.transparent===!0&&lt.side===we&&lt.forceSinglePass===!1?(lt.side=$e,lt.needsUpdate=!0,I.renderBufferDirect(ht,$,ot,lt,C,Ft),lt.side=Fi,lt.needsUpdate=!0,I.renderBufferDirect(ht,$,ot,lt,C,Ft),lt.side=we):I.renderBufferDirect(ht,$,ot,lt,C,Ft),C.onAfterRender(I,$,ht,ot,lt,Ft)}function Cd(C){let $=0;for(let ht of C)ht.texture!==null&&$++;return $}function wr(C,$,ht){$.isScene!==!0&&($=U);let ot=tt.get(C),lt=T.state.lights,Ft=T.state.shadowsArray,Xt=lt.state.version,Bt=rt.getParameters(C,lt.state,Ft,$,ht,T.state.lightProbeGridArray),Ht=rt.getProgramCacheKey(Bt),Kt=ot.programs;ot.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,ot.fog=$.fog;let te=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ot.envMap=E.get(C.envMap||ot.environment,te),ot.envMapRotation=ot.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Kt===void 0&&(C.addEventListener("dispose",ae),Kt=new Map,ot.programs=Kt,ot.programVariants=new Map);let de=Kt.get(Ht);if(de!==void 0){if(ot.currentProgram===de&&ot.lightsStateVersion===Xt)return Id(C,Bt),de}else Bt.uniforms=rt.getUniforms(C),W!==null&&C.isNodeMaterial&&W.build(C,ht,Bt),C.onBeforeCompile(Bt,I),de=rt.acquireProgram(Bt,Ht),Kt.set(Ht,de),ot.uniforms=Bt.uniforms;let Yt=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Yt.clippingPlanes=mt.uniform),Id(C,Bt),ot.needsLights=tg(C),ot.lightsStateVersion=Xt,ot.needsLights&&(Yt.ambientLightColor.value=lt.state.ambient,Yt.sunLights.value=lt.state.sun,Yt.sunLightShadows.value=lt.state.sunShadow,Yt.directionalLights.value=lt.state.directional,Yt.directionalLightShadows.value=lt.state.directionalShadow,Yt.spotLights.value=lt.state.spot,Yt.spotLightShadows.value=lt.state.spotShadow,Yt.rectAreaLights.value=lt.state.rectArea,Yt.ltc_1.value=lt.state.rectAreaLTC1,Yt.ltc_2.value=lt.state.rectAreaLTC2,Yt.pointLights.value=lt.state.point,Yt.pointLightShadows.value=lt.state.pointShadow,Yt.hemisphereLights.value=lt.state.hemi,Yt.sunShadowMatrix.value=lt.state.sunShadowMatrix,Yt.sunShadowCascade.value=lt.state.sunShadowCascade,Yt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Yt.spotLightMatrix.value=lt.state.spotLightMatrix,Yt.spotLightMap.value=lt.state.spotLightMap,Yt.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.numLightProbeGrids=Cd(T.state.lightProbeGridArray),ot.currentProgram=de,ot.uniformsList=null,de}function J0(C,$,ht,ot,lt){let Ft=tt.get(C),Xt=Ft.currentProgram.id+","+ot+","+lt,Bt=Ft.programVariants.get(Xt);return Bt===void 0?(Bt=wr(C,$,ht),Ft.programVariants.set(Xt,Bt)):(Ft.currentProgram=Bt,Ft.uniformsList=null,Ft.outputColorSpace=ot,Ft.toneMapping=lt),Bt}function Pd(C){if(C.uniformsList===null){let $=C.currentProgram.getUniforms();C.uniformsList=hr.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Id(C,$){let ht=tt.get(C);ht.outputColorSpace=$.outputColorSpace,ht.batching=$.batching,ht.batchingColor=$.batchingColor,ht.instancing=$.instancing,ht.instancingColor=$.instancingColor,ht.instancingMorph=$.instancingMorph,ht.skinning=$.skinning,ht.morphTargets=$.morphTargets,ht.morphNormals=$.morphNormals,ht.morphColors=$.morphColors,ht.morphTargetsCount=$.morphTargetsCount,ht.numClippingPlanes=$.numClippingPlanes,ht.numIntersection=$.numClipIntersection,ht.vertexAlphas=$.vertexAlphas,ht.vertexTangents=$.vertexTangents,ht.toneMapping=$.toneMapping}function j0(C,$,ht,ot,lt){$.isScene!==!0&&($=U),st.resetTextureUnits();let Ft=$.fog,Xt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?$.environment:null,Bt=J===null?I.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fe.workingColorSpace,Ht=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,Kt=E.get(ot.envMap||Xt,Ht),te=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,de=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Yt=!!ht.morphAttributes.position,ue=!!ht.morphAttributes.normal,Le=!!ht.morphAttributes.color,Se=ti;ot.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Se=I.toneMapping);let be=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,Je=be!==void 0?be.length:0,qt=tt.get(ot),rn=T.state.lights;if(pt===!0&&(vt===!0||C!==Q)){let Te=C===Q&&ot.id===Y;mt.setState(ot,C,Te)}let ge=!1,Wi=!1;ot.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==rn.state.version||lt.isBatchedMesh&&qt.batching===!1||!lt.isBatchedMesh&&qt.batching===!0||lt.isBatchedMesh&&qt.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&qt.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&qt.instancing===!1||!lt.isInstancedMesh&&qt.instancing===!0||lt.isSkinnedMesh&&qt.skinning===!1||!lt.isSkinnedMesh&&qt.skinning===!0||lt.isInstancedMesh&&qt.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&qt.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&qt.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&qt.instancingMorph===!1&&lt.morphTexture!==null||qt.envMap!==Kt||ot.fog===!0&&qt.fog!==Ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==mt.numPlanes||qt.numIntersection!==mt.numIntersection)||qt.vertexAlphas!==te||qt.vertexTangents!==de||qt.morphTargets!==Yt||qt.morphNormals!==ue||qt.morphColors!==Le||qt.morphTargetsCount!==Je||qt.numLightProbeGrids!==Cd(T.state.lightProbeGridArray)?ge=!0:(qt.outputColorSpace!==Bt||qt.toneMapping!==Se)&&(Wi=!0):(ge=!0,qt.__version=ot.version);let je=qt.currentProgram;(ge===!0||Wi===!0)&&(je=Wi===!0?J0(ot,$,lt,Bt,Se):wr(ot,$,lt),W&&ot.isNodeMaterial&&W.onUpdateProgram(ot,je,qt));let Vo=!1,Si=!1,Xi=!1,me=je.getUniforms(),We=qt.uniforms;if(it.useProgram(je.program)&&(Vo=!0,Si=!0,Xi=!0),ot.id!==Y&&(Y=ot.id,Si=!0),Vo||Q!==C){it.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),me.setValue(R,"projectionMatrix",C.projectionMatrix),me.setValue(R,"viewMatrix",C.matrixWorldInverse);let Be=me.map.cameraPosition;Be!==void 0&&Be.setValue(R,L.setFromMatrixPosition(C.matrixWorld)),Z.logarithmicDepthBuffer&&me.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&me.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,Si=!0,Xi=!0)}if(qt.needsLights&&(rn.state.sunShadowMap.length>0&&me.setValue(R,"sunShadowMap",rn.state.sunShadowMap,st),rn.state.directionalShadowMap.length>0&&me.setValue(R,"directionalShadowMap",rn.state.directionalShadowMap,st),rn.state.spotShadowMap.length>0&&me.setValue(R,"spotShadowMap",rn.state.spotShadowMap,st),rn.state.pointShadowMap.length>0&&me.setValue(R,"pointShadowMap",rn.state.pointShadowMap,st)),lt.isSkinnedMesh){me.setOptional(R,lt,"bindMatrix"),me.setOptional(R,lt,"bindMatrixInverse");let Te=lt.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),me.setValue(R,"boneTexture",Te.boneTexture,st))}lt.isBatchedMesh&&(me.setOptional(R,lt,"batchingTexture"),me.setValue(R,"batchingTexture",lt._matricesTexture,st),me.setOptional(R,lt,"batchingIdTexture"),me.setValue(R,"batchingIdTexture",lt._indirectTexture,st),me.setOptional(R,lt,"batchingColorTexture"),lt._colorsTexture!==null&&me.setValue(R,"batchingColorTexture",lt._colorsTexture,st));let En=ht.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&V.update(lt,ht,je),(Si||qt.receiveShadow!==lt.receiveShadow)&&(qt.receiveShadow=lt.receiveShadow,me.setValue(R,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&$.environment!==null&&(We.envMapIntensity.value=$.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=D1()),Si){if(me.setValue(R,"toneMappingExposure",I.toneMappingExposure),qt.needsLights&&Q0(We,Xi),Ft&&ot.fog===!0&&At.refreshFogUniforms(We,Ft),At.refreshMaterialUniforms(We,ot,j,H,T.state.transmissionRenderTarget[C.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Te=M,Be=0;for(let Hn of T.state.lightProbeGridArray)Hn.texture!==null&&(Te.textures[Be]=Hn.texture,Te.min[Be]=Hn.boundingBox.min,Te.max[Be]=Hn.boundingBox.max,Te.resolution[Be]=Hn.resolution,Te.intensity[Be]=Hn.intensity,Be++);for(let Hn in Te)Te[Hn].length=Be;We.probesSH.value=Te.textures,We.probesMin.value=Te.min,We.probesMax.value=Te.max,We.probesResolution.value=Te.resolution,We.probesIntensity.value=Te.intensity}hr.upload(R,Pd(qt),We,st)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(hr.upload(R,Pd(qt),We,st),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&me.setValue(R,"center",lt.center),me.setValue(R,"modelViewMatrix",lt.modelViewMatrix),me.setValue(R,"normalMatrix",lt.normalMatrix),me.setValue(R,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){let Te=ot.uniformsGroups;for(let Be=0,Hn=Te.length;Be<Hn;Be++){let Nd=Te[Be];kt.update(Nd,je),kt.bind(Nd,je)}}return je}function Q0(C,$){C.ambientLightColor.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function tg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,$,ht){let ot=tt.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),tt.get(C.texture).__webglTexture=$,tt.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){let ht=tt.get(C);ht.__webglFramebuffer=$,ht.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ht=0){J=C,z=$,G=ht;let ot=null,lt=!1,Ft=!1;if(C){let Bt=tt.get(C);if(Bt.__useDefaultFramebuffer!==void 0){it.bindFramebuffer(R.FRAMEBUFFER,Bt.__webglFramebuffer),ft.copy(C.viewport),yt.copy(C.scissor),Dt=C.scissorTest,it.viewport(ft),it.scissor(yt),it.setScissorTest(Dt),Y=-1;return}else if(Bt.__webglFramebuffer===void 0)st.setupRenderTarget(C);else if(Bt.__hasExternalTextures)st.rebindTextures(C,tt.get(C.texture).__webglTexture,tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let te=C.depthTexture;if(Bt.__boundDepthTexture!==te){if(te!==null&&tt.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(C)}}let Ht=C.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Ft=!0);let Kt=tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Kt[$])?ot=Kt[$][ht]:ot=Kt[$],lt=!0):C.samples>0&&st.useMultisampledRTT(C)===!1?ot=tt.get(C).__webglMultisampledFramebuffer:Array.isArray(Kt)?ot=Kt[ht]:ot=Kt,ft.copy(C.viewport),yt.copy(C.scissor),Dt=C.scissorTest}else ft.copy(St).multiplyScalar(j).round(),yt.copy(wt).multiplyScalar(j).round(),Dt=Gt;if(ht!==0&&(ot=k),it.bindFramebuffer(R.FRAMEBUFFER,ot)&&it.drawBuffers(C,ot),it.viewport(ft),it.scissor(yt),it.setScissorTest(Dt),lt){let Bt=tt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+$,Bt.__webglTexture,ht)}else if(Ft){let Bt=$;for(let Ht=0;Ht<C.textures.length;Ht++){let Kt=tt.get(C.textures[Ht]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ht,Kt.__webglTexture,ht,Bt)}}else if(C!==null&&ht!==0){let Bt=tt.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,ht)}Y=-1};function Ld(C){let $=tt.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=Z.textureFormatReadable(C.format),$.__typeReadable=Z.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ht,ot,lt,Ft,Xt,Bt=0){if(!(C&&C.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let Kt=it.getBoundFramebuffer(R.READ_FRAMEBUFFER);it.bindFramebuffer(R.READ_FRAMEBUFFER,Ht);try{let te=C.textures[Bt],de=te.format,Yt=te.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let ue=Ld(te);if(ue.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ot&&ht>=0&&ht<=C.height-lt&&R.readPixels($,ht,ot,lt,Lt.convert(de),Lt.convert(Yt),Ft)}finally{it.bindFramebuffer(R.READ_FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(C,$,ht,ot,lt,Ft,Xt,Bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xt!==void 0&&(Ht=Ht[Xt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if($>=0&&$<=C.width-ot&&ht>=0&&ht<=C.height-lt){let Kt=it.getBoundFramebuffer(R.READ_FRAMEBUFFER);it.bindFramebuffer(R.READ_FRAMEBUFFER,Ht);let te=C.textures[Bt],de=te.format,Yt=te.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let ue=Ld(te);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.bufferData(R.PIXEL_PACK_BUFFER,Ft.byteLength,R.STREAM_READ),R.readPixels($,ht,ot,lt,Lt.convert(de),Lt.convert(Yt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),it.bindFramebuffer(R.READ_FRAMEBUFFER,Kt);let Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Cp(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ft),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Le),R.deleteSync(Se),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ht=0){let ot=Math.pow(2,-ht),lt=Math.floor(C.image.width*ot),Ft=Math.floor(C.image.height*ot),Xt=$!==null?$.x:0,Bt=$!==null?$.y:0;st.setTexture2D(C,0),it.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,ht,0,0,Xt,Bt,lt,Ft),it.unbindTexture()},this.copyTextureToTexture=function(C,$,ht=null,ot=null,lt=0,Ft=0){let Xt,Bt,Ht,Kt,te,de,Yt,ue,Le,Se=C.isCompressedTexture?C.mipmaps[Ft]:C.image;if(ht!==null)Xt=ht.max.x-ht.min.x,Bt=ht.max.y-ht.min.y,Ht=ht.isBox3?ht.max.z-ht.min.z:1,Kt=ht.min.x,te=ht.min.y,de=ht.isBox3?ht.min.z:0;else{let me=Math.pow(2,-lt);Xt=Math.floor(C.width*me),Bt=Math.floor(C.height*me),C.isDataArrayTexture?Ht=Se.depth:C.isData3DTexture?Ht=Math.floor(Se.depth*me):Ht=1,Kt=0,te=0,de=0}ot!==null?(Yt=ot.x,ue=ot.y,Le=ot.z):(Yt=0,ue=0,Le=0);let be=Lt.convert($.format),Je=Lt.convert($.type),qt;$.isData3DTexture?(st.setTexture3D($,0),qt=R.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(st.setTexture2DArray($,0),qt=R.TEXTURE_2D_ARRAY):(st.setTexture2D($,0),qt=R.TEXTURE_2D),it.activeTexture(R.TEXTURE0),it.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,$.flipY),it.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),it.pixelStorei(R.UNPACK_ALIGNMENT,$.unpackAlignment);let rn=it.getParameter(R.UNPACK_ROW_LENGTH),ge=it.getParameter(R.UNPACK_IMAGE_HEIGHT),Wi=it.getParameter(R.UNPACK_SKIP_PIXELS),je=it.getParameter(R.UNPACK_SKIP_ROWS),Vo=it.getParameter(R.UNPACK_SKIP_IMAGES);it.pixelStorei(R.UNPACK_ROW_LENGTH,Se.width),it.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se.height),it.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),it.pixelStorei(R.UNPACK_SKIP_ROWS,te),it.pixelStorei(R.UNPACK_SKIP_IMAGES,de);let Si=C.isDataArrayTexture||C.isData3DTexture,Xi=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){let me=tt.get(C),We=tt.get($),En=tt.get(me.__renderTarget),Te=tt.get(We.__renderTarget);it.bindFramebuffer(R.READ_FRAMEBUFFER,En.__webglFramebuffer),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Be=0;Be<Ht;Be++)Si&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get(C).__webglTexture,lt,de+Be),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tt.get($).__webglTexture,Ft,Le+Be)),R.blitFramebuffer(Kt,te,Kt+Xt,te+Bt,Yt,ue,Yt+Xt,ue+Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(lt!==0||C.isRenderTargetTexture||tt.has(C)){let me=tt.get(C),We=tt.get($);it.bindFramebuffer(R.READ_FRAMEBUFFER,A),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,O);for(let En=0;En<Ht;En++)Si?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.__webglTexture,lt,de+En):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,me.__webglTexture,lt),Xi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,We.__webglTexture,Ft,Le+En):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,We.__webglTexture,Ft),lt!==0?R.blitFramebuffer(Kt,te,Kt+Xt,te+Bt,Yt,ue,Yt+Xt,ue+Bt,R.COLOR_BUFFER_BIT,R.NEAREST):Xi?R.copyTexSubImage3D(qt,Ft,Yt,ue,Le+En,Kt,te,Xt,Bt):R.copyTexSubImage2D(qt,Ft,Yt,ue,Kt,te,Xt,Bt);it.bindFramebuffer(R.READ_FRAMEBUFFER,null),it.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Xi?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(qt,Ft,Yt,ue,Le,Xt,Bt,Ht,be,Je,Se.data):$.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,Ft,Yt,ue,Le,Se.width,Se.height,Ht,be,Se.data):R.texSubImage3D(qt,Ft,Yt,ue,Le,Xt,Bt,Ht,be,Je,Se):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ft,Yt,ue,Xt,Bt,be,Je,Se.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ft,Yt,ue,Se.width,Se.height,be,Se.data):R.texSubImage2D(R.TEXTURE_2D,Ft,Yt,ue,Xt,Bt,be,Je,Se);it.pixelStorei(R.UNPACK_ROW_LENGTH,rn),it.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge),it.pixelStorei(R.UNPACK_SKIP_PIXELS,Wi),it.pixelStorei(R.UNPACK_SKIP_ROWS,je),it.pixelStorei(R.UNPACK_SKIP_IMAGES,Vo),Ft===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&R.generateMipmap(qt),it.unbindTexture()},this.initRenderTarget=function(C){tt.get(C).__webglFramebuffer===void 0&&st.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?st.setTextureCube(C,0):C.isData3DTexture?st.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?st.setTexture2DArray(C,0):st.setTexture2D(C,0),it.unbindTexture()},this.resetState=function(){z=0,G=0,J=null,it.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var ms="#00a88f";function Fu(i,t){return i.flatMap(e=>{let{entity:n,above:s,guess:r}=e.running??{},o=n?t[n]?.state:void 0;if(o===void 0||!(s===void 0?o==="on":o.trim()!==""&&Number(o)>s))return[];let a=r?"Probably running":"Running";return[{item:e,state:a,text:`${e.name} ${a.toLowerCase()}`}]})}var O1=1.8,xc=class{constructor(t,e,n){this.bodies=n;let{width:s=1.5,depth:r=1.5,height:o=1.5,bottom:a=0}=t.size??{},[[l,c]]=An(t),h=()=>new Un({color:ms,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:we});this.glow=h();let u=new ie(new De(s+.2,o+.2,r+.2),this.glow);u.position.set(l,e+a+o/2,-c);let p=Math.hypot(s,r)/2;this.rings=[0,1].map(()=>{let f=new ie(new os(p*.9,p,48).rotateX(-Math.PI/2),h());return f.position.set(l,e+a+.1,-c),f}),this.root.add(u,...this.rings),this.root.traverse(f=>f.renderOrder=15),this.at=new N(l,e+a+o,-c),this.rest=n.map(f=>f.position.clone()),this.still()}bodies;root=new _e;at;glow;rings;rest;move(t){let e=t/O1%1;this.glow.opacity=.3+.18*Math.sin(e*2*Math.PI),this.rings.forEach((n,s)=>{let r=(e+s/this.rings.length)%1;n.scale.setScalar(1+1.1*r),n.material.opacity=.9*(1-r)}),this.bodies.forEach((n,s)=>{let{x:r,y:o,z:a}=this.rest[s];n.position.set(r+.05*Math.sin(t*31),o,a+.04*Math.sin(t*37))})}still(){this.glow.opacity=.4,this.rings.forEach((t,e)=>{t.scale.setScalar(1.2+.4*e),t.material.opacity=.8-.3*e})}dispose(){this.bodies.forEach((t,e)=>t.position.copy(this.rest[e])),this.root.removeFromParent(),this.root.traverse(t=>{t instanceof ie&&(t.geometry.dispose(),t.material.dispose())})}};var _m={electrical:{name:"Electrical",color:"#f0a500"},plumbing:{name:"Plumbing",color:"#1e88e5"},hvac:{name:"Heating and cooling",color:"#e4572e"},gas:{name:"Gas",color:"#b0489e"},network:{name:"Network",color:"#7b5cd6"},security:{name:"Security",color:"#2e9e5b"},belongings:{name:"Appliances and belongings",color:"#00897b"}},U1="#7a8288",zu={hot_water_line:"#d32f2f",drain:"#6f8f1f"},_c={electrical:{Wires:["overhead_line","wire"],"Breaker and utility boxes":["panel","panel_board","meter","utility_box"],Outlets:["outlet"],Switches:["switch"],"Lights and fans":["ceiling_light","spotlight","string_lights","ceiling_fan","table_lamp","floor_lamp"]}},vm="Appliances and other",yc="belongings",Gu={house:"Stays with the house",us:"Could go with us",undecided:"Not decided"};_c[yc]=Object.fromEntries(Object.values(Gu).map(i=>[i,[]]));function F1({make:i,model:t,serial:e,made:n,facts:s}){let r=[i,t].filter(Boolean).join(" ");return[t?r:[r,"model not known yet"].filter(Boolean).join(", "),e?`Serial ${e}`:"",n?`Made ${n}`:"",...s??[]].filter(Boolean).map(o=>o[0].toUpperCase()+o.slice(1))}function B1(i,{type:t,keeps:e}){if(i===yc)return Gu[e];let n=_c[i];return n&&(Object.keys(n).find(s=>n[s].includes(t))??vm)}function bm({circuit:i,circuit_guess:t}){if(i)return i.length?`Breaker ${i.join("/")}${t?", a guess":""}`:"Breaker not traced yet"}var k1=i=>[i.tag??[],i.name,bm(i)??[]].flat(),bc=(i,{named:t,ids:e,focus:n})=>t||i.id===n?k1(i):e&&i.tag?[i.tag]:[];function z1(i,t){let e=i.structure.floors.find(a=>a.id===t.floor);if(t.paths)return e.name;if(t.level)return`Outside, ${e.name.toLowerCase()} level`;let[n,s]=An(t)[0],r=e.rooms.filter(({rect:[a,l,c,h]})=>n>=a&&n<=a+c&&s>=l&&s<=l+h),o=r.find(a=>a.kind!=="outdoor"&&a.kind!=="room")??r.find(a=>a.kind==="room")??r[0]??(bs(t)&&t.size?.width?e.rooms.find(a=>a.id===t.on):void 0);return o?o.kind==="outdoor"?o.name||"Outside":o.name?`${o.name}, ${e.name.toLowerCase()}`:e.name:"Outside"}function Vu(i,t){let e=new Map(i.structure.floors.flatMap(l=>l.rooms.map(c=>[c.id,c.name]))),n=new Map((i.links?.readings?.places??[]).map(l=>[l.id,l.name])),s=new Map(t.map(l=>[l.id,l])),r=new Map,o=new Map;for(let l of i.items){if(!l.system&&!l.keeps)continue;let c=s.get(l.id);if(!c&&l.spots?.length&&e.has(l.on))continue;let h=e.get(l.on)??n.get(l.on),u=c?z1(i,c)+(l.spot_guess?`, ${l.paths?"route":"spot"} is a guess`:""):h?`${h}, exact spot not known yet`:"Place not known yet",p=[l.value,bm(l)].filter(Boolean).join(". ")||void 0,{id:f,circuit:d}=l;for(let _ of[l.system??[],l.also??[],l.keeps?yc:[]].flat()){let g=B1(_,l),m=_===yc?[Gu[l.keeps],...l.record?F1(l.record):[]]:void 0;r.set(_,[...r.get(_)??[],{id:f,name:[l.tag,l.name].filter(Boolean).join(" "),where:u,detail:p,lines:m,category:g,circuit:d,placed:c}])}l.system&&l.circuits&&o.set(l.system,[...o.get(l.system)??[],...l.circuits])}let a=[...Object.keys(_m),...r.keys()];return[...new Set(a)].flatMap(l=>{let c=r.get(l);if(!c)return[];let{name:h,color:u}=_m[l]??{name:l[0].toUpperCase()+l.slice(1),color:U1};return[{id:l,name:h,color:u,items:c,circuits:o.get(l)}]})}function G1(i,t){let e=i.filter(n=>t.has(n.id)).flatMap(n=>n.items.flatMap(({placed:s})=>s?[[s.id,{item:s,color:zu[s.type]??n.color}]]:[]));return[...new Map(e).values()]}var Bu=({circuit:i},t)=>!!i?.some(e=>t.slots.includes(e)),vc=class{constructor(t,e,n){this.changed=t;this.picked=e;this.paged=n;this.element.className="systems"}changed;picked;paged;element=document.createElement("div");on=new Set;off=new Set;systems=[];text="";page;breaker;item;get marks(){let t=this.chosen();return G1(this.systems.map(e=>({...e,items:this.seen(e).filter(n=>!t||Bu(n,t))})),this.on)}seen({id:t,items:e}){return e.filter(({category:n})=>!n||!this.off.has(`${t}/${n}`))}get filter(){let t=this.chosen();return t&&`Breaker ${t.slots.join("/")}`}chosen(){return this.systems.find(t=>t.id===this.page)?.circuits?.find(t=>t.slots[0]===this.breaker)}outline(t){this.item=t;let e=this.systems.find(s=>s.id===this.page),n=e?.items.find(s=>s.id===t);for(let s of this.element.querySelectorAll(".breaker")){let r=e?.circuits?.find(o=>String(o.slots[0])===s.dataset.slot);s.classList.toggle("feeds",!!r&&!!n&&Bu(n,r))}}get paging(){return this.page!==void 0}set(t){let e=JSON.stringify(t);if(e===this.text)return!1;this.text=e,this.systems=t;for(let n of this.on)t.some(s=>s.id===n)||this.on.delete(n);return this.page&&!t.some(n=>n.id===this.page)?this.showAll():this.write(),!0}showAll(){let t=this.page;this.turn(void 0),t&&this.element.querySelector(`[data-system="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}open(t){this.on.add(t),this.turn(t),this.changed()}turn(t){let e=this.breaker!==void 0;this.page=t,this.breaker=void 0,this.write(),this.element.parentElement&&(this.element.parentElement.scrollTop=0),this.paged(this.paging),e&&this.changed()}write(){let t=this.systems.find(e=>e.id===this.page);if(t){let e=document.createElement("h3");e.style.setProperty("--system",t.color),e.append(ku(),t.name);let n=this.chosen(),s=c=>n?c.filter(h=>Bu(h,n)):c,r=s(this.seen(t)),o=s(t.items).length-r.length,a=[e],l=t.circuits&&this.breakers(t.circuits,t.color);if(_c[t.id]&&a.push(this.categories(t)),l&&!n&&a.push(l),n){let c=document.createElement("p");c.className="fed",c.append(`Breaker ${n.slots.join("/")}: ${n.name}`,fr([n.note,r.length||o?ym(r):"Nothing is tied to it yet"].filter(Boolean).join(". ")));let h=document.createElement("button");h.type="button",h.className="now",h.textContent="Show all",h.addEventListener("click",()=>this.pickBreaker(void 0));let u=document.createElement("div");u.className="answer",u.append(c,h),a.splice(1,0,u)}if(a.push(this.list({...t,items:r})),o){let c=document.createElement("p");c.className="hidden-items",c.append(fr(`${o} ${o===1?"item is":"items are"} in categories that are off`)),a.push(c)}l&&n&&a.push(l),this.element.replaceChildren(...a),this.outline(this.item);return}this.element.replaceChildren(...this.systems.map(e=>{let{id:n,name:s,color:r,items:o}=e,a=o.length-this.seen(e).length,l=document.createElement("div");l.className="system",l.style.setProperty("--system",r);let c=document.createElement("button");c.type="button",c.className="part",c.dataset.system=n;let h=document.createElement("span"),u=[`${o.length} ${o.length===1?"item":"items"}`,a?`${a} hidden`:"",ym(o)];h.append(s,fr(u.filter(Boolean).join(", "))),c.append(ku(),h),c.addEventListener("click",()=>this.open(n));let p=document.createElement("button");return p.type="button",p.className="switch",p.setAttribute("role","switch"),p.setAttribute("aria-label",`Show ${s}`),p.setAttribute("aria-checked",String(this.on.has(n))),p.addEventListener("click",()=>{this.on.delete(n)||this.on.add(n),p.setAttribute("aria-checked",String(this.on.has(n))),this.changed()}),l.append(c,p),l}))}categories({id:t,name:e,color:n,items:s}){let r=document.createElement("div");r.className="categories",r.style.setProperty("--system",n),r.setAttribute("role","group"),r.setAttribute("aria-label",`Categories of ${e}`);for(let o of[...Object.keys(_c[t]),vm]){let a=s.filter(h=>h.category===o).length;if(!a)continue;let l=`${t}/${o}`,c=document.createElement("button");c.type="button",c.className="category",c.dataset.category=o,c.setAttribute("role","switch"),c.setAttribute("aria-checked",String(!this.off.has(l))),c.append(o,fr(String(a))),c.addEventListener("click",()=>{this.off.delete(l)||this.off.add(l),this.write(),this.element.querySelector(`[data-category="${CSS.escape(o)}"]`)?.focus({preventScroll:!0}),this.changed()}),r.append(c)}return r}pickBreaker(t){let e=this.breaker;this.breaker=t,this.write(),this.element.parentElement?.scrollTo(0,0),this.element.querySelector(t===void 0?`[data-slot="${e}"]`:".answer button")?.focus({preventScroll:!0}),this.changed()}breakers(t,e){let n=document.createElement("div");n.className="breakers",n.style.setProperty("--system",e),n.setAttribute("role","group"),n.setAttribute("aria-label","Breakers");for(let{slots:s,name:r}of[...t].sort((o,a)=>o.slots[0]-a.slots[0])){let o=document.createElement("button");o.type="button",o.className="breaker",o.dataset.slot=String(s[0]),o.setAttribute("aria-pressed",String(this.breaker===s[0])),o.style.gridArea=`${Math.ceil(s[0]/2)} / ${s[0]%2?1:2} / span ${s.length}`;let a=document.createElement("b");a.textContent=s.join("/");let l=document.createElement("span");l.textContent=r,o.append(a,l),o.addEventListener("click",()=>this.pickBreaker(this.breaker===s[0]?void 0:s[0])),n.append(o)}return n}list({name:t,color:e,items:n}){let s=document.createElement("ul");s.setAttribute("aria-label",t),s.style.setProperty("--system",e);for(let{name:r,where:o,detail:a,lines:l,placed:c}of n){let h=document.createElement("li"),u=document.createElement(c?"button":"div");u.className=c?"part":"part unplaced";let p=document.createElement("span");p.append(r,fr([o,a].filter(Boolean).join(". ")),...(l??[]).map(fr));let f=ku();c&&zu[c.type]&&(f.style.background=zu[c.type]),u.append(f,p),c&&(u.type="button",u.addEventListener("click",()=>this.picked(c))),h.append(u),s.append(h)}return s}},ym=i=>i.length&&!i.some(t=>t.placed)?"none placed in the picture yet":"";function ku(){let i=document.createElement("i");return i.className="swatch",i}function fr(i){let t=document.createElement("small");return t.textContent=i,t}var Ie="http://www.w3.org/2000/svg",Xu=new WeakMap,Sm=9,Mc=new WeakMap,si=(i,t,e)=>Math.max(t,e/(Mc.get(i)??1/0));function wm(i,t){let e=t&&i.getScreenCTM()?.a||void 0,n=Mc.get(i);if(e===n||e&&n&&Math.abs(e/n-1)<.06)return!1;e?Mc.set(i,e):Mc.delete(i);for(let s of i.querySelectorAll(".drawing text"))s.style.display=e&&Number(s.getAttribute("font-size"))*e<Sm?"none":"";return!0}var qu=.2;function Po(i,t,e,n=1.1){let s=i.split(" "),r={lines:[i],size:0};for(let o=1;o<=Math.min(3,s.length);o++){let a=i.length/o,l=[""];for(let u of s){let p=l[l.length-1];p&&l.length<o&&(p+" "+u).length>a+1?l.push(u):l[l.length-1]=p?p+" "+u:u}let c=Math.max(...l.map(u=>u.length)),h=Math.min(n,t*.9/(c*.56),e*.9/(l.length*1.15));h>r.size+.01&&(r={lines:l,size:h})}return r}function Tm(i){let t=[];for(let{rect:e,open:n}of i.openings){if(!n)continue;let[s,r,o,a]=e;for(let{rect:l,kind:c}of i.rooms){if(c!=="under")continue;let[h,u,p,f]=[Math.max(s,l[0]),Math.min(s+o,l[0]+l[2]),Math.max(r,l[1]),Math.min(r+a,l[1]+l[3])];o>a&&u>h&&f>p-.01&&t.push([h,r,u-h,a]),a>o&&f>p&&u>h-.01&&t.push([s,p,o,f-p])}}return t}function Em(i,{windows:t,lamps:e}){let n=(s,r,o)=>{s.classList.toggle("lit",!!r),s.style.fill=r?`color-mix(in srgb, rgb(${r.color.join(" ")}) ${Math.round(20+80*qi(r))}%, ${o})`:""};for(let s of i.querySelectorAll(".window"))n(s,t.get(s.dataset.opening??""),"#17436f");for(let s of i.querySelectorAll(".lamp"))n(s,e.get(s.dataset.item??""),"#17436f")}function Am(i,t,e){i.classList.toggle("heated",!!e),i.querySelector(".heat")?.replaceChildren(...t.rooms.flatMap(({id:n,rect:[s,r,o,a]})=>{let l=e?.rooms.get(n);if(!l)return[];let c=document.createElementNS(Ie,"rect");for(let[h,u]of Object.entries({x:s,y:-(r+a),width:o,height:a}))c.setAttribute(h,String(u));return c.style.fill=l.color,[c]}))}function Rm(i,t){let e=t.length?["Outside",t.map(s=>s.text).join("  ")]:[],n=[si(i,1.1,10),si(i,1.7,12)];i.querySelector(".air")?.replaceChildren(...e.map((s,r)=>{let o=document.createElementNS(Ie,"text");for(let[a,l]of Object.entries({class:"bp-text bp-name","font-size":n[r],y:r?0:-1.12*n[1]}))o.setAttribute(a,String(l));return o.textContent=s,o}))}function Cm(i,t,e){if(i.querySelector(".spot")?.remove(),!t)return;let{x:n,y:s,width:r,height:o}=i.viewBox.baseVal,a=document.createElementNS(Ie,"g");a.setAttribute("class","spot");let l=(c,h)=>{let u=document.createElementNS(Ie,c);for(let[p,f]of Object.entries(h))u.setAttribute(p,String(f));a.append(u)};l("path",{d:`M${t[0]} ${s}V${s+o}M${n} ${-t[1]}H${n+r}`}),l("circle",{cx:t[0],cy:-t[1],r:.7}),l("rect",{x:n,y:s,width:r,height:o}),a.addEventListener("click",c=>{let h=new DOMPoint(c.clientX,c.clientY).matrixTransform(i.getScreenCTM().inverse());e([h.x,-h.y])}),i.append(a)}function Pm(i,t,e,n){i.querySelector(".pins")?.remove();let s=document.createElementNS(Ie,"g");s.setAttribute("class","pins");let r=si(i,.95,11);for(let o of e){let{floor:a,at:l,off:c}=o.spot;if(a!==t.id||c==="above")continue;let h=document.createElementNS(Ie,"g"),u=t.rooms.find(d=>d.id===o.spot.id),p=u?Math.max(0,u.rect[3]/2-r-.4):0,f=l[0]-(o.cues.length-1)*r*1.1;for(let[d,_]of Object.entries({transform:`translate(${f} ${-l[1]+p})`,role:"button",tabindex:0}))h.setAttribute(d,String(_));h.setAttribute("aria-label",ta(o)),o.cues.forEach(({kind:d,ago:_},g)=>{let m=document.createElementNS(Ie,"g");m.setAttribute("class",`cue ${d.level}${_?" past":""}`),m.setAttribute("transform",`translate(${g*r*2.2} 0)`);let v=document.createElementNS(Ie,"circle");v.setAttribute("r",String(r));let y=document.createElementNS(Ie,"path");y.setAttribute("d",sf(d.icon)),y.setAttribute("transform",`scale(${r*1.35/24}) translate(-12 -12)`),m.append(v,y),h.append(m)}),h.addEventListener("click",n),h.addEventListener("keydown",d=>{d.key!=="Enter"&&d.key!==" "||(d.preventDefault(),n())}),s.append(h)}i.append(s)}function Im(i,t,e){i.querySelector(".runs")?.remove();let n=e.filter(({item:o})=>o.floor===t.id);if(!n.length)return;let s=document.createElementNS(Ie,"g");s.setAttribute("class","runs"),s.style.setProperty("--running",ms);let r=si(i,.95,10);for(let{item:o,state:a}of n){let[[l,c]]=An(o),{width:h=1.5,depth:u=1.5}=o.size??{},p=(_,g)=>{let m=document.createElementNS(Ie,_);for(let[v,y]of Object.entries(g))m.setAttribute(v,String(y));return s.append(m),m};for(let _ of["wave","wave late","body"])p("rect",{class:_,x:l-h/2,y:-c-u/2,width:h,height:u,rx:.25});let f=(a.length*.56+.7)*r,d=-c+u/2;p("rect",{class:"said",x:l-f/2,y:d-.68*r,width:f,height:1.36*r,rx:.68*r}),p("text",{x:l,y:d+.38*r,"font-size":r,"text-anchor":"middle"}).textContent=a}i.append(s)}function V1({paths:i=[]}){let t=i.flatMap(r=>r.slice(1).map((o,a)=>[r[a],o])),e=([[r,o],[a,l]])=>Math.hypot(a-r,l-o),[n,s]=t.reduce((r,o)=>e(o)>e(r)?o:r);return[(n[0]+s[0])/2,(n[1]+s[1])/2]}var Mm='<rect x="-.42" y="-.62" width=".84" height="1.24" rx=".14"/><rect class="plate" x="-.33" y="-.53" width=".66" height="1.06" rx=".08"/>',Hu={outlet:Mm+[-.24,.24].map(i=>`<g transform="translate(0 ${i})"><circle class="socket" r=".2"/><path class="slots" d="M-.07-.1v.13M.07-.1v.13M0 .1v.01"/></g>`).join(""),switch:Mm+'<rect class="socket" x="-.13" y="-.27" width=".26" height=".54" rx=".04"/><path class="slots" d="M0-.18v.16"/>'},Wu=new WeakMap,H1=22,W1=8;function X1(i,[t,e],n){let s=([r,o],[a,l])=>{let c=(a-r)**2+(l-o)**2,h=c?Math.min(1,Math.max(0,((t-r)*(a-r)+(e-o)*(l-o))/c)):0;return Math.hypot(r+h*(a-r)-t,o+h*(l-o)-e)};for(let r of[!1,!0]){let o={id:"",far:(r?W1:H1)/n};for(let{id:a,points:l}of i.filter(c=>c.line===r))l.forEach((c,h)=>{let u=r?s(l[Math.max(0,h-1)],c):Math.hypot(c[0]-t,c[1]-e);u<o.far&&(o={id:a,far:u})});if(o.id)return o.id}}function q1(i){let t=i.currentTarget,e=Wu.get(t);if(!e||t.querySelector(".spot"))return;let n=t.getScreenCTM(),s=new DOMPoint(i.clientX,i.clientY).matrixTransform(n.inverse()),r=X1(e.targets,[s.x,s.y],n.a);r&&(i.stopPropagation(),e.tapped(r))}function Lm(i,t,e,{focus:n,named:s,ids:r,tapped:o}){if(i.querySelector(".marks")?.remove(),i.classList.toggle("faded",!!e.length),Wu.delete(i),!e.length)return;let a=document.createElementNS(Ie,"g");a.setAttribute("class","marks");let l=e.filter(({item:y})=>y.floor===t.id).sort((y,M)=>+(M.item.id===n)-+(y.item.id===n)).map(({item:y,color:M})=>({item:y,color:M,at:y.type==="overhead_line"?[y.spots[0]]:y.paths?[V1(y)]:An(y)})),c=.5,h=Math.min(si(i,1.25,12),si(i,0,16)||1/0),{x:u,width:p}=i.viewBox.baseVal,f=l.flatMap(({at:y})=>y.map(([M,w])=>[M-c,-w-c,2*c,2*c])),d=i.getScreenCTM()?.inverse(),_=[...i.querySelectorAll(".words text")].flatMap(y=>{let M=d&&y.getScreenCTM();if(!M)return[];let{a:w,e:T,f:x}=d.multiply(M),S=y.getBBox();return[[S.x*w+T,S.y*w+x,S.width*w,S.height*w]]}),g=[],m=[],v=[];Wu.set(i,{targets:v,tapped:o}),i.addEventListener("click",q1,!0);for(let{item:y,color:M,at:w}of l){for(let z of y.paths??[]){let G=`M${z.map(([Y,Q])=>`${Y} ${-Q}`).join("L")}`,J=document.createElementNS(Ie,"path");for(let[Y,Q]of Object.entries({class:"mark-line",d:G}))J.setAttribute(Y,Q);J.style.stroke=M,J.style.strokeWidth=String(Math.max(y.id===n?.55:y.type==="wire"?.14:.3,y.type==="duct"?y.size?.width??0:0)),a.append(J),v.push({id:y.id,line:!0,points:z.map(([Y,Q])=>[Y,-Q])})}for(let[z,G]of y.paths?[]:w){let J=y.id===n?1.6:1,Y=document.createElementNS(Ie,Hu[y.type]?"g":"circle");if(Y.setAttribute("class","mark"),Y.style.fill=M,Hu[y.type])Y.setAttribute("transform",`translate(${z} ${-G}) scale(${1.4*J})`),Y.innerHTML=Hu[y.type];else for(let[ft,yt]of Object.entries({cx:z,cy:-G,r:c*J}))Y.setAttribute(ft,String(yt));v.push({id:y.id,line:!1,points:[[z,-G]]});let Q=document.createElementNS(Ie,"circle");for(let[ft,yt]of Object.entries({class:"mark-tap",cx:z,cy:-G,r:c*2.4}))Q.setAttribute(ft,String(yt));a.append(Y),m.push(Q)}let T=bc(y,{named:s,ids:r,focus:n});if(!T.length)continue;let[x,S]=w[0],P=Math.max(...T.map(z=>z.length))*h*.55+.3,I=h*1.2*T.length,B=[[x+c+.2,-S-I/2],[x-c-.2-P,-S-I/2],[x-P/2,-S+c+.1],[x-P/2,-S-c-.1-I],[x+c+.1,-S-I-.1],[x-c-.1-P,-S-I-.1],[x+c+.1,-S+.1],[x-c-.1-P,-S+.1]],W=(z,[G,J])=>z.reduce((Y,[Q,ft,yt,Dt])=>{let[nt,bt]=[Math.min(G+P,Q+yt)-Math.max(G,Q),Math.min(J+I,ft+Dt)-Math.max(J,ft)];return nt>0&&bt>0?Y+nt*bt:Y},0),A=B.filter(z=>z[0]>=u&&z[0]+P<=u+p&&!W(f,z)).sort((z,G)=>W(_,z)-W(_,G))[0];if(!A)continue;f.push([...A,P,I]);let O=document.createElementNS(Ie,"text");for(let[z,G]of Object.entries({class:"mark-name",x:A[0]+P/2,y:A[1]+h*.91,"font-size":h}))O.setAttribute(z,String(G));T.forEach((z,G)=>{let J=document.createElementNS(Ie,"tspan");J.setAttribute("x",String(A[0]+P/2)),G&&J.setAttribute("dy",String(h*1.2)),J.textContent=z,O.append(J)}),g.push(O)}a.append(...g,...m),i.append(a)}function Nm(i,t,e,n){let s=i.querySelector(".taps");s||(s=document.createElementNS(Ie,"g"),s.setAttribute("class","taps"),i.insertBefore(s,i.querySelector(".marks")));for(let{id:r,name:o,rect:a}of t.rooms){let l=s.querySelector(`[data-tap="${CSS.escape(r)}"]`),c=e.get(r);if(!c?.lights){l?.remove();continue}if(!l){let[h,u,p,f]=a,d=Math.min(p,f)<6?.24:.42,g=t.rooms.some(({kind:y,rect:[M,w,T,x]})=>y==="inset"&&M<h+1&&M+T>h&&w<u+f&&w+x>u+f-1)?h+p-2*d:h+2*d;l=document.createElementNS(Ie,"g");let m=document.createElementNS(Ie,"rect");for(let[y,M]of Object.entries({x:h,y:-(u+f),width:p,height:f}))m.setAttribute(y,String(M));let v=document.createElementNS(Ie,"circle");for(let[y,M]of Object.entries({cx:g,cy:-(u+f)+2*d,r:d}))v.setAttribute(y,String(M));for(let[y,M]of Object.entries({"data-tap":r,role:"button",tabindex:0}))l.setAttribute(y,String(M));l.append(m,v),l.addEventListener("click",()=>n(r)),l.addEventListener("keydown",y=>{y.key!=="Enter"&&y.key!==" "||(y.preventDefault(),n(r))}),s.append(l)}l.setAttribute("class",c.on?"tap on":"tap"),l.setAttribute("aria-label",[o,c.spoken,`${c.on} of ${c.lights} lights on`].filter(Boolean).join(", "))}}function Y1(i,t,e){let n=document.createElementNS(Ie,"text");for(let[s,r]of Object.entries({class:"bp-text bp-name","font-size":t.toFixed(3),y:e+t*.35}))n.setAttribute(s,String(r));return n.textContent=i,n}function Dm(i,t,e){for(let r of i.querySelectorAll(".reading"))r.remove();let n=[],s=si(i,0,Sm);for(let{room:r,rect:o,title:a,name:l,sizes:c,sizesSize:h,sizesHeight:u}of Xu.get(i)??[]){let p=e.get(r),[f,d,_,g]=o,m=p?.map(O=>O.text).join("  ")??"",{lines:v,size:y}=a;if(y<si(i,0,11)&&v.length){let O=Po(a.text,_,g*(p?.55:.95),si(i,0,11));O.size>y&&({lines:v,size:y}=O)}let M=si(i,1.7,12),w=Math.min(M,_*.9/(m.length*.56||1));p&&w<s&&(m=p[0].text,w=Math.min(M,_*1.2/(m.length*.56)));let T=Math.min(_,g)<6?g-Math.min(1.2,g*.2):g*.95,x=O=>Math.min(w,Math.max(.5,(T-O)/1.15)),S=y<s?0:v.length*y*1.15;p&&x(S)<Math.min(s,w)&&(S=0);let P=!i.classList.contains("heated")&&h>=s&&(!p||x(S+u)>Math.max(w*.7,s)),I=p?x(S+(P?u:0)):0,B=-(S+(P?u:0)+I*1.15)/2,W=(O,z)=>{O.setAttribute("transform",`translate(${f+_/2} ${B-(d+g/2)})`),B+=z};if(l.replaceChildren(...(S?v:[]).map((O,z)=>Y1(O,y,(z+.5)*y*1.15))),W(l,S),c.style.display=P?"":"none",P&&W(c,u),!p)continue;let k=document.createElementNS(Ie,"text");k.setAttribute("class","bp-text reading"),k.setAttribute("font-size",I.toFixed(3)),k.setAttribute("y",String(I*.925)),k.textContent=m,W(k,0),c.after(k);let A=t.rooms.find(O=>O.id===r)?.name;n.push([A,...p.map(O=>`${O.name} ${O.text}`)].filter(Boolean).join(" "))}i.setAttribute("aria-label",[`Floor plan, ${t.name}`,...n].join(". "))}var Yu="http://www.w3.org/2000/svg";function zi(i,t=!1){let e=t?Math.round(i*16):Math.round(i)*16,n=Math.floor(e/192),s=e-n*192,[r,o]=[s%16,16];for(;r&&r%2===0;)[r,o]=[r/2,o/2];return`${n}'-${Math.floor(s/16)}${r?` ${r}/${o}`:""}"`}var Zu=i=>({text:`~${zi(i*12)}`,measured:!1});function Io(i,t){let e=i.measured?.[t];if(e===void 0)return Zu(i.rect[t==="width"?2:3]);let n=i.measured.approximate?.includes(t);return{text:`${n?"about ":""}${zi(e,!n)}`,measured:!0}}var gs=i=>i.rooms.filter(t=>t.kind==="room"),Om=(i,t)=>i.stairs.some(e=>e.id===t.id);function Z1(i){let e=i.rooms.filter(n=>n.name&&n.kind!=="outdoor"&&!Om(i,n)).flatMap(n=>[Io(n,"width"),Io(n,"depth")]);return{measured:e.filter(n=>n.measured).length,all:e.length}}function K1(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front"?-1:1,r=l=>s<0?-l[e]:l[e]+l[e+2],o=gs(i),a=l=>o.some(({rect:c})=>r(c)>r(l)+.01&&c[n]<l[n]+l[n+2]-.01&&c[n]+c[n+2]>l[n]+.01);return o.filter(l=>!a(l.rect)).map(l=>({from:l.rect[n],to:l.rect[n]+l.rect[n+2],size:Io(l,n?"depth":"width")})).sort((l,c)=>l.from-c.from)}function Um(i){let t=gs(i).map(r=>r.rect),e=i.wall,n=Math.min(...t.map(r=>r[0]))-e,s=Math.min(...t.map(r=>r[1]))-e;return[n,s,Math.max(...t.map(r=>r[0]+r[2]))+e-n,Math.max(...t.map(r=>r[1]+r[3]))+e-s]}function $1(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front",r=gs(i),o=i.openings.filter(({rect:c,open:h})=>{if(h||c[e+2]>c[n+2])return!1;let u=c[n]+c[n+2]/2,p=f=>s?f[e]<c[e]-.01:f[e]+f[e+2]>c[e]+c[e+2]+.01;return!r.some(({rect:f})=>f[n]<u&&u<f[n]+f[n+2]&&p(f))}).map(({rect:c})=>[c[n],c[n]+c[n+2]]).sort((c,h)=>c[0]-h[0]);if(!o.length)return[];let a=Um(i),l=[a[n],...o.flat(),a[n]+a[n+2]];return l.slice(1).flatMap((c,h)=>c-l[h]>.01?[{from:l[h],to:c,size:Zu(c-l[h])}]:[])}function J1(i,[t,e,n,s]){let[r,o]=[t,t+n];for(let{rect:a}of i.built_in)a[1]>e+s/2+1.5||a[1]+a[3]<e+s/2-1.5||a[0]>=o||a[0]+a[2]<=r||(a[0]>t+n/2?o=a[0]:a[0]+a[2]<t+n/2&&(r=a[0]+a[2]));return[r,e,o-r,s]}var j1=1.4,Q1=.36,tM=(i,t)=>i.length*t*.54;function Fm(i,t,e){let n=document.createElementNS(Yu,"svg"),s=document.createElementNS(Yu,"g");s.setAttribute("class","drawing"),n.append(s);let r=(A,O,z=s)=>{let G=document.createElementNS(Yu,A);for(let[J,Y]of Object.entries(O))G.setAttribute(J,String(Y));return z.append(G),G},o=([A,O,z,G],J,Y=0)=>r("rect",{class:J,x:A-Y,y:-(O+G)-Y,width:z+2*Y,height:G+2*Y}),a=(A,O,z,G,J)=>r("path",{class:J,d:`M${A} ${-O}L${z} ${-G}`}),l=(A,O,z,G,J="",Y=0,Q=s)=>{let ft={transform:`translate(${A} ${-O}) rotate(${Y})`,y:z*.35},yt=r("text",{class:`bp-text ${J}`,"font-size":z.toFixed(3),...ft},Q);for(let Dt of G){let nt=r("tspan",typeof Dt=="string"?{}:{class:Dt.measured?"bp-measured":"bp-estimated"},yt);nt.textContent=typeof Dt=="string"?Dt:Dt.text}},c=t.rooms.filter(A=>A.kind==="outdoor"),h=t.rooms.filter(A=>A.kind==="inset");for(let A of c)o(A.rect,"bp-outdoor");for(let A of gs(t))o(A.rect,"bp-line",t.wall);for(let A of gs(t))o(A.rect,"bp-wall",t.wall);for(let A of gs(t))o(A.rect,"bp-line");for(let A of gs(t))o(A.rect,"bp-room");r("g",{class:"heat"});for(let A of h)o(A.rect,"bp-line",qu),o(A.rect,"bp-wall",qu),o(A.rect,"bp-line"),o(A.rect,"bp-room");for(let A of t.stairs){let[O,z,G,J]=A.rect;o(A.rect,"bp-thin");let Y=i.structure.flights?.find(Q=>Q.id===A.id&&Q.bottom);if(Y){let Q=A.along==="x"?0:1,[ft,yt]=[A.rect[Q],A.rect[Q]+A.rect[Q+2]],Dt=new Set(Yo(Y,1).flatMap(({rect:nt})=>[nt[Q],nt[Q]+nt[Q+2]].map(bt=>Number(bt.toFixed(3)))));for(let nt of Dt)nt>ft+.01&&nt<yt-.01&&(Q?a(O,nt,O+G,nt,"bp-thin"):a(nt,z,nt,z+J,"bp-thin"));continue}for(let Q=1;Q<A.steps;Q++)A.along==="x"?a(O+G*Q/A.steps,z,O+G*Q/A.steps,z+J,"bp-thin"):a(O,z+J*Q/A.steps,O+G,z+J*Q/A.steps,"bp-thin")}for(let A of t.rooms)A.kind==="under"&&o(A.rect,"bp-under");for(let A of t.openings)A.open&&o(A.rect,"bp-room");for(let A of Tm(t))o(A,"bp-wall");for(let{id:A,rect:O,open:z,kind:G}of t.openings){if(z)continue;let[J,Y,Q,ft]=O;if(o(O,"bp-room"),G==="window")o(O,"window").setAttribute("data-opening",A),Q>ft?a(J,Y+ft/2,J+Q,Y+ft/2,"bp-glass"):a(J+Q/2,Y,J+Q/2,Y+ft,"bp-glass");else if(Q>ft)for(let yt of[J,J+Q])a(yt,Y,yt,Y+ft,"bp-jamb");else for(let yt of[Y,Y+ft])a(J,yt,J+Q,yt,"bp-jamb")}for(let A of t.built_in){let[O,z,G,J]=A.rect;if(A.kind==="bump_out"){for(let Y of qo(A,t))o(Y,"bp-wall");continue}o(A.rect,"bp-solid"),a(O,z,O+G,z+J,"bp-thin"),a(O,z+J,O+G,z,"bp-thin")}for(let{name:A,rect:O}of Fd(t,e).filter(z=>Math.max(z.rect[2],z.rect[3])>=2)){let[z,G,J,Y]=O;if(o(O,"bp-thin"),!A)continue;let Q=Y>J*1.5,{lines:ft,size:yt}=Q?Po(A,Y,J):Po(A,J,Y),Dt=Math.min(yt,.7);ft.forEach((nt,bt)=>{let Ot=(bt-(ft.length-1)/2)*Dt*1.15;l(z+J/2+(Q?Ot:0),G+Y/2-(Q?0:Ot),Dt,[nt],"bp-soft",Q?-90:0)})}for(let{paths:A,size:O={},type:z,clear:G}of e.filter(J=>J.floor===t.id&&J.paths&&!Ho(J))){let J=A.flatMap(Y=>Y.slice(1).map((Q,ft)=>[Y[ft],Q]));for(let[[Y,Q],[ft,yt]]of J){if(Math.hypot(ft-Y,yt-Q)<.1)continue;if(z!=="duct"){a(Y,Q,ft,yt,"bp-pipe");continue}let Dt=Math.abs(yt-Q)>Math.abs(ft-Y),nt=(O.width??2*(O.radius??.3))/2,[bt,Ot]=[Math.min(Y,ft)-(Dt?nt:0),Math.max(Y,ft)+(Dt?nt:0)],[H,j]=[Math.min(Q,yt)-(Dt?0:nt),Math.max(Q,yt)+(Dt?0:nt)];if(o([bt,H,Ot-bt,j-H],"bp-overhead"),G===void 0||Math.max(Ot-bt,j-H)<6)continue;let _t={text:zi(G,!0),measured:!0};l((bt+Ot)/2,(H+j)/2,.62,["Duct, ",_t," below"],"",Dt?-90:0)}}for(let A of Kc(t,e))for(let[O,z]of A.at)r("circle",{class:"lamp",cx:O,cy:-z,r:.32}).setAttribute("data-item",A.id);for(let A of i.structure.flights??[]){let O=A.from===t.id;if(!O&&A.to!==t.id)continue;let z=A.toward[0]===(O?"+":"-")?1:-1,G=A.toward[1]==="x",J=t.stairs.find(({rect:[wt,Gt,et,xt]})=>{let[pt,vt]=[A.rect[0]+A.rect[2]/2,A.rect[1]+A.rect[3]/2];return wt<=pt&&pt<=wt+et&&Gt<=vt&&vt<=Gt+xt});if(!J)continue;let[Y,Q,ft,yt]=O?A.rect:J.rect,[Dt,nt]=G?[Y,ft]:[Q,yt],bt=G?Q+yt*.84:Y+ft*.84,Ot=t.rooms.filter(wt=>wt.kind==="under").map(wt=>wt.rect),H=G?0:1,j=z>0?Math.min(Dt+nt,...Ot.map(wt=>wt[H])):Math.max(Dt,...Ot.map(wt=>wt[H]+wt[H+2])),[_t,Tt]=z>0?[Dt+1.6,j-.4]:[Dt+nt-1.6,j+.4],St=(wt,Gt=0)=>G?[wt,bt+Gt]:[bt+Gt,wt];a(...St(_t),...St(Tt),"bp-jamb");for(let wt of[.25,-.25])a(...St(Tt-z*.45,wt),...St(Tt),"bp-jamb");l(...St(_t-z*.75),.6,[O?"UP":"DN"])}let u=[],p=r("g",{class:"words"},n);for(let A of t.rooms){let O=J1(t,A.label??A.rect),[,,z,G]=O,J=!A.name||Om(t,A),[Y,Q]=[Io(A,"width"),Io(A,"depth")],ft=[[Y," x ",Q]],yt=[[Y," x"],[Q]],Dt=et=>Math.max(...et.map(xt=>xt.map(pt=>typeof pt=="string"?pt:pt.text).join("").length)),nt=et=>Math.min(.8,z*.92/(Dt(et)*.54),G*.5/(et.length*1.2)),bt=J?[]:nt(yt)>nt(ft)+.01?yt:ft,Ot=bt.length?nt(bt):0,H=A.measured?.ceiling;if(H!==void 0&&bt.length&&G>4){let et=A.measured.approximate?.includes("ceiling"),xt={text:`${et?"about ":""}${zi(H,!et)}`,measured:!0};bt.length>1?bt.push(["Ceiling"],[xt]):bt.push(["Ceiling ",xt])}let j=Math.min(Ot,z*.92/((bt.length?Dt(bt):1)*.54)),{lines:_t,size:Tt}=Po(A.name,z,G-bt.length*j*1.2),St=r("g",{},p),wt=r("g",{class:"sizes"},p);bt.forEach((et,xt)=>l(0,-(xt+.5)*j*1.2,j,et,"",0,wt));let Gt={text:A.name,lines:A.name?_t:[],size:Tt};u.push({room:A.id,rect:O,title:Gt,name:St,sizes:wt,sizesSize:j,sizesHeight:bt.length*j*1.2})}Xu.set(n,u);let f=Um(t),d=[f,...c.map(A=>A.rect),...t.stairs.map(A=>A.rect)],_=Kc(t,e).flatMap(A=>A.at),g={left:Math.min(...d.map(A=>A[0])),right:Math.max(...d.map(A=>A[0]+A[2])),front:Math.min(...d.map(A=>A[1]),..._.map(([,A])=>A)),back:Math.max(...d.map(A=>A[1]+A[3]),..._.map(([,A])=>A))};n.dataset.house=[g.left,-g.back,g.right-g.left,g.back-g.front].join(" ");for(let A of["left","right","front","back"]){let O=A==="left"||A==="right",z=A==="left"||A==="front"?-1:1,G=O?1:0,J={from:f[G],to:f[G]+f[G+2]},Y=[$1(t,A),O?K1(t,A):[]];z<0&&Y.push([{...J,size:Zu(J.to-J.from)}]);for(let Q of Y){if(!Q.length)continue;g[A]+=z*j1;let ft=g[A],yt=(Dt,nt=0)=>O?[ft+nt,Dt]:[Dt,ft+nt];for(let{from:Dt,to:nt,size:bt}of Q){a(...yt(Dt),...yt(nt),"bp-size");for(let H of[Dt,nt])a(...yt(H,-.3),...yt(H,.3),"bp-size"),a(...O?[ft-.17,H-.17,ft+.17,H+.17]:[H-.17,ft-.17,H+.17,ft+.17],"bp-jamb");let Ot=Math.min(.72,.72*(nt-Dt)*.96/tM(bt.text,.72));Ot>=Q1&&l(...O?yt((Dt+nt)/2,-.55):yt((Dt+nt)/2,.55),Ot,[bt],"",O?-90:0)}}}let{measured:m,all:v}=Z1(t),[y,M,w,T]=[Math.max(g.right+1,..._.map(([A])=>A+.8)),g.front,9.4,13.2];o([y,M,w,T],"bp-frame");let x=(A,O,z,G="")=>l(y+.6,M+A,O,z,`bp-start ${G}`);r("g",{class:"air",transform:`translate(${y+w/2} ${-(M+T+1)})`},p),x(12,Math.min(1.2,(w-1.2)/(t.name.length*.58)),[t.name],"bp-name"),a(y,M+11,y+w,M+11,"bp-thin"),x(10.1,.75,[{text:"Green: measured",measured:!0}]),x(9,.75,[{text:"~ Orange: estimated",measured:!1}]),x(7.9,.75,[`${m} of ${v} measured`]),a(y,M+7.1,y+w,M+7.1,"bp-thin");for(let[A,O]of[!0,!1].entries())o([y+.8+A*2.5,M+1.6,2.5,.35],O?"bp-ruler":"bp-thin");for(let A of[0,5])l(y+.8+A,M+.95,.6,[A?"5 ft":"0"]);let S=-(((i.structure.outside.site.faces??180)+180)%360),P=r("g",{transform:`translate(${y+2.4} ${-(M+4.6)}) rotate(${S})`});r("circle",{class:"bp-size",r:1.5},P),r("path",{class:"bp-ruler",d:"M0 -1.4L0.6 0.9L0 0.45L-0.6 0.9Z"},P),l(y+4.5,M+4.6,.75,["North"],"bp-start");let[I,B]=[g.left-1.1,y+w+.3],[W,k]=[g.front-.6,g.back+1.2];return n.setAttribute("class","blueprint"),n.setAttribute("viewBox",`${I} ${-k} ${B-I} ${k-W}`),n.setAttribute("role","group"),n.setAttribute("aria-label",`Floor plan, ${t.name}`),n}function Bm(i,t,e,n,s){let r=Math.min(t-16,n-8),o=[{x:8,y:e+8,w:s.left-16,h:r-e-8},{x:8,y:s.bottom+8,w:i-16,h:r-s.bottom-8}].filter(a=>a.w>60&&a.h>60);return o.length?o:[{x:0,y:0,w:i,h:t}]}var zm=[47,127,224],Gm=[217,214,208],Vm=[221,75,42],Hm=`linear-gradient(to right, ${[zm,Gm,Vm].map(i=>`rgb(${i.join(" ")})`).join(", ")})`;function eM(i){let t=i<0?zm:Vm,e=Math.min(1,Math.abs(i));return`rgb(${Gm.map((n,s)=>Math.round(n+(t[s]-n)*e)).join(", ")})`}var nM=i=>{let t=[...i].sort((n,s)=>n-s),e=t.length>>1;return t.length%2?t[e]:(t[e-1]+t[e])/2},km={"\xB0F":{rooms:5,outside:10},other:{rooms:3,outside:6}},pr=i=>i?.find(t=>t.name==="temperature");function Wm(i,t){return[...t].some(([n,s])=>n!==qn&&pr(s))?pr(t.get(qn))?["rooms","outside"]:["rooms"]:[]}function Xm(i,t,e){let{floors:n}=i.structure,s=pr(t.get(qn)),r=n.flatMap(m=>m.rooms.flatMap(v=>{let y=pr(t.get(v.id)),M=y??pr(t.get(m.id));return v.kind==="room"&&M?[{room:v,from:y?v.id:m.id,name:y?v.name:m.name,read:M}]:[]})),o=new Map(r.map(m=>[m.from,m]));if(!o.size||e==="outside"&&!s)return;let a=nM([...o.values()].map(m=>m.read.value)),{unit:l,write:c}=[...o.values()][0].read,h=e==="rooms"?a:s.value,u=(l==="\xB0F"?km["\xB0F"]:km.other)[e],p=e==="rooms"?u:Math.ceil(Math.max(u,...[...o.values()].map(m=>Math.abs(m.read.value-h)))),f=(m,v,{value:y,text:M},w=m)=>({id:m,name:v,value:y,text:M,humidity:t.get(w)?.find(T=>T.name==="humidity")?.text,color:eM((y-h)/p),toRooms:ih(y-a),toOutside:s&&ih(y-s.value)}),d=Jo(i.links??{},n,t).flatMap(({place:m,readings:v})=>{let y=pr(v);return y&&m.id!==qn&&!o.has(m.id)?[{...f(m.id,m.name,y),floor:m.above}]:[]}),_=({room:m})=>m.rect[2]*m.rect[3],g=[...o.keys()].map(m=>r.filter(v=>v.from===m).reduce((v,y)=>_(y)>_(v)?y:v).room.id);return{mode:e,middle:e==="rooms"?{name:"Middle of rooms",text:c(a)}:{name:"Outside",text:s.text},ends:`${p}\xB0`,rooms:new Map(r.map(m=>[m.room.id,f(m.room.id,m.name,m.read,m.from)])),written:new Set(g),notes:new Map([...t,...r.filter(m=>g.includes(m.room.id)).map(m=>[m.room.id,t.get(m.from)])]),above:d.flatMap(m=>m.floor?[{...m,floor:m.floor}]:[]),list:[...[...o].map(([m,v])=>f(m,v.name,v.read)),...d].sort((m,v)=>v.value-m.value)}}var qm=new Map;function Lo(i,t){let e=qm.get(t);if(!e){let s="numeric";e=new Intl.DateTimeFormat("en-US",{timeZone:t,year:s,month:s,day:s,hour:s,minute:s,hourCycle:"h23"}),qm.set(t,e)}let n=Object.fromEntries(e.formatToParts(i).map(s=>[s.type,Number(s.value)]));return{year:n.year,day:(Date.UTC(n.year,n.month-1,n.day)-Date.UTC(n.year,0,0))/864e5,minutes:n.hour*60+n.minute}}var mr=i=>Date.UTC(i.year,0,i.day,0,i.minutes);function Ym(i,t){let e=mr(i);for(let n=0;n<2;n++)e+=mr(i)-mr(Lo(new Date(e),t));return new Date(e)}var Zm=i=>(Date.UTC(i+1,0,1)-Date.UTC(i,0,1))/864e5,Sc=i=>new Date(mr(i)).toISOString().slice(5,10),Km=i=>new Date(mr(i)).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"}),Ku=i=>new Date(mr(i)).toLocaleTimeString("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"});var No=["#7d3036","#54262b","#9c4a3a"],iM=[["01-01",{grass:"#a69c6d",trees:{amount:0,colors:No},shrubs:{amount:.4,colors:No}}],["03-10",{grass:"#8d9a5b",trees:{amount:.22,colors:["#a7b85e","#8ba04c","#c3cc7c"]},shrubs:{amount:.15,colors:["#93ab58","#7b9249","#b0c072"]}}],["04-10",{grass:"#729a4c",trees:{amount:.8,colors:["#82aa49","#668f3c","#a0c163"]},shrubs:{amount:.75,colors:["#7da24b","#5f8439","#9cbb63"]}}],["05-25",{grass:"#74955a",trees:{amount:1,colors:["#5f8a3c","#476d2e","#7ba34f"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#e6e9cf","#f6ece2","#fbf7ee"]}],["07-01",{grass:"#7c9160",trees:{amount:1,colors:["#557f38","#3f622b","#6f9549"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#f6ece2","#f0bfc6","#cf7488"]}],["08-25",{grass:"#8a9560",trees:{amount:1,colors:["#66823a","#4c652d","#88964a"]},shrubs:{amount:1,colors:["#66793c","#4d5f2f","#86904c"]},blooms:["#cf7488","#b9596c","#c79a80"]}],["10-08",{grass:"#84945a",trees:{amount:.9,colors:["#cf8a2f","#a8552a","#dcb045"]},shrubs:{amount:1,colors:["#96403a","#6b2c33","#bd6a3c"]},blooms:["#c79a80","#a98465","#b89a78"]}],["11-08",{grass:"#93945f",trees:{amount:.25,colors:["#a5662f","#7d4a2a","#b98a45"]},shrubs:{amount:.8,colors:No},blooms:["#a98465","#94745a","#a08a6c"]}],["12-01",{grass:"#a69c6d",trees:{amount:0,colors:No},shrubs:{amount:.5,colors:No}}]],$m=(i,t)=>t<0?{...i,day:(i.day+182-1)%365+1}:i;function $u(i,t){let e=Sc($m(i,t));return iM.filter(([n])=>n<=e).at(-1)[1]}var Ju={Spring:115,Summer:196,Fall:293,Winter:15},Jm=(i,t,e)=>$m({year:t,day:Ju[i],minutes:0},e).day;var{PI:bi,sin:se,cos:he,tan:Ec,asin:Ac,atan2:xr,acos:Qm,sqrt:sM,abs:ju,round:t0,floor:rM}=Math,pe=bi/180,Oo=1e3*60*60*24,e0=2440588,Do=2451545,oM=6378.14;function wc(i){return new Date((i+.5-e0)*Oo)}function Uo(i){return i.valueOf()/Oo-.5+e0-Do}function aM(i){let t=2e3+i/365.2425,e;return t<1920?(e=t-1900,-2.79+e*(1.494119+e*(-.0598939+e*(.0061966-e*197e-6)))):t<1941?(e=t-1920,21.2+e*(.84493+e*(-.0761+e*.0020936))):t<1961?(e=t-1950,29.07+e*(.407+e*(-1/233+e/2547))):t<1986?(e=t-1975,45.45+e*(1.067+e*(-1/260-e/718))):t<2005?(e=t-2e3,63.86+e*(.3345+e*(-.060374+e*(.0017275+e*(651814e-9+e*2373599e-11))))):t<2050?(e=t-2e3,62.92+e*(.32217+e*.005589)):(e=(t-1820)/100,-20+32*e*e-.5628*(2150-t))}function vi(i){return i+aM(i)/86400}function n0(i,t,e){return(xr(se(i),he(i)*se(t)-Ec(e)*he(t))/pe+540)%360}function td(i,t,e){return Ac(se(t)*se(e)+he(t)*he(e)*he(i))}function Rc(i,t){return pe*(280.46061837+360.98564736629*i)-t}function i0(i){return i<0&&(i=0),2967e-7/Ec(i+.00312536/(i+.08901179))}function Gi(i){let t=i/36525,e=pe*(280.46646+t*(36000.76983+t*3032e-7)),n=pe*(357.52911+t*(35999.05029-t*1537e-7)),s=se(n),r=he(n),o=pe*((1.914602-t*(.004817+t*14e-6))*s+(.019993-101e-6*t)*2*s*r+289e-6*s*(3-4*s*s)),a=pe*(125.04-1934.136*t),l=e+o-pe*(.00569+.00478*se(a)),c=pe*(23.439291-t*(.0130042+t*(16e-8-t*504e-9)))+pe*.00256*he(a);return{ra:xr(he(c)*se(l),he(l)),dec:Ac(se(c)*se(l)),lon:l}}function s0(i,t,e){let n=pe*-e,s=pe*t,r=Uo(i),o=Gi(vi(r)),a=Rc(r,n)-o.ra,l=td(a,s,o.dec);return{azimuth:n0(a,s,o.dec),altitude:(l+i0(l))/pe}}var jm=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];var lM=9e-4;function cM(i){return-2.076*sM(i)/60}function hM(i){return i-2*bi*t0(i/(2*bi))}function Qu(i,t){for(let e=0;e<3;e++){let n=hM(Rc(i,t)-Gi(vi(i)).ra);i-=n/(2*bi)}return i}function Tc(i,t,e,n,s,r,o,a,l){let c=se(i),h=n<s;if(!((n-c)*(s-c)<=0))return NaN;let u=(c-se(a)*se(l))/(he(a)*he(l)),p=u<=-1?bi:u>=1?0:Qm(u),f=r+(h?-p:p)/(2*bi),d=e-t;for(;;){let _=Gi(vi(f)),g=Rc(f,o)-_.ra,m=he(a)*he(_.dec),v=se(a)*se(_.dec)+m*he(g)-c;v<0===h?t=f:e=f;let y=v/(2*bi*m*se(g));if(f+y>t&&f+y<e&&ju(y)<=ju(d)/2){if(d=y,f+=y,ju(y)<1e-5)return f}else if(d=(e-t)/2,f=t+d,e-t<1e-8)return f}}function r0(i,t){let e=t*6e4;return rM((i.valueOf()+e)/Oo)*Oo-e}function uM(i,t,e){let n=e===void 0?i.valueOf():r0(i,e)+Oo/2,s=lM+t/(2*bi);return Qu(t0(Uo(n)-s)+s,t)}function o0(i,t,e,n=0,s){let r=pe*-e,o=pe*t,a=cM(n),l=uM(i,r,s),c=Gi(vi(l)).dec,h=he(o-c),u=-he(o+Gi(vi(l-.5)).dec),p=-he(o+Gi(vi(l+.5)).dec),f=s===void 0?l-.5:Uo(r0(i,s)),d=f+1,_=f<l-.5,g=d>l+.5,m=_?Qu(l-1,r):g?Qu(l+1,r):l,v=m===l?c:Gi(vi(m)).dec,y=he(o-v),M={solarNoon:wc(l+Do),nadir:wc((g&&m-.5<d?m:l)-.5+Do)};for(let[w,T,x]of jm){let S=(w+a)*pe,P=Tc(S,l-.5,l,u,h,l,r,o,c),I=Tc(S,l,l+.5,h,p,l,r,o,c);g&&!(P>=f)&&(P=Tc(S,l+.5,m,p,y,m,r,o,v)),_&&!(I<d)&&(I=Tc(S,m,l-.5,y,u,m,r,o,v)),M[T]=P>=f&&P<d?wc(P+Do):null,M[x]=I>=f&&I<d?wc(I+Do):null}if(M.sunrise===null&&M.sunset===null){let w=td(0,o,c),T=(jm[0][0]+a)*pe;M.alwaysUp=w>T,M.alwaysDown=w<=T}return M}function dM(i){let t=pe*(125.04452-1934.136261*i),e=pe*(280.4665+36000.7698*i),n=pe*(218.3165+481267.8813*i),s=(-17.2*se(t)-1.32*se(2*e)-.23*se(2*n)+.21*se(2*t))/3600,r=(9.2*he(t)+.57*he(2*e)+.1*he(2*n)-.09*he(2*t))/3600,o=23.439291-i*(.0130042+i*(16e-8-i*504e-9));return{dpsi:s,eps:pe*(o+r)}}var xs=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]),gr=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function a0(i){let t=i/36525,e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194e3))),n=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),s=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),r=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),o=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),a=119.75+131.849*t,l=53.09+479264.29*t,c=313.45+481266.484*t,h=1-t*(.002516+t*74e-7),u=pe*n,p=pe*s,f=pe*r,d=pe*o,_=0,g=0,m=0;for(let S=0;S<xs.length;S+=6){let P=xs[S+1],I=xs[S]*u+P*p+xs[S+2]*f+xs[S+3]*d,B=P===1||P===-1?h:P===2||P===-2?h*h:1;_+=xs[S+4]*B*se(I),g+=xs[S+5]*B*he(I)}for(let S=0;S<gr.length;S+=5){let P=gr[S+1],I=gr[S]*u+P*p+gr[S+2]*f+gr[S+3]*d,B=P===1||P===-1?h:P===2||P===-2?h*h:1;m+=gr[S+4]*B*se(I)}let v=pe*a,y=pe*e;_+=3958*se(v)+1962*se(y-d)+318*se(pe*l),m+=-2235*se(y)+382*se(pe*c)+175*se(v-d)+175*se(v+d)+127*se(y-f)-115*se(y+f);let{dpsi:M,eps:w}=dM(t),T=pe*(e+_/1e6+M),x=pe*(m/1e6);return{ra:xr(se(T)*he(w)-Ec(x)*se(w),he(T)),dec:Ac(se(x)*he(w)+he(x)*se(w)*se(T)),dist:385000.56+g/1e3,lon:T}}function l0(i,t,e){let n=pe*-e,s=pe*t,r=Uo(i),o=a0(vi(r)),a=Rc(r,n)-o.ra,l=td(a,s,o.dec),c=l-Ac(oM/o.dist*he(l)),h=xr(se(a),Ec(s)*he(o.dec)-se(o.dec)*he(a));return{azimuth:n0(a,s,o.dec),altitude:(c+i0(c))/pe,distance:o.dist,parallacticAngle:h/pe}}function c0(i=new Date){let t=vi(Uo(i)),e=Gi(t),n=a0(t),s=149598e3,r=Qm(se(e.dec)*se(n.dec)+he(e.dec)*he(n.dec)*he(e.ra-n.ra)),o=xr(s*se(r),n.dist-s*he(r)),a=xr(he(e.dec)*se(e.ra-n.ra),se(e.dec)*he(n.dec)-he(e.dec)*se(n.dec)*he(e.ra-n.ra)),l=((n.lon-e.lon)/(2*bi)%1+1)%1,c=l<.5;return{fraction:(1+he(o))/2,phase:l,angle:a/pe,waxing:c}}var{sin:ri,cos:Gn,PI:fM}=Math,_s=fM/180;function Pc(i,t,e){let n=(i-e)*_s;return[-ri(n)*Gn(t*_s),ri(t*_s),Gn(n)*Gn(t*_s)]}var Ic=i=>i.faces??180;function pM(i,t){return(280.46061837+360.98564736629*(i.getTime()/864e5-10957.5)+t)%360*_s}function h0(i,{latitude:t,longitude:e},n){let s=s0(i,t,e),r=l0(i,t,e),o=pM(i,e),a=t*_s,l=[-ri(o),Gn(o),0],c=[-ri(a)*Gn(o),-ri(a)*ri(o),Gn(a)],h=[Gn(a)*Gn(o),Gn(a)*ri(o),ri(a)],u=(f,d)=>l.map((_,g)=>_*f+c[g]*d),p=n*_s;return{sun:{altitude:s.altitude,direction:Pc(s.azimuth,s.altitude,n)},moon:{altitude:r.altitude,direction:Pc(r.azimuth,r.altitude,n),lit:c0(i).fraction},stars:[u(-Gn(p),ri(p)),h,u(ri(p),Gn(p))]}}function u0(i,{latitude:t,longitude:e},n){let{sunrise:s,sunset:r}=o0(i,t,e,0,n);return{rise:s,set:r}}var Cc=[{sun:-16,zenith:[7,11,28],horizon:[24,33,58],ambient:1.05},{sun:-8,zenith:[17,28,62],horizon:[58,66,104],ambient:1.05},{sun:-3,zenith:[42,66,118],horizon:[196,132,112],ambient:1.15},{sun:2,zenith:[74,116,172],horizon:[240,184,132],ambient:1.4},{sun:12,zenith:[84,146,206],horizon:[206,222,232],ambient:1.9},{sun:35,zenith:[78,146,214],horizon:[204,228,243],ambient:2.1}],ed=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],_r=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/(e-t)));function nd({sun:i,moon:t}){let e=Cc.findIndex(l=>l.sun>i.altitude),n=e<0?Cc.length-1:Math.max(1,e),[s,r]=[Cc[n-1],Cc[n]],o=_r(i.altitude,s.sun,r.sun),a=i.altitude>-1;return{zenith:ed(s.zenith,r.zenith,o),horizon:ed(s.horizon,r.horizon,o),beam:a?ed([255,138,66],[255,241,216],_r(i.altitude,0,18)):[158,184,232],power:a?3*_r(i.altitude,-1,14)**.7:1.7*t.lit*_r(t.altitude,0,12)*_r(i.altitude,-3,-9),from:a?i.direction:t.direction,ambient:s.ambient+(r.ambient-s.ambient)*o,stars:_r(i.altitude,-5,-13)}}var id=([i,t],[e,n,s,r],o=0)=>i>=e-o&&i<=e+s+o&&t>=n-o&&t<=n+r+o;function mM(i,t){let e=["inset","under","room","outdoor"];return i.rooms.filter(n=>id(t,n.rect)).sort((n,s)=>e.indexOf(n.kind)-e.indexOf(s.kind))[0]}var sd=(i,t)=>i.rooms.some(e=>e.kind==="room"&&id(t,e.rect,i.wall));function gM({rect:[i,t,e,n]},[s,r]){let o=s-i<=i+e-s?[s-i,"left"]:[i+e-s,"right"],a=r-t<=t+n-r?[r-t,"front"]:[t+n-r,"back"],l=([c,h])=>`${zi(c*12)} from the ${h} wall`;return`About ${l(o)}, ${l(a)}`}function xM([i,t],e){let n=e.flatMap(s=>s.slice(1).map((r,o)=>[s[o],r]));return Math.min(...n.map(([[s,r],[o,a]])=>{let l=(o-s)**2+(a-r)**2,c=l?Math.max(0,Math.min(1,((i-s)*(o-s)+(t-r)*(a-r))/l)):0;return Math.hypot(s+c*(o-s)-i,r+c*(a-r)-t)}))}var _M=.75;function yM(i,t,e){let n=t.filter(s=>{if(s.floor!==i.id||s.outdoor||["wire","beam","picture"].includes(s.type))return!1;if(s.paths)return xM(e,s.paths)<=_M+(s.size?.width??0)/2;let{width:r,depth:o}=s.size??{};return!!r&&!!o&&bs(s)&&s.spots.some(([a,l])=>id(e,[a,l,r,o]))});return[...new Set(n.map(s=>s.name))]}function Lc({structure:i,links:t},e,n){return[...i.floors].reverse().flatMap(s=>{let r=mM(s,n),o=sd(s,n);return[...(o?(t?.readings?.places??[]).filter(l=>l.above===s.id):[]).map(l=>({id:l.id,name:l.name,room:"Space under the roof",things:[]})),{id:s.id,name:s.name,room:r?r.name||"Room without a name":o?"Inside a wall":"Nothing here",where:r&&gM(r,n),things:yM(s,e,n)}]})}function d0(i){let[t,e,n,s]=i.rooms.filter(r=>r.kind==="room").reduce((r,o)=>o.rect[2]*o.rect[3]>r.rect[2]*r.rect[3]?o:r).rect;return[t+n/2,e+s/2]}function vM(i,t){let e=i.posts.reduce((s,r)=>s+r[1],0)/i.posts.length,n=Math.atan2(i.wall_z-t,e);return{out:e,angle:n,under:s=>i.wall_z-s*Math.tan(n),reach:i.rafter.length*Math.cos(n),pitch:12*Math.tan(n)}}var vr=i=>i.frame&&i.frame.posts.length>1&&i.frame.rafters.length>1?i.frame:void 0;function Bo(i,t,e){let{thick:n,high:s,length:r,sister:o=0,cut:a=r}=i.rafter,{planks:l,ledger:c=0,fascia:h=0,bolt:u,deck:p=0,roofing:f=0}=i,{out:d,angle:_,under:g}=vM(i,t[1]),[m,v]=[Math.cos(_),Math.sin(_)],y=i.post/2,M=[],w=(A,O,z,G)=>M.push({kind:A,x:[O,z],side:G}),T=(A,O,z,G)=>[[A,z],[O,z],[O,G],[A,G]],x=(A,O)=>[A*m+O*v,i.wall_z-A*v+O*m],S=(A,O,z,G)=>{let J=Y=>typeof A=="number"?A:(A.wall-Y*v)/m;return[x(J(z),z),x(O,z),x(O,G),x(J(G),G)]},P=[...i.rafters,...l?[]:i.posts.map(A=>A[0])],I=Math.min(...P)-n/2,B=Math.max(...P)+n/2;for(let[A,O]of i.posts)if(w("post",A-y,A+y,T(O-y,O+y,e,l?g(O+y):t[0])),u&&l){let z=(t[0]+t[1])/2;w("bolt",A-u/2,A+u/2,T(O-y-l-2*u,O+y+l+u,z-u/2,z+u/2));for(let[G,J]of[[O-y-l-u,O-y-l],[O+y+l,O+y+l+u/2]])w("bolt",A-u,A+u,T(G,J,z-u,z+u))}if(l)for(let A of[d-y-l,d+y]){let O=g(A+l);w("beam",I,B,T(A,A+l,O-(t[1]-t[0]),O))}else w("beam",I,B,T(d-y,d+y,...t));let W=Math.min(...i.rafters);for(let A of i.rafters){if(w("rafter",A-n/2,A+n/2,S({wall:c},a,0,s)),!o)continue;let O=A===W?A+n/2:A-n*1.5;w("sister",O,O+n,S(r-o,r,0,s))}c&&w("ledger",I,B,T(0,c,g(c),g(c)+s)),h&&w("fascia",I,B,S(r,r+h,0,s));let k=r+h+Fo;return p&&w("deck",I-Fo,B+Fo,S({wall:0},k,s,s+p)),f&&w("roofing",I-Fo,B+Fo,S({wall:0},k,s+p,s+p+f)),M}var ys=.2,Fo=.08,od=[{kind:"post",name:"Posts",color:"#3f7fbf"},{kind:"beam",name:"Beams",color:"#d9822b"},{kind:"bolt",name:"Bolts",color:"#3a3f45"},{kind:"ledger",name:"Ledger",color:"#8a5cb8"},{kind:"rafter",name:"Rafters",color:"#e3c58f"},{kind:"sister",name:"Sisters",color:"#4fa36b"},{kind:"fascia",name:"Fascia",color:"#c4524f"}],bM=[["2x4",1.5,3.5],["2x6",1.5,5.5],["2x8",1.5,7.25],["2x10",1.5,9.25],["4x4",3.5,3.5],["6x6",5.5,5.5]],rd=i=>Math.round(i*96)/8,yr=(i,t)=>{let[e,n]=[i*12,t*12];return bM.find(([,s,r])=>Math.abs(s-e)<.1&&Math.abs(r-n)<.1)?.[0]??`${rd(i)}" x ${rd(t)}"`};function f0(i,t,e){let n=Bo(i,t,e),{thick:s,high:r,sister:o=0}=i.rafter,a=({side:h})=>Math.max(...h.map((u,p)=>Math.hypot(...[0,1].map(f=>u[f]-h[(p+1)%h.length][f])))),l=({x:h})=>h[1]-h[0],c={post:[yr(i.post,i.post),a],beam:[yr(i.planks??i.post,t[1]-t[0]),l],bolt:[`${rd(i.bolt??0)}"`,a],ledger:[yr(i.ledger??0,r),l],rafter:[yr(s,r),a],sister:[yr(s,r),()=>o],fascia:[yr(i.fascia??0,r),l]};return od.flatMap(h=>{let u=n.filter(d=>d.kind===h.kind);if(!u.length)return[];let[p,f]=c[h.kind];return{...h,count:h.kind==="bolt"?i.posts.length:u.length,size:p,length:Math.max(...u.map(f)),byEye:!!i.by_eye?.includes(h.kind)}})}function p0(i,t){let e=new URL(i),n=t.map(s=>new URL(s.url,e)).filter(s=>s.origin===e.origin&&s.pathname===e.pathname);return n.some(s=>s.href===e.href)?void 0:n[0]?.href}function m0(i,t,e){let n="house-twin-reloaded-for";return new URLSearchParams(e.search).has("edit")||t.getItem(n)===i?!1:(t.setItem(n,i),e.reload(),!0)}function g0(i){let t=i;if(!t||typeof t!="object")throw new Error('House Twin: add the house data under "house".');let{outside:e,floors:n}=t.structure??{};if(!e||!Array.isArray(e.openings))throw new Error('House Twin: "house.structure.outside" is missing or incomplete.');if(!Array.isArray(n)||!n.length)throw new Error('House Twin: "house.structure.floors" needs at least one floor.');if(!Array.isArray(t.items))throw new Error('House Twin: "house.items" is missing.');for(let s of n){if(!s.name||!Array.isArray(s.rooms)||!s.rooms.length)throw new Error("House Twin: every floor needs a name and rooms.");for(let r of s.rooms)if(!Array.isArray(r.rect)||r.rect.length!==4||!r.rect.every(Number.isFinite))throw new Error(`House Twin: room "${r.id}" needs a rect of four numbers.`)}return t}var x0={scale:1,x:0,y:0},Oc=6,MM=8,ko=(i,t,e)=>Math.min(e,Math.max(t,i));function SM({scale:i,x:t,y:e},n,s){let r=ko(i,1,Oc),o=Math.min(1,(r-1)*4)*.3;return{scale:r,x:ko(t,n*(1-r-o),n*o),y:ko(e,s*(1-r-o),s*o)}}function wM(i,t){let e=r=>Math.min(r.w/i.w,r.h/i.h),n=t.reduce((r,o)=>e(o)>e(r)?o:r),s=ko(e(n),1,Oc);return{scale:s,x:n.x+n.w/2-(i.x+i.w/2)*s,y:n.y+n.h/2-(i.y+i.h/2)*s}}function ad(i,t,e,n){let s=ko(i.scale*t,1,Oc),r=s/i.scale;return{scale:s,x:e-(e-i.x)*r,y:n-(n-i.y)*r}}var Nc=class{constructor(t,e,n,s){this.host=t;this.plan=e;this.free=n;this.scaled=s;let r=document.createElement("div");r.className="zoom",r.setAttribute("role","group"),r.setAttribute("aria-label","Zoom");let o=(l,c,h)=>{let u=document.createElement("button");return u.type="button",u.textContent=l,u.setAttribute("aria-label",c),u.addEventListener("click",()=>this.change(ad(this.frame,h,t.clientWidth/2,t.clientHeight/2))),r.append(u),u};this.closer=o("+","Zoom in",1.6),this.farther=o("\u2212","Zoom out",1/1.6),t.append(r);let{signal:a}=this.off;t.addEventListener("pointerdown",this.down,{signal:a}),t.addEventListener("pointermove",this.move,{signal:a});for(let l of["pointerup","pointercancel"])t.addEventListener(l,this.up,{signal:a});t.addEventListener("click",l=>this.dragged&&l.detail&&l.stopPropagation(),{signal:a,capture:!0}),t.addEventListener("wheel",this.wheel,{signal:a,passive:!1}),this.resize=new ResizeObserver(()=>this.home?this.reset():this.set(this.frame)),this.resize.observe(t)}host;plan;free;scaled;frame=x0;home=!0;fingers=new Map;start={x:0,y:0};dragged=!1;off=new AbortController;resize;closer;farther;reset(){this.home=!0;let t=this.plan.dataset.house?.split(" ").map(Number);if(!t||this.host.clientWidth>=600||!this.host.clientHeight)return this.set(x0);this.plan.style.transform="";let e=this.plan.getScreenCTM(),{left:n,top:s}=this.host.getBoundingClientRect(),[r,o,a,l]=t;this.set(wM({x:e.e+r*e.a-n,y:e.f+o*e.d-s,w:a*e.a,h:l*e.d},this.free()))}change(t){this.home=!1,this.set(t)}dispose(){this.off.abort(),this.resize.disconnect(),this.host.classList.remove("zoomed")}set(t){this.frame=SM(t,this.host.clientWidth,this.host.clientHeight);let{scale:e,x:n,y:s}=this.frame;this.plan.style.transform=e>1?`translate(${n}px, ${s}px) scale(${e})`:"",this.host.classList.toggle("zoomed",e>1),this.closer.disabled=e>=Oc,this.farther.disabled=e<=1,this.scaled()}at(t){let e=this.host.getBoundingClientRect();return{x:t.clientX-e.left,y:t.clientY-e.top}}down=t=>{if(t.target.closest(".zoom"))return void(this.dragged=!1);t.button||(this.fingers.size||(this.dragged=!1,this.start=this.at(t)),this.fingers.set(t.pointerId,this.at(t)))};move=t=>{let e=this.fingers.get(t.pointerId);if(!e)return;let n=this.at(t),s=[...this.fingers].find(([o])=>o!==t.pointerId)?.[1];if(!this.dragged&&!s&&Math.hypot(n.x-this.start.x,n.y-this.start.y)<MM)return;(!this.dragged||!this.host.hasPointerCapture(t.pointerId))&&this.host.setPointerCapture(t.pointerId),this.dragged=!0,this.fingers.set(t.pointerId,n);let r=this.frame;if(s){let o=h=>({x:(h.x+s.x)/2,y:(h.y+s.y)/2}),a=h=>Math.max(1,Math.hypot(h.x-s.x,h.y-s.y)),[l,c]=[o(e),o(n)];r=ad(r,a(n)/a(e),l.x,l.y),r={...r,x:r.x+c.x-l.x,y:r.y+c.y-l.y}}else r={...r,x:r.x+n.x-e.x,y:r.y+n.y-e.y};this.change(r)};up=t=>{this.fingers.delete(t.pointerId)};wheel=t=>{t.preventDefault();let{x:e,y:n}=this.at(t);this.change(ad(this.frame,Math.exp(-t.deltaY*(t.deltaMode?.05:.0015)),e,n))}};var _0={type:"change"},cd={type:"start"},v0={type:"end"},Uc=new fi,y0=new Fe,TM=Math.cos(70*Re.DEG2RAD),He=new N,mn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ld=1e-6,Fc=class extends po{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Oi.ROTATE,MIDDLE:Oi.DOLLY,RIGHT:Oi.PAN},this.touches={ONE:Ui.ROTATE,TWO:Ui.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ne,this._lastTargetPosition=new N,this._quat=new Ne().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Qn,this._sphericalDelta=new Qn,this._scale=1,this._panOffset=new N,this._rotateStart=new Mt,this._rotateEnd=new Mt,this._rotateDelta=new Mt,this._panStart=new Mt,this._panEnd=new Mt,this._panDelta=new Mt,this._dollyStart=new Mt,this._dollyEnd=new Mt,this._dollyDelta=new Mt,this._dollyDirection=new N,this._mouse=new Mt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AM.bind(this),this._onPointerDown=EM.bind(this),this._onPointerUp=RM.bind(this),this._onContextMenu=OM.bind(this),this._onMouseWheel=IM.bind(this),this._onKeyDown=LM.bind(this),this._onTouchStart=NM.bind(this),this._onTouchMove=DM.bind(this),this._onMouseDown=CM.bind(this),this._onMouseMove=PM.bind(this),this._interceptControlDown=UM.bind(this),this._interceptControlUp=FM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(_0),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;He.copy(e).sub(this.target),He.applyQuaternion(this._quat),this._spherical.setFromVector3(He),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(He.setFromSpherical(this._spherical),He.applyQuaternion(this._quatInverse),e.copy(this.target).add(He),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=He.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=He.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Uc.origin.copy(this.object.position),Uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Uc.direction))<TM?this.object.lookAt(this.target):(y0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Uc.intersectPlane(y0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ld||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ld||this._lastTargetPosition.distanceToSquared(this.target)>ld?(this.dispatchEvent(_0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){He.setFromMatrixColumn(e,0),He.multiplyScalar(-t),this._panOffset.add(He)}_panUp(t,e){this.screenSpacePanning===!0?He.setFromMatrixColumn(e,1):(He.setFromMatrixColumn(e,0),He.crossVectors(this.object.up,He)),He.multiplyScalar(t),this._panOffset.add(He)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;He.copy(s).sub(this.target);let r=He.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Mt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function EM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function RM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(v0),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function CM(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(cd)}function PM(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function IM(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(cd),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(v0))}function LM(i){this.enabled!==!1&&this._handleKeyDown(i)}function NM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ui.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Ui.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Ui.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Ui.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(cd)}function DM(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function OM(i){this.enabled!==!1&&i.preventDefault()}function UM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function FM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var BM=22,br=9;function zo(i,t){let{z:e,ceiling:n}=Xe(i,t);return{z:e+n+.2,high:Math.max(.8,t.outside.top-e-n-.8)}}function b0(i){let t=i.floors.map(n=>({id:n.id,z:Xe(n,i).z})).sort((n,s)=>n.z-s.z),e=Math.max(0,t.findIndex(n=>n.z>=0));return new Map(t.map(({id:n},s)=>[n,(s-e)*BM]))}function hd(i,t,e){if(!i.paths)return i;let n=t.floors.map(o=>({id:o.id,z:Xe(o,t).z})).sort((o,a)=>a.z-o.z),s=n.find(o=>o.id===i.floor),r=([o,a,l])=>{let c=n.find(h=>s.z+l>=h.z-.01)??s;return[o,a,l+e.get(c.id)-e.get(s.id)]};return{...i,paths:i.paths.map(o=>o.map(r))}}function Vn(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let d=0;d<f.count;++d)u.push(f.getX(d)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=M0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][p]);let d=M0(f);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function M0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new cn(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let d=0;d<e;d++){let _=h.getComponent(p,d);a.setComponent(p+u,d,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kM=new Float64Array(1),JE=new Int32Array(kM.buffer);function ud({x:i,side:t},e){return new rs(new Ii(t.map(([s,r])=>new Mt(s,r))),{depth:i[1]-i[0],bevelEnabled:!1}).applyMatrix4(new ce().makeBasis(new N(0,0,-1),new N(0,1,0),new N(1,0,0)).setPosition(i[0],0,-e))}function S0({backPorch:i,back1:t,T:e,ground:n}){let s=vr(i);if(!s)return;let r=new _e,o=new js({color:"#2b2b2b"}),a=Bo(s,i.beam_z,n[n.length-1][1]+ys);for(let{kind:l,color:c}of od){let h=a.filter(f=>f.kind===l).map(f=>ud(f,t+e));if(!h.length)continue;let u=new ie(Vn(h),new Ye({color:c,roughness:.9}));u.name=l;let p=h.map(f=>new Qr(f));r.add(u,new es(Vn(p),o));for(let f of[...h,...p])f.dispose()}return r}function w0(i,t,e){let n=1+Math.abs(Math.round(i))%99991,s=()=>(n=n*16807%2147483647)/2147483647;s();let r=[],o=[],a=(u,p,f,d,_)=>{let g=u.clone().addScaledVector(p,f);if(r.push({from:u,to:g,thick:[d,d*.62]}),_<3&&o.push(g),!_)return;let m=_>3?4:3,v=s()*6.28;for(let y=0;y<m;y++){let M=v+y/m*6.28+s()*.6,w=y||_<4?.45+s()*.5:.1,T=p.clone().add(new N(Math.cos(M)*w,.1,Math.sin(M)*w));a(g,T.normalize(),f*(.66+s()*.16),d*.58,_-1)}};a(new N,new N(0,1,0),.62,.022*t,4);let l=e/Math.max(...o.map(u=>Math.hypot(u.x,u.z))),c=t/Math.max(...o.map(u=>u.y)),h=new Set(r.flatMap(u=>[u.from,u.to]));for(let u of h)u.set(u.x*l,u.y*c,u.z*l);return{limbs:r,twigs:o,rnd:s}}var zM={drain:"#ece8dc",water_line:"#b5713f",hot_water_line:"#c4563a",gas_line:"#54565a",duct:"#a7afb4",flue:"#c3c8ca"},Bc=([i,t,e])=>new N(i,e,-t);function dd({paths:i=[],size:t={}}){let{radius:e,width:n=.3,height:s=.3}=t;return i.flatMap(r=>r.slice(1).flatMap((o,a)=>{let[l,c]=[Bc(r[a]),Bc(o)],h=c.clone().sub(l),u=h.length();if(u<.01)return[];let p=new ce,f=l.clone().add(c).multiplyScalar(.5);if(e){p.makeRotationFromQuaternion(new Ne().setFromUnitVectors(new N(0,1,0),h.divideScalar(u)));let g=new qe(e,12,8).translate(c.x,c.y,c.z);return[new Ae(e,e,u,12).applyMatrix4(p.setPosition(f)),g]}let d=Math.abs(h.y)>.9*u,_=d?new De(n,u,n):new De(n,s,u);return d||p.lookAt(h,new N,new N(0,1,0)),[_.applyMatrix4(p.setPosition(f))]}))}function T0(i){let t=new _e;t.name=i.name;let e=new Ye({color:i.color??zM[i.type]??"#9aa1a5",roughness:.6});for(let n of dd(i)){let s=new ie(n,e);s.castShadow=s.receiveShadow=!0,t.add(s)}return{root:t,materials:[e]}}function fd({paths:i=[]},t){let e=i.flatMap(o=>o.slice(1).map((a,l)=>[Bc(o[l]),Bc(a)]));e.sort((o,a)=>a[0].distanceTo(a[1])-o[0].distanceTo(o[1]));let n=e.flatMap(([o,a])=>{let l=Math.max(2,Math.ceil(o.distanceTo(a)));return Array.from({length:l+1},(c,h)=>o.clone().lerp(a,h/l))}),[s,r]=e[0]??[new N,new N];return[s.clone().lerp(r,.5),...n].map(o=>o.setY(o.y+t))}var GM=(i,[t,e]=["#5d7f95","#33566b"])=>new ao({color:t,emissive:e,transparent:!0,opacity:i,depthWrite:!1,side:we}),VM=["#8b8b8b","#4c4c4c"],kc=class{constructor(t){this.house=t}house;markers=new _e;tags=[];heatTags=[];before=new Map;made=[];lifts;clear(){for(let[t,{material:e,visible:n}]of this.before)t.material=e,t.visible=n;this.before.clear(),this.markers.traverse(t=>t instanceof ie&&t.geometry.dispose()),this.markers.clear(),this.made.forEach(t=>t.dispose()),this.made=[],this.tags=[],this.heatTags=[]}show(t,e,n,s,r,o=!1){this.clear(),this.lifts=s;for(let f of t)f.updateMatrixWorld(!0);if(!e.length&&!r&&!o)return;r&&this.fillRooms(r,n);let a=e.filter(({item:f})=>!n||f.floor===n.id),l=new Map;for(let{item:f,color:d}of a)l.set(f.id,this.make(new Ye({color:d,emissive:d,emissiveIntensity:.55})));let[c,h]=[n?.24:s?.13:.15,.22].map(f=>this.make(GM(f,r&&VM))),u=new Map,p=(f,d,_)=>{let{item:g}=f.userData;g!==void 0&&(d=l.get(g)??d,_=l.has(g),_&&u.set(g,f)),f.name===pd&&(d=h),(f instanceof ie||f instanceof On)&&(this.before.set(f,{material:f.material,visible:f.visible}),f instanceof On?f.visible=!1:f.material=d);for(let m of f.children)p(m,d,_)};for(let f of t)p(f,c,!1);for(let{item:f,color:d}of a){let _=u.get(f.id),g=f.paths&&_?fd(f,this.zOf(f)):_?[this.anchor(_,f.type==="overhead_line"?f:void 0)]:this.mark(f,l.get(f.id));this.tags.push({id:f.id,item:f,color:d,at:g[0],points:_?[...g,...YM(_)]:g})}}fillRooms(t,e){let{floors:n}=this.house.structure,s=([r,o,a,l],c,h,u,p=e?.9:.75)=>{let f=g=>this.make(new Un({color:u.color,transparent:!0,opacity:g,depthWrite:!1,toneMapped:!1,side:we})),d=new ie(new Fn(a,l).rotateX(-Math.PI/2),f(p));d.position.set(r+a/2,c+.06,-(o+l/2));let _=new ie(new De(a-.1,h,l-.1),f(e?.12:.2));return _.position.set(r+a/2,c+h/2,-(o+l/2)),this.markers.add(d,_),_.position.clone()};for(let r of e?[e]:n){let o=this.floorAt(r),{ceiling:a}=Xe(r,this.house.structure);for(let{id:l,rect:c}of r.rooms){let h=t.rooms.get(l);if(!h)continue;let u=s(c,o,a,h);t.written.has(l)&&this.heatTags.push({spot:h,at:u})}if(!e)for(let l of t.above.filter(c=>c.floor===r.id)){let{z:c,high:h}=zo(r,this.house.structure),u=r.rooms.filter(m=>m.kind==="room").sort((m,v)=>v.rect[2]*v.rect[3]-m.rect[2]*m.rect[3]),p=c+(this.lifts?this.lifts.get(r.id)+br:0);for(let{rect:m}of u)s(m,p,h,l,this.lifts?void 0:.3);let[f,d,_,g]=u[0].rect;this.heatTags.unshift({spot:l,name:l.name,at:new N(f+_/2,p+h+2,-(d+g/2))})}}}zOf(t){return this.floorAt(this.house.structure.floors.find(e=>e.id===t.floor))}floorAt(t){return Xe(t,this.house.structure).z+(this.lifts?.get(t.id)??0)}make(t){return this.made.push(t),t}anchor(t,e){return e?new N(e.spots[0][0],e.size?.house_z??0,-e.spots[0][1]):new en().setFromObject(t).getCenter(new N)}mark(t,e){let n=this.house.structure.floors.find(g=>g.id===t.floor),{ceiling:s}=Xe(n,this.house.structure),r=this.zOf(t),{width:o,depth:a,height:l,bottom:c=0}=t.size??{},h=!t.outdoor&&o&&a&&l,u=XM[t.type],p=u?r+(t.size?.bottom??u.up):h?r+c+l/2:r+(t.type.startsWith("ceiling_")?s-1:s/2),f=An(t).map(([g,m])=>new N(g,p,-m)),d=this.make(e.clone());if(d.transparent=!0,d.depthTest=!1,t.paths){let g=new ie(Vn(dd(t).map(m=>m.toNonIndexed())),d);return g.renderOrder=10,g.position.y=r,this.markers.add(g),fd(t,r)}if(u){let g=n.rooms.find(m=>m.id===t.on).rect;for(let m of f){let v=this.plate(d,u.shapes());v.position.copy(m),v.scale.setScalar(1.35),v.rotation.y=qM([m.x,-m.z],g)?Math.PI/2:0,this.markers.add(v)}return f}let _=t.type==="ceiling_fan";for(let g of f){let m=new ie(_?HM():h?new De(o,l,a):new qe(.45,20,14),d);m.renderOrder=10,m.position.copy(g),this.markers.add(m)}return f}plate(t,{pale:e,dark:n}){let s=new _e,{w:r,h:o}=WM,a=new ie(new De(r,o,.1),t);return a.renderOrder=10,s.add(a),[["#fbf7ec",[new Fn(r-.14,o-.14)]],["#d5cdb9",e],["#2b2a28",n]].forEach(([c,h],u)=>{let p=this.make(new Un({color:c,transparent:!0,depthTest:!1})),f=Vn(h.flatMap(_=>[_,_.clone().rotateY(Math.PI)]).map((_,g)=>_.translate(0,0,g%2?-.051:.051))),d=new ie(f,p);d.renderOrder=11+u,s.add(d)}),s}};function HM(){let i=Array.from({length:4},(t,e)=>new De(.75,.08,.3).translate(.55,0,0).rotateY(e*Math.PI/2));return Vn([new Ae(.24,.24,.3,16),...i])}var WM={w:.7,h:1.1},E0=[.22,-.22],XM={outlet:{up:1.4,shapes:()=>({pale:E0.map(i=>new Qs(.19,20).translate(0,i,0)),dark:E0.flatMap(i=>[...[-.07,.07].map(t=>new Fn(.04,.13).translate(t,i+.035,0)),new Qs(.035,10).translate(0,i-.095,0)])})},switch:{up:4,shapes:()=>({pale:[new Fn(.24,.5)],dark:[new Fn(.09,.18).translate(0,.1,0)]})}};function qM([i,t],[e,n,s,r]){let o=(a,l,c)=>Math.min(Math.abs(a-l),Math.abs(a-c));return o(i,e,e+s)<o(t,n,n+r)}function YM(i){let t=[];return i.updateWorldMatrix(!0,!0),i.traverse(e=>{if(!(e instanceof ie))return;let n=e.geometry.getAttribute("position"),s=Math.max(1,Math.floor(n.count/60));for(let r=0;r<n.count;r+=s)t.push(new N().fromBufferAttribute(n,r).applyMatrix4(e.matrixWorld))}),t}var pd="Ground and walks";var ZM=new Set(["downspout","overhead_line","ceiling_light","string_lights"]),R0=({storey:i,stays:t},e)=>e!==void 0&&i!==void 0&&(t?i>e:i>=e),A0={front:[0,-1],recess:[0,-1],recess_side:[-1,0],left:[-1,0],right:[1,0],back:[0,1]},C0=({wall:i},t)=>i!==void 0&&A0[i][0]*t[0]+A0[i][1]*t[1]>0;function P0(i,t,e){let n=new Map,s=new Map,r=L=>t.filter(D=>D.type===L);function o(L,D,U){let F=document.createElement("canvas");F.width=L[0],F.height=L[1],D(F.getContext("2d"),...L);let X=new pi(F);return X.wrapS=X.wrapT=Ri,X.repeat.set(1/U[0],1/U[1]),X.colorSpace=ke,X.anisotropy=8,X}let a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=o([512,512],(L,D,U)=>{L.fillStyle="#c3b19f",L.fillRect(0,0,D,U);let F=16,X=8,R=D/X,at=U/F;for(let K=0;K<F;K++){let Z=Array.from({length:X},l);for(let it=-1;it<X;it++){let ut=Z[(it+X)%X];L.fillStyle=`hsl(${9+ut*7} ${46+ut*10}% ${33+ut*10}%)`,L.fillRect(it*R+K%2*R/2+2,K*at+2,R-4,at-4)}}},[5.4,3.6]),h=o([256,256],(L,D,U)=>{L.fillStyle="#34353a",L.fillRect(0,0,D,U);for(let F=0;F<8;F++)for(let X=-1;X<8;X++){let R=25+l()*9;L.fillStyle=`hsl(225 5% ${R}%)`,L.fillRect((X+F%2/2)*32,F*32+3,31,29)}},[6,4]),u=o([128,128],(L,D,U)=>{L.fillStyle="#a2988a",L.fillRect(0,0,D,U),L.fillStyle="#7d7468";for(let F=0;F<4;F++)L.fillRect(F*32,0,2,U)},[1.6,1.6]),p=o([256,256],(L,D,U)=>{L.fillStyle="#3b3d40",L.fillRect(0,0,D,U),L.fillStyle="#2f3134",L.fillRect(0,0,D,3),L.fillStyle="#4a4c50",L.fillRect(0,3,D,2)},[10,10]),f=(L,D={})=>new Ye({color:L,roughness:.9,side:we,...D}),d={brick:f("#fff",{map:c}),shingle:f("#fff",{map:h}),rubber:f("#fff",{map:p,roughness:.75}),boards:f("#fff",{map:u}),plywood:f("#9c7448"),white:f("#f3f1ea"),cream:f("#ece4cb"),storm:f("#25292b",{roughness:.5}),block:f("#c9d3d2",{roughness:.25}),infill:f("#f0d3bd",{map:c}),shrub:e.shrubs.colors.map(L=>f(L)),tree:e.trees.colors.map(L=>f(L)),blooms:e.blooms?.map(L=>f(L)),bark:f("#6d5f52"),tap:f("#cf7488"),fern:f("#55903a"),fernLight:f("#7db34e"),mulch:f("#4a372c"),awning:f("#4b433e",{roughness:.6}),pipe:f("#6b4334"),street:f("#6c6d6f"),pale:f("#d8d4c6"),found:f("#d9d8cc"),stone:f("#d3c7ab"),concrete:f("#a9aaa6"),iron:f("#17181a",{roughness:.5}),glass:f("#4a5f6e",{roughness:.12,metalness:.55}),black:f("#1d1e21",{roughness:.5}),door:f("#3c2a22",{roughness:.6}),grass:f(e.grass)},_=new _e,g,m=(L,D,U)=>{g={group:new _e,geos:new Map},g.group.name=D,g.group.userData=L,_.add(g.group),U();for(let[F,X]of g.geos){let R=new ie(Vn(X),F);R.castShadow=R.receiveShadow=!0,g.group.add(R),X.forEach(at=>at.dispose())}},v=(L,D)=>m({},L,D);function y(L,D,U){let F=L.index?L.toNonIndexed():L;U&&F.applyMatrix4(U),F.computeVertexNormals();let X=F.attributes.position,R=F.attributes.normal,at=new Float32Array(X.count*2);for(let K=0;K<X.count;K++){let Z=new N().fromBufferAttribute(R,K),it=new N().fromBufferAttribute(X,K),ut=Math.abs(Z.y)>.99?new N(1,0,0):new N(Z.z,0,-Z.x).normalize(),tt=new N().crossVectors(Z,ut);at[K*2]=it.dot(ut),at[K*2+1]=it.dot(tt)}F.setAttribute("uv",new cn(at,2)),g.geos.has(D)||g.geos.set(D,[]),g.geos.get(D).push(F)}let M=L=>{let D=i.ground;for(let U=1;U<D.length;U++)if(L<=D[U][0]){let[F,X]=D[U-1],[R,at]=D[U];return X+(at-X)*(Math.max(L,F)-F)/(R-F)}return D[D.length-1][1]},w=(L,D,U,F,X,R,at,K)=>{let Z=new De(D-L,R-X,F-U);Z.translate((L+D)/2,(X+R)/2,-(U+F)/2),y(Z,at,K)},T=(L,...D)=>{let U=[];for(let X of D)for(let R=1;R<X.length-1;R++)for(let[at,K,Z]of[X[0],X[R],X[R+1]])U.push(at,Z,-K);let F=new ve;F.setAttribute("position",new ee(U,3)),y(F,L)},x=(L,D,U,F)=>{let X=new N(L[0],L[2],-L[1]),R=new N(D[0],D[2],-D[1]),at=R.clone().sub(X),K=new De(U,at.length(),U);y(K,F,new ce().compose(X.add(R).multiplyScalar(.5),new Ne().setFromUnitVectors(new N(0,1,0),at.normalize()),new N(1,1,1)))},{W:S,T:P,recessX:I,hallY:B,back1:W,back2:k,top:A}=i,O=i.ground[i.ground.length-1][1],z=-7,G=i.z2,J=-.5;function Y(L,D,U,F,X,R,at,K){let Z=Math.max(R,...K.map(ut=>ut.z1));K.length&&at>Z&&(L==="x"?w(D,U,F,X,Z,at,d.brick):w(F,X,D,U,Z,at,d.brick),at=Z);let it=[...new Set([D,U,...K.flatMap(ut=>[ut.a,ut.b])])].sort((ut,tt)=>ut-tt);for(let ut=0;ut<it.length-1;ut++){let tt=it[ut],st=it[ut+1],E=(tt+st)/2,b=R,q=(ct,rt)=>rt-ct>.001&&(L==="x"?w(tt,st,F,X,ct,rt,d.brick):w(F,X,tt,st,ct,rt,d.brick));for(let ct of K.filter(rt=>rt.a<E&&rt.b>E).sort((rt,At)=>rt.z0-At.z0))q(b,ct.z0),b=ct.z1;q(b,at)}}let Q=(L,D)=>i.openings.filter(U=>U.wall===L&&U.level===D);for(let[L,D,U,F]of[["first",J,G,W],["second",G,A,k]])m({storey:Er.indexOf(L)},"Brick walls",()=>{Y("x",I-P,S+P,-P,0,D,U,Q("front",L)),Y("y",0,B,I-P,I,D,U,Q("recess_side",L)),Y("x",-P,I,B-P,B,D,U,Q("recess",L)),Y("y",B,F,-P,0,D,U,Q("left",L)),Y("y",0,F,S,S+P,D,U,Q("right",L)),Y("x",-P,S+P,F,F+P,D,U,Q("back",L))});v("Foundation",()=>{w(I-P-.08,S+P+.08,-P-.08,0,z,J,d.found),w(I-P-.08,I,0,B,z,J,d.found),w(-P-.08,I,B-P-.08,B,z,J,d.found),w(-P-.08,0,B,W,z,J,d.found),w(S,S+P+.08,0,W,z,J,d.found),w(-P-.08,S+P+.08,W,W+P+.08,z,J,d.found)});let ft={front:0,recess:0,recess_side:-Math.PI/2,left:-Math.PI/2,right:Math.PI/2,back:Math.PI};for(let L of i.openings.filter(D=>D.wall in ft))m({storey:Er.indexOf(L.level),stays:!0,wall:L.wall},L.name,()=>{let D=L.b-L.a,U=L.z1-L.z0,F=(L.a+L.b)/2,X=ft[L.wall],R={front:[F,-P],recess:[F,B-P],recess_side:[I-P,F],left:[-P,F],right:[S+P,F],back:[F,(L.level==="second"?k:W)+P]}[L.wall],at=new ce().makeRotationY(X).setPosition(R[0],L.z0,-R[1]),K=(tt,st,E,b,q,ct,rt)=>w(tt,st,E,b,q,ct,rt,at),Z=D/2,it=d.glass.clone(),ut=d.block.clone();if(s.set(L.id,L.style==="glass_block"?ut:it),L.level==="basement"&&L.style==="glass_block"){K(-Z-.12,Z+.12,-.14,0,-.12,U+.12,d.stone),K(-Z,Z,-.16,0,0,U,d.white);for(let[tt,st,E,b]of Xo(D,U))K(tt-Z,st-Z,-.19,0,E,b,ut)}else if(L.style==="glass_block"){K(-Z-.1,Z+.1,-.03,.1,-2.1,0,d.infill),K(-Z-.1,Z+.1,-.03,.1,U,U+1,d.infill),K(-Z-.25,Z+.25,-.1,.3,-2.4,-2.1,d.white),K(-Z-.3,Z+.3,-.05,.3,U+1,U+1.6,d.white),K(-Z,Z,.15,.4,0,U,d.white);for(let tt=0;tt<5;tt++)for(let st=0;st<5;st++)K(-Z+(tt+.06)*D/5,-Z+(tt+.94)*D/5,.1,.2,(st+.06)*U/5,(st+.94)*U/5,ut)}else if(L.transom&&L.kind==="window"){let tt=L.transom-L.z0,st=.28;K(-Z-.15,Z+.15,-.18,.3,-.3,0,d.white),K(-Z-.25,Z+.25,-.04,.3,U,U+.6,d.cream),K(-Z,-Z+st,.1,.5,0,U,d.cream),K(Z-st,Z,.1,.5,0,U,d.cream);for(let E of[0,tt-st/2,U-st])K(-Z,Z,.1,.5,E,E+st,d.cream);K(-Z,Z,.3,.4,0,U,it)}else if(L.transom){let tt=L.transom,st=.25,E=L.wall==="recess",b=tt*(E?.52:.22);K(-Z-.25,Z+.25,-.04,.3,U,U+.6,E?d.white:d.cream),K(-Z,-Z+st,.05,.5,0,U,d.cream),K(Z-st,Z,.05,.5,0,U,d.cream);for(let q of[tt,U-st])K(-Z,Z,.05,.5,q,q+st,d.cream);if(K(-Z,Z,.3,.4,tt,U,it),K(-Z+st,Z-st,.2,.4,0,tt,d.storm),K(-Z+st+.3,Z-st-.3,.16,.22,b,tt-.35,it),E)for(let q=0;q<4;q++)K(-Z+st+.3,Z-st-.3,.16,.22,.35+q*.8,.95+q*.8,d.black);K(-Z-.15,Z+.15,-.35,.5,E?-.7:i.frontPorch.floor_z,0,d.white),K(Z-st-.3,Z-st-.18,.05,.3,3,3.5,d.stone)}else if(L.kind==="window"){K(-Z-.15,Z+.15,-.18,.3,-.3,0,d.stone),K(-Z-.25,Z+.25,-.04,.3,U,U+.55,d.white),L.panes&&K(-.35,.35,.12,.5,0,U,d.white);let tt=L.panes||Math.max(1,Math.round(D/3)),st=D/tt;for(let E=0;E<tt;E++){let b=-Z+E*st,q=b+st,ct=.2;K(b,b+ct,.2,.5,0,U,d.white),K(q-ct,q,.2,.5,0,U,d.white),K(b,q,.2,.5,0,ct,d.white),K(b,q,.2,.5,U-ct,U,d.white),K(b,q,.22,.45,U/2-.08,U/2+.08,d.white),K(b,q,.36,.42,0,U,it)}}else{let tt=L.style==="nine_pane",st=tt?d.black:d.door,E=tt?d.black:d.white,b=U-.2,q=tt?b*.42:b*.55;K(-Z,-Z+.2,.1,.5,0,U,E),K(Z-.2,Z,.1,.5,0,U,E),K(-Z,Z,.1,.5,U-.2,U,E),K(-Z+.2,Z-.2,.35,.5,0,b,st),K(-Z,Z,0,.5,-.12,0,d.stone);let ct=-Z+.55,rt=Z-.55;if(K(ct,rt,.32,.36,q,b-.4,it),tt)for(let At=1;At<3;At++){let It=ct+(rt-ct)*At/3,dt=q+(b-.4-q)*At/3;K(It-.04,It+.04,.28,.36,q,b-.4,st),K(ct,rt,.28,.36,dt-.04,dt+.04,st)}K(Z-.5,Z-.38,.2,.35,b*.42,b*.42+.12,d.stone)}});function yt(L,D,U=2.8){let F=Math.max(1,Math.round(Math.hypot(D[0]-L[0],D[1]-L[1])/.5)),X=(R,at)=>[R[0],R[1],R[2]+at];x(X(L,U),X(D,U),.1,d.iron),x(X(L,.35),X(D,.35),.07,d.iron);for(let R=0;R<=F;R++){let at=L.map((Z,it)=>Z+(D[it]-Z)*R/F),K=R%F===0;x(X(at,K?0:.35),X(at,U),K?.13:.055,d.iron)}}function Dt(L,D,U,F,X,R){for(let[at,K]of[[X,0],[0,R]]){let it=new ce().makeBasis(new N(at,0,-K),new N(0,1,0),new N(-K,0,-at)).setPosition(L,0,-D);for(let st of[0,.75])x([L+at*st,D+K*st,U],[L+at*st,D+K*st,F],.09,d.iron);let ut=Math.round((F-U)/.55),tt=(F-U)/ut;for(let st=0;st<ut;st++){let E=new gi(.2,.03,4,14,Math.PI*1.6);E.rotateZ(st%2?Math.PI:0),E.translate(.75/2+(st%2?.12:-.12),U+(st+.5)*tt,0),y(E,d.iron,it)}}}function nt(L,D,U,F,X,R,at,K,Z=O){let it=(X-Z)/(at+1),ut=R/at;for(let tt=0;tt<at;tt++){let st=U+F*tt*ut,E=U+F*(tt+1)*ut;w(L,D,Math.min(st,E),Math.max(st,E),Z-.6,X-it*(tt+1),K)}}function bt(L,D,U,F,X,R,at,K,Z=0){let it=[L,U,X],ut=[D,U,X],tt=[D-at,F,R],st=[L+at,F,R];if(Z){let E=q=>[q[0],q[1],q[2]-Z],b=[it,ut,tt,st];T(K,b,b.map(E),...b.map((q,ct)=>[q,b[(ct+1)%4],E(b[(ct+1)%4]),E(q)]))}else T(K,[it,ut,tt,st],[it,st,[L,F,X]],[ut,tt,[D,F,X]],[it,ut,[D,F,X],[L,F,X]])}{let L=i.frontPorch,[D,U,F,X]=L.rect,R=L.floor_z,at=L.pier,[K,Z]=L.beam_z,it=L.pier_top_z+.3,[ut,tt,st]=i.porchSteps,E=M(st);v("Front porch",()=>{w(D+.1,U-.1,F+.2,X-.1,z,R-.35,d.pale),w(D+.05,U-.05,F+.05,X-.1,R-.35,R,d.pale),w(D,U,X-.1,X,R-.1,J,d.brick);for(let b of[D,U-at])w(b,b+at,F-.02,F+at,z,L.pier_top_z,d.brick),w(b-.1,b+at+.1,F-.12,F+at+.1,L.pier_top_z,it,d.white);Dt(D+.4,F+.4,it,K,1,1),Dt(U-.4,F+.4,it,K,-1,1),yt([tt,F+.5,R],[U-at,F+.5,R]),yt([U-.4,F+at,R],[U-.4,X-.2,R]),yt([D+.4,F+at,R],[D+.4,X-.2,R])}),v("Front porch steps",()=>{nt(ut,tt,F+.05,-1,R,F-st,L.steps_risers-1,d.pale,E);for(let b of[ut+.08,tt-.08])yt([b,F,R],[b,st+.4,E+.4])}),m({storey:0},"Front porch roof",()=>{let q=L.roof_top_z;w(D+.1,U-.1,F+.1,F+1,K,Z,d.cream);for(let ct of[D+.1,U-1])w(ct,ct+.9,F+1,X,K,Z,d.cream);w(D,U,F,X,K+.25,K+.4,d.cream),w(D-.6,U+.6,F-.6,X,Z-.05,q-.15,d.cream),w(D-.6-.15,U+.6+.15,F-.6-.15,X,q-.15,q,d.cream),w(D-.6,U+.6,F-.6,X,q,q+.04,d.rubber)})}{let[L,D,U,F]=i.recessSteps,X=-.7,R=i.recessRisers-1,at=1,K=M(U);v("Steps to the left door",()=>{w(L,D,F-at,F-.01,z,X,d.concrete),nt(L,D,F-at,-1,X,F-at-U,R,d.concrete,K),w(-P,I-P-.1,F-.1,F,z,J,d.brick);for(let Z of[L-.15,D+.15-.25])yt([Z,F-at,X],[Z,U,K+.5])})}{let[L,D,U,F]=i.lawnSteps.rect,X=M(F),R=M(U);v("Steps up from the sidewalk",()=>{let at=i.lawnSteps.risers-1;nt(L,D,F,-1,X+.08+(X-R)/at,F-U,at,d.concrete,R);let K=L-.35;for(let[Z,it]of[[F+.4,X],[(U+F)/2,(X+R)/2],[U,R]])x([K,Z,it-.3],[K,Z,it+3],.14,d.pipe);x([K,F+.4,X+3],[K,U,R+3],.14,d.pipe)})}{let[L,D,U,F]=i.sidePorch.rect,X=-.35,R=i.sideStepsStreet,at=i.sideStepsYard,K=D-.09;v("Side porch",()=>{w(L,K,U,F,O,X,d.concrete),nt(L,K,U,-1,X,R[3]-R[2],3,d.concrete),nt(L,K,F,1,X,at[3]-at[2],3,d.concrete),yt([L+.2,U+.2,X],[L+.2,F-.2,X]),yt([L+.2,U,X],[L+.2,R[2],O+.3]),yt([L+.2,F,X],[L+.2,at[3],O+.3]),Dt(L+.2,U+.2,X,i.sidePorch.roof_z,1,1),Dt(L+.2,F-.2,X,i.sidePorch.roof_z,1,-1)}),m({storey:0},"Side porch awning",()=>{let Z=i.sidePorch.roof_z;w(L-.3,K,U-.4,F+.4,Z,Z+.4,d.awning),T(d.awning,[[L-.4,U-.5,Z+.4],[L-.4,F+.5,Z+.4],[D,F+.5,Z+1.3],[D,U-.5,Z+1.3]],[[L-.4,U-.5,Z+.4],[D,U-.5,Z+1.3],[D,U-.5,Z+.4]],[[L-.4,F+.5,Z+.4],[D,F+.5,Z+1.3],[D,F+.5,Z+.4]])})}{let L=i.backPorch,D=W+P+.1,U=D+L.depth,[F,X]=L.beam_z,R=-P,at=S+P,K=vr(L),Z=K?Bo(K,L.beam_z,O+ys):[],it=(ut,tt)=>{for(let st of Z)ut.includes(st.kind)&&y(ud(st,W+P),tt)};v("Back porch slab",()=>w(R,at,D,U+.4,O,O+ys,d.concrete)),m({porch:!0},"Back porch",()=>{if(K)it(["post"],d.white);else for(let ut=0;ut<L.posts;ut++){let tt=R+(at-R-.4)*ut/(L.posts-1);w(tt,tt+.4,U-.45,U-.05,O,F,d.white)}}),m({storey:0,porch:!0},"Back porch roof",()=>{if(K){it(["beam","rafter","sister","ledger","fascia"],d.white),it(["bolt"],d.iron),it(["deck"],d.plywood),it(["roofing"],d.shingle);return}w(R,at,U-.5,U,F,X,d.white);let ut=1.2,tt=(L.roof_high_z-X-.5)/L.depth,st=X+.5-tt*ut;for(let E=0;E<=13;E++){let b=R+.1+(at-R-.2)*E/13;x([b,D,L.roof_high_z-.4],[b,U+ut,st-.4],.17,d.white)}bt(R-.3,at+.3,U+ut,D,st,L.roof_high_z,0,d.shingle,.15)})}m({storey:0},"Kitchen roof",()=>{let L=i.kitchenRoof,D=k+P+.02,U=W+P+.6;bt(-P,S+P,W+P,D,G,L.high_z-.1,0,d.brick),bt(-P-.4,S+P+.4,U,D,L.low_z,L.high_z+.15,0,d.rubber,.2)});let Ot=-P,H=S+P,j=I-P,_t=-P,Tt=B-P,St=k+P,wt=(L,D,U,F,X)=>{let R=Z=>[[j-Z,_t-Z],[H+Z,_t-Z],[H+Z,St+Z],[Ot-Z,St+Z],[Ot-Z,Tt-Z],[j-Z,Tt-Z]].map(([it,ut])=>new Mt(it,ut)),at=new Ii(R(D));L!==null&&at.holes.push(new is(R(L)));let K=new rs(at,{depth:F-U,bevelEnabled:!1});K.rotateX(-Math.PI/2),K.translate(0,U,0),y(K,X)};m({storey:1},"Main roof",()=>wt(null,.1,A,A+.12,d.rubber)),m({storey:1},"Box gutters",()=>{let L=i.roof.gutter_out;wt(0,.12,A-1.9,A-.75,d.cream),wt(0,.4,A-.95,A-.75,d.cream),wt(0,L-.15,A-.75,A-.55,d.cream),wt(L-.2,L,A-.75,A+.06,d.cream),wt(L-.1,L+.1,A-.06,A+.06,d.cream),wt(0,L-.2,A-.55,A-.5,d.rubber)}),m({storey:1},"Front cornice",()=>{let{z0:L,out:D,brackets:U}=i.cornice,F=_t,X=A-.7;w(j-.1,H+.1,F-.2,F,L,X,d.cream),w(j-.15,H+.15,F-.35,F,L,L+.25,d.cream),w(j-.35,H+.35,F-D+.25,F,X,X+.3,d.cream),w(j-.5,H+.5,F-D,F,X+.3,A+.14,d.cream);let R=.5,at=K=>j+.15+(H-j-.3-R)*K/(U-1);for(let K=0;K<U;K++)if(w(at(K),at(K)+R,F-1,F-.2,X-.5,X,d.cream),w(at(K)+.05,at(K)+R-.05,F-.6,F-.2,X-1.1,X-.5,d.cream),K<U-1){let Z=at(K)+R+.45,it=at(K+1)-.45,ut=L+.5,tt=X-.3,st=F-.28;w(Z,it,st,F,ut,ut+.1,d.cream),w(Z,it,st,F,tt-.1,tt,d.cream),w(Z,Z+.1,st,F,ut,tt,d.cream),w(it-.1,it,st,F,ut,tt,d.cream)}});for(let L of i.chimneys)m({storey:1},L.name,()=>{let[D,U,F,X]=L.rect,R=L.top;w(D,U,F,X,A,R,d.brick),w(D-.15,U+.15,F-.15,X+.15,R-.8,R-.4,d.brick),w(D-.2,U+.2,F-.2,X+.2,R,R+.3,d.stone);let at=new Ae(.38,.42,1,16);at.translate((D+U)/2,R+.8,-(F+X)/2),y(at,d.found)});let Gt=(L,D,U,F,X,R,at)=>{let K=new ir("#fff",0,R,Re.degToRad(X),.7,1);K.position.set(D[0],D[2],-D[1]),K.target.position.set(U[0],U[2],-U[1]),K.castShadow=at,at&&(K.shadow.mapSize.set(512,512),K.shadow.camera.near=.3,K.shadow.bias=-.002,K.shadow.normalBias=.05),g.group.add(K,K.target),L.lights.push({light:K,power:F})},et=(L,[D,U,F],X)=>{let R=new qe(X,10,8);R.translate(D,F,-U),y(R,L.glass)},xt={downspout:{needs:["width","top"],spots:1,draw:([[L,D]],U)=>{let F=U.width/2,X=M(D);w(L-F,L+F,D-F,D+F,X-.4,U.top,d.white);for(let R of[U.top-.8,(U.top+X)/2,X+1])w(L-F-.03,L+F+.05,D-F-.03,D+F+.03,R,R+.12,d.white)}},overhead_line:{needs:["width","house_z","street_z","down_to"],spots:2,draw:([[L,D],[U,F]],X)=>{let at=L-.15,K=Z=>[at+(U-at)*Z,D+(F-D)*Z,X.house_z+(X.street_z-X.house_z)*Z-3.2*Z*(1-Z)];for(let Z=0;Z<16;Z++)x(K(Z/16),K((Z+1)/16),X.width,d.black);w(L-.2,L,D-.08,D+.08,X.house_z-.15,X.house_z+.15,d.stone),w(L-.06-X.width,L,D-X.width,D+X.width,X.down_to,X.house_z,d.stone)}},utility_box:{needs:["width","depth","bottom","top"],spots:1,draw:([[L,D]],U)=>{let F=U.width/2,X=L-U.depth;w(X,L,D-F,D+F,U.bottom,U.top,d.stone),w(X-.04,X,D-F+.08,D+F-.08,U.bottom+.08,U.top-.08,d.pale),w(X-.1,X,D-.06,D+.06,U.bottom+.15,U.bottom+.4,d.iron)}},faucet:{needs:["bottom"],spots:1,draw:([[L,D]],U,{style:F})=>{let X=F==="faces_back",R=(q,ct,rt)=>X?[L+ct,D+q,rt]:[L-q,D+ct,rt],at=U.bottom,[K,Z]=R(0,-.16,0),[it,ut]=R(.05,.16,0);w(Math.min(K,it),Math.max(K,it),Math.min(Z,ut),Math.max(Z,ut),at-.02,at+.3,d.stone),x(R(0,0,at+.15),R(.4,0,at+.15),.1,d.pipe),x(R(.38,0,at+.18),R(.46,0,at-.1),.1,d.pipe),x(R(.25,0,at+.15),R(.25,0,at+.38),.05,d.pipe);let tt=new gi(.12,.03,6,14),[st,E,b]=R(.25,0,at+.38);tt.rotateX(Math.PI/2),tt.translate(st,b,-E),y(tt,d.tap)}},spotlight:{needs:[],spots:1,draw:(L,D,{aim:U},F)=>{let X=Re.degToRad(U?.turn??0),R=Re.degToRad(U?.up??50),at=[Math.sin(X)*Math.cos(R),Math.cos(X)*Math.cos(R),Math.sin(R)],K=F();for(let[Z,it]of L){let ut=M(it)+.55,tt=st=>[Z+at[0]*st,it+at[1]*st,ut+at[2]*st];x([Z,it,ut-.8],[Z,it,ut],.07,d.iron),x(tt(-.22),tt(.2),.34,d.iron),x(tt(.2),tt(.24),.28,K.glass),Gt(K,tt(.3),tt(10),45,36,40,!0)}}},ceiling_light:{needs:["top"],spots:1,draw:(L,{top:D},{style:U,hang:F=.8},X)=>{let R=X();for(let[at,K]of L){let Z=D-.3;if(U==="schoolhouse"){let ut=D-F;Z=ut-.48;let tt=(st,E,b)=>{let q=new ns(st.map(([rt,At])=>new Mt(rt,At))),ct=new oo(q.getPoints(20),32);ct.translate(at,E,-K),y(ct,b)};tt([[.02,0],[.24,-.02],[.18,-.1],[0,-.13]],D,d.iron),x([at,K,ut],[at,K,D],.05,d.iron),tt([[.02,.18],[.14,.13],[.2,.02],[.2,-.07]],ut,d.iron),tt([[.18,-.02],[.19,-.1],[.37,-.24],[.47,-.46],[.38,-.7],[.18,-.83],[0,-.86]],ut,R.glass)}else w(at-.3,at+.3,K-.3,K+.3,D-.1,D,d.iron),et(R,[at,K,Z],.28);let it=new sr("#fff",0,26,1);it.position.set(at,Z,-K),it.castShadow=!0,it.shadow.mapSize.set(512,512),it.shadow.camera.near=.62,it.shadow.bias=-.002,it.shadow.normalBias=.05,g.group.add(it),R.lights.push({light:it,power:9})}}},string_lights:{needs:["top","bottom"],spots:2,draw:(L,{top:D,bottom:U},F,X)=>{let R=X(),[at,K]=[L[0][1],L[L.length-1][1]],Z=([E,b])=>[E,b,K===at?D:D+(U-D)*(b-at)/(K-at)];for(let E=1;E<L.length;E++){let[b,q]=[L[E-1],L[E]],ct=Math.max(1,Math.round(Math.hypot(q[0]-b[0],q[1]-b[1])/2));x(Z(b),Z(q),.04,d.black);for(let rt=0;rt<ct;rt++){let[At,It,dt]=Z([b[0]+(q[0]-b[0])*(rt+.5)/ct,b[1]+(q[1]-b[1])*(rt+.5)/ct]);et(R,[At,It,dt-.16],.12)}}let it=E=>(Math.min(...L.map(b=>b[E]))+Math.max(...L.map(b=>b[E])))/2,[ut,tt,st]=Z([it(0),it(1)]);Gt(R,[ut,tt,st-.3],[ut,tt,st-5],14,82,26,!1)}}},pt=L=>{let D=xt[L.type];return!!D&&L.spots.length>=D.spots&&D.needs.every(U=>Number.isFinite(L.size?.[U]))};for(let L of t.filter(pt))m({item:L.id,...ZM.has(L.type)&&{storey:0}},L.name,()=>{let D=()=>{let U={glass:f("#e9e4d6",{roughness:.4}),lights:[]};return n.set(L.id,U),U};xt[L.type].draw(L.spots,L.size??{},L,D)});let vt=r("overhead_line").find(pt);vt&&m({storey:0},"Cable along the street",()=>{let L=vt.spots[1][1],D=vt.size.street_z;x([-70,L,D],[85,L,D],.06,d.black)}),v(pd,()=>{let L=i.ground.map(ut=>ut[0]),D=(ut,tt,st,E,b,q)=>{let ct=[st,...L.filter(rt=>rt>st&&rt<E),E];for(let rt=1;rt<ct.length;rt++){let At=ct[rt-1],It=ct[rt],dt=M(At)+b,mt=M(It)+b;T(q,[[ut,At,dt],[tt,At,dt],[tt,It,mt],[ut,It,mt]])}},{street:U,curb:F,walkX:X,walkY:R}=i.site,[at,K,Z,it]=i.lawnSteps.rect;D(-600,600,-900,U[0],0,d.grass),D(-600,600,U[0],U[1],0,d.street),D(-600,600,U[1],0,-.02,d.grass),D(-600,I,0,B,-.02,d.grass),D(-600,0,B,W,-.02,d.grass),D(i.W,600,0,W,-.02,d.grass),D(-600,600,W,900,-.02,d.grass),D(-600,600,F,Z,.03,d.concrete);for(let{spots:ut,size:tt}of r("bed"))for(let[st,E]of ut)D(st,st+(tt?.width??0),E,E+(tt?.depth??0),.05,d.mulch);D(at,K,it,R,.04,d.concrete),D(X,i.porchSteps[1]+.3,R,i.frontPorch.rect[2],.04,d.concrete),D(X,I-P,i.frontPorch.rect[2],B,.04,d.concrete),D(X,Ot,B,W+10,.04,d.concrete)});let Pt=[[0,0],[.16,.1],[.34,.16],[.26,.34],[.46,.5],[.3,.6],[.34,.84],[.14,.82],[0,1.08],[-.14,.82],[-.34,.84],[-.3,.6],[-.46,.5],[-.26,.34],[-.34,.16],[-.16,.1]];for(let{px:L,py:D,dims:U}of r("hydrangea").flatMap(F=>F.spots.map(([X,R])=>({px:X,py:R,dims:F.size}))))v("Hydrangea",()=>{let F=M(D),X=.92+l()*.16,R=(U?.radius??1.5)*X,at=(U?.height??3)*X,K=[[],[],[]],Z=new N(0,1,0);if(e.shrubs.amount>.7){let ut=new qe(1,12,8);ut.scale(R*.74,at*.4,R*.74),ut.translate(L,F+at*.47,-D),y(ut,d.shrub[1])}let it=(ut,tt,st)=>{let E=Math.sqrt(1-ut*ut);return new N(Math.cos(tt)*E*R*st,at*.5+ut*at*.46*st,Math.sin(tt)*E*R*st)};for(let ut=0;ut<22;ut++){let tt=it(.1+.85*(ut+.5)/22,ut*2.39996,.92);x([L+tt.x*.12,D-tt.z*.12,F],[L+tt.x,D-tt.z,F+tt.y],.05,d.bark)}for(let ut=0;ut<150;ut++){let tt=l()<e.shrubs.amount,st=it(-.85+1.8*(ut+.5)/150,ut*2.39996+l()*.5,.8+l()*.2),E=st.clone().setY((st.y-at*.5)*.7).normalize(),b=E.clone().addScaledVector(Z,-.35-l()*.4).normalize(),q=new N().crossVectors(b,E).normalize(),ct=.62+l()*.22;q.lengthSq()<.5&&q.set(1,0,0),tt&&K[ut%3].push(Pt.map(([rt,At])=>{let It=st.clone().addScaledVector(q,rt*ct).addScaledVector(b,(At-.4)*ct);return[L+It.x,D-It.z,F+It.y]}))}d.shrub.forEach((ut,tt)=>{if(!K[tt].length)return;let st=E=>E.reduce((b,q)=>b.map((ct,rt)=>ct+q[rt]/E.length),[0,0,0]);T(ut,...K[tt].flatMap(E=>{let b=st(E);return E.map((q,ct)=>[b,q,E[(ct+1)%E.length]])}))});for(let ut=0;d.blooms&&ut<14;ut++){let tt=it(.12+.86*(ut+.5)/14,ut*2.39996+l()*.4,1),st=tt.clone().setY(0).multiplyScalar(.28).add(Z).normalize(),[E,b]=[[d.blooms[1],d.blooms[0]],[d.blooms[2],d.blooms[1]],[d.blooms[1],d.blooms[1]]][ut%3],q=new ce().compose(new N(L+tt.x,F+tt.y-.1,-D+tt.z),new Ne().setFromUnitVectors(Z,st),new N(1,1,1)),ct=new Ae(.12,.2,.42,8);ct.translate(0,.33,0),y(ct,E,q);let rt=new jr(.12,.36,8);rt.translate(0,.72,0),y(rt,b,q)}});for(let{spots:L,size:D}of r("tree"))for(let[U,F]of L)v("Tree",()=>{let X=new N(U,M(F)-.3,-F),R=new N(0,1,0),at=[[],[],[]],{limbs:K,twigs:Z,rnd:it}=w0(U*131+F*977,D?.height??40,D?.radius??14);for(let{from:tt,to:st,thick:E}of K){let b=st.clone().sub(tt),q=new Ae(E[1],E[0],b.length()*1.02,E[0]>.3?9:4,1,!0),ct=new Ne().setFromUnitVectors(R,b.normalize());y(q,d.bark,new ce().compose(tt.clone().lerp(st,.5).add(X),ct,new N(1,1,1)))}let ut=()=>it()*2-1;for(let tt of Z)for(let st=0;st<30;st++){let E=new N(ut(),ut()*.7,ut()).multiplyScalar(2.6).add(tt).add(X),b=new N(ut(),ut()*.5,ut()).setLength(.55+it()*.35),q=new N(ut(),ut()*.5,ut()).cross(b).setLength(.4+it()*.2),ct=Math.floor(it()*3);it()>=e.trees.amount||at[ct].push([b,q,b.clone().negate(),q.clone().negate()].map(rt=>[E.x+rt.x,-(E.z+rt.z),E.y+rt.y]))}at.forEach((tt,st)=>tt.length&&T(d.tree[st],...tt))});for(let{fx:L,fy:D,hang:U,dims:F}of r("hanging_fern").flatMap(X=>X.spots.map(([R,at])=>({fx:R,fy:at,hang:X.hang??2,dims:X.size}))))m({storey:0},"Hanging fern",()=>{let X=i.frontPorch.beam_z[0],R=X-U,at=F?.radius??1.2,K=[[],[]],Z=R+1.2,it=Math.round((X-Z)/.13);for(let tt=0;tt<it;tt++){let st=new gi(.055,.017,4,8);st.scale(.75,1.5,1),tt%2&&st.rotateY(Math.PI/2),st.translate(L,X-(tt+.5)*(X-Z)/it,-D),y(st,d.iron)}for(let tt=0;tt<3;tt++){let st=tt*2.094;x([L,D,Z],[L+Math.cos(st)*.42,D+Math.sin(st)*.42,R],.025,d.iron)}let ut=new Ae(.46,.3,.5,14);ut.translate(L,R-.25,-D),y(ut,d.mulch);for(let tt=0;tt<140;tt++){let st=(tt+.5)/140,E=tt*2.39996+l()*.3,b=at*(.45+.6*Math.sqrt(st))*(.9+l()*.2),q=.75-.5*st+l()*.15,ct=.35+1.15*st+l()*.3,rt=Math.cos(E),At=Math.sin(E),It=18,dt=.15+l()*.03,mt=Nt=>[L+rt*(.1+b*Math.sin(Nt*1.45)),D+At*(.1+b*Math.sin(Nt*1.45)),R+q*Math.sin(Math.min(1,Nt*2)*Math.PI/2)-ct*Nt**2.2];for(let Nt=1;Nt<It;Nt++){let Wt=Nt/It,V=mt(Wt),gt=mt(Wt+.8/It),Et=dt*Math.min(1,Wt*5)*Math.sqrt(1.03-Wt),Lt=mt(Wt+.55/It);for(let Ut of[1,-1])K[tt%2].push([V,gt,[Lt[0]-At*Et*Ut,Lt[1]+rt*Et*Ut,Lt[2]-.03]])}}T(d.fern,...K[0]),T(d.fernLight,...K[1])});return{root:_,brick:d.brick,panes:s,lamps:n}}function Mr(i){i.traverse(t=>{if((t instanceof ir||t instanceof sr)&&t.dispose(),!(t instanceof ie||t instanceof On||t instanceof es))return;t instanceof On||t.geometry.dispose();let e=t.material;e.map?.dispose(),e.dispose()})}var md={columns:({half:i,box:t,high:e,slab:n})=>{let s=(r,[o,a],l,c)=>{n(r,[o,a],l,c),n(r,[-a,-o],l,c)};s("wood",[t,i],[0,.12],[0,4.1]),n("wood",[-t,t],[0,.12],[e,4.1]),n("wood",[-t-.5,t+.5],[.12,.2],[e+.02,e+.2]),s("wood",[t,t+.1],[.12,.17],[0,e]),s("wood",[i-.38,i],[.12,.4],[0,.42]),s("wood",[i-.34,i-.04],[.12,.27],[.42,2.6]),s("wood",[i-.34,i-.04],[.12,.36],[2.6,3.4]),s("wood",[i-.34,i-.04],[.12,.48],[3.4,4.1]),n("wood",[-t-.1,t+.1],[.12,.17],[3.1,3.8]),n("wood",[-t,t],[.17,.2],[3.18,3.72]),n("wood",[-i-.08,i+.08],[0,.72],[4.1,4.38]),n("iron",[-i,i],[0,1.4],[0,.03])},tile:({half:i,box:t,high:e,slab:n})=>{let s=i-.5;for(let[r,o]of[[t,s],[-s,-t]])n("tile",[r,o],[0,.06],[0,3.4]);n("tile",[-t,t],[0,.06],[e,3.4]);for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n("wood",o(s,i),[0,.28],[0,3.4]),n("wood",o(s-.03,i),[.28,.34],[0,.5]),n("iron",o(t-.16,t),[0,.1],[0,e])}n("iron",[-t,t],[0,.1],[e-.22,e]),n("wood",[-i,i],[0,.28],[3.4,3.9]),n("wood",[-i,i],[0,.4],[3.9,4.05]),n("wood",[-i,i],[0,.6],[4.05,4.2]),n("iron",[-i,i],[0,1.4],[0,.03])}};function I0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#cfccc4",t.fillRect(0,0,128,128),t.fillStyle="#f7f6f2",t.fillRect(2,2,124,60),t.fillRect(-62,66,124,60),t.fillRect(66,66,124,60);let e=new pi(i);return e.wrapS=e.wrapT=Ri,e.repeat.set(2,2),e.colorSpace=ke,e.anisotropy=8,e}var Ct=(i,t,e)=>new De(i,t,e),Mi=(i,t)=>new Ae(i,i,t,28).rotateX(Math.PI/2),sn=(i,t,e,n=16)=>new Ae(i,t,e,n);function KM(i,t,e){let[n,s]=[new N(...i),new N(...t)],r=s.clone().sub(n),o=new Ne().setFromUnitVectors(new N(0,1,0),r.clone().normalize()),a=n.add(s).multiplyScalar(.5);return sn(e,e,r.length(),6).applyQuaternion(o).translate(a.x,a.y,a.z)}var gd="#8a5530",L0={beam:({w:i,d:t,h:e,color:n="#f6f3ec",add:s,paint:r})=>s(Ct(i,e,t),r(n),0,e/2,0),rug:({w:i,d:t,h:e,color:n="#8e3a30",add:s,paint:r})=>{let o=(a,l,c)=>s(Ct(i-2*a,e,t-2*a),r(c,{roughness:1}),0,e/2+l,0);o(0,0,n),o(.35,.006,"#d9cba9"),o(.5,.012,"#2b2d3a"),o(1.05,.018,"#d9cba9"),o(1.15,.024,n)},table:({w:i,d:t,h:e,color:n=gd,add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=Math.min(.24,i*.12);s(Ct(i,.12,t),o,0,e-.06,0),s(Ct(i-a*1.5,.3,t-a*1.5),o,0,e-.27,0);for(let l of[-1,1])for(let c of[-1,1])s(Ct(a,e-.12,a),o,l*(i/2-a),(e-.12)/2,c*(t/2-a))},chair:({w:i,d:t,h:e,color:n="#6b3d24",add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=e*.48;s(Ct(i,.12,t),o,0,a,0);for(let l of[-1,1])s(Ct(.12,a,.12),o,l*(i/2-.1),a/2,t/2-.1),s(Ct(.12,e,.12),o,l*(i/2-.1),e/2,-t/2+.08);s(Ct(i,.32,.1),o,0,e-.16,-t/2+.08);for(let l=-2;l<=2;l++)s(Ct(.08,e-a-.3,.05),o,l*i/6.5,(e+a)/2-.12,-t/2+.08)},hutch:({w:i,d:t,h:e,color:n=gd,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.25}),l=e*.4,c=-t*.12;s(Ct(i,l,t),o,0,l/2,0),s(Ct(i*1.04,.1,t*1.05),o,0,l,0),s(Ct(i*.94,e*.5,t*.72),o,0,l+e*.25,c),s(Ct(i*1.04,.16,t*.85),o,0,e*.91,c),s(Ct(i*.92,e*.05,.1),o,0,e*.94,c),s(Mi(e*.05,.1).scale(3,1,1),o,0,e*.95,c);for(let h of[-1,1])s(Ct(i*.34,e*.4,.03),a,h*i*.225,l+e*.25,c+t*.36),s(Ct(i*.36,l*.55,.05),o,h*i*.24,l*.38,t/2),s(Ct(i*.4,l*.18,.05),o,h*i*.24,l*.84,t/2),s(Ct(.12,.06,.06),a,h*i*.24,l*.84,t/2+.04)},sideboard:({w:i,d:t,h:e,color:n=gd,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.3}),l=e*.17;s(Ct(i*.96,e-l-.1,t*.94),o,0,(e+l)/2-.05,0),s(Ct(i,.1,t),o,0,e-.05,0);for(let c of[-1,1]){for(let h of[-1,1])s(sn(.13,.08,l),o,c*(i/2-.2),l/2,h*(t/2-.2));s(Ct(i*.34,e*.42,.04),a,c*i*.23,e*.44,t*.47);for(let h of[-1,0,1])for(let u of[-1,1])s(Ct(.05,e*.44,.05).rotateZ(u*.5),o,c*i*.23+h*i*.1,e*.44,t*.48);s(Ct(i*.42,e*.13,.04),o,c*i*.23,e*.8,t*.48),s(Mi(.05,.08),a,c*i*.23,e*.8,t*.5)}},tv:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#1b1c1f",{roughness:.5}),0,e/2,0),n(Ct(i-.08,e-.08,.02),s("#0b0d12",{roughness:.15}),0,e/2,t/2)},console:({w:i,d:t,h:e,color:n="#5c3420",add:s,paint:r})=>{let o=r(n,{roughness:.5}),a=e*.3,l=(e+a)/2;s(Ct(i,e-a,t),o,0,l,0);for(let c of[-1,1])for(let h of[-1,1])s(sn(.09,.05,a),o,c*(i/2-.2),a/2,h*(t/2-.2));s(Ct(i*.32,(e-a)*.84,.03),r("#b39a6c"),-i*.31,l,t/2);for(let c of[-.4,-.31,-.22])s(Ct(.06,(e-a)*.84,.06),o,c*i,l,t/2);s(Ct(i*.54,(e-a)*.84,.03),r("#c9bda2"),i*.17,l,t/2),s(Ct(i*.48,(e-a)*.7,.04),r("#6d6a1e"),i*.17,l,t/2+.01)},plant:({w:i,d:t,h:e,color:n="#b07a5c",style:s,add:r,paint:o})=>{let a=Math.min(e*.38,i*.6),l=Math.min(i,t)*.28;r(sn(l,l*.72,a),o(n),0,a/2,0),r(sn(l*.9,l*.9,.02),o("#3a2c22"),0,a,0);let[c,h]=[o("#3f6b34",{side:we}),o("#5b8a45",{side:we})],u=s==="tall"?9:22;for(let p=0;p<u;p++){let f=p*2.4,d=s==="tall"?.18:.35+.65*(p*7%u)/u,_=(e-a)*(s==="tall"?.7+.3*(p*5%u)/u:.55),g=s==="tall"?.12:.24*Math.min(1,i),m=new qe(.5,6,5).scale(g,_,.04).translate(0,_/2,0);m.rotateX(d*1.1).translate(0,(e-a)*.45*(s==="tall"?0:1-d),d*i*.12).rotateY(f),r(m,p%3?c:h,0,a,0)}s!=="tall"&&r(sn(.03,.05,(e-a)*.5,6),c,0,a+(e-a)*.25,0)},picture:({w:i,d:t,h:e,color:n="#3d2a1e",style:s,add:r,paint:o})=>{if(s==="sign"){r(Ct(i,e,t),o("#e8e2d6"),0,e/2,0),r(Ct(i*.86,e*.34,.01),o(n),0,e*.5,t/2);return}let a=Math.min(i,e)*.08;r(Ct(i,e,t),o(n,{roughness:.5}),0,e/2,0),r(Ct(i-2*a,e-2*a,.01),o("#efeade"),0,e/2,t/2),r(Ct(i*.55,e*.55,.01),o("#a79a80"),0,e/2,t/2+.005)},mirror:({w:i,d:t,h:e,color:n="#4a2a1c",style:s,add:r,paint:o})=>{let a=o(n,{roughness:.4}),l=o("#c3ced3",{roughness:.12,metalness:.35});s==="round"?(r(Mi(i/2,t),a,0,e/2,0),r(Mi(i/2-.16,.01),l,0,e/2,t/2+.005)):(r(Ct(i,e,t),a,0,e/2,0),r(Ct(i-.32,e-.32,.01),l,0,e/2,t/2+.005))},clock:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#2b2b2d");n(Mi(i/2,t),s("#8b8f92",{metalness:.4}),0,e/2,0),n(Mi(i/2-.06,.02),s("#f1efe8"),0,e/2,t/2),n(Ct(.04,e*.3,.02),r,0,e*.63,t/2+.02),n(Ct(i*.22,.05,.02),r,i*.1,e/2,t/2+.02)},table_radio:({w:i,d:t,h:e,color:n="#4a2c1c",add:s,paint:r})=>{s(Ct(i,e,t),r(n,{roughness:.4}),0,e/2,0),s(Ct(i*.9,e*.5,.02),r("#b49f77"),0,e*.64,t/2),s(Ct(i*.6,e*.18,.02),r("#e3cf9a"),0,e*.22,t/2);for(let o of[-.4,.4])s(Mi(e*.08,.06),r("#251a14"),o*i,e*.22,t/2)},table_lamp:({w:i,h:t,color:e="#8d8474",style:n,add:s,paint:r,glass:o})=>{let a=r(e,{roughness:.4});if(n==="dome"){s(sn(i*.2,i*.26,t*.06),a,0,t*.03,0),s(sn(.03,.03,t*.75),r("#a58a4a",{metalness:.5}),0,t*.4,0),s(sn(i*.09,i*.06,t*.3),a,0,t*.66,0),s(new qe(i/2,24,8,0,Math.PI*2,0,Math.PI/2).scale(1,t*.2/(i/2),1),a,0,t*.8,0),s(sn(i*.44,i*.44,.02),o(0,t*.72,0,i*2.2),0,t*.79,0);return}s(new qe(i*.26,16,12).scale(1,t*.24/(i*.26),1),a,0,t*.24,0),s(sn(.03,.03,t*.2),a,0,t*.5,0),s(sn(i*.4,i/2,t*.46,24),o(0,t*.75,0,i*2.6),0,t*.77,0)},floor_lamp:({w:i,h:t,color:e="#3f2a1f",add:n,paint:s,glass:r})=>{let o=s(e);for(let a of[.3,2.4,4.5])n(KM([0,t*.74,0],[Math.cos(a)*i*.48,0,Math.sin(a)*i*.48],.045),o,0,0,0);n(sn(i*.38,i*.4,t*.2,28),r(0,t*.88,0,i*2.4),0,t*.88,0)},ceiling_fan:({w:i,h:t,color:e="#5a3a2a",add:n,paint:s,glass:r})=>{let o=s("#a9a7a3",{roughness:.35,metalness:.5}),a=s(e);n(sn(.2,.26,t*.2),o,0,t*.9,0),n(sn(.06,.06,t*.3),o,0,t*.7,0),n(sn(.4,.36,t*.24,24),o,0,t*.52,0);for(let l=0;l<5;l++){let c=i/2-.45;n(Ct(c,.03,.42).rotateX(.18).translate(.45+c/2,0,0).rotateY(l*Math.PI*2/5),a,0,t*.44,0)}n(new qe(.42,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.75,1),r(0,t*.15,0,1.9),0,t*.36,0)}};function N0({w:i,d:t,h:e,add:n,paint:s},r){let o=s("#f1f1ee",{roughness:.35}),a=s("#c9cccd",{roughness:.4});n(Ct(i,e*.86,t-.06),o,0,e*.43,-.03),n(Ct(i,e*.14,t*.18),a,0,e*.93,-t*.41),r?n(Ct(i*.72,.04,t*.6),a,0,e*.86+.02,t*.08):n(Ct(i*.7,e*.42,.06),a,0,e*.5,t/2-.03)}var D0={...L0,radio:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#8a4f2c",{roughness:.45}),a=s("#96592f",{roughness:.4}),l=t/2;n(Ct(i,e*.07,t),o,0,e*.035,0);let c=i*.14;n(Ct(i*.94,e*.93,t-c-.04),o,0,e*.535,-(c+.04)/2),n(Ct(i*.94-2*c,e*.93,c),o,0,e*.535,l-c/2-.04);for(let p of[-1,1])n(new Ae(c,c,e*.93,20),o,p*(i*.47-c),e*.535,l-c-.04);n(Ct(i*.6,e*.32,.04),a,0,e*.8,l-.03);let h=e*.82,u=i*.36;n(Ct(u,u,.03),r(0,h,l+.12,i*1.1),0,h,l),n(Ct(u*.86,u*.74,.03),s("#15161a",{roughness:.3}),0,h-u*.06,l+.015),n(new gi(u*.3,u*.015,6,28),s("#d8c9a0"),0,h-u*.06,l+.032);for(let p of[-.12,-.04,.04,.12])n(Mi(i*.025,.08),s("#2c1a10"),p*i,e*.67,l);for(let p of[-1,1])n(Ct(i*.22,e*.46,.03),s("#8a7440"),p*i*.17,e*.36,l-.03);for(let p of[-.04,.04])n(Ct(i*.05,e*.5,.06),o,p*i,e*.36,l-.02)},scale:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#eeece6",{roughness:.3}),a=new Ae(i*.6,i*.68,e*.26,4).rotateY(Math.PI/4).scale(1,1,t/i);n(a,o,0,e*.13,0),n(Ct(i*.2,e*.07,.03),s("#8f9192",{metalness:.5}),0,e*.15,t*.46),n(Ct(i*.3,e*.1,t*.5),s("#3a3a3c"),0,e*.3,0),n(Ct(i*.92,e*.04,t),o,0,e*.35,0),n(Ct(i*.92,e*.28,t*.2),o,0,e*.5,-t*.32);let l=e*.2;n(new Ae(l,l,i,28).rotateZ(Math.PI/2),o,0,e-l,-t/2+l);let c=-t/2+2*l;n(Ct(i*.88,l*.62,.06),s("#a9a59b",{metalness:.4}),0,e-l*.85,c-.05),n(Ct(i*.82,l*.46,.06),r(0,e-l,c+.12,i*1.25),0,e-l*.85,c-.03),n(Ct(i*.13,l*.5,.05),s("#17171a"),0,e-l*.85,c-.01)},furnace:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#8f989d",{roughness:.5,metalness:.2}),0,e/2,0),n(Ct(i*.88,e*.44,.05),s("#7b858a",{roughness:.5}),0,e*.26,t/2),n(Ct(i*.88,e*.4,.05),s("#7b858a",{roughness:.5}),0,e*.74,t/2),n(Ct(i*.3,.12,.05),s("#23262a"),0,e*.44,t/2+.03)},panel:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#8b9196",{roughness:.5}),0,e/2,0),n(Ct(i*.82,e*.84,.04),s("#a2a8ac",{roughness:.5}),0,e/2,t/2),n(Ct(.05,.22,.05),s("#33373a"),i*.32,e/2,t/2+.03)},water_heater:({w:i,d:t,h:e,add:n,paint:s})=>{let r=Math.min(i,t)/2,o=(a,l)=>new Ae(a,a,l,24);n(o(r,e*.96),s("#e9e8e2",{roughness:.4}),0,e*.52,0),n(o(r*.94,e*.04),s("#55585b"),0,e*.02,0),n(Ct(r*.6,e*.09,.05),s("#6d7276"),0,e*.14,r-.03)},washer:i=>N0(i,!0),dryer:i=>N0(i,!1),toilet:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.3});n(Ct(i,e*.5,t*.28),r,0,e*.75,-t*.36),n(Ct(i*.5,e*.42,t*.55),r,0,e*.21,-t*.1),n(new Ae(i*.45,i*.3,e*.2,20).scale(1,1,t*.66/(i*.9)),r,0,e*.44,t*.15)},sink:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.3});n(Ct(i*.3,e*.78,t*.3),r,0,e*.39,-t*.12),n(Ct(i,e*.14,t),r,0,e*.85,0),n(Ct(i*.7,.02,t*.55),s("#c9ccca"),0,e*.92+.01,t*.08),n(Ct(.08,e*.08,t*.3),s("#9ea5a9",{metalness:.4,roughness:.4}),0,e*.96,-t*.3)},shower:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#eceae4",{roughness:.4}),o=s("#9ea5a9",{metalness:.4,roughness:.4});n(Ct(i,.3,t),r,0,.15,0),n(Ct(i*.88,.02,t*.88),s("#cfcdc6"),0,.31,0),n(Ct(.07,e-.3,.07),o,0,(e+.3)/2,-t/2+.06),n(Ct(.3,.1,.5),o,0,e-.05,-t/2+.3)},bathtub:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.25}),o=s("#9ea5a9",{metalness:.4,roughness:.4}),[a,l]=[.25,e*.25];n(Ct(i-2*a,l,t-2*a),r,0,l/2,0);for(let c of[-1,1])n(Ct(i,e,a),r,0,e/2,c*(t/2-a/2)),n(Ct(a,e,t-2*a),r,c*(i/2-a/2),e/2,0);n(new Ae(.1,.1,.02,16),o,i/2-a-.35,l+.01,0),n(Ct(.4,.1,.12),o,i/2-a-.05,e+.12,0),n(Ct(.1,.12,.1),o,i/2-a/2,e+.06,0)},utility_sink:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#eceae4",{roughness:.5}),o=s("#9ea5a9",{metalness:.4,roughness:.4}),[a,l]=[e*.86,e*.4];n(Ct(i-.1,.08,t-.1),r,0,a-l,0);for(let c of[-1,1]){n(Ct(.08,l,t),r,c*(i/2-.04),a-l/2,0),n(Ct(i,l,.08),r,0,a-l/2,c*(t/2-.04));for(let h of[-1,1])n(Ct(.09,a-l,.09),o,c*(i/2-.1),(a-l)/2,h*(t/2-.1))}n(Ct(.08,e-a,.08),o,0,(e+a)/2,-t/2+.06),n(Ct(.08,.08,t*.4),o,0,e-.04,-t*.3)},valve:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i*.5,e*.6,t),s("#b98f3d",{metalness:.4,roughness:.4}),0,e*.3,0),n(Ct(i,e*.3,t*.4),s("#b8322a"),0,e*.85,0)},vent:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e*.6,t),s("#4b4a47",{metalness:.3,roughness:.6}),0,e*.3,0);let r=s("#a39b8b",{metalness:.3,roughness:.5}),o=i>t,a=Math.max(3,Math.round(Math.max(i,t)/.16));for(let l=0;l<=a;l++){let c=(l/a-.5)*(Math.max(i,t)-.05);n(o?Ct(.05,e,t):Ct(i,e,.05),r,o?c:0,e/2,o?0:c)}},bookcase:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f4f2ee"),o=.08,a=Math.max(1,Math.round(i/1.9)),l=3;n(Ct(i,e,.04),r,0,e/2,-t/2+.16);for(let c=0;c<=a;c++)n(Ct(o,e,t-.1),r,(i-o)*(c/a-.5),e/2,-.05);for(let c=0;c<l;c++)n(Ct(i,c?o:.3,t-.12),r,0,c?.3+(e-.45)*c/l:.15,-.06);n(Ct(i,.15,t),r,0,e-.075,0)}};function $M(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new pi(i)}function O0(i){let{type:t,name:e,spots:n,size:s,aim:r}=i,{width:o,depth:a,height:l,bottom:c=0}=s??{},h=Object.hasOwn(D0,t)?D0[t]:void 0;if(!h||!o||!a||!l)return;let u=new _e;u.name=e;let p=[],f=(y,M)=>{let w=new Ye({color:y,roughness:.85,...M});return p.push(w),w},d,_=r?.turn??180,g=Math.abs(Math.sin(Re.degToRad(_)))>.7,[m,v]=g?[a,o]:[o,a];for(let[y,M]of n){let w=new _e;w.position.set(y+o/2,c,-(M+a/2)),w.rotation.y=Re.degToRad(180-_),h({w:m,d:v,h:l,color:i.color,style:i.style,paint:f,add:(T,x,S,P,I)=>{let B=new ie(T,x);B.position.set(S,P,I),B.castShadow=B.receiveShadow=!0,w.add(B)},glass:(T,x,S,P)=>{d??={glass:f("#e9dcc0",{roughness:.4}),lights:[],halo:new Js({map:$M(),transparent:!0,opacity:0,depthWrite:!1,blending:hs})};let I=new On(d.halo);return I.position.set(T,x,S),I.scale.setScalar(P),w.add(I),d.glass}}),u.add(w)}return{root:u,materials:p,lamp:d}}function U0(i,t){let e=new _e;e.name=t;let n=new Map;for(let s of i)s.updateMatrixWorld(!0),s.traverse(r=>{if(!(r instanceof ie))return;let o=r.material,a=[o.color.getHexString(),o.roughness,o.metalness,o.side].join(),l=n.get(a)??{material:o,shapes:[]};n.set(a,l);let c=r.geometry.index?r.geometry.toNonIndexed():r.geometry;l.shapes.push(c.applyMatrix4(r.matrixWorld))});for(let{material:s,shapes:r}of n.values()){let o=new ie(Vn(r),s);o.castShadow=o.receiveShadow=!0,e.add(o)}return e}var JM=[[.27,0,.55],[.22,.55,2.55],[.27,2.55,2.64],[.23,2.64,3.3],[.29,3.3,3.38],[.33,3.38,3.48],[.25,3.48,3.55]],F0=[[.065,0],[.045,.24],[.06,.3],[.04,.36],[.055,.72],[.035,.76]],jM=[.3,.07],B0=6;function k0({rect:i,toward:t,open:e},n,s,r,o=[]){let a=t[1]==="x"?0:1,l=1-a,c=t[0]==="+"?1:-1,h=e[0]==="+"?1:-1,u=n[0].rect[a+2],p=n[0].top,f=c>0?i[a]:i[a]+i[a+2],d=h>0?i[l]+i[l+2]:i[l],_=h>0?i[l]:i[l]+i[l+2],g=(S,P)=>a?[P,S]:[S,P],m=(S,P,I)=>{let[B,W]=g(S,P);return[B-I,W-I,2*I,2*I]},v=S=>p+S*p/u,y=S=>Math.min(n.length*u,(r-S-p)*u/p),M={slopes:[],boxes:[],panels:[],normal:a?[h,0]:[0,h]},w=d-h*.12,T=(S,P,I,B)=>{let W=y(P+B);M.slopes.push({a:[...g(f,S),v(0)+P],b:[...g(f+c*W,S),v(W)+P],wide:I,high:B})};T(w,2.35,.2,.22),T(w,2.35+.22,.27,.06),T(_+h*.04,-.45,.08,1.05);for(let[S,P,I]of JM)M.boxes.push({rect:m(f-c*.2,w,S),z0:P,z1:I});let x=y(2.35+.28);n.forEach(({rect:S,top:P},I)=>{let[B,W]=[S[a],S[a]+S[a+2]],k=[B,W,...o.flatMap(({rect:A})=>[A[a],A[a]+A[a+2]])].filter(A=>A>=B&&A<=W).sort((A,O)=>A-O);for(let A=1;A<k.length;A++){let[O,z]=[k[A-1],k[A]],G=o.find(({rect:Y})=>(O+z)/2>Y[a]&&(O+z)/2<Y[a]+Y[a+2]),J=G?G.top??B0:0;z>O&&P-s>J&&M.panels.push({a:g(O-.005,d+h*.01),b:g(z+.005,d+h*.01),z0:J,z1:P-s})}for(let A of[.22,.72]){let O=(I+A)*u;if(O>x)continue;let z=v(O)+2.35-P;F0.forEach(([G,J],Y)=>M.boxes.push({rect:m(f+c*O,w,G),z0:P+J*z,z1:P+(F0[Y+1]?.[1]??1)*z}))}});for(let{rect:S,top:P=B0}of o){let[I,B]=jM,[W,k]=[S[a],S[a]+S[a+2]],A=Math.min(d,d+h*B),O=(z,G,J,Y)=>M.boxes.push({rect:a?[A,z,B,G-z]:[z,A,G-z,B],z0:J,z1:Y});O(W-I,W,0,P),O(k,k+I,0,P),O(W-I,k+I,P,P+I)}return M}var QM=.5,z0=.12,Ze={floor:"#c8ad86",walls:"#ece7dc",trim:"#f6f3ec",cut:"#4b4a4c",steps:"#b08d62",unknown:"#8d8578",hearth:"#2a2524",stone:"#a8a294",block:"#c4dde2"},xd=class{at=[];normal=[];uv=[];quad(t,e){for(let n of[0,1,2,0,2,3]){let[s,r,o]=t[n];this.at.push(s,o,-r),this.normal.push(e[0],e[2],-e[1]),this.uv.push(...e[2]?[s,r]:[s*e[1]-r*e[0],o])}}flat({rect:[t,e,n,s],z:r}){let o=(a,l)=>[a,l,r];this.quad([o(t,e),o(t+n,e),o(t+n,e+s),o(t,e+s)],[0,0,1])}side({a:t,b:e,nx:n,ny:s,z0:r,z1:o}){this.quad([[...t,r],[...e,r],[...e,o],[...t,o]],[n,s,0])}box([t,e,n,s],r,o){this.flat({rect:[t,e,n,s],z:o}),this.side({a:[t,e],b:[t+n,e],nx:0,ny:-1,z0:r,z1:o}),this.side({a:[t+n,e],b:[t+n,e+s],nx:1,ny:0,z0:r,z1:o}),this.side({a:[t+n,e+s],b:[t,e+s],nx:0,ny:1,z0:r,z1:o}),this.side({a:[t,e+s],b:[t,e],nx:-1,ny:0,z0:r,z1:o})}slope(t,e,n,s){let[r,o]=t[0]===e[0]?[n/2,0]:[0,n/2],a=(h,u,p)=>[h[0]+u*r,h[1]+u*o,h[2]+p],[l,c]=[Math.sign(r),Math.sign(o)];this.quad([a(t,-1,s),a(t,1,s),a(e,1,s),a(e,-1,s)],[0,0,1]),this.quad([a(t,-1,0),a(t,1,0),a(e,1,0),a(e,-1,0)],[0,0,-1]);for(let h of[-1,1])this.quad([a(t,h,0),a(e,h,0),a(e,h,s),a(t,h,s)],[h*l,h*c,0])}mesh(t){if(!this.at.length)return;let e=new ve;e.setAttribute("position",new ee(this.at,3)),e.setAttribute("normal",new ee(this.normal,3)),e.setAttribute("uv",new ee(this.uv,2));let n=new ie(e,t);return n.castShadow=n.receiveShadow=!0,n}};function G0(i,{color:t,lamp:e}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{roomLight:t,roomLamp:e}),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 roomLight;
uniform vec3 roomLamp;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toLamp = (viewMatrix * vec4(roomLamp, 1.0)).xyz + vViewPosition;
        float near = 1.0 / (1.0 + dot(toLamp, toLamp) / 60.0);
        totalEmissiveRadiance += diffuseColor.rgb * roomLight * near * (0.4 + 0.6 * abs(dot(normal, normalize(toLamp))));`)},i.customProgramCacheKey=()=>"room",i}function _d(i,t,e,n,s){let{structure:r}=i,{z:o,ceiling:a}=Xe(t,r),l=[...i.items.filter(H=>H.on===t.id).map(H=>({...H,on:"rooms"})),...i.items],c=new _e;c.name=t.name,c.position.y=o;let h=H=>new Ye({color:H,roughness:.92,side:we}),u=(H,j,_t=c)=>{let Tt=new xd;j(Tt);let St=Tt.mesh(H);St&&_t.add(St)},p=Wd(t,r),f=Gd(t,r),d=Vd(t,f,a,o===0?QM:0,p,s),_=new Map,g=new Map;for(let{id:H,rect:j}of t.rooms){if(!d.rooms.has(H))continue;let[_t,Tt,St,wt]=j;_.set(H,{color:{value:new jt(0)},lamp:{value:new N(_t+St/2,o+a-1.5,-(Tt+wt/2))}});let Gt=new _e;Gt.name=H,g.set(H,Gt),c.add(Gt)}let m=(H,j,_t)=>{let Tt=H===void 0?void 0:_.get(H);u(Tt?G0(j,Tt):j,_t,Tt&&g.get(H))},v=(H,j)=>Wn(H,j??"",l)?.color??Ze.trim,y=H=>Wn("floor",H??"",l)?.color??Ze.floor,M=H=>Wn("paint",H??"",l)?.color??Ze.walls,w=qd(t,d,f,p,l,a);for(let[H,{floor:j,walls:_t}]of d.rooms){m(H,h(y(H)),Tt=>j.forEach(St=>Tt.flat(St))),m(H,h(M(H)),Tt=>_t.forEach(St=>Tt.side(St)));for(let Tt of["trim","crown"])m(H,h(v(Tt,H)),St=>w.filter(wt=>wt.room===H&&wt.type===Tt).forEach(wt=>St.box(wt.rect,wt.z0,wt.z1)))}f.forEach((H,j)=>{let _t=th(t,H);m(_t,h(H.cased?v("trim",_t):Ze.trim),D=>{d.reveals[j].sides.forEach(U=>D.side(U)),d.reveals[j].flats.forEach(U=>D.flat(U))});let{rect:Tt,z0:St,z1:wt,block:Gt}=H;if(!Gt||d.topAt(Tt[0]+Tt[2]/2,Tt[1]+Tt[3]/2)<wt)return;let et=Tt[2]<Tt[3]?0:1,xt=1-et,pt=t.rooms.find(D=>D.id===_t)?.rect,vt=!!pt&&Tt[et]+Tt[et+2]/2>pt[et]+pt[et+2]/2,Pt=(D,U,F,X)=>{let R=vt?Tt[et]+Tt[et+2]-X:Tt[et]+F;return et?[Tt[0]+D,R,U-D,X-F]:[R,Tt[1]+D,X-F,U-D]},L=Tt[xt+2];m(_t,h(Ze.trim),D=>D.box(Pt(0,L,0,.25),St,wt)),m(_t,h(Ze.block),D=>Xo(L,wt-St).forEach(([U,F,X,R])=>D.box(Pt(U,F,.2,.3),St+X,St+R)))});let T=new Map;for(let H of d.thresholds){let[j,_t,Tt,St]=H.rect,wt=f.find(({rect:[et,xt,pt,vt]})=>j+Tt/2>et&&j+Tt/2<et+pt&&_t+St/2>xt&&_t+St/2<xt+vt),Gt=y(wt&&th(t,wt));T.set(Gt,[...T.get(Gt)??[],H])}for(let[H,j]of T)u(h(H),_t=>j.forEach(Tt=>_t.flat(Tt)));u(o<0?h(Ze.stone):e,H=>d.outer.forEach(j=>H.side(j))),u(h(Ze.walls),H=>d.joints.forEach(j=>H.side(j))),u(h(Ze.cut),H=>{d.cut.forEach(j=>H.flat(j)),d.ends.forEach(j=>H.side(j))});let{flights:x=[],floors:S}=r,P=H=>{let j=S.find(_t=>_t.id===H);return j&&Xe(j,r).z},I=[],B=(H,j)=>H[0]<j[0]+j[2]&&j[0]<H[0]+H[2]&&H[1]<j[1]+j[3]&&j[1]<H[1]+H[3],W=t.rooms.filter(H=>H.kind==="under").map(H=>H.rect),k=.9,A=H=>t.rooms.find(j=>j.kind==="room"&&B(j.rect,H))?.id;for(let H of x){let[j,_t]=[P(H.from),P(H.to)];if(j===void 0||_t===void 0||H.from!==t.id&&H.to!==t.id)continue;I.push(H.rect);let Tt=Yo(H,_t-j).filter(({top:et})=>j-o+et<=a),St=(et,xt)=>W.some(pt=>B(pt,[et[0]+et[2]/2,et[1]+et[3]/2,.01,.01]))?Math.max(0,xt-k):0,wt=A(H.rect),Gt=Wn("trim",wt??"",l)?.color??Ze.steps;if(m(wt,h(Gt),et=>{if(H.hollow){let{boards:xt,stringers:pt}=Hd(H,Tt,o+a-j);for(let{rect:vt,z0:Pt,z1:L}of xt)et.box(vt,j-o+Pt,j-o+L),et.flat({rect:vt,z:j-o+Pt});for(let{a:vt,b:Pt}of pt){let L=([D,U,F])=>[D,U,j-o+F];et.slope(L(vt),L(Pt),Rn.wide,Rn.high);for(let D of[L(vt),L(Pt)]){let[U,F]=H.toward[1]==="x"?[0,Rn.wide/2]:[Rn.wide/2,0],X=(D[2]===L(vt)[2]?-1:1)*(H.toward[0]==="+"?1:-1);et.side({a:[D[0]-U,D[1]-F],b:[D[0]+U,D[1]+F],nx:F?X:0,ny:U?X:0,z0:D[2],z1:D[2]+Rn.high})}}return}for(let{rect:xt,top:pt}of Tt){let vt=St(xt,pt);et.box(xt,j-o+vt,j-o+pt),vt&&et.flat({rect:xt,z:j-o+vt})}}),H.from===t.id&&H.open){let{slopes:et,boxes:xt,panels:pt,normal:vt}=k0(H,Tt,k,a,Qc(t));m(wt,h(Gt),Pt=>{et.forEach(({a:L,b:D,wide:U,high:F})=>Pt.slope(L,D,U,F)),xt.forEach(({rect:L,z0:D,z1:U})=>Pt.box(L,D,U))}),m(wt,h(M(wt)),Pt=>pt.forEach(({a:L,b:D,z0:U,z1:F})=>Pt.side({a:L,b:D,nx:vt[0],ny:vt[1],z0:U,z1:F})))}H.from===t.id&&u(h(Ze.walls),et=>{let xt=H.toward[1]==="x"?0:1;for(let pt of W.filter(vt=>B(vt,H.rect)))for(let vt of[pt[xt],pt[xt]+pt[xt+2]]){let Pt=Tt.find(({rect:F})=>F[xt]<=vt&&vt<F[xt]+F[xt+2]),L=Pt?Math.max(0,Pt.top-k):a,[D,U]=[pt[1-xt],pt[1-xt]+pt[3-xt]];et.side(xt?{a:[D,vt],b:[U,vt],nx:0,ny:1,z0:0,z1:L}:{a:[vt,D],b:[vt,U],nx:1,ny:0,z0:0,z1:L})}})}let O=Math.max(0,...x.filter(H=>H.to===t.id).map(H=>o-(P(H.from)??o-a)));u(h(Ze.walls),H=>{for(let j of p){let[_t,Tt,St,wt]=j,Gt=Math.max(-a,-O),et=0;H.side({a:[_t,Tt],b:[_t+St,Tt],nx:0,ny:1,z0:Gt,z1:et}),H.side({a:[_t,Tt+wt],b:[_t+St,Tt+wt],nx:0,ny:-1,z0:Gt,z1:et}),H.side({a:[_t,Tt],b:[_t,Tt+wt],nx:1,ny:0,z0:Gt,z1:et}),H.side({a:[_t+St,Tt],b:[_t+St,Tt+wt],nx:-1,ny:0,z0:Gt,z1:et})}});let z=t.rooms.filter(H=>H.kind==="room");u(h(Ze.unknown),H=>{for(let{rect:j,steps:_t,along:Tt}of t.stairs){if(I.some(vt=>B(vt,j))||!z.some(vt=>B(vt.rect,j)))continue;let[St,wt,Gt,et]=j,[xt,pt]=[Tt==="x"?Gt/_t:et/_t,.12];for(let vt=0;vt<_t;vt++)H.flat({rect:Tt==="x"?[St+vt*xt,wt,xt-pt,et]:[St,wt+vt*xt,Gt,xt-pt],z:.03})}});let G=({rect:[H,j,_t,Tt],faces:St})=>{let[wt,Gt]={"+x":[H+_t+.5,j+Tt/2],"-x":[H-.5,j+Tt/2],"+y":[H+_t/2,j+Tt+.5],"-y":[H+_t/2,j-.5]}[St??"-x"];return t.rooms.find(et=>et.kind==="room"&&B(et.rect,[wt,Gt,.01,.01]))?.id},J=({rect:[H,j,_t,Tt]})=>!s||[[H-.3,j+Tt/2],[H+_t+.3,j+Tt/2],[H+_t/2,j-.3],[H+_t/2,j+Tt+.3],[H+_t/2,j+Tt/2]].some(([St,wt])=>d.topAt(St,wt)>=a),Y=[];for(let H of t.built_in){let[j,_t]=[G(H),jc(H)],Tt=Wn("mantel",H.id,l),St=Tt?.style!==void 0&&Object.hasOwn(md,Tt.style)?md[Tt.style]:void 0,wt=J(H),Gt=(wt?a:Math.max(s.low,_t?an.high+(St?1.5:.5):0))+.02;if(Y.push({rect:H.rect,whole:wt}),H.kind==="bump_out"){let F=qo(H,t);m(j,h(M(j)),X=>F.forEach(R=>X.box(R,0,Gt))),u(h(Ze.cut),X=>F.forEach(R=>X.flat({rect:R,z:Gt+.01})));continue}if(m(j,St?h(M(j)):e.clone(),F=>{if(!_t)return F.box(H.rect,0,Gt);let X=H.faces[1]==="x"?0:1,R=1-X,at=(tt,st,E,b)=>X?[tt,E,st-tt,b-E]:[E,tt,b-E,st-tt],[K,Z]=[H.rect[X],H.rect[X]+H.rect[X+2]],[it,ut]=[_t[R],_t[R]+_t[R+2]];F.box(at(H.rect[R],it,K,Z),0,an.high),F.box(at(ut,H.rect[R]+H.rect[R+2],K,Z),0,an.high),F.box(H.rect,an.high,Gt),F.flat({rect:at(it,ut,K,Z),z:an.high}),F.box(H.faces[0]==="-"?at(it,ut,_t[X]+_t[X+2],Z):at(it,ut,K,_t[X]),0,an.high)}),!_t)continue;let[et,xt]=H.faces[1]==="x"?[_t[2],H.rect[3]]:[_t[3],H.rect[2]],pt=xt/2,vt=pt*an.share;if(m(j,h(Ze.hearth),F=>{if(F.box(Xn(H,[-vt,vt],-et,.03-et),0,an.high),F.box(Xn(H,[-vt,vt],-et,0),0,St?.03:z0),!!St)for(let X of[-vt,vt-.02])F.box(Xn(H,[X,X+.02],-et,0),0,an.high)}),!St){m(j,h(Ze.trim),F=>{F.box(Xn(H,[-pt*1.06,pt*1.06],0,.5),4.1,4.35),F.box(Xn(H,[-pt,pt],0,1.3),0,z0)});continue}let Pt={wood:()=>h(Tt.color??Ze.trim),iron:()=>h(Ze.hearth),tile:()=>new Ye({map:I0(),roughness:.4})};for(let F of["wood","iron","tile"])m(j,Pt[F](),X=>St({half:pt,box:vt,high:an.high,slab:(R,at,K,Z)=>R===F&&X.box(Xn(H,at,...K),...Z)}));let L=Wn("crown",j??"",l),{height:D=0,depth:U=0}=L?.size??{};D&&U&&wt&&m(j,h(v("crown",j)),F=>F.box(Xn(H,[-pt-U,pt+U],-et,U),a-D,a-Wo))}let Q=new Map,ft=new Map,yt=({spots:H,size:j})=>H.map(([_t,Tt])=>[_t,Tt,j?.width??0,j?.depth??0]),Dt=n.filter(H=>H.floor===t.id&&!H.outdoor&&!Ho(H)),nt=t.built_in.flatMap(H=>[4.2,4.38].map(j=>({rect:H.rect,top:j}))),bt=(H,j)=>Y.some(_t=>_t.whole&&B(_t.rect,H))?!1:Yd(d,H,j,nt),Ot=[...Dt].sort((H,j)=>(H.size?.bottom??0)-(j.size?.bottom??0));for(let H of Ot){let{bottom:j=0,height:_t=0}=H.size??{},Tt=H.spots.filter((et,xt)=>{let pt=yt(H)[xt];return s&&!H.paths&&(H.type==="beam"||bt(pt,j))?!1:(nt.push({rect:pt,top:j+_t}),!0)}),St={...H,spots:Tt},wt=St.paths?{...T0(St),lamp:void 0}:St.spots.length?O0(St):void 0;if(!wt)continue;let Gt=_.get(St.on);if(Gt)for(let et of wt.materials)G0(et,Gt);if(!wt.lamp&&!St.system){ft.set(St.on,[...ft.get(St.on)??[],wt.root]);continue}wt.root.userData={item:St.id},(g.get(St.on)??c).add(wt.root),wt.lamp&&Q.set(St.id,wt.lamp)}for(let[H,j]of ft)(g.get(H)??c).add(U0(j,"Furniture"));return{root:c,lights:_,lamps:Q}}function V0({cues:i},t,e){let n=document.createElement("button");n.type="button",n.className="pin",n.setAttribute("aria-label",t);for(let{kind:s,ago:r}of i){let o=document.createElement("i");o.className=`cue ${s.level}${r?" past":""}`,o.append(oi(s.icon)),n.append(o)}return n.addEventListener("click",e),n}var tS=2.5,zc=class{planes;sides;constructor({W:t,back1:e,backPorch:n,ground:s,site:r}){let[o,a,l,c]=[Math.min(r.walkX-5,-12),t+12,r.curb-7,e+n.depth+7];this.planes=[new Fe(new N(1,0,0),-o),new Fe(new N(-1,0,0),a),new Fe(new N(0,0,-1),-l),new Fe(new N(0,0,1),c)];let h=w=>{let T=s.findIndex(B=>B[0]>=w);if(T<=0)return s[T<0?s.length-1:0][1];let[[x,S],[P,I]]=[s[T-1],s[T]];return S+(I-S)*(w-x)/(P-x)},u=[l,...s.map(w=>w[0]).filter(w=>w>l&&w<c),c],p=Math.min(...u.map(h))-tS,f=[],d=(w,T,x,S)=>{let[P,I]=[h(T),h(S)];f.push(w,p,-T,x,p,-S,x,I,-S,w,p,-T,x,I,-S,w,P,-T)},[_,g,m,v]=[o+.02,a-.02,l+.02,c-.02];d(_,m,g,m),d(g,v,_,v);let y=[m,...u.slice(1,-1),v];y.slice(1).forEach((w,T)=>{d(_,w,_,y[T]),d(g,y[T],g,w)});let M=new ve;M.setAttribute("position",new ee(f,3)),M.computeVertexNormals(),this.sides=new ie(M,new Ye({color:"#8d7762",roughness:1,side:we}))}dispose(){this.sides.geometry.dispose(),this.sides.material.dispose()}};var eS="Bkhp7AIpQkQ/wiM4HZh7FjqkX5y2uDxvkMZzLT0oTTjnNT946zdk9kMlp1EgBkxTXxHtvE4YJD+uCE6+A5ZAuVQRsdNkClo+uoQOtlsQDTFZE1/CJY/s8mMR5K8G4WbiuVLYIGqL6fRJ3Ws3e4gNum4QstwQNW4xXpy1uHKCJ2wGDnIfbEoM3ngT0VBeJXsrioUSvXzITruF1H0RzTlxB34SAjqGIX4bWGJNrn8vxTuX/oAWIOz4yIEhlDy5/YIUB1eHyIIamomUQYImUyRuOoRYS8S114Ql/3VdSISSKEwS4YVrHpPKOYYeVllDuoag97udzYZR6j+sNIgwUbMcr4i5tEY4E4koR13jv4ks5NmDvYoc/RqbaItoCUT16osQ52Ta9Yy4nBZ/G4ybN25AF4yZwAfs6o6O0skv4Y4bhZZh1Y6NfgEXIo8kZgy+KY/G0z2r9I8XWJ7nVo+7QPIPyY/Ji7u4Do84dCH/L5AoBxabMZCxDn4UEZIxFQonR5IjYYegxpQm+FUf0ZQNCWOJupQ7KqZOH5UrbGEazZXO645eQJUuSNktL5VrMwdBQpadZb9XPJbABjum/5YXogFRRZdOwZFYwZgXuap95ZgclbPQ15iayZx4yJgZpZuZzpkYqXUTQporVJ26H5qJ2ueSC5vA4rxD0pwXrARszpyU537sPpwsLbeT7Z0uAPbpIJ7O806p3Z4gTeNYSZ5C7mOJv58ajN3PJ5+OLfbSEaAoaCDLBKLLRbGe86IsipSVyKIW13cNGKI1oavK6KIiJzsd66M9fIGPxKMbz4Jx66MdIcv83KQuBaMB9aQh3qeIB6WdYRRiGKY5YjwS2KYc8z+cK6YgHIaV5KaBQg+XRqY4Y5SPFadivZ90zacWzDTeJqi9+3IWxqiCnIb7rqgWzbpL1KgWt02H1KjKu8MM3amy49JwDKm/N62s+6nG7q4WSKmDTXKKtKoSaIdN/qpNojsT+aoTU4761KovYJ4z7ao3D71aBaqdujYK+qs4CbAvGauH77fdEKucsYInu6wVvrpKPayHP6bCz6wSWzqs56x5AbIJJaxplAR4pa1mC7Hv3q0T+MQ14q2OWgLLEa0VrFaF461Wzamrta1InyldJa5D1Lntvq68/rqNxa4acShAHK4fDYvYDK6FXOga7a46HRXZt65FqdLjNK4oFURiGq/KXKOEr68p9O1iua+zsR/F0K81Zsxd569Ofk+3CbAe9YnoLLAddqpm4bAWSSrjLrAUbq4C4rBGm+V5+bB72iC0PrBwX2i+s7FDT/JqI7F94EiwxLKhT4Wl7LInseug/7KJUSor8LPHBjzHGLMZJmjcG7N5CMFZ3LOKB47Z5LSEyr360LRboMs/ELQpCBcAKbQ2DXcmNLSar6MuVLQu47Nq07QUlek31LQgoScAOLQcnEPF3LUYNEsS5LUgzIF+5bWtrzVbM7VeOogwsLYWCZvkLLY7INDEILaVEdmu7rZ3z0dzHbayom6iMLbI5cxKT7eLIcPr1LjGLl/4BriKfXMG7bijsXsmtrgkAtyVyLiMZD4W1rmb3F9NOLk+FrVjvrnDAbgcHbkw2Z+pzrkTvmNOKLrDjWUqvbrCAbgjK7q4tkZhzbse12WPPLtY5LYCTbscHchf4LsdfjZSMLsZ45zbs7tChzMoCLxYTjbJ5by667T8CrycMr6X1LyfTOJsI7yLU/z6WryPzKNe0L0R7K2A+r2JycOa/L2GF+WwUr0UkUhqt74+V9cK/74h3U9Czb6/d5a74L6VuaBf4r7PespPJr4jZigAqb7H/gYqJL+nPrm04r8VYfR27b8vojcC7cAdG23trcAhbqQaRcCdtjB+v8AgXHC2t8AfpUJgGsDI2LnvvcAZwAtAycGA6yCELcHBvoLWQsEwfrdUzcFU07+M9MGL5suT38GdOy3KtsGE3XcVEsEoblPe4sKiVhSdSsIZrzkx/cIQDUgdD8JUtlonR8J+Ms+mA8JICKShy8MVpl2GB8Ns1ZBN/8MzlDukC8QYtG0guMTC4on7A8TFmOw0RMTEwy+ZEsQ6tg89zcTCySqjDsQed5Mmz8QSLqLywsSEYt14SMSDCfKxDMQfGhSqIsVZsKoB08UTl718IMVzU91rssU482HmusUVom1xG8VHxstH+sUetG1KMsYruwjBQ8ZjMgwR9MacwlTpwcYWwaIKJ8aICB3LA8cxfJM6zscX+GulE8clSrKdLceEgBJT7chx+UpE38jVnnjIJsi0WKBVL8iIy8QhysgWS/Pdw8gw3Ejn2cgcPk7DGchNf/OUTciRHNXYFsjFjfPUHMiFsCeP9MmEUGeYC8lcG2oOwMkh5sgZJ8koQ8pE58mbeuxDB8kxwS96FsmNRVjECsm8M3ur2sqH0qj7+8okA7z07cpC2S1l2Modrj2h7soyyJgHysoWvsM8VcpZ4tZxsspzdAOp9cqhRRiiw8ocxXiu7sqX+LNz08oTkVKXHMuFpWBDN8sp/ZqXI8uq4KOC1cvB4k1iE8szithN8cuAbBH8OMyndjj798wdPT2x5cxYWH4RAsxczIM4ucyz8A5p9sySYknMJ8wyf1z7wcwXdWWU0MxNlKYH38yw3LrjuMweOB7yH8weaSSVCsyBjGyG8cyNEYsnrMyfdr0ntMycQxD8Ec2JvSgwHM0htlKB083TXrRczs2zrPWaMc0ecH3Nsc04AdwbEc5SLy5QEs6KmmXnSc5MNagTEs4vLcFNxc4eyu/6/85R8qQcIs5I36Yb3c4WHZZxS88jE9+Au8+lxTOSBs8YFV0c2c8WF9O4Fc+rAvcw58+gkwYpP9AUnRSFw9B8xjUjMNCbC2jAttCNhX3+N9CeIOd57NBIeCOB5tDJmr9GItCGYvjZA9CEUDTcAtAWXD9m79BK81Nz0NCNCKk/BdA3TsE1C9A4f9SCB9B92yXr9NGA+idCHNEe6j+dP9GN4OB6M9HJ1CRoC9Egjp04AtEo2b6mQtGeX+dPpdGNBPQe99HL0RPj89KakK5yFtJGoOKWLNJPvWDPyNKd2L0sA9IsTzvFttJodT6I59KKH0XC99Idf8uG5tKN8s+fPNI3OvDtOtIrWB6BQdPRCSjmMdNSvi6PFNOKODz0/NMV6Fl/stOZjlxVydNrhLPQutPEYNymEtMiveS95dOM6eu0HdNUOExirdONPU+TINOOEGkwRdNFLXQIu9OGpZwWENMszt3f9NMosCGRNNSKJHQYKNSQkXjzJNRlJSII3tReklGX4NQYL6ZaDNRDtM2LPtSHwdfGNtSn/DAv3NSIn28qu9RImafRHtQqAvxxNtSKshU9A9UqWWMhK9Uv6no/UdXJKbBTAtUqWbzqNdUWTm9F7NW6BpWqztUS151fo9W32ycOtNaZ4SfWJdYqvy+1EtaHHl/vuNYegHDoCtYZTHF8x9ZGxYV4q9YYV8G1IdYmcsJS59Y8OtNYUtaBKC1wztaUvT0oxNY57kPR2NZ+SW2jztYt84XIUdYcs4Yex9YtCapaEtZYNsSDGdadQsZX9tasFwoeLdY1dDE979aU4jpv1taZaa1etdaWnLCLo9aEVb+nK9avg+5g/tYiJSiOHNcihF0MytcqGZV/y9cT/Jxf+ddOHKrE3dcU/tMuAddnrAFkyteNLxScFtcjYWl6HteiH6LjxtclLPf6yteMXR+T9diVn0mp49jWjWK2AtgiiYM4/9grrNQdKdiOFWep/tirEXklwNgYL5DS0difOisFB9gr5Vls+9gn/IQjxdgV6KDdyNgaUKar7tiNLK5GNtgZYrU+JNkmhM4W69k/z+ImBtlfqQTQzNk5ORB+xtmJ+x7VPdl0HzES/NkTGlLqqtmP3Hbkutmi4KvH59kjHcBvA9krKAxCv9ocAFLP9NqOdFIS3to4R11GFdqUft8+MNor8hXeVNoohUZv6dqQNSzqN9om2T/TzdqbHWD3MNpWAWL5ttoWsM7my9og6c5n0NoeFdjqN9q5avly6NqU8C4j2Nu7fD7hLduZqE1dsNt0dlyf1tuGEoKhwtsYD6mY2Nskb9WPqtsl3u8HzduO7/KeG9uTeyrxKdsqCuZuNduAVRVN59zDpEKm+NysAG8/qdxNJo9wQNw5bvjBu9xRb2Axstw3lnlXDNxSzKwy6dwwbhJnO9wewTIw/NwZZUsbGNyCTE2g4NwZypy209wYAKuiRNxdMa45xdyUpsdMrNyZjtqXI9xQUV6H392nfoEF491JmcqoEd2U9spG+d2UaRiqJ90q8TXVRt2Eol20Id2NtIn/vN0W+MDuAt1+PNs/Dd0c4P8LCN1Sxyz9995JfH2nB96+z5nDPN5a8/Dd/94gnSEkOt5koFjcpd5ROl0Fzt5/F3kRB94idpODEt7A/Jia094lEZwUxt4Ze/MS8N7FsDTWD96cDVGFH97CwXlH694+H4NcsN7IR4P/tN4XGJ3I1t6wQrW0wd65Lpj4+N9bkqHwyt8YHKMYu98x2e91RN92aghwHN+WMxmKr98rWhxjAN8TbSBR5N84oknk8d+2H2aXut8nS3WO6t+U1smAM9+0DuHO698n7OM1F9+X5TvjCuCHqqhCFeDKNRGGMOBeMR2xOeBba1OoyeAYH8V/xuCMcszm0eCckBxL0eCNVUuu7eAdBlyfzeAzJmma7uCE+HDio+DGmn1OuOCCh6ZJsuCcWcyV0+AsfPUuwuCIXxwAsOEiUC27OOGGbEBOC+E57YA8CuGJfdTwzuGSi9504OHL9O+7zOHFlzna9uGGJkWwF+Edkall7OGMht1j4uFT2vKioOE9b/yYBuFbfSUpD+KXPCgRHOIjB1yvBuIoOYFItOJL2qXAJOIbPKp/H+Kj7+cOHuJSge09LOK5xkxs/+IoirmIK+Ing/z0M+Ihu0BDG+J7108/JeJIcKus8uJWBbqr4+JE3gXASeM1yyiU1eOFqO3h9uOKoJf28+OsPpgCNuMxIbGv1uPCVu3ZQuNE5PFP4OMedJOh1+TAHcgUGORYzjr4BuQaxlQw5eRwn28EK+SDurC7MeQn9/JEDuRanPTe2eSHKyU+RuRSLS8gGuQ21rIjYOSCl9rSSeQ8s+Rms+RZUx7oLOVKVCjB5OVTJFShx+Ub1qvf1OUWeK9f6uU+sMOZU+UfYshw+uWVSMkgt+UZsMk+K+XGc90AJOWRGOMqLuUy4Pfp+OXCkQP6s+ViXlLZIeWYxoyrIOVhyZJH2eVPoJXPAeU0OayoNOUkUrIppeWSzsuR1OVcu+fiROXwUejJOeUcOQwVZeahIRoZyOYaLR3C7+YcQoMOo+Yc/4V3MOZjPrBV1+YXsbzp8OYxKPha9eaXeA1Jr+ZY1isBO+YnATHoC+Y6MDFbMOad9Ta+9eYVZFmcMubDf4nq0OY+OZq1WOa3FOigR+ZXWwxdN+YpvRK7CuaGiyOHzeZvAiam5uYdhC2qw+ZHRjS/TeYnu1/lDeY21Lu50uaURMBPGeZRVuu8S+ZOMQs/CeeHUx3aC+dHbS1sCucjczGpDuc0LTLnGucd5YuExecWS6Plx+cfy86Ay+dLoN3lEueQTfp6B+eSWC+8GudCmGZOX+e9fm+Y2+e3MroA3edQttdKQucz9ONG7OeBcOzhJudXjfYAzedSjiZ5AOhi0DiP8OgRp3HXvuiOvX5E2Oge1acqW+gsM7CI7OiEz+u/7+ggRPAY2ugpHPy0MuggawqZ3egZVxrqCegjCSisHOgdpCjq0+gkMy8CFegt/T/VNejSBF38A+gVjXQBHegq5nsJ/+iKKn4/tegZs4UF7ehP8pjsvegweNhY8eiFjlz4uegcHpr0neiqWqTNK+hH+6uL5+h7Jdy0/uiHfSZ6OOki2zHz6OnIDzvKFenwvEKRIumOlF0g8OmCo2XqGunCiYDOtelEcYyLFOlW4ZNW2ekZg57vzOkZCLny8OksrE92Cum3cYmlxumu/JnSyulTD7jT4Ol9hsFjtek/h8NDKumcjgaEJ+oc2wZaIup/pAyhQOo5Sz33suo+qkWO5OoQAFkzpeqc4WKSvOrIjGYqxuo5o5WPyupkw6Yezuq1C7raBOq89ccSLOo7W8hOFeo36edVFOqc6u/oN+rQESIeF+qPqjNuCuopOEbrweomLkp3ROp9vlaXr+od8V3XBuokyYQhIeqZK6Or3OqWD7t4ZeoqIMTwt+q6k82wLOqm/edM2eojnAU5tuoitQepvOoqpRdeCuqAbyU/OOqxgCvhGeqSEjSc+epCrzfW8OofkD+n1uoY+0kE7Ooi3FaB/OqJaJa+z+oUMdF+/uogWQD0+OvL8ULS1uuK/k3C4usbXHWEzus0jsFkGOsYSdWp1usZb4yC+esn6dYRW+sj9vnP5+u6Mfuv0+sfNBS9yezIzijKTOzjhjsfC+wYAD/DF+xjOURiBew+vFW8AuylEmy3C+y5g6BzAuyPRLTqC+wfEblC5+xPy9EcFex29tF7FOyQh+Ndwew7LApxG+yGN1Ob4ewh8FZy6ewYH8o2sexdS+qOv+xG3UgpweyCpUxyI+ymbZmy0ewWzLqZHuy3u79hI+xOL+PlKOwevPZYWOx4g/g99ewarfjg2eyXWEFPEe0YvEah6u2aE02wy+2tM00e4e0X1Fe40O2dv3WmF+0tRZ483+2xQaieCO1kT8CIAe0t2u41Pe2O1/ltG+1mNCjS8e3IYi0I9+162jT+Pu0mHM3gLe0ZzdWH3+3Mktm5Je2tDt2qEe1G0d0c+u3MmgLQ6e7MqAjkCO6+mS2Buu6U4DHxzu5KfUMnRe4ruFDf5e5cWleS0e7HoVgK1e4+IZvfxO4WxM/nHO6+CBJuBu6vDx4G2u6KhTcX8u4eH0KnEO4WOVzqA+6iBGCoz+5p/nCNvO7IznKeoe4VS3i5++49YbDY5u41bs33Ve6mudCmCO6egBr9Tu43pymK/O5rsjdaA+6dk2F5PO5FZ3dA5e4rcIGixO4Yf69GyO4hAPR52e4kWh086u9YniMLIu/EEzUCAu+xAkXS2e8X2UWYCO8qBVVLxu8W6mDrqu9lYmSvHu+iMGb/PO8rbH4Qy++of5vcIu9Mf5/o+u9IkuK6C+9dwOup0e+v8weVOO8h0yoot+++WS9NEu9CgkjUAu+WFGyR/+8lJ6R8uu85866F6O+MBfZ6BO8dhPYt5O+BrhUYU/A4oDAe3fCJ0keAD/Cd5kw0yfBIBlR10vAV/GtNKfA7kpw9E/AoJNHaOvBQROGy4vDI2OevIfBbzvwWAvA87fz17vAl+/8ns/AgTDzUBPAeMT4uvvCUo115vfAXYm5TvvAe3X2yF/BfEZN1FPBbItiYIPCmtOGs8vCFGuVy5vCBJ+xX2fAtIe2KLvCy3vHjM/CsQgMcK/AtvQxDI/CVEz7qLfCHM2Xf1fC1/mYiuPAhYqcNF/Au1dWKT/CrKd0ow/BEl+Yw6fAWhu/es/Al//5iQ/Cf2h1GIvGXsI6HuPEa745ftPF6uphV8PE1yqCUH/Gk/sEmyvGNh85O7fEwZN16Q/FeUuW0G/HKFfCJMvEfnAU2tvE32wgkMPEaAkBm/PGgT1EF1/EgupexPPE/EboK+vFOyb1j3/Fkwt3DKvEgkPfmOfFGkDgbJ/KlO0YX5fIkr2Wd/vIzFWanKvKDIWbVUfJ2eJ5iFvJwLKLO6PIhHaTO1PIZytQp4PK6k/YHC/LEg/r0DvKGqgCv6/IjUSUARfJZHjZr1vKerUo1WvKw9k8SDvKoQ2lbP/IsYaZQy/IXVa6t4/J0b8Gn3vKGc+eRU/KXZ+6JNvIeBu/7OfIxfh4WKfLDcSoMuPLH0D5cIPInKWEQLfKQCXgRG/LO+pkCy/IZrLuAyfImmd7BH/J7LOHXN/LFmCbO0POOL69yEPMoNq+G5PM/ybyNVPNTu8mKGvN2JsyL0POTK9Q4HPMjoDtU+vMWL2l0yfOdaHIGufPS2ozIufMhz5PZS/PF2qxG3/MXD7x89vM1APnSG/M6WQf+yfSHnSdG1PSf9CiYU/QuGjqhA/QUe1xiS/SeLmXB/PRRJ26Dv/TIkndRufRe0KiNHvR3h6lS4vQh48dsLvQ6MNHX4vQgB/4J3/Qo6S3xOvQsk2ux8PQfv3R71PSNYJ3hE/SJgKSc0vQoXam/MfRgVs4CTfQr";function H0(){let i=new DataView(Uint8Array.from(atob(eS),t=>t.charCodeAt(0)).buffer);return Array.from({length:i.byteLength/6},(t,e)=>({ra:i.getUint16(e*6,!0)/65535*360,dec:i.getInt16(e*6+2,!0)/300,magnitude:i.getUint8(e*6+4)/40-1.5,color:i.getUint8(e*6+5)/100-.4}))}var vs=1100,Gc=.8,yd=i=>new N(...i).divideScalar(255),W0="varying vec3 dir; void main() { dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",nS=`varying vec3 dir; uniform vec3 zenith, horizon, beam, sun; uniform float day;
void main() {
  vec3 d = normalize(dir);
  vec3 c = mix(horizon, zenith, pow(clamp(d.y, 0., 1.), .55));
  float near = degrees(acos(clamp(dot(d, sun), -1., 1.)));
  c = mix(c, beam, day * .55 * exp(-near / 9.));
  c = mix(c, vec3(1., .98, .92), day * (1. - smoothstep(${Gc.toFixed(2)}, ${(Gc+.25).toFixed(2)}, near)));
  gl_FragColor = vec4(c, 1.);
}`,iS=`varying vec3 dir; uniform vec3 sun; uniform float strength;
void main() {
  vec3 n = normalize(dir);
  float sea = .5 + .5 * sin(n.x * 5. + 1.7 * sin(n.y * 4. + n.z * 3.));
  gl_FragColor = vec4(vec3(.98, .96, .9) * smoothstep(-.04, .16, dot(n, sun)) * (.8 + .2 * sea) * strength, 1.);
}`,sS=`attribute float size; attribute vec3 tint; varying vec3 c; uniform float show, dots;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  float height = normalize(w.xyz - cameraPosition).y;
  c = tint * show * smoothstep(.0, .12, height);
  gl_PointSize = size * dots;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,rS="varying vec3 c; void main() { gl_FragColor = vec4(c * smoothstep(.5, .2, length(gl_PointCoord - .5)), 1.); }",Vc=class{group=new _e;dome={zenith:{value:new N},horizon:{value:new N},beam:{value:new N},sun:{value:new N},day:{value:0}};moonlight={sun:this.dome.sun,strength:{value:1}};night={show:{value:0},dots:{value:1}};moon;stars;constructor(){let t={depthWrite:!1,fog:!1,toneMapped:!1},e={...t,transparent:!0,blending:hs},n=new ie(new qe(vs,32,24),new dn({...t,uniforms:this.dome,vertexShader:W0,fragmentShader:nS,side:$e}));n.renderOrder=-1,this.moon=new ie(new qe(vs*.9*Math.tan(Gc*Math.PI/180),32,24),new dn({...e,uniforms:this.moonlight,vertexShader:W0,fragmentShader:iS}));let s=H0(),r=new ve,o=[],a=[],l=[];for(let c of s){let[h,u]=[Re.degToRad(c.ra),Re.degToRad(c.dec)];o.push(vs*.95*Math.cos(u)*Math.cos(h),vs*.95*Math.cos(u)*Math.sin(h),vs*.95*Math.sin(u));let p=Math.min(1,Math.max(0,(4.8-c.magnitude)/5));a.push(2.6+4.2*p**1.5);let f=Math.min(1,Math.max(0,(c.color+.2)/1.8)),d=[.75+.25*f,.86,1-.38*f].map(_=>_*(.6+.4*Math.sqrt(p)));l.push(...d)}r.setAttribute("position",new ee(o,3)),r.setAttribute("size",new ee(a,1)),r.setAttribute("tint",new ee(l,3)),this.stars=new Zr(r,new dn({...e,uniforms:this.night,vertexShader:sS,fragmentShader:rS})),this.stars.matrixAutoUpdate=!1,this.group.add(n,this.moon,this.stars);for(let c of this.group.children)c.frustumCulled=!1}set(t,e){this.dome.zenith.value.copy(yd(e.zenith)),this.dome.horizon.value.copy(yd(e.horizon)),this.dome.beam.value.copy(t.sun.altitude>-1?yd(e.beam):new N(1,.5,.28)),this.dome.sun.value.set(...t.sun.direction),this.dome.day.value=Re.smoothstep(t.sun.altitude,-10,0),this.moon.position.set(...t.moon.direction).multiplyScalar(vs*.9),this.moon.visible=t.moon.altitude>-Gc,this.moonlight.strength.value=.45+.55*e.stars,this.night.show.value=e.stars,this.stars.visible=e.stars>0;let[n,s,r]=t.stars;this.stars.matrix.set(...n,0,...s,0,...r,0,0,0,0,1),this.stars.matrixWorldNeedsUpdate=!0}follow(t,e){this.group.position.copy(t.position),this.group.scale.setScalar(t.far>1400?t.far*.75/vs:1),this.night.dots.value=e}dispose(){for(let t of this.group.children)t.geometry.dispose(),t.material.dispose()}};var K0=["front","left","back","right","top","sky"],qc=["isometric","perspective"],oS={start:[-.7,.2,.9],front:[-.12,.07,1],left:[-1,.1,0],back:[-.12,.1,-1],right:[1,.1,0],top:[0,1,.02]},aS={start:[-.28,1.35,.55],front:[0,1,.8],left:[-.8,1,0],back:[0,1,-.8],right:[.8,1,0],top:[0,1,.001]},X0={start:[-1,1,1],front:[-.2,.72,1],left:[-1,.72,.2],back:[-.2,.72,-1],right:[1,.72,.2],top:[0,1,.03]},lS={start:[-.7,.9,-1],front:[-.2,.9,1],left:[-1,.25,-.12],back:[-.7,.9,-1],right:[1,.25,-.12],top:[0,1,-.001]},cS={start:[-1,2.4,1],front:[-.2,1.7,1],left:[-1,1.7,.2],back:[-.2,1.7,-1],right:[1,1.7,.2],top:[0,1,.03]},q0={isometric:1,perspective:36},Vi=i=>Math.tan(Re.degToRad(i/2)),hS=22,Y0=2.6,uS=1.5,Z0="#ffb300",dS=24,Hc=5,vd=3,Wc=66,Sr=i=>new jt().setRGB(i[0]/255,i[1]/255,i[2]/255,ke);function bd(i){i.traverse(t=>{if(t instanceof ie)for(let e of[t.material].flat())Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:1})})}var Xc=class{constructor(t,e,n,s,r,o,a,l,c,h,u,p,f,d,_){this.plan=e;this.onRoom=a;this.onItem=l;this.style=c;this.cutaway=h;this.named=u;this.ids=p;this.onSpot=f;this.free=d;this.onPin=_;this.data=e.structure.outside,this.xray=new kc(e),this.open=o,this.names.className="names",this.renderer=new pc({canvas:this.canvas,antialias:!0}),t.append(this.canvas,this.names);let g=this.renderer;g.shadowMap.enabled=!0,g.shadowMap.type=ls,g.shadowMap.autoUpdate=!1,g.shadowMap.needsUpdate=!0;let{W:m,back1:v}=this.data,y=this.beam;y.target.position.set(m/2,0,-v/2),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.bias=-6e-4,y.shadow.normalBias=.16,Object.assign(y.shadow.camera,{left:-Wc,right:Wc,top:Wc,bottom:-Wc,near:1,far:360}),this.scene.fog=new Xr("#fff",260,900),this.build(n,s),this.plinth=new zc(this.data),this.scene.add(this.plinth.sides,this.dome.group,this.xray.markers,this.line,this.ambient,y,y.target),this.setSky(r),this.ctl=new Fc(this.cam,this.canvas),this.ctl.addEventListener("change",()=>{this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.draw()}),this.listenForTaps(),this.ctl.addEventListener("start",()=>{this.touched=!0,cancelAnimationFrame(this.flying)}),this.resize=new ResizeObserver(()=>{let M=t.clientWidth,w=t.clientHeight;!M||!w||(g.setPixelRatio(Math.min(devicePixelRatio,2)),g.setSize(M,w,!1),this.cam.aspect=M/w,this.moveMiddle(),this.touched||this.fly(!0),this.draw())}),this.resize.observe(t)}plan;onRoom;onItem;style;cutaway;named;ids;onSpot;free;onPin;canvas=document.createElement("canvas");renderer;scene=new qr;cam=new Ke(36,1,2,1400);ctl;house;brick;roomLights=new Map;notes=new Map;panes;lamps;roomLamps=new Map;items=[];glows=Ms;beam=new fo;ambient=new co;dome=new Vc;sky;resize;pending=0;flying=0;aim="start";touched=!1;plinth;data;open;lifts;rooms;built=new Map;viewer=[-1,-1];names=document.createElement("div");labels=[];xray;marks=[];systemsOn=!1;spot;frame;line=new _e;levels=[];air=document.createElement("div");heat;pins=[];degrees=[];tags=[];runs=[];pulses=[];beating=0;middle=new Mt;focus;show(t){this.aim=t,this.touched=!1,this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches)}setStyle(t){t!==this.style&&(this.style=t,this.show(this.aim))}isUnder=()=>!!this.open&&Xe(this.open,this.plan.structure).z<0;isModel=()=>this.style==="isometric"&&this.aim!=="sky";dress(){let t=this.isModel(),e=this.renderer;e.clippingPlanes=t?this.plinth.planes:[],e.toneMapping=t?go:mo,e.toneMappingExposure=t?1.1:1.15,this.plinth.sides.visible=t&&!this.isGlass()&&!this.isUnder(),this.lightRooms();let n=this.scene.fog;[n.near,n.far]=t?[1e6,2e6]:[260,900]}openFloor(t,e=!1){this.open=t,this.lifts=!t&&e?b0(this.plan.structure):void 0,this.showRooms(),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.show("start"),this.draw()}get isApart(){return!!this.lifts}nearest=()=>this.open||this.lifts||this.frame?7:14;setItems(t,e){this.xray.clear(),this.scene.remove(this.house),Mr(this.house),this.build(t,e),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}build(t,e){let{root:n,brick:s,panes:r,lamps:o}=P0(this.data,t,e);this.items=t,this.brick=s,this.house=n,this.panes=r,this.lamps=o,bd(n),this.scene.add(n),this.showRooms()}showRooms(){let t=this.open;this.stopRuns(),this.xray.clear();for(let{root:s}of this.built.values())this.scene.remove(s),Mr(s);this.built.clear(),this.rooms=void 0;let e=(t?.rooms??[]).filter(s=>s.name&&s.kind!=="outdoor"),n=t?`3D model of the ${t.name.toLowerCase()}: ${e.map(s=>s.name).join(", ")}`:`3D model of the house${this.lifts?" with its floors pulled apart":""}`;this.canvas.setAttribute("aria-label",`${n}. Drag to turn it`),this.roomLights=new Map,this.roomLamps=new Map,this.labels=e.map(({id:s,name:r,rect:o,label:a=o})=>{let[l,c,h,u]=a,p=document.createElement("div");return{id:s,name:r,at:new N(l+h/2,0,-(c+u/2)),area:h*u,el:p}}).sort((s,r)=>r.area-s.area),this.writeNotes(),this.showSystems()}isGlass=()=>this.systemsOn||!!this.heat||!!this.spot||!!this.frame;isCut=()=>this.cutaway&&!!this.open&&!this.isGlass();pullApart(t){let{structure:e}=this.plan;return e.floors.map(n=>{let s=this.built.get(n.id);if(!s){let r=this.items.map(o=>hd(o,e,t));s=_d(this.plan,n,this.brick,r),s.root.position.y+=t.get(n.id),bd(s.root),this.scene.add(s.root),this.built.set(n.id,s)}return s.root})}pickWalls(){let t=this.open;if(!t)return;let e=this.isCut(),n=e?this.viewer.join():"",s=this.built.get(n);s||(s=_d(this.plan,t,this.brick,this.items,e?{low:Y0,viewer:this.viewer}:void 0),bd(s.root),this.scene.add(s.root),this.built.set(n,s));for(let{root:a}of this.built.values())a.visible=a===s.root;this.rooms=s.root,this.roomLights=s.lights,this.roomLamps=s.lamps;let{z:r,ceiling:o}=Xe(t,this.plan.structure);for(let{at:a}of this.labels)a.y=r+(e?Y0:o)}turnWalls(){let{x:t,z:e}=this.cam.position.clone().sub(this.ctl.target).normalize(),n=(r,o)=>Math.abs(r)<.05?o:r>0?1:-1,s=[n(t,this.viewer[0]),n(-e,this.viewer[1])];s.join()!==this.viewer.join()&&(this.viewer=s,this.isCut()&&this.showWalls())}showWalls(){this.showSystems(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}setCutaway(t){this.cutaway=t,this.open&&this.showWalls()}setNames(t,e){this.named=t,this.ids=e,this.showNames(),this.draw()}showNames(){for(let{item:t,el:e}of this.tags)e.firstElementChild.textContent=this.written(t).join(`
`);this.names.replaceChildren(...[...this.named?this.labels:[],...this.shownDegrees(),...this.shownTags(),...this.levels,...this.pulses].map(t=>t.el),this.air,...this.pins.map(t=>t.el))}setFocus(t){this.focus=t,this.showNames(),this.draw()}shownDegrees=()=>this.named&&this.open?this.degrees.filter(({id:t})=>!this.notes.get(t)?.text):this.degrees;shownTags=()=>this.tags.filter(({item:t})=>this.written(t).length);written=t=>bc(t,{named:this.named,ids:this.ids,focus:this.focus});listenForTaps(){let t;this.canvas.addEventListener("pointerdown",e=>t=e.isPrimary&&e.button===0?e:void 0),this.canvas.addEventListener("pointercancel",()=>t=void 0),this.canvas.addEventListener("pointerup",e=>{let n=t&&e.isPrimary&&e.timeStamp-t.timeStamp<500&&Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<8;if(t=void 0,this.spot){let o=n?this.spotAt(e):void 0;o&&this.onSpot(o);return}let s=n?this.itemAt(e):void 0;if(s)return this.onItem(s);let r=n?this.roomAt(e):void 0;r&&this.onRoom(r)})}itemAt({clientX:t,clientY:e}){let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a={id:"",far:hS},l=new N;for(let{id:c,points:h}of this.xray.tags)for(let u of h){if(l.copy(u).project(this.cam),l.z>=1)continue;let p=Math.hypot((l.x+1)/2*r+n-t,(1-l.y)/2*o+s-e);p<a.far&&(a={id:c,far:p})}return a.id||void 0}roomAt({clientX:t,clientY:e}){if(!this.rooms)return;let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a=new or;a.setFromCamera(new Mt((t-n)/r*2-1,1-(e-s)/o*2),this.cam);let l=a.intersectObject(this.rooms).find(({object:c})=>c instanceof ie);for(let c=l?.object??null;c&&c!==this.rooms;c=c.parent)if(this.notes.get(c.name)?.lights)return c.name}setSystems(t,e,n){this.marks=t,this.systemsOn=e,this.focus=n,this.showGlass()}setHeat(t){!t&&!this.heat||(this.heat=t,this.showGlass())}setSpot(t){let e=!!this.spot;if(this.spot=t,e!==!!t)return this.showGlass();this.drawLine(),this.showNames(),this.draw()}setFrame(t){t!==!!this.frame&&(this.dropFrame(),t&&(this.frame=S0(this.data)),this.frame&&this.scene.add(this.frame),this.showGlass(),this.show(t?"back":"start"))}dropFrame(){this.frame&&(this.scene.remove(this.frame),Mr(this.frame),this.frame=void 0)}setPins(t){let e=new Map(this.pins.map(n=>[JSON.stringify(n.pin),n]));this.pins=t.map(n=>{let s=e.get(JSON.stringify(n));if(s)return s;let r=document.createElement("div");return r.append(V0(n,ta(n),this.onPin)),{pin:n,el:r}}),this.showNames(),this.draw()}shows({floor:t,off:e}){return this.aim==="sky"?!1:!this.open||t===this.open.id&&e!=="above"&&(e!=="outside"||!this.isUnder())}placePins(t,e,n){let{structure:s}=this.plan;for(let{pin:r,el:o}of this.pins){let{spot:a}=r,l=s.floors.find(x=>x.id===a.floor),[c,h]=a.at,u=a.off==="above"?zo(l,s).z+(this.lifts?this.lifts.get(l.id)+br:0):this.levelOf(l),p=new N(c,u+(a.off?.5:2.5),-h).project(this.cam),f=this.shows(a)&&p.z<1;if(o.style.visibility=f?"":"hidden",!f)continue;let[d,_]=[o.offsetWidth,o.offsetHeight],[g,m]=[(p.x+1)/2*t-d/2,(1-p.y)/2*e-_],{level:v}=r.cues[0].kind,M=(v==="info"?[[0,0]]:[0,-1,1,-2,2].flatMap(x=>[0,1,-1].map(S=>[S,x]))).map(([x,S])=>new DOMRect(g+x*(d+2),m+S*(_+2),d,_)),w=M.find(x=>n.every(S=>x.left>=S.right||x.right<=S.left||x.top>=S.bottom||x.bottom<=S.top));if(!w&&v==="info"){o.style.visibility="hidden";continue}let T=w??M[0];n.push(T),o.style.transform=`translate(${T.x.toFixed(1)}px, ${T.y.toFixed(1)}px)`}}setAir(t){this.air.hidden=!t;let e=document.createElement("span");e.className="air",e.textContent=t,this.air.replaceChildren(e),this.draw()}levelOf=t=>Xe(t,this.plan.structure).z+(this.lifts?.get(t.id)??0);drawLine(){for(let h of this.line.children)h.geometry.dispose(),h.material.dispose();if(this.line.clear(),this.levels=[],!this.spot)return;let[t,e]=this.spot,n=(h,u)=>{let p=new ie(h,new Un({color:Z0,transparent:!0,depthTest:!1,toneMapped:!1,side:we}));p.renderOrder=20,p.position.set(t,u,-e),this.line.add(p)},{floors:s}=this.plan.structure,r=new Map(s.map(h=>[h.id,this.levelOf(h)]));for(let h of this.plan.links?.readings?.places??[]){let u=s.find(p=>p.id===h.above);u&&r.set(h.id,zo(u,this.plan.structure).z+(this.lifts?this.lifts.get(u.id)+br:0))}let o=Lc(this.plan,[],this.spot).filter(({id:h})=>!this.open||h===this.open.id),a=o.map(({id:h})=>r.get(h)),l=Math.min(...a),c=this.open?l+Xe(this.open,this.plan.structure).ceiling:Math.max(...a)+2;n(new Ae(.13,.13,c-l,8),(c+l)/2),o.forEach(({id:h,name:u,room:p},f)=>{n(new os(.45,.75,32).rotateX(-Math.PI/2),a[f]+.1);let d=document.createElement("div"),_=document.createElement("span");_.className="tag",_.style.setProperty("--system",Z0),_.textContent=this.plan.structure.floors.some(g=>g.id===h)?p:u,d.append(_),this.levels.push({id:h,at:new N(t,a[f],-e),el:d})})}spotAt({clientX:t,clientY:e}){let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a=new or;return a.setFromCamera(new Mt((t-n)/r*2-1,1-(e-s)/o*2),this.cam),(this.open?[this.open]:this.plan.structure.floors).flatMap(c=>{let h=a.ray.intersectPlane(new Fe(new N(0,1,0),-this.levelOf(c)),new N);return h&&sd(c,[h.x,-h.z])?[{at:[h.x,-h.z],far:h.distanceTo(this.cam.position)}]:[]}).sort((c,h)=>c.far-h.far)[0]?.at}showGlass(){this.showSystems(),this.showLights(),this.dress(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}focusOn(t){let e=this.xray.tags.find(r=>r.id===t)?.at;if(!e)return;this.focus=t,this.showNames(),this.touched=!0,this.aim==="sky"&&(this.aim="start");let n=q0[this.style],s=this.cam.position.clone().sub(this.ctl.target).setLength(24*Vi(36)/Vi(n)).add(e);this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches,{from:s,at:e.clone(),fov:n,area:this.free()[0]})}setRunning(t){this.runs=t,this.drawRuns(),this.showNames(),this.draw()}stopRuns(){cancelAnimationFrame(this.beating);for(let{pulse:t}of this.pulses)t.dispose();this.pulses=[]}drawRuns(){this.stopRuns();let t=[...this.built.values()].map(({root:e})=>e);this.pulses=this.runs.flatMap(({item:e,text:n})=>{if(this.open?e.floor!==this.open.id:!this.isGlass())return[];let s=[];for(let l of t)l.traverse(c=>{c.userData.item===e.id&&s.push(c)});let r=new xc(e,this.levelOf(this.plan.structure.floors.find(l=>l.id===e.floor)),s);this.scene.add(r.root);let o=document.createElement("div"),a=document.createElement("span");return a.className="tag",a.style.setProperty("--system",ms),a.textContent=n,o.append(a),[{id:e.id,pulse:r,at:r.at,el:o}]}),this.pulses.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&this.beat()}beat(){let t=0,e=n=>{if(this.beating=requestAnimationFrame(e),!(n-t<1e3/dS)){t=n;for(let{pulse:s}of this.pulses)s.move(n/1e3);this.pending||this.renderer.render(this.scene,this.cam)}};this.beating=requestAnimationFrame(e)}showSystems(){this.stopRuns(),this.xray.clear(),this.pickWalls();let t=this.isCut(),e=this.open&&Er.indexOf(this.open.id),n=new Set(this.marks.filter(({item:a})=>this.lifts||a.floor===this.open?.id).map(({item:a})=>a.id)),{lifts:s}=this,r=this.isUnder()||!!s,o=new Map(this.items.flatMap(a=>a.level&&s?.has(a.level)?[[a.id,s.get(a.level)]]:[]));for(let a of this.house.children){let l=a.userData;a.position.y=o.get(l.item??"")??0,a.visible=!r&&!(l.porch&&this.frame)&&!R0(l,e)&&!(t&&l.storey===e&&C0(l,this.viewer))||n.has(l.item??"")}if(s){let a=this.marks.map(l=>({...l,item:hd(l.item,this.plan.structure,s)}));this.xray.show([this.house,...this.pullApart(s)],a,void 0,s,this.heat,this.isGlass())}else this.xray.show(this.rooms?[this.house,this.rooms]:[this.house],this.marks,this.open,void 0,this.heat,this.isGlass());this.beam.castShadow=!this.isGlass(),this.tags=this.xray.tags.map(({id:a,item:l,color:c,at:h})=>{let u=document.createElement("div"),p=document.createElement("span");return p.className="tag",p.style.setProperty("--system",c),u.append(p),{id:a,item:l,at:h,el:u}}),this.degrees=this.xray.heatTags.map(({spot:{id:a,text:l,humidity:c,color:h},name:u,at:p})=>{let f=document.createElement("div"),d=document.createElement("span");d.className="degrees",d.style.setProperty("--system",h);let _=document.createElement("small");return _.textContent=c??"",d.append(u?`${u} ${l}`:l,...c?[_]:[]),f.append(d),{id:a,at:p,el:f}}),this.drawLine(),this.drawRuns(),this.showNames()}setNotes(t){this.notes=t,this.writeNotes(),this.draw()}writeNotes(){for(let{id:t,name:e,el:n}of this.labels){let s=this.notes.get(t),r=s?.lights?"button":"span",o=n.firstElementChild;if(o?.localName!==r&&(o=document.createElement(r),r==="button"&&(o.type="button",o.dataset.room=t,o.addEventListener("click",()=>this.onRoom(t))),n.replaceChildren(o)),o.replaceChildren(e),s?.lights){let a=document.createElement("i");a.className=s.on?"bulb on":"bulb",o.prepend(a),o.setAttribute("aria-label",[e,s.spoken,`${s.on} of ${s.lights} lights on`].filter(Boolean).join(", "))}if(s?.text){let a=document.createElement("small");a.textContent=s.text,o.append(a)}}}placeNames(){let{clientWidth:t,clientHeight:e}=this.canvas,n=[],s=({id:u})=>this.notes.has(u)?0:1,r=({id:u})=>u===this.focus?0:1,o=this.named?this.labels:[],a=this.shownTags(),l=[...this.pulses,...this.levels,...a.sort((u,p)=>r(u)-r(p))],c=[...l,...this.shownDegrees(),...[...o].sort((u,p)=>s(u)-s(p))],h=c.map(({el:u})=>[u.offsetWidth,u.offsetHeight]);this.placePins(t,e,n),this.placeAir(t,e,n),c.forEach(({at:u,el:p},f)=>{let d=u.clone().project(this.cam),[_,g]=h[f],m=new DOMRect((d.x+1)/2*t-_/2,(1-d.y)/2*e-g*(f<l.length?1.6:.5),_,g),v=()=>d.z<1&&n.every(w=>m.left>w.right||m.right<w.left||m.top>w.bottom||m.bottom<w.top),y=v();!y&&f<this.pulses.length&&(m.y+=g*3.4,y=v());let M=f-(l.length-a.length);if(!y&&M>=0&&M<a.length){let[w,T]=[m.x,m.y],x=_/2+9;for(let[S,P]of[[x,1.1],[-x,1.1],[0,2.2],[x,.2],[-x,.2]])if(m.x=w+S,m.y=T+P*g,y=v())break}y&&n.push(m),p.style.visibility=y?"":"hidden",p.style.transform=`translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`})}placeAir(t,e,n){let{floors:s}=this.plan.structure,r=this.open??(this.lifts?s.reduce((g,m)=>this.levelOf(m)<this.levelOf(g)?m:g):void 0),o=r?this.boxOf(r):new en(new N(0,0,-this.data.back1),new N(this.data.W,0,0)),a=r?this.levelOf(r):0,h=[o.min.x-Hc,o.max.x+Hc].flatMap(g=>[o.min.z-Hc,o.max.z+Hc].map(m=>new N(g,a,m))).reduce((g,m)=>m.distanceTo(this.cam.position)<g.distanceTo(this.cam.position)?m:g).project(this.cam),u=!this.air.hidden&&this.aim!=="sky"&&h.z<1;if(this.air.style.visibility=u?"":"hidden",!u)return;let[p,f]=[this.air.offsetWidth,this.air.offsetHeight],d=Re.clamp((h.x+1)/2*t-p/2,12,Math.max(12,t-p-12)),_=Re.clamp((1-h.y)/2*e-f/2,72,Math.max(72,e-f-(t>=600?80:28)));n.push(new DOMRect(d,_,p,f)),this.air.style.transform=`translate(${d.toFixed(1)}px, ${_.toFixed(1)}px)`}setGlows(t){this.glows=t,this.showLights(),this.draw()}showLights(){let t=1-Re.smoothstep(this.sky.sun.altitude,-6,10),e=s=>s?qi(s)*(.1+1.1*t):0,n=(s,r)=>{s.emissiveIntensity=e(r),r&&s.emissive.copy(Sr(r.color))};for(let[s,r]of this.panes)n(r,this.glows.windows.get(s));for(let[s,{color:r}]of this.roomLights){let o=this.glows.rooms.get(s);r.value.set(0),o&&r.value.copy(Sr(o.color)).lerp(new jt("#fff"),.35),r.value.multiplyScalar(o?qi(o)*(.35+1.5*t):0)}for(let[s,{glass:r,lights:o,halo:a}]of[...this.lamps,...this.roomLamps]){let l=this.glows.lamps.get(s);n(r,l),a&&(r.emissiveIntensity=l?qi(l)*(.7+.6*t):0,a.opacity=l?qi(l)*(.3+.35*t):0,l&&a.color.copy(Sr(l.color)));for(let{light:c,power:h}of o)c.intensity=h*e(l),l&&c.color.copy(Sr(l.color))}}setSky(t){this.sky=t;let e=nd(t);this.dome.set(t,e),this.scene.fog.color.copy(Sr(e.horizon)),this.beam.color.copy(Sr(e.beam)),this.beam.intensity=e.power,this.beam.position.set(...e.from).multiplyScalar(170).add(this.beam.target.position);let n=e.stars;this.ambient.color.set("#dcebf5").lerp(new jt("#8fa6d8"),n),this.ambient.groundColor.set("#a39d86").lerp(new jt("#5a6076"),n),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}lightRooms(){let{ambient:t,stars:e}=nd(this.sky),n=this.open?Math.max(t,uS):t;this.ambient.intensity=n*(this.isModel()?1.25+.5*e:1)}dispose(){this.dropFrame(),cancelAnimationFrame(this.pending),cancelAnimationFrame(this.flying),this.stopRuns(),this.resize.disconnect(),this.ctl.dispose(),this.spot=void 0,this.drawLine(),this.xray.clear(),Mr(this.house);for(let{root:t}of this.built.values())Mr(t);this.beam.dispose(),this.dome.dispose(),this.plinth.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove(),this.names.remove()}draw=()=>{this.pending||=requestAnimationFrame(()=>{this.pending=0,this.dome.follow(this.cam,this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.cam),this.placeNames()})};focusLens(){let t=this.cam.position.distanceTo(this.ctl.target),e=Math.max(1,Vi(36)/Vi(this.cam.fov));this.ctl.minDistance=this.nearest()*e,this.ctl.maxDistance=230*e,[this.cam.near,this.cam.far]=t>500?[t*.5,t*2]:[2,1400],this.cam.updateProjectionMatrix()}keepAboveGround(){let{target:t}=this.ctl,e=this.cam.position.distanceTo(t);this.ctl.maxPolarAngle=Math.acos(Re.clamp((vd-t.y)/e,-.95,.95))}pose(){let{W:t,back1:e}=this.data;if(this.aim==="sky")return this.skyPose();if(this.open)return this.roomPose(this.open,(this.style==="isometric"?cS:aS)[this.aim]);if(this.lifts)return this.apartPose(this.lifts,X0[this.aim]);if(this.frame)return this.fit(new en().setFromObject(this.frame),lS[this.aim],.88);if(this.style==="isometric")return this.modelPose(X0[this.aim]);let n=this.aim==="start"?new N(t/2-3,5,-11):this.aim==="front"?new N(t/2-1,5,0):new N(t/2,8,-e/2+3);return{at:n,from:new N(...oS[this.aim]).setLength(this.distance(this.aim)).add(n),fov:36}}roomPose=(t,e)=>this.fit(this.boxOf(t),e);apartPose(t,e){let n=new en;for(let s of this.plan.structure.floors)n.union(this.boxOf(s).translate(new N(0,t.get(s.id),0)));return(this.heat?.above.length||this.spot)&&(n.max.y+=br+1),this.fit(n,e)}boxOf(t){let{z:e,ceiling:n}=Xe(t,this.plan.structure),s=new en;for(let{kind:r,rect:o}of t.rooms){if(r!=="room")continue;let[a,l,c,h]=o;s.expandByPoint(new N(a-t.wall,e,-(l-t.wall))),s.expandByPoint(new N(a+c+t.wall,e+n,-(l+h+t.wall)))}return s}modelPose(t){let{W:e,back1:n,frontPorch:s,top:r}=this.data;return this.fit(new en(new N(-6,-5,-n-6),new N(e+4,r+2,-s.rect[2]+4)),t,.84)}moveMiddle(){let{clientWidth:t,clientHeight:e}=this.canvas;t&&e&&this.cam.setViewOffset(t,e,-this.middle.x,-this.middle.y,t,e)}fit(t,e,n=.94){let s=q0[this.style],r=t.getCenter(new N),o=new N(...e).normalize(),a=new N(0,1,0).cross(o).normalize(),l=o.clone().cross(a),c=this.canvas.clientHeight||1,h=({w:_,h:g})=>{let[m,v]=[_,g].map(M=>Vi(s)*n*M/c),y=0;for(let M=0;M<8;M++){let w=new N(...[0,1,2].map(T=>(M&1<<T?t.max:t.min).getComponent(T))).sub(r);y=Math.max(y,w.dot(o)+Math.max(Math.abs(w.dot(a))/m,Math.abs(w.dot(l))/v))}return y},[u,p]=this.free().map(_=>[h(_),_]).reduce((_,g)=>g[0]<_[0]?g:_),f=Math.min(1,h({...p,w:1e6})/u)*p.h,d=Re.clamp((c-f)/2,p.y,p.y+p.h-f);return{at:r,from:o.multiplyScalar(u).add(r),fov:s,area:{...p,y:d,h:f}}}skyPose(){let{W:t,back1:e,site:n}=this.data,{sun:s,moon:r}=this.sky,o=s.altitude>-1?s:r.altitude>3&&r.lit>.03?r:void 0,[a,,l]=o?.direction??Pc(180,0,Ic(n)),c=new N(a,0,l).normalize(),h=new N(t/2,0,-e/2).addScaledVector(c,-75);h.add(new N(-c.z,0,c.x).multiplyScalar(22)).setY(vd);let u=Re.degToRad(Re.clamp((o?.altitude??45)-18,12,55));return{from:h,at:h.clone().addScaledVector(c,75).setY(vd+75*Math.tan(u)),fov:60}}distance(t){let e=36*Math.PI/360,n=Math.atan(Math.tan(e)*this.cam.aspect),s={front:14,back:15,start:25,top:24,left:34,right:34}[t],r={front:30,back:34,start:38,top:12,left:12,right:12}[t];return Math.max(s/Math.tan(n),(t==="top"?36:19)/Math.tan(e))+r}fly(t,e=this.pose()){cancelAnimationFrame(this.flying),this.dress();let n=e.at,s=new Qn().setFromVector3(e.from.clone().sub(n)),r=this.cam.fov,o=e.fov/r,a=new Qn().setFromVector3(this.cam.position.clone().sub(this.ctl.target)),l=[a.radius*Vi(r),s.radius*Vi(e.fov)],c=this.ctl.target.clone(),{clientWidth:h,clientHeight:u}=this.canvas,p=this.middle.clone(),{x:f,y:d,w:_,h:g}=e.area??{x:0,y:0,w:h,h:u},m=new Mt(f+_/2-h/2,d+g/2-u/2),v=performance.now(),y=s.theta-a.theta;y-=Math.round(y/(2*Math.PI))*2*Math.PI;let M=w=>{let T=t?1:Math.min(1,Math.max(0,w-v)/600),x=T*T*(3-2*T);this.cam.fov=r*o**x,this.middle.lerpVectors(p,m,x),this.moveMiddle();let S=(l[0]+(l[1]-l[0])*x)/Vi(this.cam.fov),P=new Qn(S,a.phi+(s.phi-a.phi)*x,a.theta+y*x);this.ctl.target.lerpVectors(c,n,x),this.cam.position.setFromSpherical(P).add(this.ctl.target),this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.ctl.update(),this.draw(),T<1&&(this.flying=requestAnimationFrame(M))};M(v)}};var Md=class extends HTMLElement{house;problem="";versionChecked=!1;houseJson="";lastHass;items=[];lit;glows=Ms;sensors;readings=new Map;view="3d";floor=0;inside=!1;heat;heatPanel;spot;spotPanel;watch;cues=[];cuesOn=new Set(Cn.filter(t=>t.on).map(t=>t.id));cueText="";cuePanel;alerts;examples=!1;asked=0;runs=[];live;runsOpen=!1;setting=[];apart=!1;frame=!1;style3d="isometric";cutaway=!0;named=!1;ids=!1;idsToggle=document.createElement("button");three;zoom;stage;places;placesToggle;tabs=[];bar;opened;roomPanel;room;roomText="";notesText="";modes;levels;choices;picked;look;tick=0;skyPanel;back=document.createElement("button");near=!1;item;systems=new vc(()=>{this.item=void 0,this.showSystems()},t=>this.findItem(t),t=>this.showBack(t));day;time;now;constructor(){super();let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${Dd}</style><ha-card><div class="stage"></div>
      <div class="outer" hidden><button type="button" aria-controls="places"></button><dl class="places" id="places" hidden></dl></div>
      <div class="live"><div class="alerts" role="status"></div><div class="running" role="status"></div></div>
      <div class="corner"><div class="set modes" role="group" aria-label="View"></div>
      <div class="set levels" role="group" aria-label="Floor"></div></div></ha-card>`;let e=t.querySelector("ha-card");this.stage=t.querySelector(".stage"),this.places=t.querySelector(".places"),this.live=t.querySelector(".running"),this.alerts=t.querySelector(".alerts"),this.live.style.setProperty("--running",ms),this.placesToggle=t.querySelector(".outer button"),this.modes=t.querySelector(".modes"),this.levels=t.querySelector(".levels"),this.bar=document.createElement("div"),this.bar.className="bar",this.cuePanel=this.addTab("cues","Cues","bell"),this.cuePanel.classList.add("cues");let n=this.addTab("view","View","rotate");n.innerHTML='<div class="sides" role="group" aria-label="Side of the house"></div><div class="set looks" role="group" aria-label="Look of the 3D view"></div><div class="set looks walls" role="group" aria-label="Walls of the rooms"></div><div class="set looks porch" role="group" aria-label="Back porch"></div><div class="boards"></div>',this.choices=n.querySelector(".sides"),this.addTab("systems","Systems","systems").append(this.systems.element),this.back.type="button",this.back.className="back",this.back.hidden=!0,this.back.append(oi("back"),"All systems"),this.back.addEventListener("click",()=>this.systems.showAll()),this.tab("systems").panel.querySelector("header").prepend(this.back),this.idsToggle.type="button",this.idsToggle.className="ids",this.idsToggle.textContent="IDs",this.idsToggle.addEventListener("click",()=>{this.ids=!this.ids,this.writeNames()}),this.tab("systems").panel.querySelector(".close").before(this.idsToggle,this.labelsButton()),this.heatPanel=this.addTab("heat","Heat map","heat"),this.heatPanel.classList.add("heat-map"),this.spotPanel=this.addTab("spot","Line up","floors");let s=document.createElement("button");s.type="button",s.className="off",s.textContent="Turn off",s.addEventListener("click",()=>{this.closePanel(),this.pickSpot(void 0)}),this.tab("spot").panel.querySelector(".close").before(s),this.skyPanel=this.addTab("sky","Sky","sky"),this.skyPanel.innerHTML=`<div class="seasons"><div class="set" role="group" aria-label="Season"></div><button type="button" class="now">Now</button></div>
      <label>Day <input type="range" class="day" min="1" step="1" /><output></output></label>
      <label>Time <input type="range" class="time" min="0" max="1439" step="5" /><output></output></label>
      <p></p>`;let r=this.makePanel("room","Lights");this.roomPanel=r.querySelector(".content"),e.append(r,...this.tabs.map(a=>a.panel),this.bar),this.day=t.querySelector(".day"),this.time=t.querySelector(".time"),this.now=t.querySelector(".now"),this.placesToggle.addEventListener("click",()=>this.showPlaces(!!this.places.hidden)),this.stage.addEventListener("pointerdown",()=>this.showPlaces(!1)),t.addEventListener("keydown",a=>{a.key==="Escape"&&this.opened&&this.closePanel()}),this.now.addEventListener("click",()=>this.pick(void 0)),this.day.addEventListener("input",()=>this.pick({day:this.day.valueAsNumber})),this.time.addEventListener("input",()=>this.pick({minutes:this.time.valueAsNumber}));let o=Object.keys(Ju);this.fill(t.querySelector(".seasons .set"),o.map(a=>[a,()=>this.pick({day:Jm(a,this.local().year,this.place().latitude)})]))}addTab(t,e,n){let s=this.makePanel(t,e),r=document.createElement("button");r.type="button",r.setAttribute("aria-controls",`panel-${t}`),r.setAttribute("aria-expanded","false");let o=document.createElement("span");o.textContent=e;let a=document.createElement("i"),l=document.createElement("b");return l.className="badge",l.hidden=!0,a.append(oi(n),l),r.append(a,o),r.addEventListener("click",()=>{this.opened===t&&t==="systems"&&this.systems.paging?this.systems.showAll():this.openPanel(this.opened===t?void 0:t)}),this.bar.append(r),this.tabs.push({id:t,button:r,label:o,panel:s}),s.querySelector(".content")}markTab(t,e,n="",s){let{button:r,label:o,panel:a}=this.tab(t),l=a.getAttribute("aria-label");o.textContent=e&&s||l,r.classList.toggle("picked",!!e),r.querySelector(".badge").hidden=!e,r.querySelector(".badge").textContent=n,r.setAttribute("aria-label",e??l)}tab=t=>this.tabs.find(e=>e.id===t);makePanel(t,e){let n=document.createElement("section");n.className="panel",n.id=`panel-${t}`,n.hidden=!0,n.setAttribute("aria-label",e);let s=document.createElement("header"),r=document.createElement("h2");r.textContent=e;let o=document.createElement("button");o.type="button",o.className="close",o.setAttribute("aria-label","Close"),o.append(oi("close")),o.addEventListener("click",()=>this.closePanel()),s.append(r,o);let a=document.createElement("div");return a.className="content",n.append(s,a),n}openPanel(t){t==="sky"&&this.goOutside(),t==="systems"&&this.systems.paging&&this.systems.showAll(),t==="heat"&&!this.heat&&this.pickHeat("rooms"),t==="spot"&&!this.spot&&this.startLineUp(),this.opened=t,t!=="cues"&&(this.examples=!1),this.showPlaces(!1),t!=="room"&&(this.room=void 0),this.shadowRoot.querySelector("ha-card").classList.toggle("beside",t!==void 0);for(let e of this.shadowRoot.querySelectorAll(".panel"))e.hidden=e.id!==`panel-${t}`;for(let e of this.tabs)e.button.setAttribute("aria-expanded",String(e.id===t));this.shadowRoot.querySelector(`#panel-${t} .content`)?.scrollTo(0,0),this.showCues()}goOutside(){this.view==="3d"&&!this.inside&&!this.isApart()||(this.view="3d",this.three?this.pickLevel(void 0):(this.inside=this.apart=!1,this.render()))}showBack(t){this.back.hidden=!t,this.tab("systems").panel.querySelector("h2").hidden=t,t?this.back.focus({preventScroll:!0}):this.near&&this.three?.show("start"),this.near=!1}closePanel(){let{opened:t,room:e}=this;this.openPanel(void 0),(this.tabs.find(s=>s.id===t)?.button??this.stage.querySelector(`button[data-room="${e}"], [data-tap="${e}"]`)??this.stage.querySelector("canvas"))?.focus({preventScroll:!0})}showPlaces(t){this.places.hidden=!t,this.runsOpen&&(this.runsOpen=!1,this.nameRuns()),this.placesToggle.setAttribute("aria-expanded",String(t))}set layout(t){this.toggleAttribute("fills",t==="panel"||t==="grid")}setConfig(t){if(t.view&&t.view!=="3d"&&t.view!=="2d")throw new Error('House Twin: "view" must be 3d or 2d.');if(t.style&&!qc.includes(t.style))throw new Error('House Twin: "style" must be isometric or perspective.');this.style.setProperty("--house-twin-height",t.height??"");let e=JSON.stringify([t.house,t.view,t.style]);if(e!==this.houseJson){this.houseJson=e,this.versionChecked=!1,this.house=void 0,this.problem="",this.items=[],this.lit=void 0,this.glows=Ms,this.sensors=void 0,this.readings=new Map,this.runs=[],this.watch=void 0,this.cues=[],this.asked=0,this.view=t.view??"3d",this.style3d=t.style??"isometric",this.floor=Math.max(0,t.house.structure.floors.findIndex(n=>(n.z??0)>=0)),this.inside=this.apart=this.frame=!1,this.spot=void 0;try{this.house=g0(t.house),this.items=this.itemsNow(),this.systems.set(Vu(this.house,this.items)),this.lit=new Zo(this.house),this.glows=this.glowsNow(),this.sensors=new $o(this.house.links??{}),this.readings=this.readingsNow(),this.runs=Fu(this.items,this.lastHass?.states??{}),this.watch=new Qo(this.house,this.items),this.cues=this.cuesNow()}catch(n){this.problem=n.message}this.isConnected&&this.render()}}set hass(t){let e=JSON.stringify(this.place());this.lastHass=t,this.checkVersion(),JSON.stringify(this.place())!==e?this.refresh():this.refreshItems(),this.refreshGlows(),this.refreshReadings(),this.refreshRuns(),this.refreshCues(),this.showNotes(),this.writeRoom()}place(){let{latitude:t=40,longitude:e=0,time_zone:n="UTC"}=this.lastHass?.config??{};return{latitude:t,longitude:e,time_zone:n}}local(){return this.picked??Lo(new Date,this.place().time_zone)}moment(){return this.picked?Ym(this.picked,this.place().time_zone):new Date}sky(){return h0(this.moment(),this.place(),Ic(this.house.structure.outside.site))}itemsNow(){return Od(this.house,Sc(this.local()),t=>this.lastHass?.states[t]?.state==="on")}glowsNow(){return!this.lastHass||!this.lit?Ms:{...this.lit.now(this.lastHass),lamps:Kd(this.items,this.lastHass.states)}}refreshGlows(){let t=this.glowsNow(),e=({rooms:n,windows:s,lamps:r})=>JSON.stringify([[...n],[...s],[...r]]);e(t)!==e(this.glows)&&(this.glows=t,this.showGlows())}showGlows(){this.three?.setGlows(this.glows);let t=this.stage.querySelector("svg");t&&Em(t,this.glows)}readingsNow(){return this.lastHass&&this.sensors?this.sensors.now(this.lastHass):new Map}refreshReadings(){let t=this.readingsNow(),e=Jd(this.lastHass?.states??{});JSON.stringify([[...t],e])!==JSON.stringify([[...this.readings],this.setting])&&(this.readings=t,this.setting=e,this.showReadings(),this.showHeat())}refreshRuns(){let t=Fu(this.items,this.lastHass?.states??{});t.map(e=>e.text).join()!==this.runs.map(e=>e.text).join()&&(this.runs=t,this.showRuns())}cuesNow(){return this.lastHass&&this.watch?this.watch.now(this.lastHass):[]}refreshCues(){this.cues=this.cuesNow(),this.askHistory(),this.showCues()}async askHistory(){let{watch:t,lastHass:e}=this,n=t?.lasting??[];if(!t||!e||!n.length||document.hidden||Date.now()-this.asked<5*6e4)return;this.asked=Date.now();let s=Math.max(...Cn.map(r=>r.minutes??0));try{let r=await e.callWS({type:"history/history_during_period",start_time:new Date(this.asked-s*6e4).toISOString(),entity_ids:n,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});t.learn(r??{},this.asked)}catch(r){console.warn("House Twin: could not read the history",r)}t===this.watch&&(this.cues=this.cuesNow(),this.showCues())}shownCues(){if(this.opened!=="cues")return[];let t=this.cues.filter(({kind:e})=>this.cuesOn.has(e.id)).flatMap(({cues:e})=>e);return[...this.examples?this.watch?.examples()??[]:[],...t]}showCues(t=!1){if(!this.house)return;let e=this.shownCues(),n=JSON.stringify([e,this.cues,[...this.cuesOn],this.examples]);if(n===this.cueText&&!t)return;this.cueText=n;let s=ef(e),r=()=>this.openPanel("cues");this.three?.setPins(s);let o=this.stage.querySelector("svg");o&&Pm(o,this.house.structure.floors[this.floor],s,r);let a=Qd(e.filter(h=>!h.example)).map(h=>({...h,example:!1}));this.examples&&a.unshift({level:"now",text:"Example, not real",example:!0});let l=a.map(h=>h.text).join();this.alerts.dataset.text!==l&&(this.alerts.dataset.text=l,this.alerts.replaceChildren(...a.map(({level:h,text:u,example:p})=>{let f=document.createElement("button");return f.type="button",f.className=`alert ${h}${p?" example":""}`,f.append(document.createElement("i"),u),f.addEventListener("click",r),f})));let c=e.filter(h=>h.kind.level!=="info"&&!h.example).length;this.markTab("cues",c?`Cues, ${c} to look at`:void 0,String(c),"Cues"),this.fillCues()}fillCues(){if(!this.cuePanel.childElementCount){let t=Cn.map(n=>{let s=document.createElement("div");s.className="cue-row";let r=document.createElement("i");r.className=`cue ${n.level}`,r.append(oi(n.icon));let o=document.createElement("div");o.className="part",o.dataset.kind=n.id;let a=document.createElement("button");return a.type="button",a.className="switch",a.setAttribute("role","switch"),a.setAttribute("aria-label",`Show ${n.name.toLowerCase()}`),a.addEventListener("click",()=>{this.cuesOn.delete(n.id)||this.cuesOn.add(n.id),this.showCues()}),s.append(r,o,a),s}),e=document.createElement("button");e.type="button",e.className="now example",e.textContent="Show example alarms",e.addEventListener("click",()=>{this.examples=!this.examples,this.showCues()}),this.cuePanel.append(...t,e)}for(let t of Cn){let e=this.cuePanel.querySelector(`[data-kind="${t.id}"]`);e.nextElementSibling.setAttribute("aria-checked",String(this.cuesOn.has(t.id)));let n=this.cues.find(s=>s.kind===t);e.replaceChildren(t.name,...(n?tf(n):[]).map(s=>{let r=document.createElement("small");return r.textContent=s,r}))}this.cuePanel.querySelector(".example").setAttribute("aria-pressed",String(this.examples))}showRuns(){if(!this.house)return;this.three?.setRunning(this.runs);let t=this.stage.querySelector("svg");t&&Im(t,this.house.structure.floors[this.floor],this.runs),this.nameRuns()}nameRuns(){let{floors:t}=this.house.structure,e=this.view==="2d"||this.inside?t[this.floor].id:void 0,n=this.runs.filter(({item:a})=>e?a.floor!==e:!this.isGlass()),s=(a,l)=>{let c=document.createElement("button");return c.type="button",c.append(document.createElement("i"),a),c.addEventListener("click",l),c},r=n.map(({item:a,text:l})=>s(l,()=>this.pickLevel(t.findIndex(c=>c.id===a.floor))));if(r.length<2)return this.live.replaceChildren(...r);let o=s(`${r.length} running`,()=>{this.runsOpen=!this.runsOpen,this.nameRuns(),this.live.querySelector("button").focus({preventScroll:!0})});o.append(oi("down")),o.setAttribute("aria-expanded",String(this.runsOpen)),this.live.replaceChildren(o,...this.runsOpen?r:[])}startLineUp(){this.spot=d0(this.house.structure.floors[this.floor]),this.three&&this.pickLevel("apart"),this.showSpot()}pickSpot(t){this.spot=t,this.showSpot()}showSpot(){if(!this.house)return;this.markTab("spot",this.spot&&"Line up, on"),this.three?.setSpot(this.spot),this.offerApart();let t=this.stage.querySelector("svg");if(t&&Cm(t,this.spot,n=>this.pickSpot(n)),!this.spot)return this.spotPanel.replaceChildren();let e=document.createElement("ol");e.className="levels-at",e.append(...Lc(this.house,this.items,this.spot).map(({name:n,room:s,where:r,things:o})=>{let a=document.createElement("li"),l=document.createElement("span");l.textContent=eh(n);let c=document.createElement("div"),h=document.createElement("b");h.textContent=s,c.append(h);for(let u of[r,o.length?`Here: ${o.join(", ")}`:void 0]){if(!u)continue;let p=document.createElement("small");p.textContent=u,c.append(p)}return a.append(l,c),a})),this.spotPanel.replaceChildren(e)}pickHeat(t){this.heat=t,this.showHeat()}showHeat(){if(!this.house)return;let t=Wm(this.house,this.readings);this.tab("heat").button.hidden=!t.length,!t.length&&this.opened==="heat"&&this.openPanel(void 0);let e=this.heat&&Xm(this.house,this.readings,this.heat);this.markTab("heat",this.heat&&"Heat map, on"),this.three?.setHeat(e),this.offerApart();let n=this.stage.querySelector("svg");if(n){let f=this.house.structure.floors[this.floor];Am(n,f,e),Dm(n,f,e?.notes??this.readings)}let s=this.heatPanel.querySelector(".set");s||(this.heatPanel.innerHTML='<div class="set" role="group" aria-label="Compare each room"></div><div class="scale"></div>',s=this.heatPanel.querySelector(".set"));let r=[["Off",void 0],["vs rooms","rooms"],...t.includes("outside")?[["vs outside","outside"]]:[]],o=r.findIndex(([,f])=>f===this.heat);s.children.length===r.length?[...s.children].forEach((f,d)=>f.setAttribute("aria-pressed",String(d===o))):this.fill(s,r.map(([f,d])=>[f,()=>this.pickHeat(d)]),o);let a=this.heatPanel.querySelector(".scale");if(a.hidden=!e,!e)return;let l=(f,d="",..._)=>{let g=document.createElement(f);return g.append(...d?[d]:[],..._),g},c=l("div");c.className="ramp",c.style.background=Hm;let h=l("div","",l("span",`${e.ends} colder`),l("b",`${e.middle.name} ${e.middle.text}`),l("span",`${e.ends} warmer`));h.className="ends";let u=l("tr","",...["Room","Now","Humidity",e.mode==="rooms"?"vs rooms":"vs outside"].map(f=>l("th",f))),p=e.list.map(f=>{let d=l("i");d.className="swatch",d.style.setProperty("--system",f.color);let _=[f.text,f.humidity??"",e.mode==="rooms"?f.toRooms:f.toOutside].map(m=>l("td",m)),g=l("th","",d,new Text(f.name));return g.setAttribute("scope","row"),l("tr","",g,..._)});a.replaceChildren(c,h,l("table","",l("thead","",u),l("tbody","",...p)))}showReadings(){if(!this.house)return;let{floors:t}=this.house.structure,e=this.stage.querySelector("svg"),n=this.readings.get(qn)??[];this.three?.setAir(n.length?`Outside  ${n.map(l=>l.text).join("  ")}`:""),e&&Rm(e,n);let s=Jo(this.house.links??{},t,this.readings).filter(({place:l})=>l.id!==qn),r=l=>l.map(c=>{let h=document.createElement("dd");return h.textContent=c.text,h.setAttribute("aria-label",`${c.name} ${c.text}`),h}),[o,...a]=[...this.setting.map(({text:l,running:c})=>({name:"",text:l,spoken:`${l}${c?", running now":""}`,readings:[]})),...s.map(({place:l,readings:c})=>({name:l.name,text:c.map(h=>h.text).join("  "),spoken:[l.name,...c.map(h=>`${h.name} ${h.text}`)].join(", "),readings:c}))];if(this.placesToggle.parentElement.hidden=!o,this.placesToggle.disabled=!a.length,a.length||this.showPlaces(!1),o){let l=document.createElement("b");l.textContent=o.text;let c=document.createElement("small");c.textContent=this.setting[0]?.running?"Running":"",this.placesToggle.replaceChildren(...o.name?[o.name]:[],l,...c.textContent?[c]:[],...a.length?[oi("down")]:[]),this.placesToggle.setAttribute("aria-label",[o.spoken,...a.length?["more places"]:[]].join(", "))}this.places.replaceChildren(...a.map(({name:l,text:c,readings:h})=>{let u=document.createElement("div"),p=document.createElement("dt");return p.textContent=l||c,u.append(p,...r(h)),u}))}pick(t){this.picked=t&&{...this.local(),...t},this.refresh()}refresh(){!this.house||!this.isConnected||(this.writeWhen(),this.refreshItems(),this.three?.setSky(this.sky()))}refreshItems(){if(!this.house)return;let t=this.itemsNow(),e=$u(this.local(),this.place().latitude),n=t.map(r=>r.id).join()===this.items.map(r=>r.id).join();if(n&&e===this.look)return;this.items=t,this.look=e;let s=this.systems.set(Vu(this.house,t));this.isConnected&&(this.three?this.three.setItems(t,e):n||this.render(),s&&this.showSystems())}showSystems(){let{size:t}=this.systems.on;this.systems.outline(this.item),this.idsToggle.hidden=!this.systems.marks.some(s=>s.item.tag),this.idsToggle.setAttribute("aria-pressed",String(this.ids));let{filter:e}=this.systems;this.markTab("systems",t?e??`Systems, ${t} on`:void 0,e?"":String(t),e),this.three?.setSystems(this.systems.marks,!!t,this.item),this.offerApart();let n=this.stage.querySelector("svg");n&&Lm(n,this.house.structure.floors[this.floor],this.systems.marks,{focus:this.item,named:this.named,ids:this.ids,tapped:s=>this.pickItem(s)})}pickItem(t){this.item=t===this.item?void 0:t,this.systems.outline(this.item),this.three?this.three.setFocus(this.item):this.showSystems()}findItem(t){let e=this.house.structure.floors.findIndex(n=>n.id===t.floor);(this.view==="2d"||this.inside)&&e!==this.floor&&this.pickLevel(e),this.near=!!this.three,this.item=t.id,this.systems.outline(this.item),this.three?this.three.focusOn(t.id):(this.zoom?.reset(),this.showSystems())}writeWhen(){let t=this.local(),e=this.moment(),n=this.place(),[s,r]=[Km(t),Ku(t)],o=this.picked?.day===Lo(new Date,n.time_zone).day;this.markTab("sky",this.picked&&`Sky, ${s}, ${r}`,"",o?r:s),this.now.disabled=!this.picked,this.day.max=String(Zm(t.year));for(let[f,d,_]of[[this.day,t.day,s],[this.time,t.minutes,r]])f.value=String(d),f.setAttribute("aria-valuetext",_),f.nextElementSibling.textContent=_;let a=(Date.UTC(t.year,0,t.day,0,t.minutes)-e.getTime())/6e4,{rise:l,set:c}=u0(e,n,Math.round(a)),h=f=>Ku(Lo(f,n.time_zone)),{moon:u}=this.sky(),p=l&&c?`Sunrise ${h(l)}, sunset ${h(c)}. `:"";this.skyPanel.querySelector("p").textContent=`${p}Moon ${Math.round(u.lit*100)}% lit, ${u.altitude>0?"up":"below the horizon"}.`}onVisible=()=>{document.hidden||(this.picked||this.refresh(),this.isConnected&&this.refreshCues())};onReturn=()=>{document.hidden||(this.versionChecked=!1,this.checkVersion(),this.onVisible())};async checkVersion(){if(!(this.versionChecked||!this.lastHass||!this.isConnected)){this.versionChecked=!0;try{let t=p0(import.meta.url,await this.lastHass.callWS({type:"lovelace/resources"}));t&&m0(t,sessionStorage,location)}catch(t){console.warn("House Twin: could not check for a new version",t)}}}connectedCallback(){this.versionChecked=!1,(this.house||this.problem)&&this.render(),this.checkVersion(),clearInterval(this.tick),this.tick=window.setInterval(this.onVisible,6e4),document.addEventListener("visibilitychange",this.onReturn)}disconnectedCallback(){this.clear(),clearInterval(this.tick),document.removeEventListener("visibilitychange",this.onReturn)}getCardSize(){return 9}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}clear(){this.opened==="room"&&this.openPanel(void 0),this.three?.dispose(),this.three=void 0,this.zoom?.dispose(),this.zoom=void 0,this.stage.replaceChildren()}render(){if(this.clear(),!this.house){this.openPanel(void 0),this.live.replaceChildren(),this.modes.parentElement.hidden=this.placesToggle.parentElement.hidden=this.bar.hidden=!0,this.stage.textContent=this.problem;return}let{floors:t}=this.house.structure;if(this.modes.parentElement.hidden=this.bar.hidden=!1,this.tab("systems").button.hidden=!this.house.items.some(e=>e.system||e.keeps),this.look=$u(this.local(),this.place().latitude),this.writeWhen(),this.fill(this.modes,[["3D",()=>this.setView("3d")],["2D",()=>this.setView("2d")]],this.view==="3d"?0:1),this.tab("view").button.disabled=this.view==="2d",this.view==="2d"&&this.opened==="view"&&this.openPanel(void 0),this.fillLevels(),this.view==="2d"){let e=Fm(this.house,t[this.floor],this.items);this.stage.append(e),this.notesText="",this.showNotes(),this.showGlows(),this.showReadings(),this.showSystems(),this.showHeat(),this.showSpot(),this.showRuns(),this.showCues(!0),this.zoom=new Nc(this.stage,e,this.freeAreas,()=>this.scaleTexts());return}this.fillSides(),this.fillStyles(),this.fillFrame(),this.showReadings();try{this.three=new Xc(this.stage,this.house,this.items,this.look,this.sky(),this.floorOpen(),e=>this.openRoom(e),e=>this.pickItem(e),this.style3d,this.cutaway,this.named,this.ids,e=>this.pickSpot(e),this.freeAreas,()=>this.openPanel("cues")),this.notesText="",this.showNotes(),this.showGlows(),this.showSystems(),this.showHeat(),this.showReadings(),this.showSpot(),this.showRuns(),this.showCues(!0)}catch(e){console.error("House Twin: 3D view failed",e),this.stage.textContent="This device could not start the 3D view. The 2D floor plan still works."}}freeAreas=()=>{let{left:t,top:e,width:n,height:s}=this.stage.getBoundingClientRect();if(n>=600)return[{x:0,y:0,w:n,h:s}];let r=this.levels.getBoundingClientRect(),o=this.bar.getBoundingClientRect().top-e;return Bm(n,s,this.modes.getBoundingClientRect().bottom-e,o,{left:r.left-t,bottom:r.bottom-e})};scaleTexts(){let t=this.stage.querySelector("svg");!t||!wm(t,this.stage.clientWidth<600)||(this.showSystems(),this.showReadings(),this.showHeat(),this.showRuns(),this.showCues(!0))}floorOpen(){return this.inside?this.house.structure.floors[this.floor]:void 0}isApart=()=>this.view==="3d"&&this.apart&&this.isGlass();isGlass=()=>this.systems.on.size>0||!!this.heat||!!this.spot;offerApart(){if(this.isGlass()||(this.apart=!1),!this.three)return;this.three.isApart!==this.isApart()&&this.three.openFloor(this.floorOpen(),this.isApart()),!!this.levels.querySelector("[data-apart]")!==this.isGlass()&&(this.fillLevels(),this.fillSides())}fillLevels(){let{floors:t}=this.house.structure,e=t.map((a,l)=>({text:eh(a.name),name:a.name,i:l})).reverse(),n={text:"Outside",name:"Outside",i:void 0},s={text:"All floors",name:"All floors, pulled apart",i:"apart"},r=this.view==="2d"?e:[n,...e,...this.isGlass()?[s]:[]],o=this.isApart()?"apart":this.view==="2d"||this.inside?this.floor:void 0;this.fill(this.levels,r.map(({text:a,i:l})=>[a,()=>this.pickLevel(l)]),r.findIndex(a=>a.i===o)),r.forEach(({name:a,i:l},c)=>{let h=this.levels.children[c];h.setAttribute("aria-label",a),l==="apart"&&(h.dataset.apart="")}),this.nameRuns()}pickLevel(t){if((this.opened==="room"||this.opened==="sky"&&t!==void 0)&&this.openPanel(void 0),t!==void 0&&this.showFrame(!1),this.apart=t==="apart",this.inside=typeof t=="number",typeof t=="number"&&(this.floor=t),!this.three)return this.render();this.three.openFloor(this.floorOpen(),this.isApart()),this.fillLevels(),this.fillSides()}fillSides(){this.fill(this.choices,K0.filter(t=>!(this.inside||this.isApart())||t!=="sky").map(t=>[t[0].toUpperCase()+t.slice(1),()=>{t==="sky"&&this.showFrame(!1),this.three?.show(t)}])),this.inside&&this.choices.append(this.labelsButton()),this.fillWalls()}labelsButton(){let t=document.createElement("button");return t.type="button",t.className="labels",t.textContent="Labels",t.setAttribute("aria-pressed",String(this.named)),t.addEventListener("click",()=>{this.named=!this.named,this.writeNames()}),t}writeNames(){for(let t of this.shadowRoot.querySelectorAll(".labels"))t.setAttribute("aria-pressed",String(this.named));this.idsToggle.setAttribute("aria-pressed",String(this.ids)),this.three?this.three.setNames(this.named,this.ids):this.showSystems()}fillWalls(){let t=this.tab("view").panel.querySelector(".walls");t.hidden=!this.inside;let e=n=>()=>{this.cutaway=n,this.three?.setCutaway(n),this.fillWalls()};this.fill(t,[["Walls cut away",e(!0)],["Full walls",e(!1)]],this.cutaway?0:1)}showFrame(t){t!==this.frame&&(t&&this.goOutside(),this.frame=t,this.three?.setFrame(t),this.fillFrame())}fillFrame(){let{backPorch:t,ground:e}=this.house.structure.outside,n=vr(t),{panel:s}=this.tab("view"),r=s.querySelector(".porch"),o=s.querySelector(".boards");if(r.hidden=!n,this.markTab("view",this.frame?"View, porch boards shown":void 0),o.replaceChildren(),!n||(this.fill(r,[["House",()=>this.showFrame(!1)],["Porch boards",()=>this.showFrame(!0)]],this.frame?1:0),!this.frame))return;let a=(h,u,p,...f)=>{let d=document.createElement("tr");for(let _ of[u,...f]){let g=document.createElement(_===u?"th":h);g.textContent=_,d.append(g)}if(p){let _=document.createElement("i");_.className="swatch",_.style.setProperty("--system",p),d.firstElementChild.prepend(_)}return d},l=document.createElement("table");l.append(a("th","Board",void 0,"Count","Size","Length"),...f0(n,t.beam_z,e[e.length-1][1]+ys).map(h=>a("td",h.name,h.color,String(h.count),`${h.byEye?"~":""}${h.size}`,`~${zi(h.length*12)}`)));let c=document.createElement("p");c.textContent="Roofing and plywood are left off. Sizes with ~ are worked out or judged from photos.",o.append(l,c)}fillStyles(){this.fill(this.tab("view").panel.querySelector(".looks"),qc.map(t=>[t[0].toUpperCase()+t.slice(1),()=>{this.style3d=t,this.three?.setStyle(t),this.fillStyles()}]),qc.indexOf(this.style3d))}showNotes(){if(!this.house||!this.lastHass||!this.lit)return;let t=new Map;for(let{id:s}of this.house.structure.floors.flatMap(r=>r.rooms)){let r=this.readings.get(s)??[],o=this.lit.lightsIn(s,this.lastHass.states);!r.length&&!o.length||t.set(s,{text:r.map(a=>a.text).join("  "),spoken:r.map(a=>`${a.name} ${a.text}`).join(", "),lights:o.length,on:o.filter(a=>a.on).length})}let e=JSON.stringify([...t]);if(e===this.notesText)return;this.notesText=e,this.three?.setNotes(t);let n=this.stage.querySelector("svg");n&&Nm(n,this.house.structure.floors[this.floor],t,s=>this.openRoom(s))}openRoom(t){this.room=t,this.roomText="",this.writeRoom(),this.openPanel("room"),this.roomPanel.parentElement.querySelector(".close")?.focus({preventScroll:!0})}writeRoom(){let t=this.room;if(!t||!this.lit||!this.lastHass)return;let e=this.lit.lightsIn(t,this.lastHass.states),n=JSON.stringify(e);if(n===this.roomText)return;this.roomText=n;let s=this.shadowRoot.activeElement?.dataset.light,r=this.house.structure.floors.flatMap(c=>c.rooms).find(c=>c.id===t)?.name??"",o=document.createElement("p");o.setAttribute("role","status");let a=e.map(c=>{let h=document.createElement(c.works?"button":"div");h.className="lamp-row";let u=document.createElement("span");u.textContent=c.name;let p=document.createElement("span");return p.className=c.on?"state on":"state",p.textContent=c.works?c.on?"On":"Off":"Not reachable",h.append(u,p),h instanceof HTMLButtonElement&&(h.type="button",h.dataset.light=c.id,h.setAttribute("role","switch"),h.setAttribute("aria-checked",String(c.on)),h.setAttribute("aria-label",c.name),h.addEventListener("click",async()=>{h.disabled=!0,o.textContent="";try{await this.lastHass.callService(c.id.split(".")[0],c.on?"turn_off":"turn_on",{entity_id:c.id})}catch(f){console.error("House Twin: could not switch",c.id,f),o.textContent=`${c.name} could not be switched.`}h.disabled=!1})),h}),l=this.roomPanel.parentElement;l.setAttribute("aria-label",`Lights in ${r}`),l.querySelector("h2").textContent=r,this.roomPanel.replaceChildren(...a,o),s&&this.roomPanel.querySelector(`[data-light="${s}"]`)?.focus({preventScroll:!0})}setView(t){if(t===this.view)return;this.view=t,this.showFrame(!1);let e=this.house.structure.floors.findIndex(n=>n.id===this.items.find(s=>s.id===this.item)?.floor);e>=0&&(this.floor=e),this.showPlaces(!1),this.opened==="sky"&&this.openPanel(void 0),this.render()}fill(t,e,n){t.replaceChildren(...e.map(([s,r],o)=>{let a=document.createElement("button");return a.type="button",a.textContent=s,n!==void 0&&a.setAttribute("aria-pressed",String(o===n)),a.addEventListener("click",r),a}))}};if(!customElements.get("house-twin-card")){customElements.define("house-twin-card",Md);let i=window;(i.customCards||=[]).push({type:"house-twin-card",name:"House Twin",description:"Shows a house in 3D and as a floor plan"}),console.info("House Twin 0.1.65")}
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
