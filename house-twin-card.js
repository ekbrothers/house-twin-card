var cd=`:host {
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
.panel header :is(.labels, .off) {
  margin-left: auto;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 8px;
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
.heat-map table {
  width: 100%;
  border-collapse: collapse;
  font-variant-numeric: tabular-nums;
}
.heat-map :is(th, td) {
  height: 36px;
  padding: 0 0 0 8px;
  border-top: 1px solid var(--line);
  font-weight: 400;
  text-align: right;
}
.heat-map th:first-child {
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
`;var A0=({from:i,to:t},e)=>i&&t&&i>t?e>=i||e<=t:(!i||e>=i)&&(!t||e<=t);function R0(i,t,e){return!i||A0(i,t)&&(!i.switch||e(i.switch))}function hd(i,t,e){let n=new Map(i.structure.floors.flatMap(s=>s.rooms.map(r=>[r.id,{r,floor:s.id}])));return i.items.flatMap(s=>{let r=n.get(s.on),o=s.spots??s.paths?.map(([[c,h]])=>[c,h]);if(!r||!o?.length||!R0(s.show,t,e))return[];let[a,l]=r.r.rect;return[{...s,floor:s.level??r.floor,outdoor:r.r.kind==="outdoor",spots:o.map(([c,h])=>[a+c,l+h]),...s.paths&&{paths:s.paths.map(c=>c.map(([h,d,p])=>[a+h,l+d,p]))}}]})}var ms=i=>!i.outdoor&&!i.paths&&i.type!=="utility_box",En=i=>i.spots.map(([t,e])=>ms(i)?[t+(i.size?.width??0)/2,e+(i.size?.depth??0)/2]:[t,e]),C0=["spotlight","ceiling_light","string_lights","radio","scale"],ud=({type:i,entities:t})=>C0.includes(i)||!!t?.length;function Cc(i,t){return t.filter(e=>e.floor===i.id&&ud(e)).map(({id:e,spots:n,size:s})=>({id:e,at:n.map(([r,o])=>[r+(s?.width??0)/2,o+(s?.depth??0)/2])}))}function dd(i,t){let e=i.rooms.filter(s=>s.kind==="room"&&s.name).map(s=>s.label??s.rect),n=([s,r,o,a])=>e.some(([l,c,h,d])=>Math.abs(s+o/2-l-h/2)<o/2+2&&Math.abs(r+a/2-c-d/2)<a/2+.9);return t.filter(s=>s.floor===i.id&&ms(s)&&!ud(s)&&s.size?.width&&s.size.depth).filter(({size:s})=>(s.bottom??0)<1&&(s.height??1)>.1).flatMap(s=>{let{width:r,depth:o}=s.size;return s.spots.map(([a,l])=>{let c=[a,l,r,o];return{name:Math.min(r,o)<1.3||r*o<4||n(c)?"":s.name,rect:c}})})}var Do=({type:i,style:t})=>i==="wire"||t==="in_wall";var fd=[2.5,7],xr=["first","second"];function We(i,{outside:t}){return{z:i.z??(i.id==="second"?t.z2:0),ceiling:i.ceiling??t.z2-1}}function P0(i,t){let{W:e,T:n,recessX:s,hallY:r}=t,o=i.b-i.a,a=i.level==="second"?t.back2:t.back1;return{front:[i.a,-n,o,n],recess:[i.a,r-n,o,n],recess_side:[s-n,i.a,n,o],left:[-n,i.a,n,o],right:[e,i.a,n,o],back:[i.a,a,o,n]}[i.wall]}var on={high:2.6,share:.56},I0=.25;function Hn({rect:[i,t,e,n],faces:s},r,o,a){let[l,c]=[s[0]==="+",s[1]==="x"],h=(c?t+n/2:i+e/2)+r[0],d=r[1]-r[0],[p,f]=l?[o,a]:[-a,-o],u=c?l?i+e:i:l?t+n:t;return c?[u+p,h,f-p,d]:[h,u+p,d,f-p]}var md=({rect:i,faces:t})=>t[1]==="x"?{deep:i[2],half:i[3]/2}:{deep:i[3],half:i[2]/2};function Lc(i){if(i.kind!=="fireplace"||!i.faces)return;let{deep:t,half:e}=md(i);return Hn(i,[-e*on.share,e*on.share],I0-t,0)}function Uo({rect:[i,t,e,n]},s){let r=Math.min(.2,e/2,n/2),o=(l,c)=>s.rooms.some(h=>h.kind==="room"&&rn(h.rect,l,c));return[[o(i-.05,t+n/2),[i,t,r,n]],[o(i+e+.05,t+n/2),[i+e-r,t,r,n]],[o(i+e/2,t-.05),[i,t,e,r]],[o(i+e/2,t+n+.05),[i,t+n-r,e,r]]].filter(([l])=>l).map(([,l])=>l)}var Nc=i=>i.openings.filter(({rect:[t,e,n,s],open:r})=>!r&&i.openings.some(o=>o.open&&rn(o.rect,t+n/2,e+s/2)));function gd(i,t){let{outside:e,door_height:n=7}=t,{z:s,ceiling:r}=We(i,t),o=e.openings.filter(l=>l.level===i.id),a=new Set([...o,...Nc(i)].map(l=>l.id));return[...o.flatMap(l=>{let c=P0(l,e);return c?[{rect:c,z0:l.z0-s,z1:l.z1-s,cased:l.kind==="door"}]:[]}),...i.openings.filter(l=>!a.has(l.id)).map(({rect:l,kind:c,open:h,top:d=n})=>h?{rect:l,z0:0,z1:r}:c==="door"?{rect:l,z0:0,z1:d,cased:!0}:{rect:l,z0:fd[0],z1:fd[1]}),...i.built_in.filter(l=>Lc(l)).map(l=>{let{deep:c,half:h}=md(l),d=h*(on.share+.2);return{rect:Hn(l,[-d,d],-c,0),z0:0,z1:on.high+.1}})]}var rn=([i,t,e,n],s,r)=>s>i&&s<i+e&&r>t&&r<t+n,gr=([i,t,e,n],s)=>[i-s,t-s,e+2*s,n+2*s];function Ic(i,t){return t.reduce((e,[n,s])=>e.flatMap(([r,o])=>[[r,Math.min(o,n)],[Math.max(r,s),o]].filter(([a,l])=>l-a>1e-6)),i)}function xd(i,t,e,n=0,s=[],r){let o=i.rooms.filter(y=>y.kind==="room"),a=i.rooms.filter(y=>y.kind==="inset"),l=[...[...o.map(y=>[y,i.wall]),...a.map(y=>[y,.2])].flatMap(([y,M])=>[y.rect,gr(y.rect,M)]),...t.map(y=>y.rect),...s],c=y=>l.flatMap(M=>[M[y],M[y]+M[y+2]]).sort((M,b)=>M-b).filter((M,b,w)=>!b||M-w[b-1]>.004),[h,d]=[c(0),c(1)],p=(y,M)=>[...o,...a].some(b=>rn(gr(b.rect,i.wall),y,M)),f=(y,M)=>[...o,...a].some(b=>rn(b.rect,y,M)),u=(y,M)=>{if(!p(y,M)||f(y,M)&&!a.some(T=>rn(gr(T.rect,.2),y,M)&&!rn(T.rect,y,M)))return 0;if(!r)return e;let[b,w]=r.viewer.map(T=>-T*i.wall);return!p(y+b,M)||!p(y,M+w)?e:Math.min(e,r.low)},_=(y,M)=>{let b=a.find(x=>rn(x.rect,y,M));if(b)return{room:b.id};let w=a.some(x=>rn(gr(x.rect,.2),y,M))?void 0:o.find(x=>rn(x.rect,y,M));if(w)return{room:w.id};if(!p(y,M))return;let T=t.filter(x=>rn(x.rect,y,M)).map(x=>[x.z0,x.z1]);return{solid:Ic([[-n,u(y,M)]],T),top:u(y,M),hole:t.findIndex(x=>rn(x.rect,y,M))}},g=h.slice(1).map((y,M)=>d.slice(1).map((b,w)=>_((h[M]+y)/2,(d[w]+b)/2))),m={rooms:new Map,outer:[],reveals:t.map(()=>({sides:[],flats:[]})),thresholds:[],cut:[],ends:[],joints:[],topAt:u};for(let y of[...o,...a])m.rooms.set(y.id,{floor:[],walls:[]});return g.forEach((y,M)=>y.forEach((b,w)=>{if(!b)return;let[T,x,S,P]=[h[M],h[M+1],d[w],d[w+1]],I=[T,S,x-T,P-S];if("room"in b){s.some(z=>rn(z,(T+x)/2,(S+P)/2))||m.rooms.get(b.room).floor.push({rect:I,z:0});return}for(let[z,k]of b.solid)k>=b.top?m.cut.push({rect:I,z:k}):k===0?m.thresholds.push({rect:I,z:0}):m.reveals[b.hole].flats.push({rect:I,z:k}),z>-n&&m.reveals[b.hole].flats.push({rect:I,z});(!b.solid.some(([z,k])=>z<=0&&k>=0)||!n&&!b.solid.some(([z])=>z<=0))&&m.thresholds.push({rect:I,z:0});let U=[[g[M-1]?.[w],[T,P],[T,S],-1,0],[g[M+1]?.[w],[x,S],[x,P],1,0],[g[M]?.[w-1],[T,S],[x,S],0,-1],[g[M]?.[w+1],[x,P],[T,P],0,1]];for(let[z,k,C,B,Y]of U){let X=z&&"solid"in z?Ic(b.solid,z.solid):b.solid;if(!X.length)continue;let Q=z?"room"in z?m.rooms.get(z.room).walls:m.reveals[z.hole]?.sides:m.outer;for(let[$,tt]of X){if(z&&"solid"in z&&tt>z.top){let[vt,Dt]=[(k[0]+C[0])/2+B*.02,(k[1]+C[1])/2+Y*.02];([-1,1].some(Mt=>!p(vt+Mt*i.wall,Dt)||!p(vt,Dt+Mt*i.wall))?m.ends:m.joints).push({a:k,b:C,nx:B,ny:Y,z0:Math.max($,z.top),z1:tt}),$<z.top&&Q?.push({a:k,b:C,nx:B,ny:Y,z0:$,z1:z.top});continue}let xt=z&&"room"in z?Math.max(0,$):$;tt>xt&&Q?.push({a:k,b:C,nx:B,ny:Y,z0:xt,z1:tt})}}})),m}var L0=.083,An={wide:.125,high:.82};function Fo({rect:[i,t,e,n],toward:s,steps:r,bottom:o},a){let l=r-1,c=s[1]==="x"?e:n,h=o??{rise:a/r,run:c/l},[d,p]=[(a-h.rise)/l,(c-h.run)/(l-1)];return Array.from({length:l},(f,u)=>{let _=u?p:h.run,g=u?h.run+(u-1)*p:0,m=s[0]==="+"?g:c-g-_;return{rect:s[1]==="x"?[i+m,t,_,n]:[i,t+m,e,_],top:h.rise+u*d}})}function _d(i,t,e){let n=i.toward[1]==="x"?0:1,s=1-n,r=M=>{let b=[...M];return b[s]+=An.wide,b[s+2]-=2*An.wide,b},o=t.map(({rect:M,top:b},w)=>({rect:r(M),z0:w?b-L0:0,z1:b})),[a,l]=[t[1],t[2]];if(!l)return{boards:o,stringers:[]};let c=i.toward[0]==="+"?1:-1,h=a.rect[n+2],d=(l.top-a.top)/h,p=c>0?a.rect[n]:a.rect[n]+h,f=Math.min((t.length-1)*h,(e-a.top)/d),u=a.top-(An.high-.02),_=(M,b,w)=>n?[b,M,w]:[M,b,w],[g,m]=[i.rect[s],i.rect[s]+i.rect[s+2]],y=[g+An.wide/2,m-An.wide/2].map(M=>({a:_(p,M,u),b:_(p+c*f,M,u+f*d)}));return{boards:o,stringers:y}}function yd(i,{flights:t=[]}){return t.filter(e=>e.to===i.id).flatMap(({rect:[e,n,s,r]})=>i.stairs.flatMap(({rect:[o,a,l,c]})=>{let[h,d,p,f]=[Math.max(e,o),Math.min(e+s,o+l),Math.max(n,a),Math.min(n+r,a+c)];return d>h&&f>p?[[h,p,d-h,f-p]]:[]}))}var Vn=(i,t,e)=>{let n=e.filter(s=>s.type===i);return n.find(s=>s.on===t)??n.find(s=>s.on==="rooms")},Pc=(i,t)=>i?.size&&t.every(e=>Number.isFinite(i.size[e]))?i.size:void 0,pd=["base_height","base_depth","shoe_height","shoe_depth","casing_width","casing_head","casing_depth"],N0=(i,t)=>{let e=i.rooms.filter(n=>rn(n.rect,...t));return e.find(n=>n.kind==="inset")??e.find(n=>n.kind==="room")};function vd(i,{rect:t}){let e=t[2]>t[3]?1:0,n=e?0:1,s=t[n]+t[n+2]/2;return[-1,1].flatMap(r=>{let o=r<0?t[e]:t[e]+t[e+2],a=N0(i,e?[s,o+r*.05]:[o+r*.05,s]);return a?[{room:a,k:e,at:o,way:r}]:[]})}var Dc=(i,t)=>vd(i,t)[0]?.room.id,Oo=.03;function bd(i,t,e,n,s,r){let o=[],a=new Map,l=(d,p,f)=>`${d} ${p} ${f.toFixed(2)}`,c=({room:d,type:p,k:f,at:u,way:_},g,m,y,M,b)=>{if(y-m<.01)return;let w=Math.min(u,u+_*g);o.push({room:d,type:p,rect:f?[m,w,y-m,g]:[w,m,g,y-m],z0:M,z1:b})},h=r??Math.max(0,...t.cut.map(d=>d.z));for(let d of e)if(d.cased)for(let{room:p,k:f,at:u,way:_}of vd(i,d)){let g=Pc(Vn("trim",p.id,s),pd);if(!g)continue;let m=f?0:1,[y,M]=[d.rect[m],d.rect[m]+d.rect[m+2]],[b,w]=[p.rect[m],p.rect[m]+p.rect[m+2]],[T,x]=[Math.max(b,y-g.casing_width),Math.min(w,M+g.casing_width)],S={room:p.id,type:"trim",k:f,at:u,way:_},P=u-_*.02,I=Math.max(...[y-.02,M+.02].map(k=>f?t.topAt(k,P):t.topAt(P,k))),U=Math.min(d.z1,I-Oo);c(S,g.casing_depth,T,y,0,U),c(S,g.casing_depth,M,x,0,U),I>d.z1&&c(S,g.casing_depth,T,x,d.z1,d.z1+g.casing_head);let z=l(p.id,f,u);a.set(z,[...a.get(z)??[],[T,x]])}for(let[d,{walls:p}]of t.rooms){let f=Pc(Vn("trim",d,s),pd),u=Pc(Vn("crown",d,s),["height","depth"]);for(let{a:_,b:g,nx:m,ny:y,z0:M,z1:b}of p){let w=m?0:1,T=w?0:1,[x,S]=[Math.min(_[T],g[T]),Math.max(_[T],g[T])],P={room:d,k:w,at:_[w],way:m+y};u&&b>=h&&c({...P,type:"crown"},u.depth,x-u.depth,S+u.depth,h-u.height,h-Oo);let I=[(_[0]+g[0])/2+m*.05,(_[1]+g[1])/2+y*.05];if(!(!f||M>0||n.some(U=>rn(U,...I))))for(let[U,z]of Ic([[x,S]],a.get(l(d,w,_[w]))??[]))for(let[k,C]of[[f.base_depth,f.base_height],[f.base_depth+f.shoe_depth,f.shoe_height]])c({...P,type:"trim"},k,U===x?x-k:U,z===S?S+k:z,0,C)}}return o}var Oc=i=>i.replace(/ floor$/i,"").replace(/^(first|second|third)$/i,t=>({first:"1st",second:"2nd",third:"3rd"})[t.toLowerCase()]),D0=([i,t,e,n],s)=>[[i-s,t+n/2],[i+e+s,t+n/2],[i+e/2,t-s],[i+e/2,t+n+s]];function Md(i,t,e,n){if(e<1)return!1;let[s,r]=[t[0]+t[2]/2,t[1]+t[3]/2];return n.some(o=>Math.abs(o.top-e)<.15&&rn(gr(o.rect,.1),s,r))?!1:!D0(t,.3).some(([o,a])=>i.topAt(o,a)>e)}function Uc({areas:i={}},{entities:t={},devices:e={}},n){let s=new Map;for(let[r,o]of Object.entries(t)){if(!o||!r.startsWith(`${n}.`))continue;let a=o.area_id??(o.device_id?e[o.device_id]?.area_id:void 0);a&&s.set(a,[...s.get(a)??[],r])}return new Map(Object.entries(i).map(([r,o])=>[r,s.get(o)??[]]))}function O0(i,t){let{add:e={},ignore:n=[]}=i.lights??{},s=Uc(i,t,"light");for(let[r,o]of Object.entries(e))s.set(r,[...s.get(r)??[],...o]);return new Map([...s].map(([r,o])=>[r,[...new Set(o)].filter(a=>!n.includes(a))]))}var Hi=({level:i,accent:t})=>(.35+.65*Math.sqrt(i))*(t?.08:1),U0=[255,190,120];function Sd(i){let t=0,e=0,n=[0,0,0];for(let s of i){if(s?.state!=="on")continue;let{brightness:r,rgb_color:o}=s.attributes??{},a=typeof r=="number"?Math.min(1,Math.max(.01,r/255)):1,l=Array.isArray(o)&&o.length===3&&o.every(Number.isFinite)?o:U0;t=Math.max(t,a),e+=a,l.forEach((c,h)=>n[h]+=c*a)}return e?{level:t,color:n.map(s=>Math.round(s/e))}:void 0}function F0(i,t,e=[]){let n=o=>Sd(i.filter(a=>e.includes(a)===o).map(a=>t[a])),s=n(!1);if(s)return s;let r=n(!0);return r&&{...r,accent:!0}}function B0(i,t,e){let n=(i.a+i.b)/2,s=.5,o={front:[n,s],recess:[n,t.hallY+s],recess_side:[t.recessX+s,n],left:[s,n],right:[t.W-s,n],back:[n,(i.level==="second"?t.back2:t.back1)-s]}[i.wall];if(!o)return;let a;for(let l of e.find(c=>c.id===i.level)?.rooms??[]){if(l.kind!=="room")continue;let[c,h,d,p]=l.rect,f=Math.hypot(Math.max(c-o[0],0,o[0]-c-d),Math.max(h-o[1],0,o[1]-h-p));(!a||f<a.far)&&(a={id:l.id,far:f})}return a?.id}var gs={rooms:new Map,windows:new Map,lamps:new Map};function wd(i,t){return new Map(i.flatMap(({id:e,entities:n})=>{let s=Sd((n??[]).map(r=>t[r]));return s?[[e,s]]:[]}))}var Bo=class{rooms;links;lights=new Map;entities;devices;constructor(t){let{outside:e,floors:n}=t.structure;this.links=t.links??{},this.rooms=e.openings.flatMap(s=>{let r=B0(s,e,n);return r?[[s.id,r]]:[]})}now({entities:t,devices:e,states:n}){(!this.lights.size||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.lights=O0(this.links,{entities:t,devices:e}));let s=new Map;for(let[o,a]of this.lights){let l=F0(a,n,this.links.lights?.accent);l&&s.set(o,l)}let r=new Map(this.rooms.flatMap(([o,a])=>s.has(a)?[[o,s.get(a)]]:[]));return{rooms:s,windows:r}}lightsIn(t,e){return(this.lights.get(t)??[]).filter(n=>e[n]&&!this.entities?.[n]?.hidden).map(n=>{let{state:s,attributes:r}=e[n],o=s==="on"||s==="off";return{id:n,name:String(r?.friendly_name??n),on:s==="on",works:o}})}};var k0=[{deviceClass:"temperature",areaSetting:"temperature_entity_id",name:"temperature",write:(i,t)=>`${ko(i)}${t.startsWith("\xB0")?"":" "}${t}`},{deviceClass:"humidity",areaSetting:"humidity_entity_id",name:"humidity",write:(i,t)=>`${ko(i)}${t}`}],ko=i=>String(Math.round(i)||0).replace("-","\u2212"),Fc=i=>`${Math.round(i)>0?"+":""}${ko(i)}\xB0`;function Td(i){let t=i.flatMap(n=>{let s=n?.state.trim()?Number(n.state):NaN;return Number.isFinite(s)?[{value:s,unit:String(n.attributes?.unit_of_measurement??"")}]:[]}),e=t.filter(n=>n.unit===t[0].unit);return e.length?{value:e.reduce((n,s)=>n+s.value,0)/e.length,unit:e[0].unit}:void 0}var zo=class{constructor(t){this.links=t;let e=(t.readings?.places??[]).flatMap(({id:n,area:s})=>s?[[n,s]]:[]);this.areas={...t.areas,...Object.fromEntries(e)}}links;areas;sensors;entities;devices;now({entities:t={},devices:e={},areas:n={},states:s}){(!this.sensors||t!==this.entities||e!==this.devices)&&([this.entities,this.devices]=[t,e],this.sensors=this.find({entities:t,devices:e}));let r=new Map;for(let[o,a]of this.sensors){let l=k0.flatMap(c=>{let h=c.areaSetting&&n[this.areas[o]]?.[c.areaSetting],d=h&&Td([s[h]])||Td(a.map(p=>s[p]).filter(p=>p?.attributes?.device_class===c.deviceClass));return d?[{name:c.name,...d,text:c.write(d.value,d.unit),write:p=>c.write(p,d.unit)}]:[]});l.length&&r.set(o,l)}return r}find(t){let{add:e={},ignore:n=[]}=this.links.readings??{},s=Uc({areas:this.areas},t,"sensor");for(let[r,o]of s){let a=o.filter(l=>{let c=t.entities?.[l];return!c?.hidden&&!c?.entity_category&&!n.includes(l)});s.set(r,a)}for(let[r,o]of Object.entries(e))s.set(r,[...new Set([...s.get(r)??[],...o])]);return s}},Wn="outdoors";function Go(i,t,e){let n=new Set(t.flatMap(s=>s.rooms.map(r=>r.id)));return(i.readings?.places??[]).flatMap(s=>{let r=e.get(s.id);return r&&!n.has(s.id)?[{place:s,readings:r}]:[]})}function Ed(i){return Object.entries(i).flatMap(([t,e])=>{let n=e&&t.startsWith("climate.")?z0[e.state]:void 0;if(!n)return[];let{temperature:s,target_temp_low:r,target_temp_high:o,temperature_unit:a="\xB0F",hvac_action:l}=e.attributes??{},c=typeof s=="number"?[s]:[r,o].filter(h=>typeof h=="number");return c.length?[{text:`${n} set to ${c.map(h=>ko(h)).join(" to ")}${a}`,running:["heating","cooling","preheating","drying"].includes(String(l))}]:[]})}var z0={heat:"Heat",cool:"Cooling",heat_cool:"Heat and cooling",auto:"Heat and cooling"};var Vo=i=>i==="on",Rn=[{id:"smoke",name:"Smoke and gas",level:"now",icon:"fire",classes:["smoke","carbon_monoxide","gas"],domains:["binary_sensor"],holds:Vo,on:!0,one:"Smoke or gas",many:"smoke or gas alarms",calm:"Clear"},{id:"leak",name:"Water leaks",level:"now",icon:"water",classes:["moisture"],domains:["binary_sensor"],holds:Vo,on:!0,one:"Water leak",many:"water leaks",calm:"Dry"},{id:"battery",name:"Low batteries",level:"soon",icon:"battery",classes:["battery"],domains:["binary_sensor","sensor"],holds:i=>Vo(i)||i.trim()!==""&&Number(i)<=20,on:!0,one:"Low battery",many:"low batteries",calm:"None low"},{id:"presence",name:"People, last 30 minutes",level:"info",icon:"person",classes:["occupancy","presence","motion"],domains:["binary_sensor"],except:/pet_detection|cell_motion|motion_alarm|vehicle|tamper/,holds:Vo,minutes:30,on:!0,one:"Someone",many:"rooms with someone",calm:"Nobody seen"}],Bc=i=>!!i&&i.state!=="unavailable"&&i.state!=="unknown",Ho=class{constructor(t,e){this.house=t;let{links:n={},structure:s}=t,{floors:r}=s;for(let o of r)for(let{id:a,name:l,rect:c}of o.rooms)this.spots.set(a,{id:a,name:l||o.name,floor:o.id,at:G0(c)});for(let{id:o,name:a,above:l}of n.readings?.places??[]){let c=r.find(d=>d.id===o)??r.find(d=>d.id===l),h=r.find(d=>(d.z??0)>=0)??r[0];c?this.spots.set(o,{id:o,name:a,floor:c.id,at:V0(c),...c.id===o?{}:{off:"above"}}):o===Wn?this.spots.set(o,{id:o,name:a,floor:h.id,at:[s.outside.W+3,2],off:"outside"}):this.spots.set(o,{id:o,name:a})}for(let o of e)this.spots.set(o.id,{id:o.id,name:o.name,floor:o.floor,at:En(o)[0]});for(let{id:o,area:a}of n.readings?.places??[])a&&this.areas.set(a,o);for(let[o,a]of Object.entries(n.areas??{}))this.areas.has(a)||this.areas.set(a,o);for(let[o,a]of Object.entries(n.cues?.add??{}))for(let l of a)this.added.set(l,o)}house;spots=new Map;areas=new Map;added=new Map;found;seen=new Map;lasted=new Set;entities;devices;looked=0;get lasting(){return Rn.flatMap(t=>t.minutes?(this.found?.get(t.id)??[]).map(({id:e})=>e):[])}learn(t,e=Date.now()){for(let[n,s=[]]of Object.entries(t))s.forEach(({s:r},o)=>{if(r!=="on")return;let a=s[o+1];this.see(n,a?(a.lc??a.lu)*1e3:e)})}see(t,e){this.seen.set(t,Math.max(e,this.seen.get(t)??0))}now({entities:t={},devices:e={},states:n},s=Date.now()){return(!this.found||t!==this.entities||e!==this.devices||Math.abs(s-this.looked)>6e4)&&([this.entities,this.devices,this.looked]=[t,e,s],this.found=this.find({entities:t,devices:e},n)),Rn.map(r=>{let o=this.found.get(r.id),a=new Map;for(let{id:f,spot:u}of o){let _=n[f],g;if(Bc(_)&&r.holds(_.state))g=0,r.minutes&&(this.lasted.add(f),this.see(f,s));else if(r.minutes){this.lasted.delete(f)&&_?.last_changed&&this.see(f,Math.min(s,Date.parse(_.last_changed)||s));let y=(s-(this.seen.get(f)??-1/0))/6e4;y<=r.minutes&&(g=Math.max(1,Math.floor(y)))}let m=a.get(u.id);g!==void 0&&(!m||g<m.ago)&&a.set(u.id,{kind:r,spot:u,ago:g})}let l=new Set(o.filter(({id:f})=>Bc(n[f])).map(({spot:f})=>f.id)),c=f=>this.spots.get(f)?.name??"",h=[...new Set(o.filter(({spot:f})=>!l.has(f.id)).map(({spot:f})=>f.name))],d=this.house.structure.floors.flatMap(f=>l.has(f.id)?[]:f.rooms),p=this.house.links?.areas??{};return{kind:r,cues:[...a.values()].sort((f,u)=>f.ago-u.ago||f.spot.name.localeCompare(u.spot.name)),working:o.filter(({id:f})=>Bc(n[f])).length,silent:h,blind:r.minutes?d.filter(f=>f.kind==="room"&&p[f.id]&&!l.has(f.id)).map(f=>c(f.id)):[]}})}find({entities:t={},devices:e={}},n){let s=new Set(this.house.links?.cues?.ignore),r=new Map(Rn.map(o=>[o.id,[]]));for(let[o,a]of Object.entries(n)){if(s.has(o))continue;let l=Rn.find(p=>p.classes.includes(String(a?.attributes?.device_class))&&p.domains.includes(o.slice(0,o.indexOf(".")))&&!p.except?.test(o));if(!l)continue;let c=t[o],h=c?.area_id??(c?.device_id?e[c.device_id]?.area_id:void 0),d=this.spots.get(this.added.get(o)??(h&&this.areas.get(h))??"");l.level!=="now"&&(!d||c?.hidden&&!this.added.has(o))||r.get(l.id).push({id:o,spot:d??{id:o,name:String(a?.attributes?.friendly_name??o)}})}return r}examples(){let t=l=>Rn.find(c=>c.id===l),{floors:e}=this.house.structure,n=e.find(l=>(l.z??0)>=0)??e[0],s=([,,l,c])=>l*c,r=n.rooms.filter(l=>l.kind==="room"&&l.name).sort((l,c)=>s(c.rect)-s(l.rect))[0],o=r&&this.spots.get(r.id),a=this.found?.get("leak")?.find(({spot:l})=>l.at)?.spot??o;return[...o?[{kind:t("smoke"),spot:o,ago:0,example:!0}]:[],...a?[{kind:t("leak"),spot:a,ago:0,example:!0}]:[]]}},G0=([i,t,e,n])=>[i+e/2,t+n/2];function V0({rooms:i}){let t=i.filter(o=>o.kind==="room").map(o=>o.rect),[e,n]=[0,1].map(o=>Math.min(...t.map(a=>a[o]))),[s,r]=[0,1].map(o=>Math.max(...t.map(a=>a[o]+a[o+2])));return[(e+s)/2,(n+r)/2]}var Ad=({ago:i})=>i?`${i} min ago`:"now";function Rd(i){return["now","soon"].flatMap(t=>{let e=i.filter(n=>n.kind.level===t);return Rn.flatMap(n=>{let s=e.filter(r=>r.kind===n);return s.length?[{level:t,text:s.length>1?`${s.length} ${n.many}`:`${n.one}: ${s[0].spot.name}`}]:[]})})}function Cd({kind:i,cues:t,working:e,silent:n,blind:s}){let r=t.map(a=>i.minutes?`${a.spot.name} ${Ad(a)}`:a.spot.name).join(", "),o=!e&&!n.length;return[r||(o?"No sensor yet. A new one shows by itself.":e?i.calm:""),s.length?`Not known: ${[...new Set(s)].join(", ")}`:"",!i.minutes&&n.length?`Not reporting: ${n.join(", ")}`:""].filter(Boolean)}function Pd(i){let t=new Map;for(let n of i){if(!n.spot.at)continue;let s=t.get(n.spot.id)??{spot:n.spot,cues:[]};s.cues.push(n),t.set(n.spot.id,s)}let e=n=>Math.min(...n.cues.map(s=>["now","soon","info"].indexOf(s.kind.level)));return[...t.values()].sort((n,s)=>e(n)-e(s))}var Wo=({spot:i,cues:t})=>`${i.name}: ${t.map(e=>e.kind.one.toLowerCase()+(e.kind.minutes?` ${Ad(e)}`:"")+(e.example?", an example":"")).join(", ")}`;var Id={rotate:"M12,5C16.97,5 21,7.69 21,11C21,12.68 19.96,14.2 18.29,15.29C19.36,14.42 20,13.32 20,12.13C20,9.29 16.42,7 12,7V10L8,6L12,2V5M12,19C7.03,19 3,16.31 3,13C3,11.32 4.04,9.8 5.71,8.71C4.64,9.58 4,10.68 4,11.88C4,14.71 7.58,17 12,17V14L16,18L12,22V19Z",systems:"M22,14H20V16H14V13H16V11H14V6A2,2 0 0,0 12,4H4V2H2V10H4V8H10V11H8V13H10V18A2,2 0 0,0 12,20H20V22H22",sky:"M12.74,5.47C15.1,6.5 16.35,9.03 15.92,11.46C17.19,12.56 18,14.19 18,16V16.17C18.31,16.06 18.65,16 19,16A3,3 0 0,1 22,19A3,3 0 0,1 19,22H6A4,4 0 0,1 2,18A4,4 0 0,1 6,14H6.27C5,12.45 4.6,10.24 5.5,8.26C6.72,5.5 9.97,4.24 12.74,5.47M11.93,7.3C10.16,6.5 8.09,7.31 7.31,9.07C6.85,10.09 6.93,11.22 7.41,12.13C8.5,10.83 10.16,10 12,10C12.7,10 13.38,10.12 14,10.34C13.94,9.06 13.18,7.86 11.93,7.3M13.55,3.64C13,3.4 12.45,3.23 11.88,3.12L14.37,1.82L15.27,4.71C14.76,4.29 14.19,3.93 13.55,3.64M6.09,4.44C5.6,4.79 5.17,5.19 4.8,5.63L4.91,2.82L7.87,3.5C7.25,3.71 6.65,4.03 6.09,4.44M18,9.71C17.91,9.12 17.78,8.55 17.59,8L19.97,9.5L17.92,11.73C18.03,11.08 18.05,10.4 18,9.71M3.04,11.3C3.11,11.9 3.24,12.47 3.43,13L1.06,11.5L3.1,9.28C3,9.93 2.97,10.61 3.04,11.3M19,18H16V16A4,4 0 0,0 12,12A4,4 0 0,0 8,16H6A2,2 0 0,0 4,18A2,2 0 0,0 6,20H19A1,1 0 0,0 20,19A1,1 0 0,0 19,18Z",heat:"M15 13V5A3 3 0 0 0 9 5V13A5 5 0 1 0 15 13M12 4A1 1 0 0 1 13 5V8H11V5A1 1 0 0 1 12 4Z",floors:"M12,16L19.36,10.27L21,9L12,2L3,9L4.63,10.27M12,18.54L4.62,12.81L3,14.07L12,21.07L21,14.07L19.37,12.8L12,18.54Z",close:"M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",down:"M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z",back:"M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z",bell:"M10 21H14C14 22.1 13.1 23 12 23S10 22.1 10 21M21 19V20H3V19L5 17V11C5 7.9 7 5.2 10 4.3V4C10 2.9 10.9 2 12 2S14 2.9 14 4V4.3C17 5.2 19 7.9 19 11V17L21 19M17 11C17 8.2 14.8 6 12 6S7 8.2 7 11V18H17V11Z",fire:"M17.66 11.2C17.43 10.9 17.15 10.64 16.89 10.38C16.22 9.78 15.46 9.35 14.82 8.72C13.33 7.26 13 4.85 13.95 3C13 3.23 12.17 3.75 11.46 4.32C8.87 6.4 7.85 10.07 9.07 13.22C9.11 13.32 9.15 13.42 9.15 13.55C9.15 13.77 9 13.97 8.8 14.05C8.57 14.15 8.33 14.09 8.14 13.93C8.08 13.88 8.04 13.83 8 13.76C6.87 12.33 6.69 10.28 7.45 8.64C5.78 10 4.87 12.3 5 14.47C5.06 14.97 5.12 15.47 5.29 15.97C5.43 16.57 5.7 17.17 6 17.7C7.08 19.43 8.95 20.67 10.96 20.92C13.1 21.19 15.39 20.8 17.03 19.32C18.86 17.66 19.5 15 18.56 12.72L18.43 12.46C18.22 12 17.66 11.2 17.66 11.2M14.5 17.5C14.22 17.74 13.76 18 13.4 18.1C12.28 18.5 11.16 17.94 10.5 17.28C11.69 17 12.4 16.12 12.61 15.23C12.78 14.43 12.46 13.77 12.33 13C12.21 12.26 12.23 11.63 12.5 10.94C12.69 11.32 12.89 11.7 13.13 12C13.9 13 15.11 13.44 15.37 14.8C15.41 14.94 15.43 15.08 15.43 15.23C15.46 16.05 15.1 16.95 14.5 17.5H14.5Z",water:"M12,20A6,6 0 0,1 6,14C6,10 12,3.25 12,3.25C12,3.25 18,10 18,14A6,6 0 0,1 12,20Z",battery:"M14 20H6V6H14M14.67 4H13V2H7V4H5.33C4.6 4 4 4.6 4 5.33V20.67C4 21.4 4.6 22 5.33 22H14.67C15.4 22 16 21.4 16 20.67V5.33C16 4.6 15.4 4 14.67 4M21 7H19V13H21V8M21 15H19V17H21V15Z",person:"M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z"},Ld=i=>Id[i];function ri(i){let t="http://www.w3.org/2000/svg",e=document.createElementNS(t,"svg");e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("class","icon"),e.setAttribute("aria-hidden","true");let n=document.createElementNS(t,"path");return n.setAttribute("d",Id[i]),e.append(n),e}var Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},vf=0,Eh=1,bf=2;var is=1,Mf=2,er=3,Di=0,Ze=1,we=2,ss=0,nr=1,rs=2,Ah=3,Rh=4,Sf=5;var os=100,wf=101,Tf=102,Ef=103,Af=104,Rf=200,Cf=201,Pf=202,If=203,Ch=204,Ph=205,Lf=206,Nf=207,Df=208,Of=209,Uf=210,Ff=211,Bf=212,kf=213,zf=214,Ta=0,Ea=1,Aa=2,Os=3,Ra=4,Ca=5,Pa=6,Ia=7,ol=0,Gf=1,Vf=2,Qn=0,Ih=1,Lh=2,Nh=3,ro=4,Dh=5,Oh=6,oo=7;var Uh=300,mi=301,Oi=302,ao=303,lo=304,Ei=1e3,Yn=1001,La=1002,Pe=1003,al=1004;var Fh=1005;var cn=1006,Hf=1007;var as=1008;var fn=1009,Bh=1010,kh=1011,ir=1012,ll=1013,Fn=1014,pn=1015,Bn=1016,cl=1017,hl=1018,ls=1020,zh=35902,Gh=35899,Vh=1021,Hh=1022,kn=1023,$n=1026,ti=1027,Wh=1028,ul=1029,Ui=1030,dl=1031;var fl=1033,co=33776,ho=33777,uo=33778,fo=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,yl=37492,vl=37496,bl=37488,Ml=37489,po=37490,Sl=37491,wl=37808,Tl=37809,El=37810,Al=37811,Rl=37812,Cl=37813,Pl=37814,Il=37815,Ll=37816,Nl=37817,Dl=37818,Ol=37819,Ul=37820,Fl=37821,Bl=36492,kl=36494,zl=36495,Gl=36283,Vl=36284,mo=36285,Hl=36286;var Pr=2300,Na=2301,Sa=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Wf=3200;var go=0,Xf=1,gi="",ke="srgb",Ir="srgb-linear",Lr="linear",_e="srgb";var wa=7680;var qf=519,Yf=512,Zf=513,$f=514,Xh=515,Kf=516,Jf=517,qh=518,Yh=519,Zh=35044;var $h="300 es",Mn=2e3,Us=2001;function H0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(W0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jf(){let i=Nr("canvas");return i.style.display="block",i}var Nd={},Fs=null;function Dr(...i){let t="THREE."+i.shift();Fs?Fs("log",t,...i):console.log(t,...i)}function Qf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=Qf(i);let t="THREE."+i.shift();if(Fs)Fs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Kt(...i){i=Qf(i);let t="THREE."+i.shift();if(Fs)Fs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Zn(...i){let t=i.join(" ");t in Nd||(Nd[t]=!0,Jt(...i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ep={[Ta]:Ta,[Aa]:Pa,[Ra]:Ra,[Os]:Ca,[Ea]:Ea,[Pa]:Aa,[Ia]:Ia,[Ca]:Os},Nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dd=1234567,Er=Math.PI/180,Ki=180/Math.PI;function xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[i&255]+Je[i>>8&255]+Je[i>>16&255]+Je[i>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function q0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Y0(i,t,e){return i!==t?(e-i)/(t-i):0}function Ar(i,t,e){return(1-e)*i+e*t}function Z0(i,t,e,n){return Ar(i,t,1-Math.exp(-e*n))}function $0(i,t=1){return t-Math.abs(Kh(i,t*2)-t)}function K0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function J0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function j0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Q0(i,t){return i+Math.random()*(t-i)}function tg(i){return i*(.5-Math.random())}function eg(i){i!==void 0&&(Dd=i);let t=Dd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ng(i){return i*Er}function ig(i){return i*Ki}function sg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function rg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function xo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function og(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),p=o((t-n)/2),f=r((n-t)/2),u=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*p,a*c);break;case"YZY":i.set(l*p,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*p,a*h,a*c);break;case"XZX":i.set(a*h,l*u,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*u,a*c);break;case"ZYZ":i.set(l*u,l*f,a*h,a*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Wl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Re={DEG2RAD:Er,RAD2DEG:Ki,generateUUID:xi,clamp:re,euclideanModulo:Kh,mapLinear:q0,inverseLerp:Y0,lerp:Ar,damp:Z0,pingpong:$0,smoothstep:K0,smootherstep:J0,randInt:j0,randFloat:Q0,randFloatSpread:tg,seededRandom:eg,degToRad:ng,radToDeg:ig,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:xo,setQuaternionFromProperEuler:og,normalize:jh,denormalize:Jh},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ne=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],u=r[o+2],_=r[o+3];if(d!==_||l!==p||c!==f||h!==u){let g=l*p+c*f+h*u+d*_;g<0&&(p=-p,f=-f,u=-u,_=-_,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,a=Math.sin(a*y)/M,l=l*m+p*a,c=c*m+f*a,h=h*m+u*a,d=d*m+_*a}else{l=l*m+p*a,c=c*m+f*a,h=h*m+u*a,d=d*m+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],p=r[o+1],f=r[o+2],u=r[o+3];return t[e]=a*u+h*d+l*f-c*p,t[e+1]=l*u+h*p+c*d-a*f,t[e+2]=c*u+h*f+a*p-l*d,t[e+3]=h*u-a*d-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),p=l(n/2),f=l(s/2),u=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"YXZ":this._x=p*h*d+c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"ZXY":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d-p*f*u;break;case"ZYX":this._x=p*h*d-c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d+p*f*u;break;case"YZX":this._x=p*h*d+c*f*u,this._y=c*f*d+p*h*u,this._z=c*h*u-p*f*d,this._w=c*h*d-p*f*u;break;case"XZY":this._x=p*h*d-c*f*u,this._y=c*f*d-p*h*u,this._z=c*h*u+p*f*d,this._w=c*h*d+p*f*u;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new N,Od=new Ne,ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],p=n[2],f=n[5],u=n[8],_=s[0],g=s[3],m=s[6],y=s[1],M=s[4],b=s[7],w=s[2],T=s[5],x=s[8];return r[0]=o*_+a*y+l*w,r[3]=o*g+a*M+l*T,r[6]=o*m+a*b+l*x,r[1]=c*_+h*y+d*w,r[4]=c*g+h*M+d*T,r[7]=c*m+h*b+d*x,r[2]=p*_+f*y+u*w,r[5]=p*g+f*M+u*T,r[8]=p*m+f*b+u*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,f=c*r-o*l,u=e*d+n*p+s*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/u;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},zc=new ee,Ud=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fd=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Lr,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Ud,fromXYZ:Fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var fe=ag();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xs===void 0&&(xs=Nr("canvas")),xs.width=t.width,xs.height=t.height;let s=xs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ui(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gc(s[o].image)):r.push(Gc(s[o]))}else r=Gc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var cg=0,Vc=new N,hn=class i extends Nn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yn,s=Yn,r=cn,o=as,a=kn,l=fn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=xi(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Uh;hn.DEFAULT_ANISOTROPY=1;var be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],f=l[5],u=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-_)<.01&&Math.abs(u-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+_)<.1&&Math.abs(u+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,w=(m+1)/2,T=(h+p)/4,x=(d+_)/4,S=(u+g)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-u)*(g-u)+(d-_)*(d-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-u)/y,this.y=(d-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oa=class extends Nn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Or=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ue=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,h,d,p,f,u,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,p,f,u,_,g)}set(t,e,n,s,r,o,a,l,c,h,d,p,f,u,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=p,m[3]=f,m[7]=u,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),o=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*d,u=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+u*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=u+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*d,u=c*h,_=c*d;e[0]=p+_*a,e[4]=u*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-u,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*d,u=c*h,_=c*d;e[0]=p-_*a,e[4]=-o*d,e[8]=u+f*a,e[1]=f+u*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*d,u=a*h,_=a*d;e[0]=l*h,e[4]=u*c-f,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=f*c-u,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,u=a*l,_=a*c;e[0]=l*h,e[4]=_-p*d,e[8]=u*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+u,e[10]=p-_*d}else if(t.order==="XZY"){let p=o*l,f=o*c,u=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+_,e[5]=o*h,e[9]=f*d-u,e[2]=u*d-f,e[6]=a*h,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,n){let s=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Mi.crossVectors(n,gn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Mi.crossVectors(n,gn)),Mi.normalize(),Xo.crossVectors(gn,Mi),s[0]=Mi.x,s[4]=Xo.x,s[8]=gn.x,s[1]=Mi.y,s[5]=Xo.y,s[9]=gn.y,s[2]=Mi.z,s[6]=Xo.z,s[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],p=n[9],f=n[13],u=n[2],_=n[6],g=n[10],m=n[14],y=n[3],M=n[7],b=n[11],w=n[15],T=s[0],x=s[4],S=s[8],P=s[12],I=s[1],U=s[5],z=s[9],k=s[13],C=s[2],B=s[6],Y=s[10],X=s[14],Q=s[3],$=s[7],tt=s[11],xt=s[15];return r[0]=o*T+a*I+l*C+c*Q,r[4]=o*x+a*U+l*B+c*$,r[8]=o*S+a*z+l*Y+c*tt,r[12]=o*P+a*k+l*X+c*xt,r[1]=h*T+d*I+p*C+f*Q,r[5]=h*x+d*U+p*B+f*$,r[9]=h*S+d*z+p*Y+f*tt,r[13]=h*P+d*k+p*X+f*xt,r[2]=u*T+_*I+g*C+m*Q,r[6]=u*x+_*U+g*B+m*$,r[10]=u*S+_*z+g*Y+m*tt,r[14]=u*P+_*k+g*X+m*xt,r[3]=y*T+M*I+b*C+w*Q,r[7]=y*x+M*U+b*B+w*$,r[11]=y*S+M*z+b*Y+w*tt,r[15]=y*P+M*k+b*X+w*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],f=t[14],u=t[3],_=t[7],g=t[11],m=t[15],y=l*f-c*p,M=a*f-c*d,b=a*p-l*d,w=o*f-c*h,T=o*p-l*h,x=o*d-a*h;return e*(_*y-g*M+m*b)-n*(u*y-g*w+m*T)+s*(u*M-_*w+m*x)-r*(u*b-_*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],f=t[11],u=t[12],_=t[13],g=t[14],m=t[15],y=e*a-n*o,M=e*l-s*o,b=e*c-r*o,w=n*l-s*a,T=n*c-r*a,x=s*c-r*l,S=h*_-d*u,P=h*g-p*u,I=h*m-f*u,U=d*g-p*_,z=d*m-f*_,k=p*m-f*g,C=y*k-M*z+b*U+w*I-T*P+x*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/C;return t[0]=(a*k-l*z+c*U)*B,t[1]=(s*z-n*k-r*U)*B,t[2]=(_*x-g*T+m*w)*B,t[3]=(p*T-d*x-f*w)*B,t[4]=(l*I-o*k-c*P)*B,t[5]=(e*k-s*I+r*P)*B,t[6]=(g*b-u*x-m*M)*B,t[7]=(h*x-p*b+f*M)*B,t[8]=(o*z-a*I+c*S)*B,t[9]=(n*I-e*z-r*S)*B,t[10]=(u*T-_*b+m*y)*B,t[11]=(d*b-h*T-f*y)*B,t[12]=(a*P-o*U-l*S)*B,t[13]=(e*U-n*P+s*S)*B,t[14]=(_*M-u*w-g*y)*B,t[15]=(h*w-d*M+p*y)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,f=r*h,u=r*d,_=o*h,g=o*d,m=a*d,y=l*c,M=l*h,b=l*d,w=n.x,T=n.y,x=n.z;return s[0]=(1-(_+m))*w,s[1]=(f+b)*w,s[2]=(u-M)*w,s[3]=0,s[4]=(f-b)*T,s[5]=(1-(p+m))*T,s[6]=(g+y)*T,s[7]=0,s[8]=(u+M)*x,s[9]=(g-y)*x,s[10]=(1-(p+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Cn.copy(this);let c=1/o,h=1/a,d=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),u,_;if(l)u=r/(o-r),_=o*r/(o-r);else if(a===Mn)u=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Us)u=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),u,_;if(l)u=1/(o-r),_=o/(o-r);else if(a===Mn)u=-2/(o-r),_=-(o+r)/(o-r);else if(a===Us)u=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=u,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new N,Cn=new ue,hg=new N(0,0,0),ug=new N(1,1,1),Mi=new N,Xo=new N,gn=new N,Bd=new ue,kd=new Ne,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kd.setFromEuler(this),this.setFromQuaternion(kd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},dg=0,zd=new N,ys=new Ne,oi=new ue,qo=new N,_r=new N,fg=new N,pg=new Ne,Gd=new N(1,0,0),Vd=new N(0,1,0),Hd=new N(0,0,1),Wd={type:"added"},mg={type:"removed"},vs={type:"childadded",child:null},Hc={type:"childremoved",child:null},Wc=!0,Xc=!0,Xe=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Kn,n=new Ne,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ee}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Wc,this.matrixWorldAutoUpdate=Xc,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(Gd,t)}rotateY(t){return this.rotateOnAxis(Vd,t)}rotateZ(t){return this.rotateOnAxis(Hd,t)}translateOnAxis(t,e){return zd.copy(t).applyQuaternion(this.quaternion),this.position.add(zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gd,t)}translateY(t){return this.translateOnAxis(Vd,t)}translateZ(t){return this.translateOnAxis(Hd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?qo.copy(t):qo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(_r,qo,this.up):oi.lookAt(qo,_r,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(oi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wd),vs.child=t,this.dispatchEvent(vs),vs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),Hc.child=t,this.dispatchEvent(Hc),Hc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wd),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,t,fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),f=o(t.animations),u=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),u.length>0&&(n.nodes=u)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xc=t}};Xe.DEFAULT_UP=new N(0,1,0);var ye=class extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),f=.02,u=.005;c.inputState.pinching&&p>f+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},np={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},Wi={h:0,s:0,l:0};function qc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=fe.workingColorSpace){if(t=Kh(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=qc(o,r,t+1/3),this.g=qc(o,r,t),this.b=qc(o,r,t-1/3)}return fe.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=np[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return fe.workingToColorSpace(je.copy(this),t),Math.round(re(je.r*255,0,255))*65536+Math.round(re(je.g*255,0,255))*256+Math.round(re(je.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.workingToColorSpace(je.copy(this),e);let n=je.r,s=je.g,r=je.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=ke){fe.workingToColorSpace(je.copy(this),t);let e=je.r,n=je.g,s=je.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(Wi),Pn.s===0&&(Pn.h=Wi.h),Wi.s===0&&(Wi.h=Pn.h);let n=Ar(Pn.h,Wi.h,e),s=Ar(Pn.s,Wi.s,e),r=Ar(Pn.l,Wi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Qt;Qt.NAMES=np;var Ur=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fr=class extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},In=new N,ai=new N,Yc=new N,li=new N,bs=new N,Ms=new N,Xd=new N,Zc=new N,$c=new N,Kc=new N,Jc=new be,jc=new be,Qc=new be,Gs=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),ai.subVectors(n,e),Yc.subVectors(t,e);let o=In.dot(In),a=In.dot(ai),l=In.dot(Yc),c=ai.dot(ai),h=ai.dot(Yc),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(c*l-a*h)*p,u=(o*h-a*l)*p;return r.set(1-f-u,u,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(o,li.y),l.addScaledVector(a,li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Jc.setScalar(0),jc.setScalar(0),Qc.setScalar(0),Jc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),Qc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(jc,r.y),o.addScaledVector(Qc,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),ai.subVectors(t,e),In.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),In.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;bs.subVectors(s,n),Ms.subVectors(r,n),Zc.subVectors(t,n);let l=bs.dot(Zc),c=Ms.dot(Zc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let h=bs.dot($c),d=Ms.dot($c);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(bs,o);Kc.subVectors(t,r);let f=bs.dot(Kc),u=Ms.dot(Kc);if(u>=0&&f<=u)return e.copy(r);let _=f*c-l*u;if(_<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Ms,a);let g=h*u-f*d;if(g<=0&&d-h>=0&&f-u>=0)return Xd.subVectors(r,s),a=(d-h)/(d-h+(f-u)),e.copy(s).addScaledVector(Xd,a);let m=1/(g+_+p);return o=_*m,a=p*m,e.copy(n).addScaledVector(bs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yo.copy(n.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),Zo.subVectors(this.max,yr),Ss.subVectors(t.a,yr),ws.subVectors(t.b,yr),Ts.subVectors(t.c,yr),!th(xg,Ss,ws,Ts,Zo)))return!1;Si.subVectors(ws,Ss),wi.subVectors(Ts,ws),Xi.subVectors(Ss,Ts);let e=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-Xi.z,Xi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,Xi.z,0,-Xi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-Xi.y,Xi.x,0];return th(e,Ss,ws,Ts,Zo)?($o.crossVectors(Si,wi),e=[$o.x,$o.y,$o.z],th(e,Ss,ws,Ts,Zo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new N,new N,new N,new N,new N,new N,new N,new N],Ln=new N,Yo=new un,Ss=new N,ws=new N,Ts=new N,Si=new N,wi=new N,Xi=new N,yr=new N,Zo=new N,$o=new N,qi=new N,xg=[1,0,0,0,1,0,0,0,1];function th(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qi.fromArray(i,r);let a=s.x*Math.abs(qi.x)+s.y*Math.abs(qi.y)+s.z*Math.abs(qi.z),l=t.dot(qi),c=e.dot(qi),h=n.dot(qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ue=new N,Ko=new bt,_g=0,ln=class extends Nn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Wl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.array)}};var Vs=class extends ln{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hs=class extends ln{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends ln{constructor(t,e,n){super(new Float32Array(t),e,n)}},yg=new un,vr=new N,eh=new N,Ji=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(eh)),this.expandByPoint(vr.copy(t.center).sub(eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vg=0,bn=new ue,nh=new Xe,Es=new N,xn=new un,br=new un,Xn=new N,Jo=new N,jo=new N,Me=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(H0(t)?Hs:Vs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return nh.lookAt(t),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,xn.min),jo.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(jo)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jo.addVectors(xn.min,br.min),jo.addVectors(xn.max,br.max),xn.expandByPoint(Jo),xn.expandByPoint(jo)):(xn.expandByPoint(br.min),xn.expandByPoint(br.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xn.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),Xn.add(Es)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ln(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new N,l[P]=new N;let h=new N,d=new N,p=new N,f=new bt,u=new bt,_=new bt,g=new N,m=new N;function y(P,I,U){c[P]=c[I]=c[U]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,I),p.fromBufferAttribute(n,U),f.fromBufferAttribute(r,P),u.fromBufferAttribute(r,I),_.fromBufferAttribute(r,U),d.sub(h),p.sub(h),u.sub(f),_.sub(f);let z=1/(u.x*_.y-_.x*u.y);isFinite(z)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(p,-u.y).multiplyScalar(z),m.copy(p).multiplyScalar(u.x).addScaledVector(d,-_.x).multiplyScalar(z),a[P].add(g),a[I].add(g),a[U].add(g),l[P].add(m),l[I].add(m),l[U].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,I=M.length;P<I;++P){let U=M[P],z=U.start,k=U.count;for(let C=z,B=Math.min(t.count,z+k);C<B;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new N,w=new N,T=new N,x=new N;function S(P){T.fromBufferAttribute(s,P),x.copy(T);let I=a[P];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,I);let z=w.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,z)}for(let P=0,I=n.count;P<I;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let p=0,f=t.count;p<f;p+=3){let u=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,u),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,u),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(u,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xn.fromBufferAttribute(t,e),Xn.normalize(),t.setXYZ(e,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),f=0,u=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let m=0;m<h;m++)p[u++]=c[f++]}return new ln(p,h,d)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,f=d.length;p<f;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Br=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function qd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var an=new N,Ws=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Wl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jh(t,this.data.array)}},ih=new N,bg=new N,Mg=new ee,Fe=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ih.subVectors(n,e).cross(bg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mg.getNormalMatrix(t),s=this.coplanarPoint(ih).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sg=0,Dn=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=nr,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Ph,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wa,this.stencilZFail=wa,this.stencilZPass=wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fe().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xs=class extends Dn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},As,Mr=new N,Rs=new N,Cs=new N,Ps=new bt,Sr=new bt,ip=new ue,Qo=new N,wr=new N,ta=new N,Yd=new bt,sh=new bt,Zd=new bt,Jn=class extends Xe{constructor(t=new Xs){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Br(e,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new Ws(n,3,0,!1)),As.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=As,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),ip.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ea(Qo.set(-.5,-.5,0),Cs,o,Rs,s,r),ea(wr.set(.5,-.5,0),Cs,o,Rs,s,r),ea(ta.set(.5,.5,0),Cs,o,Rs,s,r),Yd.set(0,0),sh.set(1,0),Zd.set(1,1);let a=t.ray.intersectTriangle(Qo,wr,ta,!1,Mr);if(a===null&&(ea(wr.set(-.5,.5,0),Cs,o,Rs,s,r),sh.set(0,1),a=t.ray.intersectTriangle(Qo,ta,wr,!1,Mr),a===null))return;let l=t.ray.origin.distanceTo(Mr);l<t.near||l>t.far||e.push({distance:l,point:Mr.clone(),uv:Gs.getInterpolation(Mr,Qo,wr,ta,Yd,sh,Zd,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ea(i,t,e,n,s,r){Ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Sr.x=r*Ps.x-s*Ps.y,Sr.y=s*Ps.x+r*Ps.y):Sr.copy(Ps),i.copy(t),i.x+=Sr.x,i.y+=Sr.y,i.applyMatrix4(ip)}var hi=new N,rh=new N,na=new N,ia=new N,Ai=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hi.copy(this.origin).addScaledVector(this.direction,e),hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),na.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(na),a=ia.dot(this.direction),l=-ia.dot(na),c=ia.lengthSq(),h=Math.abs(1-o*o),d,p,f,u;if(h>0)if(d=o*l-a,p=o*a-l,u=r*h,d>=0)if(p>=-u)if(p<=u){let _=1/h;d*=_,p*=_,f=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;else p<=-u?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c):p<=u?(d=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(rh).addScaledVector(na,p),f}intersectSphere(t,e){if(t.radius<0)return null;hi.subVectors(t.center,this.origin);let n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,f=t.z-o.z,u=e.x-o.x,_=e.y-o.y,g=e.z-o.z,m=n.x-o.x,y=n.y-o.y,M=n.z-o.z,b=Math.abs(l),w=Math.abs(c),T=Math.abs(h),x,S,P,I,U,z,k,C,B,Y,X,Q;if(b>=w&&b>=T?(P=l,z=d,B=u,Q=m,l>=0?(x=c,S=h,I=p,U=f,k=_,C=g,Y=y,X=M):(x=h,S=c,I=f,U=p,k=g,C=_,Y=M,X=y)):w>=T?(P=c,z=p,B=_,Q=y,c>=0?(x=h,S=l,I=f,U=d,k=g,C=u,Y=M,X=m):(x=l,S=h,I=d,U=f,k=u,C=g,Y=m,X=M)):(P=h,z=f,B=g,Q=M,h>=0?(x=l,S=c,I=d,U=p,k=u,C=_,Y=m,X=y):(x=c,S=l,I=p,U=d,k=_,C=u,Y=y,X=m)),P===0)return null;let $=x/P,tt=S/P,xt=1/P,vt=I-$*z,Dt=U-tt*z,nt=k-$*B,Mt=C-tt*B,Ot=Y-$*Q,H=X-tt*Q,J=Ot*Mt-H*nt,_t=vt*H-Dt*Ot,Nt=nt*Dt-Mt*vt;if(s){if(J<0||_t<0||Nt<0)return null}else if((J<0||_t<0||Nt<0)&&(J>0||_t>0||Nt>0))return null;let St=J+_t+Nt;if(St===0)return null;let wt=xt*(J*z+_t*B+Nt*Q);return(St>0?wt<0:wt>0)?null:this.at(wt/St,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},On=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},$d=new ue,Yi=new Ai,sa=new Ji,Kd=new N,ra=new N,oa=new N,aa=new N,Jd=new N,jd=new N,Qd=new N,la=new bt,ca=new bt,ha=new bt,oh=new be,ua=new be,tf=new N,da=new N,ie=class extends Xe{constructor(t=new Me,e=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ua.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(oh.fromBufferAttribute(o[c],e),a?ua.addScaledVector(oh,d):ua.addScaledVector(oh.sub(n),d))}n.add(ua)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),Yi.copy(t.ray).recast(t.near),!(sa.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(sa,Kd)===null||Yi.origin.distanceToSquared(Kd)>(t.far-t.near)**2))&&($d.copy(r).invert(),Yi.copy(t.ray).applyMatrix4($d),!(n.boundingBox!==null&&Yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let u=0,_=p.length;u<_;u++){let g=p[u],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,w=M;b<w;b+=3){let T=a.getX(b),x=a.getX(b+1),S=a.getX(b+2);s=fa(this,m,t,n,c,h,d,T,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=u,m=_;g<m;g+=3){let y=a.getX(g),M=a.getX(g+1),b=a.getX(g+2);s=fa(this,o,t,n,c,h,d,y,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let u=0,_=p.length;u<_;u++){let g=p[u],m=o[g.materialIndex],y=Math.max(g.start,f.start),M=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=y,w=M;b<w;b+=3){let T=b,x=b+1,S=b+2;s=fa(this,m,t,n,c,h,d,T,x,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let u=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=u,m=_;g<m;g+=3){let y=g,M=g+1,b=g+2;s=fa(this,o,t,n,c,h,d,y,M,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wg(i,t,e,n,s,r,o,a){let l;if(t.side===Ze?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Di,a),l===null)return null;da.copy(a),da.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(da);return c<e.near||c>e.far?null:{distance:c,point:da.clone(),object:i}}function fa(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ra),i.getVertexAttribute("position",l,oa),i.getVertexAttribute("position",c,aa);let h=wg(i,t,e,n,ra,oa,aa,tf);if(h){let d=new N;Gs.getBarycoord(tf,ra,oa,aa,d),s&&(i.getVertexAttribute("uv",a,la),i.getVertexAttribute("uv",l,ca),i.getVertexAttribute("uv",c,ha),h.uv=new bt().addScaledVector(la,d.x).addScaledVector(ca,d.y).addScaledVector(ha,d.z)),r&&(i.getVertexAttribute("uv1",a,la),i.getVertexAttribute("uv1",l,ca),i.getVertexAttribute("uv1",c,ha),h.uv1=new bt().addScaledVector(la,d.x).addScaledVector(ca,d.y).addScaledVector(ha,d.z)),o&&(i.getVertexAttribute("normal",a,Jd),i.getVertexAttribute("normal",l,jd),i.getVertexAttribute("normal",c,Qd),h.normal=new N().addScaledVector(Jd,d.x).addScaledVector(jd,d.y).addScaledVector(Qd,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};Gs.getNormal(ra,oa,aa,p.normal),h.face=p,h.barycoord=d}return h}var Fa=class extends hn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pe,h=Pe,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zi=new Ji,Tg=new bt(.5,.5),pa=new N,Ri=class{constructor(t=new Fe,e=new Fe,n=new Fe,s=new Fe,r=new Fe,o=new Fe){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],f=r[7],u=r[8],_=r[9],g=r[10],m=r[11],y=r[12],M=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,m-u,w-y).normalize(),s[1].setComponents(c+o,f+h,m+u,w+y).normalize(),s[2].setComponents(c+a,f+d,m+_,w+M).normalize(),s[3].setComponents(c-a,f-d,m-_,w-M).normalize(),n)s[4].setComponents(l,p,g,b).normalize(),s[5].setComponents(c-l,f-p,m-g,w-b).normalize();else if(s[4].setComponents(c-l,f-p,m-g,w-b).normalize(),e===Mn)s[5].setComponents(c+l,f+p,m+g,w+b).normalize();else if(e===Us)s[5].setComponents(l,p,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Tg.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ef=new ue,Ba=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ef.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ri),n[s].setFromProjectionMatrix(ef,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ka=class extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nf=new ue,mh=new Ai,ma=new Ji,ga=new N,kr=class extends Xe{constructor(t=new Me,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ma.copy(n.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;nf.copy(s).invert(),mh.copy(t.ray).applyMatrix4(nf);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let u=p,_=f;u<_;u++){let g=c.getX(u);ga.fromBufferAttribute(d,g),sf(ga,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let u=p,_=f;u<_;u++)ga.fromBufferAttribute(d,u),sf(ga,u,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sf(i,t,e,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<e){let l=new N;mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zr=class extends hn{constructor(t=[],e=mi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},di=class extends hn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends hn{constructor(t,e,n=Fn,s,r,o,a=Pe,l=Pe,c,h=$n,d=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends fi{constructor(t,e=Fn,n=mi,s,r,o=Pe,a=Pe,l,c=$n){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,f=0;u("z","y","x",-1,-1,n,e,t,o,r,0),u("z","y","x",1,-1,n,e,-t,o,r,1),u("x","z","y",1,1,t,n,e,s,o,2),u("x","z","y",1,-1,t,n,-e,s,o,3),u("x","y","z",1,-1,t,e,n,s,r,4),u("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2));function u(_,g,m,y,M,b,w,T,x,S,P){let I=b/x,U=w/S,z=b/2,k=w/2,C=T/2,B=x+1,Y=S+1,X=0,Q=0,$=new N;for(let tt=0;tt<Y;tt++){let xt=tt*U-k;for(let vt=0;vt<B;vt++){let Dt=vt*I-z;$[_]=Dt*y,$[g]=xt*M,$[m]=C,c.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[m]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(vt/x),d.push(1-tt/S),X+=1}}for(let tt=0;tt<S;tt++)for(let xt=0;xt<x;xt++){let vt=p+xt+B*tt,Dt=p+xt+B*(tt+1),nt=p+(xt+1)+B*(tt+1),Mt=p+(xt+1)+B*tt;l.push(vt,Dt,Mt),l.push(Dt,nt,Mt),Q+=6}a.addGroup(f,Q,P),f+=Q,p+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var qs=class i extends Me{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(a,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ae=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],f=[],u=0,_=[],g=n/2,m=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ne(d,3)),this.setAttribute("normal",new ne(p,3)),this.setAttribute("uv",new ne(f,2));function y(){let b=new N,w=new N,T=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,U=I*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,C=k*l+a,B=Math.sin(C),Y=Math.cos(C);w.x=U*B,w.y=-I*n+g,w.z=U*Y,d.push(w.x,w.y,w.z),b.set(B,x,Y).normalize(),p.push(b.x,b.y,b.z),f.push(k,1-I),P.push(u++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=_[P][S],U=_[P+1][S],z=_[P+1][S+1],k=_[P][S+1];(t>0||P!==0)&&(h.push(I,U,k),T+=3),(e>0||P!==r-1)&&(h.push(U,z,k),T+=3)}c.addGroup(m,T,0),m+=T}function M(b){let w=u,T=new bt,x=new N,S=0,P=b===!0?t:e,I=b===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*I,0),p.push(0,I,0),f.push(.5,.5),u++;let U=u;for(let z=0;z<=s;z++){let C=z/s*l+a,B=Math.cos(C),Y=Math.sin(C);x.x=P*Y,x.y=g*I,x.z=P*B,d.push(x.x,x.y,x.z),p.push(0,I,0),T.x=B*.5+.5,T.y=Y*.5*I+.5,f.push(T.x,T.y),u++}for(let z=0;z<s;z++){let k=w+z,C=U+z;b===!0?h.push(C,C+1,k):h.push(C+1,C,k),S+=3}c.addGroup(m,S,b===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends Ae{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(o-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new ue;for(let f=0;f<=t;f++){let u=f/t;s[f]=this.getTangentAt(u,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let u=Math.acos(re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,u))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let u=1;u<=t;u++)r[u].applyMatrix4(l.makeRotationAxis(s[u],f*u)),o[u].crossVectors(s[u],r[u])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*d+this.aX,c=p*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},za=class extends Ys{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,f*=h,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rf=new N,of=new N,ah=new Qh,lh=new Qh,ch=new Qh,Ga=class extends yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(of.subVectors(s[0],s[1]).add(s[0]),c=of);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,u=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(h),f);_<1e-4&&(_=1),u<1e-4&&(u=_),g<1e-4&&(g=_),ah.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,u,_,g),lh.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,u,_,g),ch.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,u,_,g)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),lh.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),ch.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return n.set(ah.calc(l),lh.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function af(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Eg(i,t){let e=1-i;return e*e*t}function Ag(i,t){return 2*(1-i)*i*t}function Rg(i,t){return i*i*t}function Rr(i,t,e,n){return Eg(i,t)+Ag(i,e)+Rg(i,n)}function Cg(i,t){let e=1-i;return e*e*e*t}function Pg(i,t){let e=1-i;return 3*e*e*i*t}function Ig(i,t){return 3*(1-i)*i*i*t}function Lg(i,t){return i*i*i*t}function Cr(i,t,e,n,s){return Cg(i,t)+Pg(i,e)+Ig(i,n)+Lg(i,s)}var Wr=class extends yn{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Va=class extends yn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends yn{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends yn{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wa=class extends yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ji=class extends yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(af(a,l.x,c.x,h.x,d.x),af(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:za,CatmullRomCurve3:Ga,CubicBezierCurve:Wr,CubicBezierCurve3:Va,EllipseCurve:Ys,LineCurve:Xr,LineCurve3:Ha,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Wa,SplineCurve:ji}),Xa=class extends yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qi=class extends Xa{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Wr(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ji(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Ys(t,e,n,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class extends Qi{constructor(t){super(t),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Qi().fromJSON(s))}return this}};function Ng(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Bg(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,d=l;for(let p=e;p<s;p+=e){let f=i[p],u=i[p+1];f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>d&&(d=u)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Yr(r,o,e,a,l,c,0),o}function sp(i,t,e,n,s){let r;if(s===$g(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=lf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lf(o/n|0,i[o],i[o+1],r);return r&&$s(r,r.next)&&($r(r),r=r.next),r}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||Ce(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Yr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Hg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Og(i,n,s,r):Dg(i)){t.push(l.i,i.i,c.i),$r(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ug(ts(i),t),Yr(i,t,e,n,s,r,2)):o===2&&Fg(i,t,e,n,s,r):Yr(ts(i),t,e,n,s,r,1);break}}}function Dg(i){let t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),f=Math.max(a,l,c),u=n.next;for(;u!==t;){if(u.x>=h&&u.x<=p&&u.y>=d&&u.y<=f&&Tr(s,a,r,l,o,c,u.x,u.y)&&Ce(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function Og(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ce(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,f=Math.min(a,l,c),u=Math.min(h,d,p),_=Math.max(a,l,c),g=Math.max(h,d,p),m=xh(f,u,t,e,n),y=xh(_,g,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=m&&b&&b.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&Tr(a,h,l,d,c,p,M.x,M.y)&&Ce(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=f&&b.x<=_&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&Tr(a,h,l,d,c,p,b.x,b.y)&&Ce(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=u&&M.y<=g&&M!==s&&M!==o&&Tr(a,h,l,d,c,p,M.x,M.y)&&Ce(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=f&&b.x<=_&&b.y>=u&&b.y<=g&&b!==s&&b!==o&&Tr(a,h,l,d,c,p,b.x,b.y)&&Ce(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ug(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$s(n,s)&&op(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),$r(e),$r(e.next),e=i=s),e=e.next}while(e!==i);return ts(e)}function Fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&qg(o,a)){let l=ap(o,a);o=ts(o,o.next),l=ts(l,l.next),Yr(o,t,e,n,s,r,0),Yr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=sp(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xg(c))}s.sort(kg);for(let r=0;r<s.length;r++)e=zg(s[r],e);return e}function kg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function zg(i,t){let e=Gg(i,t);if(!e)return t;let n=ap(e,i);return ts(n,n.next),ts(e,e.next)}function Gg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&Vg(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function Vg(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Hg(i,t,e,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wg(s)}function Wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Tr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&rp(i,t,e,n,s,r,o,a)}function qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Yg(i,t)&&(Zr(i,t)&&Zr(t,i)&&Zg(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||$s(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function op(i,t,e,n){let s=_a(Ce(i,t,e)),r=_a(Ce(i,t,n)),o=_a(Ce(e,n,i)),a=_a(Ce(e,n,t));return!!(s!==r&&o!==a||s===0&&xa(i,e,t)||r===0&&xa(i,n,t)||o===0&&xa(e,i,n)||a===0&&xa(e,t,n))}function xa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function _a(i){return i>0?1:i<0?-1:0}function Yg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&op(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Zg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function ap(i,t){let e=_h(i.i,i.x,i.y),n=_h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lf(i,t,e,n){let s=_h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $g(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var yh=class{static triangulate(t,e,n=2){return Ng(t,e,n)}},$i=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cf(t),hf(n,t);let o=t.length;e.forEach(cf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hf(n,e[l]);let a=yh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Kr=class i extends Me{constructor(t=new Zs([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,u=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Kg,M,b=!1,w,T,x,S;if(m){M=m.getSpacedPoints(h),b=!0,p=!1;let st=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,st),T=new N,x=new N,S=new N}p||(g=0,f=0,u=0,_=0);let P=a.extractPoints(c),I=P.shape,U=P.holes;!$i.isClockWise(I)&&(I=I.reverse());for(let st=0,gt=U.length;st<gt;st++){let mt=U[st];$i.isClockWise(mt)&&(U[st]=mt.reverse())}function k(st){let mt=10000000000000001e-36,yt=st[0];for(let Pt=1;Pt<=st.length;Pt++){let L=Pt%st.length,D=st[L],F=D.x-yt.x,O=D.y-yt.y,W=F*F+O*O,R=Math.max(Math.abs(D.x),Math.abs(D.y),Math.abs(yt.x),Math.abs(yt.y)),lt=mt*R*R;if(W<=lt){st.splice(L,1),Pt--;continue}yt=D}}k(I),U.forEach(k);let C=U.length,B=I;for(let st=0;st<C;st++){let gt=U[st];I=I.concat(gt)}function Y(st,gt,mt){return gt||Kt("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(gt,mt)}let X=I.length;function Q(st,gt,mt){let yt,Pt,L,D=st.x-gt.x,F=st.y-gt.y,O=mt.x-st.x,W=mt.y-st.y,R=D*D+F*F,lt=D*W-F*O;if(Math.abs(lt)>Number.EPSILON){let Z=Math.sqrt(R),q=Math.sqrt(O*O+W*W),et=gt.x-F/Z,ut=gt.y+D/Z,j=mt.x-W/q,it=mt.y+O/q,E=((j-et)*W-(it-ut)*O)/(D*W-F*O);yt=et+D*E-st.x,Pt=ut+F*E-st.y;let v=yt*yt+Pt*Pt;if(v<=2)return new bt(yt,Pt);L=Math.sqrt(v/2)}else{let Z=!1;D>Number.EPSILON?O>Number.EPSILON&&(Z=!0):D<-Number.EPSILON?O<-Number.EPSILON&&(Z=!0):Math.sign(F)===Math.sign(W)&&(Z=!0),Z?(yt=-F,Pt=D,L=Math.sqrt(R)):(yt=D,Pt=F,L=Math.sqrt(R/2))}return new bt(yt/L,Pt/L)}let $=[];for(let st=0,gt=B.length,mt=gt-1,yt=st+1;st<gt;st++,mt++,yt++)mt===gt&&(mt=0),yt===gt&&(yt=0),$[st]=Q(B[st],B[mt],B[yt]);let tt=[],xt,vt=$.concat();for(let st=0,gt=C;st<gt;st++){let mt=U[st];xt=[];for(let yt=0,Pt=mt.length,L=Pt-1,D=yt+1;yt<Pt;yt++,L++,D++)L===Pt&&(L=0),D===Pt&&(D=0),xt[yt]=Q(mt[yt],mt[L],mt[D]);tt.push(xt),vt=vt.concat(xt)}let Dt;if(g===0)Dt=$i.triangulateShape(B,U);else{let st=[],gt=[];for(let mt=0;mt<g;mt++){let yt=mt/g,Pt=f*Math.cos(yt*Math.PI/2),L=u*Math.sin(yt*Math.PI/2)+_;for(let D=0,F=B.length;D<F;D++){let O=Y(B[D],$[D],L);_t(O.x,O.y,-Pt),yt===0&&st.push(O)}for(let D=0,F=C;D<F;D++){let O=U[D];xt=tt[D];let W=[];for(let R=0,lt=O.length;R<lt;R++){let Z=Y(O[R],xt[R],L);_t(Z.x,Z.y,-Pt),yt===0&&W.push(Z)}yt===0&&gt.push(W)}}Dt=$i.triangulateShape(st,gt)}let nt=Dt.length,Mt=u+_;for(let st=0;st<X;st++){let gt=p?Y(I[st],vt[st],Mt):I[st];b?(x.copy(w.normals[0]).multiplyScalar(gt.x),T.copy(w.binormals[0]).multiplyScalar(gt.y),S.copy(M[0]).add(x).add(T),_t(S.x,S.y,S.z)):_t(gt.x,gt.y,0)}for(let st=1;st<=h;st++)for(let gt=0;gt<X;gt++){let mt=p?Y(I[gt],vt[gt],Mt):I[gt];b?(x.copy(w.normals[st]).multiplyScalar(mt.x),T.copy(w.binormals[st]).multiplyScalar(mt.y),S.copy(M[st]).add(x).add(T),_t(S.x,S.y,S.z)):_t(mt.x,mt.y,d/h*st)}for(let st=g-1;st>=0;st--){let gt=st/g,mt=f*Math.cos(gt*Math.PI/2),yt=u*Math.sin(gt*Math.PI/2)+_;for(let Pt=0,L=B.length;Pt<L;Pt++){let D=Y(B[Pt],$[Pt],yt);_t(D.x,D.y,d+mt)}for(let Pt=0,L=U.length;Pt<L;Pt++){let D=U[Pt];xt=tt[Pt];for(let F=0,O=D.length;F<O;F++){let W=Y(D[F],xt[F],yt);b?_t(W.x,W.y+M[h-1].y,M[h-1].x+mt):_t(W.x,W.y,d+mt)}}}Ot(),H();function Ot(){let st=s.length/3;if(p){let gt=0,mt=X*gt;for(let yt=0;yt<nt;yt++){let Pt=Dt[yt];Nt(Pt[2]+mt,Pt[1]+mt,Pt[0]+mt)}gt=h+g*2,mt=X*gt;for(let yt=0;yt<nt;yt++){let Pt=Dt[yt];Nt(Pt[0]+mt,Pt[1]+mt,Pt[2]+mt)}}else{for(let gt=0;gt<nt;gt++){let mt=Dt[gt];Nt(mt[2],mt[1],mt[0])}for(let gt=0;gt<nt;gt++){let mt=Dt[gt];Nt(mt[0]+X*h,mt[1]+X*h,mt[2]+X*h)}}n.addGroup(st,s.length/3-st,0)}function H(){let st=s.length/3,gt=0;J(B,gt),gt+=B.length;for(let mt=0,yt=U.length;mt<yt;mt++){let Pt=U[mt];J(Pt,gt),gt+=Pt.length}n.addGroup(st,s.length/3-st,1)}function J(st,gt){let mt=st.length;for(;--mt>=0;){let yt=mt,Pt=mt-1;Pt<0&&(Pt=st.length-1);for(let L=0,D=h+g*2;L<D;L++){let F=X*L,O=X*(L+1),W=gt+yt+F,R=gt+Pt+F,lt=gt+Pt+O,Z=gt+yt+O;St(W,R,lt,Z)}}}function _t(st,gt,mt){l.push(st),l.push(gt),l.push(mt)}function Nt(st,gt,mt){wt(st),wt(gt),wt(mt);let yt=s.length/3,Pt=y.generateTopUV(n,s,yt-3,yt-2,yt-1);Ht(Pt[0]),Ht(Pt[1]),Ht(Pt[2])}function St(st,gt,mt,yt){wt(st),wt(gt),wt(yt),wt(gt),wt(mt),wt(yt);let Pt=s.length/3,L=y.generateSideWallUV(n,s,Pt-6,Pt-3,Pt-2,Pt-1);Ht(L[0]),Ht(L[1]),Ht(L[3]),Ht(L[1]),Ht(L[2]),Ht(L[3])}function wt(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Ht(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Jg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new i(n,t.options)}},Kg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[s*3],f=t[s*3+1],u=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-d),new bt(p,1-u),new bt(_,1-m)]:[new bt(a,1-l),new bt(h,1-d),new bt(f,1-u),new bt(g,1-m)]}};function Jg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class i extends Me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new N,p=new bt,f=new N,u=new N,_=new N,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,u.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(u)}for(let y=0;y<=e;y++){let M=n+y*h*s,b=Math.sin(M),w=Math.cos(M);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*b,d.y=t[T].y,d.z=t[T].x*w,o.push(d.x,d.y,d.z),p.x=y/e,p.y=T/(t.length-1),a.push(p.x,p.y);let x=l[3*T+0]*b,S=l[3*T+1],P=l[3*T+0]*w;c.push(x,S,P)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let b=M+y*t.length,w=b,T=b+t.length,x=b+t.length+1,S=b+1;r.push(w,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new ne(o,3)),this.setAttribute("uv",new ne(a,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Un=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,f=[],u=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*p-o;for(let M=0;M<c;M++){let b=M*d-r;u.push(b,-y,0),_.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let M=y+c*m,b=y+c*(m+1),w=y+1+c*(m+1),T=y+1+c*m;f.push(M,b,T),f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},es=class i extends Me{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,f=new N,u=new bt;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),u.x=(f.x/e+1)/2,u.y=(f.y/e+1)/2,h.push(u.x,u.y)}d+=p}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,M=y,b=y+n+1,w=y+n+2,T=y+1;a.push(M,b,T),a.push(b,w,T)}}this.setIndex(a),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var qe=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,p=new N,f=[],u=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,b=o+M*a,w=t*Math.cos(b),T=Math.sqrt(t*t-w*w),x=0;m===0&&o===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let P=S/e,I=s+P*r;d.x=-T*Math.cos(I),d.y=w,d.z=T*Math.sin(I),u.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),g.push(P+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=h[m][y+1],b=h[m][y],w=h[m+1][y],T=h[m+1][y+1];(m!==0||o>0)&&f.push(M,b,T),(m!==n-1||l<Math.PI)&&f.push(b,w,T)}this.setIndex(f),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(_,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pi=class i extends Me{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new N,f=new N,u=new N;for(let _=0;_<=n;_++){let g=o+_/n*a;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),u.subVectors(f,p).normalize(),h.push(u.x,u.y,u.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,b=(s+1)*_+g;l.push(m,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(uf(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(uf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function tn(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function uf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}var lp={clone:cs,merge:tn},Qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qg,this.fragmentShader=tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends dn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qe=class extends Dn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jr=class extends Dn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=go,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ya=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ya(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ci=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Ci{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fh:r=t,a=2*e-n;break;case ph:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:o=t,l=2*n-e;break;case ph:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,u=(n-e)/(s-e),_=u*u,g=_*u,m=-p*g+2*p*_-p*u,y=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*u+1,M=(-1-f)*g+(1.5+f)*_+.5*u,b=f*g-f*_;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+y*o[c+w]+M*o[l+w]+b*o[d+w];return r}},Ka=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Ja=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ja=class extends Ci{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(n-e)/(s-e),_=1-u;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*u;return r}let p=a*2,f=t-1;for(let u=0;u!==a;++u){let _=o[c+u],g=o[l+u],m=f*p+u*2,y=d[m],M=d[m+1],b=t*p+u*2,w=h[b],T=h[b+1],x=nx(n,e,y,w,s);r[u]=cp(x,_,M,T,g)}return r}};function cp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function ex(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function nx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=cp(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ex(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ya(t.settings)&&(n.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case Na:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ya(this.settings)&&(df(this.settings.inTangents,t),df(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ya(this.settings)&&(ff(this.settings.inTangents,t),ff(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Kt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&X0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,p=d-n,f=d+n;for(let u=0;u!==n;++u){let _=e[d+u];if(_!==e[p+u]||_!==e[f+u]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function df(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ff(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vn.prototype.ValueTypeName="";vn.prototype.TimeBufferType=Float32Array;vn.prototype.ValueBufferType=Float32Array;vn.prototype.DefaultInterpolation=Na;var Pi=class extends vn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Pr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qa=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="color";var tl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="number";var el=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ne.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qr=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends vn{constructor(t,e,n){super(t,e,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Pr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends vn{constructor(t,e,n,s){super(t,e,n,s)}};nl.prototype.ValueTypeName="vector";var il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let f=c[d],u=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hp=new il,sl=class{constructor(t){this.manager=t!==void 0?t:hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ns=class extends Xe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},to=class extends ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new ue,pf=new N,mf=new N,Ks=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pf.setFromMatrixPosition(t.matrixWorld),e.position.copy(pf),mf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},va=new N,ba=new Ne,qn=new N,eo=class extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(va,ba,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ba,qn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(va,ba,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(va,ba,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new N,gf=new bt,xf=new bt,Ye=class extends eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ki*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ki*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,gf,xf),e.subVectors(xf,gf)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Er*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vh=class extends Ks{constructor(){super(new Ye(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Ki*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Js=class extends ns{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},bh=class extends Ks{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0}},js=class extends ns{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},no=class extends eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Ks{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},io=class extends ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ls=-90,Ns=1,Qs=class extends Xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye(Ls,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Ye(Ls,Ns,t,e);r.layers=this.layers,this.add(r);let o=new Ye(Ls,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Ye(Ls,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Ye(Ls,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Ye(Ls,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,f),t.xr.enabled=u,n.texture.needsPMREMUpdate=!0}},rl=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",ix=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",sx="[^"+eu.replace("\\.","")+"]",rx=/((?:WC+[\/:])*)/.source.replace("WC",nu),ox=/(WCOD+)?/.source.replace("WCOD",sx),ax=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),cx=new RegExp("^"+rx+ox+ax+lx+"$"),hx=["material","materials","bones","map"],Ma=["__proto__","constructor","prototype"],Sh=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ix,"")}static parseTrackName(t){let e=cx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ma.includes(n)||Ma.includes(e.objectIndex)||Ma.includes(s)||Ma.includes(r)){Kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=Sh;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var _f=new ue,tr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ai(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _f.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_f),this}intersectObject(t,e=!0,n=[]){return wh(t,this,n,e),n.sort(yf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wh(t[s],this,n,e);return n.sort(yf),n}};function yf(i,t){return i.distance-t.distance}function wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)wh(r[o],t,e,!0)}}var jn=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Th=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var so=class extends Nn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function iu(i,t,e,n){let s=ux(n);switch(e){case Vh:return i*t;case Wh:return i*t/s.components*s.byteLength;case ul:return i*t/s.components*s.byteLength;case Ui:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case fl:return i*t*4/s.components*s.byteLength;case co:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(i,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(i,8)*Math.max(t,8)/2;case _l:case yl:case bl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case po:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case kl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Gl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ux(i){switch(i){case fn:case Bh:return{byteLength:1,components:1};case ir:case kh:case Bn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Fn:case ll:case pn:return{byteLength:4,components:1};case zh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Lp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xx(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=i.HALF_FLOAT;else if(h instanceof Uint16Array)u=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=i.SHORT;else if(h instanceof Uint32Array)u=i.UNSIGNED_INT;else if(h instanceof Int32Array)u=i.INT;else if(h instanceof Int8Array)u=i.BYTE;else if(h instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let d=c.array,p=c.updateRanges;if(i.bindBuffer(h,l),p.length===0)i.bufferSubData(h,0,d);else{p.sort(s);let f=0;for(let u=1;u<p.length;u++){let _=p[f],g=p[u];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,p[f]=g)}p.length=f+1;for(let u=0,_=p.length;u<_;u++){let g=p[u];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yx=`#ifdef USE_ALPHAHASH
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
#endif`,vx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ex=`#ifdef USE_BATCHING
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
#endif`,Ax=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Px=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s_=`#ifdef USE_GRADIENTMAP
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
}`,r_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c_=`#ifdef USE_ANISOTROPY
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
#endif`,h_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p_=`PhysicalMaterial material;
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
#endif`,m_=`uniform sampler2D dfgLUT;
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
}`,g_=`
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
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
#endif`,__=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,A_=`#if defined( USE_POINTS_UV )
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
#endif`,R_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I_=`#if defined( USE_MORPHCOLORS )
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
#endif`,L_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N_=`#ifdef USE_MORPHTARGETS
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
#endif`,D_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,z_=`#ifdef USE_NORMALMAP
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
#endif`,G_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ny=`float getShadowMask() {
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform float backgroundBlurriness;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ty=`#define DISTANCE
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
}`,Ey=`#define DISTANCE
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
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Oy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Fy=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Vy=`#define STANDARD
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
}`,Hy=`#define TOON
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
}`,Wy=`#define TOON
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
}`,Xy=`uniform float size;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#include <common>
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
}`,Zy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:_x,alphahash_pars_fragment:yx,alphamap_fragment:vx,alphamap_pars_fragment:bx,alphatest_fragment:Mx,alphatest_pars_fragment:Sx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ex,batching_vertex:Ax,begin_vertex:Rx,beginnormal_vertex:Cx,bsdfs:Px,iridescence_fragment:Ix,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Nx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Ox,clipping_planes_vertex:Ux,color_fragment:Fx,color_pars_fragment:Bx,color_pars_vertex:kx,color_vertex:zx,common:Gx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:$x,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Jx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:c_,envmap_vertex:Qx,fog_vertex:t_,fog_pars_vertex:e_,fog_fragment:n_,fog_pars_fragment:i_,gradientmap_pars_fragment:s_,lightmap_pars_fragment:r_,lights_lambert_fragment:o_,lights_lambert_pars_fragment:a_,lights_pars_begin:l_,lights_toon_fragment:h_,lights_toon_pars_fragment:u_,lights_phong_fragment:d_,lights_phong_pars_fragment:f_,lights_physical_fragment:p_,lights_physical_pars_fragment:m_,lights_fragment_begin:g_,lights_fragment_maps:x_,lights_fragment_end:__,lightprobes_pars_fragment:y_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:M_,logdepthbuf_vertex:S_,map_fragment:w_,map_pars_fragment:T_,map_particle_fragment:E_,map_particle_pars_fragment:A_,metalnessmap_fragment:R_,metalnessmap_pars_fragment:C_,morphinstance_vertex:P_,morphcolor_vertex:I_,morphnormal_vertex:L_,morphtarget_pars_vertex:N_,morphtarget_vertex:D_,normal_fragment_begin:O_,normal_fragment_maps:U_,normal_pars_fragment:F_,normal_pars_vertex:B_,normal_vertex:k_,normalmap_pars_fragment:z_,clearcoat_normal_fragment_begin:G_,clearcoat_normal_fragment_maps:V_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:W_,opaque_fragment:X_,packing:q_,premultiplied_alpha_fragment:Y_,project_vertex:Z_,dithering_fragment:$_,dithering_pars_fragment:K_,roughnessmap_fragment:J_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:Q_,shadowmap_pars_vertex:ty,shadowmap_vertex:ey,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:sy,skinning_vertex:ry,skinnormal_vertex:oy,specularmap_fragment:ay,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:xy,background_frag:_y,backgroundCube_vert:yy,backgroundCube_frag:vy,cube_vert:by,cube_frag:My,depth_vert:Sy,depth_frag:wy,distance_vert:Ty,distance_frag:Ey,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Py,meshbasic_vert:Iy,meshbasic_frag:Ly,meshlambert_vert:Ny,meshlambert_frag:Dy,meshmatcap_vert:Oy,meshmatcap_frag:Uy,meshnormal_vert:Fy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Gy,meshphysical_frag:Vy,meshtoon_vert:Hy,meshtoon_frag:Wy,points_vert:Xy,points_frag:qy,shadow_vert:Yy,shadow_frag:Zy,sprite_vert:$y,sprite_frag:Ky},vo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ss});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=cn),new Qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Yl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new ie(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=up(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=up(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,t,e){return new vo(i,{minFilter:as,generateMipmaps:t,type:Bn,colorSpace:Ir,depthBuffer:e})}function rr(i,t,e){return new dn({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Ze,blending:ss,depthTest:!1,depthWrite:!1})}function up(i){return rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dp(i){return rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jy=256,fp=256,jy=512,ou=class{constructor(t){this._cubeMapGenerator=new Yl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xo(6/r),16),Jy),a=Math.min(2*o,fp),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=cn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Qy());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Oi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xo(s),fp),jy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Qy(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Vt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},ni={basic:{uniforms:tn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:tn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:tn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:tn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:tn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:tn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:tn([Vt.points,Vt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:tn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:tn([Vt.common,Vt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:tn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:tn([Vt.sprite,Vt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:tn([Vt.common,Vt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:tn([Vt.lights,Vt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ni.physical={uniforms:tn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Xl={r:0,b:0,g:0},tv=new ue,Np=new ee;Np.set(-1,0,0,0,1,0,0,0,1);function ev(i,t,e,n,s,r){let o=new Qt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null,f=new WeakMap,u=null;function _(w){let T=w.isScene===!0?w.background:null;if(T&&T.isTexture){let x=T.mapping;(x===mi||x===Oi||x===ao||x===lo)&&w.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(w):T=t.get(T)}return T}function g(w){let T=w.background,x=f.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(w,x));let S=w.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==S){let P=T.image;if(!(P&&(T.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;u===null&&(u=new ou(i)),x.renderTarget=u.fromTexture(T,S,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(w){let T=!1,x=_(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,T){let x=_(T);x&&x.isCubeTexture?(c===void 0&&(c=new ie(new De(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:cs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Np),c.material.toneMapped=fe.getTransfer(x.colorSpace)!==_e,(h!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ie(new Un(2,2),new dn({name:"BackgroundMaterial",uniforms:cs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=fe.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,T){w.getRGB(Xl,tu(i)),e.buffers.color.setClear(Xl.r,Xl.g,Xl.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return o},setClearColor:function(w,T=1){o.set(w),a=T,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:m,addToRenderList:y,dispose:b}}function nv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(U,z,k,C,B){let Y=!1,X=d(U,C,k,z);r!==X&&(r=X,c(r.object)),Y=f(U,C,k,B),Y&&u(U,C,k,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(U,z,k,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,z,k,C){let B=C.wireframe===!0,Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);let X=U.isInstancedMesh===!0?U.id:0,Q=Y[X];Q===void 0&&(Q={},Y[X]=Q);let $=Q[k.id];$===void 0&&($={},Q[k.id]=$);let tt=$[B];return tt===void 0&&(tt=p(l()),$[B]=tt),tt}function p(U){let z=[],k=[],C=[];for(let B=0;B<e;B++)z[B]=0,k[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:C,object:U,attributes:{},index:null}}function f(U,z,k,C){let B=r.attributes,Y=z.attributes,X=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let xt=B[$],vt=Y[$];if(vt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor)),xt===void 0||xt.attribute!==vt||vt&&xt.data!==vt.data)return!0;X++}return r.attributesNum!==X||r.index!==C}function u(U,z,k,C){let B={},Y=z.attributes,X=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let xt=Y[$];xt===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(xt=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(xt=U.instanceColor));let vt={};vt.attribute=xt,xt&&xt.data&&(vt.data=xt.data),B[$]=vt,X++}r.attributes=B,r.attributesNum=X,r.index=C}function _(){let U=r.newAttributes;for(let z=0,k=U.length;z<k;z++)U[z]=0}function g(U){m(U,0)}function m(U,z){let k=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;k[U]=1,C[U]===0&&(i.enableVertexAttribArray(U),C[U]=1),B[U]!==z&&(i.vertexAttribDivisor(U,z),B[U]=z)}function y(){let U=r.newAttributes,z=r.enabledAttributes;for(let k=0,C=z.length;k<C;k++)z[k]!==U[k]&&(i.disableVertexAttribArray(k),z[k]=0)}function M(U,z,k,C,B,Y,X){X===!0?i.vertexAttribIPointer(U,z,k,B,Y):i.vertexAttribPointer(U,z,k,C,B,Y)}function b(U,z,k,C){_();let B=C.attributes,Y=k.getAttributes(),X=z.defaultAttributeValues;for(let Q in Y){let $=Y[Q];if($.location>=0){let tt=B[Q];if(tt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let xt=tt.normalized,vt=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let nt=Dt.buffer,Mt=Dt.type,Ot=Dt.bytesPerElement,H=Mt===i.INT||Mt===i.UNSIGNED_INT||tt.gpuType===ll;if(tt.isInterleavedBufferAttribute){let J=tt.data,_t=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Nt=tt.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let St=0;St<$.locationSize;St++)m($.location+St,J.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<$.locationSize;St++)g($.location+St);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let St=0;St<$.locationSize;St++)M($.location+St,vt/$.locationSize,Mt,xt,_t*Ot,(Nt+vt/$.locationSize*St)*Ot,H)}else{if(tt.isInstancedBufferAttribute){for(let J=0;J<$.locationSize;J++)m($.location+J,tt.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let J=0;J<$.locationSize;J++)g($.location+J);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let J=0;J<$.locationSize;J++)M($.location+J,vt/$.locationSize,Mt,xt,vt*Ot,vt/$.locationSize*J*Ot,H)}}else if(X!==void 0){let xt=X[Q];if(xt!==void 0)switch(xt.length){case 2:i.vertexAttrib2fv($.location,xt);break;case 3:i.vertexAttrib3fv($.location,xt);break;case 4:i.vertexAttrib4fv($.location,xt);break;default:i.vertexAttrib1fv($.location,xt)}}}}y()}function w(){P();for(let U in n){let z=n[U];for(let k in z){let C=z[k];for(let B in C){let Y=C[B];for(let X in Y)h(Y[X].object),delete Y[X];delete C[B]}}delete n[U]}}function T(U){if(n[U.id]===void 0)return;let z=n[U.id];for(let k in z){let C=z[k];for(let B in C){let Y=C[B];for(let X in Y)h(Y[X].object),delete Y[X];delete C[B]}}delete n[U.id]}function x(U){for(let z in n){let k=n[z];for(let C in k){let B=k[C];if(B[U.id]===void 0)continue;let Y=B[U.id];for(let X in Y)h(Y[X].object),delete Y[X];delete B[U.id]}}}function S(U){for(let z in n){let k=n[z],C=U.isInstancedMesh===!0?U.id:0,B=k[C];if(B!==void 0){for(let Y in B){let X=B[Y];for(let Q in X)h(X[Q].object),delete X[Q];delete B[Y]}delete k[C],Object.keys(k).length===0&&delete n[z]}}}function P(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function iv(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==pn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:u,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:T}}function rv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fe,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,f){let u=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||u===null||u.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,M=y*4,b=m.clippingState||null;l.value=b,b=h(u,p,M,f);for(let w=0;w!==M;++w)b[w]=e[w];m.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,f,u){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,u!==!0||g===null){let m=f+_*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,b=f;M!==_;++M,b+=4)o.copy(d[M]).applyMatrix4(y,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var pp=256,ov=3,av=20,Dp=256,Op=16,lv=3,cv=new N,hv=new Qt,$l=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=cv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,u=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(hv));let g=new Qs(n,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=u,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,xo(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Oi?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),n=Math.log2(t)-ov;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=dv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Op);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-lv)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Dp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function uv(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dp}u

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
	`)}function dv(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Op}},`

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
	`)}function fv(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${av}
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
	`)}function pv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===ao||f===lo)if(t.has(p)){let u=t.get(p).texture;return a(u,p.mapping)}else{let u=p.image;if(u&&u.height>0){let _=new vo(u.height);return _.fromEquirectangularTexture(i,p),t.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,u=f===ao||f===lo,_=f===mi||f===Oi;if(u||_){let g=e.get(p),m=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==m)return n===null&&(n=new $l(i)),g=u?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let y=p.image;return u&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new $l(i)),g=u?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,f){return f===ao?p.mapping=mi:f===lo&&(p.mapping=Oi),p}function l(p){let f=0,u=6;for(let _=0;_<u;_++)p[_]!==void 0&&f++;return f===u}function c(p){let f=p.target;f.removeEventListener("dispose",c);let u=t.get(f);u!==void 0&&(t.delete(f),u.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let u=e.get(f);u!==void 0&&(e.delete(f),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function mv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function gv(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(u=>delete s[u]);function a(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete s[u.id],o.unregister(u);let _=r.get(u);_&&(t.remove(_),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(u){let _=u.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function d(u){let _=u.index,g=u.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,M=g.count>=65535?Hs:Vs,b=new M(Math.ceil(y/3)*6,1),w=b.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,P=0;S<y;S+=3){let I=x[S+0],U=x[S+1],z=x[S+2];w[P++]=I,w[P++]=U,w[P++]=U,w[P++]=z,w[P++]=z,w[P++]=I}}else{m=g.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,I=x+1,U=x+2;w[S++]=P,w[S++]=I,w[S++]=I,w[S++]=U,w[S++]=U,w[S++]=P}}b.version=m;let T=r.get(u);T&&t.remove(T),r.set(u,b)}function p(u){let _=r.get(u);if(_){let g=u.index;g!==null&&_.version<g.version&&d(u)}else d(u);return r.get(u)}function f(){for(let u in s){let _=s[u].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function xv(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,d*o,f),e.update(p,n,f))}function h(d,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,f);let _=0;for(let g=0;g<f;g++)_+=p[g];e.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _v(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:Kt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function yv(i,t,e){let n=new WeakMap,s=new be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,u=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;f===!0&&(M=1),u===!0&&(M=2),_===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*w*4*d),x=new Or(T,b,w,d);x.type=pn,x.needsUpdate=!0;let S=M*4;for(let I=0;I<d;I++){let U=g[I],z=m[I],k=y[I],C=b*w*4*I;for(let B=0;B<U.count;B++){let Y=B*S;f===!0&&(s.fromBufferAttribute(U,B),T[C+Y+0]=s.x,T[C+Y+1]=s.y,T[C+Y+2]=s.z,T[C+Y+3]=0),u===!0&&(s.fromBufferAttribute(z,B),T[C+Y+4]=s.x,T[C+Y+5]=s.y,T[C+Y+6]=s.z,T[C+Y+7]=0),_===!0&&(s.fromBufferAttribute(k,B),T[C+Y+8]=s.x,T[C+Y+9]=s.y,T[C+Y+10]=s.z,T[C+Y+11]=k.itemSize===4?s.w:1)}}p={count:d,texture:x,size:new bt(b,w)},n.set(a,p),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let u=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",u),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function vv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var bv={[Ih]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[ro]:"ACES_FILMIC_TONE_MAPPING",[Oh]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Mv(i,t,e,n,s,r){let o=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let d=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ie(h,d),f=new no(-1,1,1,-1,0,1),u=null,_=null,g=!1,m,y=null,M=[],b=!1,w=performance.now();this.setSize=function(T,x){o.setSize(T,x),a!==null&&a.setSize(T,x),l!==null&&l.setSize(T,x);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(T,x)}},this.setEffects=function(T){M=T,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new _n(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,S,{type:Bn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new fi(x,S),r===!0&&(c.format=ti,c.type=ls)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<M.length;I++){let U=M[I];U.setSize&&U.setSize(x,S),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(T,x){if(g||T.toneMapping===Qn&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&T.setRenderTarget(o),m=T.toneMapping,T.toneMapping=Qn,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=m,g=!0;let x=performance.now(),S=(x-w)/1e3;w=x;let P=o,I=a;for(let U=0;U<M.length;U++){let z=M[U];z.enabled!==!1&&(z.render(T,I,P,S),z.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(u!==T.outputColorSpace||_!==T.toneMapping){u=T.outputColorSpace,_=T.toneMapping,d.defines={},fe.getTransfer(u)===_e&&(d.defines.SRGB_TRANSFER="");let U=bv[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,T.setRenderTarget(y),T.render(p,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Up=new hn,Fp=new fi(1,1),Bp=new Gr(1),kp=new Or,zp=new Ua,Gp=new zr,mp=[],gp=[],xp=new Float32Array(16),_p=new Float32Array(9),yp=new Float32Array(4);function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=mp[s];if(r===void 0&&(r=new Float32Array(s),mp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jl(i,t){let e=gp[t];e===void 0&&(e=new Int32Array(t),gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Av(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;yp.set(n),i.uniformMatrix2fv(this.addr,!1,yp),Ge(e,n)}}function Rv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;_p.set(n),i.uniformMatrix3fv(this.addr,!1,_p),Ge(e,n)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(ze(e,n))return;xp.set(n),i.uniformMatrix4fv(this.addr,!1,xp),Ge(e,n)}}function Pv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Lv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Bv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(Fp):r=Up,e.setTexture2D(t||r,s)}function kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zp,s)}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Bp):r=Gp,e.setTextureCube(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kp,s)}function Vv(i){switch(i){case 5126:return Sv;case 35664:return wv;case 35665:return Tv;case 35666:return Ev;case 35674:return Av;case 35675:return Rv;case 35676:return Cv;case 5124:case 35670:return Pv;case 35667:case 35671:return Iv;case 35668:case 35672:return Lv;case 35669:case 35673:return Nv;case 5125:return Dv;case 36294:return Ov;case 36295:return Uv;case 36296:return Fv;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return zv;case 36289:case 36303:case 36311:case 36292:return Gv}}function Hv(i,t){i.uniform1fv(this.addr,t)}function Wv(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function Xv(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function qv(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function Yv(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function $v(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Kv(i,t){i.uniform1iv(this.addr,t)}function Jv(i,t){i.uniform2iv(this.addr,t)}function jv(i,t){i.uniform3iv(this.addr,t)}function Qv(i,t){i.uniform4iv(this.addr,t)}function tb(i,t){i.uniform1uiv(this.addr,t)}function eb(i,t){i.uniform2uiv(this.addr,t)}function nb(i,t){i.uniform3uiv(this.addr,t)}function ib(i,t){i.uniform4uiv(this.addr,t)}function sb(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(Fp):o=Up;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function rb(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zp,r[o])}function ob(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(Bp):o=Gp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ab(i,t,e){let n=this.cache,s=t.length,r=Jl(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kp,r[o])}function lb(i){switch(i){case 5126:return Hv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return $v;case 5124:case 35670:return Kv;case 35667:case 35671:return Jv;case 35668:case 35672:return jv;case 35669:case 35673:return Qv;case 5125:return tb;case 36294:return eb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return ab}}var au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}},lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lb(e.type)}},cu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function vp(i,t){i.seq.push(t),i.map[t.id]=t}function cb(i,t,e){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),o=su.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){vp(e,c===void 0?new au(a,i,t):new lu(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new cu(a),vp(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);cb(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function bp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var hb=37297,ub=0;function db(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Mp=new ee;function fb(i){fe._getMatrix(Mp,fe.workingColorSpace,i);let t=`mat3( ${Mp.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(i)){case Lr:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+db(i.getShaderSource(t),a)}else return r}function pb(i,t){let e=fb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mb={[Ih]:"Linear",[Lh]:"Reinhard",[Nh]:"Cineon",[ro]:"ACESFilmic",[Oh]:"AgX",[oo]:"Neutral",[Dh]:"Custom"};function gb(i,t){let e=mb[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new N;function xb(){fe.getLuminanceCoefficients(ql);let i=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _b(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function yb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yo(i){return i!==""}function wp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(bb,Mb)}function Mb(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hu(e)}var Sb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ep(i){return i.replace(Sb,wb)}function wb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ap(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Tb={[is]:"SHADOWMAP_TYPE_PCF",[er]:"SHADOWMAP_TYPE_VSM"};function Eb(i){return Tb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ab={[Oi]:"ENVMAP_MODE_REFRACTION"};function Rb(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ab[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cb={[ol]:"ENVMAP_BLENDING_MULTIPLY",[Gf]:"ENVMAP_BLENDING_MIX",[Vf]:"ENVMAP_BLENDING_ADD"};function Pb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cb[i.combine]||"ENVMAP_BLENDING_NONE"}function Ib(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Eb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rb(e),d=Pb(e),p=_b(e),f=yb(r),u=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(_=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[Ap(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?le.tonemapping_pars_fragment:"",e.toneMapping!==Qn?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,pb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=hu(o),o=wp(o,e),o=Tp(o,e),a=hu(a),a=wp(a,e),a=Tp(a,e),o=Ep(o),a=Ep(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+o,M=m+g+a,b=bp(s,s.VERTEX_SHADER,y),w=bp(s,s.FRAGMENT_SHADER,M);s.attachShader(u,b),s.attachShader(u,w),e.index0AttributeName!==void 0?s.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(u,0,"position"),s.linkProgram(u);function T(I){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(u)||"",z=s.getShaderInfoLog(b)||"",k=s.getShaderInfoLog(w)||"",C=U.trim(),B=z.trim(),Y=k.trim(),X=!0,Q=!0;if(s.getProgramParameter(u,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,u,b,w);else{let $=Sp(s,b,"vertex"),tt=Sp(s,w,"fragment");Kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(u,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+$+`
`+tt)}else C!==""?Jt("WebGLProgram: Program Info Log:",C):(B===""||Y==="")&&(Q=!1);Q&&(I.diagnostics={runnable:X,programLog:C,vertexShader:{log:B,prefix:_},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(b),s.deleteShader(w),x=new sr(s,u),S=vb(s,u)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(u,hb)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ub++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=b,this.fragmentShader=w,this}var Lb=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new du(t),e.set(t,n)),n}},du=class{constructor(t){this.id=Lb++,this.code=t,this.usedTimes=0}};function Nb(i){return i===Ui||i===po||i===mo}function Db(i,t,e,n,s,r){let o=new ks,a=new uu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function u(x,S,P,I,U,z){let k=I.fog,C=U.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||B,Y),Q=p[x.type],$=n.precision;x.precision!==null&&($=n.getMaxPrecision(x.precision),$!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,xt=tt!==void 0?tt.length:0,vt=0;C.morphAttributes.position!==void 0&&(vt=1),C.morphAttributes.normal!==void 0&&(vt=2),C.morphAttributes.color!==void 0&&(vt=3);let Dt,nt,Mt,Ot;if(Q){let Gt=ni[Q];Dt=Gt.vertexShader,nt=Gt.fragmentShader}else{Dt=x.vertexShader,nt=x.fragmentShader;let Gt=a.getVertexShaderStage(x),ae=a.getFragmentShaderStage(x);a.update(x,Gt,ae),Mt=Gt.id,Ot=ae.id}let H=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),_t=U.isInstancedMesh===!0,Nt=U.isBatchedMesh===!0,St=!!x.map,wt=!!x.matcap,Ht=!!X,st=Ht&&X.isPMREMTexture===!0,gt=!!x.aoMap,mt=!!x.lightMap,yt=!!x.bumpMap&&x.wireframe===!1,Pt=!!x.normalMap,L=!!x.displacementMap,D=!!x.emissiveMap,F=!!x.metalnessMap,O=!!x.roughnessMap,W=x.anisotropy>0,R=x.clearcoat>0,lt=x.diffuseRoughness>0,Z=x.dispersion>0,q=x.retroreflectivity>0,et=x.iridescence>0,ut=x.sheen>0,j=x.transmission>0,it=W&&!!x.anisotropyMap,E=R&&!!x.clearcoatMap,v=R&&!!x.clearcoatNormalMap,V=R&&!!x.clearcoatRoughnessMap,at=lt&&!!x.diffuseRoughnessMap,rt=et&&!!x.iridescenceMap,Tt=et&&!!x.iridescenceThicknessMap,At=ut&&!!x.sheenColorMap,dt=ut&&!!x.sheenRoughnessMap,ft=!!x.specularMap,It=!!x.specularColorMap,kt=!!x.specularIntensityMap,G=j&&!!x.transmissionMap,pt=j&&!!x.thicknessMap,Et=!!x.gradientMap,Lt=!!x.alphaMap,Ut=x.alphaTest>0,zt=!!x.alphaHash,jt=!!x.extensions,Rt=Qn;x.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Rt=i.toneMapping);let oe=st?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Zt={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:nt,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Ot,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:Nt,batchingColor:Nt&&U._colorsTexture!==null,instancing:_t,instancingColor:_t&&U.instanceColor!==null,instancingMorph:_t&&U.morphTexture!==null,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:fe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:wt,envMap:Ht,envMapMode:Ht&&X.mapping,envMapPMREM:st,envMapMaxLod:st?oe.length-1:null,envMapSize:st?oe[0].width:null,aoMap:gt,lightMap:mt,bumpMap:yt,normalMap:Pt,displacementMap:L,emissiveMap:D,normalMapObjectSpace:Pt&&x.normalMapType===Xf,normalMapTangentSpace:Pt&&x.normalMapType===go,packedNormalMap:Pt&&x.normalMapType===go&&Nb(x.normalMap.format),metalnessMap:F,roughnessMap:O,anisotropy:W,anisotropyMap:it,clearcoat:R,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:V,diffuseRoughness:lt,diffuseRoughnessMap:at,dispersion:Z,retroreflection:q,iridescence:et,iridescenceMap:rt,iridescenceThicknessMap:Tt,sheen:ut,sheenColorMap:At,sheenRoughnessMap:dt,specularMap:ft,specularColorMap:It,specularIntensityMap:kt,transmission:j,transmissionMap:G,thicknessMap:pt,gradientMap:Et,opaque:x.transparent===!1&&x.blending===nr&&x.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ut,alphaHash:zt,combine:x.combine,mapUv:St&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:mt&&f(x.lightMap.channel),bumpMapUv:yt&&f(x.bumpMap.channel),normalMapUv:Pt&&f(x.normalMap.channel),displacementMapUv:L&&f(x.displacementMap.channel),emissiveMapUv:D&&f(x.emissiveMap.channel),metalnessMapUv:F&&f(x.metalnessMap.channel),roughnessMapUv:O&&f(x.roughnessMap.channel),anisotropyMapUv:it&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&f(x.sheenRoughnessMap.channel),specularMapUv:ft&&f(x.specularMap.channel),specularColorMapUv:It&&f(x.specularColorMap.channel),specularIntensityMapUv:kt&&f(x.specularIntensityMap.channel),transmissionMapUv:G&&f(x.transmissionMap.channel),thicknessMapUv:pt&&f(x.thicknessMap.channel),alphaMapUv:Lt&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Pt||W),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(St||Lt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:J,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:vt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Rt,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&fe.getTransfer(x.map.colorSpace)===_e,decodeVideoTextureEmissive:D&&x.emissiveMap.isVideoTexture===!0&&fe.getTransfer(x.emissiveMap.colorSpace)===_e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===Ze,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&x.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=p[x.type],P;if(S){let I=ni[S];P=lp.clone(I.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Ib(i,S,x,s),c.push(P),h.set(S,P)),P}function b(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function T(){a.dispose()}return{getParameters:u,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:T}}function Ob(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ub(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,u,_,g,m){let y=i[t];return y===void 0?(y={id:p.id,object:p,geometry:f,material:u,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:m},i[t]=y):(y.id=p.id,y.object=p,y.geometry=f,y.material=u,y.materialVariant=o(p),y.groupOrder=_,y.renderOrder=p.renderOrder,y.z=g,y.group=m),t++,y}function l(p,f,u,_,g,m,y){y.reversedDepth===!0&&(g=-g);let M=a(p,f,u,_,g,m);u.transmission>0?n.push(M):u.transparent===!0?s.push(M):e.push(M)}function c(p,f,u,_,g,m){let y=a(p,f,u,_,g,m);u.transmission>0?n.unshift(y):u.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,f){e.length>1&&e.sort(p||Ub),n.length>1&&n.sort(f||Rp),s.length>1&&s.sort(f||Rp)}function d(){for(let p=t,f=i.length;p<f;p++){let u=i[p];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Fb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Cp,i.set(n,[o])):s>=r.length?(o=new Cp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Qt};break;case"SpotLight":e={position:new N,direction:new N,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function kb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zb=0;function Gb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Vb(i){let t=new Bb,e=kb(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ue,o=new ue;function a(c){let h=0,d=0,p=0,f=0,u=0,_=0,g=0,m=0,y=0,M=0,b=0,w=0,T=0,x=0,S=0,P=0;c.sort(Gb);for(let U=0,z=c.length;U<z;U++){let k=c[U],C=k.color,B=k.intensity,Y=k.distance,X=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Ui?X=k.shadow.map.texture:X=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=C.r*B,d+=C.g*B,p+=C.b*B;else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,tt=e.get(k);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[u]=tt,n.sunShadowMap[u]=X;let xt=$.getViewportCount();for(let vt=0;vt<xt;vt++)n.sunShadowMatrix[_+vt]=$.getMatrix(vt),n.sunShadowCascade[_+vt]=$._cascadeData[vt];_+=xt,u++}n.sun[f]=Q,f++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let $=k.shadow,tt=e.get(k);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=k.shadow.matrix,w++}n.directional[g]=Q,g++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(C).multiplyScalar(B),Q.distance=Y,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,n.spot[y]=Q;let $=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,$.updateMatrices(k),k.castShadow&&P++),n.spotLightMatrix[y]=$.matrix,k.castShadow){let tt=e.get(k);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,n.spotShadow[y]=tt,n.spotShadowMap[y]=X,x++}y++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(C).multiplyScalar(B),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),n.rectArea[M]=Q,M++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let $=k.shadow,tt=e.get(k);tt.shadowIntensity=$.intensity,tt.shadowBias=$.bias,tt.shadowNormalBias=$.normalBias,tt.shadowRadius=$.radius,tt.shadowMapSize=$.mapSize,tt.shadowCameraNear=$.camera.near,tt.shadowCameraFar=$.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=k.shadow.matrix,T++}n.point[m]=Q,m++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(B),Q.groundColor.copy(k.groundColor).multiplyScalar(B),n.hemi[b]=Q,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let I=n.hash;(I.sunLength!==f||I.directionalLength!==g||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==M||I.hemiLength!==b||I.numSunShadows!==u||I.numDirectionalShadows!==w||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=b,n.sunShadow.length=u,n.sunShadowMap.length=u,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=f,I.directionalLength=g,I.pointLength=m,I.spotLength=y,I.rectAreaLength=M,I.hemiLength=b,I.numSunShadows=u,I.numDirectionalShadows=w,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=S,n.version=zb++)}function l(c,h){let d=0,p=0,f=0,u=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let w=n.directional[p];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),p++}else if(b.isSpotLight){let w=n.spot[u];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(b.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let w=n.hemi[g];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Pp(i){let t=new Vb(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Pp(i),t.set(s,[a])):r>=o.length?(a=new Pp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Wb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xb=`uniform sampler2D shadow_pass;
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
}`,qb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Yb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Ip=new ue,_o=new N,ru=new N;function Zb(i,t,e){let n=new Ri,s=new bt,r=new bt,o=new be,a=new Ya,l=new Za,c={},h=e.maxTextureSize,d={[Di]:Ze,[Ze]:Di,[we]:we},p=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:Wb,fragmentShader:Xb}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let u=new Me;u.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(u,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let m=this.type;this.render=function(T,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Mf&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ss),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=m!==this.type;k&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=T.length;C<B;C++){let Y=T[C],X=Y.shadow;if(X===void 0){Jt("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let Q=X.getFrameExtents();s.multiply(Q),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,X.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===er){if(Y.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _n(s.x,s.y,{format:Ui,type:Bn,minFilter:cn,magFilter:cn,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new fi(s.x,s.y,pn),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=$n,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pe,X.map.depthTexture.magFilter=Pe}else Y.isPointLight?(X.map=new vo(s.x),X.map.depthTexture=new Gr(s.x,Fn)):(X.map=new _n(s.x,s.y),X.map.depthTexture=new fi(s.x,s.y,Fn)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=$n,this.type===is?(X.map.depthTexture.compareFunction=$?qh:Xh,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pe,X.map.depthTexture.magFilter=Pe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let tt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,S);let xt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let vt=0;vt<tt;vt++){let Dt=X.getCamera(vt);if(Y.isPointLight){let nt=X.camera,Mt=X.matrix,Ot=Y.distance||nt.far;Ot!==nt.far&&(nt.far=Ot,nt.updateProjectionMatrix()),_o.setFromMatrixPosition(Y.matrixWorld),nt.position.copy(_o),ru.copy(nt.position),ru.add(qb[vt]),nt.up.copy(Yb[vt]),nt.lookAt(ru),nt.updateMatrixWorld(),Mt.makeTranslation(-_o.x,-_o.y,-_o.z),Ip.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ip,nt.coordinateSystem,nt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(X.map),i.clear());let nt=X.getViewport(vt);o.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),z.viewport(o)}n=X.getFrustum(vt),b(x,S,Dt,Y,xt,this.type)}X.isPointLightShadow!==!0&&this.type===er&&y(X,S),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,I,U)};function y(T,x){let S=t.update(_);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new _n(s.x,s.y,{format:Ui,type:Bn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),p.uniforms.shadow_pass.value=T.map.depthTexture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,S,p,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function M(T,x,S,P){let I=null,U=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)I=U;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=I.uuid,k=x.uuid,C=c[z];C===void 0&&(C={},c[z]=C);let B=C[k];B===void 0&&(B=I.clone(),C[k]=B,x.addEventListener("dispose",w)),I=B}if(I.visible=x.visible,I.wireframe=x.wireframe,P===er?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=i.properties.get(I);z.light=S}return I}function b(T,x,S,P,I,U){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===er)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=t.update(T),B=T.material;if(Array.isArray(B)){let Y=C.groups;for(let X=0,Q=Y.length;X<Q;X++){let $=Y[X],tt=B[$.materialIndex];if(tt&&tt.visible){let xt=M(T,tt,P,U);T.onBeforeShadow(i,T,x,S,C,xt,$),i.renderBufferDirect(S,null,C,xt,T,$),T.onAfterShadow(i,T,x,S,C,xt,$)}}}else if(B.visible){let Y=M(T,B,P,U);T.onBeforeShadow(i,T,x,S,C,Y,null),i.renderBufferDirect(S,null,C,Y,T,null),T.onAfterShadow(i,T,x,S,C,Y,null)}}let k=T.children;for(let C=0,B=k.length;C<B;C++)b(k[C],x,S,P,I,U)}function w(T){T.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],I=T.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function $b(i,t){function e(){let G=!1,pt=new be,Et=null,Lt=new be(0,0,0,0);return{setMask:function(Ut){Et!==Ut&&!G&&(i.colorMask(Ut,Ut,Ut,Ut),Et=Ut)},setLocked:function(Ut){G=Ut},setClear:function(Ut,zt,jt,Rt,oe){oe===!0&&(Ut*=Rt,zt*=Rt,jt*=Rt),pt.set(Ut,zt,jt,Rt),Lt.equals(pt)===!1&&(i.clearColor(Ut,zt,jt,Rt),Lt.copy(pt))},reset:function(){G=!1,Et=null,Lt.set(-1,0,0,0)}}}function n(){let G=!1,pt=!1,Et=null,Lt=null,Ut=null;return{setReversed:function(zt){if(pt!==zt){let jt=t.get("EXT_clip_control");zt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),pt=zt;let Rt=Ut;Ut=null,this.setClear(Rt)}},getReversed:function(){return pt},setTest:function(zt){zt?J(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(zt){Et!==zt&&!G&&(i.depthMask(zt),Et=zt)},setFunc:function(zt){if(pt&&(zt=ep[zt]),Lt!==zt){switch(zt){case Ta:i.depthFunc(i.NEVER);break;case Ea:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case Pa:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=zt}},setLocked:function(zt){G=zt},setClear:function(zt){Ut!==zt&&(Ut=zt,pt&&(zt=1-zt),i.clearDepth(zt))},reset:function(){G=!1,Et=null,Lt=null,Ut=null,pt=!1}}}function s(){let G=!1,pt=null,Et=null,Lt=null,Ut=null,zt=null,jt=null,Rt=null,oe=null;return{setTest:function(Zt){G||(Zt?J(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(Zt){pt!==Zt&&!G&&(i.stencilMask(Zt),pt=Zt)},setFunc:function(Zt,Gt,ae){(Et!==Zt||Lt!==Gt||Ut!==ae)&&(i.stencilFunc(Zt,Gt,ae),Et=Zt,Lt=Gt,Ut=ae)},setOp:function(Zt,Gt,ae){(zt!==Zt||jt!==Gt||Rt!==ae)&&(i.stencilOp(Zt,Gt,ae),zt=Zt,jt=Gt,Rt=ae)},setLocked:function(Zt){G=Zt},setClear:function(Zt){oe!==Zt&&(i.clearStencil(Zt),oe=Zt)},reset:function(){G=!1,pt=null,Et=null,Lt=null,Ut=null,zt=null,jt=null,Rt=null,oe=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},d={},p={},f=new WeakMap,u=[],_=null,g=!1,m=null,y=null,M=null,b=null,w=null,T=null,x=null,S=new Qt(0,0,0),P=0,I=!1,U=null,z=null,k=null,C=null,B=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),X=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=Q>=2);let tt=null,xt={},vt=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),nt=new be().fromArray(vt),Mt=new be().fromArray(Dt);function Ot(G,pt,Et,Lt){let Ut=new Uint8Array(4),zt=i.createTexture();i.bindTexture(G,zt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let jt=0;jt<Et;jt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(pt+jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return zt}let H={};H[i.TEXTURE_2D]=Ot(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=Ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=Ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=Ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Os),Pt(!1),L(Eh),J(i.CULL_FACE),mt(ss);function J(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function _t(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Nt(G,pt){return G===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===pt&&p[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),p[i.DRAW_FRAMEBUFFER]=pt,p[i.READ_FRAMEBUFFER]=pt,!0):p[G]===pt?!1:(i.bindFramebuffer(G,pt),p[G]=pt,!0)}function St(G){return G===i.FRAMEBUFFER&&(G=i.DRAW_FRAMEBUFFER),p[G]||null}function wt(G,pt){let Et=u,Lt=!1;if(G){Et=f.get(pt),Et===void 0&&(Et=[],f.set(pt,Et));let Ut=G.textures;if(Et.length!==Ut.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,jt=Ut.length;zt<jt;zt++)Et[zt]=i.COLOR_ATTACHMENT0+zt;Et.length=Ut.length,Lt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(Et)}function Ht(G){return _!==G?(i.useProgram(G),_=G,!0):!1}let st={[os]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};st[Ef]=i.MIN,st[Af]=i.MAX;let gt={[Rf]:i.ZERO,[Cf]:i.ONE,[Pf]:i.SRC_COLOR,[Ch]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Df]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[Ph]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Bf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(G,pt,Et,Lt,Ut,zt,jt,Rt,oe,Zt){if(G===ss){g===!0&&(_t(i.BLEND),g=!1);return}if(g===!1&&(J(i.BLEND),g=!0),G!==Sf){if(G!==m||Zt!==I){if((y!==os||w!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,w=os),Zt)switch(G){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFunc(i.ONE,i.ONE);break;case Ah:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Kt("WebGLState: Invalid blending: ",G);break}else switch(G){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ah:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",G);break}M=null,b=null,T=null,x=null,S.set(0,0,0),P=0,m=G,I=Zt}return}Ut=Ut||pt,zt=zt||Et,jt=jt||Lt,(pt!==y||Ut!==w)&&(i.blendEquationSeparate(st[pt],st[Ut]),y=pt,w=Ut),(Et!==M||Lt!==b||zt!==T||jt!==x)&&(i.blendFuncSeparate(gt[Et],gt[Lt],gt[zt],gt[jt]),M=Et,b=Lt,T=zt,x=jt),(Rt.equals(S)===!1||oe!==P)&&(i.blendColor(Rt.r,Rt.g,Rt.b,oe),S.copy(Rt),P=oe),m=G,I=!1}function yt(G,pt){G.side===we?_t(i.CULL_FACE):J(i.CULL_FACE);let Et=G.side===Ze;pt&&(Et=!Et),Pt(Et),G.blending===nr&&G.transparent===!1?mt(ss):mt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let Lt=G.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),F(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(G){U!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),U=G)}function L(G){G!==vf?(J(i.CULL_FACE),G!==z&&(G===Eh?i.cullFace(i.BACK):G===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),z=G}function D(G){G!==k&&(X&&i.lineWidth(G),k=G)}function F(G,pt,Et){G?(J(i.POLYGON_OFFSET_FILL),(C!==pt||B!==Et)&&(C=pt,B=Et,o.getReversed()&&(pt=-pt,Et=-Et),i.polygonOffset(pt,Et))):_t(i.POLYGON_OFFSET_FILL)}function O(G){G?J(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function W(G){G===void 0&&(G=i.TEXTURE0+Y-1),tt!==G&&(i.activeTexture(G),tt=G)}function R(G,pt,Et){Et===void 0&&(tt===null?Et=i.TEXTURE0+Y-1:Et=tt);let Lt=xt[Et];Lt===void 0&&(Lt={type:void 0,texture:void 0},xt[Et]=Lt),(Lt.type!==G||Lt.texture!==pt)&&(tt!==Et&&(i.activeTexture(Et),tt=Et),i.bindTexture(G,pt||H[G]),Lt.type=G,Lt.texture=pt)}function lt(){let G=xt[tt];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function et(){try{i.texSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function ut(){try{i.texSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function E(){try{i.texStorage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function v(){try{i.texStorage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function V(){try{i.texImage2D(...arguments)}catch(G){Kt("WebGLState:",G)}}function at(){try{i.texImage3D(...arguments)}catch(G){Kt("WebGLState:",G)}}function rt(G){return d[G]!==void 0?d[G]:i.getParameter(G)}function Tt(G,pt){d[G]!==pt&&(i.pixelStorei(G,pt),d[G]=pt)}function At(G){nt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),nt.copy(G))}function dt(G){Mt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Mt.copy(G))}function ft(G,pt){let Et=c.get(pt);Et===void 0&&(Et=new WeakMap,c.set(pt,Et));let Lt=Et.get(G);Lt===void 0&&(Lt=i.getUniformBlockIndex(pt,G.name),i.uniformBlockBinding(pt,Lt,Lt),Et.set(G,Lt))}function It(G,pt,Et){let Ut=c.get(pt).get(G);l[Ut]!==Et&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,Et),l[Ut]=Et)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},tt=null,xt={},p={},l={},f=new WeakMap,u=[],_=null,g=!1,m=null,y=null,M=null,b=null,w=null,T=null,x=null,S=new Qt(0,0,0),P=0,I=!1,U=null,z=null,k=null,C=null,B=null,nt.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:_t,bindFramebuffer:Nt,getBoundFramebuffer:St,drawBuffers:wt,useProgram:Ht,setBlending:mt,setMaterial:yt,setFlipSided:Pt,setCullFace:L,setLineWidth:D,setPolygonOffset:F,setScissorTest:O,activeTexture:W,bindTexture:R,unbindTexture:lt,compressedTexImage2D:Z,compressedTexImage3D:q,texImage2D:V,texImage3D:at,pixelStorei:Tt,getParameter:rt,updateUBOMapping:ft,uniformBlockBinding:It,texStorage2D:E,texStorage3D:v,texSubImage2D:et,texSubImage3D:ut,compressedTexSubImage2D:j,compressedTexSubImage3D:it,scissor:At,viewport:dt,reset:kt}}function Kb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,p,f=new WeakMap,u=new Set,_=new FinalizationRegistry(E=>u.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return g?new OffscreenCanvas(E,v):Nr("canvas")}function y(E,v,V){let at=1,rt=it(E);if((rt.width>V||rt.height>V)&&(at=V/Math.max(rt.width,rt.height)),at<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Tt=Math.floor(at*rt.width),At=Math.floor(at*rt.height);p===void 0&&(p=m(Tt,At));let dt=v?m(Tt,At):p;return dt.width=Tt,dt.height=At,dt.getContext("2d").drawImage(E,0,0,Tt,At),Jt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Tt+"x"+At+")."),dt}else return"data"in E&&Jt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),E;return E}function M(E){return E.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(E,v,V,at,rt,Tt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let At;at&&(At=t.get("EXT_texture_norm16"),At||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=v;if(v===i.RED&&(V===i.FLOAT&&(dt=i.R32F),V===i.HALF_FLOAT&&(dt=i.R16F),V===i.UNSIGNED_BYTE&&(dt=i.R8),V===i.UNSIGNED_SHORT&&At&&(dt=At.R16_EXT),V===i.SHORT&&At&&(dt=At.R16_SNORM_EXT)),v===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(dt=i.R8UI),V===i.UNSIGNED_SHORT&&(dt=i.R16UI),V===i.UNSIGNED_INT&&(dt=i.R32UI),V===i.BYTE&&(dt=i.R8I),V===i.SHORT&&(dt=i.R16I),V===i.INT&&(dt=i.R32I)),v===i.RG&&(V===i.FLOAT&&(dt=i.RG32F),V===i.HALF_FLOAT&&(dt=i.RG16F),V===i.UNSIGNED_BYTE&&(dt=i.RG8),V===i.UNSIGNED_SHORT&&At&&(dt=At.RG16_EXT),V===i.SHORT&&At&&(dt=At.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(dt=i.RG8UI),V===i.UNSIGNED_SHORT&&(dt=i.RG16UI),V===i.UNSIGNED_INT&&(dt=i.RG32UI),V===i.BYTE&&(dt=i.RG8I),V===i.SHORT&&(dt=i.RG16I),V===i.INT&&(dt=i.RG32I)),v===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),V===i.UNSIGNED_INT&&(dt=i.RGB32UI),V===i.BYTE&&(dt=i.RGB8I),V===i.SHORT&&(dt=i.RGB16I),V===i.INT&&(dt=i.RGB32I)),v===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),V===i.UNSIGNED_INT&&(dt=i.RGBA32UI),V===i.BYTE&&(dt=i.RGBA8I),V===i.SHORT&&(dt=i.RGBA16I),V===i.INT&&(dt=i.RGBA32I)),v===i.RGB&&(V===i.UNSIGNED_SHORT&&At&&(dt=At.RGB16_EXT),V===i.SHORT&&At&&(dt=At.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),v===i.RGBA){let ft=Tt?Lr:fe.getTransfer(rt);V===i.FLOAT&&(dt=i.RGBA32F),V===i.HALF_FLOAT&&(dt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(dt=ft===_e?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&At&&(dt=At.RGBA16_EXT),V===i.SHORT&&At&&(dt=At.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function x(E,v){let V;return E?v===null||v===Fn||v===ls?V=i.DEPTH24_STENCIL8:v===pn?V=i.DEPTH32F_STENCIL8:v===ir&&(V=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Fn||v===ls?V=i.DEPTH_COMPONENT24:v===pn?V=i.DEPTH_COMPONENT32F:v===ir&&(V=i.DEPTH_COMPONENT16),V}function S(E,v){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Pe&&E.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function P(E){let v=new WeakRef(E);n.get(E).__ref=v,u.add(v),_.register(E,v,v)}function I(E){let v=n.get(E).__ref;v!==void 0&&(u.delete(v),_.unregister(v))}function U(E){k(E.target)}function z(E){C(E.target)}function k(E){E.removeEventListener("dispose",U),I(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function C(E){E.removeEventListener("dispose",z),I(E),Q(E)}function B(){for(let E of u){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?C(v):k(v))}u.clear(),d.clear()}function Y(E){let v=n.get(E);if(v.__webglInit===void 0)return;let V=E.source,at=f.get(V);if(at){let rt=at[v.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&X(E),Object.keys(at).length===0&&f.delete(V)}n.remove(E)}function X(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let V=E.source,at=f.get(V);delete at[v.__cacheKey],o.memory.textures--}function Q(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let V=E.depthTexture;if(V&&V.renderTarget===E&&k(V),E.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(v.__webglFramebuffer[rt]))for(let Tt=0;Tt<v.__webglFramebuffer[rt].length;Tt++)i.deleteFramebuffer(v.__webglFramebuffer[rt][Tt]);else i.deleteFramebuffer(v.__webglFramebuffer[rt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[rt])}else{if(Array.isArray(v.__webglFramebuffer))for(let rt=0;rt<v.__webglFramebuffer.length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[rt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let rt=0;rt<v.__webglColorRenderbuffer.length;rt++)v.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[rt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let at=E.textures;for(let rt=0,Tt=at.length;rt<Tt;rt++){let At=n.get(at[rt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),o.memory.textures--),n.remove(at[rt])}n.remove(E)}let $=0;function tt(){$=0}function xt(){return $}function vt(E){$=E}function Dt(){let E=$;return E>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,E}function nt(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function Mt(E,v){let V=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&V.__version!==E.version){let at=E.image;if(at===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(V,E,v);return}}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+v)}function Ot(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){mt(V,E,v);return}else E.isExternalTexture&&(V.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+v)}function H(E,v){let V=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&V.__version!==E.version){mt(V,E,v);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+v)}function J(E,v){let V=n.get(E);if(E.version>0&&V.__version!==E.version){yt(V,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+v)}let _t={[Ei]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},Nt={[Pe]:i.NEAREST,[al]:i.NEAREST_MIPMAP_NEAREST,[Fh]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Hf]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},St={[Yf]:i.NEVER,[Yh]:i.ALWAYS,[Zf]:i.LESS,[Xh]:i.LEQUAL,[$f]:i.EQUAL,[qh]:i.GEQUAL,[Kf]:i.GREATER,[Jf]:i.NOTEQUAL};function wt(E,v){let V=v.magFilter,at=v.minFilter;if(v.type===pn&&v.format!==$n&&v.format!==ti&&t.has("OES_texture_float_linear")===!1&&((V!==Pe||at!==Pe&&at!==al)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Pe,at=at!==Pe&&at!==cn&&v.mipmaps.length>0?al:Pe),i.texParameteri(E,i.TEXTURE_WRAP_S,_t[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,_t[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,_t[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Nt[V]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Nt[at]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pe||v.minFilter!==Fh&&v.minFilter!==as||v.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Ht(E,v){let V=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",U),P(v));let at=v.source,rt=f.get(at);rt===void 0&&(rt={},f.set(at,rt));let Tt=nt(v);if(Tt!==E.__cacheKey){rt[Tt]===void 0&&(rt[Tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),rt[Tt].usedTimes++;let At=rt[E.__cacheKey];At!==void 0&&(rt[E.__cacheKey].usedTimes--,At.usedTimes===0&&X(v)),E.__cacheKey=Tt,E.__webglTexture=rt[Tt].texture}return V}function st(E,v,V){return Math.floor(Math.floor(E/V)/v)}function gt(E,v,V,at){let Tt=E.updateRanges;if(Tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,V,at,v.data);else{Tt.sort((kt,G)=>kt.start-G.start);let At=0;for(let kt=1;kt<Tt.length;kt++){let G=Tt[At],pt=Tt[kt],Et=G.start+G.count,Lt=st(pt.start,v.width,4),Ut=st(G.start,v.width,4);pt.start<=Et+1&&Lt===Ut&&st(pt.start+pt.count-1,v.width,4)===Lt?G.count=Math.max(G.count,pt.start+pt.count-G.start):(++At,Tt[At]=pt)}Tt.length=At+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),It=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let kt=0,G=Tt.length;kt<G;kt++){let pt=Tt[kt],Et=Math.floor(pt.start/4),Lt=Math.ceil(pt.count/4),Ut=Et%v.width,zt=Math.floor(Et/v.width),jt=Lt,Rt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,zt,jt,Rt,V,at,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function mt(E,v,V){let at=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(at=i.TEXTURE_3D);let rt=Ht(E,v),Tt=v.source;e.bindTexture(at,E.__webglTexture,i.TEXTURE0+V);let At=n.get(Tt);if(Tt.version!==At.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Rt=fe.getPrimaries(fe.workingColorSpace),oe=v.colorSpace===gi?null:fe.getPrimaries(v.colorSpace),Zt=v.colorSpace===gi||Rt===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ft=y(v.image,!1,s.maxTextureSize);ft=j(v,ft);let It=r.convert(v.format,v.colorSpace),kt=r.convert(v.type),G=T(v.internalFormat,It,kt,v.normalized,v.colorSpace,v.isVideoTexture);wt(at,v);let pt,Et=v.mipmaps,Lt=v.isVideoTexture!==!0,Ut=At.__version===void 0||rt===!0,zt=Tt.dataReady,jt=S(v,ft);if(v.isDepthTexture)G=x(v.format===ti,v.type),Ut&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,G,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,G,ft.width,ft.height,0,It,kt,null));else if(v.isDataTexture)if(Et.length>0){Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,jt,G,Et[0].width,Et[0].height);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)pt=Et[Rt],Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,pt.width,pt.height,It,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Rt,G,pt.width,pt.height,0,It,kt,pt.data);v.generateMipmaps=!1}else Lt?(Ut&&e.texStorage2D(i.TEXTURE_2D,jt,G,ft.width,ft.height),zt&&gt(v,ft,It,kt)):e.texImage2D(i.TEXTURE_2D,0,G,ft.width,ft.height,0,It,kt,ft.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Lt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,G,Et[0].width,Et[0].height,ft.depth);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)if(pt=Et[Rt],v.format!==kn)if(It!==null)if(Lt){if(zt)if(v.layerUpdates.size>0){let Zt=iu(pt.width,pt.height,v.format,v.type);for(let Gt of v.layerUpdates){let ae=pt.data.subarray(Gt*Zt/pt.data.BYTES_PER_ELEMENT,(Gt+1)*Zt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,Gt,pt.width,pt.height,1,It,ae)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,pt.width,pt.height,ft.depth,It,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Rt,G,pt.width,pt.height,ft.depth,0,pt.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Rt,0,0,0,pt.width,pt.height,ft.depth,It,kt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Rt,G,pt.width,pt.height,ft.depth,0,It,kt,pt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Lt&&Ut&&e.texStorage2D(i.TEXTURE_2D,jt,G,Et[0].width,Et[0].height);for(let Rt=0,oe=Et.length;Rt<oe;Rt++)pt=Et[Rt],v.format!==kn?It!==null?Lt?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Rt,0,0,pt.width,pt.height,It,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Rt,G,pt.width,pt.height,0,pt.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,pt.width,pt.height,It,kt,pt.data):e.texImage2D(i.TEXTURE_2D,Rt,G,pt.width,pt.height,0,It,kt,pt.data)}else if(v.isDataArrayTexture)if(Lt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,jt,G,ft.width,ft.height,ft.depth),zt)if(v.layerUpdates.size>0){let Rt=iu(ft.width,ft.height,v.format,v.type);for(let oe of v.layerUpdates){let Zt=ft.data.subarray(oe*Rt/ft.data.BYTES_PER_ELEMENT,(oe+1)*Rt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,ft.width,ft.height,1,It,kt,Zt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,It,kt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ft.width,ft.height,ft.depth,0,It,kt,ft.data);else if(v.isData3DTexture)Lt?(Ut&&e.texStorage3D(i.TEXTURE_3D,jt,G,ft.width,ft.height,ft.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,It,kt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,G,ft.width,ft.height,ft.depth,0,It,kt,ft.data);else if(v.isFramebufferTexture){if(Ut)if(Lt)e.texStorage2D(i.TEXTURE_2D,jt,G,ft.width,ft.height);else{let Rt=ft.width,oe=ft.height;for(let Zt=0;Zt<jt;Zt++)e.texImage2D(i.TEXTURE_2D,Zt,G,Rt,oe,0,It,kt,null),Rt>>=1,oe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Rt=i.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Rt){Rt.appendChild(ft),d.add(v),Rt.onpaint=ae=>{let Oe=ae.changedElements;for(let wn of d)Oe.includes(wn.image)&&(wn.needsUpdate=!0)},Rt.requestPaint();return}let oe;try{oe=Rt.getElementImageDefaultSize(ft)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;Rt.requestPaint();return}let Zt=Math.ceil(oe.width),Gt=Math.ceil(oe.height);if(Zt===0||Gt===0)return;(Ut||E.__width!==Zt||E.__height!==Gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Zt,Gt,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=Zt,E.__height=Gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:Zt,height:Gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Lt&&Ut){let Rt=it(Et[0]);e.texStorage2D(i.TEXTURE_2D,jt,G,Rt.width,Rt.height)}for(let Rt=0,oe=Et.length;Rt<oe;Rt++)pt=Et[Rt],Lt?zt&&e.texSubImage2D(i.TEXTURE_2D,Rt,0,0,It,kt,pt):e.texImage2D(i.TEXTURE_2D,Rt,G,It,kt,pt);v.generateMipmaps=!1}else if(Lt){if(Ut){let Rt=it(ft);e.texStorage2D(i.TEXTURE_2D,jt,G,Rt.width,Rt.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,kt,ft)}else e.texImage2D(i.TEXTURE_2D,0,G,It,kt,ft);M(v)&&v.mipmapsAutoUpdate===!0&&b(at),At.__version=Tt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function yt(E,v,V){if(v.image.length!==6)return;let at=Ht(E,v),rt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+V);let Tt=n.get(rt);if(rt.version!==Tt.__version||at===!0){e.activeTexture(i.TEXTURE0+V);let At=fe.getPrimaries(fe.workingColorSpace),dt=v.colorSpace===gi?null:fe.getPrimaries(v.colorSpace),ft=v.colorSpace===gi||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let It=v.isCompressedTexture||v.image[0].isCompressedTexture,kt=v.image[0]&&v.image[0].isDataTexture,G=[];for(let Gt=0;Gt<6;Gt++)!It&&!kt?G[Gt]=y(v.image[Gt],!0,s.maxCubemapSize):G[Gt]=kt?v.image[Gt].image:v.image[Gt],G[Gt]=j(v,G[Gt]);let pt=G[0],Et=r.convert(v.format,v.colorSpace),Lt=r.convert(v.type),Ut=T(v.internalFormat,Et,Lt,v.normalized,v.colorSpace),zt=v.isVideoTexture!==!0,jt=Tt.__version===void 0||at===!0,Rt=rt.dataReady,oe=S(v,pt);wt(i.TEXTURE_CUBE_MAP,v);let Zt;if(v.isDepthTexture){if(Ut=x(v.format===ti,v.type),jt)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,pt.width,pt.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,pt.width,pt.height,0,Et,Lt,null)}else if(It){zt&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ut,pt.width,pt.height);for(let Gt=0;Gt<6;Gt++){Zt=G[Gt].mipmaps;for(let ae=0;ae<Zt.length;ae++){let Oe=Zt[ae];v.format!==kn?Et!==null?zt?Rt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae,0,0,Oe.width,Oe.height,Et,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae,Ut,Oe.width,Oe.height,0,Oe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae,0,0,Oe.width,Oe.height,Et,Lt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae,Ut,Oe.width,Oe.height,0,Et,Lt,Oe.data)}}}else{if(Zt=v.mipmaps,zt&&jt){Zt.length>0&&oe++;let Gt=it(G[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Ut,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(kt){zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,G[Gt].width,G[Gt].height,Et,Lt,G[Gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,G[Gt].width,G[Gt].height,0,Et,Lt,G[Gt].data);for(let ae=0;ae<Zt.length;ae++){let wn=Zt[ae].image[Gt].image;zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae+1,0,0,wn.width,wn.height,Et,Lt,wn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae+1,Ut,wn.width,wn.height,0,Et,Lt,wn.data)}}else{zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,Et,Lt,G[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ut,Et,Lt,G[Gt]);for(let ae=0;ae<Zt.length;ae++){let Oe=Zt[ae];zt?Rt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae+1,0,0,Et,Lt,Oe.image[Gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,ae+1,Ut,Et,Lt,Oe.image[Gt])}}}M(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Tt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function Pt(E,v,V,at,rt,Tt){let At=r.convert(V.format,V.colorSpace),dt=r.convert(V.type),ft=T(V.internalFormat,At,dt,V.normalized,V.colorSpace),It=n.get(v),kt=n.get(V);if(kt.__renderTarget=v,!It.__hasExternalTextures){let G=Math.max(1,v.width>>Tt),pt=Math.max(1,v.height>>Tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Tt,ft,G,pt,v.depth,0,At,dt,null):e.texImage2D(rt,Tt,ft,G,pt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,rt,kt.__webglTexture,0,q(v)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,rt,kt.__webglTexture,Tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function L(E,v,V){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let at=v.depthTexture,rt=at&&at.isDepthTexture?at.type:null,Tt=x(v.stencilBuffer,rt),At=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;et(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(v),Tt,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(v),Tt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,E)}else{let at=v.textures;for(let rt=0;rt<at.length;rt++){let Tt=at[rt],At=r.convert(Tt.format,Tt.colorSpace),dt=r.convert(Tt.type),ft=T(Tt.internalFormat,At,dt,Tt.normalized,Tt.colorSpace);et(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q(v),ft,v.width,v.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,q(v),ft,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ft,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function D(E,v,V){let at=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(v.depthTexture);rt.__renderTarget=v;let Tt=at?v.depthTexture.image[0]:v.depthTexture.image;(!rt.__webglTexture||Tt.width!==v.width||Tt.height!==v.height)&&(Tt.width=v.width,Tt.height=v.height,v.depthTexture.needsUpdate=!0),at?J(v.depthTexture,0):Mt(v.depthTexture,0);let At=rt.__webglTexture,dt=q(v),ft=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,It=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===$n)et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ft,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,ft,At,0);else if(v.depthTexture.format===ti)et(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,It,ft,At,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,It,ft,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(E){let v=n.get(E),V=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let at=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),at){let rt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,at.removeEventListener("dispose",rt)};at.addEventListener("dispose",rt),v.__depthDisposeCallback=rt}v.__boundDepthTexture=at}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)D(v.__webglFramebuffer[at],E,at);else E.texture.mipmaps.length>0?D(v.__webglFramebuffer[0],E,0):D(v.__webglFramebuffer,E,0);else if(V){v.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[at]),v.__webglDepthbuffer[at]===void 0)v.__webglDepthbuffer[at]=i.createRenderbuffer(),L(v.__webglDepthbuffer[at],E,!1);else{let rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=v.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Tt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),L(v.__webglDepthbuffer,E,!1);else{let rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(E,v,V){let at=n.get(E);v!==void 0&&Pt(at.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&F(E)}function W(E){let v=E.texture,V=n.get(E),at=n.get(v);E.addEventListener("dispose",z),P(E);let rt=E.textures,Tt=E.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=v.version,o.memory.textures++),Tt){V.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(v.mipmaps.length>0){V.__webglFramebuffer[dt]=[];for(let ft=0;ft<v.mipmaps.length;ft++)V.__webglFramebuffer[dt][ft]=i.createFramebuffer()}else V.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(v.mipmaps.length>0){V.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)V.__webglFramebuffer[dt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,ft=rt.length;dt<ft;dt++){let It=n.get(rt[dt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&et(E)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let dt=0;dt<rt.length;dt++){let ft=rt[dt];V.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[dt]);let It=r.convert(ft.format,ft.colorSpace),kt=r.convert(ft.type),G=T(ft.internalFormat,It,kt,ft.normalized,ft.colorSpace,E.isXRRenderTarget===!0),pt=q(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,G,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,V.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),L(V.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Tt){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),wt(i.TEXTURE_CUBE_MAP,v);for(let dt=0;dt<6;dt++)if(v.mipmaps.length>0)for(let ft=0;ft<v.mipmaps.length;ft++)Pt(V.__webglFramebuffer[dt][ft],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ft);else Pt(V.__webglFramebuffer[dt],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);M(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(At){for(let dt=0,ft=rt.length;dt<ft;dt++){let It=rt[dt],kt=n.get(It),G=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(G=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(G,kt.__webglTexture),wt(G,It),Pt(V.__webglFramebuffer,E,It,i.COLOR_ATTACHMENT0+dt,G,0),M(It)&&b(G)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(dt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,at.__webglTexture),wt(dt,v),v.mipmaps.length>0)for(let ft=0;ft<v.mipmaps.length;ft++)Pt(V.__webglFramebuffer[ft],E,v,i.COLOR_ATTACHMENT0,dt,ft);else Pt(V.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,dt,0);M(v)?b(dt):v.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&F(E)}function R(E){let v=E.textures;for(let V=0,at=v.length;V<at;V++){let rt=v[V];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let Tt=w(E),At=n.get(rt).__webglTexture;e.bindTexture(Tt,At),b(Tt),e.unbindTexture()}}}let lt=[];function Z(E){if(E.samples>0){if(et(E)===!1){let v=E.textures,V=E.width,at=E.height,rt=i.COLOR_BUFFER_BIT,Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(E),dt=v.length>1;if(dt)for(let It=0;It<v.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let It=0;It<v.length;It++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let kt=n.get(v[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,V,at,0,0,V,at,rt,i.NEAREST),l===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+It),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&lt.push(Tt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let It=0;It<v.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,At.__webglColorRenderbuffer[It]);let kt=n.get(v[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function q(E){return Math.min(s.maxSamples,E.samples)}function et(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ut(E){let v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function j(E,v){let V=E.colorSpace,at=E.format,rt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||V!==Ir&&V!==gi&&(fe.getTransfer(V)===_e?(at!==kn||rt!==fn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",V)),v}function it(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Dt,this.resetTextureUnits=tt,this.getTextureUnits=xt,this.setTextureUnits=vt,this.setTexture2D=Mt,this.setTexture2DArray=Ot,this.setTexture3D=H,this.setTextureCube=J,this.rebindTextures=O,this.setupRenderTarget=W,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=et,this.dispose=B}function Jb(i,t){function e(n,s=gi){let r,o=fe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bh)return i.BYTE;if(n===kh)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Fn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Bn)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===kn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===ul)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===fl)return i.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pl||n===ml||n===gl||n===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===yl||n===vl||n===bl||n===Ml||n===po||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===yl)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Nl||n===Dl||n===Ol||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===El)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Il)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ol)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===kl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gl||n===Vl||n===mo||n===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qb=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:jb,fragmentShader:Qb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Nn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,f=null,u=null,_=typeof XRWebGLBinding<"u",g=new fu,m={},y=e.getContextAttributes(),M=null,b=null,w=[],T=[],x=new bt,S=null,P=null,I=new Ye;I.viewport=new be;let U=new Ye;U.viewport=new be;let z=[I,U],k=new rl,C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Mt=w[nt];return Mt===void 0&&(Mt=new zs,w[nt]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(nt){let Mt=w[nt];return Mt===void 0&&(Mt=new zs,w[nt]=Mt),Mt.getGripSpace()},this.getHand=function(nt){let Mt=w[nt];return Mt===void 0&&(Mt=new zs,w[nt]=Mt),Mt.getHandSpace()};function Y(nt){let Mt=T.indexOf(nt.inputSource);if(Mt===-1)return;let Ot=w[Mt];Ot!==void 0&&(Ot.update(nt.inputSource,nt.frame,c||o),Ot.dispatchEvent({type:nt.type,data:nt.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Q);for(let nt=0;nt<w.length;nt++){let Mt=T[nt];Mt!==null&&(T[nt]=null,w[nt].disconnect(Mt))}C=null,B=null,g.reset();for(let nt in m)delete m[nt];if(t.setRenderTarget(M),f=null,p=null,d=null,s=null,b=null,Dt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let nt=P.camera;nt.fov=P.fov,nt.zoom=P.zoom,nt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return u},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,H=null,J=null;y.depth&&(J=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=y.stencil?ti:$n,H=y.stencil?ls:Fn);let _t={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(_t),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),b=new _n(p.textureWidth,p.textureHeight,{format:kn,type:fn,depthTexture:new fi(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _n(f.framebufferWidth,f.framebufferHeight,{format:kn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Dt.setContext(s),Dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(nt){for(let Mt=0;Mt<nt.removed.length;Mt++){let Ot=nt.removed[Mt],H=T.indexOf(Ot);H>=0&&(T[H]=null,w[H].disconnect(Ot))}for(let Mt=0;Mt<nt.added.length;Mt++){let Ot=nt.added[Mt],H=T.indexOf(Ot);if(H===-1){for(let _t=0;_t<w.length;_t++)if(_t>=T.length){T.push(Ot),H=_t;break}else if(T[_t]===null){T[_t]=Ot,H=_t;break}if(H===-1)break}let J=w[H];J&&J.connect(Ot)}}function $(nt,Mt){Mt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Mt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Mt=nt.near,Ot=nt.far;g.texture!==null&&(g.depthNear>0&&(Mt=g.depthNear),g.depthFar>0&&(Ot=g.depthFar)),k.near=U.near=I.near=Mt,k.far=U.far=I.far=Ot,(C!==k.near||B!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,B=k.far),k.layers.mask=nt.layers.mask|6,I.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let H=nt.parent,J=k.cameras;$(k,H);for(let _t=0;_t<J.length;_t++)$(J[_t],H);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&nt.isPerspectiveCamera&&(P={camera:nt,fov:nt.fov,zoom:nt.zoom}),tt(nt,k,H)};function tt(nt,Mt,Ot){Ot===null?nt.matrix.copy(Mt.matrixWorld):(nt.matrix.copy(Ot.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Mt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Mt.projectionMatrix),nt.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Ki*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(nt){l=nt,p!==null&&(p.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(nt){return m[nt]};let xt=null;function vt(nt,Mt){if(h=Mt.getViewerPose(c||o),u=Mt,h!==null){let Ot=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let H=!1;Ot.length!==k.cameras.length&&(k.cameras.length=0,H=!0);for(let St=0;St<Ot.length;St++){let wt=Ot[St],Ht=null;if(f!==null)Ht=f.getViewport(wt);else{let gt=d.getViewSubImage(p,wt);Ht=gt.viewport,St===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let st=z[St];st===void 0&&(st=new Ye,st.layers.enable(St),st.viewport=new be,z[St]=st),st.matrix.fromArray(wt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(wt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),St===0&&(k.matrix.copy(st.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),H===!0&&k.cameras.push(st)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let St=d.getDepthInformation(Ot[0]);St&&St.isValid&&St.texture&&g.init(St,s.renderState)}if(J&&J.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let St=0;St<Ot.length;St++){let wt=Ot[St].camera;if(wt){let Ht=m[wt];Ht||(Ht=new Vr,m[wt]=Ht);let st=d.getCameraImage(wt);Ht.sourceTexture=st}}}}for(let Ot=0;Ot<w.length;Ot++){let H=T[Ot],J=w[Ot];H!==null&&J!==void 0&&J.update(H,Mt,c||o)}xt&&xt(nt,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),u=null}let Dt=new Lp;Dt.setAnimationLoop(vt),this.setAnimationLoop=function(nt){xt=nt},this.dispose=function(){}}},t1=new ue,Vp=new ee;Vp.set(-1,0,0,0,1,0,0,0,1);function e1(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),p(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),u(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,b=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Vp),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function p(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function u(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n1(i,t,e,n){let s={},r={};function o(y,M){let b=M.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,M){let b=s[y.id];b===void 0&&(u(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",g));let w=M.program;n.updateUBOMapping(y,w);let T=t.render.frame;r[y.id]!==T&&(c(y),r[y.id]=T)}function l(y){let M=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,x=b.length;T<x;T++){let S=b[T];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)h(S[P],T,P,w);else h(S,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,b,w){if(p(y,M,b,w)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let I=x[P],U=_(I,!0);d(I,y.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function d(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function p(y,M,b,w){let T=y.value,x=M+"_"+b;if(Array.isArray(T)){w[x]===void 0&&(w[x]=[]);let S=w[x],P=!1;for(let I=0;I<T.length;I++)f(T[I],S,I)===!0&&(P=!0);return P}return f(T,w,x)}function f(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let w=M[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function u(y){let M=y.uniforms,b=0,w=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,U=P.length;I<U;I++){let z=P[I],k=Array.isArray(z.value)?z.value:[z.value],C=Array.isArray(M[x])||Array.isArray(z.value),B=b;for(let X=0,Q=k.length;X<Q;X++){let $=k[X],tt=_($,C),xt=b%w,vt=xt%tt.boundary,Dt=xt+vt;b+=vt,Dt!==0&&w-Dt<tt.storage&&(b+=w-Dt),X===0&&(B=b),b+=tt.storage}let Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((b-B)/Float32Array.BYTES_PER_ELEMENT),z.__offset=B}}let T=b%w;return T>0&&(b+=w-T),y.__size=b,y.__cache={},this}function _(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:m}}var i1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function s1(){return ei===null&&(ei=new Fa(i1,16,16,Ui,Bn),ei.name="DFG_LUT",ei.minFilter=cn,ei.magFilter=cn,ei.wrapS=Yn,ei.wrapT=Yn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Kl=class{constructor(t={}){let{canvas:e=jf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:f=fn}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let _=f,g=new Set([fl,dl,ul]),m=new Set([fn,Fn,ir,ls,cl,hl]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,T=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,z=null,k=null,C=null,B=null;this._outputColorSpace=ke;let Y=0,X=0,Q=null,$=-1,tt=null,xt=new be,vt=new be,Dt=null,nt=new Qt(0),Mt=0,Ot=e.width,H=e.height,J=1,_t=null,Nt=null,St=new be(0,0,Ot,H),wt=new be(0,0,Ot,H),Ht=!1,st=new Ri,gt=new Ba,mt=!1,yt=!1,Pt=new ue,L=new N,D=new be,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function W(){return Q===null?J:1}let R=n;function lt(A,K){return e.getContext(A,K)}let Z,q,et,ut,j,it,E,v,V,at,rt,Tt,At,dt,ft,It,kt,G,pt,Et,Lt,Ut,zt;try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Zt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),R===null){let K="webgl2";if(R=lt(K,A),R===null)throw lt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Kt("WebGLRenderer: "+A.message),A}function jt(){Z=new mv(R),Z.init(),Lt=new Jb(R,Z),q=new sv(R,Z,t,Lt),et=new $b(R,Z),q.reversedDepthBuffer&&p&&et.buffers.depth.setReversed(!0),k=R.createFramebuffer(),C=R.createFramebuffer(),B=R.createFramebuffer(),ut=new _v(R),j=new Ob,it=new Kb(R,Z,et,j,q,Lt,ut),E=new pv(I),v=new xx(R),Ut=new nv(R,v),V=new gv(R,v,ut,Ut),at=new vv(R,V,v,Ut,ut),G=new yv(R,q,it),ft=new rv(j),rt=new Db(I,E,Z,q,Ut,ft),Tt=new e1(I,j),At=new Fb,dt=new Hb(Z),kt=new ev(I,E,et,at,u,l),It=new Zb(I,at,q),zt=new n1(R,ut,q,et),pt=new iv(R,Z,ut),Et=new xv(R,Z,ut),ut.programs=rt.programs,I.capabilities=q,I.extensions=Z,I.properties=j,I.renderLists=At,I.shadowMap=It,I.state=et,I.info=ut}_!==fn&&(P=new Mv(_,e.width,e.height,a,s,r));let Rt=new pu(I,R);this.xr=Rt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let A=Z.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Z.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(A){A===void 0||A===J||(J=A,this.setSize(Ot,H,!1))},this.getSize=function(A){return A.set(Ot,H)},this.setSize=function(A,K,ht=!0){if(Rt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ot=A,H=K,e.width=Math.floor(A*J),e.height=Math.floor(K*J),ht===!0&&(e.style.width=A+"px",e.style.height=K+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.getDrawingBufferSize=function(A){return A.set(Ot*J,H*J).floor()},this.setDrawingBufferSize=function(A,K,ht){Ot=A,H=K,J=ht,e.width=Math.floor(A*ht),e.height=Math.floor(K*ht),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,K)},this.setEffects=function(A){if(_===fn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let K=0;K<A.length;K++)if(A[K].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xt)},this.getViewport=function(A){return A.copy(St)},this.setViewport=function(A,K,ht,ot){A.isVector4?St.set(A.x,A.y,A.z,A.w):St.set(A,K,ht,ot),et.viewport(xt.copy(St).multiplyScalar(W()).round())},this.getScissor=function(A){return A.copy(wt)},this.setScissor=function(A,K,ht,ot){A.isVector4?wt.set(A.x,A.y,A.z,A.w):wt.set(A,K,ht,ot),et.scissor(vt.copy(wt).multiplyScalar(W()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){et.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){Nt=A},this.getClearColor=function(A){return A.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(A=!0,K=!0,ht=!0){let ot=0;if(A){let ct=!1;if(Q!==null){let Ft=Q.texture.format;ct=g.has(Ft)}if(ct){let Ft=Q.texture.type,Xt=m.has(Ft),Bt=kt.getClearColor(),Wt=kt.getClearAlpha(),$t=Bt.r,te=Bt.g,de=Bt.b;Xt?(y[0]=$t,y[1]=te,y[2]=de,y[3]=Wt,R.clearBufferuiv(R.COLOR,0,y)):(M[0]=$t,M[1]=te,M[2]=de,M[3]=Wt,R.clearBufferiv(R.COLOR,0,M))}else ot|=R.COLOR_BUFFER_BIT}K&&(ot|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ht&&(ot|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&R.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Zt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),P!==null&&P.dispose(),kt.dispose(),At.dispose(),dt.dispose(),it.dispose(),j.dispose(),E.dispose(),at.dispose(),V.dispose(),Ut.dispose(),zt.dispose(),rt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Qu),Rt.removeEventListener("sessionend",td),zi.stop()};function oe(A){A.preventDefault(),Dr("WebGLRenderer: Context Lost."),U=!0}function Zt(){Dr("WebGLRenderer: Context Restored."),U=!1;let A=ut.autoReset,K=It.enabled,ht=It.autoUpdate,ot=It.needsUpdate,ct=It.type;jt(),ut.autoReset=A,It.enabled=K,It.autoUpdate=ht,It.needsUpdate=ot,It.type=ct}function Gt(A){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let K=A.target;K.removeEventListener("dispose",ae),Oe(K)}function Oe(A){wn(A),j.remove(A)}function wn(A){let K=j.get(A).programs;K!==void 0&&(K.forEach(function(ht){rt.releaseProgram(ht)}),(A.isShaderMaterial||A.isNodeMaterial)&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,K,ht,ot,ct,Ft){K===null&&(K=F);let Xt=ct.isMesh&&ct.matrixWorld.determinantAffine()<0,Bt=S0(A,K,ht,ot,ct);et.setMaterial(ot,Xt);let Wt=ht.index,$t=1;if(ot.wireframe===!0){if(Wt=V.getWireframeAttribute(ht),Wt===void 0)return;$t=2}let te=ht.drawRange,de=ht.attributes.position,Yt=te.start*$t,he=(te.start+te.count)*$t;Ft!==null&&(Yt=Math.max(Yt,Ft.start*$t),he=Math.min(he,(Ft.start+Ft.count)*$t)),Wt!==null?(Yt=Math.max(Yt,0),he=Math.min(he,Wt.count)):de!=null&&(Yt=Math.max(Yt,0),he=Math.min(he,de.count));let Le=he-Yt;if(Le<0||Le===1/0)return;Ut.setup(ct,ot,Bt,ht,Wt);let Se,ve=pt;if(Wt!==null&&(Se=v.get(Wt),ve=Et,ve.setIndex(Se)),ct.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*W()),ve.setMode(R.LINES)):ve.setMode(R.TRIANGLES);else if(ct.isLine){let $e=ot.linewidth;$e===void 0&&($e=1),et.setLineWidth($e*W()),ct.isLineSegments?ve.setMode(R.LINES):ct.isLineLoop?ve.setMode(R.LINE_LOOP):ve.setMode(R.LINE_STRIP)}else ct.isPoints?ve.setMode(R.POINTS):ct.isSprite&&ve.setMode(R.TRIANGLES);if(ct.isBatchedMesh)if(Z.get("WEBGL_multi_draw"))ve.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{let $e=ct._multiDrawStarts,qt=ct._multiDrawCounts,sn=ct._multiDrawCount,ge=Wt?v.get(Wt).bytesPerElement:1,Gi=j.get(ot).currentProgram.getUniforms();for(let Ke=0;Ke<sn;Ke++)Gi.setValue(R,"_gl_DrawID",Ke),ve.render($e[Ke]/ge,qt[Ke])}else if(ct.isInstancedMesh)ve.renderInstances(Yt,Le,ct.count);else if(ht.isInstancedBufferGeometry){let $e=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,qt=Math.min(ht.instanceCount,$e);ve.renderInstances(Yt,Le,qt)}else ve.render(Yt,Le)};function ju(A,K,ht,ot){z!==null&&A.isNodeMaterial&&z.setObject(ot,A),mt===!0&&ft.setState(A,ht,!1),A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=Ze,A.needsUpdate=!0,mr(A,K,ot),A.side=Di,A.needsUpdate=!0,mr(A,K,ot),A.side=we):mr(A,K,ot)}this.compile=function(A,K,ht=null){ht===null&&(ht=A),z!==null&&z.renderStart(A,K,ht),T=dt.get(ht),T.init(K),S.push(T),ht.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),A!==ht&&A.traverseVisible(function(ct){ct.isLight&&ct.layers.test(K.layers)&&(T.pushLight(ct),ct.castShadow&&T.pushShadow(ct))}),T.setupLights(),z!==null&&z.updateLights(T.state.lightsArray),yt=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,yt),mt===!0&&ft.setGlobalState(this.clippingPlanes,K),z!==null&&It.render(T.state.shadowsArray,ht,K);let ot=new Set;return A.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;let Ft=ct.material;if(Ft)if(Array.isArray(Ft))for(let Xt=0;Xt<Ft.length;Xt++){let Bt=Ft[Xt];ju(Bt,ht,K,ct),ot.add(Bt)}else ju(Ft,ht,K,ct),ot.add(Ft)}),T=S.pop(),z!==null&&z.renderEnd(),ot},this.compileAsync=function(A,K,ht=null){let ot=this.compile(A,K,ht);return new Promise(ct=>{function Ft(){if(ot.forEach(function(Xt){let Wt=j.get(Xt).currentProgram;(Wt===void 0||Wt.isReady())&&ot.delete(Xt)}),ot.size===0){ct(A);return}setTimeout(Ft,10)}Z.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let Ac=null;function b0(A){Ac&&Ac(A)}function Qu(){zi.stop()}function td(){zi.start()}let zi=new Lp;zi.setAnimationLoop(b0),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(A){Ac=A,Rt.setAnimationLoop(A),A===null?zi.stop():zi.start()},Rt.addEventListener("sessionstart",Qu),Rt.addEventListener("sessionend",td),this.render=function(A,K){if(K!==void 0&&K.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;z!==null&&z.renderStart(A,K);let ht=Rt.enabled===!0&&Rt.isPresenting===!0,ot=P!==null&&(Q===null||ht)&&P.begin(I,Q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(K),K=Rt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,K,Q),T=dt.get(A,S.length),T.init(K),T.state.textureUnits=it.getTextureUnits(),S.push(T),Pt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?gt.setFromArrayCamera(K):st.setFromProjectionMatrix(Pt,Mn,K.reversedDepth),yt=this.localClippingEnabled,mt=ft.init(this.clippingPlanes,yt),w=At.get(A,x.length),w.init(),x.push(w),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let Xt=I.xr.getDepthSensingMesh();Xt!==null&&Rc(Xt,K,-1/0,I.sortObjects)}Rc(A,K,0,I.sortObjects),w.finish(),z!==null&&z.updateLights(T.state.lightsArray),I.sortObjects===!0&&w.sort(_t,Nt),O=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,O&&kt.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),mt===!0&&ft.beginShadows();let ct=T.state.shadowsArray;if(It.render(ct,A,K),mt===!0&&ft.endShadows(),(ot&&P.hasRenderPass())===!1){let Xt=w.opaque,Bt=w.transmissive;if(T.setupLights(),K.isArrayCamera){let Wt=K.cameras;if(Bt.length>0)for(let $t=0,te=Wt.length;$t<te;$t++){let de=Wt[$t];nd(Xt,Bt,A,de)}O&&kt.render(A);for(let $t=0,te=Wt.length;$t<te;$t++){let de=Wt[$t];ed(w,A,de,de.viewport)}}else Bt.length>0&&nd(Xt,Bt,A,K),O&&kt.render(A),ed(w,A,K)}Q!==null&&X===0&&(it.updateMultisampleRenderTarget(Q),it.updateRenderTargetMipmap(Q)),ot&&P.end(I),A.isScene===!0&&A.onAfterRender(I,A,K),Ut.resetDefaultState(),$=-1,tt=null,S.pop(),S.length>0?(T=S[S.length-1],it.setTextureUnits(T.state.textureUnits),mt===!0&&ft.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,z!==null&&z.renderEnd()};function Rc(A,K,ht,ot){if(A.visible===!1)return;if(A.layers.test(K.layers)){if(A.isGroup)ht=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(K);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Xt=K.isArrayCamera?gt:st;if(!A.frustumCulled||A.intersectsFrustum(Xt)){ot&&D.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pt);let Bt=at.update(A),Wt=A.material;Wt.visible&&w.push(A,Bt,Wt,ht,D.z,null,K)}}else if(A.isMesh||A.isLine||A.isPoints){let Xt=K.isArrayCamera?gt:st;if(!A.frustumCulled||A.intersectsFrustum(Xt)){let Bt=at.update(A),Wt=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),D.copy(A.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),D.copy(Bt.boundingSphere.center)),D.applyMatrix4(A.matrixWorld).applyMatrix4(Pt)),Array.isArray(Wt)){let $t=Bt.groups;for(let te=0,de=$t.length;te<de;te++){let Yt=$t[te],he=Wt[Yt.materialIndex];he&&he.visible&&w.push(A,Bt,he,ht,D.z,Yt,K)}}else Wt.visible&&w.push(A,Bt,Wt,ht,D.z,null,K)}}}let Ft=A.children;for(let Xt=0,Bt=Ft.length;Xt<Bt;Xt++)Rc(Ft[Xt],K,ht,ot)}function ed(A,K,ht,ot){let{opaque:ct,transmissive:Ft,transparent:Xt}=A;T.setupLightsView(ht),mt===!0&&ft.setGlobalState(I.clippingPlanes,ht),ot&&et.viewport(xt.copy(ot)),ct.length>0&&Lo(ct,K,ht),Ft.length>0&&Lo(Ft,K,ht),Xt.length>0&&Lo(Xt,K,ht),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function nd(A,K,ht,ot){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let Yt=Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new _n(1,1,{generateMipmaps:!0,type:Yt?Bn:fn,minFilter:as,samples:Math.max(4,q.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:fe.workingColorSpace})}let Ft=T.state.transmissionRenderTarget[ot.id],Xt=ot.viewport||xt;Ft.setSize(Xt.z*I.transmissionResolutionScale,Xt.w*I.transmissionResolutionScale);let Bt=I.getRenderTarget(),Wt=I.getActiveCubeFace(),$t=I.getActiveMipmapLevel();I.setRenderTarget(Ft),I.getClearColor(nt),Mt=I.getClearAlpha(),Mt<1&&I.setClearColor(16777215,.5),I.clear(),O&&kt.render(ht);let te=I.toneMapping;I.toneMapping=Qn;let de=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),mt===!0&&ft.setGlobalState(I.clippingPlanes,ot),Lo(A,ht,ot),it.updateMultisampleRenderTarget(Ft),it.updateRenderTargetMipmap(Ft),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let he=0,Le=K.length;he<Le;he++){let Se=K[he],{object:ve,geometry:$e,material:qt,group:sn}=Se;if(qt.side===we&&ve.layers.test(ot.layers)){let ge=qt.side;qt.side=Ze,qt.needsUpdate=!0,id(ve,ht,ot,$e,qt,sn),qt.side=ge,qt.needsUpdate=!0,Yt=!0}}Yt===!0&&(it.updateMultisampleRenderTarget(Ft),it.updateRenderTargetMipmap(Ft))}I.setRenderTarget(Bt,Wt,$t),I.setClearColor(nt,Mt),de!==void 0&&(ot.viewport=de),I.toneMapping=te}function Lo(A,K,ht){let ot=K.isScene===!0?K.overrideMaterial:null;for(let ct=0,Ft=A.length;ct<Ft;ct++){let Xt=A[ct],{object:Bt,geometry:Wt,group:$t}=Xt,te=Xt.material;te.allowOverride===!0&&ot!==null&&(te=ot),Bt.layers.test(ht.layers)&&id(Bt,K,ht,Wt,te,$t)}}function id(A,K,ht,ot,ct,Ft){z!==null&&ct.isNodeMaterial&&z.setObject(A,ct),A.onBeforeRender(I,K,ht,ot,ct,Ft),A.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ct.onBeforeRender(I,K,ht,ot,A,Ft),ct.transparent===!0&&ct.side===we&&ct.forceSinglePass===!1?(ct.side=Ze,ct.needsUpdate=!0,I.renderBufferDirect(ht,K,ot,ct,A,Ft),ct.side=Di,ct.needsUpdate=!0,I.renderBufferDirect(ht,K,ot,ct,A,Ft),ct.side=we):I.renderBufferDirect(ht,K,ot,ct,A,Ft),A.onAfterRender(I,K,ht,ot,ct,Ft)}function sd(A){let K=0;for(let ht of A)ht.texture!==null&&K++;return K}function mr(A,K,ht){K.isScene!==!0&&(K=F);let ot=j.get(A),ct=T.state.lights,Ft=T.state.shadowsArray,Xt=ct.state.version,Bt=rt.getParameters(A,ct.state,Ft,K,ht,T.state.lightProbeGridArray),Wt=rt.getProgramCacheKey(Bt),$t=ot.programs;ot.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let te=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ot.envMap=E.get(A.envMap||ot.environment,te),ot.envMapRotation=ot.environment!==null&&A.envMap===null?K.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",ae),$t=new Map,ot.programs=$t,ot.programVariants=new Map);let de=$t.get(Wt);if(de!==void 0){if(ot.currentProgram===de&&ot.lightsStateVersion===Xt)return od(A,Bt),de}else Bt.uniforms=rt.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,ht,Bt),A.onBeforeCompile(Bt,I),de=rt.acquireProgram(Bt,Wt),$t.set(Wt,de),ot.uniforms=Bt.uniforms;let Yt=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Yt.clippingPlanes=ft.uniform),od(A,Bt),ot.needsLights=T0(A),ot.lightsStateVersion=Xt,ot.needsLights&&(Yt.ambientLightColor.value=ct.state.ambient,Yt.sunLights.value=ct.state.sun,Yt.sunLightShadows.value=ct.state.sunShadow,Yt.directionalLights.value=ct.state.directional,Yt.directionalLightShadows.value=ct.state.directionalShadow,Yt.spotLights.value=ct.state.spot,Yt.spotLightShadows.value=ct.state.spotShadow,Yt.rectAreaLights.value=ct.state.rectArea,Yt.ltc_1.value=ct.state.rectAreaLTC1,Yt.ltc_2.value=ct.state.rectAreaLTC2,Yt.pointLights.value=ct.state.point,Yt.pointLightShadows.value=ct.state.pointShadow,Yt.hemisphereLights.value=ct.state.hemi,Yt.sunShadowMatrix.value=ct.state.sunShadowMatrix,Yt.sunShadowCascade.value=ct.state.sunShadowCascade,Yt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Yt.spotLightMatrix.value=ct.state.spotLightMatrix,Yt.spotLightMap.value=ct.state.spotLightMap,Yt.pointShadowMatrix.value=ct.state.pointShadowMatrix),ot.numLightProbeGrids=sd(T.state.lightProbeGridArray),ot.currentProgram=de,ot.uniformsList=null,de}function M0(A,K,ht,ot,ct){let Ft=j.get(A),Xt=Ft.currentProgram.id+","+ot+","+ct,Bt=Ft.programVariants.get(Xt);return Bt===void 0?(Bt=mr(A,K,ht),Ft.programVariants.set(Xt,Bt)):(Ft.currentProgram=Bt,Ft.uniformsList=null,Ft.outputColorSpace=ot,Ft.toneMapping=ct),Bt}function rd(A){if(A.uniformsList===null){let K=A.currentProgram.getUniforms();A.uniformsList=sr.seqWithValue(K.seq,A.uniforms)}return A.uniformsList}function od(A,K){let ht=j.get(A);ht.outputColorSpace=K.outputColorSpace,ht.batching=K.batching,ht.batchingColor=K.batchingColor,ht.instancing=K.instancing,ht.instancingColor=K.instancingColor,ht.instancingMorph=K.instancingMorph,ht.skinning=K.skinning,ht.morphTargets=K.morphTargets,ht.morphNormals=K.morphNormals,ht.morphColors=K.morphColors,ht.morphTargetsCount=K.morphTargetsCount,ht.numClippingPlanes=K.numClippingPlanes,ht.numIntersection=K.numClipIntersection,ht.vertexAlphas=K.vertexAlphas,ht.vertexTangents=K.vertexTangents,ht.toneMapping=K.toneMapping}function S0(A,K,ht,ot,ct){K.isScene!==!0&&(K=F),it.resetTextureUnits();let Ft=K.fog,Xt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Bt=Q===null?I.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:fe.workingColorSpace,Wt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,$t=E.get(ot.envMap||Xt,Wt),te=ot.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,de=!!ht.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Yt=!!ht.morphAttributes.position,he=!!ht.morphAttributes.normal,Le=!!ht.morphAttributes.color,Se=Qn;ot.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Se=I.toneMapping);let ve=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,$e=ve!==void 0?ve.length:0,qt=j.get(ot),sn=T.state.lights;if(mt===!0&&(yt===!0||A!==tt)){let Te=A===tt&&ot.id===$;ft.setState(ot,A,Te)}let ge=!1,Gi=!1;ot.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==sn.state.version||ct.isBatchedMesh&&qt.batching===!1||!ct.isBatchedMesh&&qt.batching===!0||ct.isBatchedMesh&&qt.batchingColor===!0&&ct._colorsTexture===null||ct.isBatchedMesh&&qt.batchingColor===!1&&ct._colorsTexture!==null||ct.isInstancedMesh&&qt.instancing===!1||!ct.isInstancedMesh&&qt.instancing===!0||ct.isSkinnedMesh&&qt.skinning===!1||!ct.isSkinnedMesh&&qt.skinning===!0||ct.isInstancedMesh&&qt.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&qt.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&qt.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&qt.instancingMorph===!1&&ct.morphTexture!==null||qt.envMap!==$t||ot.fog===!0&&qt.fog!==Ft||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ft.numPlanes||qt.numIntersection!==ft.numIntersection)||qt.vertexAlphas!==te||qt.vertexTangents!==de||qt.morphTargets!==Yt||qt.morphNormals!==he||qt.morphColors!==Le||qt.morphTargetsCount!==$e||qt.numLightProbeGrids!==sd(T.state.lightProbeGridArray)?ge=!0:(qt.outputColorSpace!==Bt||qt.toneMapping!==Se)&&(Gi=!0):(ge=!0,qt.__version=ot.version);let Ke=qt.currentProgram;(ge===!0||Gi===!0)&&(Ke=Gi===!0?M0(ot,K,ct,Bt,Se):mr(ot,K,ct),z&&ot.isNodeMaterial&&z.onUpdateProgram(ot,Ke,qt));let No=!1,bi=!1,Vi=!1,me=Ke.getUniforms(),He=qt.uniforms;if(et.useProgram(Ke.program)&&(No=!0,bi=!0,Vi=!0),ot.id!==$&&($=ot.id,bi=!0),No||tt!==A){et.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(R,"projectionMatrix",A.projectionMatrix),me.setValue(R,"viewMatrix",A.matrixWorldInverse);let Be=me.map.cameraPosition;Be!==void 0&&Be.setValue(R,L.setFromMatrixPosition(A.matrixWorld)),q.logarithmicDepthBuffer&&me.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&me.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,bi=!0,Vi=!0)}if(qt.needsLights&&(sn.state.sunShadowMap.length>0&&me.setValue(R,"sunShadowMap",sn.state.sunShadowMap,it),sn.state.directionalShadowMap.length>0&&me.setValue(R,"directionalShadowMap",sn.state.directionalShadowMap,it),sn.state.spotShadowMap.length>0&&me.setValue(R,"spotShadowMap",sn.state.spotShadowMap,it),sn.state.pointShadowMap.length>0&&me.setValue(R,"pointShadowMap",sn.state.pointShadowMap,it)),ct.isSkinnedMesh){me.setOptional(R,ct,"bindMatrix"),me.setOptional(R,ct,"bindMatrixInverse");let Te=ct.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),me.setValue(R,"boneTexture",Te.boneTexture,it))}ct.isBatchedMesh&&(me.setOptional(R,ct,"batchingTexture"),me.setValue(R,"batchingTexture",ct._matricesTexture,it),me.setOptional(R,ct,"batchingIdTexture"),me.setValue(R,"batchingIdTexture",ct._indirectTexture,it),me.setOptional(R,ct,"batchingColorTexture"),ct._colorsTexture!==null&&me.setValue(R,"batchingColorTexture",ct._colorsTexture,it));let Tn=ht.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&G.update(ct,ht,Ke),(bi||qt.receiveShadow!==ct.receiveShadow)&&(qt.receiveShadow=ct.receiveShadow,me.setValue(R,"receiveShadow",ct.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(He.envMapIntensity.value=K.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=s1()),bi){if(me.setValue(R,"toneMappingExposure",I.toneMappingExposure),qt.needsLights&&w0(He,Vi),Ft&&ot.fog===!0&&Tt.refreshFogUniforms(He,Ft),Tt.refreshMaterialUniforms(He,ot,J,H,T.state.transmissionRenderTarget[A.id]),qt.needsLights&&qt.numLightProbeGrids>0){let Te=b,Be=0;for(let Gn of T.state.lightProbeGridArray)Gn.texture!==null&&(Te.textures[Be]=Gn.texture,Te.min[Be]=Gn.boundingBox.min,Te.max[Be]=Gn.boundingBox.max,Te.resolution[Be]=Gn.resolution,Te.intensity[Be]=Gn.intensity,Be++);for(let Gn in Te)Te[Gn].length=Be;He.probesSH.value=Te.textures,He.probesMin.value=Te.min,He.probesMax.value=Te.max,He.probesResolution.value=Te.resolution,He.probesIntensity.value=Te.intensity}sr.upload(R,rd(qt),He,it)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(sr.upload(R,rd(qt),He,it),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&me.setValue(R,"center",ct.center),me.setValue(R,"modelViewMatrix",ct.modelViewMatrix),me.setValue(R,"normalMatrix",ct.normalMatrix),me.setValue(R,"modelMatrix",ct.matrixWorld),ot.uniformsGroups!==void 0){let Te=ot.uniformsGroups;for(let Be=0,Gn=Te.length;Be<Gn;Be++){let ld=Te[Be];zt.update(ld,Ke),zt.bind(ld,Ke)}}return Ke}function w0(A,K){A.ambientLightColor.needsUpdate=K,A.sunLights.needsUpdate=K,A.sunLightShadows.needsUpdate=K,A.directionalLights.needsUpdate=K,A.directionalLightShadows.needsUpdate=K,A.pointLights.needsUpdate=K,A.pointLightShadows.needsUpdate=K,A.spotLights.needsUpdate=K,A.spotLightShadows.needsUpdate=K,A.rectAreaLights.needsUpdate=K,A.hemisphereLights.needsUpdate=K}function T0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(A,K,ht){let ot=j.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),j.get(A.texture).__webglTexture=K,j.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ht,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,K){let ht=j.get(A);ht.__webglFramebuffer=K,ht.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(A,K=0,ht=0){Q=A,Y=K,X=ht;let ot=null,ct=!1,Ft=!1;if(A){let Bt=j.get(A);if(Bt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(R.FRAMEBUFFER,Bt.__webglFramebuffer),xt.copy(A.viewport),vt.copy(A.scissor),Dt=A.scissorTest,et.viewport(xt),et.scissor(vt),et.setScissorTest(Dt),$=-1;return}else if(Bt.__webglFramebuffer===void 0)it.setupRenderTarget(A);else if(Bt.__hasExternalTextures)it.rebindTextures(A,j.get(A.texture).__webglTexture,j.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let te=A.depthTexture;if(Bt.__boundDepthTexture!==te){if(te!==null&&j.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(A)}}let Wt=A.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ft=!0);let $t=j.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[K])?ot=$t[K][ht]:ot=$t[K],ct=!0):A.samples>0&&it.useMultisampledRTT(A)===!1?ot=j.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?ot=$t[ht]:ot=$t,xt.copy(A.viewport),vt.copy(A.scissor),Dt=A.scissorTest}else xt.copy(St).multiplyScalar(J).round(),vt.copy(wt).multiplyScalar(J).round(),Dt=Ht;if(ht!==0&&(ot=k),et.bindFramebuffer(R.FRAMEBUFFER,ot)&&et.drawBuffers(A,ot),et.viewport(xt),et.scissor(vt),et.setScissorTest(Dt),ct){let Bt=j.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+K,Bt.__webglTexture,ht)}else if(Ft){let Bt=K;for(let Wt=0;Wt<A.textures.length;Wt++){let $t=j.get(A.textures[Wt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Wt,$t.__webglTexture,ht,Bt)}}else if(A!==null&&ht!==0){let Bt=j.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,ht)}$=-1};function ad(A){let K=j.get(A);return(K.__readFormat!==A.format||K.__readType!==A.type)&&(K.__readFormat=A.format,K.__readType=A.type,K.__formatReadable=q.textureFormatReadable(A.format),K.__typeReadable=q.textureTypeReadable(A.type)),K}this.readRenderTargetPixels=function(A,K,ht,ot,ct,Ft,Xt,Bt=0){if(!(A&&A.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Wt=Wt[Xt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let $t=et.getBoundFramebuffer(R.READ_FRAMEBUFFER);et.bindFramebuffer(R.READ_FRAMEBUFFER,Wt);try{let te=A.textures[Bt],de=te.format,Yt=te.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let he=ad(te);if(he.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=A.width-ot&&ht>=0&&ht<=A.height-ct&&R.readPixels(K,ht,ot,ct,Lt.convert(de),Lt.convert(Yt),Ft)}finally{et.bindFramebuffer(R.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,K,ht,ot,ct,Ft,Xt,Bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=j.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(Wt=Wt[Xt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(K>=0&&K<=A.width-ot&&ht>=0&&ht<=A.height-ct){let $t=et.getBoundFramebuffer(R.READ_FRAMEBUFFER);et.bindFramebuffer(R.READ_FRAMEBUFFER,Wt);let te=A.textures[Bt],de=te.format,Yt=te.type;A.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Bt);let he=ad(te);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Le=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.bufferData(R.PIXEL_PACK_BUFFER,Ft.byteLength,R.STREAM_READ),R.readPixels(K,ht,ot,ct,Lt.convert(de),Lt.convert(Yt),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),et.bindFramebuffer(R.READ_FRAMEBUFFER,$t);let Se=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await tp(R,Se,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Le),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ft),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Le),R.deleteSync(Se),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,K=null,ht=0){let ot=Math.pow(2,-ht),ct=Math.floor(A.image.width*ot),Ft=Math.floor(A.image.height*ot),Xt=K!==null?K.x:0,Bt=K!==null?K.y:0;it.setTexture2D(A,0),et.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,ht,0,0,Xt,Bt,ct,Ft),et.unbindTexture()},this.copyTextureToTexture=function(A,K,ht=null,ot=null,ct=0,Ft=0){let Xt,Bt,Wt,$t,te,de,Yt,he,Le,Se=A.isCompressedTexture?A.mipmaps[Ft]:A.image;if(ht!==null)Xt=ht.max.x-ht.min.x,Bt=ht.max.y-ht.min.y,Wt=ht.isBox3?ht.max.z-ht.min.z:1,$t=ht.min.x,te=ht.min.y,de=ht.isBox3?ht.min.z:0;else{let me=Math.pow(2,-ct);Xt=Math.floor(A.width*me),Bt=Math.floor(A.height*me),A.isDataArrayTexture?Wt=Se.depth:A.isData3DTexture?Wt=Math.floor(Se.depth*me):Wt=1,$t=0,te=0,de=0}ot!==null?(Yt=ot.x,he=ot.y,Le=ot.z):(Yt=0,he=0,Le=0);let ve=Lt.convert(K.format),$e=Lt.convert(K.type),qt;K.isData3DTexture?(it.setTexture3D(K,0),qt=R.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(it.setTexture2DArray(K,0),qt=R.TEXTURE_2D_ARRAY):(it.setTexture2D(K,0),qt=R.TEXTURE_2D),et.activeTexture(R.TEXTURE0),et.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,K.flipY),et.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),et.pixelStorei(R.UNPACK_ALIGNMENT,K.unpackAlignment);let sn=et.getParameter(R.UNPACK_ROW_LENGTH),ge=et.getParameter(R.UNPACK_IMAGE_HEIGHT),Gi=et.getParameter(R.UNPACK_SKIP_PIXELS),Ke=et.getParameter(R.UNPACK_SKIP_ROWS),No=et.getParameter(R.UNPACK_SKIP_IMAGES);et.pixelStorei(R.UNPACK_ROW_LENGTH,Se.width),et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Se.height),et.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),et.pixelStorei(R.UNPACK_SKIP_ROWS,te),et.pixelStorei(R.UNPACK_SKIP_IMAGES,de);let bi=A.isDataArrayTexture||A.isData3DTexture,Vi=K.isDataArrayTexture||K.isData3DTexture;if(A.isDepthTexture){let me=j.get(A),He=j.get(K),Tn=j.get(me.__renderTarget),Te=j.get(He.__renderTarget);et.bindFramebuffer(R.READ_FRAMEBUFFER,Tn.__webglFramebuffer),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let Be=0;Be<Wt;Be++)bi&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,j.get(A).__webglTexture,ct,de+Be),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,j.get(K).__webglTexture,Ft,Le+Be)),R.blitFramebuffer($t,te,$t+Xt,te+Bt,Yt,he,Yt+Xt,he+Bt,R.DEPTH_BUFFER_BIT,R.NEAREST);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(ct!==0||A.isRenderTargetTexture||j.has(A)){let me=j.get(A),He=j.get(K);et.bindFramebuffer(R.READ_FRAMEBUFFER,C),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,B);for(let Tn=0;Tn<Wt;Tn++)bi?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,me.__webglTexture,ct,de+Tn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,me.__webglTexture,ct),Vi?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,He.__webglTexture,Ft,Le+Tn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,He.__webglTexture,Ft),ct!==0?R.blitFramebuffer($t,te,$t+Xt,te+Bt,Yt,he,Yt+Xt,he+Bt,R.COLOR_BUFFER_BIT,R.NEAREST):Vi?R.copyTexSubImage3D(qt,Ft,Yt,he,Le+Tn,$t,te,Xt,Bt):R.copyTexSubImage2D(qt,Ft,Yt,he,$t,te,Xt,Bt);et.bindFramebuffer(R.READ_FRAMEBUFFER,null),et.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Vi?A.isDataTexture||A.isData3DTexture?R.texSubImage3D(qt,Ft,Yt,he,Le,Xt,Bt,Wt,ve,$e,Se.data):K.isCompressedArrayTexture?R.compressedTexSubImage3D(qt,Ft,Yt,he,Le,Se.width,Se.height,Wt,ve,Se.data):R.texSubImage3D(qt,Ft,Yt,he,Le,Xt,Bt,Wt,ve,$e,Se):A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,Ft,Yt,he,Xt,Bt,ve,$e,Se.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,Ft,Yt,he,Se.width,Se.height,ve,Se.data):R.texSubImage2D(R.TEXTURE_2D,Ft,Yt,he,Xt,Bt,ve,$e,Se);et.pixelStorei(R.UNPACK_ROW_LENGTH,sn),et.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ge),et.pixelStorei(R.UNPACK_SKIP_PIXELS,Gi),et.pixelStorei(R.UNPACK_SKIP_ROWS,Ke),et.pixelStorei(R.UNPACK_SKIP_IMAGES,No),Ft===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&R.generateMipmap(qt),et.unbindTexture()},this.initRenderTarget=function(A){j.get(A).__webglFramebuffer===void 0&&it.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?it.setTextureCube(A,0):A.isData3DTexture?it.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?it.setTexture2DArray(A,0):it.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){Y=0,X=0,Q=null,et.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}};var hs="#00a88f";function mu(i,t){return i.flatMap(e=>{let{entity:n,above:s,guess:r}=e.running??{},o=n?t[n]?.state:void 0;if(o===void 0||!(s===void 0?o==="on":o.trim()!==""&&Number(o)>s))return[];let a=r?"Probably running":"Running";return[{item:e,state:a,text:`${e.name} ${a.toLowerCase()}`}]})}var r1=1.8,Ql=class{constructor(t,e,n){this.bodies=n;let{width:s=1.5,depth:r=1.5,height:o=1.5,bottom:a=0}=t.size??{},[[l,c]]=En(t),h=()=>new On({color:hs,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:we});this.glow=h();let d=new ie(new De(s+.2,o+.2,r+.2),this.glow);d.position.set(l,e+a+o/2,-c);let p=Math.hypot(s,r)/2;this.rings=[0,1].map(()=>{let f=new ie(new es(p*.9,p,48).rotateX(-Math.PI/2),h());return f.position.set(l,e+a+.1,-c),f}),this.root.add(d,...this.rings),this.root.traverse(f=>f.renderOrder=15),this.at=new N(l,e+a+o,-c),this.rest=n.map(f=>f.position.clone()),this.still()}bodies;root=new ye;at;glow;rings;rest;move(t){let e=t/r1%1;this.glow.opacity=.3+.18*Math.sin(e*2*Math.PI),this.rings.forEach((n,s)=>{let r=(e+s/this.rings.length)%1;n.scale.setScalar(1+1.1*r),n.material.opacity=.9*(1-r)}),this.bodies.forEach((n,s)=>{let{x:r,y:o,z:a}=this.rest[s];n.position.set(r+.05*Math.sin(t*31),o,a+.04*Math.sin(t*37))})}still(){this.glow.opacity=.4,this.rings.forEach((t,e)=>{t.scale.setScalar(1.2+.4*e),t.material.opacity=.8-.3*e})}dispose(){this.bodies.forEach((t,e)=>t.position.copy(this.rest[e])),this.root.removeFromParent(),this.root.traverse(t=>{t instanceof ie&&(t.geometry.dispose(),t.material.dispose())})}};var Hp={electrical:{name:"Electrical",color:"#f0a500"},plumbing:{name:"Plumbing",color:"#1e88e5"},hvac:{name:"Heating and cooling",color:"#e4572e"},gas:{name:"Gas",color:"#b0489e"},network:{name:"Network",color:"#7b5cd6"},security:{name:"Security",color:"#2e9e5b"}},o1="#7a8288",_u={hot_water_line:"#d32f2f",drain:"#6f8f1f"},yu={electrical:{Wires:["overhead_line","wire"],"Breaker and utility boxes":["panel","panel_board","meter","utility_box"],Outlets:["outlet"],Switches:["switch"],"Lights and fans":["ceiling_light","spotlight","string_lights","ceiling_fan","table_lamp","floor_lamp"]}},Xp="Appliances and other";function a1(i,t){let e=yu[i];return e&&(Object.keys(e).find(n=>e[n].includes(t))??Xp)}function qp({circuit:i,circuit_guess:t}){if(i)return i.length?`Breaker ${i.join("/")}${t?", a guess":""}`:"Breaker not traced yet"}var ec=i=>[i.name,qp(i)??[]].flat();function l1(i,t){let e=i.structure.floors.find(a=>a.id===t.floor);if(t.paths)return e.name;if(t.level)return`Outside, ${e.name.toLowerCase()} level`;let[n,s]=En(t)[0],r=e.rooms.filter(({rect:[a,l,c,h]})=>n>=a&&n<=a+c&&s>=l&&s<=l+h),o=r.find(a=>a.kind!=="outdoor"&&a.kind!=="room")??r.find(a=>a.kind==="room")??r[0]??(ms(t)&&t.size?.width?e.rooms.find(a=>a.id===t.on):void 0);return o?o.kind==="outdoor"?o.name||"Outside":o.name?`${o.name}, ${e.name.toLowerCase()}`:e.name:"Outside"}function vu(i,t){let e=new Map(i.structure.floors.flatMap(l=>l.rooms.map(c=>[c.id,c.name]))),n=new Map((i.links?.readings?.places??[]).map(l=>[l.id,l.name])),s=new Map(t.map(l=>[l.id,l])),r=new Map,o=new Map;for(let l of i.items){if(!l.system)continue;let c=s.get(l.id);if(!c&&l.spots?.length&&e.has(l.on))continue;let h=e.get(l.on)??n.get(l.on),d=c?l1(i,c)+(l.spot_guess?`, ${l.paths?"route":"spot"} is a guess`:""):h?`${h}, exact spot not known yet`:"Place not known yet",p=[l.value,qp(l)].filter(Boolean).join(". ")||void 0,{id:f,circuit:u}=l;for(let _ of[l.system,...l.also??[]]){let g=a1(_,l.type);r.set(_,[...r.get(_)??[],{id:f,name:l.name,where:d,detail:p,category:g,circuit:u,placed:c}])}l.circuits&&o.set(l.system,[...o.get(l.system)??[],...l.circuits])}let a=[...Object.keys(Hp),...r.keys()];return[...new Set(a)].flatMap(l=>{let c=r.get(l);if(!c)return[];let{name:h,color:d}=Hp[l]??{name:l[0].toUpperCase()+l.slice(1),color:o1};return[{id:l,name:h,color:d,items:c,circuits:o.get(l)}]})}function c1(i,t){let e=i.filter(n=>t.has(n.id)).flatMap(n=>n.items.flatMap(({placed:s})=>s?[[s.id,{item:s,color:_u[s.type]??n.color}]]:[]));return[...new Map(e).values()]}var gu=({circuit:i},t)=>!!i?.some(e=>t.slots.includes(e)),tc=class{constructor(t,e,n){this.changed=t;this.picked=e;this.paged=n;this.element.className="systems"}changed;picked;paged;element=document.createElement("div");on=new Set;off=new Set;systems=[];text="";page;breaker;item;get marks(){let t=this.chosen();return c1(this.systems.map(e=>({...e,items:this.seen(e).filter(n=>!t||gu(n,t))})),this.on)}seen({id:t,items:e}){return e.filter(({category:n})=>!n||!this.off.has(`${t}/${n}`))}get filter(){let t=this.chosen();return t&&`Breaker ${t.slots.join("/")}`}chosen(){return this.systems.find(t=>t.id===this.page)?.circuits?.find(t=>t.slots[0]===this.breaker)}outline(t){this.item=t;let e=this.systems.find(s=>s.id===this.page),n=e?.items.find(s=>s.id===t);for(let s of this.element.querySelectorAll(".breaker")){let r=e?.circuits?.find(o=>String(o.slots[0])===s.dataset.slot);s.classList.toggle("feeds",!!r&&!!n&&gu(n,r))}}get paging(){return this.page!==void 0}set(t){let e=JSON.stringify(t);if(e===this.text)return!1;this.text=e,this.systems=t;for(let n of this.on)t.some(s=>s.id===n)||this.on.delete(n);return this.page&&!t.some(n=>n.id===this.page)?this.showAll():this.write(),!0}showAll(){let t=this.page;this.turn(void 0),t&&this.element.querySelector(`[data-system="${CSS.escape(t)}"]`)?.focus({preventScroll:!0})}open(t){this.on.add(t),this.turn(t),this.changed()}turn(t){let e=this.breaker!==void 0;this.page=t,this.breaker=void 0,this.write(),this.element.parentElement&&(this.element.parentElement.scrollTop=0),this.paged(this.paging),e&&this.changed()}write(){let t=this.systems.find(e=>e.id===this.page);if(t){let e=document.createElement("h3");e.style.setProperty("--system",t.color),e.append(xu(),t.name);let n=this.chosen(),s=c=>n?c.filter(h=>gu(h,n)):c,r=s(this.seen(t)),o=s(t.items).length-r.length,a=[e],l=t.circuits&&this.breakers(t.circuits,t.color);if(yu[t.id]&&a.push(this.categories(t)),l&&!n&&a.push(l),n){let c=document.createElement("p");c.className="fed",c.append(`Breaker ${n.slots.join("/")}: ${n.name}`,bo([n.note,r.length||o?Wp(r):"Nothing is tied to it yet"].filter(Boolean).join(". ")));let h=document.createElement("button");h.type="button",h.className="now",h.textContent="Show all",h.addEventListener("click",()=>this.pickBreaker(void 0));let d=document.createElement("div");d.className="answer",d.append(c,h),a.splice(1,0,d)}if(a.push(this.list({...t,items:r})),o){let c=document.createElement("p");c.className="hidden-items",c.append(bo(`${o} ${o===1?"item is":"items are"} in categories that are off`)),a.push(c)}l&&n&&a.push(l),this.element.replaceChildren(...a),this.outline(this.item);return}this.element.replaceChildren(...this.systems.map(e=>{let{id:n,name:s,color:r,items:o}=e,a=o.length-this.seen(e).length,l=document.createElement("div");l.className="system",l.style.setProperty("--system",r);let c=document.createElement("button");c.type="button",c.className="part",c.dataset.system=n;let h=document.createElement("span"),d=[`${o.length} ${o.length===1?"item":"items"}`,a?`${a} hidden`:"",Wp(o)];h.append(s,bo(d.filter(Boolean).join(", "))),c.append(xu(),h),c.addEventListener("click",()=>this.open(n));let p=document.createElement("button");return p.type="button",p.className="switch",p.setAttribute("role","switch"),p.setAttribute("aria-label",`Show ${s}`),p.setAttribute("aria-checked",String(this.on.has(n))),p.addEventListener("click",()=>{this.on.delete(n)||this.on.add(n),p.setAttribute("aria-checked",String(this.on.has(n))),this.changed()}),l.append(c,p),l}))}categories({id:t,name:e,color:n,items:s}){let r=document.createElement("div");r.className="categories",r.style.setProperty("--system",n),r.setAttribute("role","group"),r.setAttribute("aria-label",`Categories of ${e}`);for(let o of[...Object.keys(yu[t]),Xp]){let a=s.filter(h=>h.category===o).length;if(!a)continue;let l=`${t}/${o}`,c=document.createElement("button");c.type="button",c.className="category",c.dataset.category=o,c.setAttribute("role","switch"),c.setAttribute("aria-checked",String(!this.off.has(l))),c.append(o,bo(String(a))),c.addEventListener("click",()=>{this.off.delete(l)||this.off.add(l),this.write(),this.element.querySelector(`[data-category="${CSS.escape(o)}"]`)?.focus({preventScroll:!0}),this.changed()}),r.append(c)}return r}pickBreaker(t){let e=this.breaker;this.breaker=t,this.write(),this.element.parentElement?.scrollTo(0,0),this.element.querySelector(t===void 0?`[data-slot="${e}"]`:".answer button")?.focus({preventScroll:!0}),this.changed()}breakers(t,e){let n=document.createElement("div");n.className="breakers",n.style.setProperty("--system",e),n.setAttribute("role","group"),n.setAttribute("aria-label","Breakers");for(let{slots:s,name:r}of[...t].sort((o,a)=>o.slots[0]-a.slots[0])){let o=document.createElement("button");o.type="button",o.className="breaker",o.dataset.slot=String(s[0]),o.setAttribute("aria-pressed",String(this.breaker===s[0])),o.style.gridArea=`${Math.ceil(s[0]/2)} / ${s[0]%2?1:2} / span ${s.length}`;let a=document.createElement("b");a.textContent=s.join("/");let l=document.createElement("span");l.textContent=r,o.append(a,l),o.addEventListener("click",()=>this.pickBreaker(this.breaker===s[0]?void 0:s[0])),n.append(o)}return n}list({name:t,color:e,items:n}){let s=document.createElement("ul");s.setAttribute("aria-label",t),s.style.setProperty("--system",e);for(let{name:r,where:o,detail:a,placed:l}of n){let c=document.createElement("li"),h=document.createElement(l?"button":"div");h.className=l?"part":"part unplaced";let d=document.createElement("span");d.append(r,bo([o,a].filter(Boolean).join(". ")));let p=xu();l&&_u[l.type]&&(p.style.background=_u[l.type]),h.append(p,d),l&&(h.type="button",h.addEventListener("click",()=>this.picked(l))),c.append(h),s.append(c)}return s}},Wp=i=>i.length&&!i.some(t=>t.placed)?"none placed in the picture yet":"";function xu(){let i=document.createElement("i");return i.className="swatch",i}function bo(i){let t=document.createElement("small");return t.textContent=i,t}var Ie="http://www.w3.org/2000/svg",Su=new WeakMap,Zp=9,nc=new WeakMap,ii=(i,t,e)=>Math.max(t,e/(nc.get(i)??1/0));function $p(i,t){let e=t&&i.getScreenCTM()?.a||void 0,n=nc.get(i);if(e===n||e&&n&&Math.abs(e/n-1)<.06)return!1;e?nc.set(i,e):nc.delete(i);for(let s of i.querySelectorAll(".drawing text"))s.style.display=e&&Number(s.getAttribute("font-size"))*e<Zp?"none":"";return!0}var wu=.2;function Mo(i,t,e,n=1.1){let s=i.split(" "),r={lines:[i],size:0};for(let o=1;o<=Math.min(3,s.length);o++){let a=i.length/o,l=[""];for(let d of s){let p=l[l.length-1];p&&l.length<o&&(p+" "+d).length>a+1?l.push(d):l[l.length-1]=p?p+" "+d:d}let c=Math.max(...l.map(d=>d.length)),h=Math.min(n,t*.9/(c*.56),e*.9/(l.length*1.15));h>r.size+.01&&(r={lines:l,size:h})}return r}function Kp(i){let t=[];for(let{rect:e,open:n}of i.openings){if(!n)continue;let[s,r,o,a]=e;for(let{rect:l,kind:c}of i.rooms){if(c!=="under")continue;let[h,d,p,f]=[Math.max(s,l[0]),Math.min(s+o,l[0]+l[2]),Math.max(r,l[1]),Math.min(r+a,l[1]+l[3])];o>a&&d>h&&f>p-.01&&t.push([h,r,d-h,a]),a>o&&f>p&&d>h-.01&&t.push([s,p,o,f-p])}}return t}function Jp(i,{windows:t,lamps:e}){let n=(s,r,o)=>{s.classList.toggle("lit",!!r),s.style.fill=r?`color-mix(in srgb, rgb(${r.color.join(" ")}) ${Math.round(20+80*Hi(r))}%, ${o})`:""};for(let s of i.querySelectorAll(".window"))n(s,t.get(s.dataset.opening??""),"#17436f");for(let s of i.querySelectorAll(".lamp"))n(s,e.get(s.dataset.item??""),"#17436f")}function jp(i,t,e){i.classList.toggle("heated",!!e),i.querySelector(".heat")?.replaceChildren(...t.rooms.flatMap(({id:n,rect:[s,r,o,a]})=>{let l=e?.rooms.get(n);if(!l)return[];let c=document.createElementNS(Ie,"rect");for(let[h,d]of Object.entries({x:s,y:-(r+a),width:o,height:a}))c.setAttribute(h,String(d));return c.style.fill=l.color,[c]}))}function Qp(i,t){let e=t.length?["Outside",t.map(s=>s.text).join("  ")]:[],n=[ii(i,1.1,10),ii(i,1.7,12)];i.querySelector(".air")?.replaceChildren(...e.map((s,r)=>{let o=document.createElementNS(Ie,"text");for(let[a,l]of Object.entries({class:"bp-text bp-name","font-size":n[r],y:r?0:-1.12*n[1]}))o.setAttribute(a,String(l));return o.textContent=s,o}))}function tm(i,t,e){if(i.querySelector(".spot")?.remove(),!t)return;let{x:n,y:s,width:r,height:o}=i.viewBox.baseVal,a=document.createElementNS(Ie,"g");a.setAttribute("class","spot");let l=(c,h)=>{let d=document.createElementNS(Ie,c);for(let[p,f]of Object.entries(h))d.setAttribute(p,String(f));a.append(d)};l("path",{d:`M${t[0]} ${s}V${s+o}M${n} ${-t[1]}H${n+r}`}),l("circle",{cx:t[0],cy:-t[1],r:.7}),l("rect",{x:n,y:s,width:r,height:o}),a.addEventListener("click",c=>{let h=new DOMPoint(c.clientX,c.clientY).matrixTransform(i.getScreenCTM().inverse());e([h.x,-h.y])}),i.append(a)}function em(i,t,e,n){i.querySelector(".pins")?.remove();let s=document.createElementNS(Ie,"g");s.setAttribute("class","pins");let r=ii(i,.95,11);for(let o of e){let{floor:a,at:l,off:c}=o.spot;if(a!==t.id||c==="above")continue;let h=document.createElementNS(Ie,"g"),d=t.rooms.find(u=>u.id===o.spot.id),p=d?Math.max(0,d.rect[3]/2-r-.4):0,f=l[0]-(o.cues.length-1)*r*1.1;for(let[u,_]of Object.entries({transform:`translate(${f} ${-l[1]+p})`,role:"button",tabindex:0}))h.setAttribute(u,String(_));h.setAttribute("aria-label",Wo(o)),o.cues.forEach(({kind:u,ago:_},g)=>{let m=document.createElementNS(Ie,"g");m.setAttribute("class",`cue ${u.level}${_?" past":""}`),m.setAttribute("transform",`translate(${g*r*2.2} 0)`);let y=document.createElementNS(Ie,"circle");y.setAttribute("r",String(r));let M=document.createElementNS(Ie,"path");M.setAttribute("d",Ld(u.icon)),M.setAttribute("transform",`scale(${r*1.35/24}) translate(-12 -12)`),m.append(y,M),h.append(m)}),h.addEventListener("click",n),h.addEventListener("keydown",u=>{u.key!=="Enter"&&u.key!==" "||(u.preventDefault(),n())}),s.append(h)}i.append(s)}function nm(i,t,e){i.querySelector(".runs")?.remove();let n=e.filter(({item:o})=>o.floor===t.id);if(!n.length)return;let s=document.createElementNS(Ie,"g");s.setAttribute("class","runs"),s.style.setProperty("--running",hs);let r=ii(i,.95,10);for(let{item:o,state:a}of n){let[[l,c]]=En(o),{width:h=1.5,depth:d=1.5}=o.size??{},p=(_,g)=>{let m=document.createElementNS(Ie,_);for(let[y,M]of Object.entries(g))m.setAttribute(y,String(M));return s.append(m),m};for(let _ of["wave","wave late","body"])p("rect",{class:_,x:l-h/2,y:-c-d/2,width:h,height:d,rx:.25});let f=(a.length*.56+.7)*r,u=-c+d/2;p("rect",{class:"said",x:l-f/2,y:u-.68*r,width:f,height:1.36*r,rx:.68*r}),p("text",{x:l,y:u+.38*r,"font-size":r,"text-anchor":"middle"}).textContent=a}i.append(s)}function h1({paths:i=[]}){let t=i.flatMap(r=>r.slice(1).map((o,a)=>[r[a],o])),e=([[r,o],[a,l]])=>Math.hypot(a-r,l-o),[n,s]=t.reduce((r,o)=>e(o)>e(r)?o:r);return[(n[0]+s[0])/2,(n[1]+s[1])/2]}var Yp='<rect x="-.42" y="-.62" width=".84" height="1.24" rx=".14"/><rect class="plate" x="-.33" y="-.53" width=".66" height="1.06" rx=".08"/>',bu={outlet:Yp+[-.24,.24].map(i=>`<g transform="translate(0 ${i})"><circle class="socket" r=".2"/><path class="slots" d="M-.07-.1v.13M.07-.1v.13M0 .1v.01"/></g>`).join(""),switch:Yp+'<rect class="socket" x="-.13" y="-.27" width=".26" height=".54" rx=".04"/><path class="slots" d="M0-.18v.16"/>'},Mu=new WeakMap,u1=22,d1=8;function f1(i,[t,e],n){let s=([r,o],[a,l])=>{let c=(a-r)**2+(l-o)**2,h=c?Math.min(1,Math.max(0,((t-r)*(a-r)+(e-o)*(l-o))/c)):0;return Math.hypot(r+h*(a-r)-t,o+h*(l-o)-e)};for(let r of[!1,!0]){let o={id:"",far:(r?d1:u1)/n};for(let{id:a,points:l}of i.filter(c=>c.line===r))l.forEach((c,h)=>{let d=r?s(l[Math.max(0,h-1)],c):Math.hypot(c[0]-t,c[1]-e);d<o.far&&(o={id:a,far:d})});if(o.id)return o.id}}function p1(i){let t=i.currentTarget,e=Mu.get(t);if(!e||t.querySelector(".spot"))return;let n=t.getScreenCTM(),s=new DOMPoint(i.clientX,i.clientY).matrixTransform(n.inverse()),r=f1(e.targets,[s.x,s.y],n.a);r&&(i.stopPropagation(),e.tapped(r))}function im(i,t,e,{focus:n,named:s,tapped:r}){if(i.querySelector(".marks")?.remove(),i.classList.toggle("faded",!!e.length),Mu.delete(i),!e.length)return;let o=document.createElementNS(Ie,"g");o.setAttribute("class","marks");let a=e.filter(({item:g})=>g.floor===t.id).sort((g,m)=>+(m.item.id===n)-+(g.item.id===n)).map(({item:g,color:m})=>({item:g,color:m,at:g.type==="overhead_line"?[g.spots[0]]:g.paths?[h1(g)]:En(g)})),l=.5,c=Math.min(ii(i,1.25,12),ii(i,0,16)||1/0),{x:h,width:d}=i.viewBox.baseVal,p=a.flatMap(({at:g})=>g.map(([m,y])=>[m-l,-y-l,2*l,2*l])),f=[],u=[],_=[];Mu.set(i,{targets:_,tapped:r}),i.addEventListener("click",p1,!0);for(let{item:g,color:m,at:y}of a){for(let U of g.paths??[]){let z=`M${U.map(([C,B])=>`${C} ${-B}`).join("L")}`,k=document.createElementNS(Ie,"path");for(let[C,B]of Object.entries({class:"mark-line",d:z}))k.setAttribute(C,B);k.style.stroke=m,k.style.strokeWidth=String(Math.max(g.id===n?.55:g.type==="wire"?.14:.3,g.type==="duct"?g.size?.width??0:0)),o.append(k),_.push({id:g.id,line:!0,points:U.map(([C,B])=>[C,-B])})}for(let[U,z]of g.paths?[]:y){let k=g.id===n?1.6:1,C=document.createElementNS(Ie,bu[g.type]?"g":"circle");if(C.setAttribute("class","mark"),C.style.fill=m,bu[g.type])C.setAttribute("transform",`translate(${U} ${-z}) scale(${1.4*k})`),C.innerHTML=bu[g.type];else for(let[Y,X]of Object.entries({cx:U,cy:-z,r:l*k}))C.setAttribute(Y,String(X));_.push({id:g.id,line:!1,points:[[U,-z]]});let B=document.createElementNS(Ie,"circle");for(let[Y,X]of Object.entries({class:"mark-tap",cx:U,cy:-z,r:l*2.4}))B.setAttribute(Y,String(X));o.append(C),u.push(B)}if(!s&&g.id!==n)continue;let[M,b]=y[0],w=ec(g),T=Math.max(...w.map(U=>U.length))*c*.55+.3,x=c*1.2*w.length,P=[[M+l+.2,-b-x/2],[M-l-.2-T,-b-x/2],[M-T/2,-b+l+.1],[M-T/2,-b-l-.1-x]].find(([U,z])=>U>=h&&U+T<=h+d&&p.every(([k,C,B,Y])=>U>k+B||U+T<k||z>C+Y||z+x<C));if(!P)continue;p.push([...P,T,x]);let I=document.createElementNS(Ie,"text");for(let[U,z]of Object.entries({class:"mark-name",x:P[0]+T/2,y:P[1]+c*.91,"font-size":c}))I.setAttribute(U,String(z));w.forEach((U,z)=>{let k=document.createElementNS(Ie,"tspan");k.setAttribute("x",String(P[0]+T/2)),z&&k.setAttribute("dy",String(c*1.2)),k.textContent=U,I.append(k)}),f.push(I)}o.append(...f,...u),i.append(o)}function sm(i,t,e,n){let s=i.querySelector(".taps");s||(s=document.createElementNS(Ie,"g"),s.setAttribute("class","taps"),i.insertBefore(s,i.querySelector(".marks")));for(let{id:r,name:o,rect:a}of t.rooms){let l=s.querySelector(`[data-tap="${CSS.escape(r)}"]`),c=e.get(r);if(!c?.lights){l?.remove();continue}if(!l){let[h,d,p,f]=a,u=Math.min(p,f)<6?.24:.42,g=t.rooms.some(({kind:M,rect:[b,w,T,x]})=>M==="inset"&&b<h+1&&b+T>h&&w<d+f&&w+x>d+f-1)?h+p-2*u:h+2*u;l=document.createElementNS(Ie,"g");let m=document.createElementNS(Ie,"rect");for(let[M,b]of Object.entries({x:h,y:-(d+f),width:p,height:f}))m.setAttribute(M,String(b));let y=document.createElementNS(Ie,"circle");for(let[M,b]of Object.entries({cx:g,cy:-(d+f)+2*u,r:u}))y.setAttribute(M,String(b));for(let[M,b]of Object.entries({"data-tap":r,role:"button",tabindex:0}))l.setAttribute(M,String(b));l.append(m,y),l.addEventListener("click",()=>n(r)),l.addEventListener("keydown",M=>{M.key!=="Enter"&&M.key!==" "||(M.preventDefault(),n(r))}),s.append(l)}l.setAttribute("class",c.on?"tap on":"tap"),l.setAttribute("aria-label",[o,c.spoken,`${c.on} of ${c.lights} lights on`].filter(Boolean).join(", "))}}function m1(i,t,e){let n=document.createElementNS(Ie,"text");for(let[s,r]of Object.entries({class:"bp-text bp-name","font-size":t.toFixed(3),y:e+t*.35}))n.setAttribute(s,String(r));return n.textContent=i,n}function rm(i,t,e){for(let r of i.querySelectorAll(".reading"))r.remove();let n=[],s=ii(i,0,Zp);for(let{room:r,rect:o,title:a,name:l,sizes:c,sizesSize:h,sizesHeight:d}of Su.get(i)??[]){let p=e.get(r),[f,u,_,g]=o,m=p?.map(B=>B.text).join("  ")??"",{lines:y,size:M}=a;if(M<ii(i,0,11)&&y.length){let B=Mo(a.text,_,g*(p?.55:.95),ii(i,0,11));B.size>M&&({lines:y,size:M}=B)}let b=ii(i,1.7,12),w=Math.min(b,_*.9/(m.length*.56||1));p&&w<s&&(m=p[0].text,w=Math.min(b,_*1.2/(m.length*.56)));let T=Math.min(_,g)<6?g-Math.min(1.2,g*.2):g*.95,x=B=>Math.min(w,Math.max(.5,(T-B)/1.15)),S=M<s?0:y.length*M*1.15;p&&x(S)<Math.min(s,w)&&(S=0);let P=!i.classList.contains("heated")&&h>=s&&(!p||x(S+d)>Math.max(w*.7,s)),I=p?x(S+(P?d:0)):0,U=-(S+(P?d:0)+I*1.15)/2,z=(B,Y)=>{B.setAttribute("transform",`translate(${f+_/2} ${U-(u+g/2)})`),U+=Y};if(l.replaceChildren(...(S?y:[]).map((B,Y)=>m1(B,M,(Y+.5)*M*1.15))),z(l,S),c.style.display=P?"":"none",P&&z(c,d),!p)continue;let k=document.createElementNS(Ie,"text");k.setAttribute("class","bp-text reading"),k.setAttribute("font-size",I.toFixed(3)),k.setAttribute("y",String(I*.925)),k.textContent=m,z(k,0),c.after(k);let C=t.rooms.find(B=>B.id===r)?.name;n.push([C,...p.map(B=>`${B.name} ${B.text}`)].filter(Boolean).join(" "))}i.setAttribute("aria-label",[`Floor plan, ${t.name}`,...n].join(". "))}var Tu="http://www.w3.org/2000/svg";function ar(i,t=!1){let e=t?Math.round(i*16):Math.round(i)*16,n=Math.floor(e/192),s=e-n*192,[r,o]=[s%16,16];for(;r&&r%2===0;)[r,o]=[r/2,o/2];return`${n}'-${Math.floor(s/16)}${r?` ${r}/${o}`:""}"`}var Eu=i=>({text:`~${ar(i*12)}`,measured:!1});function So(i,t){let e=i.measured?.[t];if(e===void 0)return Eu(i.rect[t==="width"?2:3]);let n=i.measured.approximate?.includes(t);return{text:`${n?"about ":""}${ar(e,!n)}`,measured:!0}}var us=i=>i.rooms.filter(t=>t.kind==="room"),om=(i,t)=>i.stairs.some(e=>e.id===t.id);function g1(i){let e=i.rooms.filter(n=>n.name&&n.kind!=="outdoor"&&!om(i,n)).flatMap(n=>[So(n,"width"),So(n,"depth")]);return{measured:e.filter(n=>n.measured).length,all:e.length}}function x1(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front"?-1:1,r=l=>s<0?-l[e]:l[e]+l[e+2],o=us(i),a=l=>o.some(({rect:c})=>r(c)>r(l)+.01&&c[n]<l[n]+l[n+2]-.01&&c[n]+c[n+2]>l[n]+.01);return o.filter(l=>!a(l.rect)).map(l=>({from:l.rect[n],to:l.rect[n]+l.rect[n+2],size:So(l,n?"depth":"width")})).sort((l,c)=>l.from-c.from)}function am(i){let t=us(i).map(r=>r.rect),e=i.wall,n=Math.min(...t.map(r=>r[0]))-e,s=Math.min(...t.map(r=>r[1]))-e;return[n,s,Math.max(...t.map(r=>r[0]+r[2]))+e-n,Math.max(...t.map(r=>r[1]+r[3]))+e-s]}function _1(i,t){let e=t==="left"||t==="right"?0:1,n=1-e,s=t==="left"||t==="front",r=us(i),o=i.openings.filter(({rect:c,open:h})=>{if(h||c[e+2]>c[n+2])return!1;let d=c[n]+c[n+2]/2,p=f=>s?f[e]<c[e]-.01:f[e]+f[e+2]>c[e]+c[e+2]+.01;return!r.some(({rect:f})=>f[n]<d&&d<f[n]+f[n+2]&&p(f))}).map(({rect:c})=>[c[n],c[n]+c[n+2]]).sort((c,h)=>c[0]-h[0]);if(!o.length)return[];let a=am(i),l=[a[n],...o.flat(),a[n]+a[n+2]];return l.slice(1).flatMap((c,h)=>c-l[h]>.01?[{from:l[h],to:c,size:Eu(c-l[h])}]:[])}function y1(i,[t,e,n,s]){let[r,o]=[t,t+n];for(let{rect:a}of i.built_in)a[1]>e+s/2+1.5||a[1]+a[3]<e+s/2-1.5||a[0]>=o||a[0]+a[2]<=r||(a[0]>t+n/2?o=a[0]:a[0]+a[2]<t+n/2&&(r=a[0]+a[2]));return[r,e,o-r,s]}var v1=1.4,b1=.36,M1=(i,t)=>i.length*t*.54;function lm(i,t,e){let n=document.createElementNS(Tu,"svg"),s=document.createElementNS(Tu,"g");s.setAttribute("class","drawing"),n.append(s);let r=(C,B,Y=s)=>{let X=document.createElementNS(Tu,C);for(let[Q,$]of Object.entries(B))X.setAttribute(Q,String($));return Y.append(X),X},o=([C,B,Y,X],Q,$=0)=>r("rect",{class:Q,x:C-$,y:-(B+X)-$,width:Y+2*$,height:X+2*$}),a=(C,B,Y,X,Q)=>r("path",{class:Q,d:`M${C} ${-B}L${Y} ${-X}`}),l=(C,B,Y,X,Q="",$=0,tt=s)=>{let xt={transform:`translate(${C} ${-B}) rotate(${$})`,y:Y*.35},vt=r("text",{class:`bp-text ${Q}`,"font-size":Y.toFixed(3),...xt},tt);for(let Dt of X){let nt=r("tspan",typeof Dt=="string"?{}:{class:Dt.measured?"bp-measured":"bp-estimated"},vt);nt.textContent=typeof Dt=="string"?Dt:Dt.text}},c=t.rooms.filter(C=>C.kind==="outdoor"),h=t.rooms.filter(C=>C.kind==="inset");for(let C of c)o(C.rect,"bp-outdoor");for(let C of us(t))o(C.rect,"bp-line",t.wall);for(let C of us(t))o(C.rect,"bp-wall",t.wall);for(let C of us(t))o(C.rect,"bp-line");for(let C of us(t))o(C.rect,"bp-room");r("g",{class:"heat"});for(let C of h)o(C.rect,"bp-line",wu),o(C.rect,"bp-wall",wu),o(C.rect,"bp-line"),o(C.rect,"bp-room");for(let C of t.stairs){let[B,Y,X,Q]=C.rect;o(C.rect,"bp-thin");let $=i.structure.flights?.find(tt=>tt.id===C.id&&tt.bottom);if($){let tt=C.along==="x"?0:1,[xt,vt]=[C.rect[tt],C.rect[tt]+C.rect[tt+2]],Dt=new Set(Fo($,1).flatMap(({rect:nt})=>[nt[tt],nt[tt]+nt[tt+2]].map(Mt=>Number(Mt.toFixed(3)))));for(let nt of Dt)nt>xt+.01&&nt<vt-.01&&(tt?a(B,nt,B+X,nt,"bp-thin"):a(nt,Y,nt,Y+Q,"bp-thin"));continue}for(let tt=1;tt<C.steps;tt++)C.along==="x"?a(B+X*tt/C.steps,Y,B+X*tt/C.steps,Y+Q,"bp-thin"):a(B,Y+Q*tt/C.steps,B+X,Y+Q*tt/C.steps,"bp-thin")}for(let C of t.rooms)C.kind==="under"&&o(C.rect,"bp-under");for(let C of t.openings)C.open&&o(C.rect,"bp-room");for(let C of Kp(t))o(C,"bp-wall");for(let{id:C,rect:B,open:Y,kind:X}of t.openings){if(Y)continue;let[Q,$,tt,xt]=B;if(o(B,"bp-room"),X==="window")o(B,"window").setAttribute("data-opening",C),tt>xt?a(Q,$+xt/2,Q+tt,$+xt/2,"bp-glass"):a(Q+tt/2,$,Q+tt/2,$+xt,"bp-glass");else if(tt>xt)for(let vt of[Q,Q+tt])a(vt,$,vt,$+xt,"bp-jamb");else for(let vt of[$,$+xt])a(Q,vt,Q+tt,vt,"bp-jamb")}for(let C of t.built_in){let[B,Y,X,Q]=C.rect;if(C.kind==="bump_out"){for(let $ of Uo(C,t))o($,"bp-wall");continue}o(C.rect,"bp-solid"),a(B,Y,B+X,Y+Q,"bp-thin"),a(B,Y+Q,B+X,Y,"bp-thin")}for(let{name:C,rect:B}of dd(t,e).filter(Y=>Math.max(Y.rect[2],Y.rect[3])>=2)){let[Y,X,Q,$]=B;if(o(B,"bp-thin"),!C)continue;let tt=$>Q*1.5,{lines:xt,size:vt}=tt?Mo(C,$,Q):Mo(C,Q,$),Dt=Math.min(vt,.7);xt.forEach((nt,Mt)=>{let Ot=(Mt-(xt.length-1)/2)*Dt*1.15;l(Y+Q/2+(tt?Ot:0),X+$/2-(tt?0:Ot),Dt,[nt],"bp-soft",tt?-90:0)})}for(let{paths:C,size:B={},type:Y,clear:X}of e.filter(Q=>Q.floor===t.id&&Q.paths&&!Do(Q))){let Q=C.flatMap($=>$.slice(1).map((tt,xt)=>[$[xt],tt]));for(let[[$,tt],[xt,vt]]of Q){if(Math.hypot(xt-$,vt-tt)<.1)continue;if(Y!=="duct"){a($,tt,xt,vt,"bp-pipe");continue}let Dt=Math.abs(vt-tt)>Math.abs(xt-$),nt=(B.width??2*(B.radius??.3))/2,[Mt,Ot]=[Math.min($,xt)-(Dt?nt:0),Math.max($,xt)+(Dt?nt:0)],[H,J]=[Math.min(tt,vt)-(Dt?0:nt),Math.max(tt,vt)+(Dt?0:nt)];if(o([Mt,H,Ot-Mt,J-H],"bp-overhead"),X===void 0||Math.max(Ot-Mt,J-H)<6)continue;let _t={text:ar(X,!0),measured:!0};l((Mt+Ot)/2,(H+J)/2,.62,["Duct, ",_t," below"],"",Dt?-90:0)}}for(let C of Cc(t,e))for(let[B,Y]of C.at)r("circle",{class:"lamp",cx:B,cy:-Y,r:.32}).setAttribute("data-item",C.id);for(let C of i.structure.flights??[]){let B=C.from===t.id;if(!B&&C.to!==t.id)continue;let Y=C.toward[0]===(B?"+":"-")?1:-1,X=C.toward[1]==="x",Q=t.stairs.find(({rect:[wt,Ht,st,gt]})=>{let[mt,yt]=[C.rect[0]+C.rect[2]/2,C.rect[1]+C.rect[3]/2];return wt<=mt&&mt<=wt+st&&Ht<=yt&&yt<=Ht+gt});if(!Q)continue;let[$,tt,xt,vt]=B?C.rect:Q.rect,[Dt,nt]=X?[$,xt]:[tt,vt],Mt=X?tt+vt*.84:$+xt*.84,Ot=t.rooms.filter(wt=>wt.kind==="under").map(wt=>wt.rect),H=X?0:1,J=Y>0?Math.min(Dt+nt,...Ot.map(wt=>wt[H])):Math.max(Dt,...Ot.map(wt=>wt[H]+wt[H+2])),[_t,Nt]=Y>0?[Dt+1.6,J-.4]:[Dt+nt-1.6,J+.4],St=(wt,Ht=0)=>X?[wt,Mt+Ht]:[Mt+Ht,wt];a(...St(_t),...St(Nt),"bp-jamb");for(let wt of[.25,-.25])a(...St(Nt-Y*.45,wt),...St(Nt),"bp-jamb");l(...St(_t-Y*.75),.6,[B?"UP":"DN"])}let d=[],p=r("g",{class:"words"},n);for(let C of t.rooms){let B=y1(t,C.label??C.rect),[,,Y,X]=B,Q=!C.name||om(t,C),[$,tt]=[So(C,"width"),So(C,"depth")],xt=[[$," x ",tt]],vt=[[$," x"],[tt]],Dt=st=>Math.max(...st.map(gt=>gt.map(mt=>typeof mt=="string"?mt:mt.text).join("").length)),nt=st=>Math.min(.8,Y*.92/(Dt(st)*.54),X*.5/(st.length*1.2)),Mt=Q?[]:nt(vt)>nt(xt)+.01?vt:xt,Ot=Mt.length?nt(Mt):0,H=C.measured?.ceiling;if(H!==void 0&&Mt.length&&X>4){let st=C.measured.approximate?.includes("ceiling"),gt={text:`${st?"about ":""}${ar(H,!st)}`,measured:!0};Mt.length>1?Mt.push(["Ceiling"],[gt]):Mt.push(["Ceiling ",gt])}let J=Math.min(Ot,Y*.92/((Mt.length?Dt(Mt):1)*.54)),{lines:_t,size:Nt}=Mo(C.name,Y,X-Mt.length*J*1.2),St=r("g",{},p),wt=r("g",{class:"sizes"},p);Mt.forEach((st,gt)=>l(0,-(gt+.5)*J*1.2,J,st,"",0,wt));let Ht={text:C.name,lines:C.name?_t:[],size:Nt};d.push({room:C.id,rect:B,title:Ht,name:St,sizes:wt,sizesSize:J,sizesHeight:Mt.length*J*1.2})}Su.set(n,d);let f=am(t),u=[f,...c.map(C=>C.rect),...t.stairs.map(C=>C.rect)],_=Cc(t,e).flatMap(C=>C.at),g={left:Math.min(...u.map(C=>C[0])),right:Math.max(...u.map(C=>C[0]+C[2])),front:Math.min(...u.map(C=>C[1]),..._.map(([,C])=>C)),back:Math.max(...u.map(C=>C[1]+C[3]),..._.map(([,C])=>C))};n.dataset.house=[g.left,-g.back,g.right-g.left,g.back-g.front].join(" ");for(let C of["left","right","front","back"]){let B=C==="left"||C==="right",Y=C==="left"||C==="front"?-1:1,X=B?1:0,Q={from:f[X],to:f[X]+f[X+2]},$=[_1(t,C),B?x1(t,C):[]];Y<0&&$.push([{...Q,size:Eu(Q.to-Q.from)}]);for(let tt of $){if(!tt.length)continue;g[C]+=Y*v1;let xt=g[C],vt=(Dt,nt=0)=>B?[xt+nt,Dt]:[Dt,xt+nt];for(let{from:Dt,to:nt,size:Mt}of tt){a(...vt(Dt),...vt(nt),"bp-size");for(let H of[Dt,nt])a(...vt(H,-.3),...vt(H,.3),"bp-size"),a(...B?[xt-.17,H-.17,xt+.17,H+.17]:[H-.17,xt-.17,H+.17,xt+.17],"bp-jamb");let Ot=Math.min(.72,.72*(nt-Dt)*.96/M1(Mt.text,.72));Ot>=b1&&l(...B?vt((Dt+nt)/2,-.55):vt((Dt+nt)/2,.55),Ot,[Mt],"",B?-90:0)}}}let{measured:m,all:y}=g1(t),[M,b,w,T]=[Math.max(g.right+1,..._.map(([C])=>C+.8)),g.front,9.4,13.2];o([M,b,w,T],"bp-frame");let x=(C,B,Y,X="")=>l(M+.6,b+C,B,Y,`bp-start ${X}`);r("g",{class:"air",transform:`translate(${M+w/2} ${-(b+T+1)})`},p),x(12,Math.min(1.2,(w-1.2)/(t.name.length*.58)),[t.name],"bp-name"),a(M,b+11,M+w,b+11,"bp-thin"),x(10.1,.75,[{text:"Green: measured",measured:!0}]),x(9,.75,[{text:"~ Orange: estimated",measured:!1}]),x(7.9,.75,[`${m} of ${y} measured`]),a(M,b+7.1,M+w,b+7.1,"bp-thin");for(let[C,B]of[!0,!1].entries())o([M+.8+C*2.5,b+1.6,2.5,.35],B?"bp-ruler":"bp-thin");for(let C of[0,5])l(M+.8+C,b+.95,.6,[C?"5 ft":"0"]);let S=-(((i.structure.outside.site.faces??180)+180)%360),P=r("g",{transform:`translate(${M+2.4} ${-(b+4.6)}) rotate(${S})`});r("circle",{class:"bp-size",r:1.5},P),r("path",{class:"bp-ruler",d:"M0 -1.4L0.6 0.9L0 0.45L-0.6 0.9Z"},P),l(M+4.5,b+4.6,.75,["North"],"bp-start");let[I,U]=[g.left-1.1,M+w+.3],[z,k]=[g.front-.6,g.back+1.2];return n.setAttribute("class","blueprint"),n.setAttribute("viewBox",`${I} ${-k} ${U-I} ${k-z}`),n.setAttribute("role","group"),n.setAttribute("aria-label",`Floor plan, ${t.name}`),n}function cm(i,t,e,n,s){let r=Math.min(t-16,n-8),o=[{x:8,y:e+8,w:s.left-16,h:r-e-8},{x:8,y:s.bottom+8,w:i-16,h:r-s.bottom-8}].filter(a=>a.w>60&&a.h>60);return o.length?o:[{x:0,y:0,w:i,h:t}]}var um=[47,127,224],dm=[217,214,208],fm=[221,75,42],pm=`linear-gradient(to right, ${[um,dm,fm].map(i=>`rgb(${i.join(" ")})`).join(", ")})`;function S1(i){let t=i<0?um:fm,e=Math.min(1,Math.abs(i));return`rgb(${dm.map((n,s)=>Math.round(n+(t[s]-n)*e)).join(", ")})`}var w1=i=>{let t=[...i].sort((n,s)=>n-s),e=t.length>>1;return t.length%2?t[e]:(t[e-1]+t[e])/2},hm={"\xB0F":{rooms:5,outside:10},other:{rooms:3,outside:6}},lr=i=>i?.find(t=>t.name==="temperature");function mm(i,t){return[...t].some(([n,s])=>n!==Wn&&lr(s))?lr(t.get(Wn))?["rooms","outside"]:["rooms"]:[]}function gm(i,t,e){let{floors:n}=i.structure,s=lr(t.get(Wn)),r=n.flatMap(m=>m.rooms.flatMap(y=>{let M=lr(t.get(y.id)),b=M??lr(t.get(m.id));return y.kind==="room"&&b?[{room:y,from:M?y.id:m.id,name:M?y.name:m.name,read:b}]:[]})),o=new Map(r.map(m=>[m.from,m]));if(!o.size||e==="outside"&&!s)return;let a=w1([...o.values()].map(m=>m.read.value)),{unit:l,write:c}=[...o.values()][0].read,h=e==="rooms"?a:s.value,d=(l==="\xB0F"?hm["\xB0F"]:hm.other)[e],p=e==="rooms"?d:Math.ceil(Math.max(d,...[...o.values()].map(m=>Math.abs(m.read.value-h)))),f=(m,y,{value:M,text:b},w=m)=>({id:m,name:y,value:M,text:b,humidity:t.get(w)?.find(T=>T.name==="humidity")?.text,color:S1((M-h)/p),toRooms:Fc(M-a),toOutside:s&&Fc(M-s.value)}),u=Go(i.links??{},n,t).flatMap(({place:m,readings:y})=>{let M=lr(y);return M&&m.id!==Wn&&!o.has(m.id)?[{...f(m.id,m.name,M),floor:m.above}]:[]}),_=({room:m})=>m.rect[2]*m.rect[3],g=[...o.keys()].map(m=>r.filter(y=>y.from===m).reduce((y,M)=>_(M)>_(y)?M:y).room.id);return{mode:e,middle:e==="rooms"?{name:"Middle of rooms",text:c(a)}:{name:"Outside",text:s.text},ends:`${p}\xB0`,rooms:new Map(r.map(m=>[m.room.id,f(m.room.id,m.name,m.read,m.from)])),written:new Set(g),notes:new Map([...t,...r.filter(m=>g.includes(m.room.id)).map(m=>[m.room.id,t.get(m.from)])]),above:u.flatMap(m=>m.floor?[{...m,floor:m.floor}]:[]),list:[...[...o].map(([m,y])=>f(m,y.name,y.read)),...u].sort((m,y)=>y.value-m.value)}}var xm=new Map;function wo(i,t){let e=xm.get(t);if(!e){let s="numeric";e=new Intl.DateTimeFormat("en-US",{timeZone:t,year:s,month:s,day:s,hour:s,minute:s,hourCycle:"h23"}),xm.set(t,e)}let n=Object.fromEntries(e.formatToParts(i).map(s=>[s.type,Number(s.value)]));return{year:n.year,day:(Date.UTC(n.year,n.month-1,n.day)-Date.UTC(n.year,0,0))/864e5,minutes:n.hour*60+n.minute}}var cr=i=>Date.UTC(i.year,0,i.day,0,i.minutes);function _m(i,t){let e=cr(i);for(let n=0;n<2;n++)e+=cr(i)-cr(wo(new Date(e),t));return new Date(e)}var ym=i=>(Date.UTC(i+1,0,1)-Date.UTC(i,0,1))/864e5,ic=i=>new Date(cr(i)).toISOString().slice(5,10),vm=i=>new Date(cr(i)).toLocaleDateString("en-US",{timeZone:"UTC",month:"short",day:"numeric"}),Au=i=>new Date(cr(i)).toLocaleTimeString("en-US",{timeZone:"UTC",hour:"numeric",minute:"2-digit"});var To=["#7d3036","#54262b","#9c4a3a"],T1=[["01-01",{grass:"#a69c6d",trees:{amount:0,colors:To},shrubs:{amount:.4,colors:To}}],["03-10",{grass:"#8d9a5b",trees:{amount:.22,colors:["#a7b85e","#8ba04c","#c3cc7c"]},shrubs:{amount:.15,colors:["#93ab58","#7b9249","#b0c072"]}}],["04-10",{grass:"#729a4c",trees:{amount:.8,colors:["#82aa49","#668f3c","#a0c163"]},shrubs:{amount:.75,colors:["#7da24b","#5f8439","#9cbb63"]}}],["05-25",{grass:"#74955a",trees:{amount:1,colors:["#5f8a3c","#476d2e","#7ba34f"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#e6e9cf","#f6ece2","#fbf7ee"]}],["07-01",{grass:"#7c9160",trees:{amount:1,colors:["#557f38","#3f622b","#6f9549"]},shrubs:{amount:1,colors:["#5f7d3f","#47632f","#7b9650"]},blooms:["#f6ece2","#f0bfc6","#cf7488"]}],["08-25",{grass:"#8a9560",trees:{amount:1,colors:["#66823a","#4c652d","#88964a"]},shrubs:{amount:1,colors:["#66793c","#4d5f2f","#86904c"]},blooms:["#cf7488","#b9596c","#c79a80"]}],["10-08",{grass:"#84945a",trees:{amount:.9,colors:["#cf8a2f","#a8552a","#dcb045"]},shrubs:{amount:1,colors:["#96403a","#6b2c33","#bd6a3c"]},blooms:["#c79a80","#a98465","#b89a78"]}],["11-08",{grass:"#93945f",trees:{amount:.25,colors:["#a5662f","#7d4a2a","#b98a45"]},shrubs:{amount:.8,colors:To},blooms:["#a98465","#94745a","#a08a6c"]}],["12-01",{grass:"#a69c6d",trees:{amount:0,colors:To},shrubs:{amount:.5,colors:To}}]],bm=(i,t)=>t<0?{...i,day:(i.day+182-1)%365+1}:i;function Ru(i,t){let e=ic(bm(i,t));return T1.filter(([n])=>n<=e).at(-1)[1]}var Cu={Spring:115,Summer:196,Fall:293,Winter:15},Mm=(i,t,e)=>bm({year:t,day:Cu[i],minutes:0},e).day;var{PI:yi,sin:se,cos:ce,tan:oc,asin:ac,atan2:ur,acos:wm,sqrt:E1,abs:Pu,round:Tm,floor:A1}=Math,pe=yi/180,Ao=1e3*60*60*24,Em=2440588,Eo=2451545,R1=6378.14;function sc(i){return new Date((i+.5-Em)*Ao)}function Ro(i){return i.valueOf()/Ao-.5+Em-Eo}function C1(i){let t=2e3+i/365.2425,e;return t<1920?(e=t-1900,-2.79+e*(1.494119+e*(-.0598939+e*(.0061966-e*197e-6)))):t<1941?(e=t-1920,21.2+e*(.84493+e*(-.0761+e*.0020936))):t<1961?(e=t-1950,29.07+e*(.407+e*(-1/233+e/2547))):t<1986?(e=t-1975,45.45+e*(1.067+e*(-1/260-e/718))):t<2005?(e=t-2e3,63.86+e*(.3345+e*(-.060374+e*(.0017275+e*(651814e-9+e*2373599e-11))))):t<2050?(e=t-2e3,62.92+e*(.32217+e*.005589)):(e=(t-1820)/100,-20+32*e*e-.5628*(2150-t))}function _i(i){return i+C1(i)/86400}function Am(i,t,e){return(ur(se(i),ce(i)*se(t)-oc(e)*ce(t))/pe+540)%360}function Lu(i,t,e){return ac(se(t)*se(e)+ce(t)*ce(e)*ce(i))}function lc(i,t){return pe*(280.46061837+360.98564736629*i)-t}function Rm(i){return i<0&&(i=0),2967e-7/oc(i+.00312536/(i+.08901179))}function Fi(i){let t=i/36525,e=pe*(280.46646+t*(36000.76983+t*3032e-7)),n=pe*(357.52911+t*(35999.05029-t*1537e-7)),s=se(n),r=ce(n),o=pe*((1.914602-t*(.004817+t*14e-6))*s+(.019993-101e-6*t)*2*s*r+289e-6*s*(3-4*s*s)),a=pe*(125.04-1934.136*t),l=e+o-pe*(.00569+.00478*se(a)),c=pe*(23.439291-t*(.0130042+t*(16e-8-t*504e-9)))+pe*.00256*ce(a);return{ra:ur(ce(c)*se(l),ce(l)),dec:ac(se(c)*se(l)),lon:l}}function Cm(i,t,e){let n=pe*-e,s=pe*t,r=Ro(i),o=Fi(_i(r)),a=lc(r,n)-o.ra,l=Lu(a,s,o.dec);return{azimuth:Am(a,s,o.dec),altitude:(l+Rm(l))/pe}}var Sm=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];var P1=9e-4;function I1(i){return-2.076*E1(i)/60}function L1(i){return i-2*yi*Tm(i/(2*yi))}function Iu(i,t){for(let e=0;e<3;e++){let n=L1(lc(i,t)-Fi(_i(i)).ra);i-=n/(2*yi)}return i}function rc(i,t,e,n,s,r,o,a,l){let c=se(i),h=n<s;if(!((n-c)*(s-c)<=0))return NaN;let d=(c-se(a)*se(l))/(ce(a)*ce(l)),p=d<=-1?yi:d>=1?0:wm(d),f=r+(h?-p:p)/(2*yi),u=e-t;for(;;){let _=Fi(_i(f)),g=lc(f,o)-_.ra,m=ce(a)*ce(_.dec),y=se(a)*se(_.dec)+m*ce(g)-c;y<0===h?t=f:e=f;let M=y/(2*yi*m*se(g));if(f+M>t&&f+M<e&&Pu(M)<=Pu(u)/2){if(u=M,f+=M,Pu(M)<1e-5)return f}else if(u=(e-t)/2,f=t+u,e-t<1e-8)return f}}function Pm(i,t){let e=t*6e4;return A1((i.valueOf()+e)/Ao)*Ao-e}function N1(i,t,e){let n=e===void 0?i.valueOf():Pm(i,e)+Ao/2,s=P1+t/(2*yi);return Iu(Tm(Ro(n)-s)+s,t)}function Im(i,t,e,n=0,s){let r=pe*-e,o=pe*t,a=I1(n),l=N1(i,r,s),c=Fi(_i(l)).dec,h=ce(o-c),d=-ce(o+Fi(_i(l-.5)).dec),p=-ce(o+Fi(_i(l+.5)).dec),f=s===void 0?l-.5:Ro(Pm(i,s)),u=f+1,_=f<l-.5,g=u>l+.5,m=_?Iu(l-1,r):g?Iu(l+1,r):l,y=m===l?c:Fi(_i(m)).dec,M=ce(o-y),b={solarNoon:sc(l+Eo),nadir:sc((g&&m-.5<u?m:l)-.5+Eo)};for(let[w,T,x]of Sm){let S=(w+a)*pe,P=rc(S,l-.5,l,d,h,l,r,o,c),I=rc(S,l,l+.5,h,p,l,r,o,c);g&&!(P>=f)&&(P=rc(S,l+.5,m,p,M,m,r,o,y)),_&&!(I<u)&&(I=rc(S,m,l-.5,M,d,m,r,o,y)),b[T]=P>=f&&P<u?sc(P+Eo):null,b[x]=I>=f&&I<u?sc(I+Eo):null}if(b.sunrise===null&&b.sunset===null){let w=Lu(0,o,c),T=(Sm[0][0]+a)*pe;b.alwaysUp=w>T,b.alwaysDown=w<=T}return b}function D1(i){let t=pe*(125.04452-1934.136261*i),e=pe*(280.4665+36000.7698*i),n=pe*(218.3165+481267.8813*i),s=(-17.2*se(t)-1.32*se(2*e)-.23*se(2*n)+.21*se(2*t))/3600,r=(9.2*ce(t)+.57*ce(2*e)+.1*ce(2*n)-.09*ce(2*t))/3600,o=23.439291-i*(.0130042+i*(16e-8-i*504e-9));return{dpsi:s,eps:pe*(o+r)}}var ds=new Int32Array([0,0,1,0,6288774,-20905355,2,0,-1,0,1274027,-3699111,2,0,0,0,658314,-2955968,0,0,2,0,213618,-569925,0,1,0,0,-185116,48888,0,0,0,2,-114332,-3149,2,0,-2,0,58793,246158,2,-1,-1,0,57066,-152138,2,0,1,0,53322,-170733,2,-1,0,0,45758,-204586,0,1,-1,0,-40923,-129620,1,0,0,0,-34720,108743,0,1,1,0,-30383,104755,2,0,0,-2,15327,10321,0,0,1,2,-12528,0,0,0,1,-2,10980,79661,4,0,-1,0,10675,-34782,0,0,3,0,10034,-23210,4,0,-2,0,8548,-21636,2,1,-1,0,-7888,24208,2,1,0,0,-6766,30824,1,0,-1,0,-5163,-8379,1,1,0,0,4987,-16675,2,-1,1,0,4036,-12831,2,0,2,0,3994,-10445,4,0,0,0,3861,-11650,2,0,-3,0,3665,14403,0,1,-2,0,-2689,-7003,2,0,-1,2,-2602,0,2,-1,-2,0,2390,10056,1,0,1,0,-2348,6322,2,-2,0,0,2236,-9884,0,1,2,0,-2120,5751,0,2,0,0,-2069,0,2,-2,-1,0,2048,-4950,2,0,1,-2,-1773,4130,2,0,0,2,-1595,0,4,-1,-1,0,1215,-3958,0,0,2,2,-1110,0,3,0,-1,0,-892,3258,2,1,1,0,-810,2616,4,-1,-2,0,759,-1897,0,2,-1,0,-713,-2117,2,2,-1,0,-700,2354,2,1,-2,0,691,0,2,-1,0,-2,596,0,4,0,1,0,549,-1423,0,0,4,0,537,-1117,4,-1,0,0,520,-1571,1,0,-2,0,-487,-1739,2,1,0,-2,-399,0,0,0,2,-2,-381,-4421,1,1,1,0,351,0,3,0,-2,0,-340,0,4,0,-3,0,330,0,2,-1,2,0,327,0,0,2,1,0,-323,1165,1,1,-1,0,299,0,2,0,3,0,294,0,2,0,-1,-2,0,8752]),hr=new Int32Array([0,0,0,1,5128122,0,0,1,1,280602,0,0,1,-1,277693,2,0,0,-1,173237,2,0,-1,1,55413,2,0,-1,-1,46271,2,0,0,1,32573,0,0,2,1,17198,2,0,1,-1,9266,0,0,2,-1,8822,2,-1,0,-1,8216,2,0,-2,-1,4324,2,0,1,1,4200,2,1,0,-1,-3359,2,-1,-1,1,2463,2,-1,0,1,2211,2,-1,-1,-1,2065,0,1,-1,-1,-1870,4,0,-1,-1,1828,0,1,0,1,-1794,0,0,0,3,-1749,0,1,-1,1,-1565,1,0,0,1,-1491,0,1,1,1,-1475,0,1,1,-1,-1410,0,1,0,-1,-1344,1,0,0,-1,-1335,0,0,3,1,1107,4,0,0,-1,1021,4,0,-1,1,833,0,0,1,-3,777,4,0,-2,1,671,2,0,0,-3,607,2,0,2,-1,596,2,-1,1,-1,491,2,0,-2,1,-451,0,0,3,-1,439,2,0,2,1,422,2,0,-3,-1,421,2,1,-1,1,-366,2,1,0,1,-351,4,0,0,1,331,2,-1,1,1,315,2,-2,0,-1,302,0,0,1,3,-283,2,1,1,-1,-229,1,1,0,-1,223,1,1,0,1,223,0,1,-2,-1,-220,2,1,-1,-1,-220,1,0,1,1,-185,2,-1,-2,-1,181,0,1,2,1,-177,4,0,-2,-1,176,4,-1,-1,-1,166,1,0,1,-1,-164,4,0,1,-1,132,1,0,-1,-1,-119,4,-1,0,-1,115,2,-2,0,1,107]);function Lm(i){let t=i/36525,e=218.3164477+t*(481267.88123421+t*(-.0015786+t*(1/538841-t/65194e3))),n=297.8501921+t*(445267.1114034+t*(-.0018819+t*(1/545868-t/113065e3))),s=357.5291092+t*(35999.0502909+t*(-1536e-7+t/2449e4)),r=134.9633964+t*(477198.8675055+t*(.0087414+t*(1/69699-t/14712e3))),o=93.272095+t*(483202.0175233+t*(-.0036539+t*(-1/3526e3+t/86331e4))),a=119.75+131.849*t,l=53.09+479264.29*t,c=313.45+481266.484*t,h=1-t*(.002516+t*74e-7),d=pe*n,p=pe*s,f=pe*r,u=pe*o,_=0,g=0,m=0;for(let S=0;S<ds.length;S+=6){let P=ds[S+1],I=ds[S]*d+P*p+ds[S+2]*f+ds[S+3]*u,U=P===1||P===-1?h:P===2||P===-2?h*h:1;_+=ds[S+4]*U*se(I),g+=ds[S+5]*U*ce(I)}for(let S=0;S<hr.length;S+=5){let P=hr[S+1],I=hr[S]*d+P*p+hr[S+2]*f+hr[S+3]*u,U=P===1||P===-1?h:P===2||P===-2?h*h:1;m+=hr[S+4]*U*se(I)}let y=pe*a,M=pe*e;_+=3958*se(y)+1962*se(M-u)+318*se(pe*l),m+=-2235*se(M)+382*se(pe*c)+175*se(y-u)+175*se(y+u)+127*se(M-f)-115*se(M+f);let{dpsi:b,eps:w}=D1(t),T=pe*(e+_/1e6+b),x=pe*(m/1e6);return{ra:ur(se(T)*ce(w)-oc(x)*se(w),ce(T)),dec:ac(se(x)*ce(w)+ce(x)*se(w)*se(T)),dist:385000.56+g/1e3,lon:T}}function Nm(i,t,e){let n=pe*-e,s=pe*t,r=Ro(i),o=Lm(_i(r)),a=lc(r,n)-o.ra,l=Lu(a,s,o.dec),c=l-ac(R1/o.dist*ce(l)),h=ur(se(a),oc(s)*ce(o.dec)-se(o.dec)*ce(a));return{azimuth:Am(a,s,o.dec),altitude:(c+Rm(c))/pe,distance:o.dist,parallacticAngle:h/pe}}function Dm(i=new Date){let t=_i(Ro(i)),e=Fi(t),n=Lm(t),s=149598e3,r=wm(se(e.dec)*se(n.dec)+ce(e.dec)*ce(n.dec)*ce(e.ra-n.ra)),o=ur(s*se(r),n.dist-s*ce(r)),a=ur(ce(e.dec)*se(e.ra-n.ra),se(e.dec)*ce(n.dec)-ce(e.dec)*se(n.dec)*ce(e.ra-n.ra)),l=((n.lon-e.lon)/(2*yi)%1+1)%1,c=l<.5;return{fraction:(1+ce(o))/2,phase:l,angle:a/pe,waxing:c}}var{sin:si,cos:zn,PI:O1}=Math,fs=O1/180;function hc(i,t,e){let n=(i-e)*fs;return[-si(n)*zn(t*fs),si(t*fs),zn(n)*zn(t*fs)]}var uc=i=>i.faces??180;function U1(i,t){return(280.46061837+360.98564736629*(i.getTime()/864e5-10957.5)+t)%360*fs}function Om(i,{latitude:t,longitude:e},n){let s=Cm(i,t,e),r=Nm(i,t,e),o=U1(i,e),a=t*fs,l=[-si(o),zn(o),0],c=[-si(a)*zn(o),-si(a)*si(o),zn(a)],h=[zn(a)*zn(o),zn(a)*si(o),si(a)],d=(f,u)=>l.map((_,g)=>_*f+c[g]*u),p=n*fs;return{sun:{altitude:s.altitude,direction:hc(s.azimuth,s.altitude,n)},moon:{altitude:r.altitude,direction:hc(r.azimuth,r.altitude,n),lit:Dm(i).fraction},stars:[d(-zn(p),si(p)),h,d(si(p),zn(p))]}}function Um(i,{latitude:t,longitude:e},n){let{sunrise:s,sunset:r}=Im(i,t,e,0,n);return{rise:s,set:r}}var cc=[{sun:-16,zenith:[7,11,28],horizon:[24,33,58],ambient:1.05},{sun:-8,zenith:[17,28,62],horizon:[58,66,104],ambient:1.05},{sun:-3,zenith:[42,66,118],horizon:[196,132,112],ambient:1.15},{sun:2,zenith:[74,116,172],horizon:[240,184,132],ambient:1.4},{sun:12,zenith:[84,146,206],horizon:[206,222,232],ambient:1.9},{sun:35,zenith:[78,146,214],horizon:[204,228,243],ambient:2.1}],Nu=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],dr=(i,t,e)=>Math.min(1,Math.max(0,(i-t)/(e-t)));function Du({sun:i,moon:t}){let e=cc.findIndex(l=>l.sun>i.altitude),n=e<0?cc.length-1:Math.max(1,e),[s,r]=[cc[n-1],cc[n]],o=dr(i.altitude,s.sun,r.sun),a=i.altitude>-1;return{zenith:Nu(s.zenith,r.zenith,o),horizon:Nu(s.horizon,r.horizon,o),beam:a?Nu([255,138,66],[255,241,216],dr(i.altitude,0,18)):[158,184,232],power:a?3*dr(i.altitude,-1,14)**.7:1.7*t.lit*dr(t.altitude,0,12)*dr(i.altitude,-3,-9),from:a?i.direction:t.direction,ambient:s.ambient+(r.ambient-s.ambient)*o,stars:dr(i.altitude,-5,-13)}}var Ou=([i,t],[e,n,s,r],o=0)=>i>=e-o&&i<=e+s+o&&t>=n-o&&t<=n+r+o;function F1(i,t){let e=["inset","under","room","outdoor"];return i.rooms.filter(n=>Ou(t,n.rect)).sort((n,s)=>e.indexOf(n.kind)-e.indexOf(s.kind))[0]}var Uu=(i,t)=>i.rooms.some(e=>e.kind==="room"&&Ou(t,e.rect,i.wall));function B1({rect:[i,t,e,n]},[s,r]){let o=s-i<=i+e-s?[s-i,"left"]:[i+e-s,"right"],a=r-t<=t+n-r?[r-t,"front"]:[t+n-r,"back"],l=([c,h])=>`${ar(c*12)} from the ${h} wall`;return`About ${l(o)}, ${l(a)}`}function k1([i,t],e){let n=e.flatMap(s=>s.slice(1).map((r,o)=>[s[o],r]));return Math.min(...n.map(([[s,r],[o,a]])=>{let l=(o-s)**2+(a-r)**2,c=l?Math.max(0,Math.min(1,((i-s)*(o-s)+(t-r)*(a-r))/l)):0;return Math.hypot(s+c*(o-s)-i,r+c*(a-r)-t)}))}var z1=.75;function G1(i,t,e){let n=t.filter(s=>{if(s.floor!==i.id||s.outdoor||["wire","beam","picture"].includes(s.type))return!1;if(s.paths)return k1(e,s.paths)<=z1+(s.size?.width??0)/2;let{width:r,depth:o}=s.size??{};return!!r&&!!o&&ms(s)&&s.spots.some(([a,l])=>Ou(e,[a,l,r,o]))});return[...new Set(n.map(s=>s.name))]}function dc({structure:i,links:t},e,n){return[...i.floors].reverse().flatMap(s=>{let r=F1(s,n),o=Uu(s,n);return[...(o?(t?.readings?.places??[]).filter(l=>l.above===s.id):[]).map(l=>({id:l.id,name:l.name,room:"Space under the roof",things:[]})),{id:s.id,name:s.name,room:r?r.name||"Room without a name":o?"Inside a wall":"Nothing here",where:r&&B1(r,n),things:G1(s,e,n)}]})}function Fm(i){let[t,e,n,s]=i.rooms.filter(r=>r.kind==="room").reduce((r,o)=>o.rect[2]*o.rect[3]>r.rect[2]*r.rect[3]?o:r).rect;return[t+n/2,e+s/2]}function Bm(i,t){let e=new URL(i),n=t.map(s=>new URL(s.url,e)).filter(s=>s.origin===e.origin&&s.pathname===e.pathname);return n.some(s=>s.href===e.href)?void 0:n[0]?.href}function km(i,t,e){let n="house-twin-reloaded-for";return new URLSearchParams(e.search).has("edit")||t.getItem(n)===i?!1:(t.setItem(n,i),e.reload(),!0)}function zm(i){let t=i;if(!t||typeof t!="object")throw new Error('House Twin: add the house data under "house".');let{outside:e,floors:n}=t.structure??{};if(!e||!Array.isArray(e.openings))throw new Error('House Twin: "house.structure.outside" is missing or incomplete.');if(!Array.isArray(n)||!n.length)throw new Error('House Twin: "house.structure.floors" needs at least one floor.');if(!Array.isArray(t.items))throw new Error('House Twin: "house.items" is missing.');for(let s of n){if(!s.name||!Array.isArray(s.rooms)||!s.rooms.length)throw new Error("House Twin: every floor needs a name and rooms.");for(let r of s.rooms)if(!Array.isArray(r.rect)||r.rect.length!==4||!r.rect.every(Number.isFinite))throw new Error(`House Twin: room "${r.id}" needs a rect of four numbers.`)}return t}var Gm={scale:1,x:0,y:0},mc=6,V1=8,Co=(i,t,e)=>Math.min(e,Math.max(t,i));function H1({scale:i,x:t,y:e},n,s){let r=Co(i,1,mc),o=Math.min(1,(r-1)*4)*.3;return{scale:r,x:Co(t,n*(1-r-o),n*o),y:Co(e,s*(1-r-o),s*o)}}function W1(i,t){let e=r=>Math.min(r.w/i.w,r.h/i.h),n=t.reduce((r,o)=>e(o)>e(r)?o:r),s=Co(e(n),1,mc);return{scale:s,x:n.x+n.w/2-(i.x+i.w/2)*s,y:n.y+n.h/2-(i.y+i.h/2)*s}}function Fu(i,t,e,n){let s=Co(i.scale*t,1,mc),r=s/i.scale;return{scale:s,x:e-(e-i.x)*r,y:n-(n-i.y)*r}}var fc=class{constructor(t,e,n,s){this.host=t;this.plan=e;this.free=n;this.scaled=s;let r=document.createElement("div");r.className="zoom",r.setAttribute("role","group"),r.setAttribute("aria-label","Zoom");let o=(l,c,h)=>{let d=document.createElement("button");return d.type="button",d.textContent=l,d.setAttribute("aria-label",c),d.addEventListener("click",()=>this.change(Fu(this.frame,h,t.clientWidth/2,t.clientHeight/2))),r.append(d),d};this.closer=o("+","Zoom in",1.6),this.farther=o("\u2212","Zoom out",1/1.6),t.append(r);let{signal:a}=this.off;t.addEventListener("pointerdown",this.down,{signal:a}),t.addEventListener("pointermove",this.move,{signal:a});for(let l of["pointerup","pointercancel"])t.addEventListener(l,this.up,{signal:a});t.addEventListener("click",l=>this.dragged&&l.detail&&l.stopPropagation(),{signal:a,capture:!0}),t.addEventListener("wheel",this.wheel,{signal:a,passive:!1}),this.resize=new ResizeObserver(()=>this.home?this.reset():this.set(this.frame)),this.resize.observe(t)}host;plan;free;scaled;frame=Gm;home=!0;fingers=new Map;start={x:0,y:0};dragged=!1;off=new AbortController;resize;closer;farther;reset(){this.home=!0;let t=this.plan.dataset.house?.split(" ").map(Number);if(!t||this.host.clientWidth>=600||!this.host.clientHeight)return this.set(Gm);this.plan.style.transform="";let e=this.plan.getScreenCTM(),{left:n,top:s}=this.host.getBoundingClientRect(),[r,o,a,l]=t;this.set(W1({x:e.e+r*e.a-n,y:e.f+o*e.d-s,w:a*e.a,h:l*e.d},this.free()))}change(t){this.home=!1,this.set(t)}dispose(){this.off.abort(),this.resize.disconnect(),this.host.classList.remove("zoomed")}set(t){this.frame=H1(t,this.host.clientWidth,this.host.clientHeight);let{scale:e,x:n,y:s}=this.frame;this.plan.style.transform=e>1?`translate(${n}px, ${s}px) scale(${e})`:"",this.host.classList.toggle("zoomed",e>1),this.closer.disabled=e>=mc,this.farther.disabled=e<=1,this.scaled()}at(t){let e=this.host.getBoundingClientRect();return{x:t.clientX-e.left,y:t.clientY-e.top}}down=t=>{if(t.target.closest(".zoom"))return void(this.dragged=!1);t.button||(this.fingers.size||(this.dragged=!1,this.start=this.at(t)),this.fingers.set(t.pointerId,this.at(t)))};move=t=>{let e=this.fingers.get(t.pointerId);if(!e)return;let n=this.at(t),s=[...this.fingers].find(([o])=>o!==t.pointerId)?.[1];if(!this.dragged&&!s&&Math.hypot(n.x-this.start.x,n.y-this.start.y)<V1)return;(!this.dragged||!this.host.hasPointerCapture(t.pointerId))&&this.host.setPointerCapture(t.pointerId),this.dragged=!0,this.fingers.set(t.pointerId,n);let r=this.frame;if(s){let o=h=>({x:(h.x+s.x)/2,y:(h.y+s.y)/2}),a=h=>Math.max(1,Math.hypot(h.x-s.x,h.y-s.y)),[l,c]=[o(e),o(n)];r=Fu(r,a(n)/a(e),l.x,l.y),r={...r,x:r.x+c.x-l.x,y:r.y+c.y-l.y}}else r={...r,x:r.x+n.x-e.x,y:r.y+n.y-e.y};this.change(r)};up=t=>{this.fingers.delete(t.pointerId)};wheel=t=>{t.preventDefault();let{x:e,y:n}=this.at(t);this.change(Fu(this.frame,Math.exp(-t.deltaY*(t.deltaMode?.05:.0015)),e,n))}};var Vm={type:"change"},ku={type:"start"},Wm={type:"end"},gc=new Ai,Hm=new Fe,X1=Math.cos(70*Re.DEG2RAD),Ve=new N,mn=2*Math.PI,xe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bu=1e-6,xc=class extends so{constructor(t,e=null){super(t,e),this.state=xe.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ne,this._lastTargetPosition=new N,this._quat=new Ne().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jn,this._sphericalDelta=new jn,this._scale=1,this._panOffset=new N,this._rotateStart=new bt,this._rotateEnd=new bt,this._rotateDelta=new bt,this._panStart=new bt,this._panEnd=new bt,this._panDelta=new bt,this._dollyStart=new bt,this._dollyEnd=new bt,this._dollyDelta=new bt,this._dollyDirection=new N,this._mouse=new bt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Y1.bind(this),this._onPointerDown=q1.bind(this),this._onPointerUp=Z1.bind(this),this._onContextMenu=eM.bind(this),this._onMouseWheel=J1.bind(this),this._onKeyDown=j1.bind(this),this._onTouchStart=Q1.bind(this),this._onTouchMove=tM.bind(this),this._onMouseDown=$1.bind(this),this._onMouseMove=K1.bind(this),this._interceptControlDown=nM.bind(this),this._interceptControlUp=iM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=xe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Vm),this.update(),this.state=xe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ve.copy(e).sub(this.target),Ve.applyQuaternion(this._quat),this._spherical.setFromVector3(Ve),this.autoRotate&&this.state===xe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Ve.setFromSpherical(this._spherical),Ve.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ve),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Ve.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Ve.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gc.origin.copy(this.object.position),gc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gc.direction))<X1?this.object.lookAt(this.target):(Hm.setFromNormalAndCoplanarPoint(this.object.up,this.target),gc.intersectPlane(Hm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Bu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bu||this._lastTargetPosition.distanceToSquared(this.target)>Bu?(this.dispatchEvent(Vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ve.setFromMatrixColumn(e,0),Ve.multiplyScalar(-t),this._panOffset.add(Ve)}_panUp(t,e){this.screenSpacePanning===!0?Ve.setFromMatrixColumn(e,1):(Ve.setFromMatrixColumn(e,0),Ve.crossVectors(this.object.up,Ve)),Ve.multiplyScalar(t),this._panOffset.add(Ve)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ve.copy(s).sub(this.target);let r=Ve.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new bt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function q1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Y1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Z1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Wm),this.state=xe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Li.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=xe.DOLLY;break;case Li.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}break;case Li.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=xe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=xe.PAN}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(ku)}function K1(i){switch(this.state){case xe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case xe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case xe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function J1(i){this.enabled===!1||this.enableZoom===!1||this.state!==xe.NONE||(i.preventDefault(),this.dispatchEvent(ku),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Wm))}function j1(i){this.enabled!==!1&&this._handleKeyDown(i)}function Q1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ni.ROTATE:if(this.enableRotate===!1){this.state=xe.NONE;break}this._handleTouchStartRotate(i),this.state=xe.TOUCH_ROTATE;break;case Ni.PAN:if(this.enablePan===!1){this.state=xe.NONE;break}this._handleTouchStartPan(i),this.state=xe.TOUCH_PAN;break;default:this.state=xe.NONE}break;case 2:switch(this.touches.TWO){case Ni.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=xe.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=xe.TOUCH_DOLLY_ROTATE;break;default:this.state=xe.NONE}break;default:this.state=xe.NONE}this.state!==xe.NONE&&this.dispatchEvent(ku)}function tM(i){switch(this._trackPointer(i),this.state){case xe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case xe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case xe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case xe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=xe.NONE}}function eM(i){this.enabled!==!1&&i.preventDefault()}function nM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sM=22,fr=9;function Po(i,t){let{z:e,ceiling:n}=We(i,t);return{z:e+n+.2,high:Math.max(.8,t.outside.top-e-n-.8)}}function Xm(i){let t=i.floors.map(n=>({id:n.id,z:We(n,i).z})).sort((n,s)=>n.z-s.z),e=Math.max(0,t.findIndex(n=>n.z>=0));return new Map(t.map(({id:n},s)=>[n,(s-e)*sM]))}function zu(i,t,e){if(!i.paths)return i;let n=t.floors.map(o=>({id:o.id,z:We(o,t).z})).sort((o,a)=>a.z-o.z),s=n.find(o=>o.id===i.floor),r=([o,a,l])=>{let c=n.find(h=>s.z+l>=h.z-.01)??s;return[o,a,l+e.get(c.id)-e.get(s.id)]};return{...i,paths:i.paths.map(o=>o.map(r))}}function Bi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in d.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[u].length!==i[0].morphAttributes[u].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+u+'" morph attribute.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let u=0;u<f.count;++u)d.push(f.getX(u)+h);h+=i[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=qm(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][p]);let u=qm(f);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(u)}}}return l}function qm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?pn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,f=h.count;p<f;p++)for(let u=0;u<e;u++){let _=h.getComponent(p,u);a.setComponent(p+d,u,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var rM=new Float64Array(1),yE=new Int32Array(rM.buffer);function Ym(i,t){let e=i.posts.reduce((s,r)=>s+r[1],0)/i.posts.length,n=Math.atan2(i.wall_z-t,e);return{out:e,angle:n,reach:i.rafter.length*Math.cos(n),pitch:12*Math.tan(n)}}var Zm=i=>i.frame&&i.frame.posts.length>1&&i.frame.rafters.length>1?i.frame:void 0;function $m(i,t,e){let n=1+Math.abs(Math.round(i))%99991,s=()=>(n=n*16807%2147483647)/2147483647;s();let r=[],o=[],a=(d,p,f,u,_)=>{let g=d.clone().addScaledVector(p,f);if(r.push({from:d,to:g,thick:[u,u*.62]}),_<3&&o.push(g),!_)return;let m=_>3?4:3,y=s()*6.28;for(let M=0;M<m;M++){let b=y+M/m*6.28+s()*.6,w=M||_<4?.45+s()*.5:.1,T=p.clone().add(new N(Math.cos(b)*w,.1,Math.sin(b)*w));a(g,T.normalize(),f*(.66+s()*.16),u*.58,_-1)}};a(new N,new N(0,1,0),.62,.022*t,4);let l=e/Math.max(...o.map(d=>Math.hypot(d.x,d.z))),c=t/Math.max(...o.map(d=>d.y)),h=new Set(r.flatMap(d=>[d.from,d.to]));for(let d of h)d.set(d.x*l,d.y*c,d.z*l);return{limbs:r,twigs:o,rnd:s}}var oM={drain:"#ece8dc",water_line:"#b5713f",hot_water_line:"#c4563a",gas_line:"#54565a",duct:"#a7afb4",flue:"#c3c8ca"},_c=([i,t,e])=>new N(i,e,-t);function Gu({paths:i=[],size:t={}}){let{radius:e,width:n=.3,height:s=.3}=t;return i.flatMap(r=>r.slice(1).flatMap((o,a)=>{let[l,c]=[_c(r[a]),_c(o)],h=c.clone().sub(l),d=h.length();if(d<.01)return[];let p=new ue,f=l.clone().add(c).multiplyScalar(.5);if(e){p.makeRotationFromQuaternion(new Ne().setFromUnitVectors(new N(0,1,0),h.divideScalar(d)));let g=new qe(e,12,8).translate(c.x,c.y,c.z);return[new Ae(e,e,d,12).applyMatrix4(p.setPosition(f)),g]}let u=Math.abs(h.y)>.9*d,_=u?new De(n,d,n):new De(n,s,d);return u||p.lookAt(h,new N,new N(0,1,0)),[_.applyMatrix4(p.setPosition(f))]}))}function Km(i){let t=new ye;t.name=i.name;let e=new Qe({color:i.color??oM[i.type]??"#9aa1a5",roughness:.6});for(let n of Gu(i)){let s=new ie(n,e);s.castShadow=s.receiveShadow=!0,t.add(s)}return{root:t,materials:[e]}}function Vu({paths:i=[]},t){let e=i.flatMap(o=>o.slice(1).map((a,l)=>[_c(o[l]),_c(a)]));e.sort((o,a)=>a[0].distanceTo(a[1])-o[0].distanceTo(o[1]));let n=e.flatMap(([o,a])=>{let l=Math.max(2,Math.ceil(o.distanceTo(a)));return Array.from({length:l+1},(c,h)=>o.clone().lerp(a,h/l))}),[s,r]=e[0]??[new N,new N];return[s.clone().lerp(r,.5),...n].map(o=>o.setY(o.y+t))}var aM=(i,[t,e]=["#5d7f95","#33566b"])=>new jr({color:t,emissive:e,transparent:!0,opacity:i,depthWrite:!1,side:we}),lM=["#8b8b8b","#4c4c4c"],yc=class{constructor(t){this.house=t}house;markers=new ye;tags=[];heatTags=[];before=new Map;made=[];lifts;clear(){for(let[t,{material:e,visible:n}]of this.before)t.material=e,t.visible=n;this.before.clear(),this.markers.traverse(t=>t instanceof ie&&t.geometry.dispose()),this.markers.clear(),this.made.forEach(t=>t.dispose()),this.made=[],this.tags=[],this.heatTags=[]}show(t,e,n,s,r,o=!1){this.clear(),this.lifts=s;for(let f of t)f.updateMatrixWorld(!0);if(!e.length&&!r&&!o)return;r&&this.fillRooms(r,n);let a=e.filter(({item:f})=>!n||f.floor===n.id),l=new Map;for(let{item:f,color:u}of a)l.set(f.id,this.make(new Qe({color:u,emissive:u,emissiveIntensity:.55})));let[c,h]=[n?.24:s?.13:.15,.22].map(f=>this.make(aM(f,r&&lM))),d=new Map,p=(f,u,_)=>{let{item:g}=f.userData;g!==void 0&&(u=l.get(g)??u,_=l.has(g),_&&d.set(g,f)),f.name===Hu&&(u=h),(f instanceof ie||f instanceof Jn)&&(this.before.set(f,{material:f.material,visible:f.visible}),f instanceof Jn?f.visible=!1:f.material=u);for(let m of f.children)p(m,u,_)};for(let f of t)p(f,c,!1);for(let{item:f,color:u}of a){let _=d.get(f.id),g=f.paths&&_?Vu(f,this.zOf(f)):_?[this.anchor(_,f.type==="overhead_line"?f:void 0)]:this.mark(f,l.get(f.id));this.tags.push({id:f.id,name:ec(f).join(`
`),color:u,at:g[0],points:_?[...g,...fM(_)]:g})}}fillRooms(t,e){let{floors:n}=this.house.structure,s=([r,o,a,l],c,h,d,p=e?.9:.75)=>{let f=g=>this.make(new On({color:d.color,transparent:!0,opacity:g,depthWrite:!1,toneMapped:!1,side:we})),u=new ie(new Un(a,l).rotateX(-Math.PI/2),f(p));u.position.set(r+a/2,c+.06,-(o+l/2));let _=new ie(new De(a-.1,h,l-.1),f(e?.12:.2));return _.position.set(r+a/2,c+h/2,-(o+l/2)),this.markers.add(u,_),_.position.clone()};for(let r of e?[e]:n){let o=this.floorAt(r),{ceiling:a}=We(r,this.house.structure);for(let{id:l,rect:c}of r.rooms){let h=t.rooms.get(l);if(!h)continue;let d=s(c,o,a,h);t.written.has(l)&&this.heatTags.push({spot:h,at:d})}if(!e)for(let l of t.above.filter(c=>c.floor===r.id)){let{z:c,high:h}=Po(r,this.house.structure),d=r.rooms.filter(m=>m.kind==="room").sort((m,y)=>y.rect[2]*y.rect[3]-m.rect[2]*m.rect[3]),p=c+(this.lifts?this.lifts.get(r.id)+fr:0);for(let{rect:m}of d)s(m,p,h,l,this.lifts?void 0:.3);let[f,u,_,g]=d[0].rect;this.heatTags.unshift({spot:l,name:l.name,at:new N(f+_/2,p+h+2,-(u+g/2))})}}}zOf(t){return this.floorAt(this.house.structure.floors.find(e=>e.id===t.floor))}floorAt(t){return We(t,this.house.structure).z+(this.lifts?.get(t.id)??0)}make(t){return this.made.push(t),t}anchor(t,e){return e?new N(e.spots[0][0],e.size?.house_z??0,-e.spots[0][1]):new un().setFromObject(t).getCenter(new N)}mark(t,e){let n=this.house.structure.floors.find(g=>g.id===t.floor),{ceiling:s}=We(n,this.house.structure),r=this.zOf(t),{width:o,depth:a,height:l,bottom:c=0}=t.size??{},h=!t.outdoor&&o&&a&&l,d=uM[t.type],p=d?r+(t.size?.bottom??d.up):h?r+c+l/2:r+(t.type.startsWith("ceiling_")?s-1:s/2),f=En(t).map(([g,m])=>new N(g,p,-m)),u=this.make(e.clone());if(u.transparent=!0,u.depthTest=!1,t.paths){let g=new ie(Bi(Gu(t).map(m=>m.toNonIndexed())),u);return g.renderOrder=10,g.position.y=r,this.markers.add(g),Vu(t,r)}if(d){let g=n.rooms.find(m=>m.id===t.on).rect;for(let m of f){let y=this.plate(u,d.shapes());y.position.copy(m),y.scale.setScalar(1.35),y.rotation.y=dM([m.x,-m.z],g)?Math.PI/2:0,this.markers.add(y)}return f}let _=t.type==="ceiling_fan";for(let g of f){let m=new ie(_?cM():h?new De(o,l,a):new qe(.45,20,14),u);m.renderOrder=10,m.position.copy(g),this.markers.add(m)}return f}plate(t,{pale:e,dark:n}){let s=new ye,{w:r,h:o}=hM,a=new ie(new De(r,o,.1),t);return a.renderOrder=10,s.add(a),[["#fbf7ec",[new Un(r-.14,o-.14)]],["#d5cdb9",e],["#2b2a28",n]].forEach(([c,h],d)=>{let p=this.make(new On({color:c,transparent:!0,depthTest:!1})),f=Bi(h.flatMap(_=>[_,_.clone().rotateY(Math.PI)]).map((_,g)=>_.translate(0,0,g%2?-.051:.051))),u=new ie(f,p);u.renderOrder=11+d,s.add(u)}),s}};function cM(){let i=Array.from({length:4},(t,e)=>new De(.75,.08,.3).translate(.55,0,0).rotateY(e*Math.PI/2));return Bi([new Ae(.24,.24,.3,16),...i])}var hM={w:.7,h:1.1},Jm=[.22,-.22],uM={outlet:{up:1.4,shapes:()=>({pale:Jm.map(i=>new qs(.19,20).translate(0,i,0)),dark:Jm.flatMap(i=>[...[-.07,.07].map(t=>new Un(.04,.13).translate(t,i+.035,0)),new qs(.035,10).translate(0,i-.095,0)])})},switch:{up:4,shapes:()=>({pale:[new Un(.24,.5)],dark:[new Un(.09,.18).translate(0,.1,0)]})}};function dM([i,t],[e,n,s,r]){let o=(a,l,c)=>Math.min(Math.abs(a-l),Math.abs(a-c));return o(i,e,e+s)<o(t,n,n+r)}function fM(i){let t=[];return i.updateWorldMatrix(!0,!0),i.traverse(e=>{if(!(e instanceof ie))return;let n=e.geometry.getAttribute("position"),s=Math.max(1,Math.floor(n.count/60));for(let r=0;r<n.count;r+=s)t.push(new N().fromBufferAttribute(n,r).applyMatrix4(e.matrixWorld))}),t}var Hu="Ground and walks";var pM=new Set(["downspout","overhead_line","ceiling_light","string_lights"]),Qm=({storey:i,stays:t},e)=>e!==void 0&&i!==void 0&&(t?i>e:i>=e),jm={front:[0,-1],recess:[0,-1],recess_side:[-1,0],left:[-1,0],right:[1,0],back:[0,1]},t0=({wall:i},t)=>i!==void 0&&jm[i][0]*t[0]+jm[i][1]*t[1]>0;function e0(i,t,e){let n=new Map,s=new Map,r=L=>t.filter(D=>D.type===L);function o(L,D,F){let O=document.createElement("canvas");O.width=L[0],O.height=L[1],D(O.getContext("2d"),...L);let W=new di(O);return W.wrapS=W.wrapT=Ei,W.repeat.set(1/F[0],1/F[1]),W.colorSpace=ke,W.anisotropy=8,W}let a=7,l=()=>(a=a*16807%2147483647)/2147483647,c=o([512,512],(L,D,F)=>{L.fillStyle="#c3b19f",L.fillRect(0,0,D,F);let O=16,W=8,R=D/W,lt=F/O;for(let Z=0;Z<O;Z++){let q=Array.from({length:W},l);for(let et=-1;et<W;et++){let ut=q[(et+W)%W];L.fillStyle=`hsl(${9+ut*7} ${46+ut*10}% ${33+ut*10}%)`,L.fillRect(et*R+Z%2*R/2+2,Z*lt+2,R-4,lt-4)}}},[5.4,3.6]),h=o([256,256],(L,D,F)=>{L.fillStyle="#34353a",L.fillRect(0,0,D,F);for(let O=0;O<8;O++)for(let W=-1;W<8;W++){let R=25+l()*9;L.fillStyle=`hsl(225 5% ${R}%)`,L.fillRect((W+O%2/2)*32,O*32+3,31,29)}},[6,4]),d=o([128,128],(L,D,F)=>{L.fillStyle="#a2988a",L.fillRect(0,0,D,F),L.fillStyle="#7d7468";for(let O=0;O<4;O++)L.fillRect(O*32,0,2,F)},[1.6,1.6]),p=o([256,256],(L,D,F)=>{L.fillStyle="#3b3d40",L.fillRect(0,0,D,F),L.fillStyle="#2f3134",L.fillRect(0,0,D,3),L.fillStyle="#4a4c50",L.fillRect(0,3,D,2)},[10,10]),f=(L,D={})=>new Qe({color:L,roughness:.9,side:we,...D}),u={brick:f("#fff",{map:c}),shingle:f("#fff",{map:h}),rubber:f("#fff",{map:p,roughness:.75}),boards:f("#fff",{map:d}),white:f("#f3f1ea"),cream:f("#ece4cb"),storm:f("#25292b",{roughness:.5}),block:f("#c9d3d2",{roughness:.25}),infill:f("#f0d3bd",{map:c}),shrub:e.shrubs.colors.map(L=>f(L)),tree:e.trees.colors.map(L=>f(L)),blooms:e.blooms?.map(L=>f(L)),bark:f("#6d5f52"),tap:f("#cf7488"),fern:f("#55903a"),fernLight:f("#7db34e"),mulch:f("#4a372c"),awning:f("#4b433e",{roughness:.6}),pipe:f("#6b4334"),street:f("#6c6d6f"),pale:f("#d8d4c6"),found:f("#d9d8cc"),stone:f("#d3c7ab"),concrete:f("#a9aaa6"),iron:f("#17181a",{roughness:.5}),glass:f("#4a5f6e",{roughness:.12,metalness:.55}),black:f("#1d1e21",{roughness:.5}),door:f("#3c2a22",{roughness:.6}),grass:f(e.grass)},_=new ye,g,m=(L,D,F)=>{g={group:new ye,geos:new Map},g.group.name=D,g.group.userData=L,_.add(g.group),F();for(let[O,W]of g.geos){let R=new ie(Bi(W),O);R.castShadow=R.receiveShadow=!0,g.group.add(R),W.forEach(lt=>lt.dispose())}},y=(L,D)=>m({},L,D);function M(L,D,F){let O=L.index?L.toNonIndexed():L;F&&O.applyMatrix4(F),O.computeVertexNormals();let W=O.attributes.position,R=O.attributes.normal,lt=new Float32Array(W.count*2);for(let Z=0;Z<W.count;Z++){let q=new N().fromBufferAttribute(R,Z),et=new N().fromBufferAttribute(W,Z),ut=Math.abs(q.y)>.99?new N(1,0,0):new N(q.z,0,-q.x).normalize(),j=new N().crossVectors(q,ut);lt[Z*2]=et.dot(ut),lt[Z*2+1]=et.dot(j)}O.setAttribute("uv",new ln(lt,2)),g.geos.has(D)||g.geos.set(D,[]),g.geos.get(D).push(O)}let b=L=>{let D=i.ground;for(let F=1;F<D.length;F++)if(L<=D[F][0]){let[O,W]=D[F-1],[R,lt]=D[F];return W+(lt-W)*(Math.max(L,O)-O)/(R-O)}return D[D.length-1][1]},w=(L,D,F,O,W,R,lt,Z)=>{let q=new De(D-L,R-W,O-F);q.translate((L+D)/2,(W+R)/2,-(F+O)/2),M(q,lt,Z)},T=(L,...D)=>{let F=[];for(let W of D)for(let R=1;R<W.length-1;R++)for(let[lt,Z,q]of[W[0],W[R],W[R+1]])F.push(lt,q,-Z);let O=new Me;O.setAttribute("position",new ne(F,3)),M(O,L)},x=(L,D,F,O)=>{let W=new N(L[0],L[2],-L[1]),R=new N(D[0],D[2],-D[1]),lt=R.clone().sub(W),Z=new De(F,lt.length(),F);M(Z,O,new ue().compose(W.add(R).multiplyScalar(.5),new Ne().setFromUnitVectors(new N(0,1,0),lt.normalize()),new N(1,1,1)))},{W:S,T:P,recessX:I,hallY:U,back1:z,back2:k,top:C}=i,B=i.ground[i.ground.length-1][1],Y=-7,X=i.z2,Q=-.5;function $(L,D,F,O,W,R,lt,Z){let q=Math.max(R,...Z.map(ut=>ut.z1));Z.length&&lt>q&&(L==="x"?w(D,F,O,W,q,lt,u.brick):w(O,W,D,F,q,lt,u.brick),lt=q);let et=[...new Set([D,F,...Z.flatMap(ut=>[ut.a,ut.b])])].sort((ut,j)=>ut-j);for(let ut=0;ut<et.length-1;ut++){let j=et[ut],it=et[ut+1],E=(j+it)/2,v=R,V=(at,rt)=>rt-at>.001&&(L==="x"?w(j,it,O,W,at,rt,u.brick):w(O,W,j,it,at,rt,u.brick));for(let at of Z.filter(rt=>rt.a<E&&rt.b>E).sort((rt,Tt)=>rt.z0-Tt.z0))V(v,at.z0),v=at.z1;V(v,lt)}}let tt=(L,D)=>i.openings.filter(F=>F.wall===L&&F.level===D);for(let[L,D,F,O]of[["first",Q,X,z],["second",X,C,k]])m({storey:xr.indexOf(L)},"Brick walls",()=>{$("x",I-P,S+P,-P,0,D,F,tt("front",L)),$("y",0,U,I-P,I,D,F,tt("recess_side",L)),$("x",-P,I,U-P,U,D,F,tt("recess",L)),$("y",U,O,-P,0,D,F,tt("left",L)),$("y",0,O,S,S+P,D,F,tt("right",L)),$("x",-P,S+P,O,O+P,D,F,tt("back",L))});y("Foundation",()=>{w(I-P-.08,S+P+.08,-P-.08,0,Y,Q,u.found),w(I-P-.08,I,0,U,Y,Q,u.found),w(-P-.08,I,U-P-.08,U,Y,Q,u.found),w(-P-.08,0,U,z,Y,Q,u.found),w(S,S+P+.08,0,z,Y,Q,u.found),w(-P-.08,S+P+.08,z,z+P+.08,Y,Q,u.found)});let xt={front:0,recess:0,recess_side:-Math.PI/2,left:-Math.PI/2,right:Math.PI/2,back:Math.PI};for(let L of i.openings.filter(D=>D.wall in xt))m({storey:xr.indexOf(L.level),stays:!0,wall:L.wall},L.name,()=>{let D=L.b-L.a,F=L.z1-L.z0,O=(L.a+L.b)/2,W=xt[L.wall],R={front:[O,-P],recess:[O,U-P],recess_side:[I-P,O],left:[-P,O],right:[S+P,O],back:[O,(L.level==="second"?k:z)+P]}[L.wall],lt=new ue().makeRotationY(W).setPosition(R[0],L.z0,-R[1]),Z=(j,it,E,v,V,at,rt)=>w(j,it,E,v,V,at,rt,lt),q=D/2,et=u.glass.clone(),ut=u.block.clone();if(s.set(L.id,L.style==="glass_block"?ut:et),L.style==="glass_block"){Z(-q-.1,q+.1,-.03,.1,-2.1,0,u.infill),Z(-q-.1,q+.1,-.03,.1,F,F+1,u.infill),Z(-q-.25,q+.25,-.1,.3,-2.4,-2.1,u.white),Z(-q-.3,q+.3,-.05,.3,F+1,F+1.6,u.white),Z(-q,q,.15,.4,0,F,u.white);for(let j=0;j<5;j++)for(let it=0;it<5;it++)Z(-q+(j+.06)*D/5,-q+(j+.94)*D/5,.1,.2,(it+.06)*F/5,(it+.94)*F/5,ut)}else if(L.transom&&L.kind==="window"){let j=L.transom-L.z0,it=.28;Z(-q-.15,q+.15,-.18,.3,-.3,0,u.white),Z(-q-.25,q+.25,-.04,.3,F,F+.6,u.cream),Z(-q,-q+it,.1,.5,0,F,u.cream),Z(q-it,q,.1,.5,0,F,u.cream);for(let E of[0,j-it/2,F-it])Z(-q,q,.1,.5,E,E+it,u.cream);Z(-q,q,.3,.4,0,F,et)}else if(L.transom){let j=L.transom,it=.25,E=L.wall==="recess",v=j*(E?.52:.22);Z(-q-.25,q+.25,-.04,.3,F,F+.6,E?u.white:u.cream),Z(-q,-q+it,.05,.5,0,F,u.cream),Z(q-it,q,.05,.5,0,F,u.cream);for(let V of[j,F-it])Z(-q,q,.05,.5,V,V+it,u.cream);if(Z(-q,q,.3,.4,j,F,et),Z(-q+it,q-it,.2,.4,0,j,u.storm),Z(-q+it+.3,q-it-.3,.16,.22,v,j-.35,et),E)for(let V=0;V<4;V++)Z(-q+it+.3,q-it-.3,.16,.22,.35+V*.8,.95+V*.8,u.black);Z(-q-.15,q+.15,-.35,.5,E?-.7:i.frontPorch.floor_z,0,u.white),Z(q-it-.3,q-it-.18,.05,.3,3,3.5,u.stone)}else if(L.kind==="window"){Z(-q-.15,q+.15,-.18,.3,-.3,0,u.stone),Z(-q-.25,q+.25,-.04,.3,F,F+.55,u.white),L.panes&&Z(-.35,.35,.12,.5,0,F,u.white);let j=L.panes||Math.max(1,Math.round(D/3)),it=D/j;for(let E=0;E<j;E++){let v=-q+E*it,V=v+it,at=.2;Z(v,v+at,.2,.5,0,F,u.white),Z(V-at,V,.2,.5,0,F,u.white),Z(v,V,.2,.5,0,at,u.white),Z(v,V,.2,.5,F-at,F,u.white),Z(v,V,.22,.45,F/2-.08,F/2+.08,u.white),Z(v,V,.36,.42,0,F,et)}}else{let j=L.style==="nine_pane",it=j?u.black:u.door,E=j?u.black:u.white,v=F-.2,V=j?v*.42:v*.55;Z(-q,-q+.2,.1,.5,0,F,E),Z(q-.2,q,.1,.5,0,F,E),Z(-q,q,.1,.5,F-.2,F,E),Z(-q+.2,q-.2,.35,.5,0,v,it),Z(-q,q,0,.5,-.12,0,u.stone);let at=-q+.55,rt=q-.55;if(Z(at,rt,.32,.36,V,v-.4,et),j)for(let Tt=1;Tt<3;Tt++){let At=at+(rt-at)*Tt/3,dt=V+(v-.4-V)*Tt/3;Z(At-.04,At+.04,.28,.36,V,v-.4,it),Z(at,rt,.28,.36,dt-.04,dt+.04,it)}Z(q-.5,q-.38,.2,.35,v*.42,v*.42+.12,u.stone)}});function vt(L,D,F=2.8){let O=Math.max(1,Math.round(Math.hypot(D[0]-L[0],D[1]-L[1])/.5)),W=(R,lt)=>[R[0],R[1],R[2]+lt];x(W(L,F),W(D,F),.1,u.iron),x(W(L,.35),W(D,.35),.07,u.iron);for(let R=0;R<=O;R++){let lt=L.map((q,et)=>q+(D[et]-q)*R/O),Z=R%O===0;x(W(lt,Z?0:.35),W(lt,F),Z?.13:.055,u.iron)}}function Dt(L,D,F,O,W,R){for(let[lt,Z]of[[W,0],[0,R]]){let et=new ue().makeBasis(new N(lt,0,-Z),new N(0,1,0),new N(-Z,0,-lt)).setPosition(L,0,-D);for(let it of[0,.75])x([L+lt*it,D+Z*it,F],[L+lt*it,D+Z*it,O],.09,u.iron);let ut=Math.round((O-F)/.55),j=(O-F)/ut;for(let it=0;it<ut;it++){let E=new pi(.2,.03,4,14,Math.PI*1.6);E.rotateZ(it%2?Math.PI:0),E.translate(.75/2+(it%2?.12:-.12),F+(it+.5)*j,0),M(E,u.iron,et)}}}function nt(L,D,F,O,W,R,lt,Z,q=B){let et=(W-q)/(lt+1),ut=R/lt;for(let j=0;j<lt;j++){let it=F+O*j*ut,E=F+O*(j+1)*ut;w(L,D,Math.min(it,E),Math.max(it,E),q-.6,W-et*(j+1),Z)}}function Mt(L,D,F,O,W,R,lt,Z,q=0){let et=[L,F,W],ut=[D,F,W],j=[D-lt,O,R],it=[L+lt,O,R];if(q){let E=V=>[V[0],V[1],V[2]-q],v=[et,ut,j,it];T(Z,v,v.map(E),...v.map((V,at)=>[V,v[(at+1)%4],E(v[(at+1)%4]),E(V)]))}else T(Z,[et,ut,j,it],[et,it,[L,O,W]],[ut,j,[D,O,W]],[et,ut,[D,O,W],[L,O,W]])}{let L=i.frontPorch,[D,F,O,W]=L.rect,R=L.floor_z,lt=L.pier,[Z,q]=L.beam_z,et=L.pier_top_z+.3,[ut,j,it]=i.porchSteps,E=b(it);y("Front porch",()=>{w(D+.1,F-.1,O+.2,W-.1,Y,R-.35,u.pale),w(D+.05,F-.05,O+.05,W-.1,R-.35,R,u.pale),w(D,F,W-.1,W,R-.1,Q,u.brick);for(let v of[D,F-lt])w(v,v+lt,O-.02,O+lt,Y,L.pier_top_z,u.brick),w(v-.1,v+lt+.1,O-.12,O+lt+.1,L.pier_top_z,et,u.white);Dt(D+.4,O+.4,et,Z,1,1),Dt(F-.4,O+.4,et,Z,-1,1),vt([j,O+.5,R],[F-lt,O+.5,R]),vt([F-.4,O+lt,R],[F-.4,W-.2,R]),vt([D+.4,O+lt,R],[D+.4,W-.2,R])}),y("Front porch steps",()=>{nt(ut,j,O+.05,-1,R,O-it,L.steps_risers-1,u.pale,E);for(let v of[ut+.08,j-.08])vt([v,O,R],[v,it+.4,E+.4])}),m({storey:0},"Front porch roof",()=>{let V=L.roof_top_z;w(D+.1,F-.1,O+.1,O+1,Z,q,u.cream);for(let at of[D+.1,F-1])w(at,at+.9,O+1,W,Z,q,u.cream);w(D,F,O,W,Z+.25,Z+.4,u.cream),w(D-.6,F+.6,O-.6,W,q-.05,V-.15,u.cream),w(D-.6-.15,F+.6+.15,O-.6-.15,W,V-.15,V,u.cream),w(D-.6,F+.6,O-.6,W,V,V+.04,u.rubber)})}{let[L,D,F,O]=i.recessSteps,W=-.7,R=i.recessRisers-1,lt=1,Z=b(F);y("Steps to the left door",()=>{w(L,D,O-lt,O-.01,Y,W,u.concrete),nt(L,D,O-lt,-1,W,O-lt-F,R,u.concrete,Z),w(-P,I-P-.1,O-.1,O,Y,Q,u.brick);for(let q of[L-.15,D+.15-.25])vt([q,O-lt,W],[q,F,Z+.5])})}{let[L,D,F,O]=i.lawnSteps.rect,W=b(O),R=b(F);y("Steps up from the sidewalk",()=>{let lt=i.lawnSteps.risers-1;nt(L,D,O,-1,W+.08+(W-R)/lt,O-F,lt,u.concrete,R);let Z=L-.35;for(let[q,et]of[[O+.4,W],[(F+O)/2,(W+R)/2],[F,R]])x([Z,q,et-.3],[Z,q,et+3],.14,u.pipe);x([Z,O+.4,W+3],[Z,F,R+3],.14,u.pipe)})}{let[L,D,F,O]=i.sidePorch.rect,W=-.35,R=i.sideStepsStreet,lt=i.sideStepsYard,Z=D-.09;y("Side porch",()=>{w(L,Z,F,O,B,W,u.concrete),nt(L,Z,F,-1,W,R[3]-R[2],3,u.concrete),nt(L,Z,O,1,W,lt[3]-lt[2],3,u.concrete),vt([L+.2,F+.2,W],[L+.2,O-.2,W]),vt([L+.2,F,W],[L+.2,R[2],B+.3]),vt([L+.2,O,W],[L+.2,lt[3],B+.3]),Dt(L+.2,F+.2,W,i.sidePorch.roof_z,1,1),Dt(L+.2,O-.2,W,i.sidePorch.roof_z,1,-1)}),m({storey:0},"Side porch awning",()=>{let q=i.sidePorch.roof_z;w(L-.3,Z,F-.4,O+.4,q,q+.4,u.awning),T(u.awning,[[L-.4,F-.5,q+.4],[L-.4,O+.5,q+.4],[D,O+.5,q+1.3],[D,F-.5,q+1.3]],[[L-.4,F-.5,q+.4],[D,F-.5,q+1.3],[D,F-.5,q+.4]],[[L-.4,O+.5,q+.4],[D,O+.5,q+1.3],[D,O+.5,q+.4]])})}{let L=i.backPorch,D=z+P+.1,F=D+L.depth,[O,W]=L.beam_z,R=-P,lt=S+P,Z=Zm(L);y("Back porch",()=>{if(w(R,lt,D,F+.4,B,B+.2,u.concrete),Z)for(let[q,et]of Z.posts){let ut=Z.post/2,j=z+P+et;w(q-ut,q+ut,j-ut,j+ut,B,O,u.white)}else for(let q=0;q<L.posts;q++){let et=R+(lt-R-.4)*q/(L.posts-1);w(et,et+.4,F-.45,F-.05,B,O,u.white)}}),m({storey:0},"Back porch roof",()=>{if(Z){let{thick:j,high:it,length:E,sister:v=0}=Z.rafter,{out:V,angle:at}=Ym(Z,W),rt=[...Z.rafters,...Z.posts.map(kt=>kt[0])],[Tt,At]=[Math.min(...rt)-j/2,Math.max(...rt)+j/2],dt=z+P+V;w(Tt,At,dt-Z.post/2,dt+Z.post/2,O,W,u.white);let ft=new ue().makeTranslation(0,Z.wall_z,-(z+P)).multiply(new ue().makeRotationX(-at)),It=(kt,G,pt,Et,Lt,Ut,zt)=>w(kt,G,pt,Et,Lt,Ut,zt,ft);for(let kt of Z.rafters)It(kt-j/2,kt+j/2,0,E,0,it,u.white),v&&It(kt+j/2,kt+j*1.5,E-v,E,0,it,u.white);It(Tt,At+(v?j:0),0,E,it,it+.12,u.shingle);return}w(R,lt,F-.5,F,O,W,u.white);let q=1.2,et=(L.roof_high_z-W-.5)/L.depth,ut=W+.5-et*q;for(let j=0;j<=13;j++){let it=R+.1+(lt-R-.2)*j/13;x([it,D,L.roof_high_z-.4],[it,F+q,ut-.4],.17,u.white)}Mt(R-.3,lt+.3,F+q,D,ut,L.roof_high_z,0,u.shingle,.15)})}m({storey:0},"Kitchen roof",()=>{let L=i.kitchenRoof,D=k+P+.02,F=z+P+.6;Mt(-P,S+P,z+P,D,X,L.high_z-.1,0,u.brick),Mt(-P-.4,S+P+.4,F,D,L.low_z,L.high_z+.15,0,u.rubber,.2)});let Ot=-P,H=S+P,J=I-P,_t=-P,Nt=U-P,St=k+P,wt=(L,D,F,O,W)=>{let R=q=>[[J-q,_t-q],[H+q,_t-q],[H+q,St+q],[Ot-q,St+q],[Ot-q,Nt-q],[J-q,Nt-q]].map(([et,ut])=>new bt(et,ut)),lt=new Zs(R(D));L!==null&&lt.holes.push(new Qi(R(L)));let Z=new Kr(lt,{depth:O-F,bevelEnabled:!1});Z.rotateX(-Math.PI/2),Z.translate(0,F,0),M(Z,W)};m({storey:1},"Main roof",()=>wt(null,.1,C,C+.12,u.rubber)),m({storey:1},"Box gutters",()=>{let L=i.roof.gutter_out;wt(0,.12,C-1.9,C-.75,u.cream),wt(0,.4,C-.95,C-.75,u.cream),wt(0,L-.15,C-.75,C-.55,u.cream),wt(L-.2,L,C-.75,C+.06,u.cream),wt(L-.1,L+.1,C-.06,C+.06,u.cream),wt(0,L-.2,C-.55,C-.5,u.rubber)}),m({storey:1},"Front cornice",()=>{let{z0:L,out:D,brackets:F}=i.cornice,O=_t,W=C-.7;w(J-.1,H+.1,O-.2,O,L,W,u.cream),w(J-.15,H+.15,O-.35,O,L,L+.25,u.cream),w(J-.35,H+.35,O-D+.25,O,W,W+.3,u.cream),w(J-.5,H+.5,O-D,O,W+.3,C+.14,u.cream);let R=.5,lt=Z=>J+.15+(H-J-.3-R)*Z/(F-1);for(let Z=0;Z<F;Z++)if(w(lt(Z),lt(Z)+R,O-1,O-.2,W-.5,W,u.cream),w(lt(Z)+.05,lt(Z)+R-.05,O-.6,O-.2,W-1.1,W-.5,u.cream),Z<F-1){let q=lt(Z)+R+.45,et=lt(Z+1)-.45,ut=L+.5,j=W-.3,it=O-.28;w(q,et,it,O,ut,ut+.1,u.cream),w(q,et,it,O,j-.1,j,u.cream),w(q,q+.1,it,O,ut,j,u.cream),w(et-.1,et,it,O,ut,j,u.cream)}});for(let L of i.chimneys)m({storey:1},L.name,()=>{let[D,F,O,W]=L.rect,R=L.top;w(D,F,O,W,C,R,u.brick),w(D-.15,F+.15,O-.15,W+.15,R-.8,R-.4,u.brick),w(D-.2,F+.2,O-.2,W+.2,R,R+.3,u.stone);let lt=new Ae(.38,.42,1,16);lt.translate((D+F)/2,R+.8,-(O+W)/2),M(lt,u.found)});let Ht=(L,D,F,O,W,R,lt)=>{let Z=new Js("#fff",0,R,Re.degToRad(W),.7,1);Z.position.set(D[0],D[2],-D[1]),Z.target.position.set(F[0],F[2],-F[1]),Z.castShadow=lt,lt&&(Z.shadow.mapSize.set(512,512),Z.shadow.camera.near=.3,Z.shadow.bias=-.002,Z.shadow.normalBias=.05),g.group.add(Z,Z.target),L.lights.push({light:Z,power:O})},st=(L,[D,F,O],W)=>{let R=new qe(W,10,8);R.translate(D,O,-F),M(R,L.glass)},gt={downspout:{needs:["width","top"],spots:1,draw:([[L,D]],F)=>{let O=F.width/2,W=b(D);w(L-O,L+O,D-O,D+O,W-.4,F.top,u.white);for(let R of[F.top-.8,(F.top+W)/2,W+1])w(L-O-.03,L+O+.05,D-O-.03,D+O+.03,R,R+.12,u.white)}},overhead_line:{needs:["width","house_z","street_z","down_to"],spots:2,draw:([[L,D],[F,O]],W)=>{let lt=L-.15,Z=q=>[lt+(F-lt)*q,D+(O-D)*q,W.house_z+(W.street_z-W.house_z)*q-3.2*q*(1-q)];for(let q=0;q<16;q++)x(Z(q/16),Z((q+1)/16),W.width,u.black);w(L-.2,L,D-.08,D+.08,W.house_z-.15,W.house_z+.15,u.stone),w(L-.06-W.width,L,D-W.width,D+W.width,W.down_to,W.house_z,u.stone)}},utility_box:{needs:["width","depth","bottom","top"],spots:1,draw:([[L,D]],F)=>{let O=F.width/2,W=L-F.depth;w(W,L,D-O,D+O,F.bottom,F.top,u.stone),w(W-.04,W,D-O+.08,D+O-.08,F.bottom+.08,F.top-.08,u.pale),w(W-.1,W,D-.06,D+.06,F.bottom+.15,F.bottom+.4,u.iron)}},faucet:{needs:["bottom"],spots:1,draw:([[L,D]],F,{style:O})=>{let W=O==="faces_back",R=(V,at,rt)=>W?[L+at,D+V,rt]:[L-V,D+at,rt],lt=F.bottom,[Z,q]=R(0,-.16,0),[et,ut]=R(.05,.16,0);w(Math.min(Z,et),Math.max(Z,et),Math.min(q,ut),Math.max(q,ut),lt-.02,lt+.3,u.stone),x(R(0,0,lt+.15),R(.4,0,lt+.15),.1,u.pipe),x(R(.38,0,lt+.18),R(.46,0,lt-.1),.1,u.pipe),x(R(.25,0,lt+.15),R(.25,0,lt+.38),.05,u.pipe);let j=new pi(.12,.03,6,14),[it,E,v]=R(.25,0,lt+.38);j.rotateX(Math.PI/2),j.translate(it,v,-E),M(j,u.tap)}},spotlight:{needs:[],spots:1,draw:(L,D,{aim:F},O)=>{let W=Re.degToRad(F?.turn??0),R=Re.degToRad(F?.up??50),lt=[Math.sin(W)*Math.cos(R),Math.cos(W)*Math.cos(R),Math.sin(R)],Z=O();for(let[q,et]of L){let ut=b(et)+.55,j=it=>[q+lt[0]*it,et+lt[1]*it,ut+lt[2]*it];x([q,et,ut-.8],[q,et,ut],.07,u.iron),x(j(-.22),j(.2),.34,u.iron),x(j(.2),j(.24),.28,Z.glass),Ht(Z,j(.3),j(10),45,36,40,!0)}}},ceiling_light:{needs:["top"],spots:1,draw:(L,{top:D},{style:F,hang:O=.8},W)=>{let R=W();for(let[lt,Z]of L){let q=D-.3;if(F==="schoolhouse"){let ut=D-O;q=ut-.48;let j=(it,E,v)=>{let V=new ji(it.map(([rt,Tt])=>new bt(rt,Tt))),at=new Jr(V.getPoints(20),32);at.translate(lt,E,-Z),M(at,v)};j([[.02,0],[.24,-.02],[.18,-.1],[0,-.13]],D,u.iron),x([lt,Z,ut],[lt,Z,D],.05,u.iron),j([[.02,.18],[.14,.13],[.2,.02],[.2,-.07]],ut,u.iron),j([[.18,-.02],[.19,-.1],[.37,-.24],[.47,-.46],[.38,-.7],[.18,-.83],[0,-.86]],ut,R.glass)}else w(lt-.3,lt+.3,Z-.3,Z+.3,D-.1,D,u.iron),st(R,[lt,Z,q],.28);let et=new js("#fff",0,26,1);et.position.set(lt,q,-Z),et.castShadow=!0,et.shadow.mapSize.set(512,512),et.shadow.camera.near=.62,et.shadow.bias=-.002,et.shadow.normalBias=.05,g.group.add(et),R.lights.push({light:et,power:9})}}},string_lights:{needs:["top","bottom"],spots:2,draw:(L,{top:D,bottom:F},O,W)=>{let R=W(),[lt,Z]=[L[0][1],L[L.length-1][1]],q=([E,v])=>[E,v,Z===lt?D:D+(F-D)*(v-lt)/(Z-lt)];for(let E=1;E<L.length;E++){let[v,V]=[L[E-1],L[E]],at=Math.max(1,Math.round(Math.hypot(V[0]-v[0],V[1]-v[1])/2));x(q(v),q(V),.04,u.black);for(let rt=0;rt<at;rt++){let[Tt,At,dt]=q([v[0]+(V[0]-v[0])*(rt+.5)/at,v[1]+(V[1]-v[1])*(rt+.5)/at]);st(R,[Tt,At,dt-.16],.12)}}let et=E=>(Math.min(...L.map(v=>v[E]))+Math.max(...L.map(v=>v[E])))/2,[ut,j,it]=q([et(0),et(1)]);Ht(R,[ut,j,it-.3],[ut,j,it-5],14,82,26,!1)}}},mt=L=>{let D=gt[L.type];return!!D&&L.spots.length>=D.spots&&D.needs.every(F=>Number.isFinite(L.size?.[F]))};for(let L of t.filter(mt))m({item:L.id,...pM.has(L.type)&&{storey:0}},L.name,()=>{let D=()=>{let F={glass:f("#e9e4d6",{roughness:.4}),lights:[]};return n.set(L.id,F),F};gt[L.type].draw(L.spots,L.size??{},L,D)});let yt=r("overhead_line").find(mt);yt&&m({storey:0},"Cable along the street",()=>{let L=yt.spots[1][1],D=yt.size.street_z;x([-70,L,D],[85,L,D],.06,u.black)}),y(Hu,()=>{let L=i.ground.map(ut=>ut[0]),D=(ut,j,it,E,v,V)=>{let at=[it,...L.filter(rt=>rt>it&&rt<E),E];for(let rt=1;rt<at.length;rt++){let Tt=at[rt-1],At=at[rt],dt=b(Tt)+v,ft=b(At)+v;T(V,[[ut,Tt,dt],[j,Tt,dt],[j,At,ft],[ut,At,ft]])}},{street:F,curb:O,walkX:W,walkY:R}=i.site,[lt,Z,q,et]=i.lawnSteps.rect;D(-600,600,-900,F[0],0,u.grass),D(-600,600,F[0],F[1],0,u.street),D(-600,600,F[1],0,-.02,u.grass),D(-600,I,0,U,-.02,u.grass),D(-600,0,U,z,-.02,u.grass),D(i.W,600,0,z,-.02,u.grass),D(-600,600,z,900,-.02,u.grass),D(-600,600,O,q,.03,u.concrete);for(let{spots:ut,size:j}of r("bed"))for(let[it,E]of ut)D(it,it+(j?.width??0),E,E+(j?.depth??0),.05,u.mulch);D(lt,Z,et,R,.04,u.concrete),D(W,i.porchSteps[1]+.3,R,i.frontPorch.rect[2],.04,u.concrete),D(W,I-P,i.frontPorch.rect[2],U,.04,u.concrete),D(W,Ot,U,z+10,.04,u.concrete)});let Pt=[[0,0],[.16,.1],[.34,.16],[.26,.34],[.46,.5],[.3,.6],[.34,.84],[.14,.82],[0,1.08],[-.14,.82],[-.34,.84],[-.3,.6],[-.46,.5],[-.26,.34],[-.34,.16],[-.16,.1]];for(let{px:L,py:D,dims:F}of r("hydrangea").flatMap(O=>O.spots.map(([W,R])=>({px:W,py:R,dims:O.size}))))y("Hydrangea",()=>{let O=b(D),W=.92+l()*.16,R=(F?.radius??1.5)*W,lt=(F?.height??3)*W,Z=[[],[],[]],q=new N(0,1,0);if(e.shrubs.amount>.7){let ut=new qe(1,12,8);ut.scale(R*.74,lt*.4,R*.74),ut.translate(L,O+lt*.47,-D),M(ut,u.shrub[1])}let et=(ut,j,it)=>{let E=Math.sqrt(1-ut*ut);return new N(Math.cos(j)*E*R*it,lt*.5+ut*lt*.46*it,Math.sin(j)*E*R*it)};for(let ut=0;ut<22;ut++){let j=et(.1+.85*(ut+.5)/22,ut*2.39996,.92);x([L+j.x*.12,D-j.z*.12,O],[L+j.x,D-j.z,O+j.y],.05,u.bark)}for(let ut=0;ut<150;ut++){let j=l()<e.shrubs.amount,it=et(-.85+1.8*(ut+.5)/150,ut*2.39996+l()*.5,.8+l()*.2),E=it.clone().setY((it.y-lt*.5)*.7).normalize(),v=E.clone().addScaledVector(q,-.35-l()*.4).normalize(),V=new N().crossVectors(v,E).normalize(),at=.62+l()*.22;V.lengthSq()<.5&&V.set(1,0,0),j&&Z[ut%3].push(Pt.map(([rt,Tt])=>{let At=it.clone().addScaledVector(V,rt*at).addScaledVector(v,(Tt-.4)*at);return[L+At.x,D-At.z,O+At.y]}))}u.shrub.forEach((ut,j)=>{if(!Z[j].length)return;let it=E=>E.reduce((v,V)=>v.map((at,rt)=>at+V[rt]/E.length),[0,0,0]);T(ut,...Z[j].flatMap(E=>{let v=it(E);return E.map((V,at)=>[v,V,E[(at+1)%E.length]])}))});for(let ut=0;u.blooms&&ut<14;ut++){let j=et(.12+.86*(ut+.5)/14,ut*2.39996+l()*.4,1),it=j.clone().setY(0).multiplyScalar(.28).add(q).normalize(),[E,v]=[[u.blooms[1],u.blooms[0]],[u.blooms[2],u.blooms[1]],[u.blooms[1],u.blooms[1]]][ut%3],V=new ue().compose(new N(L+j.x,O+j.y-.1,-D+j.z),new Ne().setFromUnitVectors(q,it),new N(1,1,1)),at=new Ae(.12,.2,.42,8);at.translate(0,.33,0),M(at,E,V);let rt=new Hr(.12,.36,8);rt.translate(0,.72,0),M(rt,v,V)}});for(let{spots:L,size:D}of r("tree"))for(let[F,O]of L)y("Tree",()=>{let W=new N(F,b(O)-.3,-O),R=new N(0,1,0),lt=[[],[],[]],{limbs:Z,twigs:q,rnd:et}=$m(F*131+O*977,D?.height??40,D?.radius??14);for(let{from:j,to:it,thick:E}of Z){let v=it.clone().sub(j),V=new Ae(E[1],E[0],v.length()*1.02,E[0]>.3?9:4,1,!0),at=new Ne().setFromUnitVectors(R,v.normalize());M(V,u.bark,new ue().compose(j.clone().lerp(it,.5).add(W),at,new N(1,1,1)))}let ut=()=>et()*2-1;for(let j of q)for(let it=0;it<30;it++){let E=new N(ut(),ut()*.7,ut()).multiplyScalar(2.6).add(j).add(W),v=new N(ut(),ut()*.5,ut()).setLength(.55+et()*.35),V=new N(ut(),ut()*.5,ut()).cross(v).setLength(.4+et()*.2),at=Math.floor(et()*3);et()>=e.trees.amount||lt[at].push([v,V,v.clone().negate(),V.clone().negate()].map(rt=>[E.x+rt.x,-(E.z+rt.z),E.y+rt.y]))}lt.forEach((j,it)=>j.length&&T(u.tree[it],...j))});for(let{fx:L,fy:D,hang:F,dims:O}of r("hanging_fern").flatMap(W=>W.spots.map(([R,lt])=>({fx:R,fy:lt,hang:W.hang??2,dims:W.size}))))m({storey:0},"Hanging fern",()=>{let W=i.frontPorch.beam_z[0],R=W-F,lt=O?.radius??1.2,Z=[[],[]],q=R+1.2,et=Math.round((W-q)/.13);for(let j=0;j<et;j++){let it=new pi(.055,.017,4,8);it.scale(.75,1.5,1),j%2&&it.rotateY(Math.PI/2),it.translate(L,W-(j+.5)*(W-q)/et,-D),M(it,u.iron)}for(let j=0;j<3;j++){let it=j*2.094;x([L,D,q],[L+Math.cos(it)*.42,D+Math.sin(it)*.42,R],.025,u.iron)}let ut=new Ae(.46,.3,.5,14);ut.translate(L,R-.25,-D),M(ut,u.mulch);for(let j=0;j<140;j++){let it=(j+.5)/140,E=j*2.39996+l()*.3,v=lt*(.45+.6*Math.sqrt(it))*(.9+l()*.2),V=.75-.5*it+l()*.15,at=.35+1.15*it+l()*.3,rt=Math.cos(E),Tt=Math.sin(E),At=18,dt=.15+l()*.03,ft=It=>[L+rt*(.1+v*Math.sin(It*1.45)),D+Tt*(.1+v*Math.sin(It*1.45)),R+V*Math.sin(Math.min(1,It*2)*Math.PI/2)-at*It**2.2];for(let It=1;It<At;It++){let kt=It/At,G=ft(kt),pt=ft(kt+.8/At),Et=dt*Math.min(1,kt*5)*Math.sqrt(1.03-kt),Lt=ft(kt+.55/At);for(let Ut of[1,-1])Z[j%2].push([G,pt,[Lt[0]-Tt*Et*Ut,Lt[1]+rt*Et*Ut,Lt[2]-.03]])}}T(u.fern,...Z[0]),T(u.fernLight,...Z[1])});return{root:_,brick:u.brick,panes:s,lamps:n}}function Io(i){i.traverse(t=>{if((t instanceof Js||t instanceof js)&&t.dispose(),!(t instanceof ie||t instanceof Jn))return;t instanceof ie&&t.geometry.dispose();let e=t.material;e.map?.dispose(),e.dispose()})}var Wu={columns:({half:i,box:t,high:e,slab:n})=>{let s=(r,[o,a],l,c)=>{n(r,[o,a],l,c),n(r,[-a,-o],l,c)};s("wood",[t,i],[0,.12],[0,4.1]),n("wood",[-t,t],[0,.12],[e,4.1]),n("wood",[-t-.5,t+.5],[.12,.2],[e+.02,e+.2]),s("wood",[t,t+.1],[.12,.17],[0,e]),s("wood",[i-.38,i],[.12,.4],[0,.42]),s("wood",[i-.34,i-.04],[.12,.27],[.42,2.6]),s("wood",[i-.34,i-.04],[.12,.36],[2.6,3.4]),s("wood",[i-.34,i-.04],[.12,.48],[3.4,4.1]),n("wood",[-t-.1,t+.1],[.12,.17],[3.1,3.8]),n("wood",[-t,t],[.17,.2],[3.18,3.72]),n("wood",[-i-.08,i+.08],[0,.72],[4.1,4.38]),n("iron",[-i,i],[0,1.4],[0,.03])},tile:({half:i,box:t,high:e,slab:n})=>{let s=i-.5;for(let[r,o]of[[t,s],[-s,-t]])n("tile",[r,o],[0,.06],[0,3.4]);n("tile",[-t,t],[0,.06],[e,3.4]);for(let r of[1,-1]){let o=(a,l)=>r>0?[a,l]:[-l,-a];n("wood",o(s,i),[0,.28],[0,3.4]),n("wood",o(s-.03,i),[.28,.34],[0,.5]),n("iron",o(t-.16,t),[0,.1],[0,e])}n("iron",[-t,t],[0,.1],[e-.22,e]),n("wood",[-i,i],[0,.28],[3.4,3.9]),n("wood",[-i,i],[0,.4],[3.9,4.05]),n("wood",[-i,i],[0,.6],[4.05,4.2]),n("iron",[-i,i],[0,1.4],[0,.03])}};function n0(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d");t.fillStyle="#cfccc4",t.fillRect(0,0,128,128),t.fillStyle="#f7f6f2",t.fillRect(2,2,124,60),t.fillRect(-62,66,124,60),t.fillRect(66,66,124,60);let e=new di(i);return e.wrapS=e.wrapT=Ei,e.repeat.set(2,2),e.colorSpace=ke,e.anisotropy=8,e}var Ct=(i,t,e)=>new De(i,t,e),vi=(i,t)=>new Ae(i,i,t,28).rotateX(Math.PI/2),en=(i,t,e,n=16)=>new Ae(i,t,e,n);function mM(i,t,e){let[n,s]=[new N(...i),new N(...t)],r=s.clone().sub(n),o=new Ne().setFromUnitVectors(new N(0,1,0),r.clone().normalize()),a=n.add(s).multiplyScalar(.5);return en(e,e,r.length(),6).applyQuaternion(o).translate(a.x,a.y,a.z)}var Xu="#8a5530",i0={beam:({w:i,d:t,h:e,color:n="#f6f3ec",add:s,paint:r})=>s(Ct(i,e,t),r(n),0,e/2,0),rug:({w:i,d:t,h:e,color:n="#8e3a30",add:s,paint:r})=>{let o=(a,l,c)=>s(Ct(i-2*a,e,t-2*a),r(c,{roughness:1}),0,e/2+l,0);o(0,0,n),o(.35,.006,"#d9cba9"),o(.5,.012,"#2b2d3a"),o(1.05,.018,"#d9cba9"),o(1.15,.024,n)},table:({w:i,d:t,h:e,color:n=Xu,add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=Math.min(.24,i*.12);s(Ct(i,.12,t),o,0,e-.06,0),s(Ct(i-a*1.5,.3,t-a*1.5),o,0,e-.27,0);for(let l of[-1,1])for(let c of[-1,1])s(Ct(a,e-.12,a),o,l*(i/2-a),(e-.12)/2,c*(t/2-a))},chair:({w:i,d:t,h:e,color:n="#6b3d24",add:s,paint:r})=>{let o=r(n,{roughness:.6}),a=e*.48;s(Ct(i,.12,t),o,0,a,0);for(let l of[-1,1])s(Ct(.12,a,.12),o,l*(i/2-.1),a/2,t/2-.1),s(Ct(.12,e,.12),o,l*(i/2-.1),e/2,-t/2+.08);s(Ct(i,.32,.1),o,0,e-.16,-t/2+.08);for(let l=-2;l<=2;l++)s(Ct(.08,e-a-.3,.05),o,l*i/6.5,(e+a)/2-.12,-t/2+.08)},hutch:({w:i,d:t,h:e,color:n=Xu,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.25}),l=e*.4,c=-t*.12;s(Ct(i,l,t),o,0,l/2,0),s(Ct(i*1.04,.1,t*1.05),o,0,l,0),s(Ct(i*.94,e*.5,t*.72),o,0,l+e*.25,c),s(Ct(i*1.04,.16,t*.85),o,0,e*.91,c),s(Ct(i*.92,e*.05,.1),o,0,e*.94,c),s(vi(e*.05,.1).scale(3,1,1),o,0,e*.95,c);for(let h of[-1,1])s(Ct(i*.34,e*.4,.03),a,h*i*.225,l+e*.25,c+t*.36),s(Ct(i*.36,l*.55,.05),o,h*i*.24,l*.38,t/2),s(Ct(i*.4,l*.18,.05),o,h*i*.24,l*.84,t/2),s(Ct(.12,.06,.06),a,h*i*.24,l*.84,t/2+.04)},sideboard:({w:i,d:t,h:e,color:n=Xu,add:s,paint:r})=>{let o=r(n,{roughness:.55}),a=r("#2a211b",{roughness:.3}),l=e*.17;s(Ct(i*.96,e-l-.1,t*.94),o,0,(e+l)/2-.05,0),s(Ct(i,.1,t),o,0,e-.05,0);for(let c of[-1,1]){for(let h of[-1,1])s(en(.13,.08,l),o,c*(i/2-.2),l/2,h*(t/2-.2));s(Ct(i*.34,e*.42,.04),a,c*i*.23,e*.44,t*.47);for(let h of[-1,0,1])for(let d of[-1,1])s(Ct(.05,e*.44,.05).rotateZ(d*.5),o,c*i*.23+h*i*.1,e*.44,t*.48);s(Ct(i*.42,e*.13,.04),o,c*i*.23,e*.8,t*.48),s(vi(.05,.08),a,c*i*.23,e*.8,t*.5)}},tv:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#1b1c1f",{roughness:.5}),0,e/2,0),n(Ct(i-.08,e-.08,.02),s("#0b0d12",{roughness:.15}),0,e/2,t/2)},console:({w:i,d:t,h:e,color:n="#5c3420",add:s,paint:r})=>{let o=r(n,{roughness:.5}),a=e*.3,l=(e+a)/2;s(Ct(i,e-a,t),o,0,l,0);for(let c of[-1,1])for(let h of[-1,1])s(en(.09,.05,a),o,c*(i/2-.2),a/2,h*(t/2-.2));s(Ct(i*.32,(e-a)*.84,.03),r("#b39a6c"),-i*.31,l,t/2);for(let c of[-.4,-.31,-.22])s(Ct(.06,(e-a)*.84,.06),o,c*i,l,t/2);s(Ct(i*.54,(e-a)*.84,.03),r("#c9bda2"),i*.17,l,t/2),s(Ct(i*.48,(e-a)*.7,.04),r("#6d6a1e"),i*.17,l,t/2+.01)},plant:({w:i,d:t,h:e,color:n="#b07a5c",style:s,add:r,paint:o})=>{let a=Math.min(e*.38,i*.6),l=Math.min(i,t)*.28;r(en(l,l*.72,a),o(n),0,a/2,0),r(en(l*.9,l*.9,.02),o("#3a2c22"),0,a,0);let[c,h]=[o("#3f6b34",{side:we}),o("#5b8a45",{side:we})],d=s==="tall"?9:22;for(let p=0;p<d;p++){let f=p*2.4,u=s==="tall"?.18:.35+.65*(p*7%d)/d,_=(e-a)*(s==="tall"?.7+.3*(p*5%d)/d:.55),g=s==="tall"?.12:.24*Math.min(1,i),m=new qe(.5,6,5).scale(g,_,.04).translate(0,_/2,0);m.rotateX(u*1.1).translate(0,(e-a)*.45*(s==="tall"?0:1-u),u*i*.12).rotateY(f),r(m,p%3?c:h,0,a,0)}s!=="tall"&&r(en(.03,.05,(e-a)*.5,6),c,0,a+(e-a)*.25,0)},picture:({w:i,d:t,h:e,color:n="#3d2a1e",style:s,add:r,paint:o})=>{if(s==="sign"){r(Ct(i,e,t),o("#e8e2d6"),0,e/2,0),r(Ct(i*.86,e*.34,.01),o(n),0,e*.5,t/2);return}let a=Math.min(i,e)*.08;r(Ct(i,e,t),o(n,{roughness:.5}),0,e/2,0),r(Ct(i-2*a,e-2*a,.01),o("#efeade"),0,e/2,t/2),r(Ct(i*.55,e*.55,.01),o("#a79a80"),0,e/2,t/2+.005)},mirror:({w:i,d:t,h:e,color:n="#4a2a1c",style:s,add:r,paint:o})=>{let a=o(n,{roughness:.4}),l=o("#c3ced3",{roughness:.12,metalness:.35});s==="round"?(r(vi(i/2,t),a,0,e/2,0),r(vi(i/2-.16,.01),l,0,e/2,t/2+.005)):(r(Ct(i,e,t),a,0,e/2,0),r(Ct(i-.32,e-.32,.01),l,0,e/2,t/2+.005))},clock:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#2b2b2d");n(vi(i/2,t),s("#8b8f92",{metalness:.4}),0,e/2,0),n(vi(i/2-.06,.02),s("#f1efe8"),0,e/2,t/2),n(Ct(.04,e*.3,.02),r,0,e*.63,t/2+.02),n(Ct(i*.22,.05,.02),r,i*.1,e/2,t/2+.02)},table_radio:({w:i,d:t,h:e,color:n="#4a2c1c",add:s,paint:r})=>{s(Ct(i,e,t),r(n,{roughness:.4}),0,e/2,0),s(Ct(i*.9,e*.5,.02),r("#b49f77"),0,e*.64,t/2),s(Ct(i*.6,e*.18,.02),r("#e3cf9a"),0,e*.22,t/2);for(let o of[-.4,.4])s(vi(e*.08,.06),r("#251a14"),o*i,e*.22,t/2)},table_lamp:({w:i,h:t,color:e="#8d8474",style:n,add:s,paint:r,glass:o})=>{let a=r(e,{roughness:.4});if(n==="dome"){s(en(i*.2,i*.26,t*.06),a,0,t*.03,0),s(en(.03,.03,t*.75),r("#a58a4a",{metalness:.5}),0,t*.4,0),s(en(i*.09,i*.06,t*.3),a,0,t*.66,0),s(new qe(i/2,24,8,0,Math.PI*2,0,Math.PI/2).scale(1,t*.2/(i/2),1),a,0,t*.8,0),s(en(i*.44,i*.44,.02),o(0,t*.72,0,i*2.2),0,t*.79,0);return}s(new qe(i*.26,16,12).scale(1,t*.24/(i*.26),1),a,0,t*.24,0),s(en(.03,.03,t*.2),a,0,t*.5,0),s(en(i*.4,i/2,t*.46,24),o(0,t*.75,0,i*2.6),0,t*.77,0)},floor_lamp:({w:i,h:t,color:e="#3f2a1f",add:n,paint:s,glass:r})=>{let o=s(e);for(let a of[.3,2.4,4.5])n(mM([0,t*.74,0],[Math.cos(a)*i*.48,0,Math.sin(a)*i*.48],.045),o,0,0,0);n(en(i*.38,i*.4,t*.2,28),r(0,t*.88,0,i*2.4),0,t*.88,0)},ceiling_fan:({w:i,h:t,color:e="#5a3a2a",add:n,paint:s,glass:r})=>{let o=s("#a9a7a3",{roughness:.35,metalness:.5}),a=s(e);n(en(.2,.26,t*.2),o,0,t*.9,0),n(en(.06,.06,t*.3),o,0,t*.7,0),n(en(.4,.36,t*.24,24),o,0,t*.52,0);for(let l=0;l<5;l++){let c=i/2-.45;n(Ct(c,.03,.42).rotateX(.18).translate(.45+c/2,0,0).rotateY(l*Math.PI*2/5),a,0,t*.44,0)}n(new qe(.42,20,8,0,Math.PI*2,Math.PI/2,Math.PI/2).scale(1,.75,1),r(0,t*.15,0,1.9),0,t*.36,0)}};function s0({w:i,d:t,h:e,add:n,paint:s},r){let o=s("#f1f1ee",{roughness:.35}),a=s("#c9cccd",{roughness:.4});n(Ct(i,e*.86,t-.06),o,0,e*.43,-.03),n(Ct(i,e*.14,t*.18),a,0,e*.93,-t*.41),r?n(Ct(i*.72,.04,t*.6),a,0,e*.86+.02,t*.08):n(Ct(i*.7,e*.42,.06),a,0,e*.5,t/2-.03)}var r0={...i0,radio:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#8a4f2c",{roughness:.45}),a=s("#96592f",{roughness:.4}),l=t/2;n(Ct(i,e*.07,t),o,0,e*.035,0);let c=i*.14;n(Ct(i*.94,e*.93,t-c-.04),o,0,e*.535,-(c+.04)/2),n(Ct(i*.94-2*c,e*.93,c),o,0,e*.535,l-c/2-.04);for(let p of[-1,1])n(new Ae(c,c,e*.93,20),o,p*(i*.47-c),e*.535,l-c-.04);n(Ct(i*.6,e*.32,.04),a,0,e*.8,l-.03);let h=e*.82,d=i*.36;n(Ct(d,d,.03),r(0,h,l+.12,i*1.1),0,h,l),n(Ct(d*.86,d*.74,.03),s("#15161a",{roughness:.3}),0,h-d*.06,l+.015),n(new pi(d*.3,d*.015,6,28),s("#d8c9a0"),0,h-d*.06,l+.032);for(let p of[-.12,-.04,.04,.12])n(vi(i*.025,.08),s("#2c1a10"),p*i,e*.67,l);for(let p of[-1,1])n(Ct(i*.22,e*.46,.03),s("#8a7440"),p*i*.17,e*.36,l-.03);for(let p of[-.04,.04])n(Ct(i*.05,e*.5,.06),o,p*i,e*.36,l-.02)},scale:({w:i,d:t,h:e,add:n,paint:s,glass:r})=>{let o=s("#eeece6",{roughness:.3}),a=new Ae(i*.6,i*.68,e*.26,4).rotateY(Math.PI/4).scale(1,1,t/i);n(a,o,0,e*.13,0),n(Ct(i*.2,e*.07,.03),s("#8f9192",{metalness:.5}),0,e*.15,t*.46),n(Ct(i*.3,e*.1,t*.5),s("#3a3a3c"),0,e*.3,0),n(Ct(i*.92,e*.04,t),o,0,e*.35,0),n(Ct(i*.92,e*.28,t*.2),o,0,e*.5,-t*.32);let l=e*.2;n(new Ae(l,l,i,28).rotateZ(Math.PI/2),o,0,e-l,-t/2+l);let c=-t/2+2*l;n(Ct(i*.88,l*.62,.06),s("#a9a59b",{metalness:.4}),0,e-l*.85,c-.05),n(Ct(i*.82,l*.46,.06),r(0,e-l,c+.12,i*1.25),0,e-l*.85,c-.03),n(Ct(i*.13,l*.5,.05),s("#17171a"),0,e-l*.85,c-.01)},furnace:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#8f989d",{roughness:.5,metalness:.2}),0,e/2,0),n(Ct(i*.88,e*.44,.05),s("#7b858a",{roughness:.5}),0,e*.26,t/2),n(Ct(i*.88,e*.4,.05),s("#7b858a",{roughness:.5}),0,e*.74,t/2),n(Ct(i*.3,.12,.05),s("#23262a"),0,e*.44,t/2+.03)},panel:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e,t),s("#8b9196",{roughness:.5}),0,e/2,0),n(Ct(i*.82,e*.84,.04),s("#a2a8ac",{roughness:.5}),0,e/2,t/2),n(Ct(.05,.22,.05),s("#33373a"),i*.32,e/2,t/2+.03)},water_heater:({w:i,d:t,h:e,add:n,paint:s})=>{let r=Math.min(i,t)/2,o=(a,l)=>new Ae(a,a,l,24);n(o(r,e*.96),s("#e9e8e2",{roughness:.4}),0,e*.52,0),n(o(r*.94,e*.04),s("#55585b"),0,e*.02,0),n(Ct(r*.6,e*.09,.05),s("#6d7276"),0,e*.14,r-.03)},washer:i=>s0(i,!0),dryer:i=>s0(i,!1),toilet:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.3});n(Ct(i,e*.5,t*.28),r,0,e*.75,-t*.36),n(Ct(i*.5,e*.42,t*.55),r,0,e*.21,-t*.1),n(new Ae(i*.45,i*.3,e*.2,20).scale(1,1,t*.66/(i*.9)),r,0,e*.44,t*.15)},sink:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.3});n(Ct(i*.3,e*.78,t*.3),r,0,e*.39,-t*.12),n(Ct(i,e*.14,t),r,0,e*.85,0),n(Ct(i*.7,.02,t*.55),s("#c9ccca"),0,e*.92+.01,t*.08),n(Ct(.08,e*.08,t*.3),s("#9ea5a9",{metalness:.4,roughness:.4}),0,e*.96,-t*.3)},shower:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#eceae4",{roughness:.4}),o=s("#9ea5a9",{metalness:.4,roughness:.4});n(Ct(i,.3,t),r,0,.15,0),n(Ct(i*.88,.02,t*.88),s("#cfcdc6"),0,.31,0),n(Ct(.07,e-.3,.07),o,0,(e+.3)/2,-t/2+.06),n(Ct(.3,.1,.5),o,0,e-.05,-t/2+.3)},bathtub:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f3f2ee",{roughness:.25}),o=s("#9ea5a9",{metalness:.4,roughness:.4}),[a,l]=[.25,e*.25];n(Ct(i-2*a,l,t-2*a),r,0,l/2,0);for(let c of[-1,1])n(Ct(i,e,a),r,0,e/2,c*(t/2-a/2)),n(Ct(a,e,t-2*a),r,c*(i/2-a/2),e/2,0);n(new Ae(.1,.1,.02,16),o,i/2-a-.35,l+.01,0),n(Ct(.4,.1,.12),o,i/2-a-.05,e+.12,0),n(Ct(.1,.12,.1),o,i/2-a/2,e+.06,0)},utility_sink:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#eceae4",{roughness:.5}),o=s("#9ea5a9",{metalness:.4,roughness:.4}),[a,l]=[e*.86,e*.4];n(Ct(i-.1,.08,t-.1),r,0,a-l,0);for(let c of[-1,1]){n(Ct(.08,l,t),r,c*(i/2-.04),a-l/2,0),n(Ct(i,l,.08),r,0,a-l/2,c*(t/2-.04));for(let h of[-1,1])n(Ct(.09,a-l,.09),o,c*(i/2-.1),(a-l)/2,h*(t/2-.1))}n(Ct(.08,e-a,.08),o,0,(e+a)/2,-t/2+.06),n(Ct(.08,.08,t*.4),o,0,e-.04,-t*.3)},valve:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i*.5,e*.6,t),s("#b98f3d",{metalness:.4,roughness:.4}),0,e*.3,0),n(Ct(i,e*.3,t*.4),s("#b8322a"),0,e*.85,0)},vent:({w:i,d:t,h:e,add:n,paint:s})=>{n(Ct(i,e*.6,t),s("#4b4a47",{metalness:.3,roughness:.6}),0,e*.3,0);let r=s("#a39b8b",{metalness:.3,roughness:.5}),o=i>t,a=Math.max(3,Math.round(Math.max(i,t)/.16));for(let l=0;l<=a;l++){let c=(l/a-.5)*(Math.max(i,t)-.05);n(o?Ct(.05,e,t):Ct(i,e,.05),r,o?c:0,e/2,o?0:c)}},bookcase:({w:i,d:t,h:e,add:n,paint:s})=>{let r=s("#f4f2ee"),o=.08,a=Math.max(1,Math.round(i/1.9)),l=3;n(Ct(i,e,.04),r,0,e/2,-t/2+.16);for(let c=0;c<=a;c++)n(Ct(o,e,t-.1),r,(i-o)*(c/a-.5),e/2,-.05);for(let c=0;c<l;c++)n(Ct(i,c?o:.3,t-.12),r,0,c?.3+(e-.45)*c/l:.15,-.06);n(Ct(i,.15,t),r,0,e-.075,0)}};function gM(){let i=document.createElement("canvas");i.width=i.height=64;let t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new di(i)}function o0(i){let{type:t,name:e,spots:n,size:s,aim:r}=i,{width:o,depth:a,height:l,bottom:c=0}=s??{},h=Object.hasOwn(r0,t)?r0[t]:void 0;if(!h||!o||!a||!l)return;let d=new ye;d.name=e;let p=[],f=(M,b)=>{let w=new Qe({color:M,roughness:.85,...b});return p.push(w),w},u,_=r?.turn??180,g=Math.abs(Math.sin(Re.degToRad(_)))>.7,[m,y]=g?[a,o]:[o,a];for(let[M,b]of n){let w=new ye;w.position.set(M+o/2,c,-(b+a/2)),w.rotation.y=Re.degToRad(180-_),h({w:m,d:y,h:l,color:i.color,style:i.style,paint:f,add:(T,x,S,P,I)=>{let U=new ie(T,x);U.position.set(S,P,I),U.castShadow=U.receiveShadow=!0,w.add(U)},glass:(T,x,S,P)=>{u??={glass:f("#e9dcc0",{roughness:.4}),lights:[],halo:new Xs({map:gM(),transparent:!0,opacity:0,depthWrite:!1,blending:rs})};let I=new Jn(u.halo);return I.position.set(T,x,S),I.scale.setScalar(P),w.add(I),u.glass}}),d.add(w)}return{root:d,materials:p,lamp:u}}function a0(i,t){let e=new ye;e.name=t;let n=new Map;for(let s of i)s.updateMatrixWorld(!0),s.traverse(r=>{if(!(r instanceof ie))return;let o=r.material,a=[o.color.getHexString(),o.roughness,o.metalness,o.side].join(),l=n.get(a)??{material:o,shapes:[]};n.set(a,l);let c=r.geometry.index?r.geometry.toNonIndexed():r.geometry;l.shapes.push(c.applyMatrix4(r.matrixWorld))});for(let{material:s,shapes:r}of n.values()){let o=new ie(Bi(r),s);o.castShadow=o.receiveShadow=!0,e.add(o)}return e}var xM=[[.27,0,.55],[.22,.55,2.55],[.27,2.55,2.64],[.23,2.64,3.3],[.29,3.3,3.38],[.33,3.38,3.48],[.25,3.48,3.55]],l0=[[.065,0],[.045,.24],[.06,.3],[.04,.36],[.055,.72],[.035,.76]],_M=[.3,.07],c0=6;function h0({rect:i,toward:t,open:e},n,s,r,o=[]){let a=t[1]==="x"?0:1,l=1-a,c=t[0]==="+"?1:-1,h=e[0]==="+"?1:-1,d=n[0].rect[a+2],p=n[0].top,f=c>0?i[a]:i[a]+i[a+2],u=h>0?i[l]+i[l+2]:i[l],_=h>0?i[l]:i[l]+i[l+2],g=(S,P)=>a?[P,S]:[S,P],m=(S,P,I)=>{let[U,z]=g(S,P);return[U-I,z-I,2*I,2*I]},y=S=>p+S*p/d,M=S=>Math.min(n.length*d,(r-S-p)*d/p),b={slopes:[],boxes:[],panels:[],normal:a?[h,0]:[0,h]},w=u-h*.12,T=(S,P,I,U)=>{let z=M(P+U);b.slopes.push({a:[...g(f,S),y(0)+P],b:[...g(f+c*z,S),y(z)+P],wide:I,high:U})};T(w,2.35,.2,.22),T(w,2.35+.22,.27,.06),T(_+h*.04,-.45,.08,1.05);for(let[S,P,I]of xM)b.boxes.push({rect:m(f-c*.2,w,S),z0:P,z1:I});let x=M(2.35+.28);n.forEach(({rect:S,top:P},I)=>{let[U,z]=[S[a],S[a]+S[a+2]],k=[U,z,...o.flatMap(({rect:C})=>[C[a],C[a]+C[a+2]])].filter(C=>C>=U&&C<=z).sort((C,B)=>C-B);for(let C=1;C<k.length;C++){let[B,Y]=[k[C-1],k[C]],X=o.find(({rect:$})=>(B+Y)/2>$[a]&&(B+Y)/2<$[a]+$[a+2]),Q=X?X.top??c0:0;Y>B&&P-s>Q&&b.panels.push({a:g(B-.005,u+h*.01),b:g(Y+.005,u+h*.01),z0:Q,z1:P-s})}for(let C of[.22,.72]){let B=(I+C)*d;if(B>x)continue;let Y=y(B)+2.35-P;l0.forEach(([X,Q],$)=>b.boxes.push({rect:m(f+c*B,w,X),z0:P+Q*Y,z1:P+(l0[$+1]?.[1]??1)*Y}))}});for(let{rect:S,top:P=c0}of o){let[I,U]=_M,[z,k]=[S[a],S[a]+S[a+2]],C=Math.min(u,u+h*U),B=(Y,X,Q,$)=>b.boxes.push({rect:a?[C,Y,U,X-Y]:[Y,C,X-Y,U],z0:Q,z1:$});B(z-I,z,0,P),B(k,k+I,0,P),B(z-I,k+I,P,P+I)}return b}var yM=.5,u0=.12,nn={floor:"#c8ad86",walls:"#ece7dc",trim:"#f6f3ec",cut:"#4b4a4c",steps:"#b08d62",unknown:"#8d8578",hearth:"#2a2524",stone:"#a8a294"},qu=class{at=[];normal=[];uv=[];quad(t,e){for(let n of[0,1,2,0,2,3]){let[s,r,o]=t[n];this.at.push(s,o,-r),this.normal.push(e[0],e[2],-e[1]),this.uv.push(...e[2]?[s,r]:[s*e[1]-r*e[0],o])}}flat({rect:[t,e,n,s],z:r}){let o=(a,l)=>[a,l,r];this.quad([o(t,e),o(t+n,e),o(t+n,e+s),o(t,e+s)],[0,0,1])}side({a:t,b:e,nx:n,ny:s,z0:r,z1:o}){this.quad([[...t,r],[...e,r],[...e,o],[...t,o]],[n,s,0])}box([t,e,n,s],r,o){this.flat({rect:[t,e,n,s],z:o}),this.side({a:[t,e],b:[t+n,e],nx:0,ny:-1,z0:r,z1:o}),this.side({a:[t+n,e],b:[t+n,e+s],nx:1,ny:0,z0:r,z1:o}),this.side({a:[t+n,e+s],b:[t,e+s],nx:0,ny:1,z0:r,z1:o}),this.side({a:[t,e+s],b:[t,e],nx:-1,ny:0,z0:r,z1:o})}slope(t,e,n,s){let[r,o]=t[0]===e[0]?[n/2,0]:[0,n/2],a=(h,d,p)=>[h[0]+d*r,h[1]+d*o,h[2]+p],[l,c]=[Math.sign(r),Math.sign(o)];this.quad([a(t,-1,s),a(t,1,s),a(e,1,s),a(e,-1,s)],[0,0,1]),this.quad([a(t,-1,0),a(t,1,0),a(e,1,0),a(e,-1,0)],[0,0,-1]);for(let h of[-1,1])this.quad([a(t,h,0),a(e,h,0),a(e,h,s),a(t,h,s)],[h*l,h*c,0])}mesh(t){if(!this.at.length)return;let e=new Me;e.setAttribute("position",new ne(this.at,3)),e.setAttribute("normal",new ne(this.normal,3)),e.setAttribute("uv",new ne(this.uv,2));let n=new ie(e,t);return n.castShadow=n.receiveShadow=!0,n}};function d0(i,{color:t,lamp:e}){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,{roomLight:t,roomLamp:e}),n.fragmentShader=n.fragmentShader.replace("void main() {",`uniform vec3 roomLight;
uniform vec3 roomLamp;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 toLamp = (viewMatrix * vec4(roomLamp, 1.0)).xyz + vViewPosition;
        float near = 1.0 / (1.0 + dot(toLamp, toLamp) / 60.0);
        totalEmissiveRadiance += diffuseColor.rgb * roomLight * near * (0.4 + 0.6 * abs(dot(normal, normalize(toLamp))));`)},i.customProgramCacheKey=()=>"room",i}function Yu(i,t,e,n,s){let{structure:r}=i,{z:o,ceiling:a}=We(t,r),l=[...i.items.filter(H=>H.on===t.id).map(H=>({...H,on:"rooms"})),...i.items],c=new ye;c.name=t.name,c.position.y=o;let h=H=>new Qe({color:H,roughness:.92,side:we}),d=(H,J,_t=c)=>{let Nt=new qu;J(Nt);let St=Nt.mesh(H);St&&_t.add(St)},p=yd(t,r),f=gd(t,r),u=xd(t,f,a,o===0?yM:0,p,s),_=new Map,g=new Map;for(let{id:H,rect:J}of t.rooms){if(!u.rooms.has(H))continue;let[_t,Nt,St,wt]=J;_.set(H,{color:{value:new Qt(0)},lamp:{value:new N(_t+St/2,o+a-1.5,-(Nt+wt/2))}});let Ht=new ye;Ht.name=H,g.set(H,Ht),c.add(Ht)}let m=(H,J,_t)=>{let Nt=H===void 0?void 0:_.get(H);d(Nt?d0(J,Nt):J,_t,Nt&&g.get(H))},y=(H,J)=>Vn(H,J??"",l)?.color??nn.trim,M=H=>Vn("floor",H??"",l)?.color??nn.floor,b=H=>Vn("paint",H??"",l)?.color??nn.walls,w=bd(t,u,f,p,l,a);for(let[H,{floor:J,walls:_t}]of u.rooms){m(H,h(M(H)),Nt=>J.forEach(St=>Nt.flat(St))),m(H,h(b(H)),Nt=>_t.forEach(St=>Nt.side(St)));for(let Nt of["trim","crown"])m(H,h(y(Nt,H)),St=>w.filter(wt=>wt.room===H&&wt.type===Nt).forEach(wt=>St.box(wt.rect,wt.z0,wt.z1)))}f.forEach((H,J)=>{let _t=Dc(t,H);m(_t,h(H.cased?y("trim",_t):nn.trim),Nt=>{u.reveals[J].sides.forEach(St=>Nt.side(St)),u.reveals[J].flats.forEach(St=>Nt.flat(St))})});let T=new Map;for(let H of u.thresholds){let[J,_t,Nt,St]=H.rect,wt=f.find(({rect:[st,gt,mt,yt]})=>J+Nt/2>st&&J+Nt/2<st+mt&&_t+St/2>gt&&_t+St/2<gt+yt),Ht=M(wt&&Dc(t,wt));T.set(Ht,[...T.get(Ht)??[],H])}for(let[H,J]of T)d(h(H),_t=>J.forEach(Nt=>_t.flat(Nt)));d(o<0?h(nn.stone):e,H=>u.outer.forEach(J=>H.side(J))),d(h(nn.walls),H=>u.joints.forEach(J=>H.side(J))),d(h(nn.cut),H=>{u.cut.forEach(J=>H.flat(J)),u.ends.forEach(J=>H.side(J))});let{flights:x=[],floors:S}=r,P=H=>{let J=S.find(_t=>_t.id===H);return J&&We(J,r).z},I=[],U=(H,J)=>H[0]<J[0]+J[2]&&J[0]<H[0]+H[2]&&H[1]<J[1]+J[3]&&J[1]<H[1]+H[3],z=t.rooms.filter(H=>H.kind==="under").map(H=>H.rect),k=.9,C=H=>t.rooms.find(J=>J.kind==="room"&&U(J.rect,H))?.id;for(let H of x){let[J,_t]=[P(H.from),P(H.to)];if(J===void 0||_t===void 0||H.from!==t.id&&H.to!==t.id)continue;I.push(H.rect);let Nt=Fo(H,_t-J).filter(({top:st})=>J-o+st<=a),St=(st,gt)=>z.some(mt=>U(mt,[st[0]+st[2]/2,st[1]+st[3]/2,.01,.01]))?Math.max(0,gt-k):0,wt=C(H.rect),Ht=Vn("trim",wt??"",l)?.color??nn.steps;if(m(wt,h(Ht),st=>{if(H.hollow){let{boards:gt,stringers:mt}=_d(H,Nt,o+a-J);for(let{rect:yt,z0:Pt,z1:L}of gt)st.box(yt,J-o+Pt,J-o+L),st.flat({rect:yt,z:J-o+Pt});for(let{a:yt,b:Pt}of mt){let L=([D,F,O])=>[D,F,J-o+O];st.slope(L(yt),L(Pt),An.wide,An.high);for(let D of[L(yt),L(Pt)]){let[F,O]=H.toward[1]==="x"?[0,An.wide/2]:[An.wide/2,0],W=(D[2]===L(yt)[2]?-1:1)*(H.toward[0]==="+"?1:-1);st.side({a:[D[0]-F,D[1]-O],b:[D[0]+F,D[1]+O],nx:O?W:0,ny:F?W:0,z0:D[2],z1:D[2]+An.high})}}return}for(let{rect:gt,top:mt}of Nt){let yt=St(gt,mt);st.box(gt,J-o+yt,J-o+mt),yt&&st.flat({rect:gt,z:J-o+yt})}}),H.from===t.id&&H.open){let{slopes:st,boxes:gt,panels:mt,normal:yt}=h0(H,Nt,k,a,Nc(t));m(wt,h(Ht),Pt=>{st.forEach(({a:L,b:D,wide:F,high:O})=>Pt.slope(L,D,F,O)),gt.forEach(({rect:L,z0:D,z1:F})=>Pt.box(L,D,F))}),m(wt,h(b(wt)),Pt=>mt.forEach(({a:L,b:D,z0:F,z1:O})=>Pt.side({a:L,b:D,nx:yt[0],ny:yt[1],z0:F,z1:O})))}H.from===t.id&&d(h(nn.walls),st=>{let gt=H.toward[1]==="x"?0:1;for(let mt of z.filter(yt=>U(yt,H.rect)))for(let yt of[mt[gt],mt[gt]+mt[gt+2]]){let Pt=Nt.find(({rect:O})=>O[gt]<=yt&&yt<O[gt]+O[gt+2]),L=Pt?Math.max(0,Pt.top-k):a,[D,F]=[mt[1-gt],mt[1-gt]+mt[3-gt]];st.side(gt?{a:[D,yt],b:[F,yt],nx:0,ny:1,z0:0,z1:L}:{a:[yt,D],b:[yt,F],nx:1,ny:0,z0:0,z1:L})}})}let B=Math.max(0,...x.filter(H=>H.to===t.id).map(H=>o-(P(H.from)??o-a)));d(h(nn.walls),H=>{for(let J of p){let[_t,Nt,St,wt]=J,Ht=Math.max(-a,-B),st=0;H.side({a:[_t,Nt],b:[_t+St,Nt],nx:0,ny:1,z0:Ht,z1:st}),H.side({a:[_t,Nt+wt],b:[_t+St,Nt+wt],nx:0,ny:-1,z0:Ht,z1:st}),H.side({a:[_t,Nt],b:[_t,Nt+wt],nx:1,ny:0,z0:Ht,z1:st}),H.side({a:[_t+St,Nt],b:[_t+St,Nt+wt],nx:-1,ny:0,z0:Ht,z1:st})}});let Y=t.rooms.filter(H=>H.kind==="room");d(h(nn.unknown),H=>{for(let{rect:J,steps:_t,along:Nt}of t.stairs){if(I.some(yt=>U(yt,J))||!Y.some(yt=>U(yt.rect,J)))continue;let[St,wt,Ht,st]=J,[gt,mt]=[Nt==="x"?Ht/_t:st/_t,.12];for(let yt=0;yt<_t;yt++)H.flat({rect:Nt==="x"?[St+yt*gt,wt,gt-mt,st]:[St,wt+yt*gt,Ht,gt-mt],z:.03})}});let X=({rect:[H,J,_t,Nt],faces:St})=>{let[wt,Ht]={"+x":[H+_t+.5,J+Nt/2],"-x":[H-.5,J+Nt/2],"+y":[H+_t/2,J+Nt+.5],"-y":[H+_t/2,J-.5]}[St??"-x"];return t.rooms.find(st=>st.kind==="room"&&U(st.rect,[wt,Ht,.01,.01]))?.id},Q=({rect:[H,J,_t,Nt]})=>!s||[[H-.3,J+Nt/2],[H+_t+.3,J+Nt/2],[H+_t/2,J-.3],[H+_t/2,J+Nt+.3],[H+_t/2,J+Nt/2]].some(([St,wt])=>u.topAt(St,wt)>=a),$=[];for(let H of t.built_in){let[J,_t]=[X(H),Lc(H)],Nt=Vn("mantel",H.id,l),St=Nt?.style!==void 0&&Object.hasOwn(Wu,Nt.style)?Wu[Nt.style]:void 0,wt=Q(H),Ht=(wt?a:Math.max(s.low,_t?on.high+(St?1.5:.5):0))+.02;if($.push({rect:H.rect,whole:wt}),H.kind==="bump_out"){let O=Uo(H,t);m(J,h(b(J)),W=>O.forEach(R=>W.box(R,0,Ht))),d(h(nn.cut),W=>O.forEach(R=>W.flat({rect:R,z:Ht+.01})));continue}if(m(J,St?h(b(J)):e.clone(),O=>{if(!_t)return O.box(H.rect,0,Ht);let W=H.faces[1]==="x"?0:1,R=1-W,lt=(j,it,E,v)=>W?[j,E,it-j,v-E]:[E,j,v-E,it-j],[Z,q]=[H.rect[W],H.rect[W]+H.rect[W+2]],[et,ut]=[_t[R],_t[R]+_t[R+2]];O.box(lt(H.rect[R],et,Z,q),0,on.high),O.box(lt(ut,H.rect[R]+H.rect[R+2],Z,q),0,on.high),O.box(H.rect,on.high,Ht),O.flat({rect:lt(et,ut,Z,q),z:on.high}),O.box(H.faces[0]==="-"?lt(et,ut,_t[W]+_t[W+2],q):lt(et,ut,Z,_t[W]),0,on.high)}),!_t)continue;let[st,gt]=H.faces[1]==="x"?[_t[2],H.rect[3]]:[_t[3],H.rect[2]],mt=gt/2,yt=mt*on.share;if(m(J,h(nn.hearth),O=>{if(O.box(Hn(H,[-yt,yt],-st,.03-st),0,on.high),O.box(Hn(H,[-yt,yt],-st,0),0,St?.03:u0),!!St)for(let W of[-yt,yt-.02])O.box(Hn(H,[W,W+.02],-st,0),0,on.high)}),!St){m(J,h(nn.trim),O=>{O.box(Hn(H,[-mt*1.06,mt*1.06],0,.5),4.1,4.35),O.box(Hn(H,[-mt,mt],0,1.3),0,u0)});continue}let Pt={wood:()=>h(Nt.color??nn.trim),iron:()=>h(nn.hearth),tile:()=>new Qe({map:n0(),roughness:.4})};for(let O of["wood","iron","tile"])m(J,Pt[O](),W=>St({half:mt,box:yt,high:on.high,slab:(R,lt,Z,q)=>R===O&&W.box(Hn(H,lt,...Z),...q)}));let L=Vn("crown",J??"",l),{height:D=0,depth:F=0}=L?.size??{};D&&F&&wt&&m(J,h(y("crown",J)),O=>O.box(Hn(H,[-mt-F,mt+F],-st,F),a-D,a-Oo))}let tt=new Map,xt=new Map,vt=({spots:H,size:J})=>H.map(([_t,Nt])=>[_t,Nt,J?.width??0,J?.depth??0]),Dt=n.filter(H=>H.floor===t.id&&!H.outdoor&&!Do(H)),nt=t.built_in.flatMap(H=>[4.2,4.38].map(J=>({rect:H.rect,top:J}))),Mt=(H,J)=>$.some(_t=>_t.whole&&U(_t.rect,H))?!1:Md(u,H,J,nt),Ot=[...Dt].sort((H,J)=>(H.size?.bottom??0)-(J.size?.bottom??0));for(let H of Ot){let{bottom:J=0,height:_t=0}=H.size??{},Nt=H.spots.filter((st,gt)=>{let mt=vt(H)[gt];return s&&!H.paths&&(H.type==="beam"||Mt(mt,J))?!1:(nt.push({rect:mt,top:J+_t}),!0)}),St={...H,spots:Nt},wt=St.paths?{...Km(St),lamp:void 0}:St.spots.length?o0(St):void 0;if(!wt)continue;let Ht=_.get(St.on);if(Ht)for(let st of wt.materials)d0(st,Ht);if(!wt.lamp&&!St.system){xt.set(St.on,[...xt.get(St.on)??[],wt.root]);continue}wt.root.userData={item:St.id},(g.get(St.on)??c).add(wt.root),wt.lamp&&tt.set(St.id,wt.lamp)}for(let[H,J]of xt)(g.get(H)??c).add(a0(J,"Furniture"));return{root:c,lights:_,lamps:tt}}function f0({cues:i},t,e){let n=document.createElement("button");n.type="button",n.className="pin",n.setAttribute("aria-label",t);for(let{kind:s,ago:r}of i){let o=document.createElement("i");o.className=`cue ${s.level}${r?" past":""}`,o.append(ri(s.icon)),n.append(o)}return n.addEventListener("click",e),n}var vM=2.5,vc=class{planes;sides;constructor({W:t,back1:e,backPorch:n,ground:s,site:r}){let[o,a,l,c]=[Math.min(r.walkX-5,-12),t+12,r.curb-7,e+n.depth+7];this.planes=[new Fe(new N(1,0,0),-o),new Fe(new N(-1,0,0),a),new Fe(new N(0,0,-1),-l),new Fe(new N(0,0,1),c)];let h=w=>{let T=s.findIndex(U=>U[0]>=w);if(T<=0)return s[T<0?s.length-1:0][1];let[[x,S],[P,I]]=[s[T-1],s[T]];return S+(I-S)*(w-x)/(P-x)},d=[l,...s.map(w=>w[0]).filter(w=>w>l&&w<c),c],p=Math.min(...d.map(h))-vM,f=[],u=(w,T,x,S)=>{let[P,I]=[h(T),h(S)];f.push(w,p,-T,x,p,-S,x,I,-S,w,p,-T,x,I,-S,w,P,-T)},[_,g,m,y]=[o+.02,a-.02,l+.02,c-.02];u(_,m,g,m),u(g,y,_,y);let M=[m,...d.slice(1,-1),y];M.slice(1).forEach((w,T)=>{u(_,w,_,M[T]),u(g,M[T],g,w)});let b=new Me;b.setAttribute("position",new ne(f,3)),b.computeVertexNormals(),this.sides=new ie(b,new Qe({color:"#8d7762",roughness:1,side:we}))}dispose(){this.sides.geometry.dispose(),this.sides.material.dispose()}};var bM="Bkhp7AIpQkQ/wiM4HZh7FjqkX5y2uDxvkMZzLT0oTTjnNT946zdk9kMlp1EgBkxTXxHtvE4YJD+uCE6+A5ZAuVQRsdNkClo+uoQOtlsQDTFZE1/CJY/s8mMR5K8G4WbiuVLYIGqL6fRJ3Ws3e4gNum4QstwQNW4xXpy1uHKCJ2wGDnIfbEoM3ngT0VBeJXsrioUSvXzITruF1H0RzTlxB34SAjqGIX4bWGJNrn8vxTuX/oAWIOz4yIEhlDy5/YIUB1eHyIIamomUQYImUyRuOoRYS8S114Ql/3VdSISSKEwS4YVrHpPKOYYeVllDuoag97udzYZR6j+sNIgwUbMcr4i5tEY4E4koR13jv4ks5NmDvYoc/RqbaItoCUT16osQ52Ta9Yy4nBZ/G4ybN25AF4yZwAfs6o6O0skv4Y4bhZZh1Y6NfgEXIo8kZgy+KY/G0z2r9I8XWJ7nVo+7QPIPyY/Ji7u4Do84dCH/L5AoBxabMZCxDn4UEZIxFQonR5IjYYegxpQm+FUf0ZQNCWOJupQ7KqZOH5UrbGEazZXO645eQJUuSNktL5VrMwdBQpadZb9XPJbABjum/5YXogFRRZdOwZFYwZgXuap95ZgclbPQ15iayZx4yJgZpZuZzpkYqXUTQporVJ26H5qJ2ueSC5vA4rxD0pwXrARszpyU537sPpwsLbeT7Z0uAPbpIJ7O806p3Z4gTeNYSZ5C7mOJv58ajN3PJ5+OLfbSEaAoaCDLBKLLRbGe86IsipSVyKIW13cNGKI1oavK6KIiJzsd66M9fIGPxKMbz4Jx66MdIcv83KQuBaMB9aQh3qeIB6WdYRRiGKY5YjwS2KYc8z+cK6YgHIaV5KaBQg+XRqY4Y5SPFadivZ90zacWzDTeJqi9+3IWxqiCnIb7rqgWzbpL1KgWt02H1KjKu8MM3amy49JwDKm/N62s+6nG7q4WSKmDTXKKtKoSaIdN/qpNojsT+aoTU4761KovYJ4z7ao3D71aBaqdujYK+qs4CbAvGauH77fdEKucsYInu6wVvrpKPayHP6bCz6wSWzqs56x5AbIJJaxplAR4pa1mC7Hv3q0T+MQ14q2OWgLLEa0VrFaF461Wzamrta1InyldJa5D1Lntvq68/rqNxa4acShAHK4fDYvYDK6FXOga7a46HRXZt65FqdLjNK4oFURiGq/KXKOEr68p9O1iua+zsR/F0K81Zsxd569Ofk+3CbAe9YnoLLAddqpm4bAWSSrjLrAUbq4C4rBGm+V5+bB72iC0PrBwX2i+s7FDT/JqI7F94EiwxLKhT4Wl7LInseug/7KJUSor8LPHBjzHGLMZJmjcG7N5CMFZ3LOKB47Z5LSEyr360LRboMs/ELQpCBcAKbQ2DXcmNLSar6MuVLQu47Nq07QUlek31LQgoScAOLQcnEPF3LUYNEsS5LUgzIF+5bWtrzVbM7VeOogwsLYWCZvkLLY7INDEILaVEdmu7rZ3z0dzHbayom6iMLbI5cxKT7eLIcPr1LjGLl/4BriKfXMG7bijsXsmtrgkAtyVyLiMZD4W1rmb3F9NOLk+FrVjvrnDAbgcHbkw2Z+pzrkTvmNOKLrDjWUqvbrCAbgjK7q4tkZhzbse12WPPLtY5LYCTbscHchf4LsdfjZSMLsZ45zbs7tChzMoCLxYTjbJ5by667T8CrycMr6X1LyfTOJsI7yLU/z6WryPzKNe0L0R7K2A+r2JycOa/L2GF+WwUr0UkUhqt74+V9cK/74h3U9Czb6/d5a74L6VuaBf4r7PespPJr4jZigAqb7H/gYqJL+nPrm04r8VYfR27b8vojcC7cAdG23trcAhbqQaRcCdtjB+v8AgXHC2t8AfpUJgGsDI2LnvvcAZwAtAycGA6yCELcHBvoLWQsEwfrdUzcFU07+M9MGL5suT38GdOy3KtsGE3XcVEsEoblPe4sKiVhSdSsIZrzkx/cIQDUgdD8JUtlonR8J+Ms+mA8JICKShy8MVpl2GB8Ns1ZBN/8MzlDukC8QYtG0guMTC4on7A8TFmOw0RMTEwy+ZEsQ6tg89zcTCySqjDsQed5Mmz8QSLqLywsSEYt14SMSDCfKxDMQfGhSqIsVZsKoB08UTl718IMVzU91rssU482HmusUVom1xG8VHxstH+sUetG1KMsYruwjBQ8ZjMgwR9MacwlTpwcYWwaIKJ8aICB3LA8cxfJM6zscX+GulE8clSrKdLceEgBJT7chx+UpE38jVnnjIJsi0WKBVL8iIy8QhysgWS/Pdw8gw3Ejn2cgcPk7DGchNf/OUTciRHNXYFsjFjfPUHMiFsCeP9MmEUGeYC8lcG2oOwMkh5sgZJ8koQ8pE58mbeuxDB8kxwS96FsmNRVjECsm8M3ur2sqH0qj7+8okA7z07cpC2S1l2Modrj2h7soyyJgHysoWvsM8VcpZ4tZxsspzdAOp9cqhRRiiw8ocxXiu7sqX+LNz08oTkVKXHMuFpWBDN8sp/ZqXI8uq4KOC1cvB4k1iE8szithN8cuAbBH8OMyndjj798wdPT2x5cxYWH4RAsxczIM4ucyz8A5p9sySYknMJ8wyf1z7wcwXdWWU0MxNlKYH38yw3LrjuMweOB7yH8weaSSVCsyBjGyG8cyNEYsnrMyfdr0ntMycQxD8Ec2JvSgwHM0htlKB083TXrRczs2zrPWaMc0ecH3Nsc04AdwbEc5SLy5QEs6KmmXnSc5MNagTEs4vLcFNxc4eyu/6/85R8qQcIs5I36Yb3c4WHZZxS88jE9+Au8+lxTOSBs8YFV0c2c8WF9O4Fc+rAvcw58+gkwYpP9AUnRSFw9B8xjUjMNCbC2jAttCNhX3+N9CeIOd57NBIeCOB5tDJmr9GItCGYvjZA9CEUDTcAtAWXD9m79BK81Nz0NCNCKk/BdA3TsE1C9A4f9SCB9B92yXr9NGA+idCHNEe6j+dP9GN4OB6M9HJ1CRoC9Egjp04AtEo2b6mQtGeX+dPpdGNBPQe99HL0RPj89KakK5yFtJGoOKWLNJPvWDPyNKd2L0sA9IsTzvFttJodT6I59KKH0XC99Idf8uG5tKN8s+fPNI3OvDtOtIrWB6BQdPRCSjmMdNSvi6PFNOKODz0/NMV6Fl/stOZjlxVydNrhLPQutPEYNymEtMiveS95dOM6eu0HdNUOExirdONPU+TINOOEGkwRdNFLXQIu9OGpZwWENMszt3f9NMosCGRNNSKJHQYKNSQkXjzJNRlJSII3tReklGX4NQYL6ZaDNRDtM2LPtSHwdfGNtSn/DAv3NSIn28qu9RImafRHtQqAvxxNtSKshU9A9UqWWMhK9Uv6no/UdXJKbBTAtUqWbzqNdUWTm9F7NW6BpWqztUS151fo9W32ycOtNaZ4SfWJdYqvy+1EtaHHl/vuNYegHDoCtYZTHF8x9ZGxYV4q9YYV8G1IdYmcsJS59Y8OtNYUtaBKC1wztaUvT0oxNY57kPR2NZ+SW2jztYt84XIUdYcs4Yex9YtCapaEtZYNsSDGdadQsZX9tasFwoeLdY1dDE979aU4jpv1taZaa1etdaWnLCLo9aEVb+nK9avg+5g/tYiJSiOHNcihF0MytcqGZV/y9cT/Jxf+ddOHKrE3dcU/tMuAddnrAFkyteNLxScFtcjYWl6HteiH6LjxtclLPf6yteMXR+T9diVn0mp49jWjWK2AtgiiYM4/9grrNQdKdiOFWep/tirEXklwNgYL5DS0difOisFB9gr5Vls+9gn/IQjxdgV6KDdyNgaUKar7tiNLK5GNtgZYrU+JNkmhM4W69k/z+ImBtlfqQTQzNk5ORB+xtmJ+x7VPdl0HzES/NkTGlLqqtmP3Hbkutmi4KvH59kjHcBvA9krKAxCv9ocAFLP9NqOdFIS3to4R11GFdqUft8+MNor8hXeVNoohUZv6dqQNSzqN9om2T/TzdqbHWD3MNpWAWL5ttoWsM7my9og6c5n0NoeFdjqN9q5avly6NqU8C4j2Nu7fD7hLduZqE1dsNt0dlyf1tuGEoKhwtsYD6mY2Nskb9WPqtsl3u8HzduO7/KeG9uTeyrxKdsqCuZuNduAVRVN59zDpEKm+NysAG8/qdxNJo9wQNw5bvjBu9xRb2Axstw3lnlXDNxSzKwy6dwwbhJnO9wewTIw/NwZZUsbGNyCTE2g4NwZypy209wYAKuiRNxdMa45xdyUpsdMrNyZjtqXI9xQUV6H392nfoEF491JmcqoEd2U9spG+d2UaRiqJ90q8TXVRt2Eol20Id2NtIn/vN0W+MDuAt1+PNs/Dd0c4P8LCN1Sxyz9995JfH2nB96+z5nDPN5a8/Dd/94gnSEkOt5koFjcpd5ROl0Fzt5/F3kRB94idpODEt7A/Jia094lEZwUxt4Ze/MS8N7FsDTWD96cDVGFH97CwXlH694+H4NcsN7IR4P/tN4XGJ3I1t6wQrW0wd65Lpj4+N9bkqHwyt8YHKMYu98x2e91RN92aghwHN+WMxmKr98rWhxjAN8TbSBR5N84oknk8d+2H2aXut8nS3WO6t+U1smAM9+0DuHO698n7OM1F9+X5TvjCuCHqqhCFeDKNRGGMOBeMR2xOeBba1OoyeAYH8V/xuCMcszm0eCckBxL0eCNVUuu7eAdBlyfzeAzJmma7uCE+HDio+DGmn1OuOCCh6ZJsuCcWcyV0+AsfPUuwuCIXxwAsOEiUC27OOGGbEBOC+E57YA8CuGJfdTwzuGSi9504OHL9O+7zOHFlzna9uGGJkWwF+Edkall7OGMht1j4uFT2vKioOE9b/yYBuFbfSUpD+KXPCgRHOIjB1yvBuIoOYFItOJL2qXAJOIbPKp/H+Kj7+cOHuJSge09LOK5xkxs/+IoirmIK+Ing/z0M+Ihu0BDG+J7108/JeJIcKus8uJWBbqr4+JE3gXASeM1yyiU1eOFqO3h9uOKoJf28+OsPpgCNuMxIbGv1uPCVu3ZQuNE5PFP4OMedJOh1+TAHcgUGORYzjr4BuQaxlQw5eRwn28EK+SDurC7MeQn9/JEDuRanPTe2eSHKyU+RuRSLS8gGuQ21rIjYOSCl9rSSeQ8s+Rms+RZUx7oLOVKVCjB5OVTJFShx+Ub1qvf1OUWeK9f6uU+sMOZU+UfYshw+uWVSMkgt+UZsMk+K+XGc90AJOWRGOMqLuUy4Pfp+OXCkQP6s+ViXlLZIeWYxoyrIOVhyZJH2eVPoJXPAeU0OayoNOUkUrIppeWSzsuR1OVcu+fiROXwUejJOeUcOQwVZeahIRoZyOYaLR3C7+YcQoMOo+Yc/4V3MOZjPrBV1+YXsbzp8OYxKPha9eaXeA1Jr+ZY1isBO+YnATHoC+Y6MDFbMOad9Ta+9eYVZFmcMubDf4nq0OY+OZq1WOa3FOigR+ZXWwxdN+YpvRK7CuaGiyOHzeZvAiam5uYdhC2qw+ZHRjS/TeYnu1/lDeY21Lu50uaURMBPGeZRVuu8S+ZOMQs/CeeHUx3aC+dHbS1sCucjczGpDuc0LTLnGucd5YuExecWS6Plx+cfy86Ay+dLoN3lEueQTfp6B+eSWC+8GudCmGZOX+e9fm+Y2+e3MroA3edQttdKQucz9ONG7OeBcOzhJudXjfYAzedSjiZ5AOhi0DiP8OgRp3HXvuiOvX5E2Oge1acqW+gsM7CI7OiEz+u/7+ggRPAY2ugpHPy0MuggawqZ3egZVxrqCegjCSisHOgdpCjq0+gkMy8CFegt/T/VNejSBF38A+gVjXQBHegq5nsJ/+iKKn4/tegZs4UF7ehP8pjsvegweNhY8eiFjlz4uegcHpr0neiqWqTNK+hH+6uL5+h7Jdy0/uiHfSZ6OOki2zHz6OnIDzvKFenwvEKRIumOlF0g8OmCo2XqGunCiYDOtelEcYyLFOlW4ZNW2ekZg57vzOkZCLny8OksrE92Cum3cYmlxumu/JnSyulTD7jT4Ol9hsFjtek/h8NDKumcjgaEJ+oc2wZaIup/pAyhQOo5Sz33suo+qkWO5OoQAFkzpeqc4WKSvOrIjGYqxuo5o5WPyupkw6Yezuq1C7raBOq89ccSLOo7W8hOFeo36edVFOqc6u/oN+rQESIeF+qPqjNuCuopOEbrweomLkp3ROp9vlaXr+od8V3XBuokyYQhIeqZK6Or3OqWD7t4ZeoqIMTwt+q6k82wLOqm/edM2eojnAU5tuoitQepvOoqpRdeCuqAbyU/OOqxgCvhGeqSEjSc+epCrzfW8OofkD+n1uoY+0kE7Ooi3FaB/OqJaJa+z+oUMdF+/uogWQD0+OvL8ULS1uuK/k3C4usbXHWEzus0jsFkGOsYSdWp1usZb4yC+esn6dYRW+sj9vnP5+u6Mfuv0+sfNBS9yezIzijKTOzjhjsfC+wYAD/DF+xjOURiBew+vFW8AuylEmy3C+y5g6BzAuyPRLTqC+wfEblC5+xPy9EcFex29tF7FOyQh+Ndwew7LApxG+yGN1Ob4ewh8FZy6ewYH8o2sexdS+qOv+xG3UgpweyCpUxyI+ymbZmy0ewWzLqZHuy3u79hI+xOL+PlKOwevPZYWOx4g/g99ewarfjg2eyXWEFPEe0YvEah6u2aE02wy+2tM00e4e0X1Fe40O2dv3WmF+0tRZ483+2xQaieCO1kT8CIAe0t2u41Pe2O1/ltG+1mNCjS8e3IYi0I9+162jT+Pu0mHM3gLe0ZzdWH3+3Mktm5Je2tDt2qEe1G0d0c+u3MmgLQ6e7MqAjkCO6+mS2Buu6U4DHxzu5KfUMnRe4ruFDf5e5cWleS0e7HoVgK1e4+IZvfxO4WxM/nHO6+CBJuBu6vDx4G2u6KhTcX8u4eH0KnEO4WOVzqA+6iBGCoz+5p/nCNvO7IznKeoe4VS3i5++49YbDY5u41bs33Ve6mudCmCO6egBr9Tu43pymK/O5rsjdaA+6dk2F5PO5FZ3dA5e4rcIGixO4Yf69GyO4hAPR52e4kWh086u9YniMLIu/EEzUCAu+xAkXS2e8X2UWYCO8qBVVLxu8W6mDrqu9lYmSvHu+iMGb/PO8rbH4Qy++of5vcIu9Mf5/o+u9IkuK6C+9dwOup0e+v8weVOO8h0yoot+++WS9NEu9CgkjUAu+WFGyR/+8lJ6R8uu85866F6O+MBfZ6BO8dhPYt5O+BrhUYU/A4oDAe3fCJ0keAD/Cd5kw0yfBIBlR10vAV/GtNKfA7kpw9E/AoJNHaOvBQROGy4vDI2OevIfBbzvwWAvA87fz17vAl+/8ns/AgTDzUBPAeMT4uvvCUo115vfAXYm5TvvAe3X2yF/BfEZN1FPBbItiYIPCmtOGs8vCFGuVy5vCBJ+xX2fAtIe2KLvCy3vHjM/CsQgMcK/AtvQxDI/CVEz7qLfCHM2Xf1fC1/mYiuPAhYqcNF/Au1dWKT/CrKd0ow/BEl+Yw6fAWhu/es/Al//5iQ/Cf2h1GIvGXsI6HuPEa745ftPF6uphV8PE1yqCUH/Gk/sEmyvGNh85O7fEwZN16Q/FeUuW0G/HKFfCJMvEfnAU2tvE32wgkMPEaAkBm/PGgT1EF1/EgupexPPE/EboK+vFOyb1j3/Fkwt3DKvEgkPfmOfFGkDgbJ/KlO0YX5fIkr2Wd/vIzFWanKvKDIWbVUfJ2eJ5iFvJwLKLO6PIhHaTO1PIZytQp4PK6k/YHC/LEg/r0DvKGqgCv6/IjUSUARfJZHjZr1vKerUo1WvKw9k8SDvKoQ2lbP/IsYaZQy/IXVa6t4/J0b8Gn3vKGc+eRU/KXZ+6JNvIeBu/7OfIxfh4WKfLDcSoMuPLH0D5cIPInKWEQLfKQCXgRG/LO+pkCy/IZrLuAyfImmd7BH/J7LOHXN/LFmCbO0POOL69yEPMoNq+G5PM/ybyNVPNTu8mKGvN2JsyL0POTK9Q4HPMjoDtU+vMWL2l0yfOdaHIGufPS2ozIufMhz5PZS/PF2qxG3/MXD7x89vM1APnSG/M6WQf+yfSHnSdG1PSf9CiYU/QuGjqhA/QUe1xiS/SeLmXB/PRRJ26Dv/TIkndRufRe0KiNHvR3h6lS4vQh48dsLvQ6MNHX4vQgB/4J3/Qo6S3xOvQsk2ux8PQfv3R71PSNYJ3hE/SJgKSc0vQoXam/MfRgVs4CTfQr";function p0(){let i=new DataView(Uint8Array.from(atob(bM),t=>t.charCodeAt(0)).buffer);return Array.from({length:i.byteLength/6},(t,e)=>({ra:i.getUint16(e*6,!0)/65535*360,dec:i.getInt16(e*6+2,!0)/300,magnitude:i.getUint8(e*6+4)/40-1.5,color:i.getUint8(e*6+5)/100-.4}))}var ps=1100,bc=.8,Zu=i=>new N(...i).divideScalar(255),m0="varying vec3 dir; void main() { dir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",MM=`varying vec3 dir; uniform vec3 zenith, horizon, beam, sun; uniform float day;
void main() {
  vec3 d = normalize(dir);
  vec3 c = mix(horizon, zenith, pow(clamp(d.y, 0., 1.), .55));
  float near = degrees(acos(clamp(dot(d, sun), -1., 1.)));
  c = mix(c, beam, day * .55 * exp(-near / 9.));
  c = mix(c, vec3(1., .98, .92), day * (1. - smoothstep(${bc.toFixed(2)}, ${(bc+.25).toFixed(2)}, near)));
  gl_FragColor = vec4(c, 1.);
}`,SM=`varying vec3 dir; uniform vec3 sun; uniform float strength;
void main() {
  vec3 n = normalize(dir);
  float sea = .5 + .5 * sin(n.x * 5. + 1.7 * sin(n.y * 4. + n.z * 3.));
  gl_FragColor = vec4(vec3(.98, .96, .9) * smoothstep(-.04, .16, dot(n, sun)) * (.8 + .2 * sea) * strength, 1.);
}`,wM=`attribute float size; attribute vec3 tint; varying vec3 c; uniform float show, dots;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.);
  float height = normalize(w.xyz - cameraPosition).y;
  c = tint * show * smoothstep(.0, .12, height);
  gl_PointSize = size * dots;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,TM="varying vec3 c; void main() { gl_FragColor = vec4(c * smoothstep(.5, .2, length(gl_PointCoord - .5)), 1.); }",Mc=class{group=new ye;dome={zenith:{value:new N},horizon:{value:new N},beam:{value:new N},sun:{value:new N},day:{value:0}};moonlight={sun:this.dome.sun,strength:{value:1}};night={show:{value:0},dots:{value:1}};moon;stars;constructor(){let t={depthWrite:!1,fog:!1,toneMapped:!1},e={...t,transparent:!0,blending:rs},n=new ie(new qe(ps,32,24),new dn({...t,uniforms:this.dome,vertexShader:m0,fragmentShader:MM,side:Ze}));n.renderOrder=-1,this.moon=new ie(new qe(ps*.9*Math.tan(bc*Math.PI/180),32,24),new dn({...e,uniforms:this.moonlight,vertexShader:m0,fragmentShader:SM}));let s=p0(),r=new Me,o=[],a=[],l=[];for(let c of s){let[h,d]=[Re.degToRad(c.ra),Re.degToRad(c.dec)];o.push(ps*.95*Math.cos(d)*Math.cos(h),ps*.95*Math.cos(d)*Math.sin(h),ps*.95*Math.sin(d));let p=Math.min(1,Math.max(0,(4.8-c.magnitude)/5));a.push(2.6+4.2*p**1.5);let f=Math.min(1,Math.max(0,(c.color+.2)/1.8)),u=[.75+.25*f,.86,1-.38*f].map(_=>_*(.6+.4*Math.sqrt(p)));l.push(...u)}r.setAttribute("position",new ne(o,3)),r.setAttribute("size",new ne(a,1)),r.setAttribute("tint",new ne(l,3)),this.stars=new kr(r,new dn({...e,uniforms:this.night,vertexShader:wM,fragmentShader:TM})),this.stars.matrixAutoUpdate=!1,this.group.add(n,this.moon,this.stars);for(let c of this.group.children)c.frustumCulled=!1}set(t,e){this.dome.zenith.value.copy(Zu(e.zenith)),this.dome.horizon.value.copy(Zu(e.horizon)),this.dome.beam.value.copy(t.sun.altitude>-1?Zu(e.beam):new N(1,.5,.28)),this.dome.sun.value.set(...t.sun.direction),this.dome.day.value=Re.smoothstep(t.sun.altitude,-10,0),this.moon.position.set(...t.moon.direction).multiplyScalar(ps*.9),this.moon.visible=t.moon.altitude>-bc,this.moonlight.strength.value=.45+.55*e.stars,this.night.show.value=e.stars,this.stars.visible=e.stars>0;let[n,s,r]=t.stars;this.stars.matrix.set(...n,0,...s,0,...r,0,0,0,0,1),this.stars.matrixWorldNeedsUpdate=!0}follow(t,e){this.group.position.copy(t.position),this.group.scale.setScalar(t.far>1400?t.far*.75/ps:1),this.night.dots.value=e}dispose(){for(let t of this.group.children)t.geometry.dispose(),t.material.dispose()}};var v0=["front","left","back","right","top","sky"],Ec=["isometric","perspective"],EM={start:[-.7,.2,.9],front:[-.12,.07,1],left:[-1,.1,0],back:[-.12,.1,-1],right:[1,.1,0],top:[0,1,.02]},AM={start:[-.28,1.35,.55],front:[0,1,.8],left:[-.8,1,0],back:[0,1,-.8],right:[.8,1,0],top:[0,1,.001]},g0={start:[-1,1,1],front:[-.2,.72,1],left:[-1,.72,.2],back:[-.2,.72,-1],right:[1,.72,.2],top:[0,1,.03]},RM={start:[-1,2.4,1],front:[-.2,1.7,1],left:[-1,1.7,.2],back:[-.2,1.7,-1],right:[1,1.7,.2],top:[0,1,.03]},x0={isometric:1,perspective:36},ki=i=>Math.tan(Re.degToRad(i/2)),CM=22,_0=2.6,PM=1.5,y0="#ffb300",IM=24,Sc=5,$u=3,wc=66,pr=i=>new Qt().setRGB(i[0]/255,i[1]/255,i[2]/255,ke);function Ku(i){i.traverse(t=>{if(t instanceof ie)for(let e of[t.material].flat())Object.assign(e,{polygonOffset:!0,polygonOffsetFactor:1})})}var Tc=class{constructor(t,e,n,s,r,o,a,l,c,h,d,p,f,u){this.plan=e;this.onRoom=a;this.onItem=l;this.style=c;this.cutaway=h;this.named=d;this.onSpot=p;this.free=f;this.onPin=u;this.data=e.structure.outside,this.xray=new yc(e),this.open=o,this.names.className="names",this.renderer=new Kl({canvas:this.canvas,antialias:!0}),t.append(this.canvas,this.names);let _=this.renderer;_.shadowMap.enabled=!0,_.shadowMap.type=is,_.shadowMap.autoUpdate=!1,_.shadowMap.needsUpdate=!0;let{W:g,back1:m}=this.data,y=this.beam;y.target.position.set(g/2,0,-m/2),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),y.shadow.bias=-6e-4,y.shadow.normalBias=.16,Object.assign(y.shadow.camera,{left:-wc,right:wc,top:wc,bottom:-wc,near:1,far:360}),this.scene.fog=new Ur("#fff",260,900),this.build(n,s),this.plinth=new vc(this.data),this.scene.add(this.plinth.sides,this.dome.group,this.xray.markers,this.line,this.ambient,y,y.target),this.setSky(r),this.ctl=new xc(this.cam,this.canvas),this.ctl.addEventListener("change",()=>{this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.draw()}),this.listenForTaps(),this.ctl.addEventListener("start",()=>{this.touched=!0,cancelAnimationFrame(this.flying)}),this.resize=new ResizeObserver(()=>{let M=t.clientWidth,b=t.clientHeight;!M||!b||(_.setPixelRatio(Math.min(devicePixelRatio,2)),_.setSize(M,b,!1),this.cam.aspect=M/b,this.moveMiddle(),this.touched||this.fly(!0),this.draw())}),this.resize.observe(t)}plan;onRoom;onItem;style;cutaway;named;onSpot;free;onPin;canvas=document.createElement("canvas");renderer;scene=new Fr;cam=new Ye(36,1,2,1400);ctl;house;brick;roomLights=new Map;notes=new Map;panes;lamps;roomLamps=new Map;items=[];glows=gs;beam=new io;ambient=new to;dome=new Mc;sky;resize;pending=0;flying=0;aim="start";touched=!1;plinth;data;open;lifts;rooms;built=new Map;viewer=[-1,-1];names=document.createElement("div");labels=[];xray;marks=[];systemsOn=!1;spot;line=new ye;levels=[];air=document.createElement("div");heat;pins=[];degrees=[];tags=[];runs=[];pulses=[];beating=0;middle=new bt;focus;show(t){this.aim=t,this.touched=!1,this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches)}setStyle(t){t!==this.style&&(this.style=t,this.show(this.aim))}isUnder=()=>!!this.open&&We(this.open,this.plan.structure).z<0;isModel=()=>this.style==="isometric"&&this.aim!=="sky";dress(){let t=this.isModel(),e=this.renderer;e.clippingPlanes=t?this.plinth.planes:[],e.toneMapping=t?oo:ro,e.toneMappingExposure=t?1.1:1.15,this.plinth.sides.visible=t&&!this.isGlass()&&!this.isUnder(),this.lightRooms();let n=this.scene.fog;[n.near,n.far]=t?[1e6,2e6]:[260,900]}openFloor(t,e=!1){this.open=t,this.lifts=!t&&e?Xm(this.plan.structure):void 0,this.showRooms(),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.show("start"),this.draw()}get isApart(){return!!this.lifts}nearest=()=>this.open||this.lifts?7:14;setItems(t,e){this.xray.clear(),this.scene.remove(this.house),Io(this.house),this.build(t,e),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}build(t,e){let{root:n,brick:s,panes:r,lamps:o}=e0(this.data,t,e);this.items=t,this.brick=s,this.house=n,this.panes=r,this.lamps=o,Ku(n),this.scene.add(n),this.showRooms()}showRooms(){let t=this.open;this.stopRuns(),this.xray.clear();for(let{root:s}of this.built.values())this.scene.remove(s),Io(s);this.built.clear(),this.rooms=void 0;let e=(t?.rooms??[]).filter(s=>s.name&&s.kind!=="outdoor"),n=t?`3D model of the ${t.name.toLowerCase()}: ${e.map(s=>s.name).join(", ")}`:`3D model of the house${this.lifts?" with its floors pulled apart":""}`;this.canvas.setAttribute("aria-label",`${n}. Drag to turn it`),this.roomLights=new Map,this.roomLamps=new Map,this.labels=e.map(({id:s,name:r,rect:o,label:a=o})=>{let[l,c,h,d]=a,p=document.createElement("div");return{id:s,name:r,at:new N(l+h/2,0,-(c+d/2)),area:h*d,el:p}}).sort((s,r)=>r.area-s.area),this.writeNotes(),this.showSystems()}isGlass=()=>this.systemsOn||!!this.heat||!!this.spot;isCut=()=>this.cutaway&&!!this.open&&!this.isGlass();pullApart(t){let{structure:e}=this.plan;return e.floors.map(n=>{let s=this.built.get(n.id);if(!s){let r=this.items.map(o=>zu(o,e,t));s=Yu(this.plan,n,this.brick,r),s.root.position.y+=t.get(n.id),Ku(s.root),this.scene.add(s.root),this.built.set(n.id,s)}return s.root})}pickWalls(){let t=this.open;if(!t)return;let e=this.isCut(),n=e?this.viewer.join():"",s=this.built.get(n);s||(s=Yu(this.plan,t,this.brick,this.items,e?{low:_0,viewer:this.viewer}:void 0),Ku(s.root),this.scene.add(s.root),this.built.set(n,s));for(let{root:a}of this.built.values())a.visible=a===s.root;this.rooms=s.root,this.roomLights=s.lights,this.roomLamps=s.lamps;let{z:r,ceiling:o}=We(t,this.plan.structure);for(let{at:a}of this.labels)a.y=r+(e?_0:o)}turnWalls(){let{x:t,z:e}=this.cam.position.clone().sub(this.ctl.target).normalize(),n=(r,o)=>Math.abs(r)<.05?o:r>0?1:-1,s=[n(t,this.viewer[0]),n(-e,this.viewer[1])];s.join()!==this.viewer.join()&&(this.viewer=s,this.isCut()&&this.showWalls())}showWalls(){this.showSystems(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}setCutaway(t){this.cutaway=t,this.open&&this.showWalls()}setNames(t){this.named=t,this.showNames(),this.draw()}showNames(){this.names.replaceChildren(...[...this.named?this.labels:[],...this.shownDegrees(),...this.shownTags(),...this.levels,...this.pulses].map(t=>t.el),this.air,...this.pins.map(t=>t.el))}setFocus(t){this.focus=t,this.showNames(),this.draw()}shownDegrees=()=>this.named&&this.open?this.degrees.filter(({id:t})=>!this.notes.get(t)?.text):this.degrees;shownTags=()=>this.tags.filter(({id:t})=>this.named||t===this.focus);listenForTaps(){let t;this.canvas.addEventListener("pointerdown",e=>t=e.isPrimary&&e.button===0?e:void 0),this.canvas.addEventListener("pointercancel",()=>t=void 0),this.canvas.addEventListener("pointerup",e=>{let n=t&&e.isPrimary&&e.timeStamp-t.timeStamp<500&&Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)<8;if(t=void 0,this.spot){let o=n?this.spotAt(e):void 0;o&&this.onSpot(o);return}let s=n?this.itemAt(e):void 0;if(s)return this.onItem(s);let r=n?this.roomAt(e):void 0;r&&this.onRoom(r)})}itemAt({clientX:t,clientY:e}){let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a={id:"",far:CM},l=new N;for(let{id:c,points:h}of this.xray.tags)for(let d of h){if(l.copy(d).project(this.cam),l.z>=1)continue;let p=Math.hypot((l.x+1)/2*r+n-t,(1-l.y)/2*o+s-e);p<a.far&&(a={id:c,far:p})}return a.id||void 0}roomAt({clientX:t,clientY:e}){if(!this.rooms)return;let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a=new tr;a.setFromCamera(new bt((t-n)/r*2-1,1-(e-s)/o*2),this.cam);let l=a.intersectObject(this.rooms).find(({object:c})=>c instanceof ie);for(let c=l?.object??null;c&&c!==this.rooms;c=c.parent)if(this.notes.get(c.name)?.lights)return c.name}setSystems(t,e,n){this.marks=t,this.systemsOn=e,this.focus=n,this.showGlass()}setHeat(t){!t&&!this.heat||(this.heat=t,this.showGlass())}setSpot(t){let e=!!this.spot;if(this.spot=t,e!==!!t)return this.showGlass();this.drawLine(),this.showNames(),this.draw()}setPins(t){let e=new Map(this.pins.map(n=>[JSON.stringify(n.pin),n]));this.pins=t.map(n=>{let s=e.get(JSON.stringify(n));if(s)return s;let r=document.createElement("div");return r.append(f0(n,Wo(n),this.onPin)),{pin:n,el:r}}),this.showNames(),this.draw()}shows({floor:t,off:e}){return this.aim==="sky"?!1:!this.open||t===this.open.id&&e!=="above"&&(e!=="outside"||!this.isUnder())}placePins(t,e,n){let{structure:s}=this.plan;for(let{pin:r,el:o}of this.pins){let{spot:a}=r,l=s.floors.find(x=>x.id===a.floor),[c,h]=a.at,d=a.off==="above"?Po(l,s).z+(this.lifts?this.lifts.get(l.id)+fr:0):this.levelOf(l),p=new N(c,d+(a.off?.5:2.5),-h).project(this.cam),f=this.shows(a)&&p.z<1;if(o.style.visibility=f?"":"hidden",!f)continue;let[u,_]=[o.offsetWidth,o.offsetHeight],[g,m]=[(p.x+1)/2*t-u/2,(1-p.y)/2*e-_],{level:y}=r.cues[0].kind,b=(y==="info"?[[0,0]]:[0,-1,1,-2,2].flatMap(x=>[0,1,-1].map(S=>[S,x]))).map(([x,S])=>new DOMRect(g+x*(u+2),m+S*(_+2),u,_)),w=b.find(x=>n.every(S=>x.left>=S.right||x.right<=S.left||x.top>=S.bottom||x.bottom<=S.top));if(!w&&y==="info"){o.style.visibility="hidden";continue}let T=w??b[0];n.push(T),o.style.transform=`translate(${T.x.toFixed(1)}px, ${T.y.toFixed(1)}px)`}}setAir(t){this.air.hidden=!t;let e=document.createElement("span");e.className="air",e.textContent=t,this.air.replaceChildren(e),this.draw()}levelOf=t=>We(t,this.plan.structure).z+(this.lifts?.get(t.id)??0);drawLine(){for(let h of this.line.children)h.geometry.dispose(),h.material.dispose();if(this.line.clear(),this.levels=[],!this.spot)return;let[t,e]=this.spot,n=(h,d)=>{let p=new ie(h,new On({color:y0,transparent:!0,depthTest:!1,toneMapped:!1,side:we}));p.renderOrder=20,p.position.set(t,d,-e),this.line.add(p)},{floors:s}=this.plan.structure,r=new Map(s.map(h=>[h.id,this.levelOf(h)]));for(let h of this.plan.links?.readings?.places??[]){let d=s.find(p=>p.id===h.above);d&&r.set(h.id,Po(d,this.plan.structure).z+(this.lifts?this.lifts.get(d.id)+fr:0))}let o=dc(this.plan,[],this.spot).filter(({id:h})=>!this.open||h===this.open.id),a=o.map(({id:h})=>r.get(h)),l=Math.min(...a),c=this.open?l+We(this.open,this.plan.structure).ceiling:Math.max(...a)+2;n(new Ae(.13,.13,c-l,8),(c+l)/2),o.forEach(({id:h,name:d,room:p},f)=>{n(new es(.45,.75,32).rotateX(-Math.PI/2),a[f]+.1);let u=document.createElement("div"),_=document.createElement("span");_.className="tag",_.style.setProperty("--system",y0),_.textContent=this.plan.structure.floors.some(g=>g.id===h)?p:d,u.append(_),this.levels.push({id:h,at:new N(t,a[f],-e),el:u})})}spotAt({clientX:t,clientY:e}){let{left:n,top:s,width:r,height:o}=this.canvas.getBoundingClientRect(),a=new tr;return a.setFromCamera(new bt((t-n)/r*2-1,1-(e-s)/o*2),this.cam),(this.open?[this.open]:this.plan.structure.floors).flatMap(c=>{let h=a.ray.intersectPlane(new Fe(new N(0,1,0),-this.levelOf(c)),new N);return h&&Uu(c,[h.x,-h.z])?[{at:[h.x,-h.z],far:h.distanceTo(this.cam.position)}]:[]}).sort((c,h)=>c.far-h.far)[0]?.at}showGlass(){this.showSystems(),this.showLights(),this.dress(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}focusOn(t){let e=this.xray.tags.find(r=>r.id===t)?.at;if(!e)return;this.focus=t,this.showNames(),this.touched=!0,this.aim==="sky"&&(this.aim="start");let n=x0[this.style],s=this.cam.position.clone().sub(this.ctl.target).setLength(24*ki(36)/ki(n)).add(e);this.fly(matchMedia("(prefers-reduced-motion: reduce)").matches,{from:s,at:e.clone(),fov:n,area:this.free()[0]})}setRunning(t){this.runs=t,this.drawRuns(),this.showNames(),this.draw()}stopRuns(){cancelAnimationFrame(this.beating);for(let{pulse:t}of this.pulses)t.dispose();this.pulses=[]}drawRuns(){this.stopRuns();let t=[...this.built.values()].map(({root:e})=>e);this.pulses=this.runs.flatMap(({item:e,text:n})=>{if(this.open?e.floor!==this.open.id:!this.isGlass())return[];let s=[];for(let l of t)l.traverse(c=>{c.userData.item===e.id&&s.push(c)});let r=new Ql(e,this.levelOf(this.plan.structure.floors.find(l=>l.id===e.floor)),s);this.scene.add(r.root);let o=document.createElement("div"),a=document.createElement("span");return a.className="tag",a.style.setProperty("--system",hs),a.textContent=n,o.append(a),[{id:e.id,pulse:r,at:r.at,el:o}]}),this.pulses.length&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&this.beat()}beat(){let t=0,e=n=>{if(this.beating=requestAnimationFrame(e),!(n-t<1e3/IM)){t=n;for(let{pulse:s}of this.pulses)s.move(n/1e3);this.pending||this.renderer.render(this.scene,this.cam)}};this.beating=requestAnimationFrame(e)}showSystems(){this.stopRuns(),this.xray.clear(),this.pickWalls();let t=this.isCut(),e=this.open&&xr.indexOf(this.open.id),n=new Set(this.marks.filter(({item:a})=>this.lifts||a.floor===this.open?.id).map(({item:a})=>a.id)),{lifts:s}=this,r=this.isUnder()||!!s,o=new Map(this.items.flatMap(a=>a.level&&s?.has(a.level)?[[a.id,s.get(a.level)]]:[]));for(let a of this.house.children){let l=a.userData;a.position.y=o.get(l.item??"")??0,a.visible=!r&&!Qm(l,e)&&!(t&&l.storey===e&&t0(l,this.viewer))||n.has(l.item??"")}if(s){let a=this.marks.map(l=>({...l,item:zu(l.item,this.plan.structure,s)}));this.xray.show([this.house,...this.pullApart(s)],a,void 0,s,this.heat,this.isGlass())}else this.xray.show(this.rooms?[this.house,this.rooms]:[this.house],this.marks,this.open,void 0,this.heat,this.isGlass());this.beam.castShadow=!this.isGlass(),this.tags=this.xray.tags.map(({id:a,name:l,color:c,at:h})=>{let d=document.createElement("div"),p=document.createElement("span");return p.className="tag",p.style.setProperty("--system",c),p.textContent=l,d.append(p),{id:a,at:h,el:d}}),this.degrees=this.xray.heatTags.map(({spot:{id:a,text:l,humidity:c,color:h},name:d,at:p})=>{let f=document.createElement("div"),u=document.createElement("span");u.className="degrees",u.style.setProperty("--system",h);let _=document.createElement("small");return _.textContent=c??"",u.append(d?`${d} ${l}`:l,...c?[_]:[]),f.append(u),{id:a,at:p,el:f}}),this.drawLine(),this.drawRuns(),this.showNames()}setNotes(t){this.notes=t,this.writeNotes(),this.draw()}writeNotes(){for(let{id:t,name:e,el:n}of this.labels){let s=this.notes.get(t),r=s?.lights?"button":"span",o=n.firstElementChild;if(o?.localName!==r&&(o=document.createElement(r),r==="button"&&(o.type="button",o.dataset.room=t,o.addEventListener("click",()=>this.onRoom(t))),n.replaceChildren(o)),o.replaceChildren(e),s?.lights){let a=document.createElement("i");a.className=s.on?"bulb on":"bulb",o.prepend(a),o.setAttribute("aria-label",[e,s.spoken,`${s.on} of ${s.lights} lights on`].filter(Boolean).join(", "))}if(s?.text){let a=document.createElement("small");a.textContent=s.text,o.append(a)}}}placeNames(){let{clientWidth:t,clientHeight:e}=this.canvas,n=[],s=({id:d})=>this.notes.has(d)?0:1,r=({id:d})=>d===this.focus?0:1,o=this.named?this.labels:[],a=this.shownTags(),l=[...this.pulses,...this.levels,...a.sort((d,p)=>r(d)-r(p))],c=[...l,...this.shownDegrees(),...[...o].sort((d,p)=>s(d)-s(p))],h=c.map(({el:d})=>[d.offsetWidth,d.offsetHeight]);this.placePins(t,e,n),this.placeAir(t,e,n),c.forEach(({at:d,el:p},f)=>{let u=d.clone().project(this.cam),[_,g]=h[f],m=new DOMRect((u.x+1)/2*t-_/2,(1-u.y)/2*e-g*(f<l.length?1.6:.5),_,g),y=()=>u.z<1&&n.every(b=>m.left>b.right||m.right<b.left||m.top>b.bottom||m.bottom<b.top),M=y();!M&&f<this.pulses.length&&(m.y+=g*3.4,M=y()),M&&n.push(m),p.style.visibility=M?"":"hidden",p.style.transform=`translate(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px)`})}placeAir(t,e,n){let{floors:s}=this.plan.structure,r=this.open??(this.lifts?s.reduce((g,m)=>this.levelOf(m)<this.levelOf(g)?m:g):void 0),o=r?this.boxOf(r):new un(new N(0,0,-this.data.back1),new N(this.data.W,0,0)),a=r?this.levelOf(r):0,h=[o.min.x-Sc,o.max.x+Sc].flatMap(g=>[o.min.z-Sc,o.max.z+Sc].map(m=>new N(g,a,m))).reduce((g,m)=>m.distanceTo(this.cam.position)<g.distanceTo(this.cam.position)?m:g).project(this.cam),d=!this.air.hidden&&this.aim!=="sky"&&h.z<1;if(this.air.style.visibility=d?"":"hidden",!d)return;let[p,f]=[this.air.offsetWidth,this.air.offsetHeight],u=Re.clamp((h.x+1)/2*t-p/2,12,Math.max(12,t-p-12)),_=Re.clamp((1-h.y)/2*e-f/2,72,Math.max(72,e-f-(t>=600?80:28)));n.push(new DOMRect(u,_,p,f)),this.air.style.transform=`translate(${u.toFixed(1)}px, ${_.toFixed(1)}px)`}setGlows(t){this.glows=t,this.showLights(),this.draw()}showLights(){let t=1-Re.smoothstep(this.sky.sun.altitude,-6,10),e=s=>s?Hi(s)*(.1+1.1*t):0,n=(s,r)=>{s.emissiveIntensity=e(r),r&&s.emissive.copy(pr(r.color))};for(let[s,r]of this.panes)n(r,this.glows.windows.get(s));for(let[s,{color:r}]of this.roomLights){let o=this.glows.rooms.get(s);r.value.set(0),o&&r.value.copy(pr(o.color)).lerp(new Qt("#fff"),.35),r.value.multiplyScalar(o?Hi(o)*(.35+1.5*t):0)}for(let[s,{glass:r,lights:o,halo:a}]of[...this.lamps,...this.roomLamps]){let l=this.glows.lamps.get(s);n(r,l),a&&(r.emissiveIntensity=l?Hi(l)*(.7+.6*t):0,a.opacity=l?Hi(l)*(.3+.35*t):0,l&&a.color.copy(pr(l.color)));for(let{light:c,power:h}of o)c.intensity=h*e(l),l&&c.color.copy(pr(l.color))}}setSky(t){this.sky=t;let e=Du(t);this.dome.set(t,e),this.scene.fog.color.copy(pr(e.horizon)),this.beam.color.copy(pr(e.beam)),this.beam.intensity=e.power,this.beam.position.set(...e.from).multiplyScalar(170).add(this.beam.target.position);let n=e.stars;this.ambient.color.set("#dcebf5").lerp(new Qt("#8fa6d8"),n),this.ambient.groundColor.set("#a39d86").lerp(new Qt("#5a6076"),n),this.lightRooms(),this.showLights(),this.renderer.shadowMap.needsUpdate=!0,this.draw()}lightRooms(){let{ambient:t,stars:e}=Du(this.sky),n=this.open?Math.max(t,PM):t;this.ambient.intensity=n*(this.isModel()?1.25+.5*e:1)}dispose(){cancelAnimationFrame(this.pending),cancelAnimationFrame(this.flying),this.stopRuns(),this.resize.disconnect(),this.ctl.dispose(),this.spot=void 0,this.drawLine(),this.xray.clear(),Io(this.house);for(let{root:t}of this.built.values())Io(t);this.beam.dispose(),this.dome.dispose(),this.plinth.dispose(),this.renderer.dispose(),this.renderer.forceContextLoss(),this.canvas.remove(),this.names.remove()}draw=()=>{this.pending||=requestAnimationFrame(()=>{this.pending=0,this.dome.follow(this.cam,this.renderer.getPixelRatio()),this.renderer.render(this.scene,this.cam),this.placeNames()})};focusLens(){let t=this.cam.position.distanceTo(this.ctl.target),e=Math.max(1,ki(36)/ki(this.cam.fov));this.ctl.minDistance=this.nearest()*e,this.ctl.maxDistance=230*e,[this.cam.near,this.cam.far]=t>500?[t*.5,t*2]:[2,1400],this.cam.updateProjectionMatrix()}keepAboveGround(){let{target:t}=this.ctl,e=this.cam.position.distanceTo(t);this.ctl.maxPolarAngle=Math.acos(Re.clamp(($u-t.y)/e,-.95,.95))}pose(){let{W:t,back1:e}=this.data;if(this.aim==="sky")return this.skyPose();if(this.open)return this.roomPose(this.open,(this.style==="isometric"?RM:AM)[this.aim]);if(this.lifts)return this.apartPose(this.lifts,g0[this.aim]);if(this.style==="isometric")return this.modelPose(g0[this.aim]);let n=this.aim==="start"?new N(t/2-3,5,-11):this.aim==="front"?new N(t/2-1,5,0):new N(t/2,8,-e/2+3);return{at:n,from:new N(...EM[this.aim]).setLength(this.distance(this.aim)).add(n),fov:36}}roomPose=(t,e)=>this.fit(this.boxOf(t),e);apartPose(t,e){let n=new un;for(let s of this.plan.structure.floors)n.union(this.boxOf(s).translate(new N(0,t.get(s.id),0)));return(this.heat?.above.length||this.spot)&&(n.max.y+=fr+1),this.fit(n,e)}boxOf(t){let{z:e,ceiling:n}=We(t,this.plan.structure),s=new un;for(let{kind:r,rect:o}of t.rooms){if(r!=="room")continue;let[a,l,c,h]=o;s.expandByPoint(new N(a-t.wall,e,-(l-t.wall))),s.expandByPoint(new N(a+c+t.wall,e+n,-(l+h+t.wall)))}return s}modelPose(t){let{W:e,back1:n,frontPorch:s,top:r}=this.data;return this.fit(new un(new N(-6,-5,-n-6),new N(e+4,r+2,-s.rect[2]+4)),t,.84)}moveMiddle(){let{clientWidth:t,clientHeight:e}=this.canvas;t&&e&&this.cam.setViewOffset(t,e,-this.middle.x,-this.middle.y,t,e)}fit(t,e,n=.94){let s=x0[this.style],r=t.getCenter(new N),o=new N(...e).normalize(),a=new N(0,1,0).cross(o).normalize(),l=o.clone().cross(a),c=this.canvas.clientHeight||1,h=({w:_,h:g})=>{let[m,y]=[_,g].map(b=>ki(s)*n*b/c),M=0;for(let b=0;b<8;b++){let w=new N(...[0,1,2].map(T=>(b&1<<T?t.max:t.min).getComponent(T))).sub(r);M=Math.max(M,w.dot(o)+Math.max(Math.abs(w.dot(a))/m,Math.abs(w.dot(l))/y))}return M},[d,p]=this.free().map(_=>[h(_),_]).reduce((_,g)=>g[0]<_[0]?g:_),f=Math.min(1,h({...p,w:1e6})/d)*p.h,u=Re.clamp((c-f)/2,p.y,p.y+p.h-f);return{at:r,from:o.multiplyScalar(d).add(r),fov:s,area:{...p,y:u,h:f}}}skyPose(){let{W:t,back1:e,site:n}=this.data,{sun:s,moon:r}=this.sky,o=s.altitude>-1?s:r.altitude>3&&r.lit>.03?r:void 0,[a,,l]=o?.direction??hc(180,0,uc(n)),c=new N(a,0,l).normalize(),h=new N(t/2,0,-e/2).addScaledVector(c,-75);h.add(new N(-c.z,0,c.x).multiplyScalar(22)).setY($u);let d=Re.degToRad(Re.clamp((o?.altitude??45)-18,12,55));return{from:h,at:h.clone().addScaledVector(c,75).setY($u+75*Math.tan(d)),fov:60}}distance(t){let e=36*Math.PI/360,n=Math.atan(Math.tan(e)*this.cam.aspect),s={front:14,back:15,start:25,top:24,left:34,right:34}[t],r={front:30,back:34,start:38,top:12,left:12,right:12}[t];return Math.max(s/Math.tan(n),(t==="top"?36:19)/Math.tan(e))+r}fly(t,e=this.pose()){cancelAnimationFrame(this.flying),this.dress();let n=e.at,s=new jn().setFromVector3(e.from.clone().sub(n)),r=this.cam.fov,o=e.fov/r,a=new jn().setFromVector3(this.cam.position.clone().sub(this.ctl.target)),l=[a.radius*ki(r),s.radius*ki(e.fov)],c=this.ctl.target.clone(),{clientWidth:h,clientHeight:d}=this.canvas,p=this.middle.clone(),{x:f,y:u,w:_,h:g}=e.area??{x:0,y:0,w:h,h:d},m=new bt(f+_/2-h/2,u+g/2-d/2),y=performance.now(),M=s.theta-a.theta;M-=Math.round(M/(2*Math.PI))*2*Math.PI;let b=w=>{let T=t?1:Math.min(1,Math.max(0,w-y)/600),x=T*T*(3-2*T);this.cam.fov=r*o**x,this.middle.lerpVectors(p,m,x),this.moveMiddle();let S=(l[0]+(l[1]-l[0])*x)/ki(this.cam.fov),P=new jn(S,a.phi+(s.phi-a.phi)*x,a.theta+M*x);this.ctl.target.lerpVectors(c,n,x),this.cam.position.setFromSpherical(P).add(this.ctl.target),this.focusLens(),this.keepAboveGround(),this.turnWalls(),this.ctl.update(),this.draw(),T<1&&(this.flying=requestAnimationFrame(b))};b(y)}};var Ju=class extends HTMLElement{house;problem="";versionChecked=!1;houseJson="";lastHass;items=[];lit;glows=gs;sensors;readings=new Map;view="3d";floor=0;inside=!1;heat;heatPanel;spot;spotPanel;watch;cues=[];cuesOn=new Set(Rn.filter(t=>t.on).map(t=>t.id));cueText="";cuePanel;alerts;examples=!1;asked=0;runs=[];live;runsOpen=!1;setting=[];apart=!1;style3d="isometric";cutaway=!0;named=!1;three;zoom;stage;places;placesToggle;tabs=[];bar;opened;roomPanel;room;roomText="";notesText="";modes;levels;choices;picked;look;tick=0;skyPanel;back=document.createElement("button");near=!1;item;systems=new tc(()=>{this.item=void 0,this.showSystems()},t=>this.findItem(t),t=>this.showBack(t));day;time;now;constructor(){super();let t=this.attachShadow({mode:"open"});t.innerHTML=`<style>${cd}</style><ha-card><div class="stage"></div>
      <div class="outer" hidden><button type="button" aria-controls="places"></button><dl class="places" id="places" hidden></dl></div>
      <div class="live"><div class="alerts" role="status"></div><div class="running" role="status"></div></div>
      <div class="corner"><div class="set modes" role="group" aria-label="View"></div>
      <div class="set levels" role="group" aria-label="Floor"></div></div></ha-card>`;let e=t.querySelector("ha-card");this.stage=t.querySelector(".stage"),this.places=t.querySelector(".places"),this.live=t.querySelector(".running"),this.alerts=t.querySelector(".alerts"),this.live.style.setProperty("--running",hs),this.placesToggle=t.querySelector(".outer button"),this.modes=t.querySelector(".modes"),this.levels=t.querySelector(".levels"),this.bar=document.createElement("div"),this.bar.className="bar",this.cuePanel=this.addTab("cues","Cues","bell"),this.cuePanel.classList.add("cues");let n=this.addTab("view","View","rotate");n.innerHTML='<div class="sides" role="group" aria-label="Side of the house"></div><div class="set looks" role="group" aria-label="Look of the 3D view"></div><div class="set looks walls" role="group" aria-label="Walls of the rooms"></div>',this.choices=n.querySelector(".sides"),this.addTab("systems","Systems","systems").append(this.systems.element),this.back.type="button",this.back.className="back",this.back.hidden=!0,this.back.append(ri("back"),"All systems"),this.back.addEventListener("click",()=>this.systems.showAll()),this.tab("systems").panel.querySelector("header").prepend(this.back),this.tab("systems").panel.querySelector(".close").before(this.labelsButton()),this.heatPanel=this.addTab("heat","Heat map","heat"),this.heatPanel.classList.add("heat-map"),this.spotPanel=this.addTab("spot","Line up","floors");let s=document.createElement("button");s.type="button",s.className="off",s.textContent="Turn off",s.addEventListener("click",()=>{this.closePanel(),this.pickSpot(void 0)}),this.tab("spot").panel.querySelector(".close").before(s),this.skyPanel=this.addTab("sky","Sky","sky"),this.skyPanel.innerHTML=`<div class="seasons"><div class="set" role="group" aria-label="Season"></div><button type="button" class="now">Now</button></div>
      <label>Day <input type="range" class="day" min="1" step="1" /><output></output></label>
      <label>Time <input type="range" class="time" min="0" max="1439" step="5" /><output></output></label>
      <p></p>`;let r=this.makePanel("room","Lights");this.roomPanel=r.querySelector(".content"),e.append(r,...this.tabs.map(a=>a.panel),this.bar),this.day=t.querySelector(".day"),this.time=t.querySelector(".time"),this.now=t.querySelector(".now"),this.placesToggle.addEventListener("click",()=>this.showPlaces(!!this.places.hidden)),this.stage.addEventListener("pointerdown",()=>this.showPlaces(!1)),t.addEventListener("keydown",a=>{a.key==="Escape"&&this.opened&&this.closePanel()}),this.now.addEventListener("click",()=>this.pick(void 0)),this.day.addEventListener("input",()=>this.pick({day:this.day.valueAsNumber})),this.time.addEventListener("input",()=>this.pick({minutes:this.time.valueAsNumber}));let o=Object.keys(Cu);this.fill(t.querySelector(".seasons .set"),o.map(a=>[a,()=>this.pick({day:Mm(a,this.local().year,this.place().latitude)})]))}addTab(t,e,n){let s=this.makePanel(t,e),r=document.createElement("button");r.type="button",r.setAttribute("aria-controls",`panel-${t}`),r.setAttribute("aria-expanded","false");let o=document.createElement("span");o.textContent=e;let a=document.createElement("i"),l=document.createElement("b");return l.className="badge",l.hidden=!0,a.append(ri(n),l),r.append(a,o),r.addEventListener("click",()=>{this.opened===t&&t==="systems"&&this.systems.paging?this.systems.showAll():this.openPanel(this.opened===t?void 0:t)}),this.bar.append(r),this.tabs.push({id:t,button:r,label:o,panel:s}),s.querySelector(".content")}markTab(t,e,n="",s){let{button:r,label:o,panel:a}=this.tab(t),l=a.getAttribute("aria-label");o.textContent=e&&s||l,r.classList.toggle("picked",!!e),r.querySelector(".badge").hidden=!e,r.querySelector(".badge").textContent=n,r.setAttribute("aria-label",e??l)}tab=t=>this.tabs.find(e=>e.id===t);makePanel(t,e){let n=document.createElement("section");n.className="panel",n.id=`panel-${t}`,n.hidden=!0,n.setAttribute("aria-label",e);let s=document.createElement("header"),r=document.createElement("h2");r.textContent=e;let o=document.createElement("button");o.type="button",o.className="close",o.setAttribute("aria-label","Close"),o.append(ri("close")),o.addEventListener("click",()=>this.closePanel()),s.append(r,o);let a=document.createElement("div");return a.className="content",n.append(s,a),n}openPanel(t){t==="sky"&&this.goOutside(),t==="systems"&&this.systems.paging&&this.systems.showAll(),t==="heat"&&!this.heat&&this.pickHeat("rooms"),t==="spot"&&!this.spot&&this.startLineUp(),this.opened=t,t!=="cues"&&(this.examples=!1),this.showPlaces(!1),t!=="room"&&(this.room=void 0),this.shadowRoot.querySelector("ha-card").classList.toggle("beside",t!==void 0);for(let e of this.shadowRoot.querySelectorAll(".panel"))e.hidden=e.id!==`panel-${t}`;for(let e of this.tabs)e.button.setAttribute("aria-expanded",String(e.id===t));this.shadowRoot.querySelector(`#panel-${t} .content`)?.scrollTo(0,0),this.showCues()}goOutside(){this.view==="3d"&&!this.inside&&!this.isApart()||(this.view="3d",this.three?this.pickLevel(void 0):(this.inside=this.apart=!1,this.render()))}showBack(t){this.back.hidden=!t,this.tab("systems").panel.querySelector("h2").hidden=t,t?this.back.focus({preventScroll:!0}):this.near&&this.three?.show("start"),this.near=!1}closePanel(){let{opened:t,room:e}=this;this.openPanel(void 0),(this.tabs.find(s=>s.id===t)?.button??this.stage.querySelector(`button[data-room="${e}"], [data-tap="${e}"]`)??this.stage.querySelector("canvas"))?.focus({preventScroll:!0})}showPlaces(t){this.places.hidden=!t,this.runsOpen&&(this.runsOpen=!1,this.nameRuns()),this.placesToggle.setAttribute("aria-expanded",String(t))}set layout(t){this.toggleAttribute("fills",t==="panel"||t==="grid")}setConfig(t){if(t.view&&t.view!=="3d"&&t.view!=="2d")throw new Error('House Twin: "view" must be 3d or 2d.');if(t.style&&!Ec.includes(t.style))throw new Error('House Twin: "style" must be isometric or perspective.');this.style.setProperty("--house-twin-height",t.height??"");let e=JSON.stringify([t.house,t.view,t.style]);if(e!==this.houseJson){this.houseJson=e,this.versionChecked=!1,this.house=void 0,this.problem="",this.items=[],this.lit=void 0,this.glows=gs,this.sensors=void 0,this.readings=new Map,this.runs=[],this.watch=void 0,this.cues=[],this.asked=0,this.view=t.view??"3d",this.style3d=t.style??"isometric",this.floor=Math.max(0,t.house.structure.floors.findIndex(n=>(n.z??0)>=0)),this.inside=this.apart=!1,this.spot=void 0;try{this.house=zm(t.house),this.items=this.itemsNow(),this.systems.set(vu(this.house,this.items)),this.lit=new Bo(this.house),this.glows=this.glowsNow(),this.sensors=new zo(this.house.links??{}),this.readings=this.readingsNow(),this.runs=mu(this.items,this.lastHass?.states??{}),this.watch=new Ho(this.house,this.items),this.cues=this.cuesNow()}catch(n){this.problem=n.message}this.isConnected&&this.render()}}set hass(t){let e=JSON.stringify(this.place());this.lastHass=t,this.checkVersion(),JSON.stringify(this.place())!==e?this.refresh():this.refreshItems(),this.refreshGlows(),this.refreshReadings(),this.refreshRuns(),this.refreshCues(),this.showNotes(),this.writeRoom()}place(){let{latitude:t=40,longitude:e=0,time_zone:n="UTC"}=this.lastHass?.config??{};return{latitude:t,longitude:e,time_zone:n}}local(){return this.picked??wo(new Date,this.place().time_zone)}moment(){return this.picked?_m(this.picked,this.place().time_zone):new Date}sky(){return Om(this.moment(),this.place(),uc(this.house.structure.outside.site))}itemsNow(){return hd(this.house,ic(this.local()),t=>this.lastHass?.states[t]?.state==="on")}glowsNow(){return!this.lastHass||!this.lit?gs:{...this.lit.now(this.lastHass),lamps:wd(this.items,this.lastHass.states)}}refreshGlows(){let t=this.glowsNow(),e=({rooms:n,windows:s,lamps:r})=>JSON.stringify([[...n],[...s],[...r]]);e(t)!==e(this.glows)&&(this.glows=t,this.showGlows())}showGlows(){this.three?.setGlows(this.glows);let t=this.stage.querySelector("svg");t&&Jp(t,this.glows)}readingsNow(){return this.lastHass&&this.sensors?this.sensors.now(this.lastHass):new Map}refreshReadings(){let t=this.readingsNow(),e=Ed(this.lastHass?.states??{});JSON.stringify([[...t],e])!==JSON.stringify([[...this.readings],this.setting])&&(this.readings=t,this.setting=e,this.showReadings(),this.showHeat())}refreshRuns(){let t=mu(this.items,this.lastHass?.states??{});t.map(e=>e.text).join()!==this.runs.map(e=>e.text).join()&&(this.runs=t,this.showRuns())}cuesNow(){return this.lastHass&&this.watch?this.watch.now(this.lastHass):[]}refreshCues(){this.cues=this.cuesNow(),this.askHistory(),this.showCues()}async askHistory(){let{watch:t,lastHass:e}=this,n=t?.lasting??[];if(!t||!e||!n.length||document.hidden||Date.now()-this.asked<5*6e4)return;this.asked=Date.now();let s=Math.max(...Rn.map(r=>r.minutes??0));try{let r=await e.callWS({type:"history/history_during_period",start_time:new Date(this.asked-s*6e4).toISOString(),entity_ids:n,minimal_response:!0,no_attributes:!0,significant_changes_only:!1});t.learn(r??{},this.asked)}catch(r){console.warn("House Twin: could not read the history",r)}t===this.watch&&(this.cues=this.cuesNow(),this.showCues())}shownCues(){if(this.opened!=="cues")return[];let t=this.cues.filter(({kind:e})=>this.cuesOn.has(e.id)).flatMap(({cues:e})=>e);return[...this.examples?this.watch?.examples()??[]:[],...t]}showCues(t=!1){if(!this.house)return;let e=this.shownCues(),n=JSON.stringify([e,this.cues,[...this.cuesOn],this.examples]);if(n===this.cueText&&!t)return;this.cueText=n;let s=Pd(e),r=()=>this.openPanel("cues");this.three?.setPins(s);let o=this.stage.querySelector("svg");o&&em(o,this.house.structure.floors[this.floor],s,r);let a=Rd(e.filter(h=>!h.example)).map(h=>({...h,example:!1}));this.examples&&a.unshift({level:"now",text:"Example, not real",example:!0});let l=a.map(h=>h.text).join();this.alerts.dataset.text!==l&&(this.alerts.dataset.text=l,this.alerts.replaceChildren(...a.map(({level:h,text:d,example:p})=>{let f=document.createElement("button");return f.type="button",f.className=`alert ${h}${p?" example":""}`,f.append(document.createElement("i"),d),f.addEventListener("click",r),f})));let c=e.filter(h=>h.kind.level!=="info"&&!h.example).length;this.markTab("cues",c?`Cues, ${c} to look at`:void 0,String(c),"Cues"),this.fillCues()}fillCues(){if(!this.cuePanel.childElementCount){let t=Rn.map(n=>{let s=document.createElement("div");s.className="cue-row";let r=document.createElement("i");r.className=`cue ${n.level}`,r.append(ri(n.icon));let o=document.createElement("div");o.className="part",o.dataset.kind=n.id;let a=document.createElement("button");return a.type="button",a.className="switch",a.setAttribute("role","switch"),a.setAttribute("aria-label",`Show ${n.name.toLowerCase()}`),a.addEventListener("click",()=>{this.cuesOn.delete(n.id)||this.cuesOn.add(n.id),this.showCues()}),s.append(r,o,a),s}),e=document.createElement("button");e.type="button",e.className="now example",e.textContent="Show example alarms",e.addEventListener("click",()=>{this.examples=!this.examples,this.showCues()}),this.cuePanel.append(...t,e)}for(let t of Rn){let e=this.cuePanel.querySelector(`[data-kind="${t.id}"]`);e.nextElementSibling.setAttribute("aria-checked",String(this.cuesOn.has(t.id)));let n=this.cues.find(s=>s.kind===t);e.replaceChildren(t.name,...(n?Cd(n):[]).map(s=>{let r=document.createElement("small");return r.textContent=s,r}))}this.cuePanel.querySelector(".example").setAttribute("aria-pressed",String(this.examples))}showRuns(){if(!this.house)return;this.three?.setRunning(this.runs);let t=this.stage.querySelector("svg");t&&nm(t,this.house.structure.floors[this.floor],this.runs),this.nameRuns()}nameRuns(){let{floors:t}=this.house.structure,e=this.view==="2d"||this.inside?t[this.floor].id:void 0,n=this.runs.filter(({item:a})=>e?a.floor!==e:!this.isGlass()),s=(a,l)=>{let c=document.createElement("button");return c.type="button",c.append(document.createElement("i"),a),c.addEventListener("click",l),c},r=n.map(({item:a,text:l})=>s(l,()=>this.pickLevel(t.findIndex(c=>c.id===a.floor))));if(r.length<2)return this.live.replaceChildren(...r);let o=s(`${r.length} running`,()=>{this.runsOpen=!this.runsOpen,this.nameRuns(),this.live.querySelector("button").focus({preventScroll:!0})});o.append(ri("down")),o.setAttribute("aria-expanded",String(this.runsOpen)),this.live.replaceChildren(o,...this.runsOpen?r:[])}startLineUp(){this.spot=Fm(this.house.structure.floors[this.floor]),this.three&&this.pickLevel("apart"),this.showSpot()}pickSpot(t){this.spot=t,this.showSpot()}showSpot(){if(!this.house)return;this.markTab("spot",this.spot&&"Line up, on"),this.three?.setSpot(this.spot),this.offerApart();let t=this.stage.querySelector("svg");if(t&&tm(t,this.spot,n=>this.pickSpot(n)),!this.spot)return this.spotPanel.replaceChildren();let e=document.createElement("ol");e.className="levels-at",e.append(...dc(this.house,this.items,this.spot).map(({name:n,room:s,where:r,things:o})=>{let a=document.createElement("li"),l=document.createElement("span");l.textContent=Oc(n);let c=document.createElement("div"),h=document.createElement("b");h.textContent=s,c.append(h);for(let d of[r,o.length?`Here: ${o.join(", ")}`:void 0]){if(!d)continue;let p=document.createElement("small");p.textContent=d,c.append(p)}return a.append(l,c),a})),this.spotPanel.replaceChildren(e)}pickHeat(t){this.heat=t,this.showHeat()}showHeat(){if(!this.house)return;let t=mm(this.house,this.readings);this.tab("heat").button.hidden=!t.length,!t.length&&this.opened==="heat"&&this.openPanel(void 0);let e=this.heat&&gm(this.house,this.readings,this.heat);this.markTab("heat",this.heat&&"Heat map, on"),this.three?.setHeat(e),this.offerApart();let n=this.stage.querySelector("svg");if(n){let f=this.house.structure.floors[this.floor];jp(n,f,e),rm(n,f,e?.notes??this.readings)}let s=this.heatPanel.querySelector(".set");s||(this.heatPanel.innerHTML='<div class="set" role="group" aria-label="Compare each room"></div><div class="scale"></div>',s=this.heatPanel.querySelector(".set"));let r=[["Off",void 0],["vs rooms","rooms"],...t.includes("outside")?[["vs outside","outside"]]:[]],o=r.findIndex(([,f])=>f===this.heat);s.children.length===r.length?[...s.children].forEach((f,u)=>f.setAttribute("aria-pressed",String(u===o))):this.fill(s,r.map(([f,u])=>[f,()=>this.pickHeat(u)]),o);let a=this.heatPanel.querySelector(".scale");if(a.hidden=!e,!e)return;let l=(f,u="",..._)=>{let g=document.createElement(f);return g.append(...u?[u]:[],..._),g},c=l("div");c.className="ramp",c.style.background=pm;let h=l("div","",l("span",`${e.ends} colder`),l("b",`${e.middle.name} ${e.middle.text}`),l("span",`${e.ends} warmer`));h.className="ends";let d=l("tr","",...["Room","Now","Humidity",e.mode==="rooms"?"vs rooms":"vs outside"].map(f=>l("th",f))),p=e.list.map(f=>{let u=l("i");u.className="swatch",u.style.setProperty("--system",f.color);let _=[f.text,f.humidity??"",e.mode==="rooms"?f.toRooms:f.toOutside].map(m=>l("td",m)),g=l("th","",u,new Text(f.name));return g.setAttribute("scope","row"),l("tr","",g,..._)});a.replaceChildren(c,h,l("table","",l("thead","",d),l("tbody","",...p)))}showReadings(){if(!this.house)return;let{floors:t}=this.house.structure,e=this.stage.querySelector("svg"),n=this.readings.get(Wn)??[];this.three?.setAir(n.length?`Outside  ${n.map(l=>l.text).join("  ")}`:""),e&&Qp(e,n);let s=Go(this.house.links??{},t,this.readings).filter(({place:l})=>l.id!==Wn),r=l=>l.map(c=>{let h=document.createElement("dd");return h.textContent=c.text,h.setAttribute("aria-label",`${c.name} ${c.text}`),h}),[o,...a]=[...this.setting.map(({text:l,running:c})=>({name:"",text:l,spoken:`${l}${c?", running now":""}`,readings:[]})),...s.map(({place:l,readings:c})=>({name:l.name,text:c.map(h=>h.text).join("  "),spoken:[l.name,...c.map(h=>`${h.name} ${h.text}`)].join(", "),readings:c}))];if(this.placesToggle.parentElement.hidden=!o,this.placesToggle.disabled=!a.length,a.length||this.showPlaces(!1),o){let l=document.createElement("b");l.textContent=o.text;let c=document.createElement("small");c.textContent=this.setting[0]?.running?"Running":"",this.placesToggle.replaceChildren(...o.name?[o.name]:[],l,...c.textContent?[c]:[],...a.length?[ri("down")]:[]),this.placesToggle.setAttribute("aria-label",[o.spoken,...a.length?["more places"]:[]].join(", "))}this.places.replaceChildren(...a.map(({name:l,text:c,readings:h})=>{let d=document.createElement("div"),p=document.createElement("dt");return p.textContent=l||c,d.append(p,...r(h)),d}))}pick(t){this.picked=t&&{...this.local(),...t},this.refresh()}refresh(){!this.house||!this.isConnected||(this.writeWhen(),this.refreshItems(),this.three?.setSky(this.sky()))}refreshItems(){if(!this.house)return;let t=this.itemsNow(),e=Ru(this.local(),this.place().latitude),n=t.map(r=>r.id).join()===this.items.map(r=>r.id).join();if(n&&e===this.look)return;this.items=t,this.look=e;let s=this.systems.set(vu(this.house,t));this.isConnected&&(this.three?this.three.setItems(t,e):n||this.render(),s&&this.showSystems())}showSystems(){let{size:t}=this.systems.on;this.systems.outline(this.item);let{filter:e}=this.systems;this.markTab("systems",t?e??`Systems, ${t} on`:void 0,e?"":String(t),e),this.three?.setSystems(this.systems.marks,!!t,this.item),this.offerApart();let n=this.stage.querySelector("svg");n&&im(n,this.house.structure.floors[this.floor],this.systems.marks,{focus:this.item,named:this.named,tapped:s=>this.pickItem(s)})}pickItem(t){this.item=t===this.item?void 0:t,this.systems.outline(this.item),this.three?this.three.setFocus(this.item):this.showSystems()}findItem(t){let e=this.house.structure.floors.findIndex(n=>n.id===t.floor);(this.view==="2d"||this.inside)&&e!==this.floor&&this.pickLevel(e),this.near=!!this.three,this.item=t.id,this.systems.outline(this.item),this.three?this.three.focusOn(t.id):(this.zoom?.reset(),this.showSystems())}writeWhen(){let t=this.local(),e=this.moment(),n=this.place(),[s,r]=[vm(t),Au(t)],o=this.picked?.day===wo(new Date,n.time_zone).day;this.markTab("sky",this.picked&&`Sky, ${s}, ${r}`,"",o?r:s),this.now.disabled=!this.picked,this.day.max=String(ym(t.year));for(let[f,u,_]of[[this.day,t.day,s],[this.time,t.minutes,r]])f.value=String(u),f.setAttribute("aria-valuetext",_),f.nextElementSibling.textContent=_;let a=(Date.UTC(t.year,0,t.day,0,t.minutes)-e.getTime())/6e4,{rise:l,set:c}=Um(e,n,Math.round(a)),h=f=>Au(wo(f,n.time_zone)),{moon:d}=this.sky(),p=l&&c?`Sunrise ${h(l)}, sunset ${h(c)}. `:"";this.skyPanel.querySelector("p").textContent=`${p}Moon ${Math.round(d.lit*100)}% lit, ${d.altitude>0?"up":"below the horizon"}.`}onVisible=()=>{document.hidden||(this.picked||this.refresh(),this.isConnected&&this.refreshCues())};onReturn=()=>{document.hidden||(this.versionChecked=!1,this.checkVersion(),this.onVisible())};async checkVersion(){if(!(this.versionChecked||!this.lastHass||!this.isConnected)){this.versionChecked=!0;try{let t=Bm(import.meta.url,await this.lastHass.callWS({type:"lovelace/resources"}));t&&km(t,sessionStorage,location)}catch(t){console.warn("House Twin: could not check for a new version",t)}}}connectedCallback(){this.versionChecked=!1,(this.house||this.problem)&&this.render(),this.checkVersion(),clearInterval(this.tick),this.tick=window.setInterval(this.onVisible,6e4),document.addEventListener("visibilitychange",this.onReturn)}disconnectedCallback(){this.clear(),clearInterval(this.tick),document.removeEventListener("visibilitychange",this.onReturn)}getCardSize(){return 9}getGridOptions(){return{columns:"full",rows:8,min_rows:5}}clear(){this.opened==="room"&&this.openPanel(void 0),this.three?.dispose(),this.three=void 0,this.zoom?.dispose(),this.zoom=void 0,this.stage.replaceChildren()}render(){if(this.clear(),!this.house){this.openPanel(void 0),this.live.replaceChildren(),this.modes.parentElement.hidden=this.placesToggle.parentElement.hidden=this.bar.hidden=!0,this.stage.textContent=this.problem;return}let{floors:t}=this.house.structure;if(this.modes.parentElement.hidden=this.bar.hidden=!1,this.tab("systems").button.hidden=!this.house.items.some(e=>e.system),this.look=Ru(this.local(),this.place().latitude),this.writeWhen(),this.fill(this.modes,[["3D",()=>this.setView("3d")],["2D",()=>this.setView("2d")]],this.view==="3d"?0:1),this.tab("view").button.disabled=this.view==="2d",this.view==="2d"&&this.opened==="view"&&this.openPanel(void 0),this.fillLevels(),this.view==="2d"){let e=lm(this.house,t[this.floor],this.items);this.stage.append(e),this.notesText="",this.showNotes(),this.showGlows(),this.showReadings(),this.showSystems(),this.showHeat(),this.showSpot(),this.showRuns(),this.showCues(!0),this.zoom=new fc(this.stage,e,this.freeAreas,()=>this.scaleTexts());return}this.fillSides(),this.fillStyles(),this.showReadings();try{this.three=new Tc(this.stage,this.house,this.items,this.look,this.sky(),this.floorOpen(),e=>this.openRoom(e),e=>this.pickItem(e),this.style3d,this.cutaway,this.named,e=>this.pickSpot(e),this.freeAreas,()=>this.openPanel("cues")),this.notesText="",this.showNotes(),this.showGlows(),this.showSystems(),this.showHeat(),this.showReadings(),this.showSpot(),this.showRuns(),this.showCues(!0)}catch(e){console.error("House Twin: 3D view failed",e),this.stage.textContent="This device could not start the 3D view. The 2D floor plan still works."}}freeAreas=()=>{let{left:t,top:e,width:n,height:s}=this.stage.getBoundingClientRect();if(n>=600)return[{x:0,y:0,w:n,h:s}];let r=this.levels.getBoundingClientRect(),o=this.bar.getBoundingClientRect().top-e;return cm(n,s,this.modes.getBoundingClientRect().bottom-e,o,{left:r.left-t,bottom:r.bottom-e})};scaleTexts(){let t=this.stage.querySelector("svg");!t||!$p(t,this.stage.clientWidth<600)||(this.showSystems(),this.showReadings(),this.showHeat(),this.showRuns(),this.showCues(!0))}floorOpen(){return this.inside?this.house.structure.floors[this.floor]:void 0}isApart=()=>this.view==="3d"&&this.apart&&this.isGlass();isGlass=()=>this.systems.on.size>0||!!this.heat||!!this.spot;offerApart(){if(this.isGlass()||(this.apart=!1),!this.three)return;this.three.isApart!==this.isApart()&&this.three.openFloor(this.floorOpen(),this.isApart()),!!this.levels.querySelector("[data-apart]")!==this.isGlass()&&(this.fillLevels(),this.fillSides())}fillLevels(){let{floors:t}=this.house.structure,e=t.map((a,l)=>({text:Oc(a.name),name:a.name,i:l})).reverse(),n={text:"Outside",name:"Outside",i:void 0},s={text:"All floors",name:"All floors, pulled apart",i:"apart"},r=this.view==="2d"?e:[n,...e,...this.isGlass()?[s]:[]],o=this.isApart()?"apart":this.view==="2d"||this.inside?this.floor:void 0;this.fill(this.levels,r.map(({text:a,i:l})=>[a,()=>this.pickLevel(l)]),r.findIndex(a=>a.i===o)),r.forEach(({name:a,i:l},c)=>{let h=this.levels.children[c];h.setAttribute("aria-label",a),l==="apart"&&(h.dataset.apart="")}),this.nameRuns()}pickLevel(t){if((this.opened==="room"||this.opened==="sky"&&t!==void 0)&&this.openPanel(void 0),this.apart=t==="apart",this.inside=typeof t=="number",typeof t=="number"&&(this.floor=t),!this.three)return this.render();this.three.openFloor(this.floorOpen(),this.isApart()),this.fillLevels(),this.fillSides()}fillSides(){this.fill(this.choices,v0.filter(t=>!(this.inside||this.isApart())||t!=="sky").map(t=>[t[0].toUpperCase()+t.slice(1),()=>this.three?.show(t)])),this.inside&&this.choices.append(this.labelsButton()),this.fillWalls()}labelsButton(){let t=document.createElement("button");return t.type="button",t.className="labels",t.textContent="Labels",t.setAttribute("aria-pressed",String(this.named)),t.addEventListener("click",()=>{this.named=!this.named;for(let e of this.shadowRoot.querySelectorAll(".labels"))e.setAttribute("aria-pressed",String(this.named));this.three?this.three.setNames(this.named):this.showSystems()}),t}fillWalls(){let t=this.tab("view").panel.querySelector(".walls");t.hidden=!this.inside;let e=n=>()=>{this.cutaway=n,this.three?.setCutaway(n),this.fillWalls()};this.fill(t,[["Walls cut away",e(!0)],["Full walls",e(!1)]],this.cutaway?0:1)}fillStyles(){this.fill(this.tab("view").panel.querySelector(".looks"),Ec.map(t=>[t[0].toUpperCase()+t.slice(1),()=>{this.style3d=t,this.three?.setStyle(t),this.fillStyles()}]),Ec.indexOf(this.style3d))}showNotes(){if(!this.house||!this.lastHass||!this.lit)return;let t=new Map;for(let{id:s}of this.house.structure.floors.flatMap(r=>r.rooms)){let r=this.readings.get(s)??[],o=this.lit.lightsIn(s,this.lastHass.states);!r.length&&!o.length||t.set(s,{text:r.map(a=>a.text).join("  "),spoken:r.map(a=>`${a.name} ${a.text}`).join(", "),lights:o.length,on:o.filter(a=>a.on).length})}let e=JSON.stringify([...t]);if(e===this.notesText)return;this.notesText=e,this.three?.setNotes(t);let n=this.stage.querySelector("svg");n&&sm(n,this.house.structure.floors[this.floor],t,s=>this.openRoom(s))}openRoom(t){this.room=t,this.roomText="",this.writeRoom(),this.openPanel("room"),this.roomPanel.parentElement.querySelector(".close")?.focus({preventScroll:!0})}writeRoom(){let t=this.room;if(!t||!this.lit||!this.lastHass)return;let e=this.lit.lightsIn(t,this.lastHass.states),n=JSON.stringify(e);if(n===this.roomText)return;this.roomText=n;let s=this.shadowRoot.activeElement?.dataset.light,r=this.house.structure.floors.flatMap(c=>c.rooms).find(c=>c.id===t)?.name??"",o=document.createElement("p");o.setAttribute("role","status");let a=e.map(c=>{let h=document.createElement(c.works?"button":"div");h.className="lamp-row";let d=document.createElement("span");d.textContent=c.name;let p=document.createElement("span");return p.className=c.on?"state on":"state",p.textContent=c.works?c.on?"On":"Off":"Not reachable",h.append(d,p),h instanceof HTMLButtonElement&&(h.type="button",h.dataset.light=c.id,h.setAttribute("role","switch"),h.setAttribute("aria-checked",String(c.on)),h.setAttribute("aria-label",c.name),h.addEventListener("click",async()=>{h.disabled=!0,o.textContent="";try{await this.lastHass.callService(c.id.split(".")[0],c.on?"turn_off":"turn_on",{entity_id:c.id})}catch(f){console.error("House Twin: could not switch",c.id,f),o.textContent=`${c.name} could not be switched.`}h.disabled=!1})),h}),l=this.roomPanel.parentElement;l.setAttribute("aria-label",`Lights in ${r}`),l.querySelector("h2").textContent=r,this.roomPanel.replaceChildren(...a,o),s&&this.roomPanel.querySelector(`[data-light="${s}"]`)?.focus({preventScroll:!0})}setView(t){if(t===this.view)return;this.view=t;let e=this.house.structure.floors.findIndex(n=>n.id===this.items.find(s=>s.id===this.item)?.floor);e>=0&&(this.floor=e),this.showPlaces(!1),this.opened==="sky"&&this.openPanel(void 0),this.render()}fill(t,e,n){t.replaceChildren(...e.map(([s,r],o)=>{let a=document.createElement("button");return a.type="button",a.textContent=s,n!==void 0&&a.setAttribute("aria-pressed",String(o===n)),a.addEventListener("click",r),a}))}};if(!customElements.get("house-twin-card")){customElements.define("house-twin-card",Ju);let i=window;(i.customCards||=[]).push({type:"house-twin-card",name:"House Twin",description:"Shows a house in 3D and as a floor plan"}),console.info("House Twin 0.1.58")}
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
