/* Content Designer player 3.0.0: ES module for apps (Copilot Code / Copilot Managed Runtime, Power Apps code apps).
   No dependencies. mountLesson(host, spec, options) renders a lesson into a shadow root on host and reports
   events (ready, progress, answered, scored, completed, state) through options.onEvent. */
const CD_CSS = "#app{--u:1px;--r1:4px;--r2:8px;--r3:12px;--r4:16px;--ease:cubic-bezier(.1,.9,.2,1);\n --sh2:0 1px 2px rgba(0,0,0,.14),0 0 2px rgba(0,0,0,.12);--sh4:0 2px 4px rgba(0,0,0,.14),0 0 2px rgba(0,0,0,.12);\n --sh16:0 8px 16px rgba(0,0,0,.14),0 0 2px rgba(0,0,0,.12);--sh28:0 14px 28px rgba(0,0,0,.24),0 0 8px rgba(0,0,0,.2);\n font-family:var(--font);color:var(--tink);background:var(--page);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;\n line-height:1.4;max-width:1280px;margin:0 auto;padding:22px 24px 28px;box-sizing:border-box;position:relative;text-size-adjust:100%;-webkit-text-size-adjust:100%}\n#app *,#app *::before,#app *::after{box-sizing:border-box}\n#app [hidden]{display:none!important}\n#app .sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n#app :focus-visible{outline:2px solid var(--ring);outline-offset:2px}\n#app h2[tabindex=\"-1\"]:focus,#app .msg[tabindex=\"-1\"]:focus{outline:none}\n#app button{-webkit-tap-highlight-color:transparent}\n/* header */\n#top{display:flex;align-items:flex-end;justify-content:space-between;gap:12px 20px;flex-wrap:wrap;margin:0 2px 16px}\n#top .logo{display:flex;align-items:center;max-height:36px}\n#top .logo svg,#top .logo img{height:28px;width:auto}\n#ttl{flex:1 1 340px;min-width:0}\n#kicker{font-size:12px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--kick);margin:0 0 6px}\n#title{font-size:clamp(20px,2.3vw,28px);font-weight:var(--bold);letter-spacing:-.01em;line-height:1.2;margin:0;color:var(--tink)}\n#parts{display:flex;gap:4px;padding:4px;background:var(--seg);border-radius:999px;max-width:100%;overflow-x:auto;scrollbar-width:none}\n#parts::-webkit-scrollbar{display:none}\n#parts button{flex:0 0 auto;font:inherit;font-size:14px;font-weight:600;border:0;background:transparent;color:var(--tmuted);padding:7px 14px;border-radius:999px;min-height:36px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:7px;transition:background .2s,color .2s,box-shadow .2s}\n#parts button:hover{color:var(--tink)}\n#parts button[aria-current=\"true\"]{background:var(--segon);color:var(--tink);box-shadow:var(--sh4)}\n#parts button .tick{width:17px;height:17px;border-radius:50%;background:var(--ok);display:inline-block;position:relative;flex:0 0 auto}\n#parts button .tick::after{content:\"\";position:absolute;left:5px;top:3px;width:5px;height:8px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}\n#parts button:disabled{opacity:.45;cursor:not-allowed}\n/* player */\n#player{position:relative;background:var(--cbg);border:1px solid var(--cedge);border-radius:var(--r4);box-shadow:var(--sh16);overflow:hidden}\n#player:fullscreen{border-radius:0;border:0;display:flex;flex-direction:column;justify-content:center;background:#000}\n#player:fullscreen #stageBox{flex:1;align-items:center}\n#stageBox{background:var(--stagebg,var(--stage));display:flex;justify-content:center;transition:background-color .45s}\n#stageWrap{position:relative;width:100%;aspect-ratio:16/9;background:var(--stagebg,var(--stage));overflow:hidden;user-select:none;-webkit-user-select:none;touch-action:manipulation;flex:0 0 auto}\n#app.portrait #stageWrap{aspect-ratio:9/16}\n#stage{position:absolute;inset:0;width:100%;height:100%;display:block}\n#overlay{position:absolute;inset:0;pointer-events:none;font-size:calc(var(--u)*22)}\n#overlay .live{pointer-events:auto}\n#caption{position:absolute;left:50%;bottom:calc(var(--u)*34);transform:translateX(-50%);max-width:86%;width:max-content;background:var(--capbg);color:var(--capink);font-size:max(14px,calc(var(--u)*30));line-height:1.34;padding:calc(var(--u)*10) calc(var(--u)*24);text-align:center;border-radius:calc(var(--u)*14);display:none;pointer-events:none;box-shadow:0 calc(var(--u)*6) calc(var(--u)*20) rgba(0,0,0,.2)}\n#caption.on{display:block;animation:capin .25s var(--ease)}\n#caption.side{left:calc(var(--u)*120);transform:none;max-width:calc(var(--u)*720);text-align:left}\n@keyframes capin{from{opacity:.4}}\n#app.portrait #caption{font-size:max(15px,calc(var(--u)*41));bottom:calc(var(--u)*40);max-width:91%;padding:calc(var(--u)*14) calc(var(--u)*26);border-radius:calc(var(--u)*22)}\n#poster{position:absolute;inset:0;display:flex;flex-direction:row;flex-wrap:wrap;align-content:flex-end;align-items:center;justify-content:flex-start;gap:calc(var(--u)*28);padding:0 calc(var(--u)*120) calc(var(--u)*96)!important;text-align:left;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.38));cursor:pointer;border:0;width:100%;font:inherit;color:#fff;padding:0}\n#poster .pb{width:calc(var(--u)*132);height:calc(var(--u)*132);min-width:64px;min-height:64px;background:var(--cacc);color:var(--caccink);display:grid;place-items:center;border-radius:50%;box-shadow:0 10px 30px rgba(0,0,0,.3);transition:transform .3s var(--ease)}\n#poster:hover .pb{transform:scale(1.07)}\n#poster .pb svg{width:40%;height:40%;margin-left:7%;fill:currentColor}\n#poster .pl{font-size:max(13px,calc(var(--u)*24));font-weight:600;background:rgba(0,0,0,.55);color:#fff;padding:calc(var(--u)*9) calc(var(--u)*22);border-radius:999px;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);max-width:min(88%,calc(var(--u)*1100));text-align:left}\n#app.portrait #poster .pl{font-size:max(13px,calc(var(--u)*34))}\n#app.portrait #poster{flex-direction:column;align-items:flex-start;justify-content:flex-end;align-content:stretch;padding:0 calc(var(--u)*64) calc(var(--u)*230)!important}\n/* control bar */\n#bar{position:relative;display:flex;align-items:center;gap:4px;background:var(--cbg);color:var(--cink);padding:8px 10px;border-top:1px solid var(--cedge)}\n#bar .ib{flex:0 0 auto;width:40px;height:40px;display:inline-grid;place-items:center;border:0;border-radius:var(--r2);background:transparent;color:var(--cink);cursor:pointer;padding:0;transition:background .15s,color .15s}\n#bar .ib:hover{background:var(--hov)}\n#bar .ib:disabled{opacity:.32;cursor:default;background:transparent}\n#bar .ib svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;overflow:visible}\n#bar .ib svg .fill{fill:currentColor;stroke:none}\n#bar .ib svg text{fill:currentColor;stroke:none;font-size:6.4px;font-weight:700;font-family:var(--font)}\n#bar .ib[aria-pressed=\"true\"]{color:var(--cacc);background:var(--psel)}\n#bar #bPlay{background:var(--cacc);color:var(--caccink);border-radius:50%;width:44px;height:44px;margin-right:4px}\n#bar #bPlay:hover{filter:brightness(1.08)}\n#bar #bPlay:disabled{opacity:.35}\n#bPlay .i-pause{display:none}#bPlay.on .i-play{display:none}#bPlay.on .i-pause{display:inline}\n#bFS .i-exit{display:none}#bFS.on .i-enter{display:none}#bFS.on .i-exit{display:inline}\n#seekWrap{flex:1;min-width:110px;position:relative;height:40px;display:flex;align-items:center;margin:0 8px}\n#seek{-webkit-appearance:none;appearance:none;width:100%;height:24px;background:transparent;margin:0;cursor:pointer;--p:0%}\n#seek:focus-visible{outline-offset:4px}\n#seek::-webkit-slider-runnable-track{height:4px;border-radius:2px;background:linear-gradient(to right,var(--cacc) var(--p),var(--track) var(--p))}\n#seek::-moz-range-track{height:4px;border-radius:2px;background:var(--track)}\n#seek::-moz-range-progress{height:4px;border-radius:2px;background:var(--cacc)}\n#seek::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--cacc);margin-top:-5px;box-shadow:0 0 0 3px var(--cbg),0 1px 3px rgba(0,0,0,.3);transition:transform .15s}\n#seek::-moz-range-thumb{width:14px;height:14px;border:0;border-radius:50%;background:var(--cacc)}\n#seek:hover::-webkit-slider-thumb,#seek:active::-webkit-slider-thumb{transform:scale(1.3)}\n#marks{position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;pointer-events:none}\n#marks i{position:absolute;top:0;width:3px;height:4px;background:var(--cbg)}\n#time{font-variant-numeric:tabular-nums;font-size:13px;color:var(--cmuted);min-width:84px;text-align:right;margin-right:6px;white-space:nowrap}\n#status{font-size:14px;color:var(--cmuted);flex:1;padding:0 8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#menu{position:absolute;right:8px;bottom:calc(100% + 8px);min-width:250px;background:var(--mbg);color:var(--tink);border-radius:var(--r3);box-shadow:var(--sh28);padding:6px;z-index:20;animation:pop .2s var(--ease)}\n@keyframes pop{from{opacity:0;transform:translateY(6px)}}\n#menu .mrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 10px;font-size:14px;min-height:44px}\n#menu select{font:inherit;font-size:14px;border:1px solid var(--pline2);border-radius:var(--r2);padding:4px 8px;background:var(--mbg);color:var(--tink);min-height:34px}\n#menu .mi{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;border:0;background:transparent;color:var(--tink);font:inherit;font-size:14px;padding:10px;border-radius:var(--r2);cursor:pointer;text-align:left;min-height:44px}\n#menu .mi:hover{background:var(--hov)}\n#menu .mi[aria-pressed]::after{content:\"\";flex:0 0 auto;width:38px;height:22px;border-radius:11px;background-color:var(--track);background-image:radial-gradient(circle at 11px 11px,#fff 7px,transparent 7.5px);transition:background-color .2s}\n#menu .mi[aria-pressed=\"true\"]::after{background-color:var(--cacc);background-image:radial-gradient(circle at 27px 11px,#fff 7px,transparent 7.5px)}\n/* transcript, footer */\n#transcript{background:var(--mbg);color:var(--tink);margin-top:14px;padding:16px 20px;border-radius:var(--r3);box-shadow:var(--sh4);max-height:360px;overflow:auto}\n#transcript .trh{display:flex;justify-content:space-between;align-items:center;margin:0 0 8px}\n#transcript h2{font-size:16px;margin:0}\n#transcript h3{font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--tmuted);margin:14px 0 6px}\n#transcript p{margin:2px 0;font-size:14px;line-height:1.5;cursor:pointer;padding:4px 8px;border-radius:var(--r1)}\n#transcript p:hover{background:var(--hov)}\n#transcript p.cur{background:var(--psel);box-shadow:inset 3px 0 0 var(--cacc)}\n#trClose{display:none;border:0;background:var(--hov);color:var(--tink);border-radius:50%;width:36px;height:36px;font:inherit;font-size:18px;cursor:pointer}\n#foot{font-size:12px;color:var(--tmuted);margin:14px 2px 0;line-height:1.55}\n#foot a{color:inherit}\n/* overlay panels (questions, results, modes) */\n.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(var(--u)*1160);max-height:calc(var(--u)*830);overflow:auto;background:var(--mbg);color:var(--pink);border-radius:calc(var(--u)*24);padding:calc(var(--u)*40) calc(var(--u)*48);box-shadow:0 calc(var(--u)*18) calc(var(--u)*50) rgba(0,0,0,.2),0 0 calc(var(--u)*4) rgba(0,0,0,.08);pointer-events:auto;font-size:calc(var(--u)*24);line-height:1.42;animation:pin .45s var(--ease)}\n@keyframes pin{from{opacity:0;margin-top:calc(var(--u)*18)}}\n.panel.wide{width:calc(var(--u)*1380)}\n.panel .k{font-size:calc(var(--u)*17);font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--kick);margin:0 0 calc(var(--u)*10)}\n.panel h2{font-size:calc(var(--u)*36);font-weight:var(--bold);letter-spacing:-.01em;margin:0 0 calc(var(--u)*16);line-height:1.22}\n.panel p{margin:0 0 calc(var(--u)*14)}\n.panel .qbar{height:calc(var(--u)*6);border-radius:99px;background:var(--track);margin:0 0 calc(var(--u)*22);overflow:hidden}\n.panel .qbar i{display:block;height:100%;border-radius:99px;background:var(--cacc);transition:width .5s var(--ease)}\n.panel .chips{display:flex;flex-wrap:wrap;gap:calc(var(--u)*10);margin:calc(var(--u)*6) 0 calc(var(--u)*10)}\n.panel .chip{display:inline-flex;align-items:center;gap:calc(var(--u)*8);font-size:calc(var(--u)*19);font-weight:600;background:var(--psel);color:var(--pbtn);padding:calc(var(--u)*6) calc(var(--u)*16);border-radius:999px}\n.panel .opts{display:flex;flex-direction:column;gap:calc(var(--u)*12);margin:calc(var(--u)*18) 0}\n.panel .opt{display:flex;align-items:center;gap:calc(var(--u)*16);text-align:left;font:inherit;font-size:calc(var(--u)*23);background:var(--mbg);color:var(--pink);border:calc(var(--u)*2) solid var(--pline2);padding:calc(var(--u)*14) calc(var(--u)*18);border-radius:calc(var(--u)*14);cursor:pointer;min-height:calc(var(--u)*64);width:100%;transition:border-color .15s,background .15s,box-shadow .15s}\n.panel .opt:hover{border-color:var(--pbtn);background:var(--hov)}\n.panel .opt .mk{flex:0 0 auto;width:calc(var(--u)*34);height:calc(var(--u)*34);border:calc(var(--u)*2) solid var(--pline);border-radius:calc(var(--u)*8);display:grid;place-items:center;font-size:calc(var(--u)*17);font-weight:700;color:var(--pmuted)}\n.panel .opt.radio .mk{border-radius:50%}\n.panel .opt[aria-checked=\"true\"],.panel .opt[aria-pressed=\"true\"]{border-color:var(--pbtn);background:var(--psel);box-shadow:0 0 0 calc(var(--u)*1) var(--pbtn)}\n.panel .opt[aria-checked=\"true\"] .mk,.panel .opt[aria-pressed=\"true\"] .mk{background:var(--pbtn);color:var(--pbtnink);border-color:var(--pbtn)}\n.panel .opt.right{border-color:var(--ok);background:var(--okbg);box-shadow:0 0 0 calc(var(--u)*1) var(--ok)}\n.panel .opt.right .mk{background:var(--ok);border-color:var(--ok);color:#fff}\n.panel .opt.wrong{border-color:var(--bad);background:var(--badbg);box-shadow:0 0 0 calc(var(--u)*1) var(--bad)}\n.panel .opt.wrong .mk{background:var(--bad);border-color:var(--bad);color:#fff}\n.panel .opt:disabled{cursor:default;opacity:1}\n.panel .row{display:flex;gap:calc(var(--u)*12);align-items:center;flex-wrap:wrap;margin-top:calc(var(--u)*20)}\n.panel .modes{display:grid;grid-template-columns:repeat(auto-fit,minmax(calc(var(--u)*300),1fr));gap:calc(var(--u)*16);margin:calc(var(--u)*22) 0 calc(var(--u)*4)}\n.panel .mode{display:flex;flex-direction:column;align-items:flex-start;gap:calc(var(--u)*10);text-align:left;font:inherit;background:var(--mbg);color:var(--pink);border:calc(var(--u)*2) solid var(--pline2);border-radius:calc(var(--u)*18);padding:calc(var(--u)*22);cursor:pointer;transition:border-color .15s,box-shadow .2s,transform .15s}\n.panel .mode:hover{border-color:var(--pbtn);box-shadow:var(--sh16);transform:translateY(-2px)}\n.panel .mode .mi2{width:calc(var(--u)*56);height:calc(var(--u)*56);border-radius:calc(var(--u)*14);background:var(--psel);color:var(--pbtn);display:grid;place-items:center}\n.panel .mode .mi2 svg{width:55%;height:55%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.panel .mode b{font-size:calc(var(--u)*25)}\n.panel .mode span{font-size:calc(var(--u)*19);color:var(--pmuted);line-height:1.35}\n.panel .mode .done{font-size:calc(var(--u)*16);font-weight:700;color:var(--okink);background:var(--okbg);padding:calc(var(--u)*3) calc(var(--u)*12);border-radius:999px}\n.btn{font:inherit;font-size:calc(var(--u)*22);font-weight:600;min-height:calc(var(--u)*56);padding:calc(var(--u)*8) calc(var(--u)*28);border:calc(var(--u)*2) solid var(--pbtn);background:var(--pbtn);color:var(--pbtnink);border-radius:calc(var(--u)*12);cursor:pointer;transition:filter .15s,transform .1s,background .15s}\n.btn:hover{filter:brightness(1.08)}\n.btn:active{transform:translateY(1px)}\n.btn.sec{background:transparent;color:var(--pbtn);border-color:var(--pline)}\n.btn.sec:hover{background:var(--hov);filter:none}\n.btn:disabled{opacity:.4;cursor:default;filter:none;transform:none}\n.fb{position:relative;border-radius:calc(var(--u)*14);background:var(--hov);padding:calc(var(--u)*16) calc(var(--u)*20) calc(var(--u)*16) calc(var(--u)*68);margin-top:calc(var(--u)*14);animation:fin .35s var(--ease)}\n@keyframes fin{from{opacity:0;transform:translateY(8px)}}\n.fb::before{content:\"\";position:absolute;left:calc(var(--u)*20);top:calc(var(--u)*16);width:calc(var(--u)*32);height:calc(var(--u)*32);border-radius:50%;background:var(--pmuted) center/58% no-repeat}\n.fb.ok{background:var(--okbg)}\n.fb.ok::before{background-color:var(--ok);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4.5 10.5l3.5 3.5 7.5-8' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")}\n.fb.bad{background:var(--badbg)}\n.fb.bad::before{background-color:var(--bad);background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M6 6l8 8M14 6l-8 8' fill='none' stroke='white' stroke-width='2.6' stroke-linecap='round'/%3E%3C/svg%3E\")}\n.fb strong{display:block;margin-bottom:calc(var(--u)*4)}\n.fb.ok strong{color:var(--okink)}\n.fb.bad strong{color:var(--badink)}\n.score{display:flex;align-items:center;gap:calc(var(--u)*26);margin:calc(var(--u)*6) 0 calc(var(--u)*16)}\n.score svg{width:calc(var(--u)*150);height:calc(var(--u)*150);flex:0 0 auto}\n.score .ring-t{fill:none;stroke:var(--track);stroke-width:10}\n.score .ring-v{fill:none;stroke:var(--pbtn);stroke-width:10;stroke-linecap:round;transform:rotate(-90deg);transform-origin:60px 60px;transition:stroke-dashoffset 1.1s var(--ease)}\n.score.pass .ring-v{stroke:var(--ok)}\n.score .ring-n{font-family:var(--font);font-size:28px;font-weight:700;fill:var(--pink)}\n.score .ring-p{font-family:var(--font);font-size:11px;fill:var(--pmuted)}\n.score h2{margin:0 0 calc(var(--u)*6)}\n.meter{height:calc(var(--u)*12);border-radius:99px;background:var(--track);position:relative;margin:calc(var(--u)*10) 0 calc(var(--u)*20)}\n.meter i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--pbtn)}\n.meter b{position:absolute;top:calc(var(--u)*-6);bottom:calc(var(--u)*-6);width:calc(var(--u)*3);border-radius:2px;background:var(--pink)}\n.objs{display:grid;grid-template-columns:1fr auto;gap:calc(var(--u)*10) calc(var(--u)*18);align-items:center;margin:calc(var(--u)*8) 0 calc(var(--u)*14);font-size:calc(var(--u)*21)}\n.objs .st{font-weight:700;padding:calc(var(--u)*3) calc(var(--u)*14);border-radius:999px;font-size:calc(var(--u)*18);white-space:nowrap}\n.objs .st.ok{color:var(--okink);background:var(--okbg)}\n.objs .st.bad{color:var(--badink);background:var(--badbg)}\n.ord{display:flex;align-items:center;gap:calc(var(--u)*10);border:calc(var(--u)*2) solid var(--pline2);border-radius:calc(var(--u)*12);padding:calc(var(--u)*8) calc(var(--u)*12);margin-bottom:calc(var(--u)*8);background:var(--mbg)}\n.ord .n{font-weight:700;width:calc(var(--u)*36);height:calc(var(--u)*36);border-radius:50%;background:var(--psel);color:var(--pbtn);display:grid;place-items:center;flex:0 0 auto}\n.ord .t{flex:1}\n.ord button{font:inherit;font-size:calc(var(--u)*18);min-width:calc(var(--u)*48);min-height:calc(var(--u)*44);border:calc(var(--u)*2) solid var(--pline);background:var(--mbg);color:var(--pink);cursor:pointer;border-radius:calc(var(--u)*10)}\n.match{display:grid;grid-template-columns:1fr 1.2fr;gap:calc(var(--u)*10) calc(var(--u)*16);align-items:center;margin:calc(var(--u)*12) 0}\n.match select,.panel input[type=text]{font:inherit;font-size:calc(var(--u)*21);min-height:calc(var(--u)*52);border:calc(var(--u)*2) solid var(--pline);padding:calc(var(--u)*6) calc(var(--u)*12);background:var(--mbg);color:var(--pink);border-radius:calc(var(--u)*10);width:100%}\n/* walkthrough */\n.hot{position:absolute;background:transparent;border:0;padding:0;cursor:pointer;pointer-events:auto;border-radius:calc(var(--u)*10)}\n.hot.show{outline:calc(var(--u)*4) solid var(--hotc);outline-offset:calc(var(--u)*2);box-shadow:0 0 0 calc(var(--u)*10) var(--hotglow);animation:pulse 1.4s ease-in-out infinite}\n@keyframes pulse{50%{box-shadow:0 0 0 calc(var(--u)*18) var(--hotglow)}}\n.hot input,.hot select{width:100%;height:100%;font:inherit;font-size:max(16px,calc(var(--u)*17));border:calc(var(--u)*2) solid var(--pbtn);border-radius:calc(var(--u)*8);padding:0 calc(var(--u)*10);background:#fff;color:#1a1a1a}\n.instr{position:absolute;left:calc(var(--u)*60);right:calc(var(--u)*60);bottom:calc(var(--u)*24);background:var(--capbg);color:var(--capink);padding:calc(var(--u)*16) calc(var(--u)*24);display:flex;gap:calc(var(--u)*14);align-items:center;pointer-events:auto;font-size:calc(var(--u)*24);border-radius:calc(var(--u)*18);box-shadow:0 calc(var(--u)*8) calc(var(--u)*28) rgba(0,0,0,.25);animation:fin .35s var(--ease)}\n.instr .msg{flex:1}\n.instr.side{right:auto;left:calc(var(--u)*120);width:calc(var(--u)*760);bottom:auto;top:calc(var(--u)*320);flex-wrap:wrap}\n.instr.side .msg{flex:1 1 100%;font-size:calc(var(--u)*30);line-height:1.3}\n.instr .btn{font-size:calc(var(--u)*19);min-height:calc(var(--u)*48);background:var(--capink);color:var(--capbg);border-color:var(--capink)}\n.instr .btn.sec{background:transparent;color:var(--capink);border-color:rgba(255,255,255,.45)}\n.instr .note{display:block;font-size:calc(var(--u)*19);opacity:.92;margin-top:calc(var(--u)*4)}\n.back{position:absolute;right:calc(var(--u)*24);top:calc(var(--u)*20)}\n.back .btn{font-size:calc(var(--u)*18);min-height:calc(var(--u)*46);padding:calc(var(--u)*6) calc(var(--u)*20);background:var(--mbg);color:var(--pbtn);border-color:var(--mbg);box-shadow:var(--sh16)}\n.cert{position:relative;background:var(--mbg);color:var(--pink);border-radius:calc(var(--u)*20);padding:calc(var(--u)*48) calc(var(--u)*40);text-align:center;overflow:hidden;box-shadow:inset 0 0 0 calc(var(--u)*2) var(--pline2)}\n.cert::before{content:\"\";position:absolute;left:0;right:0;top:0;height:calc(var(--u)*12);background:linear-gradient(90deg,var(--pbtn),var(--hotc))}\n.cert .seal{width:calc(var(--u)*84);height:calc(var(--u)*84);border-radius:50%;background:var(--psel);color:var(--pbtn);display:grid;place-items:center;margin:0 auto calc(var(--u)*14)}\n.cert .seal svg{width:56%;height:56%;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.cert .big{font-size:calc(var(--u)*46);font-weight:700;letter-spacing:-.01em;margin:calc(var(--u)*10) 0}\n.cert .k{margin-bottom:calc(var(--u)*6)}\n/* compact: phones (portrait or landscape) and small stages */\n#app.compact .panel,#app.compact .panel.wide{left:0!important;top:0!important;right:0;bottom:0;width:auto!important;height:100%!important;max-height:none!important;transform:none!important;border-radius:0;padding:20px 18px 0;font-size:16px;box-shadow:none;display:flex;flex-direction:column;animation:none}\n#app.compact .panel.sheet{top:auto!important;height:auto!important;max-height:64%!important;border-radius:22px 22px 0 0;box-shadow:0 -10px 30px rgba(0,0,0,.18);padding-top:18px}\n#app.compact .panel .k{font-size:12px;margin-bottom:6px}\n#app.compact .panel h2{font-size:21px;margin-bottom:12px}\n#app.compact .panel h2.sr{position:static!important;width:auto!important;height:auto!important;clip:auto!important;white-space:normal!important;font-size:16px;font-weight:400;margin:0 0 8px}\n#app.compact .panel p{margin-bottom:10px}\n#app.compact .panel .opts{gap:10px;margin:12px 0}\n#app.compact .panel .opt{font-size:16px;min-height:54px;padding:12px 14px;border-radius:14px;gap:12px;border-width:2px}\n#app.compact .panel .opt .mk{width:28px;height:28px;font-size:13px;border-width:2px}\n#app.compact .panel .row{position:sticky;bottom:0;margin:auto -18px 0;padding:12px 18px calc(12px + env(safe-area-inset-bottom));background:var(--mbg);box-shadow:0 -1px 0 var(--cedge);z-index:1;gap:10px}\n#app.compact .panel .row .btn{flex:1 1 auto}\n#app.compact .panel .row label{flex:1 1 100%;font-size:15px}\n#app.compact .panel .chips{gap:8px;margin:4px 0 8px}\n#app.compact .panel .chip{font-size:13px;padding:5px 12px}\n#app.compact .panel .qbar{height:5px;margin:0 0 16px}\n#app.compact .panel .modes{grid-template-columns:1fr;gap:10px;margin:14px 0}\n#app.compact .panel .mode{flex-direction:row;align-items:center;padding:14px;border-radius:16px;gap:14px}\n#app.compact .panel .mode .mi2{width:48px;height:48px;border-radius:12px;flex:0 0 auto}\n#app.compact .panel .mode b{font-size:17px;display:block}\n#app.compact .panel .mode span{font-size:14px}\n#app.compact .panel .mode .done{font-size:12px}\n#app.compact .btn{font-size:16px;min-height:50px;padding:6px 18px;border-radius:12px;border-width:2px}\n#app.compact .fb{font-size:15px;padding:12px 14px 12px 52px;border-radius:12px;margin-top:10px}\n#app.compact .fb::before{left:14px;top:12px;width:26px;height:26px}\n#app.compact .score{gap:16px}\n#app.compact .score svg{width:96px;height:96px}\n#app.compact .meter{height:10px}\n#app.compact .objs{font-size:15px;gap:8px 12px}\n#app.compact .objs .st{font-size:13px;padding:2px 10px}\n#app.compact .ord{font-size:15px;border-radius:12px}\n#app.compact .ord .n{width:30px;height:30px}\n#app.compact .ord button{min-width:44px;min-height:44px;font-size:15px}\n#app.compact .match{grid-template-columns:1fr;font-size:15px}\n#app.compact .match select,#app.compact .panel input[type=text]{font-size:16px;min-height:48px;border-width:2px}\n#app.compact .instr,#app.compact .instr.side{left:10px;right:10px;bottom:10px;top:auto;width:auto;font-size:15px;padding:12px 14px;border-radius:16px;flex-wrap:wrap;gap:8px}\n#app.compact .instr .msg{flex:1 1 100%}\n#app.compact .instr .btn{font-size:15px;min-height:46px;flex:1 1 auto}\n#app.compact .instr .note{font-size:14px}\n#app.compact .back{right:10px;top:10px}\n#app.compact .back .btn{font-size:14px;min-height:40px;padding:4px 14px}\n#app.compact .cert{padding:28px 18px;border-radius:16px}\n#app.compact .cert .big{font-size:26px}\n#app.compact .cert .seal{width:56px;height:56px}\n#app.compact .hot.show{outline-width:3px;box-shadow:0 0 0 8px var(--hotglow)}\n/* phone chrome */\n#app.phone{padding:0;max-width:none;min-height:100vh;min-height:100dvh;display:flex;flex-direction:column}\n#app.phone #top{margin:0;padding:12px 14px 10px;background:var(--cbg);border-bottom:1px solid var(--cedge);gap:10px;align-items:center}\n#app.phone #kicker{font-size:11px;margin-bottom:2px}\n#app.phone #title{font-size:17px}\n#app.phone #ttl{flex-basis:100%}\n#app.phone #parts{width:100%;border-radius:12px;padding:3px;-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent)}\n#app.phone #parts button{font-size:13px;padding:6px 12px;min-height:36px;border-radius:9px}\n#app.phone #player{border-radius:0;border:0;box-shadow:none;flex:1 0 auto;display:flex;flex-direction:column}\n#app.phone #stageBox{flex:1 0 auto;align-items:flex-start}\n#app.phone #bar{flex-wrap:wrap;padding:2px 6px calc(6px + env(safe-area-inset-bottom));gap:2px}\n#app.phone #seekWrap{order:-1;flex:1 1 100%;margin:0 8px;height:28px}\n#app.phone #bar .ib{width:44px;height:44px}\n#app.phone #time{min-width:0;margin-left:6px;flex:1;text-align:left}\n#app.phone #status{order:-1;flex:1 1 100%;padding:6px 8px 0;font-size:13px}\n#app.phone #bBack,#app.phone #bFwd{display:none}\n#app.phone #transcript{position:fixed;left:0;right:0;bottom:0;margin:0;max-height:72vh;border-radius:20px 20px 0 0;box-shadow:var(--sh28);z-index:30;padding:14px 18px calc(18px + env(safe-area-inset-bottom))}\n#app.phone #trClose{display:inline-grid;place-items:center}\n#app.phone #foot{padding:10px 14px 16px;margin:0}\n#app.phone #menu{right:6px;left:6px;bottom:calc(100% + 6px)}\n#app.short #top,#app.short #foot{display:none}\n/* embedded in an app */\n#app.embedded{max-width:none;margin:0;height:100%;padding:0;display:flex;flex-direction:column;overflow:auto}\n#app.embedded #top{padding:12px 14px 0;margin:0 0 10px}\n#app.embedded #player{border-radius:0;border-left:0;border-right:0;box-shadow:none}\n#app.embedded #foot{padding:0 14px 12px}\n/* bare: stage only (posters, thumbnails) */\n#app.bare{padding:0;max-width:none;background:var(--stagebg,var(--stage))}\n#app.bare #top,#app.bare #bar,#app.bare #foot,#app.bare #transcript,#app.bare #caption{display:none!important}\n#app.bare #player{border:0;border-radius:0;box-shadow:none}\n@media (prefers-reduced-motion: reduce){#app *{animation:none!important;transition:none!important}}\n@media print{#app{background:#fff;padding:0}#top,#bar,#transcript,#caption,#stage,#poster,#foot{display:none!important}#player{box-shadow:none;border:0}#stageWrap{aspect-ratio:auto!important;overflow:visible;background:#fff;width:100%!important}#overlay{position:static}.panel{position:static;transform:none;box-shadow:none;width:100%;max-height:none;font-size:16px;animation:none}.panel .row{display:none}.cert .big{font-size:30px}}\n.score .ring-v{animation:ringin 1.2s var(--ease)}@keyframes ringin{from{stroke-dashoffset:326.7}}";
const CD_MARKUP = "<div id=\"app\">\n <header id=\"top\"><div class=\"logo\" id=\"logo\"></div><div id=\"ttl\"><p id=\"kicker\"></p><h1 id=\"title\"></h1></div><nav id=\"parts\" aria-label=\"Sections of this lesson\"></nav></header>\n <main id=\"main\">\n  <div id=\"player\">\n   <div id=\"stageBox\">\n    <div id=\"stageWrap\">\n     <svg id=\"stage\" viewBox=\"0 0 1600 900\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-labelledby=\"stageLabel\"><title id=\"stageLabel\">Lesson</title></svg>\n     <div id=\"caption\" aria-hidden=\"true\"></div>\n     <div id=\"overlay\"></div>\n     <button id=\"poster\" type=\"button\" aria-label=\"Play\"><span class=\"pb\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M6 3.8v12.4c0 .8.9 1.3 1.6.9l10-6.2c.6-.4.6-1.3 0-1.7l-10-6.2C6.9 2.5 6 3 6 3.8z\"/></svg></span><span class=\"pl\" id=\"posterLabel\"></span></button>\n    </div>\n   </div>\n   <div id=\"bar\" role=\"toolbar\" aria-label=\"Player controls\">\n    <button id=\"bPlay\" class=\"ib\" type=\"button\" aria-label=\"Play\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path class=\"fill i-play\" d=\"M6.5 4.6v10.8c0 .7.8 1.1 1.4.7l8.6-5.4c.5-.3.5-1.1 0-1.4L7.9 3.9c-.6-.4-1.4 0-1.4.7z\"/><path class=\"fill i-pause\" d=\"M5.5 4.5c0-.6.4-1 1-1h1.6c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1H6.5c-.6 0-1-.4-1-1zm5.4 0c0-.6.4-1 1-1h1.6c.6 0 1 .4 1 1v11c0 .6-.4 1-1 1h-1.6c-.6 0-1-.4-1-1z\"/></svg></button>\n    <button id=\"bBack\" class=\"ib\" type=\"button\" aria-label=\"Back 10 seconds\" title=\"Back 10 seconds\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M4.2 7.2A6.6 6.6 0 1 1 3.6 12\"/><path d=\"M3.8 3.6v3.8h3.8\"/><text x=\"10.6\" y=\"13.2\" text-anchor=\"middle\">10</text></svg></button>\n    <button id=\"bFwd\" class=\"ib\" type=\"button\" aria-label=\"Forward 10 seconds\" title=\"Forward 10 seconds\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M15.8 7.2A6.6 6.6 0 1 0 16.4 12\"/><path d=\"M16.2 3.6v3.8h-3.8\"/><text x=\"9.4\" y=\"13.2\" text-anchor=\"middle\">10</text></svg></button>\n    <div id=\"seekWrap\"><input id=\"seek\" type=\"range\" min=\"0\" step=\"0.05\" value=\"0\" aria-label=\"Position\"><div id=\"marks\"></div></div>\n    <span id=\"time\">0:00 / 0:00</span>\n    <span id=\"status\" hidden></span>\n    <button id=\"bCC\" class=\"ib\" type=\"button\" aria-pressed=\"true\" aria-label=\"Captions\" title=\"Captions (C)\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><rect x=\"2.5\" y=\"4.5\" width=\"15\" height=\"11\" rx=\"2.5\"/><path d=\"M8.6 8.4a2 2 0 1 0 0 3.2M13.6 8.4a2 2 0 1 0 0 3.2\"/></svg></button>\n    <button id=\"bTr\" class=\"ib\" type=\"button\" aria-pressed=\"false\" aria-controls=\"transcript\" aria-label=\"Transcript\" title=\"Transcript (T)\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><rect x=\"4\" y=\"2.8\" width=\"12\" height=\"14.4\" rx=\"2\"/><path d=\"M7 7h6M7 10h6M7 13h3.5\"/></svg></button>\n    <button id=\"bMore\" class=\"ib\" type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\" aria-label=\"Settings\" title=\"Settings\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path d=\"M3.5 6h7M15 6h1.5M3.5 14h2M9.5 14h7\"/><circle cx=\"12.8\" cy=\"6\" r=\"1.9\"/><circle cx=\"7.4\" cy=\"14\" r=\"1.9\"/></svg></button>\n    <button id=\"bFS\" class=\"ib\" type=\"button\" aria-label=\"Full screen\" title=\"Full screen (F)\"><svg viewBox=\"0 0 20 20\" aria-hidden=\"true\"><path class=\"i-enter\" d=\"M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4\"/><path class=\"i-exit\" d=\"M7.5 3.5v4h-4M12.5 3.5v4h4M7.5 16.5v-4h-4M12.5 16.5v-4h4\"/></svg></button>\n    <div id=\"menu\" role=\"group\" aria-label=\"Settings\" hidden>\n     <div class=\"mrow\"><label for=\"bRate\">Speed</label><select id=\"bRate\"><option value=\"0.75\">0.75\u00d7</option><option value=\"1\" selected>1\u00d7</option><option value=\"1.25\">1.25\u00d7</option><option value=\"1.5\">1.5\u00d7</option></select></div>\n     <button id=\"bVoice\" class=\"mi\" type=\"button\" aria-pressed=\"true\" hidden>Narration</button>\n     <button id=\"bMusic\" class=\"mi\" type=\"button\" aria-pressed=\"false\" hidden>Music</button>\n     <button id=\"bMotion\" class=\"mi\" type=\"button\" aria-pressed=\"false\">Reduce motion</button>\n     <button id=\"bRef\" class=\"mi\" type=\"button\" hidden>Copy a review reference</button>\n    </div>\n   </div>\n  </div>\n  <div id=\"live\" class=\"sr\" aria-live=\"polite\"></div>\n  <section id=\"transcript\" hidden aria-label=\"Transcript\"></section>\n </main>\n <footer id=\"foot\"></footer>\n</div>";
function CDMount(ROOT,S,OPT){
"use strict";
/* ============================================================
   Content Designer player 3 · lessons as one HTML page of SVG.
   Film scenes, walkthroughs (watch / try / test), assessments,
   branching scenarios, captions, narration, SCORM or app
   tracking. Landscape for laptops and tablets; portrait layouts
   for phones. Mounts into a page or into an app's shadow root.
   ============================================================ */
OPT=OPT||{};
const EMB=!!OPT.embedded,DOC=document,WIN=window;
let W=1600,H=900,M=120,PORTRAIT=false;
const NS='http://www.w3.org/2000/svg';
const DEF={name:'Neutral',font:'"Segoe UI",system-ui,-apple-system,Roboto,Arial,sans-serif',fontHead:null,radius:8,stroke:2,device:'none',transition:'fade',decor:'glow',elevation:true,
 surfaces:{brand:{bg:'#1B2A4A',ink:'#FFFFFF',muted:'#C9D1E3',focus:'#4FC3F7',focusInk:'#1B2A4A',line:'#3A4A6B',card:'#24365C',cardInk:'#FFFFFF'},
  light:{bg:'#F5F6F8',ink:'#1B2A4A',muted:'#4A5570',focus:'#2563B0',focusInk:'#FFFFFF',focusLine:'#1B2A4A',line:'#D5DAE5',card:'#FFFFFF',cardInk:'#1B2A4A'},
  accent:{bg:'#E6F2FB',ink:'#0B1A33',muted:'#2E3A52',focus:'#1B2A4A',focusInk:'#FFFFFF',line:'#1B2A4A',card:'#FFFFFF',cardInk:'#1B2A4A'}},
 page:'#EEF1F6',chrome:{bg:'#FFFFFF',ink:'#1B2A4A',muted:'#4A5570',line:'#8C95AB',accent:'#2563B0',accentInk:'#FFFFFF',focusRing:'#2563B0',focusGlow:'#FFFFFF'},
 panel:{ink:'#1B2A4A',muted:'#4A5570',line:'#8C95AB',accent:'#2563B0',accentInk:'#FFFFFF',select:'#EAF1FB'},
 caption:{bg:'#111827',ink:'#FFFFFF'},ok:'#0E7A3A',bad:'#C62828',secondary:'#7E57C2',logo:null};
const TH=Object.assign({},DEF,S.theme||{});
['surfaces','chrome','panel','caption'].forEach(k=>{TH[k]=Object.assign({},DEF[k],(S.theme||{})[k]||{});});
['brand','light','accent'].forEach(k=>{TH.surfaces[k]=Object.assign({},DEF.surfaces[k],((S.theme||{}).surfaces||{})[k]||{});});
const FONT=TH.font,FONTH=TH.fontHead||TH.font,RAD=+TH.radius||0,WB=+TH.bold||700;
const HP=new URLSearchParams(String(OPT.params||'').replace(/^#/,'').replace(/&amp;/g,'&'));
const CAPTURE=!EMB&&(HP.has('t')||HP.has('scene')||HP.has('show'));
let reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches||HP.get('motion')==='0';
const PFX='cd'+Math.random().toString(36).slice(2,7);let UID=0;
// ---------- colour helpers ----------
function hex(c){c=String(c||'#000').replace('#','');if(c.length===3)c=c.split('').map(x=>x+x).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function mix(a,b,t){const A=hex(a),B=hex(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('');}
function tint(c,t){return mix(c,'#ffffff',t===undefined?0.9:t);}
// ---------- DOM ----------
const $=id=>ROOT.getElementById(id);
const APP=$('app');APP.classList.add('cd');if(EMB)APP.classList.add('embedded');if(HP.get('chrome')==='0')APP.classList.add('bare');
// ---------- CSS variables from the theme ----------
(function(){const c=TH.chrome,p=TH.panel,ls=TH.surfaces.light;const tgt=[APP.style];if(!EMB)tgt.push(DOC.documentElement.style);
 const set=(k,v)=>tgt.forEach(r=>r.setProperty(k,v));
 set('--font',FONT);set('--page',TH.page);set('--cbg',c.bg);set('--cink',c.ink);set('--cmuted',c.muted);set('--cline',c.line);set('--cacc',c.accent);set('--caccink',c.accentInk);
 set('--ring',c.focusRing);set('--glow',c.focusGlow);set('--stage',TH.surfaces.brand.bg);set('--capbg',TH.caption.bg);set('--capink',TH.caption.ink);
 set('--pink',p.ink);set('--pmuted',p.muted);set('--pline',p.line);set('--pline2',p.line2||mix(p.line,'#ffffff',0.45));set('--pacc',p.accent);set('--paccink',p.accentInk);set('--psel',p.select);
 set('--bold',WB);set('--cedge',c.edge||mix(c.bg,'#000000',0.1));set('--pbtn',p.button||p.ink);set('--pbtnink',p.buttonInk||'#fff');set('--ok',TH.ok);set('--bad',TH.bad);
 set('--okbg',TH.okbg||tint(TH.ok,0.9));set('--badbg',TH.badbg||tint(TH.bad,0.92));set('--okink',TH.okInk||mix(TH.ok,'#000000',0.15));set('--badink',TH.badInk||mix(TH.bad,'#000000',0.12));
 set('--rad',RAD+'px');set('--radbig',(RAD?RAD*2:0)+'px');set('--tink',c.pageInk||p.ink);set('--tmuted',c.pageMuted||p.muted);set('--kick',c.kicker||p.button||c.accent);
 set('--seg',c.segment||mix(TH.page,'#000000',0.06));set('--segon',c.segmentOn||'#ffffff');set('--hov',c.hover||mix(p.select,'#ffffff',0.35));set('--track',c.track||mix(c.line,'#ffffff',0.55));set('--mbg',c.menu||'#ffffff');
 set('--hotc',TH.hotspot||ls.focus);set('--hotglow',TH.hotspotGlow||tint(ls.focus,0.55));})();
const svg=$('stage'),overlay=$('overlay'),capEl=$('caption'),poster=$('poster'),live=$('live');
const stageWrap=$('stageWrap'),stageBox=$('stageBox'),PLAYER=$('player');
function setStageBg(c,c2){if(!c)return;if(CAPTURE||reduceMotion)stageBox.style.transition='none';stageBox.style.setProperty('--stagebg',c);stageBox.style.backgroundImage=c2&&c2!==c?`linear-gradient(135deg,${c},${c2})`:'none';}
// ---------- text measuring ----------
const cv=DOC.createElement('canvas').getContext('2d');
function tw(s,size,wt,fam){cv.font=(wt||400)+' '+size+'px '+(fam||FONT);return cv.measureText(s).width;}
function el(tag,a,p){const e=DOC.createElementNS(NS,tag);if(a)for(const k in a){const v=a[k];if(v!==undefined&&v!==null&&v!==false)e.setAttribute(k,v);}if(p)p.appendChild(e);return e;}
function tx(p,x,y,s,o){o=o||{};const e=el('text',{x:x,y:y,'font-size':o.size||24,'font-weight':o.wt||400,fill:o.fill||'#000','text-anchor':o.anchor||'start','font-family':o.fam||FONT,'letter-spacing':o.ls,opacity:o.op,style:'white-space:pre'},p);e.textContent=s;return e;}
function plain(s){return String(s==null?'':s).replace(/\*\*|==/g,'');}
function wrap(s,size,wt,max,fam){const out=[];String(s==null?'':s).split('\n').forEach(par=>{const w=par.split(/\s+/).filter(Boolean);let cur='';w.forEach(x=>{const t=cur?cur+' '+x:x;if(tw(plain(t),size,wt,fam)>max&&cur){out.push(cur);cur=x;}else cur=t;});out.push(cur);});return out;}
function fit(s,size,wt,max,maxLines,minSize,fam){let sz=size;let ls=wrap(s,sz,wt,max,fam);while(ls.length>maxLines&&sz>(minSize||12)){sz=Math.max(minSize||12,Math.floor(sz*0.93));ls=wrap(s,sz,wt,max,fam);}return{size:sz,lines:ls};}
// rich line: **bold** and ==focus== (focus gets a bar underneath in the focus colour)
function richLine(p,x,y,line,o){o=o||{};const size=o.size||24,wt=o.wt||400,fam=o.fam||FONT;const parts=[];const re=/(\*\*[^*]+\*\*|==[^=]+==)/g;let i=0,m;
 while((m=re.exec(line))){if(m.index>i)parts.push({t:line.slice(i,m.index)});const v=m[0];parts.push(v[0]==='*'?{t:v.slice(2,-2),b:1}:{t:v.slice(2,-2),f:1});i=m.index+v.length;}
 if(i<line.length)parts.push({t:line.slice(i)});
 const lsk=o.ls?o.ls*size/60:0;let total=0;parts.forEach(pt=>{pt.w=tw(pt.t,size,pt.b?WB:wt,fam)+lsk*pt.t.length;total+=pt.w;});
 let cx=o.anchor==='middle'?x-total/2:(o.anchor==='end'?x-total:x);const bars=[];
 parts.forEach(pt=>{if(pt.f){const b=el('rect',{x:cx-2,y:y+size*0.18,width:pt.w+4,height:Math.max(4,size*0.14),rx:Math.max(2,size*0.05),fill:o.focus||'#0ff'},p);bars.push(b);}
  tx(p,cx,y,pt.t,{size:size,wt:pt.b?WB:wt,fill:pt.f&&o.focusText?o.focusText:(o.fill||'#000'),fam:fam,ls:lsk?lsk.toFixed(2):undefined});cx+=pt.w;});
 return {width:total,bars:bars};}
function richBlock(p,x,y,text,o){o=o||{};const size=o.size||24,lh=o.lh||Math.round(size*1.32);const f=o.maxLines?fit(text,size,o.wt||400,o.max||800,o.maxLines,o.minSize,o.fam):{size:size,lines:wrap(text,size,o.wt||400,o.max||800,o.fam)};
 const lh2=Math.round(lh*f.size/size);const bars=[];let w=0;
 f.lines.forEach((ln,i)=>{const r=richLine(p,x,y+i*lh2,ln,Object.assign({},o,{size:f.size}));bars.push(...r.bars);w=Math.max(w,r.width);});
 return {height:f.lines.length*lh2,lines:f.lines.length,size:f.size,bars:bars,width:w,lh:lh2};}
// ---------- icons: 24 px grid, line icons ----------
const IC={
 health:['M12 20L3 11V7l3-3h3l3 3 3-3h3l3 3v4z','M6.5 11.5h3l1.5-2.5 2 5 1.5-2.5h3'],
 life:['M3 5h18v16H3z','M3 9h18','M8 3v4','M16 3v4','M12 11.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z'],
 resilience:['M12 3l8 3v7l-8 8-8-8V6z','M8.5 12l2.5 2.5 4.5-5'],
 capability:['M12 6L4 4v14l8 2 8-2V4z','M12 6v14'],
 chat:['M3 4h18v12H10l-5 4v-4H3z'],
 thank:['M3 4h18v12H10l-5 4v-4H3z','M12 13l-3.5-3.5V8l1.5-1.5h.5L12 8l1.5-1.5h.5L15.5 8v1.5z'],
 explain:['M4 4h16v16H4z','M12 10.5v6','M12 7.5v1'],
 info:['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18','M12 10.5v6','M12 7.5v.5'],
 consent:['M5 3h14v18H5z','M8 12.5l3 3 5-6'],
 ask:['M4 4h16v16H4z','M9.5 9.5V8h5v4l-2.5 1.5V15','M12 17.5v1'],
 signpost:['M12 2v20','M5 5h12l3 3-3 3H5z','M19 13H7l-3 3 3 3h12z'],
 headset:['M4 14v-3a8 8 0 0 1 16 0v3','M4 14h3v6H4z','M17 14h3v6h-3z','M18.5 20v1.5H13'],
 person:['M12 3.5a4 4 0 1 0 0 8a4 4 0 1 0 0-8','M4 21v-2.5L7 15.5h10l3 3V21'],
 people:['M9 4a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7','M2 20v-2l3-3h8l3 3v2','M16 4.5a3 3 0 0 1 0 6','M18 15l3 3v2'],
 check:['M4 12.5l5 5L20 6.5'],
 cross:['M5 5l14 14','M19 5L5 19'],
 alert:['M12 3l10 18H2z','M12 10v5','M12 17v1.5'],
 lock:['M5 11h14v10H5z','M8 11V7a4 4 0 0 1 8 0v4'],
 doc:['M6 2h9l5 5v15H6z','M15 2v5h5','M9 12h7','M9 16h7'],
 clock:['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18','M12 7v5l3.5 2.5'],
 search:['M10 4a6 6 0 1 0 0 12a6 6 0 1 0 0-12','M14.5 14.5L21 21'],
 flag:['M5 21V3','M5 4h13l-3 4 3 4H5'],
 pound:['M16.5 6.5A4 4 0 0 0 9 8v11','M6 12h8','M6 19h12'],
 home:['M3 11l9-8 9 8','M5 9v12h14V9','M10 21v-6h4v6'],
 bulb:['M9 18h6','M10 21h4','M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z'],
 list:['M8 6h13','M8 12h13','M8 18h13','M3 6h2','M3 12h2','M3 18h2'],
 arrow:['M3 12h17','M14 6l6 6-6 6'],
 back:['M20 12H5','M11 5l-7 7 7 7'],
 chevron:['M9 5l7 7-7 7'],
 chevdown:['M5 9l7 7 7-7'],
 mail:['M3 5h18v14H3z','M3 5l9 8 9-8'],
 calendar:['M3 5h18v16H3z','M3 9h18','M8 3v4','M16 3v4'],
 heart:['M12 20L3 11V7l3-3h3l3 3 3-3h3l3 3v4z'],
 star:['M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z'],
 quote:['M4 7h6v6H6.5v4','M14 7h6v6h-3.5v4'],
 award:['M7 3h10v6a5 5 0 0 1-10 0z','M7 5H3v2a4 4 0 0 0 4 4','M17 5h4v2a4 4 0 0 1-4 4','M12 14v4','M7 21h10','M9 18h6v3H9z'],
 retry:['M20 12a8 8 0 1 1-2.3-5.7','M20 3v5h-5'],
 gear:['M12 8.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7','M12 2v3','M12 19v3','M2 12h3','M19 12h3','M4.9 4.9l2.1 2.1','M17 17l2.1 2.1','M4.9 19.1L7 17','M17 7l2.1-2.1'],
 target:['M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18','M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9','M12 11v2'],
 eye:['M2 12l5-6h10l5 6-5 6H7z','M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5'],
 ear:['M7 10a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-5.5 1.5','M10 10a2 2 0 0 1 4 0'],
 wallet:['M3 7h18v13H3z','M3 7l13-4v4','M16 12h5v4h-5z'],
 shield:['M12 3l8 3v7l-8 8-8-8V6z'],
 play:['M7 4l13 8-13 8z'],
 pause:['M6 4h4v16H6z','M14 4h4v16h-4z'],
 edit:['M4 20h4L20 8l-4-4L4 16z','M14 6l4 4'],
 save:['M4 4h13l3 3v13H4z','M7 4v5h9V4','M7 20v-7h10v7'],
 tick:['M4 12.5l5 5L20 6.5'],
 plus:['M12 4v16','M4 12h16'],
 dot:['M11 11h2v2h-2z'],
 phone:['M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z'],
 mobile:['M7 2h10v20H7z','M11 18.5h2'],
 money:['M3 6h18v12H3z','M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6','M6 9v6','M18 9v6'],
 book:['M12 6L4 4v14l8 2 8-2V4z','M12 6v14'],
 bell:['M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z','M10 20.5a2 2 0 0 0 4 0'],
 camera:['M3 7h4l2-3h6l2 3h4v13H3z','M12 9.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7'],
 drop:['M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z'],
 cone:['M10 3h4l5 16H5z','M8.2 9h7.6','M6.8 14h10.4','M3 21h18'],
 pin:['M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z','M12 6.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5'],
 image:['M3 5h18v14H3z','M3 16l5-5 4 4 3-3 6 6','M15.5 8a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3'],
 task:['M10 6h10','M10 12h10','M10 18h10','M3.5 6l1.6 1.6L8 4.7','M3.5 12l1.6 1.6L8 10.7','M3.5 18l1.6 1.6L8 16.7'],
 store:['M4 10v10h16V10','M3 10l2-6h14l2 6z','M10 20v-5h4v5'],
 box:['M3 7l9-4 9 4v10l-9 4-9-4z','M3 7l9 4 9-4','M12 11v10'],
 send:['M3 11l18-8-8 18-2-8z'],
 more:['M5 12h.01','M12 12h.01','M19 12h.01'],
 mop:['M15 2l-3.5 11','M6 13h11l2 8H4z','M8.5 17v4','M12 17v4','M15.5 17v4'],
 walk:['M13 4.5a1.5 1.5 0 1 0 0 .1','M10 21l2.5-6 2.5 2v4','M7 12l3-4h4l2 4 3 1','M10 8l-1 5'],
 hand:['M8 12V5.5a1.5 1.5 0 0 1 3 0V11','M11 10V4.5a1.5 1.5 0 0 1 3 0V11','M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3 15.5a1.6 1.6 0 0 1 2.6-1.8L8 16'],
 cart:['M3 4h2.5l2.5 11h11l2-8H6.5','M9 20a1 1 0 1 0 0 .1','M17 20a1 1 0 1 0 0 .1'],
 tag:['M3 12V3h9l9 9-9 9z','M7.5 7.5h.01'],
 sparkle:['M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z','M19 16l.8 2.2 2.2.8-2.2.8L19 22l-.8-2.2-2.2-.8 2.2-.8z'],
 wifi:['M2.5 9a14 14 0 0 1 19 0','M5.5 12.5a9.5 9.5 0 0 1 13 0','M8.8 16a5 5 0 0 1 6.4 0','M12 19.5h.01'],
 thumb:['M7 11v10H3V11z','M7 11l4-8a2 2 0 0 1 2.8 1.8L13 9h6a2 2 0 0 1 2 2.3l-1.4 8a2 2 0 0 1-2 1.7H7']};
function icon(p,name,x,y,size,col,sw){const d=IC[name]||IC.dot;const g=el('g',{transform:`translate(${x},${y}) scale(${size/24})`,fill:'none',stroke:col||'#000','stroke-width':(sw||TH.stroke||2),'stroke-linecap':TH.iconStyle==='round'?'round':'square','stroke-linejoin':TH.iconStyle==='round'?'round':'miter','stroke-miterlimit':10},p);d.forEach(dd=>el('path',{d:dd},g));return g;}
// ---------- sanitiser for authored SVG fragments ----------
function sanitise(markup){const doc=new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">'+markup+'</svg>','image/svg+xml');const root=doc.documentElement;if(root.nodeName==='parsererror'||root.querySelector('parsererror'))return null;
 root.querySelectorAll('script,foreignObject,iframe,object,embed,use[href^="http"],image[href^="http"]').forEach(n=>n.remove());
 root.querySelectorAll('*').forEach(n=>{[...n.attributes].forEach(a=>{const nm=a.name.toLowerCase(),v=a.value.trim().toLowerCase();if(nm.startsWith('on')||((nm==='href'||nm==='xlink:href')&&(v.startsWith('javascript')||v.startsWith('http'))))n.removeAttribute(a.name);});});
 return root;}
// ---------- palette and shape helpers ----------
function surf(n){return TH.surfaces[n]||TH.surfaces.light;}
const ease=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
const easeOut=x=>x<=0?0:x>=1?1:1-Math.pow(1-x,3);
const easeOutBack=x=>x<=0?0:x>=1?1:1+2.2*Math.pow(x-1,3)+1.2*Math.pow(x-1,2);
function fmt(x){x=Math.max(0,Math.round(x));return Math.floor(x/60)+':'+String(x%60).padStart(2,'0');}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function shuffle(a,rng){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor((rng||Math.random)()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function seeded(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return (s%100000)/100000;};}
function nid(){return PFX+'_'+(++UID);}
function defsOf(root){let d=root.querySelector(':scope > defs');if(!d){d=el('defs',{});root.insertBefore(d,root.firstChild);}return d;}
function CR(){return PORTRAIT?Math.max(18,RAD*3):Math.max(12,RAD*2);}
let SHADOW=null;
function shadowId(root){const d=defsOf(root);let f=d.querySelector('filter[data-sh]');if(f)return f.id;f=el('filter',{id:nid(),'data-sh':1,x:'-20%',y:'-20%',width:'140%',height:'160%','color-interpolation-filters':'sRGB'},d);
 el('feDropShadow',{dx:0,dy:PORTRAIT?3:2,stdDeviation:PORTRAIT?3:2,'flood-color':'#000','flood-opacity':.07},f);el('feDropShadow',{dx:0,dy:PORTRAIT?12:8,stdDeviation:PORTRAIT?16:12,'flood-color':'#000','flood-opacity':.09},f);return f.id;}
function card(p,x,y,w,h,o){o=o||{};const r=o.r!==undefined?o.r:CR();const a={x:x,y:y,width:w,height:h,rx:r,fill:o.fill||'#fff'};
 if(TH.elevation!==false&&o.elev!==0&&o.root)a.filter='url(#'+shadowId(o.root)+')';if(o.stroke){a.stroke=o.stroke;a['stroke-width']=o.sw||2;}return el('rect',a,p);}
function iconTile(p,name,x,y,size,s,o){o=o||{};const g=el('g',{},p);const bgc=o.bg||s.tile||s.mark||tint(s.focus,0.88);const ink=o.ink||s.tileInk||s.markInk||s.focus;
 const b=el('rect',{x:x,y:y,width:size,height:size,rx:Math.round(size*0.28),fill:bgc},g);const ic=icon(g,name,x+size*0.22,y+size*0.22,size*0.56,ink,(TH.stroke||2)*1.05);return{g:g,bg:b,ic:ic,on:(v,s2)=>{b.setAttribute('fill',v?s.focus:bgc);ic.setAttribute('stroke',v?(s.focusInk||'#fff'):ink);}};}
function initials(n){const w=String(n||'').replace(/[^A-Za-z\s'-]/g,'').trim().split(/\s+/).filter(x=>!/^(mr|mrs|ms|miss|dr)$/i.test(x));return((w[0]||'?')[0]+(w.length>1?w[w.length-1][0]:'')).toUpperCase();}
function avatar(p,name,cx,cy,r,bgc,ink){const g=el('g',{},p);el('circle',{cx:cx,cy:cy,r:r,fill:bgc},g);tx(g,cx,cy+r*0.36,initials(name),{size:Math.round(r*0.92),wt:WB,fill:ink,anchor:'middle'});return g;}

/* ============================================================
   Brand device: a short accent bar in the focus colour (or none)
   ============================================================ */
function device(p,x,y,w,h,col,focusCol,reg,si,at,opts){opts=opts||{};if(TH.device!=='underline')return null;const lw=Math.min(w,opts.uy!==undefined?120:220);const bh=PORTRAIT?8:6;const r=el('rect',{x:x,y:opts.uy!==undefined?opts.uy:y+h-bh,width:lw,height:bh,rx:bh/2,fill:focusCol},p);if(reg)reg.push({sc:si,k:'grow',e:r,at:at||0,dur:.8,w:lw,x:x});return r;}

/* ============================================================
   Scene builders (film). Each draws into root and registers
   time-based animations in R (the registry). Every builder lays
   out for the current canvas: landscape 1600 x 900 or portrait
   900 x 1600 (phones).
   ============================================================ */
let R=[],LASTBG=null;
function appear(g,at,si,o){o=o||{};g.setAttribute('opacity',0);R.push({sc:si,k:'ap',g:g,at:+at||0,dy:o.dy===undefined?(PORTRAIT?22:14):o.dy,dx:o.dx||0,dur:o.dur||.55,until:o.until});return g;}
function SZ(){return PORTRAIT?{title:86,sub:38,head:58,statement:66,body:40,small:31,kick:28,cardT:40,cardB:32,stepT:40,stepB:31,chat:34,chatName:24,end:40}
 :{title:80,sub:30,head:52,statement:62,body:34,small:24,kick:20,cardT:32,cardB:24,stepT:30,stepB:22,chat:26,chatName:20,end:30};}
function TOP(){return PORTRAIT?240:172;}
function BOT(){return PORTRAIT?H-250:772;}
function bg(root,s,o){o=o||{};const r=el('rect',{x:0,y:0,width:W,height:H,fill:s.bg},root);LASTBG=s.bg2&&TH.decor!=='none'&&!o.plain?[s.bg,s.bg2]:s.bg;
 if(s.bg2&&s.bg2!==s.bg&&TH.decor!=='none'){const id=nid();const lg=el('linearGradient',{id:id,x1:'0',y1:'0',x2:'1',y2:'1'},defsOf(root));el('stop',{offset:'0','stop-color':s.bg},lg);el('stop',{offset:'1','stop-color':s.bg2},lg);r.setAttribute('fill','url(#'+id+')');}
 if(s.glow&&TH.decor!=='none'&&!o.plain){const id=nid();const rg=el('radialGradient',{id:id},defsOf(root));el('stop',{offset:'0','stop-color':s.glow,'stop-opacity':s.glowOpacity||.42},rg);el('stop',{offset:'.55','stop-color':s.glow,'stop-opacity':(s.glowOpacity||.42)*.35},rg);el('stop',{offset:'1','stop-color':s.glow,'stop-opacity':0},rg);
  const g=el('g',{},root);const R0=Math.max(W,H);el('circle',{cx:W*0.94,cy:H*0.04,r:R0*0.5,fill:'url(#'+id+')'},g);el('circle',{cx:W*0.0,cy:H*1.04,r:R0*0.38,fill:'url(#'+id+')',opacity:.75},g);
  if(o.si!==undefined)R.push({sc:o.si,k:'drift',g:g});}
 return r;}
function kickerText(root,x,y,s,col,size){if(!s)return;tx(root,x,y,String(s).toUpperCase(),{size:size||(PORTRAIT?28:20),wt:WB,fill:col,ls:PORTRAIT?4:3.5});}
function kickCol(s){return s.surfaceName==='light'||s.surfaceName==='accent'?(s.kicker||s.focus||s.muted):s.focus;}
function scTitle(sc,root,a,si){const s=surf(sc.surface||'brand');bg(root,s,{si:si});const z=SZ();
 const ky=PORTRAIT?Math.round(H*0.31):250,hy=ky+(PORTRAIT?112:92);
 device(root,M,0,W,0,s.muted,s.focus,R,si,0.1,{uy:ky-(PORTRAIT?64:54)});
 const g=el('g',{},root);kickerText(g,M,ky,sc.kicker,s.focus);
 const hb=richBlock(g,M,hy,sc.heading||'',{size:z.title,wt:WB,fill:s.ink,max:W-M*2-(PORTRAIT?0:240),maxLines:PORTRAIT?5:3,minSize:PORTRAIT?58:48,fam:FONTH,focus:s.focus,ls:-1.2,lh:Math.round(z.title*1.12)});
 appear(g,sc.headAt!==undefined?sc.headAt:0.35,si,{dy:PORTRAIT?26:18});
 if(sc.sub){const sg=el('g',{},root);richBlock(sg,M,hy+hb.height+(PORTRAIT?36:28),sc.sub,{size:z.sub,fill:s.muted,max:W-M*2-(PORTRAIT?0:300),maxLines:PORTRAIT?5:3,focus:s.focus});appear(sg,sc.subAt!==undefined?sc.subAt:1.1,si);}
 logo(root,sc,s);}
function logo(root,sc,s){const L=TH.logo;if(!L||!L.svg||sc.logo===false)return;const pos=sc.logoPos||L.position||'top';const node=sanitise(L.svg);if(!node)return;
 const g=el('g',{},root);const vb=(node.getAttribute('viewBox')||'0 0 200 60').split(/[\s,]+/).map(Number);const wantW=Math.min(L.width||220,W*0.4);const k=wantW/vb[2];const h=vb[3]*k;
 const x=pos==='top'?M:W-M-wantW,y=pos==='top'?(PORTRAIT?110:80):H-(PORTRAIT?140:90)-h;g.setAttribute('transform',`translate(${x},${y}) scale(${k})`);[...node.childNodes].forEach(c=>g.appendChild(DOC.importNode(c,true)));}
function scSection(sc,root,a,si){const s=surf(sc.surface||'brand');bg(root,s,{si:si});const z=SZ();
 const ny=PORTRAIT?Math.round(H*0.36):330;device(root,M,0,W,0,s.line,s.focus,R,si,0.1,{uy:ny-(PORTRAIT?196:142)});
 const g=el('g',{},root);tx(g,M,ny,sc.number||'',{size:PORTRAIT?170:124,wt:WB,fill:s.focus,fam:FONTH,ls:-3});
 const hy=ny+(PORTRAIT?130:120);const hb=richBlock(g,M,hy,sc.heading||'',{size:PORTRAIT?68:64,wt:WB,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?4:2,minSize:44,fam:FONTH,focus:s.focus,ls:-1,lh:PORTRAIT?78:74});
 if(sc.sub)richBlock(g,M,hy+hb.height+(PORTRAIT?34:30),sc.sub,{size:z.sub,fill:s.muted,max:W-M*2,maxLines:PORTRAIT?4:2});
 appear(g,0.3,si,{dx:PORTRAIT?0:-30,dy:PORTRAIT?24:0});}
function heading(root,sc,s,si,y){if(!sc.heading)return 0;const z=SZ();const g=el('g',{},root);
 kickerText(g,M,y-(PORTRAIT?72:58),sc.kicker,kickCol(s),z.kick);const hs=sc.headSize||z.head;
 const r=richBlock(g,M,y,sc.heading,{size:hs,wt:WB,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?3:2,minSize:PORTRAIT?42:36,fam:FONTH,focus:s.focus,ls:-.7,lh:Math.round(hs*1.17)});appear(g,sc.headAt||0.2,si,{dy:10});return r.height;}
function scStatement(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});const z=SZ();
 const ky=PORTRAIT?Math.round(H*0.27):260;const g=el('g',{},root);kickerText(g,M,ky,sc.kicker,kickCol(s),z.kick);
 if(sc.kicker)device(root,M,0,W,0,s.line,s.focus,R,si,0.1,{uy:ky-(PORTRAIT?60:50)});
 const fs=sc.size||z.statement;const ty=ky+(PORTRAIT?104:92);
 const r=richBlock(g,M,ty,sc.text||'',{size:fs,wt:WB,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?8:5,minSize:PORTRAIT?44:38,fam:FONTH,focus:s.focus,ls:-.7,lh:Math.round(fs*1.2)});
 appear(g,sc.textAt||0.3,si,{dy:16});
 r.bars.forEach((b,i)=>{const w=+b.getAttribute('width'),x=+b.getAttribute('x');b.setAttribute('width',0);R.push({sc:si,k:'grow',e:b,at:(sc.focusAt&&sc.focusAt[i]!==undefined)?sc.focusAt[i]:(sc.textAt||0.3)+0.9+i*0.5,dur:.6,w:w,x:x});});
 if(sc.note){const ng=el('g',{},root);richBlock(ng,M,ty+r.height+(PORTRAIT?52:40),sc.note,{size:z.sub,fill:s.muted,max:W-M*2,maxLines:PORTRAIT?5:3,focus:s.focus});appear(ng,sc.noteAt||2,si);}}
function scBullets(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});const z=SZ();
 const top0=TOP();const hh=heading(root,sc,s,si,top0);let y=top0+hh+(PORTRAIT?96:72);const items=sc.items||[];
 const avail=BOT()-y;const hasIcon=items.some(it=>it&&typeof it==='object'&&it.icon);const tile=PORTRAIT?92:68;
 const gap=Math.max(PORTRAIT?150:88,Math.min(PORTRAIT?250:128,avail/Math.max(1,items.length)));
 items.forEach((it,i)=>{const o=typeof it==='string'?{text:it}:it;const g=el('g',{},root);const fs=o.size||z.body;let tx0;
  if(hasIcon){iconTile(g,o.icon||'dot',M,y-fs*0.36-tile/2,tile,s);tx0=M+tile+(PORTRAIT?34:30);}
  else{el('rect',{x:M,y:y-fs*0.36-(PORTRAIT?8:6),width:PORTRAIT?16:12,height:PORTRAIT?16:12,rx:PORTRAIT?4:3,fill:s.focus},g);tx0=M+(PORTRAIT?46:40);}
  const r=richBlock(g,tx0,y,o.text||'',{size:fs,wt:o.bold?WB:400,fill:s.ink,max:W-tx0-M,maxLines:PORTRAIT?3:2,minSize:PORTRAIT?32:26,focus:s.focus});
  let sh=0;if(o.sub){const rs=richBlock(g,tx0,y+r.height+(PORTRAIT?8:4),o.sub,{size:z.small,fill:s.muted,max:W-tx0-M,maxLines:PORTRAIT?3:2});sh=rs.height+(PORTRAIT?8:4);}
  appear(g,o.at!==undefined?o.at:0.8+i*1.2,si,{dx:PORTRAIT?0:-16,dy:PORTRAIT?16:0});
  y+=Math.max(gap,r.height+sh+(PORTRAIT?44:26));});}
function scCards(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});const z=SZ();
 const top0=TOP();const hh=heading(root,sc,s,si,top0);const cards=sc.cards||[];const n=cards.length||1;
 const top=top0+hh+(PORTRAIT?66:50);const bottom=BOT();
 const cols=PORTRAIT?(sc.colsPortrait||(n<=4?1:2)):(sc.cols||(n<=4?n:Math.ceil(n/2)));const rows=Math.ceil(n/cols);const gap=PORTRAIT?20:28;
 const cw=(W-M*2-gap*(cols-1))/cols;const chMax=Math.min(PORTRAIT?(cols===1?330:440):(rows===1?480:256),(bottom-top-gap*(rows-1))/rows);
 const horiz=PORTRAIT&&cols===1;const cardInk=s.cardInk||s.ink,cardMut=s.cardMuted||s.muted;const pad=PORTRAIT?26:28;
 const tfs=PORTRAIT?(cols===1?38:34):(rows===1?z.cardT:30),bfs=PORTRAIT?(cols===1?30:28):(rows===1?z.cardB:22);
 const ts=horiz?Math.min(76,chMax-pad*2):(PORTRAIT?72:(rows===1?68:54));
 function content(p,c,x,y,ch){let tile=null,tx0=x+pad,yy;
  if(horiz){if(c.icon){tile=iconTile(p,c.icon,x+pad,y+pad,ts,s);tx0=x+pad+ts+28;}yy=y+pad+tfs*0.9;}
  else{if(c.icon){tile=iconTile(p,c.icon,x+pad,y+pad,ts,s);yy=y+pad+ts+tfs*1.25;}else yy=y+pad+tfs;}
  if(c.mark)tx(p,x+cw-pad,horiz?yy:y+pad+ts*0.78,c.mark,{size:PORTRAIT?52:(rows===1?56:44),wt:WB,fill:s.focus,anchor:'end',fam:FONTH,op:.9});
  const tmax=x+cw-pad-tx0-(c.mark?(PORTRAIT?90:70):0);
  const tr=richBlock(p,tx0,yy,c.title||'',{size:tfs,wt:WB,fill:cardInk,max:tmax,maxLines:2,minSize:PORTRAIT?28:22,fam:FONTH,focus:s.focus,ls:-.3,lh:Math.round(tfs*1.2)});
  let end=yy+tfs*0.3+(tr.lines-1)*tr.lh;
  if(c.text){const by=yy+tr.height+6;const room=y+ch-pad-(by-bfs*0.8);const ml=Math.max(1,Math.floor(room/(bfs*1.32)));
   const rb=richBlock(p,tx0,by,c.text,{size:bfs,fill:cardMut,max:x+cw-pad-tx0,maxLines:ml,minSize:PORTRAIT?27:17,focus:s.focus});end=by+(rb.lines-1)*rb.lh+bfs*0.3;}
  if(horiz&&c.icon)end=Math.max(end,y+pad+ts);
  return{tile:tile,end:end};}
 // measure, then lay out cards just tall enough for the tallest content
 const probe=el('g',{},root);let need=0;cards.forEach(c=>{const r=content(probe,c,0,0,chMax);need=Math.max(need,r.end+pad);});probe.remove();
 const ch=Math.max(Math.min(chMax,Math.ceil(need)),PORTRAIT?(horiz?140:240):(rows===1?250:170));const groups=[];
 cards.forEach((c,i)=>{const col=i%cols,row=Math.floor(i/cols);const x=M+col*(cw+gap),y=top+row*(ch+gap);const g=el('g',{},root);
  card(g,x,y,cw,ch,{fill:s.card,root:root});const ring=el('rect',{x:x,y:y,width:cw,height:ch,rx:CR(),fill:'none',stroke:s.focus,'stroke-width':PORTRAIT?6:4,opacity:0},g);
  const r=content(g,c,x,y,ch);appear(g,c.at!==undefined?c.at:0.8+i*0.9,si,{dy:20});groups.push({ring:ring,tile:r.tile,g:g});});
 if(sc.focus)R.push({sc:si,k:'focusSeq',items:groups,keys:sc.focus});}
function scSteps(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});const z=SZ();
 const top0=TOP();const hh=heading(root,sc,s,si,top0);const st=sc.steps||[];const n=st.length||1;const groups=[];
 const mk=s.mark||tint(s.focus,0.88),mkInk=s.markInk||s.focus,on=s.focus,onInk=s.focusInk||'#fff';
 if(!PORTRAIT){const top=top0+hh+72;const span=W-M*2;const stepW=span/n;const r0=Math.min(42,stepW*0.2);const cy=top+r0;
  const line=el('line',{x1:M+r0,y1:cy,x2:M+r0,y2:cy,stroke:s.rule||s.line,'stroke-width':4,'stroke-linecap':'round'},root);
  R.push({sc:si,k:'line',e:line,at:sc.lineAt||0.6,dur:Math.max(1.2,n*0.6),x1:M+r0,x2:M+stepW*(n-1)+r0});
  st.forEach((p,i)=>{const x=M+i*stepW;const g=el('g',{},root);const halo=el('circle',{cx:x+r0,cy:cy,r:r0+11,fill:'none',stroke:on,'stroke-width':3,opacity:0},g);const c=el('circle',{cx:x+r0,cy:cy,r:r0,fill:mk},g);
   const t=tx(g,x+r0,cy+r0*0.36,p.mark||String(i+1),{size:Math.round(r0*0.95),wt:WB,fill:mkInk,anchor:'middle',fam:FONTH});
   const tr=richBlock(g,x,top+r0*2+56,p.title||'',{size:z.stepT,wt:WB,fill:s.ink,max:stepW-28,maxLines:2,minSize:22,fam:FONTH,focus:s.focus,ls:-.3});
   if(p.text)richBlock(g,x,top+r0*2+56+tr.height+6,p.text,{size:z.stepB,fill:s.muted,max:stepW-32,maxLines:6,minSize:17,focus:s.focus});
   appear(g,p.at!==undefined?p.at:0.8+i*0.9,si,{dy:16});groups.push({c:c,t:t,halo:halo});});}
 else{const top=top0+hh+64;const bottom=BOT();const r0=40;const rowH=Math.max(150,Math.min(300,(bottom-top)/n));const cx=M+r0;
  const line=el('line',{x1:cx,y1:top+r0,x2:cx,y2:top+r0,stroke:s.rule||s.line,'stroke-width':5,'stroke-linecap':'round'},root);
  R.push({sc:si,k:'vline',e:line,at:sc.lineAt||0.6,dur:Math.max(1.2,n*0.6),y1:top+r0,y2:top+rowH*(n-1)+r0});
  st.forEach((p,i)=>{const cy=top+i*rowH+r0;const g=el('g',{},root);const halo=el('circle',{cx:cx,cy:cy,r:r0+11,fill:'none',stroke:on,'stroke-width':4,opacity:0},g);const c=el('circle',{cx:cx,cy:cy,r:r0,fill:mk},g);
   const t=tx(g,cx,cy+r0*0.36,p.mark||String(i+1),{size:Math.round(r0*0.95),wt:WB,fill:mkInk,anchor:'middle',fam:FONTH});
   const x1=M+r0*2+34;const tr=richBlock(g,x1,cy+13,p.title||'',{size:z.stepT,wt:WB,fill:s.ink,max:W-M-x1,maxLines:2,minSize:30,fam:FONTH,focus:s.focus,ls:-.3});
   if(p.text){const room=rowH-tr.height-34;const ml=Math.max(1,Math.floor(room/(z.stepB*1.32)));richBlock(g,x1,cy+13+tr.height+4,p.text,{size:z.stepB,fill:s.muted,max:W-M-x1,maxLines:ml,minSize:26,focus:s.focus});}
   appear(g,p.at!==undefined?p.at:0.8+i*0.9,si,{dy:16});groups.push({c:c,t:t,halo:halo});});}
 if(sc.focus)R.push({sc:si,k:'stepFocus',items:groups,keys:sc.focus,on:on,onInk:onInk,off:mk,offInk:mkInk});}
function scCompare(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});
 const top0=TOP();const hh=heading(root,sc,s,si,top0);const top=top0+hh+(PORTRAIT?56:48);const bottom=BOT();const gap=PORTRAIT?30:40;
 const sides=[sc.left||{},sc.right||{}];const cols=PORTRAIT?1:2;const cw=(W-M*2-gap*(cols-1))/cols;const pad=PORTRAIT?34:30;const hdr=PORTRAIT?100:84;const isz=PORTRAIT?36:30;
 let fs=PORTRAIT?36:27;
 const meas=(c,f)=>{let h=hdr+pad*0.7;(c.items||[]).forEach(it=>{const o=typeof it==='string'?{text:it}:it;const ls=wrap(o.text,f,400,cw-pad*2-isz-22);h+=ls.length*Math.round(f*1.32)+(PORTRAIT?24:22);});return h+pad*0.5;};
 if(PORTRAIT){while(fs>27&&meas(sides[0],fs)+meas(sides[1],fs)+gap>bottom-top)fs-=1;}else{while(fs>20&&Math.max(meas(sides[0],fs),meas(sides[1],fs))>bottom-top)fs-=1;}
 const hEq=Math.min(bottom-top,Math.max(meas(sides[0],fs),meas(sides[1],fs)));let yP=top;
 sides.forEach((c,ci)=>{const good=c.good!==undefined?c.good:ci===0;const col=good?TH.ok:TH.bad;const cbg=good?(TH.okbg||tint(TH.ok,0.9)):(TH.badbg||tint(TH.bad,0.92));const cink=good?(TH.okInk||mix(TH.ok,'#000000',0.15)):(TH.badInk||mix(TH.bad,'#000000',0.12));
  const h=PORTRAIT?meas(c,fs):hEq;const x=PORTRAIT?M:M+ci*(cw+gap),y=PORTRAIT?yP:top;const r=CR();const g=el('g',{},root);card(g,x,y,cw,h,{fill:s.card,root:root});
  el('path',{d:`M${x},${y+hdr}V${y+r}Q${x},${y} ${x+r},${y}H${x+cw-r}Q${x+cw},${y} ${x+cw},${y+r}V${y+hdr}Z`,fill:cbg},g);
  const ir=PORTRAIT?28:24;el('circle',{cx:x+pad+ir,cy:y+hdr/2,r:ir,fill:col},g);icon(g,good?'check':'cross',x+pad+ir-ir*0.6,y+hdr/2-ir*0.6,ir*1.2,'#fff',3);
  tx(g,x+pad+ir*2+18,y+hdr/2+(PORTRAIT?13:11),c.title||'',{size:PORTRAIT?38:32,wt:WB,fill:cink,fam:FONTH});
  appear(g,c.at!==undefined?c.at:0.6+ci*0.4,si,{dy:16});
  let yy=y+hdr+pad*0.7+fs;(c.items||[]).forEach((it,i)=>{const o=typeof it==='string'?{text:it}:it;const ig=el('g',{},root);icon(ig,good?'check':'cross',x+pad,yy-isz*0.8,isz,col,2.6);
   const rr=richBlock(ig,x+pad+isz+22,yy,o.text,{size:fs,fill:s.cardInk||s.ink,max:cw-pad*2-isz-22,maxLines:4,minSize:Math.min(fs,PORTRAIT?27:20),focus:s.focus});
   appear(ig,o.at!==undefined?o.at:1.2+ci*0.4+i*0.8,si,{dx:PORTRAIT?0:-10,dy:PORTRAIT?12:0});yy+=rr.height+(PORTRAIT?24:22);});
  yP+=h+gap;});}
function scStat(sc,root,a,si){const sn=sc.surface||'brand';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si});
 const top0=TOP();heading(root,Object.assign({},sc,{headSize:PORTRAIT?48:40}),s,si,top0);
 const ring=sc.ring!==false&&(sc.ring||(String(sc.suffix||'').trim()==='%'&&(+sc.value)<=100&&(+sc.value)>=0));
 const g=el('g',{},root);const gid=nid();const lg=el('linearGradient',{id:gid,x1:'0',y1:'0',x2:'1',y2:'1'},defsOf(root));
 el('stop',{offset:'0','stop-color':s.statFrom||(sn==='brand'?s.ink:s.focus)},lg);el('stop',{offset:'1','stop-color':s.statTo||(sn==='brand'?s.muted:mix(s.focus,'#000000',0.3))},lg);
 const cnt=(e)=>R.push({sc:si,k:'count',e:e,at:sc.countAt||0.6,dur:sc.countDur||1.6,to:+sc.value||0,dp:sc.dp||0,prefix:sc.prefix||'',suffix:sc.suffix||''});
 if(ring){const rr=PORTRAIT?220:160;const cx=PORTRAIT?W/2:W-M-rr-10,cy=PORTRAIT?Math.round(H*0.45):500;const sw=PORTRAIT?36:28;
  el('circle',{cx:cx,cy:cy,r:rr,fill:'none',stroke:s.line||tint(s.focus,0.8),'stroke-width':sw,opacity:.6},g);const C=2*Math.PI*rr;
  const arc=el('circle',{cx:cx,cy:cy,r:rr,fill:'none',stroke:sn==='brand'?s.ink:s.focus,'stroke-width':sw,'stroke-linecap':'round','stroke-dasharray':C.toFixed(1),'stroke-dashoffset':C.toFixed(1),transform:`rotate(-90 ${cx} ${cy})`},g);
  R.push({sc:si,k:'arc',e:arc,at:sc.countAt||0.6,dur:sc.countDur||1.6,C:C,to:Math.max(0,Math.min(100,+sc.value||0))});
  if(PORTRAIT){cnt(tx(g,cx,cy+50,'0',{size:140,wt:WB,fill:`url(#${gid})`,anchor:'middle',fam:FONTH,ls:-3}));
   richBlock(g,M,cy+rr+110,sc.label||'',{size:42,wt:WB,fill:s.ink,max:W-M*2,maxLines:4,focus:s.focus,lh:54});if(sc.source)tx(g,M,BOT()+20,sc.source,{size:28,fill:s.muted});}
  else{cnt(tx(g,cx,cy+44,'0',{size:118,wt:WB,fill:`url(#${gid})`,anchor:'middle',fam:FONTH,ls:-3}));
   richBlock(g,M,430,sc.label||'',{size:44,wt:WB,fill:s.ink,max:W-M*2-rr*2-110,maxLines:4,focus:s.focus,lh:56});if(sc.source)tx(g,M,720,sc.source,{size:20,fill:s.muted});}}
 else{const ny=PORTRAIT?Math.round(H*0.5):520;cnt(tx(g,M,ny,'0',{size:sc.size||(PORTRAIT?220:200),wt:WB,fill:`url(#${gid})`,fam:FONTH,ls:-4}));
  richBlock(g,M,ny+(PORTRAIT?110:90),sc.label||'',{size:PORTRAIT?42:36,wt:WB,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?4:2,focus:s.focus,lh:PORTRAIT?54:46});if(sc.source)tx(g,M,PORTRAIT?BOT()+20:720,sc.source,{size:PORTRAIT?28:20,fill:s.muted});}
 appear(g,0.3,si,{dy:10});}
function scQuote(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});
 const ts=PORTRAIT?112:96;const ty=PORTRAIT?250:118;const g=el('g',{},root);iconTile(g,'quote',M,ty,ts,s);
 const fs=sc.size||(PORTRAIT?50:46);const y0=ty+ts+(PORTRAIT?100:84);
 const r=richBlock(g,M,y0,'\u201C'+(sc.text||'')+'\u201D',{size:fs,wt:400,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?9:5,minSize:PORTRAIT?34:30,fam:FONTH,focus:s.focus,lh:Math.round(fs*1.3)});
 appear(g,0.3,si,{dy:12});
 if(sc.by){const bgp=el('g',{},root);const ar=PORTRAIT?38:32;const by=y0+r.height+(PORTRAIT?70:44);avatar(bgp,sc.by,M+ar,by,ar,s.mark||tint(s.focus,.88),s.markInk||s.focus);
  tx(bgp,M+ar*2+22,by+(sc.role?-4:10),sc.by,{size:PORTRAIT?34:28,wt:WB,fill:s.ink});if(sc.role)tx(bgp,M+ar*2+22,by+(PORTRAIT?36:30),sc.role,{size:PORTRAIT?28:22,fill:s.muted});appear(bgp,sc.byAt||1.4,si);}}
function scChat(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:sn==='light'});const z=SZ();
 const top0=PORTRAIT?220:150;const hh=heading(root,sc,s,si,top0);const top=top0+hh+(PORTRAIT?30:26);
 const shh=PORTRAIT?100:68;const strip=el('g',{},root);card(strip,M,top,W-M*2,shh,{fill:s.card,root:root,r:PORTRAIT?26:16});
 const ti=PORTRAIT?70:50;iconTile(strip,sc.channel==='chat'?'chat':'headset',M+(shh-ti)/2,top+(shh-ti)/2,ti,s);
 tx(strip,M+shh+(PORTRAIT?8:6),top+shh/2+(PORTRAIT?12:9),sc.title||'Call in progress',{size:PORTRAIT?32:24,wt:WB,fill:s.ink});
 if(sc.meta)tx(strip,W-M-(PORTRAIT?26:20),top+shh/2+(PORTRAIT?11:8),sc.meta,{size:PORTRAIT?29:21,fill:s.muted,anchor:'end'});
 const vpTop=top+shh+(PORTRAIT?34:28),vpBot=PORTRAIT?H-240:772;
 const cid=nid();const cp=el('clipPath',{id:cid},defsOf(root));el('rect',{x:0,y:vpTop-12,width:W,height:vpBot-vpTop+12},cp);
 const view=el('g',{'clip-path':`url(#${cid})`},root);const list=el('g',{},view);
 const fs=z.chat,lh=Math.round(fs*1.36),ar=PORTRAIT?30:24,bwMax=PORTRAIT?W-M*2-ar*2-30:860,pad=PORTRAIT?26:22;
 let y=vpTop;const ys=[];
 (sc.messages||[]).forEach((m,i)=>{const me=m.from==='agent'||m.side==='right';const g=el('g',{},list);
  const ls=wrap(m.text,fs,400,bwMax-pad*2);const nameW=m.name?tw(m.name,z.chatName,WB)+10:0;const bw=Math.min(bwMax,Math.max(...ls.map(l=>tw(plain(l),fs,400)),nameW)+pad*2);
  const h=ls.length*lh+pad*1.25+(m.name?z.chatName+12:0);const ax=me?W-M-ar:M+ar;const x=me?W-M-ar*2-14-bw:M+ar*2+14;
  avatar(g,m.name||(me?'You':'Customer'),ax,y+ar,ar,me?s.focus:(s.mark||tint(s.focus,.88)),me?(s.focusInk||'#fff'):(s.markInk||s.focus));
  const bub=me?(s.bubble||s.focus):s.card,bubInk=me?(s.bubbleInk||'#fff'):s.ink;card(g,x,y,bw,h,{fill:bub,root:root,r:PORTRAIT?30:22,elev:me?0:1});
  let ty=y+pad+fs*0.82;if(m.name){tx(g,x+pad,ty-fs*0.08,m.name,{size:z.chatName,wt:WB,fill:me?(s.bubbleName||s.focus):s.muted});ty+=z.chatName+12;}
  ls.forEach((l,j)=>richLine(g,x+pad,ty+j*lh,l,{size:fs,fill:bubInk,focus:s.focus}));
  const at=m.at!==undefined?m.at:0.8+i*2;
  if(!m.noTyping&&at>0.7){const tg=el('g',{opacity:0},list);const tw0=PORTRAIT?118:92,th0=PORTRAIT?62:50;const tx0=me?W-M-ar*2-14-tw0:M+ar*2+14;card(tg,tx0,y,tw0,th0,{fill:bub,root:root,r:th0/2,elev:me?0:1});
   const dots=[0,1,2].map(k=>el('circle',{cx:tx0+tw0/2+(k-1)*(PORTRAIT?24:19),cy:y+th0/2,r:PORTRAIT?7:6,fill:me?bubInk:s.muted},tg));R.push({sc:si,k:'typing',g:tg,dots:dots,from:at-0.8,to:at});}
  appear(g,at,si,{dy:16});ys.push({at:at,bottom:y+h});y+=h+(PORTRAIT?30:24);});
 const keys=[];ys.forEach(m=>{const off=Math.max(0,m.bottom-vpBot+12);if(off>0)keys.push({at:m.at-0.25,y:-off});});if(keys.length)R.push({sc:si,k:'scroll',g:list,keys:keys});}
function scEnd(sc,root,a,si){const s=surf(sc.surface||'brand');bg(root,s,{si:si});const z=SZ();
 const ky=PORTRAIT?Math.round(H*0.2):200;device(root,M,0,W,0,s.line,s.focus,R,si,0.1,{uy:ky-(PORTRAIT?62:54)});
 const g=el('g',{},root);kickerText(g,M,ky,sc.kicker,s.focus);const hy=ky+(PORTRAIT?104:90);
 const r=richBlock(g,M,hy,sc.heading||'',{size:PORTRAIT?66:60,wt:WB,fill:s.ink,max:W-M*2,maxLines:PORTRAIT?4:2,minSize:40,fam:FONTH,focus:s.focus,ls:-.9,lh:PORTRAIT?76:70});appear(g,0.3,si);
 let y=hy+r.height+(PORTRAIT?74:46);const isz=PORTRAIT?48:38;
 (sc.items||[]).forEach((it,i)=>{const ig=el('g',{},root);const cy=y-z.end*0.34;el('circle',{cx:M+isz/2,cy:cy,r:isz/2,fill:s.mark||'rgba(255,255,255,.16)'},ig);icon(ig,'check',M+isz*0.22,cy-isz*0.28,isz*0.56,s.markInk||s.ink,2.6);
  const rr=richBlock(ig,M+isz+(PORTRAIT?28:22),y,it,{size:z.end,fill:s.ink,max:W-M*2-isz-28,maxLines:PORTRAIT?3:2,focus:s.focus});
  appear(ig,(sc.itemAt||[])[i]!==undefined?sc.itemAt[i]:1+i*0.9,si,{dx:PORTRAIT?0:-10,dy:PORTRAIT?12:0});y+=rr.height+(PORTRAIT?36:24);});
 logo(root,Object.assign({logoPos:'bottom'},sc),s);}
function scCustom(sc,root,a,si){const sn=sc.surface||'light';const s=Object.assign({surfaceName:sn},surf(sn));bg(root,s,{si:si,plain:true});
 const top0=TOP();let hh=0;if(sc.heading)hh=heading(root,sc,s,si,top0);const usePortrait=PORTRAIT&&sc.svgPortrait;
 const node=sanitise(usePortrait?sc.svgPortrait:(sc.svg||''));if(!node){tx(root,M,H/2,'(illustration could not be drawn)',{size:28,fill:s.muted});return;}
 const g=el('g',{},root);
 if(PORTRAIT&&!usePortrait){const top=sc.heading?top0+hh+40:150;const availH=BOT()-top;const k=Math.min(W/1600,availH/900);g.setAttribute('transform',`translate(${((W-1600*k)/2).toFixed(1)},${(top+(availH-900*k)/2).toFixed(1)}) scale(${k.toFixed(4)})`);g.setAttribute('data-scaled','1');}
 [...node.childNodes].forEach(c=>g.appendChild(DOC.importNode(c,true)));
 g.querySelectorAll('[data-in]').forEach(n=>{const at=+n.getAttribute('data-in')||0;const an=n.getAttribute('data-anim')||'up';
  if(an==='draw'&&n.getTotalLength){let len=0;try{len=n.getTotalLength();}catch(e){}R.push({sc:si,k:'draw',e:n,at:at,dur:+(n.getAttribute('data-dur')||1.2),len:len||1000});}
  else if(an==='count'){R.push({sc:si,k:'count',e:n,at:at,dur:+(n.getAttribute('data-dur')||1.4),to:+n.getAttribute('data-count')||0,dp:+(n.getAttribute('data-dp')||0),prefix:n.getAttribute('data-prefix')||'',suffix:n.getAttribute('data-suffix')||''});}
  else{const gg=el('g',{},null);n.parentNode.insertBefore(gg,n);gg.appendChild(n);appear(gg,at,si,{dy:an==='up'?14:0,dx:an==='left'?-24:(an==='right'?24:0),dur:+(n.getAttribute('data-dur')||.5)});if(an==='pop')R.push({sc:si,k:'pop',g:gg,at:at});}
  if(n.hasAttribute('data-out'))R.push({sc:si,k:'out',g:n.parentNode,at:+n.getAttribute('data-out')});});
 g.querySelectorAll('[data-focus]').forEach(n=>{R.push({sc:si,k:'fill',e:n,at:+n.getAttribute('data-focus'),col:n.getAttribute('data-focus-fill')||s.focus});});}
/* ============================================================
   Screen renderer (software walkthroughs): a simple, generic
   enterprise UI drawn from a description. Returns anchors.
   ============================================================ */
const SC={x:70,y:34,w:1460,h:700};const SW=1600,SH=900;
function drawScreen(p,ui,state,anch){const A=ui.accent||'#2F5FD0',ink='#1F2430',mut='#5A6275',ln='#D3D7E0',bgc='#F6F7F9';
 const x0=SC.x,y0=SC.y,w0=SC.w,h0=SC.h;const g=el('g',{},p);
 el('rect',{x:x0,y:y0,width:w0,height:h0,fill:'#fff',stroke:'#B9BFCC','stroke-width':1.5},g);
 el('rect',{x:x0,y:y0,width:w0,height:42,fill:'#EEF0F4'},g);el('line',{x1:x0,y1:y0+42,x2:x0+w0,y2:y0+42,stroke:ln},g);
 el('rect',{x:x0+16,y:y0+12,width:18,height:18,fill:A,rx:3},g);tx(g,x0+44,y0+27,ui.window||ui.app||'Application',{size:16,wt:WB,fill:ink,fam:'Arial,sans-serif'});
 [0,1,2].forEach(i=>el('rect',{x:x0+w0-88+i*28,y:y0+15,width:12,height:12,fill:'none',stroke:'#7A8193','stroke-width':1.4},g));
 if(ui.search){el('rect',{x:x0+w0/2-200,y:y0+8,width:400,height:26,fill:'#fff',stroke:ln,rx:4},g);tx(g,x0+w0/2-185,y0+26,ui.search,{size:14,fill:mut,fam:'Arial,sans-serif'});}
 const navW=ui.nav?220:0;if(ui.nav){el('rect',{x:x0,y:y0+42,width:navW,height:h0-42,fill:bgc},g);el('line',{x1:x0+navW,y1:y0+42,x2:x0+navW,y2:y0+h0,stroke:ln},g);
  ui.nav.forEach((n,i)=>{const yy=y0+78+i*44;const act=n===(state.nav||ui.activeNav);if(act){el('rect',{x:x0+8,y:yy-26,width:navW-16,height:38,fill:'#E4E9F7',rx:6},g);el('rect',{x:x0+8,y:yy-26,width:4,height:38,fill:A},g);}
   icon(g,['home','doc','people','list','gear','calendar'][i%6],x0+24,yy-20,20,act?A:mut,1.8);tx(g,x0+56,yy-1,n,{size:16,wt:act?700:400,fill:act?ink:mut,fam:'Arial,sans-serif'});anch['nav:'+n]={x:x0+8,y:yy-26,w:navW-16,h:38};});}
 const cx0=x0+navW+28,cw=w0-navW-56;const view=(ui.views||{})[state.view||ui.start]||{};let y=y0+42+44;
 if(view.header){tx(g,cx0,y,view.header,{size:26,wt:WB,fill:ink,fam:'Arial,sans-serif'});if(view.chips){let cxx=cx0+tw(view.header,26,700,'Arial,sans-serif')+20;view.chips.forEach(c=>{const cwid=tw(c,14,700,'Arial,sans-serif')+20;el('rect',{x:cxx,y:y-21,width:cwid,height:26,fill:'#EEF0F4',rx:13},g);tx(g,cxx+10,y-3,c,{size:14,wt:WB,fill:mut,fam:'Arial,sans-serif'});cxx+=cwid+8;});}y+=18;}
 if(view.sub){tx(g,cx0,y+10,view.sub,{size:15,fill:mut,fam:'Arial,sans-serif'});y+=22;}
 if(view.tabs){y+=22;let tx0=cx0;view.tabs.forEach(t=>{const tw0=tw(t,17,700,'Arial,sans-serif')+36;const act=t===(state.tab||view.activeTab);tx(g,tx0+18,y+8,t,{size:17,wt:act?700:400,fill:act?ink:mut,fam:'Arial,sans-serif'});
   if(act)el('rect',{x:tx0+6,y:y+20,width:tw0-12,height:4,fill:A},g);anch['tab:'+t]={x:tx0,y:y-18,w:tw0,h:44};tx0+=tw0+4;});el('line',{x1:cx0,y1:y+24,x2:cx0+cw,y2:y+24,stroke:ln},g);y+=52;}
 else y+=16;
 const cols=view.columns||1;const colW=(cw-(cols-1)*24)/cols;const colY=Array(cols).fill(y);
 (view.blocks||[]).forEach((b,bi)=>{const c=Math.min(cols-1,(b.col||1)-1);const bx=cx0+c*(colW+24),bw=b.span?cw:colW;let by=b.span?Math.max(...colY):colY[c];const h=drawBlock(g,b,bx,by,bw,state,anch,A);
  if(b.id)anch['block:'+b.id]={x:bx,y:by,w:bw,h:h};if(b.span){for(let k=0;k<cols;k++)colY[k]=by+h+18;}else colY[c]=by+h+18;});
 if(state.toast){const tw1=Math.max(320,tw(state.toast,17,400,'Arial,sans-serif')+90);const tx1=x0+w0-tw1-24,ty1=y0+h0-80;const tg=el('g',{},g);el('rect',{x:tx1,y:ty1,width:tw1,height:56,fill:'#1F2430',rx:6},tg);icon(tg,'check',tx1+16,ty1+16,24,'#7EE2A8',2.4);tx(tg,tx1+54,ty1+34,state.toast,{size:17,fill:'#fff',fam:'Arial,sans-serif'});anch['toast']={x:tx1,y:ty1,w:tw1,h:56};}
 return g;}
function drawBlock(g,b,x,y,w,state,anch,A){const ink='#1F2430',mut='#5A6275',ln='#D3D7E0',F='Arial,sans-serif';let h=0;
 if(b.type==='kv'){const rows=b.rows||[];const pr=b.perRow||2;const rh=52;const nrows=Math.ceil(rows.length/pr);h=(b.title?44:12)+nrows*rh+8;el('rect',{x:x,y:y,width:w,height:h,fill:'#fff',stroke:ln,rx:6},g);
  if(b.title)tx(g,x+18,y+30,b.title,{size:17,wt:WB,fill:ink,fam:F});const cw2=(w-36)/pr;rows.forEach((r,i)=>{const cx=x+18+(i%pr)*cw2,cy=y+(b.title?44:12)+Math.floor(i/pr)*rh;tx(g,cx,cy+16,r[0],{size:13,fill:mut,fam:F});tx(g,cx,cy+38,r[1],{size:17,fill:ink,fam:F});});return h;}
 if(b.type==='alert'){h=50;const col={warning:'#B26A00',error:'#C62828',success:'#1E7B45',info:A}[b.tone||'info'];el('rect',{x:x,y:y,width:w,height:h,fill:'#FFF8EC',stroke:ln,rx:6},g);el('rect',{x:x,y:y,width:6,height:h,fill:col},g);icon(g,'alert',x+18,y+13,24,col,2);tx(g,x+54,y+31,b.text||'',{size:16,fill:ink,fam:F});return h;}
 if(b.type==='text'){const ls=wrap(b.text||'',16,400,w-8,F);ls.forEach((l,i)=>tx(g,x,y+18+i*22,l,{size:16,fill:ink,fam:F}));return ls.length*22+8;}
 if(b.type==='notes'){const it=b.items||[];h=(b.title?44:10)+it.length*56;el('rect',{x:x,y:y,width:w,height:h,fill:'#fff',stroke:ln,rx:6},g);if(b.title)tx(g,x+18,y+30,b.title,{size:17,wt:WB,fill:ink,fam:F});
  it.forEach((n,i)=>{const yy=y+(b.title?44:10)+i*56;tx(g,x+18,yy+20,n[0],{size:13,fill:mut,fam:F});tx(g,x+18,yy+42,n[1],{size:16,fill:ink,fam:F});if(i<it.length-1)el('line',{x1:x+18,y1:yy+52,x2:x+w-18,y2:yy+52,stroke:'#ECEEF2'},g);});return h;}
 if(b.type==='table'){const cols=b.cols||[];const rows=b.rows||[];const rh=40;h=40+rows.length*rh+(b.title?40:0);el('rect',{x:x,y:y,width:w,height:h,fill:'#fff',stroke:ln,rx:6},g);let yy=y;if(b.title){tx(g,x+18,y+28,b.title,{size:17,wt:WB,fill:ink,fam:F});yy+=40;}
  el('rect',{x:x+1,y:yy,width:w-2,height:40,fill:'#F1F3F6'},g);const cwid=(w-36)/Math.max(1,cols.length);cols.forEach((c,i)=>tx(g,x+18+i*cwid,yy+26,c,{size:14,wt:WB,fill:mut,fam:F}));
  rows.forEach((r,ri)=>{const ry=yy+40+ri*rh;r.forEach((c,i)=>tx(g,x+18+i*cwid,ry+26,c,{size:15,fill:ink,fam:F}));el('line',{x1:x,y1:ry+rh,x2:x+w,y2:ry+rh,stroke:'#ECEEF2'},g);anch['row:'+(b.id||'t')+':'+ri]={x:x,y:ry,w:w,h:rh};});return h;}
 if(b.type==='buttons'){h=48;let bx=x;(b.items||[]).forEach(it=>{const bw=tw(it.text,16,700,F)+44;const pri=it.style==='primary';el('rect',{x:bx,y:y,width:bw,height:44,fill:pri?A:'#fff',stroke:pri?A:'#8A92A5',rx:6},g);tx(g,bx+bw/2,y+28,it.text,{size:16,wt:WB,fill:pri?'#fff':ink,anchor:'middle',fam:F});anch['button:'+it.id]={x:bx,y:y,w:bw,h:44};bx+=bw+14;});return h;}
 if(b.type==='form'){const fs=b.fields||[];const per=b.perRow||1;const fw=(w-(per-1)*20)/per;let yy=y;if(b.title){tx(g,x,y+22,b.title,{size:18,wt:WB,fill:ink,fam:F});yy+=40;}
  let rowH=0;fs.forEach((f,i)=>{const col=i%per;if(col===0&&i>0){yy+=rowH+14;rowH=0;}const fx=x+col*(fw+20);const fh=drawField(g,f,fx,yy,fw,state,anch,A);rowH=Math.max(rowH,fh);});
  h=yy+rowH-y;return h;}
 return 0;}
function drawField(g,f,x,y,w,state,anch,A){const ink='#1F2430',mut='#5A6275',ln='#8A92A5',F='Arial,sans-serif';const vals=state.values||{};const v=vals[f.id]!==undefined?vals[f.id]:(f.value||'');const focus=state.focus===f.id;
 if(f.kind==='checkbox'){const on=!!vals[f.id];el('rect',{x:x,y:y+4,width:26,height:26,fill:on?A:'#fff',stroke:focus?A:ln,'stroke-width':focus?2.5:1.5,rx:4},g);if(on)icon(g,'check',x+3,y+7,20,'#fff',2.6);
  const ls=wrap(f.label,16,400,w-44,F);ls.forEach((l,i)=>tx(g,x+40,y+23+i*21,l,{size:16,fill:ink,fam:F}));const hh=Math.max(36,ls.length*21+12);anch['field:'+f.id]={x:x-4,y:y,w:Math.min(w,44+Math.max(...ls.map(l=>tw(l,16,400,F)))),h:hh,box:{x:x,y:y+4,w:26,h:26}};return hh;}
 tx(g,x,y+14,f.label+(f.required?' *':''),{size:14,wt:WB,fill:mut,fam:F});const fy=y+24;const fh=f.kind==='textarea'?84:42;
 el('rect',{x:x,y:fy,width:w,height:fh,fill:'#fff',stroke:focus?A:ln,'stroke-width':focus?2.5:1.4,rx:5},g);
 const vt=state.typingField===f.id?'':String(v);if(vt){const ls=f.kind==='textarea'?wrap(vt,16,400,w-28,F).slice(0,3):[vt];ls.forEach((l,i)=>tx(g,x+14,fy+27+i*22,l,{size:16,fill:ink,fam:F}));}
 else if(f.placeholder&&state.typingField!==f.id)tx(g,x+14,fy+27,f.placeholder,{size:16,fill:'#8A92A5',fam:F});
 if(f.kind==='select'){el('path',{d:`M${x+w-30} ${fy+17}l8 8 8-8`,fill:'none',stroke:mut,'stroke-width':2},g);}
 if(f.kind==='date')icon(g,'calendar',x+w-36,fy+10,22,mut,1.8);
 anch['field:'+f.id]={x:x,y:fy,w:w,h:fh,text:{x:x+14,y:fy+27}};
 if(state.open===f.id&&f.options){const og=el('g',{},g);const oh=f.options.length*38+8;el('rect',{x:x,y:fy+fh+4,width:w,height:oh,fill:'#fff',stroke:ln,rx:5},og);
  f.options.forEach((o,i)=>{const oy=fy+fh+8+i*38;const sel=o===state.hover;if(sel)el('rect',{x:x+4,y:oy,width:w-8,height:34,fill:'#E4E9F7',rx:4},og);tx(og,x+14,oy+23,o,{size:16,fill:ink,fam:F});anch['option:'+f.id+':'+o]={x:x+4,y:oy,w:w-8,h:34};});}
 return 24+fh;}

/* ============================================================
   Phone app renderer (walkthroughs of mobile apps, the tools
   first-line workers use). Drawn in device space 900 x 1600:
   full-bleed on a portrait canvas, inside a device frame on a
   landscape canvas. Anchors are returned in canvas coordinates.
   ============================================================ */
const DEV={w:900,h:1600};
function isPhoneUI(ui){return !!ui&&ui.device==='phone';}
function uiOf(sc){return sc.ui||(sc.uiRef&&((S.parts||[]).find(p=>p.id===sc.uiRef)||{}).ui)||S.ui||{};}
function phoneBox(){if(PORTRAIT){const k=(H-24-215)/DEV.h;return{k:k,ox:Math.round((W-DEV.w*k)/2),oy:24,frame:true,thin:true};}const k=(H-60)/DEV.h;return{k:k,ox:Math.round(W-M-DEV.w*k-20),oy:30,frame:true};}
function fitLine(s,size,wt,max,fam){s=String(s==null?'':s);if(tw(s,size,wt,fam)<=max)return s;while(s.length>1&&tw(s+'\u2026',size,wt,fam)>max)s=s.slice(0,-1);return s.replace(/\s+$/,'')+'\u2026';}
function chipTone(t,A){return({success:['#0E700E','#DFF6DD'],warning:['#8A5300','#FFF4CE'],error:['#A4262C','#FDE7E9'],neutral:['#424242','#F0F0F0'],info:[A,tint(A,0.88)]})[t||'info']||[A,tint(A,0.88)];}
function findPhoneField(ui,id){for(const k in (ui.views||{})){for(const b of (ui.views[k].blocks||[])){if(b.type==='photo'&&b.id===id)return b;for(const f of (b.fields||[]))if(f.id===id)return f;}}return null;}
function drawPhoneScene(p,ui,state,anch){const pb=phoneBox();const g0=el('g',{},p);
 if(pb.frame){const fw=DEV.w*pb.k,fh=DEV.h*pb.k;if(pb.thin){el('rect',{x:pb.ox,y:pb.oy+8,width:fw,height:fh,rx:46*pb.k,fill:'#000',opacity:.10},g0);el('rect',{x:pb.ox-3,y:pb.oy-3,width:fw+6,height:fh+6,rx:46*pb.k+3,fill:'#FFFFFF',stroke:'#D6D6D6','stroke-width':2},g0);}
  else{const b=13;el('rect',{x:pb.ox-b,y:pb.oy-b+6,width:fw+b*2,height:fh+b*2,rx:46*pb.k+b,fill:'#000',opacity:.16},g0);el('rect',{x:pb.ox-b,y:pb.oy-b,width:fw+b*2,height:fh+b*2,rx:46*pb.k+b,fill:'#1C1C1E'},g0);}}
 const g=el('g',{transform:`translate(${pb.ox},${pb.oy}) scale(${pb.k})`},g0);let gc=g;
 if(pb.frame){const cid=nid();const cp=el('clipPath',{id:cid},g);el('rect',{x:0,y:0,width:DEV.w,height:DEV.h,rx:46},cp);gc=el('g',{'clip-path':`url(#${cid})`},g);}
 const a2={};drawPhone(gc,ui,state,a2);
 const mp=b=>{const o={x:b.x*pb.k+pb.ox,y:b.y*pb.k+pb.oy,w:b.w*pb.k,h:b.h*pb.k};if(b.text)o.text={x:b.text.x*pb.k+pb.ox,y:b.text.y*pb.k+pb.oy,size:(b.text.size||32)*pb.k};return o;};
 for(const key in a2)anch[key]=mp(a2[key]);return g0;}
function drawPhone(g,ui,state,anch){const A=ui.accent||TH.surfaces.light.focus||'#0F6CBD',ink='#1F1F1F',mut='#5C5C5C',ln='#E3E3E3',F=FONT,Wd=DEV.w,Hd=DEV.h,pd=44;
 const view=(ui.views||{})[state.view||ui.start]||{};const bar=ui.barColor||'#FFFFFF',barInk=ui.barInk||ink;
 el('rect',{x:0,y:0,width:Wd,height:Hd,fill:ui.background||'#F5F5F5'},g);
 el('rect',{x:0,y:0,width:Wd,height:76,fill:bar},g);tx(g,pd+6,52,ui.time||'9:41',{size:30,wt:WB,fill:barInk,fam:F});
 const sx=Wd-pd-6;el('rect',{x:sx-46,y:30,width:42,height:22,rx:6,fill:'none',stroke:barInk,'stroke-width':2.5,opacity:.85},g);el('rect',{x:sx-42,y:34,width:30,height:14,rx:3,fill:barInk,opacity:.85},g);el('rect',{x:sx-2,y:37,width:4,height:8,rx:2,fill:barInk,opacity:.85},g);
 icon(g,'wifi',sx-98,24,34,barInk,2.6);[0,1,2,3].forEach(i=>el('rect',{x:sx-152+i*11,y:47-i*6,width:7,height:7+i*6,rx:2,fill:barInk,opacity:.85},g));
 const abY=76,abH=128;el('rect',{x:0,y:abY,width:Wd,height:abH,fill:bar},g);el('line',{x1:0,y1:abY+abH,x2:Wd,y2:abY+abH,stroke:ln,'stroke-width':2},g);
 let tx0=pd;if(view.back){icon(g,'back',pd-4,abY+abH/2-26,52,barInk,3);anch['back']={x:pd-24,y:abY+14,w:100,h:abH-28};tx0=pd+82;}
 tx(g,tx0,abY+abH/2+15,fitLine(view.title||ui.app||'App',42,WB,Wd-tx0-pd-((view.actions||ui.actions||[]).length*88),F),{size:42,wt:WB,fill:barInk,fam:F});
 (view.actions||ui.actions||[]).forEach((ac,i)=>{const ax=Wd-pd-52-i*88;icon(g,ac.icon||'more',ax,abY+abH/2-26,52,barInk,3);anch['action:'+ac.id]={x:ax-18,y:abY+14,w:88,h:abH-28};});
 let y=abY+abH;
 if(view.tabs){const th=96;el('rect',{x:0,y:y,width:Wd,height:th,fill:bar},g);const tw0=Wd/view.tabs.length;
  view.tabs.forEach((t,i)=>{const act=t===(state.tab||view.activeTab||view.tabs[0]);tx(g,tw0*i+tw0/2,y+58,t,{size:31,wt:act?WB:400,fill:act?A:mut,anchor:'middle',fam:F});if(act)el('rect',{x:tw0*i+tw0*0.2,y:y+th-7,width:tw0*0.6,height:7,rx:3.5,fill:A},g);anch['tab:'+t]={x:tw0*i,y:y,w:tw0,h:th};});
  el('line',{x1:0,y1:y+th,x2:Wd,y2:y+th,stroke:ln,'stroke-width':2},g);y+=th;}
 const navH=ui.nav?170:0;y+=36;
 (view.blocks||[]).forEach(b=>{const h=drawPBlock(g,b,pd,y,Wd-pd*2,state,anch,A);if(b.id)anch['block:'+b.id]={x:pd,y:y,w:Wd-pd*2,h:h};y+=h+30;});
 if(ui.nav){const ny=Hd-navH;el('rect',{x:0,y:ny,width:Wd,height:navH,fill:'#FFFFFF'},g);el('line',{x1:0,y1:ny,x2:Wd,y2:ny,stroke:ln,'stroke-width':2},g);const n=ui.nav.length,cw=Wd/n;
  ui.nav.forEach((nv,i)=>{const label=typeof nv==='string'?nv:nv.label;const ic=(typeof nv==='object'&&nv.icon)||['home','task','bell','person','gear'][i%5];const act=label===(state.nav||ui.activeNav);const cx=cw*i+cw/2;
   if(act)el('rect',{x:cx-62,y:ny+20,width:124,height:66,rx:33,fill:tint(A,0.86)},g);icon(g,ic,cx-25,ny+28,50,act?A:mut,3);tx(g,cx,ny+124,label,{size:26,wt:act?WB:400,fill:act?ink:mut,anchor:'middle',fam:F});anch['nav:'+label]={x:cw*i,y:ny,w:cw,h:navH};});}
 const fab=view.noFab?null:(view.fab||ui.fab);
 if(fab){const fw=fab.text?tw(fab.text,32,WB,F)+150:132;const fx=Wd-pd-fw,fy=Hd-navH-pd-132;el('rect',{x:fx,y:fy+8,width:fw,height:132,rx:40,fill:'#000',opacity:.14},g);el('rect',{x:fx,y:fy,width:fw,height:132,rx:40,fill:A},g);
  icon(g,fab.icon||'plus',fx+42,fy+42,48,'#fff',3.4);if(fab.text)tx(g,fx+108,fy+78,fab.text,{size:32,wt:WB,fill:'#fff',fam:F});anch['fab']=anch['button:'+(fab.id||'fab')]={x:fx,y:fy,w:fw,h:132};}
 if(state.open){const f=findPhoneField(ui,state.open);const opts=(f&&f.options)||[];const shh=150+opts.length*112;const sy=Hd-shh;
  el('rect',{x:0,y:0,width:Wd,height:Hd,fill:'#000',opacity:.32},g);el('rect',{x:0,y:sy,width:Wd,height:shh+40,rx:40,fill:'#fff'},g);el('rect',{x:Wd/2-40,y:sy+18,width:80,height:10,rx:5,fill:'#D0D0D0'},g);
  tx(g,pd,sy+94,(f&&f.label)||'Choose',{size:34,wt:WB,fill:ink,fam:F});
  opts.forEach((o,i)=>{const oy=sy+128+i*112;const sel=o===(state.values||{})[state.open]||o===state.hover;if(sel)el('rect',{x:pd-12,y:oy,width:Wd-pd*2+24,height:100,rx:22,fill:tint(A,0.86)},g);tx(g,pd+12,oy+64,o,{size:34,fill:ink,fam:F});anch['option:'+state.open+':'+o]={x:pd-12,y:oy,w:Wd-pd*2+24,h:100};});}
 if(state.toast){const tw1=Wd-pd*2,th1=124,tx1=pd,ty1=Hd-navH-pd-th1-(fab?150:0);const tg=el('g',{},g);el('rect',{x:tx1,y:ty1+6,width:tw1,height:th1,rx:26,fill:'#000',opacity:.15},tg);el('rect',{x:tx1,y:ty1,width:tw1,height:th1,rx:26,fill:'#242424'},tg);
  el('circle',{cx:tx1+62,cy:ty1+th1/2,r:28,fill:'#54B054'},tg);icon(tg,'check',tx1+45,ty1+th1/2-17,34,'#fff',3.4);
  const ls=wrap(state.toast,30,400,tw1-140,F).slice(0,2);ls.forEach((l,i)=>tx(tg,tx1+116,ty1+th1/2+11-(ls.length-1)*19+i*38,l,{size:30,fill:'#fff',fam:F}));anch['toast']={x:tx1,y:ty1,w:tw1,h:th1};}
 return g;}
function drawPBlock(g,b,x,y,w,state,anch,A){const ink='#1F1F1F',mut='#5C5C5C',ln='#EBEBEB',F=FONT;const vals=state.values||{};
 if(b.type==='heading'){const r=richBlock(g,x,y+42,b.text||'',{size:40,wt:WB,fill:ink,max:w,maxLines:3,fam:F,lh:50});return r.height+4;}
 if(b.type==='text'){const ls=wrap(b.text||'',31,400,w,F);ls.forEach((l,i)=>tx(g,x,y+34+i*44,l,{size:31,fill:mut,fam:F}));return ls.length*44+6;}
 if(b.type==='alert'){const T=chipTone(b.tone,A);const ls=wrap(b.text||'',30,400,w-130,F);const h=Math.max(112,ls.length*42+52);
  el('rect',{x:x,y:y,width:w,height:h,rx:24,fill:T[1]},g);icon(g,b.icon||(b.tone==='success'?'check':'alert'),x+30,y+h/2-24,48,T[0],3);ls.forEach((l,i)=>tx(g,x+106,y+h/2+11-(ls.length-1)*21+i*42,l,{size:30,fill:ink,fam:F}));return h;}
 if(b.type==='list'){const it=b.items||[];const rh=b.dense?112:140;let yy=y;if(b.title){tx(g,x+6,y+32,String(b.title).toUpperCase(),{size:23,wt:WB,fill:mut,fam:F,ls:2});yy+=54;}
  const hh=it.length*rh;el('rect',{x:x,y:yy,width:w,height:hh,rx:28,fill:'#fff',stroke:ln,'stroke-width':2},g);
  it.forEach((o,i)=>{const ry=yy+i*rh;if(state.selected===o.id)el('rect',{x:x+6,y:ry+6,width:w-12,height:rh-12,rx:22,fill:tint(A,0.88)},g);
   let tx1=x+34;if(o.icon){const tc=o.tone?chipTone(o.tone,A):[A,tint(A,0.88)];el('rect',{x:x+28,y:ry+(rh-84)/2,width:84,height:84,rx:24,fill:tc[1]},g);icon(g,o.icon,x+46,ry+(rh-48)/2,48,tc[0],3);tx1=x+140;}
   const trail=o.chip?tw(o.chip,24,WB,F)+66:(o.meta?tw(o.meta,26,400,F)+36:66);const tmax=x+w-tx1-trail;
   tx(g,tx1,ry+(o.sub?rh/2-6:rh/2+12),fitLine(o.title||'',34,600,tmax,F),{size:34,wt:600,fill:ink,fam:F});if(o.sub)tx(g,tx1,ry+rh/2+38,fitLine(o.sub,27,400,tmax,F),{size:27,fill:mut,fam:F});
   if(o.chip){const cw=tw(o.chip,24,WB,F)+36;const T=chipTone(o.chipTone,A);el('rect',{x:x+w-28-cw,y:ry+rh/2-24,width:cw,height:48,rx:24,fill:T[1]},g);tx(g,x+w-28-cw/2,ry+rh/2+9,o.chip,{size:24,wt:WB,fill:T[0],anchor:'middle',fam:F});}
   else if(o.meta)tx(g,x+w-30,ry+rh/2+10,o.meta,{size:26,fill:mut,anchor:'end',fam:F});else icon(g,'chevron',x+w-64,ry+rh/2-17,34,'#9E9E9E',3);
   if(i<it.length-1)el('line',{x1:tx1,y1:ry+rh,x2:x+w,y2:ry+rh,stroke:ln,'stroke-width':2},g);anch['item:'+(o.id||i)]={x:x,y:ry,w:w,h:rh};});return yy-y+hh;}
 if(b.type==='card'||b.type==='kv'){const pad=34;const ls=b.text?wrap(b.text,30,400,w-pad*2,F):[];const rows=b.rows||[];const h=pad*2+(b.icon?104:0)+(b.title?52:0)+ls.length*42+rows.length*80-(rows.length&&!b.title&&!ls.length&&!b.icon?10:0);
  el('rect',{x:x,y:y,width:w,height:h,rx:28,fill:'#fff',stroke:ln,'stroke-width':2},g);let yy=y+pad;
  if(b.icon){const tc=b.tone?chipTone(b.tone,A):[A,tint(A,0.88)];el('rect',{x:x+pad,y:yy,width:84,height:84,rx:24,fill:tc[1]},g);icon(g,b.icon,x+pad+18,yy+18,48,tc[0],3);yy+=104;}
  if(b.chip){const cw=tw(b.chip,24,WB,F)+36;const T=chipTone(b.chipTone,A);el('rect',{x:x+w-pad-cw,y:y+pad,width:cw,height:48,rx:24,fill:T[1]},g);tx(g,x+w-pad-cw/2,y+pad+33,b.chip,{size:24,wt:WB,fill:T[0],anchor:'middle',fam:F});}
  if(b.title){tx(g,x+pad,yy+36,fitLine(b.title,36,WB,w-pad*2-(b.chip&&!b.icon?tw(b.chip,24,WB,F)+60:0),F),{size:36,wt:WB,fill:ink,fam:F});yy+=52;}
  ls.forEach((l,i)=>tx(g,x+pad,yy+32+i*42,l,{size:30,fill:mut,fam:F}));yy+=ls.length*42;
  rows.forEach((r,i)=>{tx(g,x+pad,yy+52,r[0],{size:27,fill:mut,fam:F});tx(g,x+w-pad,yy+52,fitLine(r[1],30,600,w-pad*2-tw(r[0],27,400,F)-30,F),{size:30,wt:600,fill:ink,anchor:'end',fam:F});if(i<rows.length-1)el('line',{x1:x+pad,y1:yy+80,x2:x+w-pad,y2:yy+80,stroke:ln,'stroke-width':2},g);anch['row:'+(b.id||'kv')+':'+i]={x:x,y:yy,w:w,h:80};yy+=80;});
  return h;}
 if(b.type==='form'){let yy=y;if(b.title){tx(g,x,y+36,b.title,{size:34,wt:WB,fill:ink,fam:F});yy+=60;}(b.fields||[]).forEach((f,i)=>{yy+=drawPField(g,f,x,yy,w,state,anch,A)+(i<(b.fields.length-1)?26:0);});return yy-y;}
 if(b.type==='photo')return drawPField(g,Object.assign({kind:'photo'},b),x,y,w,state,anch,A);
 if(b.type==='buttons'){let yy=y;(b.items||[]).forEach((it,i)=>{const pri=it.style!=='secondary';const bh=108;el('rect',{x:x,y:yy,width:w,height:bh,rx:54,fill:pri?A:'#fff',stroke:pri?'none':'#8A8A8A','stroke-width':3},g);
   tx(g,x+w/2,yy+bh/2+12,it.text,{size:34,wt:WB,fill:pri?'#fff':ink,anchor:'middle',fam:F});anch['button:'+it.id]={x:x,y:yy,w:w,h:bh};yy+=bh+(i<b.items.length-1?20:0);});return yy-y;}
 if(b.type==='chips'){let cx=x,cy=y;const chH=78;const sel=vals[b.id];(b.items||[]).forEach(it=>{const t=typeof it==='string'?it:it.text;const id=typeof it==='string'?it:(it.id||it.text);const ic=typeof it==='object'?it.icon:null;const cw=tw(t,30,600,F)+(ic?112:66);
   if(cx+cw>x+w&&cx>x){cx=x;cy+=chH+18;}const on=sel===id||(Array.isArray(sel)&&sel.includes(id))||(typeof it==='object'&&it.selected&&sel===undefined);
   el('rect',{x:cx,y:cy,width:cw,height:chH,rx:39,fill:on?tint(A,0.86):'#fff',stroke:on?A:'#C7C7C7','stroke-width':on?3:2},g);let t2=cx+33;if(ic){icon(g,ic,cx+26,cy+chH/2-20,40,on?A:mut,3);t2=cx+80;}
   tx(g,t2,cy+chH/2+11,t,{size:30,wt:600,fill:on?mix(A,'#000000',0.2):ink,fam:F});anch['chip:'+id]={x:cx,y:cy,w:cw,h:chH};cx+=cw+16;});return cy+chH-y;}
 if(b.type==='progress'){const st=b.steps||[];const cur=b.current||0;const n=st.length||1;const seg=(w-(n-1)*12)/n;st.forEach((t,i)=>{el('rect',{x:x+i*(seg+12),y:y,width:seg,height:10,rx:5,fill:i<=cur?A:'#D6D6D6'},g);tx(g,x+i*(seg+12),y+52,t,{size:25,wt:i===cur?WB:400,fill:i<=cur?ink:mut,fam:F});});return 64;}
 if(b.type==='divider'){el('line',{x1:x,y1:y+10,x2:x+w,y2:y+10,stroke:'#DADADA','stroke-width':2},g);return 20;}
 return 0;}
function drawPField(g,f,x,y,w,state,anch,A){const ink='#1F1F1F',mut='#5C5C5C',F=FONT;const vals=state.values||{};const v=vals[f.id]!==undefined?vals[f.id]:(f.value||'');const focus=state.focus===f.id;
 if(f.kind==='toggle'||f.kind==='checkbox'){const on=!!vals[f.id];const h=104;el('rect',{x:x,y:y,width:w,height:h,rx:24,fill:'#fff',stroke:focus?A:'#E3E3E3','stroke-width':focus?4:2},g);
  const ls=wrap(f.label,31,400,w-190,F).slice(0,2);ls.forEach((l,i)=>tx(g,x+30,y+h/2+11-(ls.length-1)*19+i*38,l,{size:31,fill:ink,fam:F}));
  if(f.kind==='toggle'){const sx=x+w-30-100;el('rect',{x:sx,y:y+h/2-28,width:100,height:56,rx:28,fill:on?A:'#BDBDBD'},g);el('circle',{cx:on?sx+72:sx+28,cy:y+h/2,r:22,fill:'#fff'},g);}
  else{const bx=x+w-30-52;el('rect',{x:bx,y:y+h/2-26,width:52,height:52,rx:12,fill:on?A:'#fff',stroke:on?A:'#8A8A8A','stroke-width':3},g);if(on)icon(g,'check',bx+8,y+h/2-18,36,'#fff',3.6);}
  anch['field:'+f.id]={x:x,y:y,w:w,h:h};return h;}
 if(f.kind==='photo'){const h=f.height||260;const has=!!vals[f.id];
  if(has){const cid=nid();const cp=el('clipPath',{id:cid},g);el('rect',{x:x,y:y,width:w,height:h,rx:28},cp);const pg=el('g',{'clip-path':`url(#${cid})`},g);el('rect',{x:x,y:y,width:w,height:h,fill:'#D5DCE5'},pg);
   el('rect',{x:x,y:y+h*0.58,width:w,height:h*0.42,fill:'#C2CBD6'},pg);el('ellipse',{cx:x+w*0.56,cy:y+h*0.72,rx:w*0.24,ry:h*0.11,fill:'#8FB3DB',opacity:.9},pg);el('path',{d:`M${x+w*0.16} ${y+h*0.22}h${w*0.09}l${w*0.05} ${h*0.5}h${-w*0.19}z`,fill:'#F2B705'},pg);
   el('rect',{x:x+24,y:y+h-70,width:220,height:48,rx:24,fill:'rgba(0,0,0,.6)'},g);icon(g,'check',x+38,y+h-62,32,'#fff',3);tx(g,x+80,y+h-36,'Photo added',{size:25,wt:WB,fill:'#fff',fam:F});}
  else{el('rect',{x:x,y:y,width:w,height:h,rx:28,fill:'#fff',stroke:'#B0B0B0','stroke-width':3,'stroke-dasharray':'16 12'},g);icon(g,'camera',x+w/2-36,y+h/2-64,72,mut,2.6);tx(g,x+w/2,y+h/2+54,f.label||'Add a photo',{size:30,fill:mut,anchor:'middle',fam:F});}
  anch['field:'+f.id]={x:x,y:y,w:w,h:h};return h;}
 tx(g,x+4,y+30,f.label+(f.required?' *':''),{size:27,wt:600,fill:mut,fam:F});const fy=y+46;const fh=f.kind==='textarea'?220:106;
 el('rect',{x:x,y:fy,width:w,height:fh,rx:22,fill:'#fff',stroke:focus?A:'#C2C2C2','stroke-width':focus?4:2},g);
 const vt=state.typingField===f.id?'':String(v);
 if(vt){const ls=f.kind==='textarea'?wrap(vt,32,400,w-60,F).slice(0,4):[fitLine(vt,32,400,w-(f.kind==='select'||f.kind==='date'?120:60),F)];ls.forEach((l,i)=>tx(g,x+30,fy+(f.kind==='textarea'?62:66)+i*44,l,{size:32,fill:ink,fam:F}));}
 else if(f.placeholder&&state.typingField!==f.id)tx(g,x+30,fy+66,f.placeholder,{size:32,fill:'#8A8A8A',fam:F});
 if(f.kind==='select')icon(g,'chevdown',x+w-74,fy+fh/2-20,40,mut,3);
 if(f.kind==='date')icon(g,'calendar',x+w-78,fy+fh/2-22,44,mut,2.6);
 anch['field:'+f.id]={x:x,y:fy,w:w,h:fh,text:{x:x+30,y:fy+(f.kind==='textarea'?62:66),size:32}};return 46+fh;}

/* ============================================================
   Screen scenes (watch mode): state snapshots over time,
   typing, cursor or touch, callouts and a follow camera. On a
   portrait canvas a desktop screen is followed by an automatic
   camera so each action is large enough to read on a phone.
   ============================================================ */
function scScreen(sc,root,anch,si,ctx){ctx=ctx||{};const ui=uiOf(sc);const phone=isPhoneUI(ui);const ls=Object.assign({surfaceName:sc.surface||(phone?'accent':'light')},surf(sc.surface||(phone?'accent':'light')));
 bg(ctx.bgLayer||root,ls,{plain:true});
 if(phone&&!PORTRAIT){const lw=phoneBox().ox-M-80;const lg=el('g',{},ctx.hud||root);if(sc.badge)kickerText(lg,M,262,sc.badge,kickCol(ls),22);
  if(sc.title)richBlock(lg,M,346,sc.title,{size:54,wt:WB,fill:ls.ink,max:lw,maxLines:3,minSize:38,fam:FONTH,ls:-.7,lh:64});appear(lg,0.15,si,{dy:12});}
 const states=sc.states||[{at:0,state:sc.state||{}}];const groups=[];
 states.forEach((st,i)=>{const a2={};const g=phone?drawPhoneScene(root,ui,st.state||{},a2):drawScreen(root,ui,st.state||{},a2);groups.push({at:st.at||0,g:g,anch:a2});if(i===0)Object.assign(anch,a2);else for(const k in a2)if(!anch[k])anch[k]=a2[k];});
 R.push({sc:si,k:'snap',groups:groups});
 (sc.typing||[]).forEach(ty=>{const a2=groups.slice().reverse().find(gg=>gg.at<=ty.at)||groups[0];const f=a2.anch['field:'+ty.field]||anch['field:'+ty.field];if(!f||!f.text)return;
  const fsz=f.text.size||16,fam=phone?FONT:'Arial,sans-serif';const t=tx(root,f.text.x,f.text.y,'',{size:fsz,fill:'#1F1F1F',fam:fam});R.push({sc:si,k:'type',e:t,at:ty.at,end:ty.end,text:ty.text,maxw:f.w-fsz*1.8,size:fsz,fam:fam});});
 (sc.callouts||[]).forEach(co=>{const b=anchorBox(anch,co.target);if(!b)return;const g=el('g',{},root);const pad=phone?(PORTRAIT?14:7):8;const hc=TH.hotspot||TH.surfaces.light.focus;
  el('rect',{x:b.x-pad,y:b.y-pad,width:b.w+pad*2,height:b.h+pad*2,rx:phone?(PORTRAIT?30:15):8,fill:'none',stroke:tint(hc,0.6),'stroke-width':phone&&PORTRAIT?18:10},g);
  el('rect',{x:b.x-pad,y:b.y-pad,width:b.w+pad*2,height:b.h+pad*2,rx:phone?(PORTRAIT?30:15):8,fill:'none',stroke:hc,'stroke-width':phone&&PORTRAIT?6:4},g);
  appear(g,co.at||0,si,{dy:0,until:co.until});if(co.text)calloutCard(co,b,si,phone,ctx.hud||root,root);});}
function calloutCard(co,b,si,phone,hud,root){const s=TH.surfaces.brand;
 if(!PORTRAIT&&!phone){const fs=22,lh=30;const ls0=wrap(co.text,fs,WB,460);const w=Math.max(...ls0.map(l=>tw(l,fs,WB)))+50;const h=ls0.length*lh+30;let x=Math.max(SC.x+10,Math.min(SW-w-20,b.x-8));let y=b.y+b.h+22;if(y+h>SH-170)y=b.y-22-h;return drawCallout(root,x,y,w,h,ls0,fs,lh,s,co,si);}
 if(!PORTRAIT&&phone){const pbx=phoneBox();const x=M;const w=Math.min(640,pbx.ox-M-80);const fs=28,lh=38;const ls0=wrap(co.text,fs,WB,w-60);const h=ls0.length*lh+36;const y=Math.min(H-230-h,560);return drawCallout(hud,x,y,w,h,ls0,fs,lh,s,co,si);}
 const fs=34,lh=46,w=W-M*2;const ls0=wrap(co.text,fs,WB,w-64);const h=ls0.length*lh+42;let y;
 if(phone){const cy=b.y+b.h/2;y=cy<H*0.55?b.y+b.h+34:b.y-34-h;y=Math.max(96,Math.min(H-270-h,y));}else y=124;
 return drawCallout(phone?root:hud,M,y,w,h,ls0,fs,lh,s,co,si);}
function drawCallout(p,x,y,w,h,ls0,fs,lh,s,co,si){const g=el('g',{},p);const r=PORTRAIT?26:14;el('rect',{x:x,y:y+5,width:w,height:h,rx:r,fill:'#000',opacity:.14},g);el('rect',{x:x,y:y,width:w,height:h,rx:r,fill:s.bg},g);
 el('rect',{x:x+(PORTRAIT?14:10),y:y+(PORTRAIT?16:11),width:PORTRAIT?7:5,height:h-(PORTRAIT?32:22),rx:3,fill:s.muted||s.focus},g);
 ls0.forEach((l,i)=>tx(g,x+(PORTRAIT?36:28),y+(PORTRAIT?21:15)+fs*0.95+i*lh,l,{size:fs,wt:WB,fill:s.ink}));appear(g,co.at||0,si,{dy:0,until:co.until});return g;}
function anchorBox(anch,t){if(!t)return null;if(Array.isArray(t))return{x:t[0],y:t[1],w:t[2]||10,h:t[3]||10};return anch[t]||null;}
function anchorPoint(anch,t,touch){if(Array.isArray(t))return{x:t[0],y:t[1]};const b=anch[t];if(!b)return{x:(touch?W:SW)/2,y:(touch?H:SH)/2};if(b.box)return{x:b.box.x+b.box.w/2,y:b.box.y+b.box.h/2};return touch?{x:b.x+b.w/2,y:b.y+b.h/2}:{x:b.x+Math.min(b.w/2,90),y:b.y+b.h/2};}
function portraitRegion(b){const w=470,h=w*H/W;const cx=b.x+Math.min(b.w/2,210),cy=b.y+b.h/2;let x=cx-w/2,y=cy-h*0.4;x=Math.max(0,Math.min(SW-w,x));y=Math.max(0,Math.min(SH-h,y));return{x:x,y:y,w:w};}
function overviewRegion(){const w=SW,h=w*H/W;return{x:0,y:(SH-h)/2,w:w};}
function autoCam(sc,anch){const ks=[];(sc.cursor||[]).forEach(c=>{const b=anchorBox(anch,c.to);if(b)ks.push({at:Math.max(0,c.at-0.35),b:b});});
 (sc.typing||[]).forEach(t=>{const b=anch['field:'+t.field];if(b)ks.push({at:Math.max(0,t.at-0.4),b:b});});
 (sc.callouts||[]).forEach(c=>{const b=anchorBox(anch,c.target);if(b)ks.push({at:Math.max(0,(c.at||0)-0.2),b:b});});
 ks.sort((a,b)=>a.at-b.at);const out=[];ks.forEach(k=>{if(out.length&&k.at-out[out.length-1].at<0.5)out[out.length-1]=k;else out.push(k);});
 if(!out.length)return[{at:0,region:overviewRegion(),dur:0}];out.unshift({at:0,b:out[0].b,dur:0});return out.map(k=>({at:k.at,region:portraitRegion(k.b),dur:k.dur===undefined?0.9:k.dur}));}

/* ============================================================
   Film engine: build scenes, transitions, camera, cursor,
   captions, narration and the clock.
   ============================================================ */
const BUILDERS={title:scTitle,section:scSection,statement:scStatement,bullets:scBullets,cards:scCards,steps:scSteps,compare:scCompare,stat:scStat,quote:scQuote,chat:scChat,end:scEnd,custom:scCustom,screen:scScreen};
const filmCache={};
function buildFilm(part){const key=part.id+(PORTRAIT?'|p':'|l');if(filmCache[key])return filmCache[key];R=[];
 const layer=el('g',{'data-part':part.id},svg);const scenes=[];let T=0;
 (part.scenes||[]).forEach((sc,si)=>{const outer=el('g',{opacity:0,'data-scene':sc.id||si,'data-kind':sc.kind||''},layer);const bgL=el('g',{},outer);const cam=el('g',{},outer);const root=el('g',{},cam);const hud=el('g',{},outer);const anch={};LASTBG=null;
  try{(BUILDERS[sc.kind]||scStatement)(sc,root,anch,si,{bgLayer:bgL,hud:hud});}catch(e){console.error('scene',si,e);tx(root,60,H/2,'Scene could not be drawn: '+e.message,{size:24,fill:'#c00'});}
  const touch=sc.kind==='screen'&&isPhoneUI(uiOf(sc));const screenScene=sc.kind==='screen'&&!touch;
  let cur=null,ripple=null;
  if(sc.cursor&&sc.cursor.length){cur=el('g',{},cam);
   if(touch){const rr=PORTRAIT?34:19;el('circle',{cx:0,cy:0,r:rr,fill:'#000',opacity:.2},cur);el('circle',{cx:0,cy:0,r:rr,fill:'none',stroke:'#fff','stroke-width':PORTRAIT?5:3},cur);}
   else el('path',{d:'M0 0 L0 26 L6.5 20 L11 30 L15.5 28 L11 18.5 L19.5 18.5 Z',fill:'#fff',stroke:'#111','stroke-width':1.8,'stroke-linejoin':'round'},cur);
   sc.cursor.forEach(c=>{c.p=anchorPoint(anch,c.to,touch);});ripple=el('circle',{r:0,fill:'none',stroke:touch?'#fff':TH.surfaces.light.ink,'stroke-width':touch?(PORTRAIT?6:4):4,opacity:0},cam);}
  if(sc.badge&&!(touch&&!PORTRAIT)){const fs=PORTRAIT?30:22,bh=PORTRAIT?(touch?52:60):44;const bwid=tw(sc.badge,fs,WB)+(PORTRAIT?56:40);const bx=touch?Math.round((W-bwid)/2):(PORTRAIT?M:24),by=touch?36:(PORTRAIT?34:20);const hb=el('g',{},hud);
   el('rect',{x:bx,y:by,width:bwid,height:bh,rx:bh/2,fill:TH.surfaces.brand.bg},hb);tx(hb,bx+bwid/2,by+bh/2+fs*0.36,sc.badge,{size:fs,wt:WB,fill:TH.surfaces.brand.ink,anchor:'middle'});}
  const clip=el('clipPath',{id:nid()},layer);const cr=el('rect',{x:0,y:0,width:W,height:H},clip);
  scenes.push({sc:sc,g:outer,cam:cam,start:T,dur:+sc.dur||5,cur:cur,ripple:ripple,anch:anch,clipRect:cr,clipId:clip.id,bgc:LASTBG,touch:touch,auto:(PORTRAIT&&screenScene)?autoCam(sc,anch):null});T+=(+sc.dur||5);});
 const F={part:part,layer:layer,scenes:scenes,total:T,reg:R,cues:part.cues||[]};filmCache[key]=F;R=[];return F;}
function camRegion(r,s){if(!r||r==='full')return{x:0,y:0,w:W};if(typeof r==='object'&&!Array.isArray(r)){return{x:r.x,y:Math.min(r.y,H-r.w*H/W),w:r.w};}
 if(typeof r==='string'&&s.anch[r]){const b=s.anch[r];const w=Math.max(980,Math.min(1300,(b.w+700)));const cx=b.x+b.w/2,cy=b.y+b.h/2;let x=cx-w/2,y=cy-w*9/32;x=Math.max(0,Math.min(W-w,x));y=Math.max(0,Math.min(H-w*9/16,y));return{x:x,y:y,w:w};}
 return{x:0,y:0,w:W};}
function camAt(s,t){
 if(s.auto){const ks=s.auto;let cur=Object.assign({},ks[0].region);if(reduceMotion){let last=ks[0];for(const k of ks){if(t>=k.at)last=k;}return last.region;}
  for(let i=1;i<ks.length;i++){const k=ks[i];if(t<k.at)break;const tg=k.region;const f=ease((t-k.at)/(k.dur||0.9));cur={x:cur.x+(tg.x-cur.x)*f,y:cur.y+(tg.y-cur.y)*f,w:cur.w+(tg.w-cur.w)*f};}return cur;}
 const ks=s.sc.camera;if(!ks||!ks.length||reduceMotion||PORTRAIT||s.touch)return{x:0,y:0,w:W};let cur={x:0,y:0,w:W};
 for(let i=0;i<ks.length;i++){const k=ks[i];if(t<k.at)break;const tg=camRegion(k.region,s);const d=k.dur===undefined?1.2:k.dur;const f=ease((t-k.at)/d);cur={x:cur.x+(tg.x-cur.x)*f,y:cur.y+(tg.y-cur.y)*f,w:cur.w+(tg.w-cur.w)*f};}return cur;}
function keyVal(keys,t,prop){let v=0;for(const k of keys){if(t<k.at)break;const d=k.dur===undefined?1.2:k.dur;v=v+(k[prop]-v)*ease((t-k.at)/d);}return v;}
function applyReg(F,si,lt,sc){F.reg.forEach(a=>{if(a.sc!==si)return;
 switch(a.k){
 case'ap':{let f=easeOut((lt-a.at)/a.dur);if(reduceMotion)f=lt>=a.at?Math.min(1,(lt-a.at)/0.25):0;if(a.until!==undefined&&lt>=a.until)f=Math.max(0,1-(lt-a.until)/0.3);a.g.setAttribute('opacity',f.toFixed(3));if(reduceMotion)a.g.removeAttribute('transform');else a.g.setAttribute('transform',`translate(${((1-f)*a.dx).toFixed(1)},${((1-f)*a.dy).toFixed(1)})`);break;}
 case'out':{const f=lt>=a.at?Math.max(0,1-(lt-a.at)/0.35):1;a.g.setAttribute('opacity',Math.min(+a.g.getAttribute('opacity')||1,f));break;}
 case'grow':{const f=easeOut((lt-a.at)/a.dur);a.e.setAttribute('width',(a.w*f).toFixed(1));break;}
 case'line':{const f=easeOut((lt-a.at)/a.dur);a.e.setAttribute('x2',a.x1+(a.x2-a.x1)*f);break;}
 case'vline':{const f=easeOut((lt-a.at)/a.dur);a.e.setAttribute('y2',a.y1+(a.y2-a.y1)*f);break;}
 case'draw':{const f=easeOut((lt-a.at)/a.dur);a.e.setAttribute('stroke-dasharray',a.len);a.e.setAttribute('stroke-dashoffset',a.len*(1-f));break;}
 case'count':{const f=easeOut((lt-a.at)/a.dur);const v=(a.to*f);a.e.textContent=a.prefix+v.toLocaleString('en-GB',{minimumFractionDigits:a.dp,maximumFractionDigits:a.dp})+a.suffix;break;}
 case'arc':{const f=easeOut((lt-a.at)/a.dur);a.e.setAttribute('stroke-dashoffset',(a.C*(1-a.to/100*f)).toFixed(1));break;}
 case'pop':{const f=lt<a.at?0:Math.min(1,(lt-a.at)/0.35);const k=f<1?0.85+0.15*easeOut(f)+0.06*Math.sin(f*Math.PI):1;const bb=a.bb||(a.bb=safeBBox(a.g));a.g.setAttribute('transform',`translate(${bb.cx*(1-k)},${bb.cy*(1-k)}) scale(${k})`);break;}
 case'fill':{if(!a.orig)a.orig=a.e.getAttribute('fill')||'none';a.e.setAttribute('fill',lt>=a.at?a.col:a.orig);break;}
 case'drift':{if(reduceMotion){a.g.removeAttribute('transform');break;}const x=Math.sin(lt*0.35)*W*0.014,y=Math.cos(lt*0.28)*H*0.012;a.g.setAttribute('transform',`translate(${x.toFixed(1)},${y.toFixed(1)})`);break;}
 case'typing':{const on=lt>=a.from&&lt<a.to;a.g.setAttribute('opacity',on?1:0);if(on)a.dots.forEach((d,k)=>{const v=reduceMotion?0:(Math.sin(lt*8-k*0.9)*0.5+0.5)*-7;d.setAttribute('transform',`translate(0,${v.toFixed(1)})`);});break;}
 case'scroll':{let y=0;for(const k of a.keys){if(lt<k.at)break;const f=reduceMotion?1:easeOut((lt-k.at)/0.5);y=y+(k.y-y)*f;}a.g.setAttribute('transform',`translate(0,${y.toFixed(1)})`);break;}
 case'focusSeq':{let idx=-1;a.keys.forEach((k,i)=>{if(lt>=k.at)idx=k.i!==undefined?k.i:i;});a.items.forEach((it,i)=>{const on=i===idx;it.ring.setAttribute('opacity',on?1:0);if(it.tile)it.tile.on(on);});break;}
 case'stepFocus':{let idx=-1;a.keys.forEach((k,i)=>{if(lt>=k.at)idx=k.i!==undefined?k.i:i;});a.items.forEach((it,i)=>{const on=i===idx;it.c.setAttribute('fill',on?a.on:a.off);it.t.setAttribute('fill',on?a.onInk:a.offInk);it.halo.setAttribute('opacity',on?0.35:0);});break;}
 case'snap':{let cur=0;a.groups.forEach((gg,i)=>{if(lt>=gg.at)cur=i;});a.groups.forEach((gg,i)=>gg.g.setAttribute('display',i===cur?'inline':'none'));break;}
 case'type':{let n=0;if(lt>=a.at)n=Math.min(a.text.length,Math.floor((lt-a.at)/Math.max(.3,(a.end-a.at))*a.text.length));const str=lt>=a.end?'':a.text.slice(0,n);let shown=str;while(shown.length&&tw(shown,a.size||16,400,a.fam||'Arial,sans-serif')>a.maxw)shown=shown.slice(1);a.e.textContent=(lt>=a.at&&lt<a.end)?shown+(Math.floor(lt*2.4)%2?'|':''):'';break;}
 }});}
function safeBBox(g){try{const b=g.getBBox();return{cx:b.x+b.width/2,cy:b.y+b.height/2};}catch(e){return{cx:W/2,cy:H/2};}}
let lastCapIdx=-2,lastScene=-1;
function renderFilm(F,t){t=Math.max(0,Math.min(F.total-0.001,t));let s=F.scenes.findIndex(x=>t>=x.start&&t<x.start+x.dur);if(s<0)s=F.scenes.length-1;
 const S0=F.scenes[s],lt=t-S0.start;const tr=(S0.sc.transition||(s===0?'none':TH.transition||'fade'));const TD=0.6;
 F.scenes.forEach((x,i)=>{if(i!==s&&i!==s-1){x.g.setAttribute('opacity',0);x.g.setAttribute('display','none');}});
 S0.g.setAttribute('display','inline');S0.g.removeAttribute('clip-path');S0.g.removeAttribute('transform');
 if(s!==lastScene){lastScene=s;const bc=S0.bgc;Array.isArray(bc)?setStageBg(bc[0],bc[1]):setStageBg(bc);capEl.classList.toggle('side',!!(S0.touch&&!PORTRAIT));}
 applyReg(F,s,lt,S0);const prev=F.scenes[s-1];let inT=lt<TD&&prev&&tr!=='none'&&tr!=='cut';
 if(prev){prev.g.setAttribute('display',inT?'inline':'none');prev.g.removeAttribute('transform');prev.g.removeAttribute('clip-path');}
 if(inT){applyReg(F,s-1,prev.dur-0.001,prev);const p=lt/TD;let mode=reduceMotion?'fade':tr;prev.g.setAttribute('opacity',1);
  if(mode==='fade'){S0.g.setAttribute('opacity',ease(p));}
  else if(mode==='wipe'||mode==='wipe-up'){S0.g.setAttribute('opacity',1);const f=ease(p);if(mode==='wipe'){S0.clipRect.setAttribute('x',0);S0.clipRect.setAttribute('y',0);S0.clipRect.setAttribute('width',W*f);S0.clipRect.setAttribute('height',H);}else{S0.clipRect.setAttribute('x',0);S0.clipRect.setAttribute('y',H*(1-f));S0.clipRect.setAttribute('width',W);S0.clipRect.setAttribute('height',H*f);}S0.g.setAttribute('clip-path',`url(#${S0.clipId})`);}
  else if(mode==='zoom'){const f=easeOut(p);S0.g.setAttribute('opacity',Math.min(1,p*2.2));const k=1.16-0.16*f;S0.g.setAttribute('transform',`translate(${W/2*(1-k)},${H/2*(1-k)}) scale(${k})`);const k2=1+0.08*f;prev.g.setAttribute('transform',`translate(${W/2*(1-k2)},${H/2*(1-k2)}) scale(${k2})`);}
  else if(mode==='carousel'){const f=easeOut(p);S0.g.setAttribute('opacity',Math.min(1,p*2));S0.g.setAttribute('transform',`rotate(${(1-f)*9} ${W/2} ${H*3.2})`);prev.g.setAttribute('transform',`rotate(${-f*9} ${W/2} ${H*3.2})`);}
  else if(mode==='rise'){const f=easeOut(p);S0.g.setAttribute('opacity',Math.min(1,p*1.6).toFixed(3));S0.g.setAttribute('transform',`translate(0,${((1-f)*(PORTRAIT?48:36)).toFixed(1)})`);}
  else if(mode==='slide'){const f=easeOut(p);S0.g.setAttribute('opacity',1);S0.g.setAttribute('transform',`translate(${((1-f)*W).toFixed(1)},0)`);prev.g.setAttribute('transform',`translate(${(-f*W*0.3).toFixed(1)},0)`);}
  else S0.g.setAttribute('opacity',1);}
 else S0.g.setAttribute('opacity',1);
 const c=camAt(S0,lt);const k=W/c.w;S0.cam.setAttribute('transform',`scale(${k.toFixed(5)}) translate(${(-c.x).toFixed(2)},${(-c.y).toFixed(2)})`);
 if(S0.cur){const cs=S0.sc.cursor;let pos=cs[0].p,clickT=-9,clickP=null,prv={x:cs[0].p.x+(S0.touch?0:160),y:cs[0].p.y+(S0.touch?220:120)};
  for(let i=0;i<cs.length;i++){const kf=cs[i];if(lt<kf.at)break;const d=kf.dur===undefined?0.8:kf.dur;const f=ease((lt-kf.at)/d);pos={x:prv.x+(kf.p.x-prv.x)*f,y:prv.y+(kf.p.y-prv.y)*f};prv=f>=1?kf.p:pos;if(kf.click&&lt>=kf.at+d){clickT=kf.at+d;clickP=kf.p;}if(f<1)break;}
  S0.cur.setAttribute('opacity',lt>=cs[0].at-0.3?1:0);S0.cur.setAttribute('transform',`translate(${pos.x},${pos.y})`);const rt=lt-clickT;
  if(clickP&&rt<0.6){S0.ripple.setAttribute('cx',clickP.x);S0.ripple.setAttribute('cy',clickP.y);S0.ripple.setAttribute('r',(S0.touch?(PORTRAIT?30:16):8)+rt*(S0.touch?(PORTRAIT?90:50):46));S0.ripple.setAttribute('opacity',((0.6-rt)*1.5).toFixed(2));}else S0.ripple.setAttribute('opacity',0);}
 let ci=-1;for(let i=0;i<F.cues.length;i++){const q=F.cues[i];if(t>=q.start&&t<q.end){ci=i;break;}}
 if(ci!==lastCapIdx){lastCapIdx=ci;capEl.textContent=ci>=0?F.cues[ci].text:'';capEl.classList.toggle('on',ci>=0&&P.cc);if(ci>=0&&!F.part.audio&&P.playing)live.textContent=F.cues[ci].text;markTranscript(F,ci);}
 else capEl.classList.toggle('on',ci>=0&&P.cc);
 $('stageLabel').textContent=(S0.sc.alt||plain(S0.sc.heading||S0.sc.text||S0.sc.title||S.title||''));
 return {scene:s,lt:lt};}
/* ============================================================
   Player state, audio, music, controls
   ============================================================ */
const P={redraw:null,part:0,mode:'film',t:0,playing:false,rate:1,cc:S.settings&&S.settings.captions===false?false:true,voice:true,music:!!(S.settings&&S.settings.music),F:null,raf:0,t0:0,base:0,done:{},watchMax:{}};
const PARTS=S.parts||[];
let audio=null;
function setAudio(src){if(audio){audio.pause();audio=null;}if(src){audio=new Audio(src);audio.preload='auto';audio.playbackRate=P.rate;}$('bVoice').hidden=!src;}
const music=(function(){let ctx=null,master=null,timer=0,nextT=0,idx=0;const CH=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59]];const f=n=>440*Math.pow(2,(n-69)/12);
 function chord(at,notes){notes.forEach((n,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type=i===0?'sine':'triangle';o.frequency.value=f(n+(i===0?0:12));g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(i===0?0.14:0.06,at+1.4);g.gain.linearRampToValueAtTime(0,at+4.6);o.connect(g);g.connect(master);o.start(at);o.stop(at+4.8);});}
 function tick(){while(nextT<ctx.currentTime+0.6){chord(nextT,CH[idx%4]);idx++;nextT+=4;}}
 return{start(t){try{ctx=ctx||new (WIN.AudioContext||WIN.webkitAudioContext)();ctx.resume();master=ctx.createGain();const lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1300;master.connect(lp);lp.connect(ctx.destination);
  const vol=audio&&P.voice?0.2:0.45;master.gain.setValueAtTime(0,ctx.currentTime);master.gain.linearRampToValueAtTime(vol,ctx.currentTime+1.2);idx=Math.floor(t/4);nextT=ctx.currentTime+0.05;tick();timer=setInterval(tick,200);}catch(e){}},
  stop(){clearInterval(timer);if(master&&ctx){const m=master;try{m.gain.cancelScheduledValues(ctx.currentTime);m.gain.setValueAtTime(m.gain.value,ctx.currentTime);m.gain.linearRampToValueAtTime(0,ctx.currentTime+0.4);}catch(e){}setTimeout(()=>{try{m.disconnect();}catch(e){}},600);master=null;}}};})();
function now(){if(P.playing&&audio&&P.voice&&!audio.paused&&audio.currentTime>0&&Math.abs(audio.currentTime-(P.base+(performance.now()-P.t0)/1000*P.rate))<0.5)return audio.currentTime;return P.playing?P.base+(performance.now()-P.t0)/1000*P.rate:P.base;}
function loop(){const t=now();const F=P.F;if(!F)return;if(t>=F.total){pause();P.base=F.total;renderFilm(F,F.total);filmEnded();return;}P.t=t;renderFilm(F,t);updateBar(t);trackWatch(t);P.raf=requestAnimationFrame(loop);}
function play(){if(P.playing||!P.F)return;if(P.base>=P.F.total-0.05)P.base=0;P.playing=true;P.t0=performance.now();poster.hidden=true;setPlayBtn(true);
 if(audio&&P.voice){audio.currentTime=P.base;audio.playbackRate=P.rate;const pr=audio.play();if(pr&&pr.catch)pr.catch(()=>{});}if(P.music)music.start(P.base);loop();}
function pause(){if(!P.playing)return;P.base=now();P.playing=false;cancelAnimationFrame(P.raf);setPlayBtn(false);if(audio)audio.pause();music.stop();}
function seekTo(t){const was=P.playing;if(was)pause();P.base=Math.max(0,Math.min(P.F?P.F.total:0,t));if(P.F){renderFilm(P.F,P.base);updateBar(P.base);}if(was)play();}
function setPlayBtn(on){const b=$('bPlay');b.classList.toggle('on',!!on);b.setAttribute('aria-label',on?'Pause':'Play');}
function updateBar(t){const sk=$('seek');sk.value=t;const tot=P.F?P.F.total:0;sk.style.setProperty('--p',(tot?Math.min(100,t/tot*100):0).toFixed(2)+'%');$('time').textContent=fmt(t)+' / '+fmt(tot);}
function trackWatch(t){const id=PARTS[P.part]&&PARTS[P.part].id;if(!id)return;P.watchMax[id]=Math.max(P.watchMax[id]||0,t);const F=P.F;if(F&&P.watchMax[id]>=F.total*0.9&&!P.done[id]&&P.mode==='film'){markDone(id);}}
function filmEnded(){const part=PARTS[P.part];if(P.mode==='remediate'){P.mode='assess';showResults(A.last);return;}if(P.mode==='watch'){if(part)markDone(part.id+':watch');walkMenu(part,true);return;}
 if(part)markDone(part.id);const nxt=nextPart();if(nxt>=0){showNext(nxt);} }
function setFilmControls(on){['bPlay','bBack','bFwd','bRate','bCC'].forEach(id=>{$(id).disabled=!on;});$('seekWrap').style.display=on?'':'none';$('time').style.display=on?'':'none';$('status').hidden=on;}
function status(s){$('status').textContent=s||'';}
$('bPlay').onclick=()=>P.playing?pause():play();poster.onclick=()=>{poster.hidden=true;play();};
$('bBack').onclick=()=>seekTo(now()-10);$('bFwd').onclick=()=>seekTo(now()+10);
$('seek').oninput=e=>seekTo(+e.target.value);
$('bCC').onclick=()=>{P.cc=!P.cc;$('bCC').setAttribute('aria-pressed',P.cc);capEl.classList.toggle('on',P.cc&&!!capEl.textContent);};
$('bTr').onclick=()=>{const tr=$('transcript');tr.hidden=!tr.hidden;$('bTr').setAttribute('aria-pressed',String(!tr.hidden));if(!tr.hidden){const c=tr.querySelector('p.cur');if(c)c.scrollIntoView({block:'nearest'});}};
$('bVoice').onclick=()=>{P.voice=!P.voice;$('bVoice').setAttribute('aria-pressed',P.voice);if(audio){if(!P.voice)audio.pause();else if(P.playing){audio.currentTime=now();audio.play().catch(()=>{});}}};
$('bMusic').onclick=()=>{P.music=!P.music;$('bMusic').setAttribute('aria-pressed',P.music);if(P.playing){P.music?music.start(now()):music.stop();}};
$('bRate').onchange=e=>{const t=now();P.rate=+e.target.value;P.base=t;P.t0=performance.now();if(audio)audio.playbackRate=P.rate;};
$('bMotion').onclick=()=>{reduceMotion=!reduceMotion;$('bMotion').setAttribute('aria-pressed',reduceMotion);if(P.F)renderFilm(P.F,now());};
$('bFS').onclick=()=>{if(DOC.fullscreenElement){DOC.exitFullscreen();return;}const t=PLAYER;(t.requestFullscreen?t.requestFullscreen():t.webkitRequestFullscreen?t.webkitRequestFullscreen():Promise.reject()).catch(()=>{});};
const onFS=()=>{$('bFS').classList.toggle('on',!!DOC.fullscreenElement);$('bFS').setAttribute('aria-label',DOC.fullscreenElement?'Exit full screen':'Full screen');fitStage();};DOC.addEventListener('fullscreenchange',onFS);
$('bMore').onclick=e=>{e.stopPropagation();const m=$('menu');m.hidden=!m.hidden;$('bMore').setAttribute('aria-expanded',String(!m.hidden));if(!m.hidden){const f=m.querySelector('select,button:not([hidden])');if(f)f.focus({preventScroll:true});}};
const closeMenu=e=>{const m=$('menu');if(m.hidden)return;if(e&&e.composedPath&&e.composedPath().some(n=>n===m||n===$('bMore')))return;m.hidden=true;$('bMore').setAttribute('aria-expanded','false');};APP.addEventListener('click',closeMenu);
$('bRef').onclick=()=>{const F=P.F;if(!F)return;const t=now();const s=F.scenes.findIndex(x=>t>=x.start&&t<x.start+x.dur);const sc=F.scenes[Math.max(0,s)].sc;const ref=`${S.title} v${S.version||'1'} · ${PARTS[P.part].title||''} · scene ${s+1} (${sc.id||sc.kind}) · ${fmt(t)}`;(navigator.clipboard?navigator.clipboard.writeText(ref):Promise.reject()).then(()=>{status('Copied: '+ref);live.textContent='Reference copied';}).catch(()=>{try{prompt('Copy this reference',ref);}catch(e){}});};
const KT=EMB?(OPT.host||APP):DOC;const onKey=e=>{const tg=(e.composedPath&&e.composedPath()[0])||e.target;if(tg&&(/INPUT|SELECT|TEXTAREA/.test(tg.tagName)))return;if(e.key==='Escape'){closeMenu();if(APP.classList.contains('phone')&&!$('transcript').hidden)$('bTr').click();return;}if(tg&&tg.closest&&tg.closest('.panel,.instr,#menu')&&(e.code==='Space'||e.code==='Enter'))return;
 if(e.code==='Space'||e.key==='k'){if(P.F&&(P.mode==='film'||P.mode==='watch'||P.mode==='remediate')){e.preventDefault();P.playing?pause():play();}}
 else if(e.key==='ArrowLeft'&&P.F)seekTo(now()-5);else if(e.key==='ArrowRight'&&P.F)seekTo(now()+5);
 else if(e.key==='c')$('bCC').click();else if(e.key==='t')$('bTr').click();else if(e.key==='m')$('bVoice').click();else if(e.key==='f')$('bFS').click();};KT.addEventListener('keydown',onKey);
// ---------- transcript ----------
function buildTranscript(){const tr=$('transcript');tr.innerHTML='<div class="trh"><h2>Transcript</h2><button id="trClose" type="button" aria-label="Close transcript">\u00D7</button></div>';tr.querySelector('#trClose').onclick=()=>$('bTr').click();PARTS.forEach(part=>{const cues=part.cues||[];if(!cues.length)return;const h=DOC.createElement('h3');h.textContent=part.title||part.id;tr.appendChild(h);
 cues.forEach((q,i)=>{const p=DOC.createElement('p');p.textContent=q.text;p.tabIndex=0;p.dataset.part=part.id;p.dataset.i=i;p.onclick=p.onkeydown=(ev)=>{if(ev.type==='keydown'&&ev.key!=='Enter')return;goPart(PARTS.indexOf(part),{t:q.start,mode:part.kind==='walkthrough'?'watch':'film'});};tr.appendChild(p);});});
 if(S.sources&&S.sources.length){const h=DOC.createElement('h3');h.textContent='Sources';tr.appendChild(h);S.sources.forEach(s=>{const p=DOC.createElement('p');p.textContent=s.title+(s.date?' ('+s.date+')':'')+(s.url?' · '+s.url:'');tr.appendChild(p);});}}
function markTranscript(F,ci){const tr=$('transcript');if(tr.hidden)return;tr.querySelectorAll('p.cur').forEach(p=>p.classList.remove('cur'));if(ci<0)return;const p=tr.querySelector(`p[data-part="${F.part.id}"][data-i="${ci}"]`);if(p){p.classList.add('cur');}}
/* ============================================================
   Tracking: SCORM 1.2 / 2004 when launched from an LMS,
   otherwise this browser only (localStorage).
   ============================================================ */
const HOSTC={win:null,origin:'*',learner:null};
function lessonRef(){return{id:String(S.id||S.title||'lesson'),version:String(S.version||'1'),title:String(S.title||'')};}
function emit(type,data){const e=Object.assign({type:type,lesson:lessonRef()},data||{});try{if(OPT.onEvent)OPT.onEvent(e);}catch(err){console.error(err);}
 if(HOSTC.win){try{HOSTC.win.postMessage(Object.assign({ns:'content-designer',v:1},e),HOSTC.origin);}catch(err){}}}
const Track=(function(){let api=null,ver=null,started=Date.now(),inter=0,done=false,sentComplete=false;const key='cd:'+(S.id||S.title)+':'+(S.version||'1');const appMode=EMB&&OPT.tracking!=='none';
 function find(w){let n=0;try{while(w&&n<12){if(w.API_1484_11)return{api:w.API_1484_11,ver:'2004'};if(w.API)return{api:w.API,ver:'1.2'};if(w.parent===w)break;w=w.parent;n++;}}catch(e){}return null;}
 if(!EMB){const f=find(WIN)||(WIN.opener?find(WIN.opener):null);if(f&&!HP.has('nolms')){api=f.api;ver=f.ver;}}
 function g(k){try{return ver==='2004'?api.GetValue(k):api.LMSGetValue(k);}catch(e){return'';}}
 function s(k,v){try{return ver==='2004'?api.SetValue(k,String(v)):api.LMSSetValue(k,String(v));}catch(e){return false;}}
 function c(){try{ver==='2004'?api.Commit(''):api.LMSCommit('');}catch(e){}}
 let state={};
 if(api){try{ver==='2004'?api.Initialize(''):api.LMSInitialize('');}catch(e){}
  const sd=g(ver==='2004'?'cmi.suspend_data':'cmi.suspend_data');try{state=sd?JSON.parse(sd):{};}catch(e){state={};}
  const st=g(ver==='2004'?'cmi.completion_status':'cmi.core.lesson_status');if(ver==='1.2'&&(st==='not attempted'||st===''))s('cmi.core.lesson_status','incomplete');if(ver==='2004'&&(st==='not attempted'||st==='unknown'||st===''))s('cmi.completion_status','incomplete');c();}
 else if(EMB){try{state=OPT.resume&&typeof OPT.resume==='object'?JSON.parse(JSON.stringify(OPT.resume)):{};}catch(e){state={};}}
 else{try{state=JSON.parse(localStorage.getItem(key)||'{}');}catch(e){state={};}}
 function save(){const str=JSON.stringify(state);if(api){s('cmi.suspend_data',ver==='1.2'?str.slice(0,4000):str.slice(0,64000));c();}else if(EMB){if(appMode)emit('state',{state:JSON.parse(str)});}else{try{localStorage.setItem(key,str);}catch(e){}if(HOSTC.win)emit('state',{state:JSON.parse(str)});}}
 function secs(){return Math.round((Date.now()-started)/1000);}
 function learner(){const ol=(OPT.learner&&OPT.learner.name)||(HOSTC.learner&&HOSTC.learner.name);if(ol)return ol;if(!api)return state.name||'';const n=g(ver==='2004'?'cmi.learner_name':'cmi.core.student_name');if(n&&n.indexOf(',')>0){const [l,f2]=n.split(',');return (f2.trim()+' '+l.trim()).trim();}return n||'';}
 function complete(){if(api){ver==='2004'?s('cmi.completion_status','completed'):(g('cmi.core.lesson_status')!=='passed'&&s('cmi.core.lesson_status','completed'));c();}state.complete=true;save();if(!sentComplete){sentComplete=true;emit('completed',{status:state.passed?'passed':'completed',score:state.best,seconds:secs()});}}
 function score(pct,passed,final){pct=Math.round(pct);const best=Math.max(state.best||0,pct);const ever=!!(state.passed||passed);const rep=ever?best:pct;
  if(api){if(ver==='2004'){s('cmi.score.min',0);s('cmi.score.max',100);s('cmi.score.raw',rep);s('cmi.score.scaled',(rep/100).toFixed(2));if(ever)s('cmi.success_status','passed');else if(final)s('cmi.success_status','failed');if(ever||final)s('cmi.completion_status','completed');}
   else{s('cmi.core.score.min',0);s('cmi.core.score.max',100);s('cmi.core.score.raw',rep);s('cmi.core.lesson_status',ever?'passed':(final?'failed':'incomplete'));}c();}
  state.best=best;state.passed=ever;save();emit('scored',{score:pct,passed:!!passed,final:!!final,attempt:state.attempts||1});if(final&&!ever&&!sentComplete){sentComplete=true;emit('completed',{status:'failed',score:pct,seconds:secs()});}}
 const T12={single:'choice',multi:'choice',truefalse:'true-false',order:'sequencing',match:'matching',step:'performance',choice:'choice'};
 function fmtResp(t,resp){resp=String(resp==null?'':resp);
  if(t==='true-false'){const v=resp==='a'||resp==='t'||resp==='true';return ver==='2004'?(v?'true':'false'):(v?'t':'f');}
  if(ver==='2004'){if(t==='choice'||t==='sequencing')return resp.split(',').filter(Boolean).join('[,]');if(t==='matching')return resp.split(',').filter(Boolean).map(x=>x.replace('.','[.]')).join('[,]');}
  return resp.slice(0,ver==='2004'?4000:255);}
 function interaction(id,type,resp,ok,obj){emit('answered',{question:String(id),objective:obj||undefined,response:String(resp==null?'':resp).slice(0,500),correct:!!ok});if(!api)return;const n=inter++;const b='cmi.interactions.'+n+'.';let t=T12[type]||'choice';if(ver==='2004'&&t==='performance')t='other';const r=fmtResp(t,resp);id=String(id).replace(/[^A-Za-z0-9_-]/g,'_');
  if(ver==='2004'){s(b+'id',id);s(b+'type',t);s(b+'learner_response',r);s(b+'result',ok?'correct':'incorrect');if(obj)s(b+'objectives.0.id',obj);}
  else{s(b+'id',id);s(b+'type',t);s(b+'student_response',r);s(b+'result',ok?'correct':'wrong');if(obj)s(b+'objectives.0.id',obj);}c();}
 function finish(){if(done)return;done=true;const secs=(Date.now()-started)/1000;if(api){if(ver==='2004'){const h=Math.floor(secs/3600),m=Math.floor(secs%3600/60),ss=(secs%60).toFixed(1);s('cmi.session_time',`PT${h}H${m}M${ss}S`);s('cmi.exit',state.complete?'normal':'suspend');c();try{api.Terminate('');}catch(e){}}
   else{const h=String(Math.floor(secs/3600)).padStart(4,'0'),m=String(Math.floor(secs%3600/60)).padStart(2,'0'),ss=(secs%60).toFixed(2).padStart(5,'0');s('cmi.core.session_time',`${h}:${m}:${ss}`);s('cmi.core.exit',state.complete?'':'suspend');c();try{api.LMSFinish('');}catch(e){}}}else save();}
 if(!EMB){WIN.addEventListener('pagehide',finish);WIN.addEventListener('beforeunload',finish);}
 return{mode:api?('SCORM '+ver):(EMB?(appMode?'app':'none'):'browser'),state:state,save:save,learner:learner,complete:complete,score:score,interaction:interaction,finish:finish};})();
function markDone(id){if(P.done[id])return;P.done[id]=true;Track.state.parts=Track.state.parts||{};Track.state.parts[id]=1;Track.save();renderParts();
 const pr=PARTS.filter(p=>P.done[p.id]).length;emit('progress',{part:id,percent:Math.round(pr/Math.max(1,PARTS.length)*100)});
 const req=(S.completion&&S.completion.require)||PARTS.filter(p=>p.kind!=='assessment').map(p=>p.id);const needPass=PARTS.some(p=>p.kind==='assessment');
 if(req.every(r=>P.done[r])&&(!needPass||Track.state.passed))Track.complete();else if(!needPass&&req.every(r=>P.done[r]))Track.complete();}


function onHostMsg(ev){const d=ev.data;if(!d||d.ns!=='content-designer-host'||ev.source!==WIN.parent)return;
 if(d.type==='init'){HOSTC.win=ev.source;HOSTC.origin=(ev.origin&&ev.origin!=='null')?ev.origin:'*';HOSTC.learner=d.learner||null;if(d.resume&&typeof d.resume==='object'&&Track.mode==='browser'){Object.assign(Track.state,d.resume);restore();renderParts();}emit('ready',{mode:'page',tracking:Track.mode});}
 else if(d.type==='command'){if(d.action==='play')play();else if(d.action==='pause')pause();else if(d.action==='goPart'){const i=PARTS.findIndex(p=>p.id===d.part);if(i>=0)goPart(i);}}}
if(!EMB&&WIN.parent&&WIN.parent!==WIN)WIN.addEventListener('message',onHostMsg);
/* ============================================================
   Parts menu and navigation
   ============================================================ */
function renderParts(){const nav=$('parts');nav.innerHTML='';if(PARTS.length<2){nav.hidden=true;return;}nav.hidden=false;const linear=S.settings&&S.settings.navigation==='linear';
 PARTS.forEach((p,i)=>{const b=DOC.createElement('button');b.type='button';b.textContent=p.title||p.id;if(P.done[p.id]){const t=DOC.createElement('span');t.className='tick';t.textContent='✓';t.setAttribute('aria-label','done');b.appendChild(t);}
  b.setAttribute('aria-current',i===P.part?'true':'false');if(linear&&i>0&&!P.done[PARTS[i-1].id]&&!P.done[p.id])b.disabled=true;b.onclick=()=>goPart(i);nav.appendChild(b);});}
function nextPart(){for(let i=P.part+1;i<PARTS.length;i++)return i;return -1;}
function clearOverlay(){overlay.innerHTML='';}
function tall(on){}
function hideFilm(){Object.values(filmCache).forEach(F=>F.layer.setAttribute('display','none'));}
function backdrop(kind,heading){hideFilm();let bgL=svg.querySelector('#bd');if(bgL)bgL.remove();bgL=el('g',{id:'bd'},svg);const s=Object.assign({surfaceName:TH.backdrop||'brand'},surf(TH.backdrop||'brand'));bg(bgL,s);setStageBg(s.bg);device(bgL,M,0,W,0,s.line,s.focus,null,null,null,{uy:PORTRAIT?52:46});if(heading)tx(bgL,M,PORTRAIT?112:92,heading,{size:PORTRAIT?28:24,wt:WB,fill:kickCol(s),ls:PORTRAIT?3.5:3});P.redraw=()=>backdrop(kind,heading);return bgL;}
function removeBackdrop(){const b=svg.querySelector('#bd');if(b)b.remove();}
function goPart(i,o){o=o||{};pause();clearOverlay();capEl.classList.remove('on');capEl.textContent='';P.part=i;const part=PARTS[i];renderParts();if(!part)return;lastCapIdx=-2;
 if(part.kind==='film'){P.mode='film';startFilm(part,part,o.t||0,o.autoplay);}
 else if(part.kind==='walkthrough'){if(o.mode==='watch')startWatch(part,o.t||0,o.autoplay);else if(o.mode==='try'||o.mode==='test')startTry(part,o.mode,o.step||0);else walkMenu(part);}
 else if(part.kind==='assessment'){startAssessment(part,o);}
 else if(part.kind==='scenario'){startScenario(part,o);}}
function startFilm(part,src,t,autoplay){tall(false);removeBackdrop();hideFilm();setFilmControls(true);const F=buildFilm(src);F.layer.setAttribute('display','inline');P.F=F;setAudio(src.audio&&src.audio.src);lastScene=-1;lastCapIdx=-2;
 P.redraw=()=>{const was=P.playing;const tt=now();if(was)pause();hideFilm();const F2=buildFilm(src);F2.layer.setAttribute('display','inline');P.F=F2;$('seek').max=F2.total;buildMarks(F2);P.base=tt;lastScene=-1;lastCapIdx=-2;renderFilm(F2,tt);updateBar(tt);if(was)play();};
 $('seek').max=F.total;buildMarks(F);P.base=t||0;const pT=(!autoplay&&!CAPTURE&&!(t>0))?Math.min(4,Math.max(.5,(F.scenes[0]?F.scenes[0].dur:4)*.85)):P.base;renderFilm(F,pT);if(pT!==P.base){capEl.classList.remove('on');lastCapIdx=-2;}updateBar(P.base);if(autoplay){poster.hidden=true;play();}else{poster.hidden=CAPTURE;$('posterLabel').textContent=(src.title||S.title)+' · '+fmt(F.total)+(P.cc?' · captions on':'');}}
function buildMarks(F){const m=$('marks');m.innerHTML='';F.scenes.forEach(s=>{if(s.start<=0)return;const i=DOC.createElement('i');i.style.left=(s.start/F.total*100)+'%';m.appendChild(i);});}
function showNext(nxt){const part=PARTS[nxt];const d=DOC.createElement('div');d.className='instr live';d.innerHTML=`<span class="msg">Up next: <strong>${esc(part.title||part.id)}</strong></span>`;const b=DOC.createElement('button');b.className='btn';b.textContent='Continue';b.onclick=()=>goPart(nxt);d.appendChild(b);overlay.appendChild(d);b.focus({preventScroll:true});}
/* ============================================================
   Walkthrough: Watch (film built from steps) · Try · Test
   ============================================================ */
const MODEICON={watch:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/></svg>',try:'<svg viewBox="0 0 24 24"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11V5.5a1.5 1.5 0 0 1 3 0V12"/><path d="M14 11.5V7a1.5 1.5 0 0 1 3 0v7.5a6.5 6.5 0 0 1-6.5 6.5h-.3a5.5 5.5 0 0 1-4.6-2.5L3.5 16a1.6 1.6 0 0 1 2.6-1.8L8 16.5"/></svg>',test:'<svg viewBox="0 0 24 24"><path d="M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.4l-5 2.8 1.2-5.6L4 8.8l5.6-.6z"/></svg>'};
function walkMenu(part,after){pause();P.mode='walk';P.F=null;setFilmControls(false);status(part.title||'');setAudio(null);clearOverlay();backdrop('walk',(part.kicker||'Walkthrough').toUpperCase());poster.hidden=true;
 const modes=part.modes||['watch','try','test'];const p=panel(true);p.innerHTML=`<p class="k">${esc(part.kicker||'Software walkthrough')}</p><h2>${esc(part.title||'')}</h2><p>${esc(part.intro||'Choose how you want to learn this task.')}</p>`;
 const L={watch:['Watch it','See the task done, with narration and captions'],try:['Try it','Do each step yourself, with hints'],test:['Test yourself','Do it without hints. Scored']};
 const grid=DOC.createElement('div');grid.className='modes';
 modes.forEach((m,i)=>{const b=DOC.createElement('button');b.type='button';b.className='mode';b.innerHTML=`<span class="mi2" aria-hidden="true">${MODEICON[m]||''}</span><span><b>${esc(L[m][0])}</b><span>${esc(L[m][1])}</span></span>${P.done[part.id+':'+m]?'<span class="done">Done</span>':''}`;
  b.setAttribute('aria-label',L[m][0]+'. '+L[m][1]+(P.done[part.id+':'+m]?'. Done':''));b.onclick=()=>{clearOverlay();m==='watch'?startWatch(part,0,true):startTry(part,m,0);};grid.appendChild(b);});
 p.appendChild(grid);const nx=nextPart();if(after&&nx>=0){const row=DOC.createElement('div');row.className='row';const b3=DOC.createElement('button');b3.className='btn sec';b3.textContent='Next: '+(PARTS[nx].title||'');b3.onclick=()=>goPart(nx);row.appendChild(b3);p.appendChild(row);}focusFirst(p);}
function startWatch(part,t,autoplay){P.mode='watch';clearOverlay();const src={id:part.id+':watch',title:part.title,scenes:part.watch||[],cues:part.cues||[],audio:part.audio};startFilm(part,src,t,autoplay);
 const d=DOC.createElement('div');d.className='live back';const b=DOC.createElement('button');b.className='btn';b.textContent='Back to options';b.onclick=()=>walkMenu(part);d.appendChild(b);overlay.appendChild(d);}
let WK=null;
function startTry(part,mode,from){tall(false);pause();P.mode=mode;P.F=null;setFilmControls(false);setAudio(null);poster.hidden=true;removeBackdrop();hideFilm();clearOverlay();
 WK={part:part,mode:mode,i:from||0,state:JSON.parse(JSON.stringify(part.startState||{view:(part.ui||S.ui||{}).start,values:{}})),misses:0,score:0,results:[]};drawTryScreen();showStep();P.redraw=()=>{if(WK&&WK.i<WK.part.steps.length){drawTryScreen();showStep();}};}
function drawTryScreen(){let g=svg.querySelector('#tryL');if(g)g.remove();g=el('g',{id:'tryL'},svg);const ui=WK.part.ui||S.ui||{};const ls=Object.assign({surfaceName:isPhoneUI(ui)?'accent':'light'},surf(isPhoneUI(ui)?'accent':'light'));bg(g,ls,{plain:true});setStageBg(ls.bg);const anch={};
 if(isPhoneUI(ui)){drawPhoneScene(g,ui,WK.state,anch);WK.map=b=>b;if(!PORTRAIT){const lw=phoneBox().ox-M-80;kickerText(g,M,262,(WK.mode==='test'?'Test yourself':'Try it')+' · '+(WK.part.title||''),kickCol(ls),22);}}
 else if(PORTRAIT){const inner=el('g',{},g);drawScreen(inner,ui,WK.state,anch);const st=WK.part.steps[WK.i];const b=st&&anch[st.target];const reg=b?portraitRegion(b):overviewRegion();const k=W/reg.w;
  inner.setAttribute('transform',`scale(${k.toFixed(5)}) translate(${(-reg.x).toFixed(2)},${(-reg.y).toFixed(2)})`);WK.map=bb=>({x:(bb.x-reg.x)*k,y:(bb.y-reg.y)*k,w:bb.w*k,h:bb.h*k});}
 else{drawScreen(g,ui,WK.state,anch);WK.map=b=>b;}
 WK.anch=anch;}
function pct(v,tot){return (v/tot*100)+'%';}
function showStep(){clearOverlay();const part=WK.part,st=part.steps[WK.i];if(!st){return finishTry();}let hot=null;
 const instr=DOC.createElement('div');instr.className='instr live'+(isPhoneUI(part.ui||S.ui||{})&&!PORTRAIT?' side':'');const n=part.steps.length;
 instr.innerHTML=`<span class="msg"><strong>Step ${WK.i+1} of ${n}.</strong> ${esc(st.prompt||st.say||'')}<span class="note" id="hintTxt"></span></span>`;
 if(WK.mode==='try'){const hb=DOC.createElement('button');hb.className='btn sec';hb.textContent='Show me';hb.onclick=()=>{if(hot)hot.classList.add('show');$('hintTxt').textContent=st.hint||'';};instr.appendChild(hb);}
 const ex=DOC.createElement('button');ex.className='btn sec';ex.textContent='Exit';ex.onclick=()=>walkMenu(part);instr.appendChild(ex);
 const b0=WK.anch[st.target];if(!b0){overlay.appendChild(instr);$('hintTxt').textContent='(This step\'s target is missing from the screen.)';return;}const b=WK.map?WK.map(b0):b0;const padH=PORTRAIT?10:6;
 hot=DOC.createElement(st.action==='type'||st.action==='select'?'div':'button');hot.className='hot';hot.style.left=pct(b.x-padH,W);hot.style.top=pct(b.y-padH,H);hot.style.width=pct(b.w+padH*2,W);hot.style.height=pct(b.h+padH*2,H);
 const label=st.label||plain(st.prompt||st.say||'target');
 if(st.action==='type'){const inp=DOC.createElement('input');inp.type='text';inp.setAttribute('aria-label',label);inp.placeholder=WK.mode==='try'?'Type here':'';inp.setAttribute('autocomplete','off');inp.setAttribute('enterkeyhint','done');inp.onkeydown=e=>{if(e.key==='Enter'){check(inp.value);}};hot.appendChild(inp);
  const go=DOC.createElement('button');go.className='btn';go.textContent='Enter';go.onclick=()=>check(inp.value);instr.insertBefore(go,instr.children[1]);}
 else if(st.action==='select'){const field=findField(st.target.replace('field:',''));const sel=DOC.createElement('select');sel.setAttribute('aria-label',label);sel.innerHTML='<option value="">Choose…</option>'+((field&&field.options)||[]).map(o=>`<option>${esc(o)}</option>`).join('');sel.onchange=()=>check(sel.value);hot.appendChild(sel);}
 else{hot.type='button';hot.setAttribute('aria-label',label);hot.onclick=()=>check(true);}
 // decoy: clicking elsewhere on the screen counts as a miss
 const decoy=DOC.createElement('div');decoy.className='live';decoy.style.cssText='position:absolute;inset:0;cursor:pointer';decoy.onclick=()=>miss();overlay.appendChild(decoy);
 overlay.appendChild(hot);overlay.appendChild(instr);if(WK.mode==='try'&&WK.misses>=2){hot.classList.add('show');$('hintTxt').textContent=st.hint||'Look for the highlighted area.';}
 const focusEl=hot.querySelector('input,select')||hot;setTimeout(()=>{if(st.action==='type'||st.action==='select')focusEl.focus({preventScroll:true});else instr.querySelector('.msg').setAttribute('tabindex','-1');},30);
 live.textContent=`Step ${WK.i+1} of ${n}. ${plain(st.prompt||st.say||'')}`;
 function check(v){let ok=true;if(st.action==='type'){const want=String(st.value||'').trim().toLowerCase();const got=String(v||'').trim().toLowerCase();ok=st.accept==='any'?got.length>=(st.min||3):(got===want||(st.alts||[]).map(a=>a.toLowerCase()).includes(got));}
  if(st.action==='select'){ok=v===st.value;}if(ok)success(v);else miss();}
 function miss(){WK.misses++;if(WK.mode==='test'){if(WK.misses>=2){WK.results.push({id:st.id||('s'+WK.i),ok:false});Track.interaction((part.id+'-'+(st.id||WK.i)),'step','missed',false,part.objective);applyStep(st);WK.i++;WK.misses=0;drawTryScreen();showStep();live.textContent='Not correct. The step has been done for you.';return;}
   $('hintTxt').textContent='Not quite. One more go.';live.textContent='Not quite. One more go.';return;}
  $('hintTxt').textContent=WK.misses>=2?(st.hint||'Look for the highlighted area.'):'Not quite. Try again'+(st.hint?': '+st.hint:'.');live.textContent=$('hintTxt').textContent;if(WK.misses>=2)hot.classList.add('show');}
 function success(v){if(WK.mode==='test'){const ok=WK.misses===0;WK.results.push({id:st.id||('s'+WK.i),ok:ok});Track.interaction((part.id+'-'+(st.id||WK.i)),'step',String(v===true?'done':v).slice(0,250),ok,part.objective);}
  applyStep(st,v);WK.i++;WK.misses=0;drawTryScreen();live.textContent='Correct.';showStep();}}
function findField(id){const ui=WK.part.ui||S.ui||{};for(const k in (ui.views||{})){for(const b of (ui.views[k].blocks||[])){for(const f of (b.fields||[]))if(f.id===id)return f;}}return null;}
function applyStep(st,v){const s=WK.state;s.values=s.values||{};if(st.action==='type')s.values[st.target.replace('field:','')]=st.accept==='any'&&v&&v!==true?v:st.value;if(st.action==='select')s.values[st.target.replace('field:','')]=st.value;if(st.action==='check')s.values[st.target.replace('field:','')]=true;
 if(st.then)Object.keys(st.then).forEach(k=>{if(k==='values')Object.assign(s.values,st.then.values);else s[k]=st.then[k];});}
function finishTry(){const part=WK.part;clearOverlay();const p=panel();markDone(part.id+':'+WK.mode);
 if(WK.mode==='test'){const ok=WK.results.filter(r=>r.ok).length,n=WK.results.length;const sc=Math.round(ok/Math.max(1,n)*100);const pass=sc>=(part.passMark||80);Track.state.walk=Track.state.walk||{};Track.state.walk[part.id]=Math.max(Track.state.walk[part.id]||0,sc);Track.save();
  if(!PARTS.some(x=>x.kind==='assessment'))Track.score(sc,pass,!pass&&false);if(pass)markDone(part.id);
  p.innerHTML=`<p class="k">Test result</p>${ringHTML(sc,pass,(pass?'Well done':'Not yet'),`${ok} of ${n} steps right first time`)}<p>${pass?'You can do this task without help.':'Try it again with hints, then test yourself once more.'}</p>`;}
 else{markDone(part.id);p.innerHTML=`<p class="k">Practice complete</p><h2>You completed all ${part.steps.length} steps</h2><p>${esc(part.done||'Now test yourself without hints.')}</p>`;}
 const row=DOC.createElement('div');row.className='row';const b1=DOC.createElement('button');b1.className='btn';b1.textContent=WK.mode==='test'?'Test again':'Test yourself';b1.onclick=()=>startTry(part,'test',0);const b2=DOC.createElement('button');b2.className='btn sec';b2.textContent='All options';b2.onclick=()=>walkMenu(part);row.appendChild(b1);row.appendChild(b2);
 const nx=nextPart();if(nx>=0){const b3=DOC.createElement('button');b3.className='btn sec';b3.textContent='Next: '+(PARTS[nx].title||'');b3.onclick=()=>goPart(nx);row.appendChild(b3);}p.appendChild(row);focusFirst(p);}
/* ============================================================
   Assessment: bank, draw, score, pass mark, attempts,
   remediation routing, retry, certificate.
   ============================================================ */
const A={part:null,attempt:0,qs:[],i:0,answers:[],last:null,seen:[]};
function panel(wide){tall(!(WK&&(P.mode==='try'||P.mode==='test')&&WK.i<WK.part.steps.length));const p=DOC.createElement('div');p.className='panel live'+(wide?' wide':'');p.setAttribute('role','dialog');p.setAttribute('aria-modal','false');overlay.appendChild(p);return p;}
function ringHTML(score,pass,title,sub){const C=2*Math.PI*52;const off=C*(1-Math.max(0,Math.min(100,score))/100);return `<div class="score${pass?' pass':''}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-t" cx="60" cy="60" r="52"/><circle class="ring-v" cx="60" cy="60" r="52" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/><text class="ring-n" x="60" y="68" text-anchor="middle">${Math.round(score)}%</text></svg><div><h2>${esc(title)}</h2><p>${esc(sub||'')}</p></div></div>`;}
function focusFirst(p){setTimeout(()=>{const h=p.querySelector('h2');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}},40);}
function startAssessment(part,o){pause();P.mode='assess';P.F=null;setFilmControls(false);setAudio(null);poster.hidden=true;A.part=part;A.attempt=(Track.state.attempts||0);clearOverlay();backdrop('assess',(part.kicker||'Check your understanding').toUpperCase());
 if(o&&o.show==='results'){A.last=fakeResult(part,o.pass);return showResults(A.last);}if(o&&o.show==='cert')return showCert(fakeResult(part,true).score);
 if(Track.state.passed&&!(o&&o.retake)){const p=panel();p.innerHTML=`<p class="k">${esc(part.title||'Assessment')}</p><h2>You have already passed (best score ${Track.state.best||0}%)</h2>`;const row=DOC.createElement('div');row.className='row';const b=DOC.createElement('button');b.className='btn';b.textContent='Show certificate';b.onclick=()=>showCert(Track.state.best||0);const b2=DOC.createElement('button');b2.className='btn sec';b2.textContent='Take it again';b2.onclick=()=>startAssessment(part,{retake:1});row.appendChild(b);row.appendChild(b2);p.appendChild(row);focusFirst(p);return;}
 const max=part.attempts||3;const p=panel();const draw=Math.min(part.draw||part.bank.length,part.bank.length);
 p.innerHTML=`<p class="k">${esc(part.kicker||'Check your understanding')}</p><h2>${esc(part.title||'Assessment')}</h2><p>${esc(part.intro||'')}</p><div class="chips"><span class="chip">${draw} questions</span><span class="chip">Pass mark ${part.passMark||80}%</span><span class="chip">Up to ${max} attempts</span>${A.attempt?`<span class="chip">Attempts used: ${A.attempt}</span>`:''}</div>`;
 const row=DOC.createElement('div');row.className='row';const b=DOC.createElement('button');b.className='btn';b.textContent=A.attempt?'Start attempt '+(A.attempt+1):'Start';b.onclick=()=>beginAttempt();if(A.attempt>=max){b.disabled=true;p.insertAdjacentHTML('beforeend',`<p class="fb bad"><strong>All ${max} attempts used</strong>${esc(part.exhausted||'Your result has been recorded. Please speak to your team leader about next steps.')}</p>`);}row.appendChild(b);p.appendChild(row);focusFirst(p);}
function drawQuestions(part){const rng=seeded((Date.now()^(A.attempt*7919))>>>0);const draw=Math.min(part.draw||part.bank.length,part.bank.length);const objs=[...new Set(part.bank.map(q=>q.objective||'_'))];
 const by={};part.bank.forEach(q=>{(by[q.objective||'_']=by[q.objective||'_']||[]).push(q);});const pick=[];const seen=new Set(Track.state.seen||[]);
 objs.forEach(o=>{by[o]=shuffle(by[o],rng).sort((a,b)=>(seen.has(a.id)?1:0)-(seen.has(b.id)?1:0));});
 let k=0;while(pick.length<draw&&k<500){const o=objs[k%objs.length];const q=by[o].shift();if(q)pick.push(q);k++;}
 return (part.ordered?pick:shuffle(pick,rng)).map(q=>Object.assign({},q,{_opts:q.options?(q.fixedOrder||part.shuffleOptions===false?q.options.map((o,i)=>Object.assign({_i:i},o)):shuffle(q.options.map((o,i)=>Object.assign({_i:i},o)),rng)):null}));}
function beginAttempt(){A.qs=drawQuestions(A.part);A.i=0;A.answers=[];A.attempt++;Track.state.attempts=A.attempt;Track.state.seen=[...new Set([...(Track.state.seen||[]),...A.qs.map(q=>q.id)])].slice(-60);Track.save();showQuestion();}
function showQuestion(){clearOverlay();const part=A.part,q=A.qs[A.i];if(!q)return finishAttempt();const p=panel();const n=A.qs.length;
 p.innerHTML=`<p class="k">Question ${A.i+1} of ${n}${q.objectiveLabel?' · '+esc(q.objectiveLabel):''}</p><div class="qbar" aria-hidden="true"><i style="width:${(A.i/n*100).toFixed(1)}%"></i></div><h2>${esc(q.stem)}</h2>${q.context?`<p>${esc(q.context)}</p>`:''}`;
 const resp={val:null};let ui;
 if(q.type==='single'||q.type==='truefalse'||q.type==='multi'){const multi=q.type==='multi';if(q.type==='truefalse'&&!q._opts){q._opts=[{_i:0,text:'True',correct:q.answer===true,why:q.why},{_i:1,text:'False',correct:q.answer===false,why:q.why}];}
  if(multi)p.insertAdjacentHTML('beforeend',`<p><em>Choose all that apply.</em></p>`);ui=DOC.createElement('div');ui.className='opts';ui.setAttribute('role',multi?'group':'radiogroup');ui.setAttribute('aria-label','Answers');
  const sel=new Set();q._opts.forEach((o,i)=>{const b=DOC.createElement('button');b.type='button';b.className='opt'+(multi?'':' radio');b.setAttribute('role',multi?'checkbox':'radio');b.setAttribute('aria-checked','false');b.innerHTML=`<span class="mk" aria-hidden="true">${String.fromCharCode(65+i)}</span><span>${esc(o.text)}</span>`;
   b.onclick=()=>{if(b.disabled)return;if(multi){sel.has(i)?sel.delete(i):sel.add(i);}else{sel.clear();sel.add(i);}ui.querySelectorAll('.opt').forEach((x,j)=>x.setAttribute('aria-checked',sel.has(j)));resp.val=[...sel];sub.disabled=sel.size===0;};
   b.onkeydown=e=>{if(!multi&&(e.key==='ArrowDown'||e.key==='ArrowUp')){e.preventDefault();const bs=[...ui.querySelectorAll('.opt')];const j=(bs.indexOf(b)+(e.key==='ArrowDown'?1:bs.length-1))%bs.length;bs[j].focus();bs[j].click();}};ui.appendChild(b);});}
 else if(q.type==='order'){ui=DOC.createElement('div');const items=shuffle(q.items.map((t,i)=>({t:t,i:i})),Math.random);if(items.every((x,i)=>x.i===i)&&items.length>1)items.reverse();resp.val=items;
  const draw=()=>{ui.innerHTML='';resp.val.forEach((it,k)=>{const r=DOC.createElement('div');r.className='ord';r.innerHTML=`<span class="n">${k+1}</span><span class="t">${esc(it.t)}</span>`;const up=DOC.createElement('button');up.type='button';up.textContent='▲';up.setAttribute('aria-label','Move up: '+it.t);up.disabled=k===0;up.onclick=()=>{[resp.val[k-1],resp.val[k]]=[resp.val[k],resp.val[k-1]];draw();ui.querySelectorAll('.ord')[k-1].querySelector('button').focus();};
   const dn=DOC.createElement('button');dn.type='button';dn.textContent='▼';dn.setAttribute('aria-label','Move down: '+it.t);dn.disabled=k===resp.val.length-1;dn.onclick=()=>{[resp.val[k+1],resp.val[k]]=[resp.val[k],resp.val[k+1]];draw();ui.querySelectorAll('.ord')[k+1].querySelectorAll('button')[1].focus();};r.appendChild(up);r.appendChild(dn);ui.appendChild(r);});};draw();}
 else if(q.type==='match'){ui=DOC.createElement('div');ui.className='match';const rights=shuffle(q.pairs.map(p2=>p2[1]),Math.random);resp.val=q.pairs.map(()=>'' );
  q.pairs.forEach((p2,k)=>{const l=DOC.createElement('label');l.textContent=p2[0];l.htmlFor='m'+k;const s=DOC.createElement('select');s.id='m'+k;s.innerHTML='<option value="">Choose…</option>'+rights.map(r=>`<option>${esc(r)}</option>`).join('');s.onchange=()=>{resp.val[k]=s.value;sub.disabled=resp.val.some(v=>!v);};ui.appendChild(l);ui.appendChild(s);});}
 p.appendChild(ui);const fbx=DOC.createElement('div');fbx.setAttribute('aria-live','polite');p.appendChild(fbx);
 const row=DOC.createElement('div');row.className='row';const sub=DOC.createElement('button');sub.className='btn';sub.textContent='Submit';sub.disabled=!(q.type==='order');row.appendChild(sub);p.appendChild(row);focusFirst(p);
 sub.onclick=()=>{const r=mark(q,resp.val);A.answers.push(r);Track.interaction(q.id,q.type,r.resp,r.ok,q.objective);sub.remove();
  if(q.type==='single'||q.type==='truefalse'||q.type==='multi'){ui.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;const o=q._opts[j];if(o.correct)b.classList.add('right');else if(r.sel.includes(j))b.classList.add('wrong');});}
  if(q.type==='order'||q.type==='match')ui.querySelectorAll('button,select').forEach(b=>b.disabled=true);
  const immediate=(A.part.feedback||'immediate')==='immediate';
  if(immediate){const why=r.ok?(q.feedback&&q.feedback.correct)||r.why||'':(q.feedback&&q.feedback.incorrect)||r.why||'';fbx.innerHTML=`<div class="fb ${r.ok?'ok':'bad'}"><strong>${r.ok?'Correct':'Not quite'}</strong>${esc(why)}${!r.ok&&q.answerText?`<br><em>${esc(q.answerText)}</em>`:''}</div>`;}
  const nx=DOC.createElement('button');nx.className='btn';nx.textContent=A.i<A.qs.length-1?'Next question':'See my result';nx.onclick=()=>{A.i++;showQuestion();};row.appendChild(nx);nx.focus({preventScroll:true});};}
function mark(q,val){if(q.type==='single'||q.type==='truefalse'||q.type==='multi'){const sel=(val||[]).slice().sort();const right=q._opts.map((o,i)=>o.correct?i:-1).filter(i=>i>=0);const ok=sel.length===right.length&&sel.every((x,k)=>x===right.sort()[k]);
  const why=sel.length===1?(q._opts[sel[0]].why||q.why||''):(q.why||'');return{id:q.id,obj:q.objective,ok:ok,sel:sel,why:why,resp:sel.map(i=>String.fromCharCode(97+q._opts[i]._i)).join(','),pts:ok?(q.points||1):0,max:q.points||1};}
 if(q.type==='order'){const ok=val.every((it,k)=>it.i===k);return{id:q.id,obj:q.objective,ok:ok,why:q.why||'',resp:val.map(it=>String.fromCharCode(97+it.i)).join(','),pts:ok?(q.points||1):0,max:q.points||1};}
 if(q.type==='match'){const ok=q.pairs.every((p2,k)=>val[k]===p2[1]);return{id:q.id,obj:q.objective,ok:ok,why:q.why||'',resp:q.pairs.map((p2,k)=>(k+1)+'.'+String.fromCharCode(97+Math.max(0,q.pairs.findIndex(x=>x[1]===val[k])))).join(','),pts:ok?(q.points||1):0,max:q.points||1};}
 return{id:q.id,ok:false,pts:0,max:1};}
function finishAttempt(){const part=A.part;const pts=A.answers.reduce((a,r)=>a+r.pts,0),max=A.answers.reduce((a,r)=>a+r.max,0);const score=Math.round(pts/Math.max(1,max)*100);const pass=score>=(part.passMark||80);const final=!pass&&A.attempt>=(part.attempts||3);
 const byObj={};A.answers.forEach(r=>{const o=r.obj||'_';byObj[o]=byObj[o]||{ok:0,n:0};byObj[o].n++;if(r.ok)byObj[o].ok++;});
 Track.score(score,pass,final);if(pass)markDone(part.id);A.last={score:score,pass:pass,final:final,byObj:byObj,attempt:A.attempt};Track.state.lastByObj=byObj;Track.save();showResults(A.last);}
function fakeResult(part,pass){const objs=(part.objectives||[]).map(o=>o.id);if(!objs.length)objs.push('_');const n=Math.min(part.draw||part.bank.length,part.bank.length);const byObj={};objs.forEach(o=>byObj[o]={ok:0,n:0});
 for(let i=0;i<n;i++)byObj[objs[i%objs.length]].n++;const pm=part.passMark||80;const need=Math.ceil(pm/100*n-1e-9);const ok=pass?((n-1)/n*100>=pm?n-1:n):Math.max(0,need-1);
 let rem=ok;objs.slice().reverse().forEach(o=>{const t=Math.min(byObj[o].n,rem);byObj[o].ok=t;rem-=t;});objs.forEach(o=>{if(!byObj[o].n)delete byObj[o];});
 return{score:Math.round(ok/Math.max(1,n)*100),pass:!!pass,final:false,byObj:byObj,attempt:1};}
function objLabel(id){const o=(A.part.objectives||[]).find(x=>x.id===id);return o?o.text:id;}
function showResults(r){P.mode='assess';clearOverlay();setFilmControls(false);setAudio(null);hideFilm();backdrop('assess',(A.part.kicker||'Check your understanding').toUpperCase());poster.hidden=true;const part=A.part;const max=part.attempts||3;const p=panel(true);
 p.innerHTML=`<p class="k">Attempt ${r.attempt} of ${max}</p>${ringHTML(r.score,r.pass,r.pass?'You passed':'Not passed yet','Your score '+r.score+'% · pass mark '+(part.passMark||80)+'%')}<p>${r.pass?esc(part.passText||'Well done.'):(r.final?'You have used all your attempts.':'Review the topics below, then try again. You will get a fresh set of questions.')}</p>`;
 const objs=DOC.createElement('div');objs.className='objs';Object.keys(r.byObj).forEach(o=>{const v=r.byObj[o];const ok=v.ok===v.n;objs.insertAdjacentHTML('beforeend',`<span>${esc(objLabel(o))}</span><span class="st ${ok?'ok':'bad'}">${v.ok} of ${v.n}</span>`);});p.appendChild(objs);
 const row=DOC.createElement('div');row.className='row';
 if(r.pass){const b=DOC.createElement('button');b.className='btn';b.textContent='Get my certificate';b.onclick=()=>showCert(r.score);row.appendChild(b);}
 else{const weak=Object.keys(r.byObj).filter(o=>r.byObj[o].ok<r.byObj[o].n);(weak.length?weak:Object.keys(r.byObj)).forEach(o=>{const rem=(part.remediation||{})[o];if(!rem)return;const b=DOC.createElement('button');b.className='btn sec';b.textContent='Review: '+(rem.label||objLabel(o));b.onclick=()=>remediate(rem);row.appendChild(b);});
  if(!r.final){const b=DOC.createElement('button');b.className='btn';b.textContent='Try again';b.onclick=()=>{clearOverlay();beginAttempt();};row.appendChild(b);}
  else p.insertAdjacentHTML('beforeend',`<p class="fb bad"><strong>Next step</strong>${esc(part.exhausted||'Your result has been recorded. Please speak to your team leader about next steps.')}</p>`);}
 p.appendChild(row);focusFirst(p);live.textContent=(r.pass?'You passed with ':'Not passed yet: ')+r.score+' percent.';}
function remediate(rem){const pi=PARTS.findIndex(x=>x.id===rem.part);if(pi<0)return;const part=PARTS[pi];const src=part.kind==='walkthrough'?{id:part.id+':watch',title:part.title,scenes:part.watch,cues:part.cues,audio:part.audio}:part;
 const F=buildFilm(src);let t=0;if(rem.scene){const s=F.scenes.find(x=>(x.sc.id===rem.scene));if(s)t=s.start;}clearOverlay();P.mode='remediate';startFilm(part,src,t,true);P.remEnd=rem.until?((F.scenes.find(x=>x.sc.id===rem.until)||{}).start||F.total):null;
 const d=DOC.createElement('div');d.className='live back';const b=DOC.createElement('button');b.className='btn';b.textContent='Back to my result';b.onclick=()=>{pause();P.mode='assess';showResults(A.last);};d.appendChild(b);overlay.appendChild(d);
 const chk=()=>{if(P.mode!=='remediate')return;if(P.remEnd&&now()>=P.remEnd){pause();P.mode='assess';showResults(A.last);return;}requestAnimationFrame(chk);};requestAnimationFrame(chk);}
function showCert(score){clearOverlay();const part=A.part||PARTS.find(p=>p.kind==='assessment')||{};const p=panel(true);const nm=Track.learner()||Track.state.name||'';const d=new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
 p.innerHTML=`<div class="cert" id="cert"><div class="seal" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h10v6a5 5 0 0 1-10 0z"/><path d="M7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4M12 14v4M8 21h8M9.5 18h5v3h-5z"/></svg></div><p class="k">Certificate of completion</p><p>This is to confirm that</p><p class="big" id="certName">${esc(nm||'Your name')}</p><p>completed <strong>${esc(S.title)}</strong>${score?` with a score of <strong>${score}%</strong>`:''}</p><p>${esc(d)}</p>${S.certNote?`<p style="font-size:calc(var(--u)*17)">${esc(S.certNote)}</p>`:''}</div>`;
 const row=DOC.createElement('div');row.className='row';if(!Track.learner()){const lab=DOC.createElement('label');lab.textContent='Your name ';const inp=DOC.createElement('input');inp.type='text';inp.value=nm;inp.style.maxWidth='calc(var(--u)*420)';inp.style.width='100%';inp.oninput=()=>{$('certName').textContent=inp.value||'Your name';Track.state.name=inp.value;Track.save();};lab.appendChild(inp);row.appendChild(lab);}
 const pr=DOC.createElement('button');pr.className='btn';pr.textContent='Print or save as PDF';pr.onclick=()=>print();row.appendChild(pr);p.appendChild(row);focusFirst(p);}
/* ============================================================
   Branching scenario (conversation practice)
   ============================================================ */
const SN={part:null,node:null,score:0,max:0,path:[]};
function startScenario(part,o){pause();P.mode='scenario';P.F=null;setFilmControls(false);setAudio(null);poster.hidden=true;clearOverlay();hideFilm();SN.part=part;SN.score=0;SN.path=[];SN.max=part.maxScore||0;drawChatBackdrop([]);goNode(part.start,o&&o.step);}
function drawChatBackdrop(msgs){removeBackdrop();SN.lastMsgs=msgs;P.redraw=()=>drawChatBackdrop(SN.lastMsgs||[]);const g=el('g',{id:'bd'},svg);const s=Object.assign({surfaceName:'light'},surf('light'));bg(g,s,{plain:true});setStageBg(s.bg);const part=SN.part;
 const sh=PORTRAIT?100:66,top=PORTRAIT?36:34;card(g,M,top,W-M*2,sh,{fill:s.card,root:g,r:PORTRAIT?26:16});const ti=PORTRAIT?70:48;iconTile(g,part.channel==='chat'?'chat':'headset',M+(sh-ti)/2,top+(sh-ti)/2,ti,s);
 tx(g,M+sh+(PORTRAIT?8:6),top+sh/2+(PORTRAIT?12:9),part.callTitle||part.title||'Conversation',{size:PORTRAIT?32:24,wt:WB,fill:s.ink});
 const fs=PORTRAIT?34:24,lh=Math.round(fs*1.36),ar=PORTRAIT?30:22,pad=PORTRAIT?26:22,bwMax=PORTRAIT?W-M*2-ar*2-30:1000;let y=top+sh+(PORTRAIT?36:24);
 msgs.slice(PORTRAIT?-2:-2).forEach(m=>{const me=m.from==='agent';const ls=wrap(m.text,fs,400,bwMax-pad*2).slice(0,PORTRAIT?5:3);const nm=(m.name||'');const bw=Math.min(bwMax,Math.max(...ls.map(l=>tw(l,fs,400)),tw(nm,PORTRAIT?24:18,WB)+20)+pad*2);const h=ls.length*lh+pad*1.25+(nm?(PORTRAIT?36:30):0);
  const x=me?W-M-ar*2-14-bw:M+ar*2+14;avatar(g,nm||(me?'You':'Customer'),me?W-M-ar:M+ar,y+ar,ar,me?s.focus:(s.mark||tint(s.focus,.88)),me?(s.focusInk||'#fff'):(s.markInk||s.focus));
  card(g,x,y,bw,h,{fill:me?(s.bubble||s.focus):s.card,root:g,r:PORTRAIT?30:20,elev:me?0:1});let ty=y+pad+fs*0.82;if(nm){tx(g,x+pad,ty-fs*0.08,nm,{size:PORTRAIT?24:18,wt:WB,fill:me?(s.bubbleName||s.focus):s.muted});ty+=PORTRAIT?36:30;}
  ls.forEach((l,j)=>tx(g,x+pad,ty+j*lh,l,{size:fs,fill:me?(s.bubbleInk||'#fff'):s.ink}));y+=h+(PORTRAIT?28:18);});}
function goNode(id){const part=SN.part;const n=part.nodes[id];if(!n)return;SN.node=id;const hist=SN.path.flatMap(pp=>pp.msgs||[]);const msgs=hist.concat(n.say?[{from:n.from||'customer',name:n.name||part.customerName,text:n.say}]:[]);drawChatBackdrop(msgs);clearOverlay();
 tall(true);const p=DOC.createElement('div');p.className='panel live sheet';p.style.top='auto';p.style.bottom='calc(var(--u)*16)';p.style.transform='translateX(-50%)';p.style.width='calc(var(--u)*1360)';p.style.maxHeight='calc(var(--u)*430)';p.style.padding='calc(var(--u)*24) calc(var(--u)*36)';p.setAttribute('role','dialog');overlay.appendChild(p);
 if(n.end){const pc=SN.max?Math.round(SN.score/SN.max*100):100;markDone(part.id);Track.state.scen=Track.state.scen||{};Track.state.scen[part.id]=pc;Track.save();
  p.innerHTML=`<p class="k">Conversation complete</p><h2>${esc(n.title||'How it went')}</h2><p>${esc(n.text||'')}</p>${SN.max?`<p><strong>${SN.score} of ${SN.max} points</strong> for the choices you made.</p>`:''}`;
  const row=DOC.createElement('div');row.className='row';const b=DOC.createElement('button');b.className='btn';b.textContent='Try a different approach';b.onclick=()=>startScenario(part);row.appendChild(b);const nx=nextPart();if(nx>=0){const b2=DOC.createElement('button');b2.className='btn sec';b2.textContent='Next: '+(PARTS[nx].title||'');b2.onclick=()=>goPart(nx);row.appendChild(b2);}p.appendChild(row);focusFirst(p);return;}
 p.innerHTML=`<p class="k">${esc(n.prompt||'What do you say?')}</p><h2 class="sr">${esc((n.name||part.customerName||'Customer')+': “'+(n.say||'')+'”')}</h2>`;const ops=DOC.createElement('div');ops.className='opts';
 (n.choices||[]).forEach((c,i)=>{const b=DOC.createElement('button');b.type='button';b.className='opt';b.innerHTML=`<span class="mk" aria-hidden="true">${String.fromCharCode(65+i)}</span><span>${esc(c.text)}</span>`;b.onclick=()=>choose(c,i);ops.appendChild(b);});p.appendChild(ops);focusFirst(p);
 live.textContent=(n.name||part.customerName||'Customer')+' says: '+(n.say||'');
 function choose(c,i){SN.score+=(c.score||0);Track.interaction(part.id+'-'+id,'choice',String.fromCharCode(97+i),(c.score||0)>0,part.objective);ops.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(j===i)b.setAttribute('aria-pressed','true');});
  const fb=DOC.createElement('div');fb.className='fb '+((c.score||0)>0?'ok':'bad');fb.innerHTML=`<strong>${esc(c.verdict||((c.score||0)>0?'Good choice':'Think again'))}</strong>${esc(c.feedback||'')}`;fb.setAttribute('aria-live','polite');p.appendChild(fb);
  const row=DOC.createElement('div');row.className='row';const b=DOC.createElement('button');b.className='btn';b.textContent='Continue';b.onclick=()=>{SN.path.push({node:id,choice:i,msgs:(n.say?[{from:n.from||'customer',name:n.name||part.customerName,text:n.say}]:[]).concat([{from:'agent',name:part.agentName||'You',text:c.text}])});goNode(c.next);};row.appendChild(b);p.appendChild(row);b.focus({preventScroll:true});}}
/* ============================================================
   Start-up: header, footer, first part, capture and self-test
   ============================================================ */
function header(){$('title').textContent=S.title||'Lesson';$('kicker').textContent=S.kicker||'';if(!EMB)DOC.title=S.title||'Lesson';const L=TH.logo;if(L&&(L.svgChrome||L.svg)){const n=sanitise(L.svgChrome||L.svg);if(n){const s2=DOC.createElementNS(NS,'svg');s2.setAttribute('viewBox',n.getAttribute('viewBox')||'0 0 200 60');s2.setAttribute('role','img');s2.setAttribute('aria-label',L.alt||'Logo');[...n.childNodes].forEach(c=>s2.appendChild(DOC.importNode(c,true)));$('logo').appendChild(s2);}}
 const f=$('foot');const bits=[];if(S.credits)bits.push(esc(S.credits));bits.push('Tracking: '+esc(Track.mode==='browser'?'this browser only':(Track.mode==='app'?'this app':(Track.mode==='none'?'off':Track.mode)))+'.');if(S.narration&&S.narration.synthetic)bits.push('Narration uses a synthetic voice.');if(S.version)bits.push('Version '+esc(S.version)+(S.date?', '+esc(S.date):'')+'.');f.innerHTML=bits.join(' ');
 if(S.settings&&S.settings.review)$('bRef').hidden=false;$('bMusic').hidden=!PARTS.some(p=>p.kind==='film')||(S.settings&&S.settings.music===undefined&&false);$('bMusic').setAttribute('aria-pressed',P.music);$('bCC').setAttribute('aria-pressed',P.cc);$('bMotion').setAttribute('aria-pressed',reduceMotion);}
function restore(){const st=Track.state;if(st.parts)Object.keys(st.parts).forEach(k=>P.done[k]=true);if(st.passed)P.done[(PARTS.find(p=>p.kind==='assessment')||{}).id]=true;}
/* ============================================================
   Layout: orientation (landscape for laptops and tablets,
   portrait for phones held upright) and stage size
   ============================================================ */
function wantPortrait(vw,vh){const o=HP.get('orient')||OPT.orientation||(S.settings&&S.settings.orientation)||'auto';if(o==='portrait')return true;if(o==='landscape')return false;return vw<1000&&vh>vw*1.15;}
function setOrientation(p,quiet){p=!!p;if(p===PORTRAIT&&!quiet)return;PORTRAIT=p;W=p?900:1600;H=p?1600:900;M=p?64:120;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);APP.classList.toggle('portrait',PORTRAIT);
 Object.keys(filmCache).forEach(k=>{filmCache[k].layer.remove();delete filmCache[k];});['#bd','#tryL'].forEach(q=>{const n=svg.querySelector(q);if(n)n.remove();});lastScene=-1;lastCapIdx=-2;
 if(!quiet&&P.redraw){try{P.redraw();}catch(e){console.error(e);}}}
function fitStage(){const host=EMB?(OPT.host||APP):null;const fsEl=DOC.fullscreenElement;const fs=!!fsEl&&(fsEl===PLAYER||(host&&fsEl===host));
 const vw=fs?WIN.innerWidth:(host?host.clientWidth:WIN.innerWidth),vh=fs?WIN.innerHeight:(host?host.clientHeight:WIN.innerHeight);if(!vw||!vh)return;
 const bare=APP.classList.contains('bare');const phone=!bare&&(vw<700||vh<500);APP.classList.toggle('phone',phone);APP.classList.toggle('short',phone&&vh<500&&vw>vh);
 const p=wantPortrait(vw,vh);if(p!==PORTRAIT)setOrientation(p);
 const ar=PORTRAIT?9/16:16/9;const topH=$('top').offsetParent!==null?$('top').offsetHeight:0;const barH=$('bar').offsetParent!==null?$('bar').offsetHeight:0;
 let availH;if(bare)availH=vh;else if(fs)availH=vh-barH;else if(phone)availH=vh-topH-barH-(EMB?0:2);else if(EMB)availH=vh-topH-barH-24;else availH=Math.max(300,vh-topH-barH-72);
 const boxW=(bare||fs)?vw:(stageBox.clientWidth||vw);let w=Math.min(boxW,availH*ar);if(!phone&&!fs&&!bare&&!PORTRAIT&&w>=boxW*0.9)w=boxW;w=Math.max(120,Math.floor(w));stageWrap.style.width=w+'px';
 APP.style.setProperty('--u',(w/W).toFixed(5)+'px');APP.classList.toggle('compact',PORTRAIT||w<900);}
const ro=new ResizeObserver(()=>fitStage());ro.observe(EMB?(OPT.host||APP):APP);const onResize=()=>fitStage();WIN.addEventListener('resize',onResize);WIN.addEventListener('orientationchange',onResize);
const API={spec:S,P:P,goPart:goPart,renderFilm:(t)=>P.F&&renderFilm(P.F,t),Track:Track,A:A,SN:SN,WK:()=>WK,films:filmCache,buildFilm:buildFilm,mark:mark,drawQuestions:drawQuestions,setOrientation:setOrientation,fit:fitStage,emit:emit};
header();restore();buildTranscript();renderParts();fitStage();
(function boot(){if(CAPTURE&&APP.classList.contains('bare'))poster.hidden=true;const pi=Math.max(0,PARTS.findIndex(p=>p.id===(HP.get('part')||OPT.startPart)));
 if(HP.has('selftest'))return selftest();
 if(HP.has('autotest'))return autotest();
 if(CAPTURE){poster.hidden=true;const part=PARTS[pi];if(!part)return;P.part=pi;renderParts();
  if(HP.has('show')){const sh=HP.get('show');if(part.kind==='assessment'){if(sh==='q'){A.part=part;startAssessment(part,{});A.qs=drawQuestions(part);A.i=+(HP.get('q')||0);A.attempt=1;showQuestion();}else startAssessment(part,{show:sh,pass:HP.get('pass')==='1'});}
   else if(part.kind==='walkthrough'){if(sh==='menu')walkMenu(part);else{startTry(part,sh==='test'?'test':'try',+(HP.get('step')||0));for(let i=0;i<+(HP.get('step')||0);i++){applyStep(part.steps[i]);}drawTryScreen();showStep();if(HP.get('miss')==='2'){WK.misses=2;showStep();}}}
   else if(part.kind==='scenario'){startScenario(part);const steps=(HP.get('path')||'').split(',').filter(Boolean);steps.forEach(x=>{const n=part.nodes[SN.node];const c=n.choices[+x];SN.score+=(c.score||0);SN.path.push({node:SN.node,choice:+x,msgs:(n.say?[{from:n.from||'customer',name:n.name||part.customerName,text:n.say}]:[]).concat([{from:'agent',name:part.agentName||'You',text:c.text}])});goNode(c.next);});}}
  else{const src=part.kind==='walkthrough'?{id:part.id+':watch',title:part.title,scenes:part.watch||[],cues:part.cues||[],audio:part.audio}:part;P.mode=part.kind==='walkthrough'?'watch':'film';startFilm(part,src,+(HP.get('t')||0),false);poster.hidden=true;}
  return;}
 goPart(pi);})();
function answerFor(q,right){if(!q._opts&&(q.type==='truefalse'))q._opts=[{_i:0,text:'True',correct:q.answer===true},{_i:1,text:'False',correct:q.answer===false}];
 if(q.type==='order')return mark(q,right?q.items.map((t,i)=>({t:t,i:i})):q.items.map((t,i)=>({t:t,i:i})).reverse());
 if(q.type==='match')return mark(q,right?q.pairs.map(p2=>p2[1]):q.pairs.map(()=>'x'));
 if(right)return mark(q,q._opts.map((o,i)=>o.correct?i:-1).filter(i=>i>=0));return mark(q,[Math.max(0,q._opts.findIndex(o=>!o.correct))]);}
function autotest(){const log=[];const part=PARTS.find(p=>p.kind==='assessment');PARTS.filter(p=>p.kind!=='assessment').forEach(p=>markDone(p.id));
 if(part){A.part=part;A.attempt=0;Track.state.attempts=0;Track.state.passed=false;[false,true].forEach(right=>{beginAttempt();A.qs.forEach(q=>{const r=answerFor(q,right);A.answers.push(r);Track.interaction(q.id,q.type,r.resp,r.ok,q.objective);});finishAttempt();log.push({attempt:A.attempt,score:A.last.score,pass:A.last.pass});});}
 Track.finish();const pre=DOC.createElement('pre');pre.id='autotest';pre.textContent=JSON.stringify({tracking:Track.mode,attempts:log});DOC.body.appendChild(pre);DOC.title='AUTOTEST DONE';}
function selftest(){const out={ok:true,errors:[],parts:[]};const errs=[];const oe=console.error;console.error=(...a)=>{errs.push(a.map(String).join(' '));oe.apply(console,a);};
 try{PARTS.forEach((part,pi)=>{const r={id:part.id,kind:part.kind};try{
  if(part.kind==='film'||part.kind==='walkthrough'){const src=part.kind==='walkthrough'?{id:part.id+':watch',title:part.title,scenes:part.watch||[],cues:part.cues||[]}:part;const F=buildFilm(src);P.F=F;F.layer.setAttribute('display','inline');let caps=0;for(let k=0;k<=40;k++){const t=F.total*k/40;renderFilm(F,t);if(capEl.textContent)caps++;}r.total=+F.total.toFixed(2);r.scenes=F.scenes.length;r.captionFrames=caps;r.cues=(src.cues||[]).length;F.layer.setAttribute('display','none');}
  if(part.kind==='walkthrough'){['try','test'].forEach(m=>{startTry(part,m,0);let guard=0;while(WK.i<part.steps.length&&guard++<200){const st=part.steps[WK.i];if(!WK.anch[st.target]){r.missingTarget=(r.missingTarget||[]).concat(st.target);applyStep(st);WK.i++;drawTryScreen();continue;}applyStep(st,st.value||true);WK.i++;drawTryScreen();}r[m]='ok';});}
  if(part.kind==='assessment'){A.part=part;const qs=drawQuestions(part);r.drawn=qs.length;r.objectivesCovered=[...new Set(qs.map(q=>q.objective))].length;
   const wrong=qs.map(q=>answerFor(q,false));const right=qs.map(q=>answerFor(q,true));
   r.bank=part.bank.length;r.bankCheck=part.bank.map(q=>{const qq=Object.assign({},q,{_opts:q.options?q.options.map((o,i)=>Object.assign({_i:i},o)):null});return answerFor(qq,true).ok?'':q.id;}).filter(Boolean);
   r.allWrongScore=wrong.filter(x=>x.ok).length;r.allRightScore=right.filter(x=>x.ok).length+'/'+right.length;r.remediationTargets=Object.keys(part.remediation||{}).map(k=>{const rem=part.remediation[k];const tp=PARTS.find(x=>x.id===rem.part);if(!tp)return k+':missing part';const src=tp.kind==='walkthrough'?{scenes:tp.watch||[]}:tp;return k+':'+(rem.scene?((src.scenes||[]).some(s=>s.id===rem.scene)?'ok':'missing scene '+rem.scene):'ok');});}
  if(part.kind==='scenario'){SN.part=part;let node=part.start,steps=0,best=0;const seen=new Set();while(node&&!part.nodes[node].end&&steps<50){const n=part.nodes[node];if(!n){r.badNode=node;break;}const c=(n.choices||[]).slice().sort((a,b)=>(b.score||0)-(a.score||0))[0];if(!c){r.deadEnd=node;break;}best+=(c.score||0);seen.add(node);node=c.next;steps++;}r.bestPath=steps;r.bestScore=best;r.reachesEnd=!!(part.nodes[node]&&part.nodes[node].end);
   const all=Object.keys(part.nodes);r.unreachable=all.filter(k=>k!==part.start&&!all.some(j=>(part.nodes[j].choices||[]).some(c=>c.next===k)));r.brokenLinks=all.flatMap(j=>(part.nodes[j].choices||[]).filter(c=>!part.nodes[c.next]).map(c=>j+'->'+c.next));}
 }catch(e){r.error=String(e&&e.stack||e);out.ok=false;}out.parts.push(r);});}catch(e){out.ok=false;out.errors.push(String(e));}
 try{out.layout=layoutAudit();}catch(e){out.layoutError=String(e&&e.stack||e);}
 out.errors=out.errors.concat(errs);if(errs.length)out.ok=false;out.tracking=Track.mode;out.engine='3';const pre=DOC.createElement('pre');pre.id='selftest';pre.textContent=JSON.stringify(out);DOC.body.appendChild(pre);DOC.title='SELFTEST '+(out.ok?'PASS':'FAIL');}
function layoutAudit(){const issues=[];const was=PORTRAIT;const keep=P.redraw;P.redraw=null;const add=(o,part,x,si,issue,text,extra)=>issues.push(Object.assign({o:o,part:part.id,scene:x.sc.id||(si+1),kind:x.sc.kind||'',issue:issue,text:text},extra||{}));
 [false,true].forEach(p=>{setOrientation(p,true);PARTS.forEach(part=>{if(part.kind!=='film'&&part.kind!=='walkthrough')return;const src=part.kind==='walkthrough'?{id:part.id+':watch',title:part.title,scenes:part.watch||[],cues:part.cues||[]}:part;
  const F=buildFilm(src);F.layer.setAttribute('display','inline');const o=p?'portrait':'landscape';
  F.scenes.forEach((x,si)=>{const t=x.start+Math.max(0.05,x.dur-0.08);renderFilm(F,t);const sb=svg.getBoundingClientRect();if(!sb.width)return;const kx=W/sb.width,ky=H/sb.height;const kind=x.sc.kind||'';if(kind==='screen')return;
   const vis=e=>{let n=e;while(n&&n!==x.g){if(n.getAttribute&&(n.getAttribute('opacity')==='0'||n.getAttribute('display')==='none'))return false;n=n.parentNode;}return true;};
   const inClip=(e,b)=>{const c=e.closest('[clip-path]');if(!c)return true;const id=(c.getAttribute('clip-path').match(/#([^)]+)/)||[])[1];const cp=id&&svg.querySelector('#'+CSS.escape(id));const r=cp&&cp.querySelector('rect');if(!r)return true;const rr=r.getBoundingClientRect();const cy0=(rr.top-sb.top)*ky,cy1=(rr.bottom-sb.top)*ky;return b.y+b.h>cy0+2&&b.y<cy1-2;};
   const boxes=[...x.g.querySelectorAll('text')].filter(e=>e.textContent.trim()&&vis(e)).map(e=>{const r=e.getBoundingClientRect();const b={x:(r.left-sb.left)*kx,y:(r.top-sb.top)*ky,w:r.width*kx,h:r.height*ky,t:e.textContent.trim().slice(0,48)};let lb=null;try{lb=e.getBBox();}catch(err){}b.fs=lb&&lb.height?(+e.getAttribute('font-size')||24)*(b.h/lb.height):b.h/1.3;b.ok=inClip(e,b);return b;}).filter(b=>b.w>0&&b.h>0&&b.ok);
   boxes.forEach(b=>{if(b.x<-3||b.y<-3||b.x+b.w>W+3||b.y+b.h>H+3)add(o,part,x,si,'off-screen',b.t);else if(b.y+b.h>H-(p?205:122)&&kind!=='custom')add(o,part,x,si,'caption-zone',b.t);
    const px=b.fs*(p?390/900:1280/1600);if(px<(p?11.5:10.5))add(o,part,x,si,'small-text',b.t,{px:+px.toFixed(1)});});
   for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const a=boxes[i],b=boxes[j];const ix=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),iy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);if(ix>3&&iy>3&&ix*iy>0.3*Math.min(a.w*a.h,b.w*b.h))add(o,part,x,si,'overlap',a.t+' | '+b.t);}});
  F.layer.setAttribute('display','none');});});
 setOrientation(was,true);P.redraw=keep;if(P.F)hideFilm();return issues;}
emit('ready',{mode:EMB?'app':'page',tracking:Track.mode});
return{destroy(){try{pause();music.stop();Track.finish();}catch(e){}ro.disconnect();WIN.removeEventListener('resize',onResize);WIN.removeEventListener('orientationchange',onResize);KT.removeEventListener('keydown',onKey);DOC.removeEventListener('fullscreenchange',onFS);APP.removeEventListener('click',closeMenu);if(!EMB)WIN.removeEventListener('message',onHostMsg);if(EMB)ROOT.innerHTML='';},
 play:()=>play(),pause:()=>pause(),goPart:(id)=>{const i=PARTS.findIndex(p=>p.id===id);if(i>=0)goPart(i);},debug:API};
}
export function mountLesson(host, spec, options) {
  if (!host) throw new Error('mountLesson: a host element is required');
  if (!spec || !Array.isArray(spec.parts)) throw new Error('mountLesson: spec is not a content designer player spec (.player.json)');
  const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
  root.innerHTML = '<style>:host{display:block;position:relative;width:100%;height:100%;overflow:hidden;contain:content}' + CD_CSS + '</style>' + CD_MARKUP;
  return CDMount(root, spec, Object.assign({ tracking: 'host' }, options || {}, { embedded: true, host: host }));
}
export const PLAYER_VERSION = "3.0.0";
