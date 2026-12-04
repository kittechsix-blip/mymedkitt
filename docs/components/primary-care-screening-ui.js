import { PCS_CITATIONS, PCS_FLAG_GROUPS, PCS_FOOTER, PCS_GROUP_LABELS, PCS_GROUP_ORDER, PCS_SOURCES, avoidLabel, defaultPreg, isPatientStop, screenPatient, summaryText, } from './primary-care-screening-engine.js';
const CSS = `
.pcs{--h-hi:#9C4430;--h-mid:#8A3324;--h-lo:#6E271A;--h-cream:#FFE9D2;--h-paper:linear-gradient(to bottom,#FFFFFF 0%,#FBF5EC 100%);--h-mono:'IBM Plex Mono',ui-monospace,'SF Mono',Monaco,monospace;--h-plate:linear-gradient(to bottom,#F6EBDD 0%,#E7D6C4 100%);max-width:760px;margin:0 auto;padding-bottom:8px;color:var(--color-text-primary,#000)}
.pcs-panel{display:flex;flex-direction:column;gap:8px;margin:0 0 12px;padding:0}
.pcs-fs{--b:4px;margin:0;padding:8px;display:flex;flex-wrap:wrap;align-items:center;gap:8px;overflow:hidden;background:#FBF5EC;border-style:solid;border-width:var(--b);border-color:var(--mb-top) var(--mb-right) var(--mb-bottom) var(--mb-left);border-radius:4px;box-shadow:0 0 0 1px var(--mb-edge),inset 0 0 0 1px rgba(255,226,198,.6),0 10px 20px -10px rgba(36,16,4,.55),0 2px 5px rgba(36,16,4,.16)}
.pcs-fs:empty{display:none}
.pcs .pcs-fs>*{margin:0}
.pcs-fs>.pcs-chips,.pcs-fs>.pcs-hint{flex:1 1 100%}
.pcs-lab{display:flex;align-items:center;width:fit-content;max-width:calc(100% - 20px);min-height:26px;box-sizing:border-box;margin:0;padding:0 10px;color:#5E2216;font:700 14px/1.2 var(--font-sans);text-shadow:0 1px 0 rgba(255,255,255,.7);background:var(--h-plate);border:1px solid #5E2216;border-radius:3px;box-shadow:inset 0 1px 0 rgba(255,255,255,.75),0 1px 2px rgba(36,16,4,.25)}
.pcs-fs>.pcs-hint{color:#39434B;font-size:13px;line-height:1.35}
.pcs-row{display:flex;flex:1 1 224px;min-width:0;gap:8px;align-items:stretch;flex-wrap:nowrap}
.pcs-age{flex:0 0 108px;position:relative;display:flex}
.pcs-age input{flex:1 1 auto;width:auto;min-width:0;min-height:50px;padding:0 4px 0 10px;box-sizing:border-box;font:500 32px/1 var(--h-mono);font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:#141414;color-scheme:light;background:#FFFFFF;border:1px solid #5E2216;border-right:0;border-radius:4px 0 0 4px;appearance:textfield;-moz-appearance:textfield;box-shadow:inset 0 2px 5px rgba(36,16,4,.3),0 1px 0 rgba(255,255,255,.8)}
.pcs-age input::-webkit-outer-spin-button,.pcs-age input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.pcs-age input::placeholder{color:#BBA68E;opacity:1}
.pcs-age input:focus{outline:3px solid #8A3324;outline-offset:1px}
.pcs-age::after{content:'yr';flex:0 0 38px;display:flex;align-items:center;justify-content:center;box-sizing:border-box;color:#5E2216;font:600 14px/1 var(--font-sans);pointer-events:none;background:var(--h-plate);border:1px solid #5E2216;border-radius:0 4px 4px 0;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
.pcs-seg{display:flex;flex:1 1 0;min-width:0;gap:6px;padding:0 0 2px;box-sizing:border-box}
.pcs-fs>.pcs-seg{flex:1 1 220px}
.pcs-seg button{flex:1 1 0;min-width:0;min-height:48px;padding:4px 4px;border-radius:6px;color:#141414;font:600 14.5px/1.15 var(--font-sans);background:var(--h-paper);border:1px solid #D5BFA5;border-bottom-color:#A98B6D;box-shadow:inset 0 1px 0 #FFFFFF,0 2px 0 #C9A58A,0 4px 4px -2px rgba(36,16,4,.35);transition:transform 100ms var(--ease-out),box-shadow 100ms var(--ease-out);touch-action:manipulation;cursor:pointer}
.pcs-seg button[aria-pressed=true]{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,var(--h-lo) 100%);border-color:#5E2216;transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(30,8,3,.5),0 0 0 #C9A58A}
.pcs-seg button:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(36,16,4,.3),0 0 0 #C9A58A}
.pcs-seg button:focus-visible,.pcs-chip:focus-visible{outline:3px solid #8A3324;outline-offset:2px}
.pcs-chips{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.pcs-chip{display:block;box-sizing:border-box;width:100%;min-height:48px;padding:7px 8px 8px 9px;border-radius:6px;text-align:left;color:#141414;font:600 clamp(13px,3.75vw,15px)/1.22 var(--font-sans);overflow-wrap:normal;word-break:normal;hyphens:manual;background:var(--h-paper);border:1px solid #D5BFA5;border-bottom-color:#A98B6D;box-shadow:inset 0 1px 0 #FFFFFF,0 3px 0 #C9A58A,0 6px 6px -3px rgba(36,16,4,.4);transition:transform 100ms var(--ease-out),box-shadow 100ms var(--ease-out);touch-action:manipulation;cursor:pointer}
.pcs-chip::before{content:'';float:right;width:20px;height:20px;box-sizing:border-box;margin:0 0 4px 6px;border-radius:4px;background:#FFFFFF center/14px 14px no-repeat;border:1px solid #5E2216;box-shadow:inset 0 2px 3px rgba(36,16,4,.3)}
.pcs-chip.pcs-wide{grid-column:1/-1}
.pcs-chip small{display:block;clear:none;margin-top:3px;color:#39434B;font:500 12px/1.28 var(--font-sans)}
.pcs-chip:active{transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(36,16,4,.25),0 0 0 #C9A58A}
.pcs-chip[aria-pressed=true]{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,var(--h-lo) 100%);border-color:#5E2216;transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(30,8,3,.5),0 0 0 #4A1C12}
.pcs-chip[aria-pressed=true] small{color:var(--h-cream)}
.pcs-chip[aria-pressed=true]::before{background-color:var(--h-cream);border-color:#2A0D06;box-shadow:inset 0 1px 2px rgba(30,8,3,.35);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236E271A' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M4.5 12.5l5 5L19.5 6.5'/%3E%3C/svg%3E")}
.pcs-panel>.pcs-src{align-self:flex-start;min-height:44px;margin:-4px 0 0;padding:0 6px;border:0;background:none;color:#6E271A;font:600 15px/1 var(--font-sans);text-decoration:underline;cursor:pointer}
.pcs>.pcs-intro{margin:0 0 12px;padding:0 4px;color:#5E6A74;font:400 15px/22px var(--font-serif);text-align:left;max-width:none}
.pcs-scope{margin:0 0 14px;padding:12px 14px;color:#141414;font:400 16px/1.45 var(--font-serif);background:#FFFFFF;border:1px solid #E7D6C4;border-left:5px solid #8A3324;border-radius:4px;box-shadow:0 1px 2px rgba(36,16,4,.06)}
.pcs-empty{margin:0;padding:26px 18px;text-align:center;color:#5E2216;font:400 19px/1.4 var(--font-serif);background:#F3E7D6;border:1px solid #D9C3AC;border-radius:6px;box-shadow:inset 0 2px 6px rgba(36,16,4,.16)}
.pcs-prog{margin:0;padding:8px 12px 10px;color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,#722A1C 100%);border:1px solid #5E2216;border-bottom:0;border-radius:6px 6px 0 0;box-shadow:inset 0 1px 0 rgba(255,233,210,.4),0 10px 22px -12px rgba(36,16,4,.55)}
.pcs-prog-top{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:2px 12px;color:#FFE9D2;font:600 17px/1.1 var(--font-sans)}
.pcs-prog-top>span:not(.pcs-read){color:var(--h-cream);font:600 15px/1.2 var(--font-sans);padding-bottom:4px}
.pcs-read{display:flex;align-items:baseline;gap:10px;color:var(--h-cream);font:600 17px/1 var(--font-sans)}
.pcs-read .pcs-big{margin-right:-4px}
.pcs-big{color:#FFFFFF;font:500 34px/1 var(--h-mono);letter-spacing:-.03em;font-variant-numeric:tabular-nums;text-shadow:0 1px 1px rgba(30,8,3,.4)}
.pcs-bar{display:flex;gap:2px;height:14px;margin-top:8px;border-radius:3px}
.pcs-bar:not(.pcs-slots){background:rgba(30,8,3,.45);box-shadow:inset 0 2px 4px rgba(10,2,0,.5);overflow:hidden}
.pcs-bar i{display:block;height:100%;border-radius:3px;background:linear-gradient(to bottom,#FFF6EA,#F2DEC6)}
.pcs-slot{flex:1 1 0;min-width:0;height:14px;border-radius:2px;box-sizing:border-box;background:rgba(30,8,3,.45);border:1px solid #3A130B;box-shadow:inset 0 2px 3px rgba(10,2,0,.55),0 1px 0 rgba(255,233,210,.2)}
.pcs-slot.pcs-on{background:linear-gradient(to bottom,#FFF6EA,#F2DEC6);border-color:#FFE9D2;box-shadow:inset 0 1px 0 #FFFFFF,0 0 6px rgba(255,233,210,.4)}
.pcs-sum+.pcs-hint{margin:8px 2px 0;color:#5E6A74;font:400 13px/1.4 var(--font-sans)}
.pcs-sum{display:flex;gap:6px;align-items:stretch;margin:0;padding:6px 10px 8px;background:var(--h-lo);border:1px solid #5E2216;border-top:1px solid rgba(255,233,210,.3);border-radius:0 0 6px 6px;box-shadow:0 10px 22px -12px rgba(36,16,4,.55)}
.pcs-stat{flex:1 1 0;min-width:0;display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:8px;padding:6px 8px;color:var(--h-cream);background:rgba(30,8,3,.38);border:1px solid #3A130B;border-radius:4px;box-shadow:inset 0 2px 5px rgba(10,2,0,.5),0 1px 0 rgba(255,233,210,.18)}
.pcs-stat:first-child{flex:1.5 1 0}
.pcs-stat b{flex:none;color:#FFFFFF;font:500 24px/1 var(--h-mono);letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.pcs-stat span{color:var(--h-cream);font:600 12px/1.2 var(--font-sans)}
@media (max-width:420px){.pcs-sum{gap:4px;padding:6px 6px 8px}.pcs-stat{gap:6px;padding:6px}.pcs-stat:first-child{flex:1.65 1 0}}
.pcs-sec{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:14px 0 8px;padding:5px 8px 5px 14px;min-height:46px;box-sizing:border-box;border-radius:6px;border:1px solid #5E2216}
.pcs-sec h2{margin:0;font:700 18px/1.2 var(--font-sans)}
.pcs-sec b{flex:0 0 auto;min-width:44px;height:34px;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;padding:0 10px;border-radius:4px;font:500 21px/1 var(--h-mono);font-variant-numeric:tabular-nums}
.pcs-sec-todo{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,#722A1C 100%);box-shadow:inset 0 1px 0 rgba(255,233,210,.4),inset 0 -1px 0 rgba(30,8,3,.45),0 8px 16px -10px rgba(36,16,4,.55)}
.pcs-sec-todo h2{color:#FFFFFF;text-shadow:0 1px 1px rgba(30,8,3,.35)}
.pcs-sec-todo b{color:var(--h-cream);background:rgba(30,8,3,.4);box-shadow:inset 0 2px 4px rgba(10,2,0,.55),0 1px 0 rgba(255,233,210,.22)}
.pcs-sec-done{color:#5E2216;background:var(--h-plate);border-color:#C9AE92;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 2px 4px -2px rgba(36,16,4,.25)}
.pcs-sec-done h2{color:#5E2216}
.pcs-sec-done b{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi),var(--h-lo));box-shadow:inset 0 1px 0 rgba(255,233,210,.4)}
.pcs-filters{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin:0 0 6px;padding:4px;background:#E7D6C4;border:1px solid #C9AE92;border-radius:6px;box-shadow:inset 0 2px 4px rgba(36,16,4,.22)}
.pcs-filter{min-width:0;min-height:46px;padding:4px 6px;border-radius:4px;color:#141414;font:600 15px/1.15 var(--font-sans);background:var(--h-paper);border:1px solid #D5BFA5;border-bottom-color:#A98B6D;box-shadow:inset 0 1px 0 #FFFFFF,0 2px 0 #C9A58A,0 4px 4px -2px rgba(36,16,4,.35);transition:transform 100ms var(--ease-out),box-shadow 100ms var(--ease-out);touch-action:manipulation;cursor:pointer}
.pcs-filter[aria-pressed=true]{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,var(--h-lo) 100%);border-color:#5E2216;transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(30,8,3,.5),0 0 0 #C9A58A}
.pcs-filter:active{transform:translateY(2px);box-shadow:inset 0 2px 4px rgba(36,16,4,.3),0 0 0 #C9A58A}
.pcs-group{margin:12px 0 0}
.pcs-gh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:0 2px 6px;margin-bottom:8px;border-bottom:1px solid #D9C3AC}
.pcs-gh h3{margin:0;color:#141414;font:400 22px/1.15 var(--font-serif)}
.pcs-gh span{display:inline-flex;align-items:center;justify-content:center;min-width:30px;height:24px;box-sizing:border-box;padding:0 8px;border-radius:3px;color:#5E2216;font:500 13px/1 var(--h-mono);background:var(--h-plate);border:1px solid #C9AE92;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
.pcs-card{position:relative}
.pcs-item,.pcs-group>.pcs-card,.pcs-in>.pcs-card{--b:3px;position:relative;margin:0 0 12px;padding:8px 10px 8px 8px;box-sizing:border-box;background:#FBF5EC;border-style:solid;border-width:var(--b);border-color:var(--mb-top) var(--mb-right) var(--mb-bottom) var(--mb-left);border-radius:4px;box-shadow:0 0 0 1px var(--mb-edge),inset 0 0 0 1px rgba(255,226,198,.6),0 8px 16px -10px rgba(36,16,4,.5),0 2px 4px rgba(36,16,4,.14)}
.pcs-item{display:flex;gap:10px;align-items:flex-start}
.pcs-group>.pcs-card,.pcs-in>.pcs-card{padding:8px 10px}
.pcs-group>.pcs-card.pcs-t-avoid,.pcs-in>.pcs-card.pcs-t-avoid{--b:2px;background:var(--color-danger-bg,#FDF2F2);border-color:#B22222;box-shadow:0 6px 12px -10px rgba(92,16,16,.5)}
.pcs-item .pcs-col{flex:1 1 0;min-width:0}
.pcs-item .pcs-card{margin:0;background:transparent;border:0;border-radius:0;box-shadow:none}
.pcs-cs{display:block;list-style:none;cursor:pointer;padding:2px 0 0;min-height:44px}
.pcs-cs::-webkit-details-marker{display:none}
.pcs-body{padding:0 0 4px}
.pcs-more-hint{margin-left:auto;align-self:center;color:#6E271A;font:600 13px/1 var(--font-sans);text-decoration:underline}
.pcs-card[open] .pcs-more-hint{visibility:hidden}
.pcs-card .pcs-cs,.pcs-card .pcs-body{color:var(--color-text-primary,#000)}
.pcs-check{flex:0 0 48px;width:48px;height:48px;min-height:48px;margin-top:0;padding:0;display:flex;align-items:center;justify-content:center;border-radius:6px;color:transparent;font:700 28px/1 var(--font-sans);cursor:pointer;background:var(--h-paper);border:1px solid #D5BFA5;border-bottom-color:#A98B6D;box-shadow:inset 0 1px 0 #FFFFFF,0 3px 0 #C9A58A,0 6px 6px -3px rgba(36,16,4,.4);transition:transform 100ms var(--ease-out),box-shadow 100ms var(--ease-out),background 100ms var(--ease-out);touch-action:manipulation}
.pcs-check:active{transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(36,16,4,.25),0 0 0 #C9A58A}
.pcs-check[aria-checked=true]{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi) 0%,var(--h-mid) 55%,var(--h-lo) 100%);border-color:#5E2216;transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(30,8,3,.5),0 0 0 #4A1C12}
.pcs-check:focus-visible{outline:3px solid var(--color-text-primary,#000);outline-offset:2px}
.pcs-item.pcs-isdone{--b:1px;background:#F3EADF;border-color:#D5BFA5;box-shadow:inset 0 2px 4px rgba(36,16,4,.1)}
.pcs-isdone .pcs-action{color:#39434B}
.pcs-top{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}
.pcs-title{font:700 17px/1.25 var(--font-sans);color:#141414}
.pcs-action{margin-top:5px;color:#141414;font:400 16px/1.42 var(--font-serif)}
.pcs-card .pcs-why,.pcs-card .pcs-other{margin-top:6px;color:#39434B;font:400 15px/1.45 var(--font-serif)}
.pcs-why b,.pcs-other b{color:#141414;font:700 14px/1.4 var(--font-sans)}
.pcs-tier{flex:0 0 auto;display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:0 9px;border-radius:4px;border:1px solid #C9AE92;font:700 12px/1 var(--font-sans);white-space:nowrap;color:#6E271A;background:var(--h-plate)}
.pcs-card .pcs-tier.pcs-t-do{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi),var(--h-lo));border-color:#5E2216;box-shadow:inset 0 1px 0 rgba(255,233,210,.35)}
.pcs-card .pcs-tier.pcs-t-avoid{color:#FFFFFF;background:var(--color-danger,#B22222);border-color:#8B1A1A}
.pcs-card .pcs-tier.pcs-t-unknown{color:#39434B;background:#F1ECE4;border-color:#C9BFB2}
.pcs-card .pcs-tier.pcs-donepill{color:#5E2216;background:var(--h-plate);border-color:#C9AE92;box-shadow:inset 0 1px 0 rgba(255,255,255,.7)}
.pcs-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:9px}
.pcs-pill{display:inline-flex;align-items:center;gap:6px;min-height:24px;box-sizing:border-box;padding:0 8px;border-radius:3px;font:500 12px/1 var(--h-mono);color:#39434B;background:#FFFFFF;border:1px solid #D5BFA5}
.pcs-card .pcs-pill.pcs-where{font:700 12px/1 var(--font-sans)}
.pcs-card .pcs-pill.pcs-where::before{content:'';flex:none;width:8px;height:8px;box-sizing:border-box;border-radius:50%;background:currentColor}
.pcs-card .pcs-pill.pcs-where-today{color:#FFFFFF;background:linear-gradient(to bottom,var(--h-hi),var(--h-lo));border-color:#5E2216}
.pcs-card .pcs-pill.pcs-where-either{color:#6E271A;background:#FFFFFF;border-color:#8A3324}
.pcs-card .pcs-pill.pcs-where-refer{color:#141414;background:#ECE5DA;border-color:#A98B6D}
.pcs-card .pcs-pill.pcs-where-refer::before{background:transparent;border:2px solid currentColor}
.pcs-srcbox{margin-top:10px;padding:8px 10px;border-radius:4px;color:#39434B;font:400 13px/1.45 var(--font-sans);background:#FFFFFF;border:1px solid #E7D6C4}
.pcs-srcline+.pcs-srcline{margin-top:8px}
.pcs-srcbox a{display:inline-block;min-height:44px;line-height:44px;font-weight:700;color:#6E271A}
.pcs-date{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:6px;color:#39434B;font:600 14px/1.2 var(--font-sans)}
.pcs-date input{min-height:44px;padding:4px 10px;font-size:16px;font-weight:600;border:1px solid #5E2216;border-radius:4px;color:#141414;background:#FFFFFF;box-shadow:inset 0 2px 4px rgba(36,16,4,.25);color-scheme:light}
.pcs-more{--b:4px;margin:24px 0 0;overflow:hidden;background:#FBF5EC;border-style:solid;border-width:var(--b);border-color:var(--mb-top) var(--mb-right) var(--mb-bottom) var(--mb-left);border-radius:4px;box-shadow:0 0 0 1px var(--mb-edge),0 8px 16px -10px rgba(36,16,4,.5)}
.pcs-more>summary{display:flex;align-items:center;min-height:52px;padding:6px 14px;color:#5E2216;font:700 16px/1.25 var(--font-sans);background:var(--h-plate);cursor:pointer}
.pcs-more[open]>summary{border-bottom:1px solid #C9AE92}
.pcs-more .pcs-in{padding:14px 10px 2px}
.pcs-copy{width:100%;min-height:52px;margin-top:20px;border-radius:6px;color:#5E2216;font:600 16px/1 var(--font-sans);background:var(--h-paper);border:1px solid #D5BFA5;border-bottom-color:#A98B6D;box-shadow:inset 0 1px 0 #FFFFFF,0 3px 0 #C9A58A,0 6px 6px -3px rgba(36,16,4,.4);transition:transform 100ms var(--ease-out),box-shadow 100ms var(--ease-out);cursor:pointer}
.pcs-copy:active{transform:translateY(3px);box-shadow:inset 0 2px 4px rgba(36,16,4,.25),0 0 0 #C9A58A}
.pcs-foot{margin-top:16px;font-size:13px;line-height:1.5;color:#5E6A74}
@media (prefers-reduced-motion:reduce){.pcs-seg button,.pcs-chip,.pcs-check,.pcs-filter,.pcs-copy{transition:none}}
`;
// In memory only, for this page load. Nothing is written to storage and no identifiers are collected.
const state = { age: '', sex: null, preg: null, tobacco: 'never', flags: new Set(), filter: 'all', done: new Map() };
const TIER_LABEL = { do: 'Recommended', discuss: 'Discuss', avoid: 'Do not screen', unknown: 'Evidence unclear' };
const WHERE_LABEL = { today: 'Can start today', refer: 'Needs referral', either: 'Today or clinic' };
function ensureStyle() {
    if (document.getElementById('pcs-css'))
        return;
    const s = document.createElement('style');
    s.id = 'pcs-css';
    s.textContent = CSS;
    document.head.appendChild(s);
}
function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls)
        e.className = cls;
    if (text !== undefined)
        e.textContent = text;
    return e;
}
function seg(label, opts, get, set, rerender) {
    const box = el('div', 'pcs-seg');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', label);
    for (const o of opts) {
        const b = el('button', undefined, o.label);
        b.type = 'button';
        b.setAttribute('aria-pressed', String(get() === o.v));
        b.addEventListener('click', () => { set(o.v); rerender(); });
        box.appendChild(b);
    }
    return box;
}
function patientFrom() {
    const age = Number(state.age);
    if (!state.age.trim() || !Number.isFinite(age) || !state.sex)
        return null;
    const whole = Math.floor(age);
    const preg = state.sex === 'female' ? (state.preg ?? defaultPreg(whole)) : 'no';
    return { age: whole, sex: state.sex, preg, tobacco: state.tobacco, flags: [...state.flags], year: new Date().getFullYear() };
}
// Collapsed by default: title, tier, the action and its grade. Tap to open the reasoning and the sources.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 2026-11-26 -> "26 Nov 2026". Split by hand so no time zone can shift the day. */
function dateLabel(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
    if (!m || !MONTHS[Number(m[2]) - 1])
        return '';
    return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}`;
}
function donePillText(iso) {
    const d = dateLabel(iso);
    return d ? `\u2713 Done ${d}` : '\u2713 Done';
}
function todayIso() {
    const n = new Date();
    return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
}
const isTask = (r) => r.tier === 'do' || r.tier === 'discuss';
// A task row: a 44px tick box beside the card. Done rows also carry an optional date field.
function taskRow(rec, rerender) {
    const done = state.done.has(rec.id);
    const row = el('div', `pcs-item${done ? ' pcs-isdone' : ''}`);
    const box = el('button', 'pcs-check', '\u2713');
    box.type = 'button';
    box.setAttribute('role', 'checkbox');
    box.setAttribute('aria-checked', String(done));
    box.setAttribute('aria-label', `${done ? 'Done' : 'Mark done'}: ${rec.title}`);
    box.addEventListener('click', () => {
        if (state.done.has(rec.id))
            state.done.delete(rec.id);
        else
            state.done.set(rec.id, '');
        rerender();
    });
    row.appendChild(box);
    const col = el('div', 'pcs-col');
    const c = card(rec, done);
    col.appendChild(c);
    if (done) {
        const wrap = el('label', 'pcs-date');
        wrap.appendChild(document.createTextNode('Date done (optional)'));
        const input = el('input');
        input.type = 'date';
        input.max = todayIso();
        input.value = state.done.get(rec.id) ?? '';
        // Update in place: rebuilding the list here would close the phone's date picker mid-choice.
        const sync = () => {
            state.done.set(rec.id, dateLabel(input.value) ? input.value : '');
            const pill = c.querySelector('.pcs-donepill');
            if (pill)
                pill.textContent = donePillText(state.done.get(rec.id) ?? '');
        };
        input.addEventListener('input', sync);
        input.addEventListener('change', sync);
        wrap.appendChild(input);
        col.appendChild(wrap);
    }
    row.appendChild(col);
    return row;
}
function card(rec, done = false) {
    const c = el('details', `pcs-card pcs-t-${rec.tier}`);
    const sum = el('summary', 'pcs-cs');
    const top = el('div', 'pcs-top');
    top.appendChild(el('div', 'pcs-title', rec.title));
    if (done)
        top.appendChild(el('span', 'pcs-tier pcs-donepill', donePillText(state.done.get(rec.id) ?? '')));
    else
        top.appendChild(el('span', `pcs-tier pcs-t-${rec.tier}`, rec.tier === 'avoid' ? avoidLabel(rec) : TIER_LABEL[rec.tier]));
    sum.appendChild(top);
    sum.appendChild(el('div', 'pcs-action', rec.action));
    const meta = el('div', 'pcs-meta');
    meta.appendChild(el('span', 'pcs-pill', rec.strength));
    if (!done && (rec.tier === 'do' || rec.tier === 'discuss')) {
        meta.appendChild(el('span', `pcs-pill pcs-where pcs-where-${rec.where}`, WHERE_LABEL[rec.where]));
    }
    meta.appendChild(el('span', 'pcs-more-hint', rec.other ? 'Why, other guidance, source' : 'Why and source'));
    sum.appendChild(meta);
    c.appendChild(sum);
    const body = el('div', 'pcs-body');
    const why = el('div', 'pcs-why');
    why.appendChild(el('b', undefined, 'Why this patient: '));
    why.appendChild(document.createTextNode(rec.why));
    body.appendChild(why);
    if (rec.other) {
        const o = el('div', 'pcs-other');
        o.appendChild(el('b', undefined, 'Other guidance: '));
        o.appendChild(document.createTextNode(rec.other));
        body.appendChild(o);
    }
    const box = el('div', 'pcs-srcbox');
    for (const key of rec.src) {
        const s = PCS_SOURCES[key];
        const line = el('div', 'pcs-srcline');
        line.appendChild(document.createTextNode(`${s.cite} `));
        const a = el('a', undefined, 'Open source');
        a.href = s.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        line.appendChild(a);
        box.appendChild(line);
    }
    body.appendChild(box);
    c.appendChild(body);
    return c;
}
export function mountPcs(container) {
    ensureStyle();
    // Every open starts blank: the last patient's entries must never carry over to the next.
    state.age = '';
    state.sex = null;
    state.preg = null;
    state.tobacco = 'never';
    state.flags.clear();
    state.filter = 'all';
    state.done.clear();
    const root = el('div', 'pcs');
    const panel = el('div', 'pcs-panel');
    const out = el('div');
    out.setAttribute('aria-live', 'polite');
    root.appendChild(panel);
    // The tool's intro paragraph (made by calculator.ts as a sibling of this form) sits between the inputs and the results it qualifies. Same element, text untouched.
    const intro = container.parentElement?.querySelector(':scope > .calculator-description');
    if (intro) {
        intro.classList.add('pcs-intro');
        root.appendChild(intro);
    }
    root.appendChild(out);
    root.appendChild(el('div', 'pcs-foot', PCS_FOOTER));
    container.appendChild(root);
    const renderOut = () => {
        out.textContent = '';
        const p = patientFrom();
        if (!p) {
            out.appendChild(el('div', 'pcs-empty', 'Enter age and sex to see what this patient is due for.'));
            return;
        }
        const result = screenPatient(p);
        if (result.notice) {
            out.appendChild(el('div', 'pcs-empty', result.notice));
            return;
        }
        // Patient-specific stops (a live vaccine in pregnancy, PSA at 70+) stay in their group, in plain sight.
        const main = result.recs.filter(r => r.tier === 'do' || r.tier === 'discuss' || isPatientStop(r));
        const rest = result.recs.filter(r => (r.tier === 'avoid' && !isPatientStop(r)) || r.tier === 'unknown');
        const startable = (r) => r.tier !== 'avoid' && (r.where === 'today' || r.where === 'either');
        const tasks = main.filter(isTask);
        // Forget ticks for items that no longer apply to the patient as entered.
        for (const id of [...state.done.keys()])
            if (!tasks.some(r => r.id === id))
                state.done.delete(id);
        const isDone = (r) => state.done.has(r.id);
        const todo = main.filter(r => !isDone(r));
        const doneItems = tasks.filter(isDone);
        const left = tasks.length - doneItems.length;
        if (result.scopeNote)
            out.appendChild(el('div', 'pcs-scope', result.scopeNote));
        const prog = el('div', 'pcs-prog');
        const ptop = el('div', 'pcs-prog-top');
        const read = el('span', 'pcs-read');
        read.append(el('span', 'pcs-big', String(doneItems.length)), ' of ', el('span', 'pcs-big', String(tasks.length)), ' done');
        ptop.appendChild(read);
        ptop.appendChild(el('span', undefined, left ? `${left} still to do` : 'Nothing left to do'));
        prog.appendChild(ptop);
        const bar = el('div', 'pcs-bar');
        if (tasks.length > 0 && tasks.length <= 36) {
            // One lit slot per item (decorative; the count above carries the meaning).
            bar.classList.add('pcs-slots');
            for (let i = 0; i < tasks.length; i++) {
                const slot = el('span', `pcs-slot${i < doneItems.length ? ' pcs-on' : ''}`);
                slot.setAttribute('aria-hidden', 'true');
                bar.appendChild(slot);
            }
        }
        else {
            const fill = el('i');
            fill.style.width = `${tasks.length ? Math.round((doneItems.length / tasks.length) * 100) : 0}%`;
            bar.appendChild(fill);
        }
        prog.appendChild(bar);
        out.appendChild(prog);
        const sum = el('div', 'pcs-sum');
        const stat = (tier, n, label) => {
            const s = el('div', `pcs-stat pcs-t-${tier}`);
            s.appendChild(el('b', undefined, String(n)));
            s.appendChild(el('span', undefined, label));
            sum.appendChild(s);
        };
        stat('do', todo.filter(r => r.tier === 'do').length, 'Recommended, to do');
        stat('discuss', todo.filter(r => r.tier === 'discuss').length, 'To discuss');
        stat('discuss', todo.filter(startable).length, 'Can start today');
        out.appendChild(sum);
        out.appendChild(el('div', 'pcs-hint', 'Tick the box when an item is done today or the patient reports it was done. Ticks are cleared when you leave this screen.'));
        const section = (cls, title, n) => {
            const h = el('div', `pcs-sec ${cls}`);
            h.appendChild(el('h2', undefined, title));
            h.appendChild(el('b', undefined, String(n)));
            out.appendChild(h);
        };
        const groups = (list) => {
            for (const g of PCS_GROUP_ORDER) {
                const items = list.filter(r => r.group === g);
                if (!items.length)
                    continue;
                const sec = el('section', 'pcs-group');
                const gh = el('div', 'pcs-gh');
                gh.appendChild(el('h3', undefined, PCS_GROUP_LABELS[g]));
                gh.appendChild(el('span', undefined, String(items.length)));
                sec.appendChild(gh);
                // Patient-specific stops first, then recommended, then items to discuss.
                for (const r of [...items.filter(i => i.tier === 'avoid'), ...items.filter(i => i.tier === 'do'), ...items.filter(i => i.tier === 'discuss')]) {
                    sec.appendChild(isTask(r) ? taskRow(r, renderOut) : card(r));
                }
                out.appendChild(sec);
            }
        };
        section('pcs-sec-todo', 'Still to do', left);
        const filters = el('div', 'pcs-filters');
        const fdefs = [{ v: 'all', label: 'Everything due' }, { v: 'today', label: 'Can start today' }, { v: 'refer', label: 'Needs referral' }];
        for (const f of fdefs) {
            const b = el('button', 'pcs-filter', f.label);
            b.type = 'button';
            b.setAttribute('aria-pressed', String(state.filter === f.v));
            b.addEventListener('click', () => { state.filter = f.v; renderOut(); });
            filters.appendChild(b);
        }
        out.appendChild(filters);
        const shown = todo.filter(r => state.filter === 'all' || isPatientStop(r) || (state.filter === 'today' ? startable(r) : r.where === 'refer'));
        if (!left && state.filter === 'all')
            out.appendChild(el('div', 'pcs-empty', 'Every item on this list is marked done.'));
        else if (!shown.some(isTask))
            out.appendChild(el('div', 'pcs-empty', 'Nothing left in this view. Switch back to Everything due.'));
        groups(shown);
        section('pcs-sec-done', '\u2713 Done', doneItems.length);
        if (!doneItems.length)
            out.appendChild(el('div', 'pcs-empty', 'Nothing marked done yet.'));
        groups(doneItems);
        if (rest.length) {
            const d = el('details', 'pcs-more');
            d.appendChild(el('summary', undefined, `Not recommended or evidence unclear (${rest.length})`));
            const inner = el('div', 'pcs-in');
            for (const r of [...rest.filter(i => i.tier === 'avoid'), ...rest.filter(i => i.tier === 'unknown')])
                inner.appendChild(card(r));
            d.appendChild(inner);
            out.appendChild(d);
        }
        const copy = el('button', 'pcs-copy', 'Copy list for the chart or discharge papers');
        copy.type = 'button';
        copy.addEventListener('click', () => {
            const text = summaryText(p, result.recs, result.scopeNote, Object.fromEntries(state.done));
            const copied = (ok) => { copy.textContent = ok ? 'Copied' : 'Copy failed: select and copy by hand'; };
            if (navigator.clipboard?.writeText)
                navigator.clipboard.writeText(text).then(() => copied(true), () => copied(false));
            else
                copied(false);
        });
        out.appendChild(copy);
    };
    const renderPanel = () => {
        panel.textContent = '';
        const rerender = () => { renderPanel(); renderOut(); };
        const frame = (label, ...kids) => {
            const f = el('section', 'pcs-fs');
            f.appendChild(el('div', 'pcs-lab', label));
            for (const k of kids)
                f.appendChild(k);
            return f;
        };
        const row = el('div', 'pcs-row');
        const ageWrap = el('div', 'pcs-age');
        const age = el('input');
        age.type = 'number';
        age.min = '0';
        age.max = '120';
        age.setAttribute('inputmode', 'numeric');
        age.setAttribute('aria-label', 'Age in years');
        age.placeholder = 'Age';
        age.value = state.age;
        // Typing must not rebuild the panel (that would drop focus); only the results re-render.
        // A new age returns "Not possible" to the age default. "Could become" and "Pregnant" are kept: dropping either silently would remove pregnancy cautions.
        age.addEventListener('input', () => { state.age = age.value; if (state.preg === 'no')
            state.preg = null; syncPreg(); renderOut(); });
        ageWrap.appendChild(age);
        row.appendChild(ageWrap);
        row.appendChild(seg('Sex', [{ v: 'female', label: 'Female' }, { v: 'male', label: 'Male' }], () => state.sex, v => { state.sex = v; }, rerender));
        panel.appendChild(frame('Age and sex', row, el('div', 'pcs-hint', 'Screen by the organs the patient has: cervix, breasts, prostate.')));
        const pregHost = el('section', 'pcs-fs');
        panel.appendChild(pregHost);
        const syncPreg = () => {
            pregHost.textContent = '';
            if (state.sex !== 'female')
                return;
            const n = Math.floor(Number(state.age));
            const fallback = Number.isFinite(n) && state.age.trim() ? defaultPreg(n) : 'no';
            pregHost.appendChild(el('div', 'pcs-lab', 'Pregnancy'));
            pregHost.appendChild(seg('Pregnancy', [{ v: 'no', label: 'Not possible' }, { v: 'possible', label: 'Could become' }, { v: 'pregnant', label: 'Pregnant' }], () => state.preg ?? fallback, v => { state.preg = v; }, rerender));
        };
        syncPreg();
        panel.appendChild(frame('Tobacco', seg('Tobacco', [{ v: 'never', label: 'Never' }, { v: 'current', label: 'Smokes now' }, { v: 'former', label: 'Quit' }], () => state.tobacco, v => { state.tobacco = v; }, rerender)));
        for (const g of PCS_FLAG_GROUPS) {
            const flags = g.flags.filter(f => (!f.sex || f.sex === state.sex) && (!f.tobacco || f.tobacco.includes(state.tobacco)));
            if (!flags.length)
                continue;
            const chips = el('div', 'pcs-chips');
            for (const f of flags) {
                const b = el('button', 'pcs-chip');
                b.type = 'button';
                b.appendChild(document.createTextNode(f.label));
                if (f.hint)
                    b.appendChild(el('small', undefined, f.hint));
                b.setAttribute('aria-pressed', String(state.flags.has(f.id)));
                b.addEventListener('click', () => {
                    if (state.flags.has(f.id))
                        state.flags.delete(f.id);
                    else
                        state.flags.add(f.id);
                    b.setAttribute('aria-pressed', String(state.flags.has(f.id)));
                    renderOut();
                });
                chips.appendChild(b);
            }
            panel.appendChild(frame(g.label, chips));
        }
        const reset = el('button', 'pcs-src', 'Clear all');
        reset.type = 'button';
        reset.addEventListener('click', () => {
            state.age = '';
            state.sex = null;
            state.preg = null;
            state.tobacco = 'never';
            state.flags.clear();
            state.filter = 'all';
            state.done.clear();
            rerender();
        });
        panel.appendChild(reset);
        requestAnimationFrame(() => fitChips(false));
    };
    // A key whose longest word does not fit half the row spans both columns instead of clipping or breaking the word.
    const fitChips = (reset) => {
        const chips = [...panel.querySelectorAll('.pcs-chip')];
        if (reset)
            for (const c of chips)
                c.classList.remove('pcs-wide');
        for (const c of chips)
            if (c.clientWidth > 0 && !c.classList.contains('pcs-wide') && c.scrollWidth > c.clientWidth)
                c.classList.add('pcs-wide');
    };
    let lastWidth = 0;
    new ResizeObserver(() => {
        const w = panel.clientWidth;
        if (w === lastWidth)
            return;
        lastWidth = w;
        fitChips(true);
    }).observe(panel);
    renderPanel();
    renderOut();
}
export const PRIMARY_CARE_SCREENING_CALCULATOR = {
    id: 'primary-care-screening',
    title: 'Primary Care Screening',
    subtitle: 'Age, sex and conditions in. Vaccines, cancer screening, labs and counseling due come out.',
    description: 'For the adult in front of you who has no regular care. Enter age, sex and the conditions that change the answer. Each item shows what to do, why it applies to this patient, the guideline behind it, and whether it can start today or needs a referral. The tool cannot see what has already been done: confirm history before ordering.',
    fields: [], results: [],
    thresholdNote: PCS_FOOTER,
    citations: PCS_CITATIONS,
    customRender: (container) => mountPcs(container),
};
