export const APP_HTML = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#0a1020"><meta name="description" content="NEXUS NexusTrade - sandbox market and trading platform"><link rel="icon" href="/favicon.svg"><link rel="manifest" href="/manifest.webmanifest"><title>NexusTrade | NEXUS</title>
<style>
:root{color-scheme:dark;--bg:#080e1b;--panel:#101a2d;--panel2:#15223a;--line:#24334d;--text:#eef4ff;--muted:#91a2bc;--gold:#f6b94d;--green:#35d6a0;--red:#ff6d7a;--blue:#72a9ff}*{box-sizing:border-box}body{margin:0;background:radial-gradient(circle at 70% -10%,#1d3155 0,transparent 32%),var(--bg);color:var(--text);font:15px/1.45 Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,sans-serif;padding-bottom:88px}button,input,select{font:inherit}button{cursor:pointer;border:0;border-radius:12px;padding:12px 15px;background:var(--gold);color:#1a1b20;font-weight:800}button.secondary{background:#202e47;color:var(--text);border:1px solid var(--line)}button.ghost{background:transparent;border:1px solid var(--line);color:var(--muted)}button.danger{background:#542633;color:#ffdce0}button:disabled{opacity:.45;cursor:not-allowed}input,select{width:100%;background:#091322;border:1px solid var(--line);border-radius:11px;color:var(--text);padding:12px;outline:none}input:focus,select:focus{border-color:var(--gold)}label{display:block;color:var(--muted);font-size:12px;margin:9px 0 5px}.wrap{width:min(1180px,100%);margin:auto;padding:0 18px}.top{position:sticky;top:0;z-index:5;background:#0a1020eF;border-bottom:1px solid #22304a;backdrop-filter:blur(18px)}.topin{height:68px;display:flex;align-items:center;justify-content:space-between;gap:14px}.brand{display:flex;align-items:center;gap:10px;font-weight:900;letter-spacing:.12em}.brandmark{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(145deg,#ffcd71,#d98a1a);color:#162033;font-size:20px}.brand small{display:block;color:var(--muted);font-size:10px;letter-spacing:.22em}.status{font-size:11px;padding:6px 9px;border-radius:999px;background:#4c3b1b;color:#ffd88d}.main{padding-top:22px}.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:15px}.card{background:linear-gradient(145deg,#142039,#0f192c);border:1px solid var(--line);border-radius:19px;padding:18px;box-shadow:0 12px 35px #0003}.span12{grid-column:span 12}.span8{grid-column:span 8}.span7{grid-column:span 7}.span6{grid-column:span 6}.span5{grid-column:span 5}.span4{grid-column:span 4}.kicker{color:var(--gold);font-size:11px;font-weight:900;letter-spacing:.16em}.title{font-size:clamp(26px,4vw,42px);line-height:1.1;margin:7px 0 10px;font-weight:900}.muted{color:var(--muted)}.tiny{font-size:11px;color:var(--muted)}.balance{font-size:clamp(30px,5vw,48px);font-weight:900;letter-spacing:-.04em;margin:5px 0}.row{display:flex;align-items:center;gap:10px}.between{justify-content:space-between}.wraprow{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pill{border:1px solid var(--line);background:#0c1729;color:#bdcbe0;border-radius:999px;padding:6px 10px;font-size:11px}.market{display:grid;grid-template-columns:1fr auto;gap:3px 10px;padding:13px 0;border-bottom:1px solid #26344a}.market:last-child{border:0}.up{color:var(--green)}.down{color:var(--red)}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.actions>*{flex:1}.tabs{display:flex;gap:8px;overflow:auto;margin:10px 0 16px}.tabs button{white-space:nowrap}.tabs button.active{background:var(--gold)}.formgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px}.amountbox{display:flex;gap:8px;align-items:stretch}.amountbox button{min-width:44px;padding:8px}.presets{display:flex;gap:7px;flex-wrap:wrap;margin-top:8px}.presets button{padding:7px 10px;font-size:12px}.sidebtn{flex:1;font-size:16px;padding:15px}.sidebtn.long{background:#166447;color:#c8ffe9}.sidebtn.short{background:#672d3a;color:#ffe2e5}.chart{height:190px;width:100%;background:linear-gradient(180deg,#182c49,#0d1729);border-radius:13px;border:1px solid #293a55}.bookrow{display:flex;justify-content:space-between;font-size:12px;padding:5px 0;border-bottom:1px solid #1e2c43}.bookline{height:5px;border-radius:9px;background:#284c46;margin-top:3px}.bookline.ask{background:#67333d}.listrow{padding:12px 0;border-bottom:1px solid #24334a}.listrow:last-child{border:0}.auth{width:min(470px,100%);max-width:470px;margin:clamp(20px,7vh,64px) auto}.auth-screen{padding-bottom:24px}.auth .notice{line-height:1.5}.overflow-x-auto{max-width:100%;overflow-x:auto;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}.overflow-x-auto table{display:table}.listrow{overflow-wrap:anywhere;min-width:0}.admin-tabs{scrollbar-width:thin;-webkit-overflow-scrolling:touch}.admin-tabs button{flex:0 0 auto}.notice{background:#2d291b;border:1px solid #63502a;color:#ffe2a2;border-radius:13px;padding:12px;font-size:12px;margin:12px 0}.toast{position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:20;max-width:90vw;background:#1a2942;border:1px solid #4c6487;color:#fff;border-radius:12px;padding:12px 16px;box-shadow:0 8px 30px #0008}.bottom{position:fixed;z-index:8;bottom:0;left:0;right:0;background:#0a1020f5;border-top:1px solid #283853;backdrop-filter:blur(16px);padding:8px 8px calc(8px + env(safe-area-inset-bottom));display:none}.bottomin{display:grid;grid-template-columns:repeat(4,1fr);max-width:650px;margin:auto}.navbtn{background:transparent;color:#91a2bc;padding:8px 2px;border-radius:12px;font-size:11px}.navbtn b{display:block;font-size:18px;margin-bottom:2px}.navbtn.active{color:var(--gold);background:#263047}.hidden{display:none!important}.empty{text-align:center;padding:25px;color:var(--muted)}table{width:100%;border-collapse:collapse;font-size:12px}td,th{text-align:left;padding:9px 6px;border-bottom:1px solid #26344a}th{color:var(--muted)}.tag{font-size:10px;padding:4px 7px;border-radius:20px;background:#26354e;color:#d6e3f8}
@media(max-width:760px){.wrap{padding:0 13px}.topin{height:58px}.grid{gap:11px}.span8,.span7,.span6,.span5,.span4{grid-column:span 12}.card{padding:15px;border-radius:16px}.bottom{display:block}.main{padding-top:16px}.chart{height:165px}.title{font-size:29px}.top .pill{display:none}.formgrid{grid-template-columns:1fr}.span6.mobilehalf{grid-column:span 6}}

.nx-home{display:flex;flex-direction:column;gap:16px;max-width:720px;margin:0 auto;padding-bottom:20px}
.nx-home-header{height:64px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:2px 3px 12px;border-bottom:1px solid rgba(134,164,144,.2)}
.nx-home-brand{display:flex;align-items:center;gap:11px}
.nx-home-logo{width:42px;height:42px;display:grid;place-items:center;border:1px solid rgba(215,179,91,.32);border-radius:50%;background:radial-gradient(circle,#286c49,#102a1c 70%);color:#e5c76f;font-size:20px;font-weight:900}
.nx-home-brand>span:last-child{display:flex;flex-direction:column;gap:3px}
.nx-home-brand b{font-size:14px;letter-spacing:.03em}
.nx-home-brand b i{color:#efc65f;font-style:normal}
.nx-home-brand small{font-size:11px;color:#9aaa9d}
.nx-home-notification{position:relative;width:40px;height:40px;padding:0;border:1px solid rgba(137,164,145,.26);border-radius:50%;background:#0d1b12;color:#c8d7cc;font-size:21px}
.nx-home-notification i{position:absolute;top:5px;right:5px;width:8px;height:8px;border-radius:50%;background:#ef3b50}
.nx-home-portfolio{position:relative;overflow:hidden;padding:20px;border:1px solid rgba(79,157,107,.42);border-radius:23px;background:radial-gradient(ellipse at 84% 15%,rgba(63,151,91,.34),transparent 48%),linear-gradient(138deg,#12462d,#0a2518);box-shadow:0 13px 32px rgba(0,0,0,.2)}
.nx-home-eyebrow{font-size:9px;color:#dfc46f;font-weight:900;letter-spacing:.17em}
.nx-home-portfolio>small{display:block;margin-top:17px;color:#a9c2b0;font-size:11px}
.nx-home-portfolio>strong{display:block;margin-top:5px;color:#fff;font-size:clamp(25px,7vw,34px);font-variant-numeric:tabular-nums;letter-spacing:-.035em}
.nx-home-balances{display:flex;flex-wrap:wrap;gap:20px;margin-top:16px;color:#9ab4a2;font-size:11px}
.nx-home-balances b{margin-left:6px;color:#e9c76b}
.nx-home-status{display:flex;align-items:center;gap:7px;margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1);color:#8da997;font-size:9px;letter-spacing:.12em;font-weight:800}
.nx-home-status i{width:7px;height:7px;border-radius:50%;background:#20d998;box-shadow:0 0 8px #20d998}
.nx-home-section{display:flex;flex-direction:column;gap:10px}
.nx-home-section-title{display:flex;align-items:center;justify-content:space-between;gap:10px}
.nx-home-section-title b{font-size:14px}
.nx-home-section-title small{font-size:10px;color:#83968a;text-align:right}
.nx-home-actions{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.nx-home-actions button{min-width:0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:11px 3px;border:1px solid rgba(130,162,139,.19);border-radius:15px;background:#0e1d13;color:#eaf3ec}
.nx-home-actions i{width:36px;height:36px;display:grid;place-items:center;border-radius:12px;background:rgba(199,157,53,.13);border:1px solid rgba(199,157,53,.22);color:#e5be57;font-size:21px;font-style:normal}
.nx-home-actions b{font-size:10px}
.nx-home-actions small{font-size:8px;color:#829489}
.nx-home-start-trade{width:100%;display:flex;align-items:center;gap:12px;padding:13px 14px;border:1px solid rgba(139,159,144,.18);border-radius:16px;background:linear-gradient(100deg,#102319,#0b170f);color:#edf5ef;text-align:left}
.nx-home-start-trade>span:first-child{width:39px;height:39px;display:grid;place-items:center;border-radius:12px;background:rgba(198,157,54,.14);color:#eac85e;font-size:22px}
.nx-home-start-trade>span:nth-child(2){display:flex;flex:1;flex-direction:column;gap:4px}
.nx-home-start-trade b{font-size:12px}
.nx-home-start-trade small{font-size:10px;color:#d9b84c}
.nx-home-start-trade>strong{color:#91a79a;font-size:23px}
.nx-home-banner{position:relative;min-height:126px;overflow:hidden;display:flex;align-items:center;padding:17px 18px;border:1px solid rgba(123,148,129,.17);border-radius:18px;background:radial-gradient(circle at 92% 75%,rgba(21,115,74,.4),transparent 42%),linear-gradient(110deg,#090f0b,#14231a 65%,#08170e)}
.nx-home-banner>div{position:relative;z-index:1;max-width:78%}
.nx-home-banner b{font-size:17px;line-height:1.08;letter-spacing:.05em}
.nx-home-banner p{margin:7px 0 0;color:#9eaea2;font-size:9px;line-height:1.45}
.nx-home-banner>span{position:absolute;right:11%;bottom:21px;color:#e2bd56;font-size:39px}
.nx-home-banner>i{position:absolute;right:8%;bottom:-40px;width:120px;height:120px;border:10px solid rgba(27,130,80,.2);transform:rotate(45deg)}
.nx-home-ticker{overflow:hidden;padding:9px 0;border-top:1px solid rgba(119,153,130,.16);border-bottom:1px solid rgba(119,153,130,.16);background:#08130c}
.nx-home-ticker>small{display:block;padding:0 3px 7px;color:#84978b;font-size:8px;letter-spacing:.15em;font-weight:800}
.nx-ticker-viewport{overflow:hidden;white-space:nowrap}
.nx-ticker-track{display:inline-flex;gap:27px;min-width:max-content;animation:nx-market-scroll 35s linear infinite;color:#d5e1d8;font-size:10px}
.nx-ticker-item em{font-style:normal}
@keyframes nx-market-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.nx-market-list{border-top:1px solid rgba(119,153,130,.15)}
.nx-market-row{display:flex;align-items:center;gap:10px;min-height:88px;padding:11px 2px;border-bottom:1px solid rgba(119,153,130,.14)}.nx-market-row.is-tradable{width:100%;border-left:0;border-right:0;border-top:0;border-radius:0;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
.nx-token{width:44px;height:44px;flex:0 0 44px;display:grid;place-items:center;border-radius:50%;background:rgba(183,48,60,.18);color:#f17880;font-size:11px;font-weight:900}
.nx-token.is-usdt{background:rgba(5,156,112,.16);color:#20d69f}
.nx-market-name{display:flex;flex:1;min-width:0;flex-direction:column;gap:4px}
.nx-market-name b{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nx-market-name small{font-size:9px;color:#88998d}
.nx-market-spark{width:48px;flex:0 0 48px;height:22px}
.nx-market-price{width:92px;flex:0 0 92px;display:flex;flex-direction:column;align-items:flex-end;gap:3px;font-variant-numeric:tabular-nums}
.nx-market-price b{font-size:12px}
.nx-market-price small{font-size:10px}
.nx-market-arrow{color:#899b8f;font-size:20px}
@media(max-width:390px){.nx-home-actions{gap:5px}.nx-home-actions small{font-size:7px}.nx-market-row{gap:7px}.nx-token{width:38px;height:38px;flex-basis:38px}.nx-market-price{width:82px;flex-basis:82px}.nx-market-spark{width:39px;flex-basis:39px}}

.nx-profile{gap:14px}
.nx-profile-hero{padding:19px;border:1px solid rgba(67,154,104,.38);border-radius:22px;background:linear-gradient(138deg,#10422b,#092419)}
.nx-profile-account{display:flex;align-items:center;gap:13px}
.nx-profile-account>div{display:flex;flex:1;min-width:0;flex-direction:column;gap:6px}
.nx-profile-account small{color:#9dbba8;font-size:9px;letter-spacing:.16em}
.nx-profile-logo{width:42px;height:42px;display:grid;place-items:center;border:1px solid rgba(215,179,91,.32);border-radius:50%;background:#153d29;color:#e5c76f;font-weight:900;font-size:20px}
.nx-account-id{display:flex;align-items:center;gap:9px}
.nx-account-id b{font-size:17px}
.nx-account-id button{width:30px;height:30px;padding:0;border:1px solid rgba(132,181,149,.2);border-radius:9px;background:rgba(210,230,216,.08);color:#dbe9df}
.nx-verified{width:max-content;border-radius:18px;background:rgba(32,183,127,.16);padding:5px 9px;color:#74dcae;font-size:8px;font-weight:900}
.nx-profile-total{position:relative;margin-top:18px;padding-top:14px;border-top:1px solid rgba(255,255,255,.1)}
.nx-profile-total small{display:block;color:#a3bba9;font-size:11px}
.nx-profile-total>b{display:block;margin-top:5px;font-size:clamp(25px,7vw,33px)}
.nx-profile-total>span{display:block;margin-top:5px;color:#9bb4a4;font-size:10px}
.nx-profile-panel,.nx-menu-panel{overflow:hidden;border:1px solid rgba(123,157,133,.18);border-radius:18px;background:#0c1e13}
.nx-profile-panel{padding:14px}
.nx-panel-heading{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.nx-panel-heading>span:nth-child(2){display:flex;flex:1;flex-direction:column;gap:3px}
.nx-panel-heading b{font-size:13px}
.nx-panel-heading small{color:#819487;font-size:9px}
.nx-panel-icon{width:35px;height:35px;display:grid;place-items:center;border-radius:12px;background:rgba(34,191,143,.1);color:#26d59d;font-size:17px}
.nx-status{width:max-content;padding:5px 9px;border-radius:20px;font-size:8px;font-weight:900}
.nx-status.settled{background:rgba(26,189,136,.14);color:#22d09a}
.nx-status.pending{background:rgba(212,166,64,.15);color:#e6bb5e}
.nx-profile-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 0;border-top:1px solid rgba(128,160,137,.13);font-size:11px}
.nx-profile-row>span{color:#879b8d}
.nx-profile-row>b{font-size:11px}
.nx-account-value{display:flex;align-items:center;gap:8px}
.nx-account-value b{font-size:11px}
.nx-account-value button{padding:0;border:0;background:transparent;color:#97ac9d;font-size:16px}
.nx-account-note{margin-top:8px;padding:11px;border:1px solid rgba(191,146,49,.23);border-radius:13px;background:rgba(156,114,24,.08);color:#a9b8ac;font-size:9px;line-height:1.5}
.nx-empty-account{display:flex;flex-direction:column;align-items:center;gap:8px;padding:18px 8px;text-align:center}
.nx-empty-account b{font-size:11px}
.nx-empty-account small{max-width:250px;color:#87998d;font-size:9px;line-height:1.5}
.nx-empty-account button{padding:8px 14px;border:1px solid rgba(31,193,143,.25);border-radius:11px;background:rgba(31,193,143,.08);color:#29d4a0;font-size:10px}
.nx-profile-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.nx-profile-actions button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 4px;border:1px solid rgba(127,162,139,.18);border-radius:14px;background:#10241a;color:#eff5ef;font-size:10px}
.nx-profile-actions i{font-size:21px;color:#20d1a0;font-style:normal}
.nx-profile-actions button:nth-child(2) i{color:#e6be4f}
.nx-profile-actions button:nth-child(3) i{color:#5bc6d2}
.nx-menu-panel{padding:0}
.nx-menu-heading{display:flex;flex-direction:column;gap:3px;padding:13px 15px;border-bottom:1px solid rgba(128,160,137,.13)}
.nx-menu-heading b{font-size:13px}
.nx-menu-heading small{font-size:9px;color:#84988b}
.nx-menu-panel>button{display:flex;align-items:center;gap:11px;width:100%;padding:11px 15px;border:0;border-bottom:1px solid rgba(128,160,137,.11);background:transparent;color:#e7f1e9;text-align:left}
.nx-menu-panel>button>span:first-child{width:34px;height:34px;display:grid;place-items:center;border-radius:11px;background:#0d1b12;color:#aabaae;font-size:17px}
.nx-menu-panel>button>span:nth-child(2){display:flex;flex:1;flex-direction:column;gap:3px}
.nx-menu-panel>button b{font-size:10px}
.nx-menu-panel>button small{color:#819487;font-size:8px}
.nx-menu-panel>button>i{color:#829588;font-size:18px;font-style:normal}
.nx-security{display:flex;align-items:flex-start;gap:11px;padding:13px;border:1px solid rgba(31,177,119,.22);border-radius:16px;background:rgba(20,107,69,.08)}
.nx-security>span{width:33px;height:33px;display:grid;place-items:center;border-radius:10px;background:rgba(30,191,140,.11);color:#26d39d;font-size:19px}
.nx-security>div{display:flex;flex:1;flex-direction:column;gap:4px}
.nx-security b{font-size:11px}
.nx-security small{color:#899f8e;font-size:9px;line-height:1.5}
.nx-logout{width:100%;padding:12px;border:1px solid rgba(226,70,80,.22);border-radius:14px;background:rgba(132,32,41,.09);color:#e76671;font-size:11px}
.nx-trade-modal-backdrop{position:fixed;z-index:120;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(0,0,0,.76);backdrop-filter:blur(8px)}.nx-trade-modal{width:min(100%,390px);border:1px solid rgba(125,165,137,.22);border-radius:22px;background:linear-gradient(145deg,#10241a,#08140d);padding:20px;color:#edf5ee;box-shadow:0 25px 80px rgba(0,0,0,.55)}.nx-trade-modal h3{margin:0;text-align:center;font-size:17px}.nx-trade-modal-symbol{margin:8px 0 15px;text-align:center;color:#e2c16a;font-size:12px;font-weight:800}.nx-trade-modal-details{display:flex;flex-direction:column;gap:12px;padding:14px;border:1px solid rgba(132,166,140,.16);border-radius:15px;background:rgba(3,14,8,.42)}.nx-trade-modal-details>div,.nx-trade-result-box>div{display:flex;justify-content:space-between;align-items:center;gap:12px;font-size:11px}.nx-trade-modal-details span,.nx-trade-result-box span{color:#94a99a}.nx-trade-modal-details b,.nx-trade-result-box strong{font-size:11px;text-align:right}.nx-trade-modal-actions{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:15px}.nx-trade-modal-actions button,.nx-trade-result>button{height:44px;border:1px solid rgba(132,166,140,.2);border-radius:13px;background:#14291d;color:#e8f2e9;font-size:11px;font-weight:800}.nx-trade-modal-actions button:last-child,.nx-trade-result>button{border-color:#17c98c;background:#13c58a;color:#062115}.nx-trade-result{text-align:center}.nx-trade-result-icon{width:60px;height:60px;display:grid;place-items:center;margin:0 auto 12px;border:3px solid rgba(206,165,63,.48);border-radius:50%;background:rgba(176,128,26,.2);color:#edc24e;font-size:29px}.nx-trade-result h3{color:#edc24e;font-size:22px}.nx-trade-result-box{display:flex;flex-direction:column;gap:13px;margin-top:15px;padding:15px;border:1px solid rgba(206,165,63,.25);border-radius:15px;background:rgba(87,61,17,.14);text-align:left}.nx-trade-result-box>b{color:#edc24e;text-align:center;font-size:12px}.nx-trade-result-note{margin:12px 0;padding:12px;border:1px solid rgba(211,117,43,.22);border-radius:12px;background:rgba(145,77,29,.12);color:#dfae73;font-size:10px;text-align:left}.nx-trade-result>button{width:100%}.nx-history-tools{display:flex;flex-direction:column;gap:11px}.nx-search{display:flex;align-items:center;gap:9px;height:44px;padding:0 13px;border:1px solid rgba(130,162,138,.19);border-radius:14px;background:#0d1e14}.nx-search>span{color:#e0b94d;font-size:21px}.nx-search input{border:0;background:transparent;padding:0;color:#eef7ef;font-size:12px;box-shadow:none}.nx-search input::placeholder{color:#788b7e}.nx-history-filters{display:flex;gap:8px;overflow-x:auto;padding:2px 0 5px;scrollbar-width:none}.nx-history-filters::-webkit-scrollbar{display:none}.nx-history-filters button{flex:0 0 auto;border:1px solid rgba(128,161,136,.18);border-radius:24px;background:#0d1e14;padding:8px 13px;color:#92a398;font-size:10px}.nx-history-filters button.active{border-color:#1ec993;background:#12bd84;color:#042217}.nx-history-list{display:flex;flex-direction:column;gap:12px}.nx-history-card{padding:14px;border:1px solid rgba(123,158,134,.18);border-radius:17px;background:linear-gradient(145deg,#102218,#09160e)}.nx-history-head,.nx-history-amount,.nx-tx-detail-row{display:flex;align-items:center;justify-content:space-between;gap:10px}.nx-history-head>b{font-size:12px}.nx-history-amount{margin-top:10px;align-items:flex-start}.nx-history-amount>b{font-size:13px;font-variant-numeric:tabular-nums}.nx-history-amount small{color:#84978a;font-size:9px;text-align:right}.nx-tx-details{display:flex;flex-direction:column;gap:7px;margin-top:10px;padding:10px;border:1px solid rgba(126,159,135,.15);border-radius:13px;background:rgba(2,12,7,.34)}.nx-tx-instrument{display:flex;align-items:center;gap:9px;margin-bottom:2px;font-size:11px}.nx-tx-instrument span{padding:4px 8px;border-radius:16px;background:rgba(30,191,135,.13);color:#27d49b;font-size:8px;font-weight:900}.nx-tx-instrument span.is-short{background:rgba(220,68,76,.13);color:#f0767d}.nx-tx-detail-row{font-size:10px}.nx-tx-detail-row span{color:#93a599}.nx-tx-detail-row b{font-size:10px;font-variant-numeric:tabular-nums;text-align:right}.nx-tx-detail-row .positive,.nx-history-amount .positive{color:#1bd29a}.nx-tx-detail-row .negative,.nx-history-amount .negative{color:#f36f77}.nx-tx-detail-row .neutral{color:#e6c14f}.nx-tx-balance{border-top:1px solid rgba(128,160,137,.13);margin-top:2px;padding-top:9px;font-weight:800}.nx-tx-pending-note{color:#d9b65e;font-size:9px}.nx-history-date{margin-top:10px;padding-top:9px;border-top:1px solid rgba(128,160,137,.13);color:#87998c;font-size:9px;text-align:right}.nx-history-empty{display:flex;flex-direction:column;align-items:center;gap:7px;padding:36px 10px;text-align:center}.nx-history-empty span{font-size:26px;color:#809687}.nx-history-empty b{font-size:12px}.nx-history-empty small{color:#87998c;font-size:9px}
.nx-exchange-page{gap:18px}
.nx-exchange-heading{padding:20px 4px 18px;text-align:center}
.nx-exchange-heading h2{font-size:20px;font-weight:800;line-height:1.25}
.nx-exchange-heading span{display:block;margin-top:7px;color:#91a39a;font-size:13px}
.nx-exchange-form{position:relative;display:flex;flex-direction:column;gap:0}
.nx-exchange-card{position:relative;padding:22px 18px 20px;border:1px solid rgba(127,154,137,.23);border-radius:25px;background:linear-gradient(145deg,#101d15,#09130d)}
.nx-exchange-card-head{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#95a59a;font-size:12px}
.nx-exchange-card-head b{font-size:12px;font-weight:600}
.nx-exchange-input-row{display:flex;align-items:center;gap:12px;margin-top:20px}
.nx-exchange-asset{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:15px 17px;border-radius:18px;background:#07120c;color:#f0f5f0;font-size:15px;font-weight:800}
.nx-exchange-asset.is-idr{background:#17241c}
.nx-exchange-asset.is-idr b{color:#f2bd23;font-size:20px}
.nx-exchange-input-row input{width:100%;min-width:0;height:62px;border:0;border-radius:19px;background:#06110b;padding:0 16px;color:#eef6ef;text-align:right;font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;box-shadow:none}
.nx-exchange-input-row input[readonly]{color:#91a198}
.nx-exchange-all{display:flex;align-items:center;gap:11px;margin-top:19px;color:#95a69a;font-size:12px;font-weight:600}
.nx-exchange-all input{width:19px;height:19px;accent-color:#13c48a}
.nx-exchange-switch{position:relative;z-index:2;align-self:center;width:69px;height:69px;margin:-9px 0 -8px;border:7px solid #07110b;border-radius:50%;background:#13c58a;color:#052318;font-size:27px;font-weight:900;box-shadow:0 5px 18px rgba(0,0,0,.35)}
.nx-exchange-to{padding-top:27px;padding-bottom:27px}
.nx-exchange-rate{display:flex;flex-direction:column;gap:9px;margin-top:24px;padding:18px 16px;border:1px solid rgba(127,154,137,.23);border-radius:21px;background:#101c15}
.nx-exchange-rate>div{display:flex;justify-content:space-between;align-items:center;gap:10px;color:#95a59a;font-size:12px}
.nx-exchange-rate>div b{color:#eef5ef;font-size:15px;text-align:right}
.nx-exchange-rate>small{text-align:right;color:#8c9c91;font-size:11px}
.nx-exchange-submit{height:62px;margin-top:29px;border:0;border-radius:22px;background:#087451;color:#062318;font-size:16px;font-weight:900;box-shadow:0 8px 20px rgba(0,0,0,.15)}
@media(max-width:390px){.nx-exchange-card{padding:19px 15px}.nx-exchange-asset{padding:13px 12px}.nx-exchange-input-row{gap:8px}.nx-exchange-input-row input{height:58px;padding:0 11px;font-size:20px}.nx-exchange-rate>div b{font-size:13px}}

/* ShariaEarn mobile Trade workspace */
body.trade-page-active{background:#020906;color:#edf7ef}
body.trade-page-active .top{display:none}
body.trade-page-active .main{padding-top:0;padding-bottom:190px}
body.trade-page-active .bottom{background:#06100b;border-color:rgba(120,154,132,.2)}
body.trade-page-active .navbtn.active{background:transparent;color:#19d49a}
.nx-home{position:relative}.nx-trade-page{position:relative;max-width:720px;margin:0 auto;padding:9px 0 24px;color:#edf7ef}
.nx-trade-header{height:58px;display:flex;align-items:center;justify-content:space-between;padding:0 4px 11px;border-bottom:1px solid rgba(130,166,143,.2);position:relative}
.nx-trade-brand{display:flex;align-items:center;gap:10px}
.nx-trade-brandmark{width:37px;height:37px;display:grid;place-items:center;border:1px solid rgba(37,211,153,.3);border-radius:12px;background:#0d291b;color:#21d49b;font-weight:950;font-size:20px}
.nx-trade-brandcopy{display:flex;flex-direction:column;gap:1px}
.nx-trade-brandcopy b{font-size:16px;letter-spacing:-.04em}
.nx-trade-brandcopy b i{font-style:normal;color:#18d49a}
.nx-trade-brandcopy small{font-size:9px;color:#82978a;letter-spacing:.14em;font-weight:800}
.nx-trade-bell{position:relative;width:42px;height:42px;padding:0;border:1px solid rgba(130,166,143,.24);border-radius:50%;background:#0c1c12;color:#dce9df;font-size:23px}
.nx-trade-bell-dot{position:absolute;right:5px;top:5px;min-width:9px;height:9px;padding:0 3px;border-radius:9px;background:#f42f50;border:1px solid #07110b}
.nx-trade-quote{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:8px;padding:13px 0 15px}.nx-trade-quote-info{display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0}
.nx-trade-symbol{font-size:15px;font-weight:900;letter-spacing:-.03em}.nx-trade-symbol-select{width:auto;max-width:142px;margin:0;padding:2px 24px 2px 0;border:0;border-radius:0;background:transparent;color:#edf7ef;font-size:15px;font-weight:900;letter-spacing:-.03em;box-shadow:none}
.nx-trade-source{font-size:10px;color:#899d90;margin-top:3px}
.nx-trade-price{text-align:right;font-size:23px;line-height:1;font-weight:900;font-variant-numeric:tabular-nums}
.nx-trade-change{display:block;margin-top:5px;font-size:11px;font-weight:800}
.nx-trade-balance{min-width:132px;padding:8px 11px;border:1px solid rgba(26,205,143,.7);border-radius:17px;background:linear-gradient(125deg,#0b2115,#06150c);text-align:right}
.nx-trade-balance small{display:block;color:#91a397;font-size:9px}
.nx-trade-balance b{display:block;color:#edf7ef;font-size:14px;font-variant-numeric:tabular-nums}
.nx-trade-market-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:9px;align-items:stretch}
.nx-trade-panel{min-width:0;overflow:hidden;border:1px solid rgba(128,161,139,.25);border-radius:21px;background:linear-gradient(155deg,#0b1710,#06100a);box-shadow:0 8px 24px rgba(0,0,0,.18)}
.nx-trade-chart-panel{display:flex;flex-direction:column;min-height:390px}
.nx-trade-periods{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:3px;padding:9px 7px;border-bottom:1px solid rgba(128,161,139,.18)}
.nx-trade-periods button{min-width:0;padding:7px 1px;border-radius:15px;background:transparent;color:#a7b5aa;font-size:10px;font-weight:800}
.nx-trade-periods button.active{background:#0b4a32;color:#19d99e}
.nx-trade-chart{height:330px;min-height:330px;padding:4px 0 0;position:relative}
.nx-trade-chart .chart{height:100%;width:100%;display:block;border:0;border-radius:0;background:transparent}
.nx-trade-book-panel{padding:0 0 7px;display:flex;flex-direction:column;min-height:390px}
.nx-trade-book-head{display:flex;justify-content:space-between;align-items:center;padding:13px 10px 9px;border-bottom:1px solid rgba(128,161,139,.15)}
.nx-trade-book-head b{font-size:13px}
.nx-trade-book-head small{font-size:9px;color:#82968a}
.nx-trade-book-labels{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:8px 9px 4px;color:#82968a;font-size:8px}
.nx-trade-book-labels span:last-child{text-align:right}
.nx-book-rows{padding:0 7px}
.nx-book-row{height:35px;position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:4px;padding:0 5px;font-size:10px;font-variant-numeric:tabular-nums;overflow:hidden}
.nx-book-row i{position:absolute;right:0;top:2px;bottom:2px;z-index:0;border-radius:3px;background:rgba(233,66,80,.10)}
.nx-book-row.is-bid i{background:rgba(21,202,139,.10)}
.nx-book-row span{position:relative;z-index:1;white-space:nowrap}
.nx-book-row span:first-of-type{font-weight:800}
.nx-book-row span:last-of-type{color:#8fa095;text-align:right;font-size:9px}
.nx-book-row.is-ask span:first-of-type{color:#f16a75}
.nx-book-row.is-bid span:first-of-type{color:#17cf94}
.nx-book-last{display:flex;align-items:center;justify-content:space-between;gap:4px;padding:9px 10px;border-top:1px solid rgba(128,161,139,.18);border-bottom:1px solid rgba(128,161,139,.18);background:rgba(255,255,255,.025)}
.nx-book-last b{font-size:12px;color:#f16a75;font-variant-numeric:tabular-nums}
.nx-book-last small{font-size:8px;color:#91a397;text-align:right}
.nx-trade-controls{margin-top:13px}
.nx-trade-side-grid{display:grid;grid-template-columns:1fr 1fr;gap:9px}
.nx-trade-side{height:58px;border:1px solid rgba(135,157,141,.24);border-radius:20px;background:#101c14;color:#a7b4aa;font-size:16px;font-weight:900}
.nx-trade-side.is-long{border-color:#14c88e;background:linear-gradient(110deg,#0a3d29,#10271b);color:#20dda3}
.nx-trade-side.is-short{border-color:#ef4054;background:linear-gradient(110deg,#9e182f,#d51e3c);color:#fff}
.nx-trade-field{margin-top:16px}
.nx-trade-field-head{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:8px}
.nx-trade-field-head b{font-size:14px}
.nx-trade-field-head small{font-size:10px;color:#8c9d91}
.nx-trade-multipliers{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.nx-trade-multipliers button{min-width:0;height:47px;padding:4px 2px;border:1px solid rgba(132,157,139,.23);border-radius:17px;background:#101b14;color:#bdc9bf;font-size:10px;font-weight:800;white-space:nowrap}
.nx-trade-multipliers button.active{border-color:#11cd91;background:#092b1c;color:#19d89e}
.nx-trade-multipliers button.manual{border-color:#d4aa21;color:#e8c344;background:#171807}
.nx-trade-manual{margin-top:9px}
.nx-trade-quantity{height:74px;display:grid;grid-template-columns:58px minmax(0,1fr) 58px;gap:0;overflow:hidden;border:1px solid rgba(132,157,139,.27);border-radius:23px;background:#07120b}
.nx-trade-quantity button{border:0;border-radius:0;background:#10271b;color:#dce8df;font-size:28px;font-weight:500}
.nx-trade-quantity button:disabled{opacity:.35}
.nx-trade-quantity input{width:100%;min-width:0;height:100%;border:0;border-radius:0;background:transparent;color:#edf7ef;text-align:center;font-size:24px;font-weight:900;font-variant-numeric:tabular-nums;box-shadow:none}
.nx-trade-estimate{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:9px;padding:10px 12px;border:1px solid rgba(132,157,139,.17);border-radius:16px;background:#09150d}
.nx-trade-estimate div{display:flex;justify-content:space-between;gap:7px;font-size:10px}
.nx-trade-estimate span{color:#8fa095}
.nx-trade-estimate b{font-variant-numeric:tabular-nums;text-align:right}
.nx-trade-hint{margin:8px 2px 0;color:#82968a;font-size:9px;line-height:1.45}
.nx-trade-positions{margin-top:17px;padding:14px;border:1px solid rgba(128,161,139,.22);border-radius:19px;background:#09140d}
.nx-trade-positions-title{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nx-trade-positions-title b{font-size:14px}
.nx-trade-positions-title button{padding:6px 9px;border:1px solid rgba(128,161,139,.23);border-radius:10px;background:#102218;color:#a9b9ad;font-size:10px}
.nx-trade-position{padding:11px 0;border-bottom:1px solid rgba(128,161,139,.15)}
.nx-trade-position:last-child{border-bottom:0}
.nx-trade-position .row{justify-content:space-between;gap:6px}
.nx-trade-action-footer{position:fixed;left:0;right:0;bottom:calc(59px + env(safe-area-inset-bottom));z-index:7;padding:12px 16px 15px;background:linear-gradient(180deg,rgba(2,9,6,0),#020906 22%,#020906)}
.nx-trade-action-inner{width:min(680px,100%);margin:0 auto}
.nx-trade-open{width:100%;min-height:70px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:1px solid rgba(255,255,255,.15);border-radius:23px;background:linear-gradient(100deg,#0a714d,#12a773);color:#f0fff7;font-size:15px;font-weight:900;box-shadow:0 8px 22px rgba(0,0,0,.3)}
.nx-trade-open.is-short{background:linear-gradient(100deg,#b51d38,#e51f42)}
.nx-trade-open:disabled{opacity:.58}
.nx-trade-required{padding:3px 12px;border:1px solid rgba(255,255,255,.6);border-radius:20px;font-size:11px;font-weight:800}
.nx-notifications-panel{position:absolute;z-index:25;top:62px;right:0;width:min(350px,calc(100vw - 28px));max-height:min(65vh,480px);overflow:auto;padding:12px;border:1px solid rgba(37,204,147,.3);border-radius:18px;background:#09170e;box-shadow:0 18px 45px rgba(0,0,0,.6)}
.nx-notifications-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 1px 9px;border-bottom:1px solid rgba(128,161,139,.17)}
.nx-notifications-head b{font-size:13px}
.nx-notifications-head button{padding:6px 8px;border-radius:9px;background:#10271b;color:#20d6a0;font-size:9px}
.nx-notification-item{display:block;width:100%;margin-top:7px;padding:10px;border:1px solid rgba(128,161,139,.13);border-radius:12px;background:#0b1d12;color:#e8f2ea;text-align:left}
.nx-notification-item.is-unread{border-color:rgba(29,205,146,.4);background:#0d2417}
.nx-notification-item strong{display:block;font-size:11px}
.nx-notification-item small{display:block;margin-top:3px;color:#81988a;font-size:9px}
.nx-notification-item p{margin:6px 0 0;color:#b5c5b9;font-size:10px;line-height:1.45}
.nx-notification-item em{display:inline-block;margin-right:5px;width:6px;height:6px;border-radius:50%;background:#19d89e}
.nx-notifications-empty{padding:24px 8px;text-align:center;color:#87998d;font-size:11px}
@media(max-width:390px){
 .nx-trade-page{padding-left:0;padding-right:0}
 .nx-trade-market-grid{grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:7px}
 .nx-trade-chart-panel,.nx-trade-book-panel{min-height:365px}
 .nx-trade-chart{height:305px;min-height:305px}
 .nx-trade-periods{padding:8px 4px;gap:1px}
 .nx-trade-periods button{font-size:9px}
 .nx-book-row{height:33px;padding:0 3px;font-size:9px}
 .nx-trade-book-head{padding:11px 7px 8px}
 .nx-trade-book-head b{font-size:11px}
 .nx-trade-book-head small{font-size:8px}
 .nx-trade-book-labels{padding-left:6px;padding-right:6px;font-size:7px}
 .nx-book-last{padding:8px 7px}
 .nx-book-last b{font-size:10px}
 .nx-book-last small{font-size:7px}
 .nx-trade-multipliers{gap:4px}
 .nx-trade-multipliers button{font-size:9px;height:44px;border-radius:14px}
}
@media(min-width:761px){
 .nx-trade-action-footer{bottom:14px}
 body.trade-page-active .main{padding-bottom:115px}
 .nx-trade-chart-panel,.nx-trade-book-panel{min-height:430px}
 .nx-trade-chart{height:370px;min-height:370px}
}
</style></head>
<body><header class="top"><div class="wrap topin"><div class="brand"><div class="brandmark">N</div><div>NEXUS<small>NEXUSTRADE</small></div></div><div class="row"><span id="live-status" class="status">SANDBOX</span><span id="whoami" class="pill">Guest</span></div></div></header><main id="app" class="wrap main"><div class="empty">Memuat NexusTrade…</div></main><nav id="bottom" class="bottom"><div class="bottomin"><button class="navbtn active" data-nav="home"><b>⌂</b>Home</button><button class="navbtn" data-nav="transactions"><b>⇄</b>Transaksi</button><button class="navbtn" data-nav="trade"><b>⌁</b>Trade</button><button class="navbtn" data-nav="profile"><b>◉</b>Profile</button></div></nav><div id="toast" class="toast hidden"></div>
<script>
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function portalFromPath(pathname,search){const path=String(pathname||'/').replace(/\\/+$/,'')||'/';const params=new URLSearchParams(search||'');if(path==='/admin'||path==='/admin/login'||params.has('admin'))return 'admin';if(path==='/owner'||path==='/owner/login'||params.has('owner'))return 'owner';return 'user';}
const state={user:null,page:'home',systemPaused:false,systemPauseReason:'',wallet:[],walletTotalIdr:null,market:[],marketLive:false,marketStale:false,marketSource:'',marketUpdatedAt:'',positions:[],transactions:[],txTab:'deposit',txSearch:'',txFilter:'all',showPhone:false,showBankAccount:false,tab:'login',portal:portalFromPath(location.pathname,location.search),registerStep:'phone',registerPhone:'',ownerActivityType:'all',ownerActivityOffset:0,ownerActivitySearch:'',ownerActivityFrom:'',ownerActivityTo:'',margin:'10',symbol:'PAXG',side:'SHORT',leverage:5,tradeQuantity:'0,5',tradeMultiplier:0.01,tradeManualMultiplier:'0,01',tradePeriod:'1m',tradeMarket:null,tradeMarketError:'',tradeMarketLoading:false,tradeMarketKey:'',tradeMarketRequestId:0,tradeMarketTimer:null,tradeConfirm:null,tradeResult:null,tradeBusy:false,exchangeFrom:'IDR',exchangeAmount:'',exchangeUseAll:false,exchangeRate:null,exchangeRateSource:'',exchangeRateUpdatedAt:'',admin:{},adminInviteCode:'',notifications:[],notificationsUnread:0,notificationsError:'',notificationsOpen:false,busy:false};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=(n,d=2)=>Number(n||0).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const key=()=>crypto.randomUUID();
const idemCache=new Map();
function idemFor(id,payload){const sig=JSON.stringify(payload);const old=idemCache.get(id);if(old&&old.sig===sig)return old.key;let saved=null;try{saved=JSON.parse(sessionStorage.getItem('nexus-idem:'+id)||'null')}catch{}if(saved&&saved.sig===sig&&typeof saved.key==='string'){idemCache.set(id,saved);return saved.key}const next={sig,key:key()};idemCache.set(id,next);try{sessionStorage.setItem('nexus-idem:'+id,JSON.stringify(next))}catch{}return next.key}
function clearIdem(id){idemCache.delete(id);try{sessionStorage.removeItem('nexus-idem:'+id)}catch{}}
async function api(path,options={}){const headers={'Content-Type':'application/json',...(options.headers||{})};if(options.idem){if(!options.idemKey)throw new Error('Kunci idempotensi transaksi belum dibuat.');headers['Idempotency-Key']=options.idemKey}const r=await fetch(path,{...options,headers,credentials:'include',body:options.body?JSON.stringify(options.body):undefined});const data=await r.json().catch(()=>({ok:false,error:{message:'Respons server tidak valid'}}));if(!r.ok||data.ok===false)throw new Error(data.error?.message||data.message||'Permintaan gagal');return data}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.remove('hidden');clearTimeout(state.toastTimer);state.toastTimer=setTimeout(()=>el.classList.add('hidden'),3200)}
function amount(){return Number(String(state.margin).replace(',','.'))||0}
function tradeNumber(value){const n=Number(String(value??'').replace(',','.'));return Number.isFinite(n)?n:0}
function tradeTanganSize(symbol){return ({PAXG:0.20,BTC:0.001,ETH:0.01,GOLD:0.01})[symbol]||1}
function tradeBalance(){const row=state.wallet.find(x=>x.asset==='USDT');return Number(row?.available||0)}
function updateTradeOpenButton(){const b=$('#open-trade');const q=tradeNumber(state.tradeQuantity),m=state.tradeMultiplier===-1?tradeNumber(state.tradeManualMultiplier):Number(state.tradeMultiplier),p=Number(state.tradeMarket?.price||0),required=q>0&&m>=0.01&&p>0?Math.round(q*tradeTanganSize(state.symbol)*p/m*10000)/10000:0,sufficient=q>0&&q<=1000000&&m>=0.01&&m<=1000000&&required>0&&required<=tradeBalance()&&tradeBalance()>=5&&state.tradeMarket&&!state.tradeMarket.stale;if(b)b.disabled=!sufficient;const requiredLabel=$('#trade-required');if(requiredLabel)requiredLabel.textContent='Required: '+(required>0?money(required,4)+' USDT':'— USDT');const marginPreview=$('#trade-margin-preview');if(marginPreview)marginPreview.textContent=money(required,4)+' USDT';const quantityPreview=$('#trade-quantity-preview');if(quantityPreview)quantityPreview.textContent=money(q*tradeTanganSize(state.symbol),8)+' '+state.symbol;}
async function loadTradeMarket(force=false){
 const symbol=state.symbol,period=state.tradePeriod,key=symbol+':'+period;
 if(!force&&state.tradeMarketKey===key&&state.tradeMarket)return;
 const requestId=Number(state.tradeMarketRequestId||0)+1;
 state.tradeMarketRequestId=requestId;
 const sameMarket=state.tradeMarketKey===key&&Boolean(state.tradeMarket);
 state.tradeMarketKey=key;
 if(!sameMarket)state.tradeMarket=null;
 state.tradeMarketError='';state.tradeMarketLoading=true;
 if(state.tradeMarketTimer)clearInterval(state.tradeMarketTimer);
 state.tradeMarketTimer=window.setInterval(function(){
  if(state.page==='trade'&&state.symbol===symbol&&state.tradePeriod===period){if(!state.tradeMarketLoading)loadTradeMarket(true)}
  else{clearInterval(state.tradeMarketTimer);state.tradeMarketTimer=null}
 },15000);
 render();
 try{
  const result=await api('/api/market?symbol='+encodeURIComponent(symbol)+'&interval='+encodeURIComponent(period));
  if(requestId!==state.tradeMarketRequestId||state.page!=='trade'||state.symbol!==symbol||state.tradePeriod!==period)return;
  const data=result.data;
  if(!data||!Number.isFinite(Number(data.price))||Number(data.price)<=0||!Array.isArray(data.candles)||data.candles.length<2||!Array.isArray(data.asks)||!data.asks.length||!Array.isArray(data.bids)||!data.bids.length)throw new Error('Data candle atau order book live belum lengkap.');
  state.tradeMarket=data;state.tradeMarketError='';
 }catch(error){
  if(requestId===state.tradeMarketRequestId&&state.page==='trade'&&state.symbol===symbol&&state.tradePeriod===period){
   if(state.tradeMarket)state.tradeMarket={...state.tradeMarket,stale:true};
   else state.tradeMarket=null;
   state.tradeMarketError=error.message||'Data pasar live tidak tersedia.';
  }
 }finally{
  if(requestId===state.tradeMarketRequestId){
   state.tradeMarketLoading=false;
   if(state.page==='trade')render();
  }
 }
}
function tradeCandleSvg(candles,currentPrice=0){
 if(!Array.isArray(candles)||candles.length<2)return '<div class="empty">Menunggu data candlestick live…</div>';
 const rows=candles.slice(-55),lo=Math.min(...rows.map(x=>Number(x.low)),Number(currentPrice)||Infinity),hi=Math.max(...rows.map(x=>Number(x.high)),Number(currentPrice)||0),range=Math.max(hi-lo,Math.abs(hi)*0.000001);
 const maxVol=Math.max(1,...rows.map(x=>Number(x.volume)||0)),y=v=>204-(Number(v)-lo)/range*177,x=i=>12+i*(876/Math.max(1,rows.length-1));
 const grid=[0,1,2,3].map(i=>'<line x1="0" y1="'+(18+i*58)+'" x2="900" y2="'+(18+i*58)+'" stroke="rgba(145,165,149,.15)" stroke-width="1"/>').join('');
 const bars=rows.map((c,i)=>{const up=Number(c.close)>=Number(c.open),color=up?'#16d69a':'#ef4255',cx=x(i),top=y(Math.max(c.open,c.close)),bottom=y(Math.min(c.open,c.close)),h=Math.max(2,bottom-top),volumeY=274-(Number(c.volume)||0)/maxVol*40;return '<line x1="'+cx+'" y1="'+y(c.high)+'" x2="'+cx+'" y2="'+y(c.low)+'" stroke="'+color+'" stroke-width="2"/><rect x="'+(cx-4)+'" y="'+top+'" width="8" height="'+h+'" fill="'+color+'" rx="1"/><rect x="'+(cx-3)+'" y="'+volumeY+'" width="6" height="'+(274-volumeY)+'" fill="'+color+'" opacity=".19"/>'}).join('');
 const lineY=Number(currentPrice)>0?y(currentPrice):null;
 const priceLine=lineY===null?'':'<line x1="0" y1="'+lineY+'" x2="900" y2="'+lineY+'" stroke="#e6c64d" stroke-width="1.5" stroke-dasharray="5 5"/><rect x="824" y="'+Math.max(2,lineY-10)+'" width="76" height="19" rx="3" fill="#e6c64d"/><text x="862" y="'+(lineY+3)+'" text-anchor="middle" fill="#17180e" font-size="10" font-weight="700">'+money(currentPrice,2)+'</text>';
 return '<svg class="chart" viewBox="0 0 900 280" preserveAspectRatio="none" role="img" aria-label="Candlestick live '+esc(state.symbol)+'">'+grid+bars+priceLine+'</svg>';
}
function notificationBell(){
 const unread=Number(state.notificationsUnread||0);
 return '<button type="button" class="nx-trade-bell" data-notifications-toggle aria-label="Notifikasi">♧'+(unread>0?'<i class="nx-trade-bell-dot" aria-label="'+unread+' belum dibaca"></i>':'')+'</button>';
}
function notificationsPanel(){
 if(!state.notificationsOpen)return '';
 const items=(state.notifications||[]).map(function(item){
  const date=item.created_at?new Date(item.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}):'';
  const unread=Number(item.is_read)!==1;
  return '<button type="button" class="nx-notification-item '+(unread?'is-unread':'')+'" data-notification-read="'+esc(item.id)+'">'+(unread?'<em></em>':'')+'<strong>'+esc(item.title||'Notifikasi')+'</strong><small>'+esc(date)+' · '+esc(String(item.type||'info').toUpperCase())+'</small><p>'+esc(item.body||'')+'</p></button>';
 }).join('');
 return '<section class="nx-notifications-panel" aria-label="Notifikasi transaksi"><div class="nx-notifications-head"><b>Notifikasi · '+Number(state.notificationsUnread||0)+' belum dibaca</b><button type="button" data-notifications-read-all '+(Number(state.notificationsUnread||0)===0?'disabled':'')+'>Tandai semua dibaca</button></div>'+(items||'<div class="nx-notifications-empty">'+(state.notificationsError?esc(state.notificationsError):'Belum ada notifikasi transaksi.')+'</div>')+'</section>';
}
function tradeConfirmationModal(){
 const c=state.tradeConfirm;if(!c)return '';const p=c.payload||{},busy=Boolean(state.tradeBusy);
 return '<div class="nx-trade-modal-backdrop"><section class="nx-trade-modal" role="dialog" aria-modal="true"><h3>Konfirmasi Trade</h3><div class="nx-trade-modal-symbol">'+esc(p.symbol||'PAXG')+'/USDT</div><div class="nx-trade-modal-details">'+
 '<div><span>Jenis Posisi</span><b class="'+(p.side==='LONG'?'up':'down')+'">'+(p.side==='LONG'?'Panjang (Long)':'Pendek (Short)')+'</b></div>'+
 '<div><span>Jumlah Tangan</span><b>'+money(p.quantity,4)+'</b></div><div><span>Pengganda</span><b>'+String(p.multiplier).replace('.',',')+'X</b></div>'+
 '<div><span>Harga Masuk</span><b>'+money(c.price,4)+' USDT</b></div><div><span>Estimasi Margin</span><b>'+money(c.margin,4)+' USDT</b></div></div>'+
 '<div class="nx-trade-modal-actions"><button type="button" data-trade-cancel '+(busy?'disabled':'')+'>Batal</button><button type="button" data-trade-confirm '+(busy?'disabled':'')+'>'+(busy?'Memproses...':'Konfirmasi')+'</button></div></section></div>';
}
function tradeResultModal(){
 const r=state.tradeResult;if(!r)return '';const status=String(r.status||'').toUpperCase(),pending=status==='OPEN'||status==='PENDING';
 const entry=Number(r.entryPrice||r.entry_price||0),exit=Number(r.exitPrice||r.exit_price||0);
 return '<div class="nx-trade-modal-backdrop"><section class="nx-trade-modal nx-trade-result" role="dialog" aria-modal="true"><div class="nx-trade-result-icon">'+(pending?'◷':'✓')+'</div><h3>'+(pending?'Pengajuan Trade Diterima':'Trade Selesai')+'</h3><div class="nx-trade-result-box"><b>'+(pending?'TRANSAKSI SEDANG DIPROSES':'STATUS TRANSAKSI: '+esc(status||'TIDAK DIKETAHUI'))+'</b><div><span>Harga Masuk</span><strong>'+(entry>0?money(entry,4)+' USDT':'—')+'</strong></div><div><span>Harga Keluar</span><strong>'+(exit>0?money(exit,4)+' USDT':'Menunggu...')+'</strong></div></div><p class="nx-trade-result-note">Simpan tangkapan layar ini sebagai bukti pengajuan.</p><button type="button" data-trade-result-close>Tutup</button></section></div>';
}
function tradeView(){
 const m=state.tradeMarket,price=Number(m?.price||0),quantity=tradeNumber(state.tradeQuantity),multiplier=state.tradeMultiplier===-1?tradeNumber(state.tradeManualMultiplier):Number(state.tradeMultiplier),size=tradeTanganSize(state.symbol),balance=tradeBalance();
 const required=quantity>0&&multiplier>=0.01&&price>0?Math.round((quantity*size*price/multiplier+Number.EPSILON)*10000)/10000:0;
 const enough=balance>=5&&required>0&&required<=balance&&Boolean(m&&!m.stale);
 const periods=['1m','5m','15m','1H','4H','1D'],multipliers=[0.01,0.04,0.16,1.2,2.4];
 const orderRows=(rows,side)=>(rows||[]).slice(0,4).map(function(x){
  const pct=Math.max(4,Math.min(100,Number(x.pct)||0));
  return '<div class="nx-book-row '+(side==='ask'?'is-ask':'is-bid')+'"><i style="width:'+pct+'%"></i><span>'+money(x.price,4)+'</span><span>'+money(x.qty,4)+'</span></div>';
 }).join('');
 const positionRows=(state.positions||[]).map(function(p){
  return '<div class="nx-trade-position"><div class="row"><b>'+esc(p.side)+' · '+esc(p.symbol)+'</b><span class="tag">'+esc(p.status)+'</span></div><div class="tiny">Entry '+money(p.entry_price,4)+' · '+money(p.hands||0,4)+' tangan · '+money(p.multiplier||p.leverage,2)+'X</div><div class="tiny">Margin '+money(p.margin,4)+' USDT · Mark '+money(p.markPrice,4)+' · '+esc(p.marketSource||'-')+'</div><div class="'+(Number(p.pnl)>=0?'up':'down')+' tiny">P/L berjalan '+money(p.pnl,4)+' USDT</div></div>';
 }).join('');
 const currentPrice=price?money(price,4):'—';
 const source=m?(esc(m.source)+' · '+(m.updatedAt?new Date(m.updatedAt).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit'}):'LIVE')):state.tradeMarketLoading?'Memuat data pasar…':'Offline';
 return '<div class="nx-trade-page"><header class="nx-trade-header"><div class="nx-trade-brand"><span class="nx-trade-brandmark">N</span><span class="nx-trade-brandcopy"><b>NEXUSTRADE <i>++</i></b><small>TRADE TERMINAL</small></span></div>'+notificationBell()+'</header>'+notificationsPanel()+
 '<section class="nx-trade-quote"><div class="nx-trade-quote-info"><div><select id="trade-symbol" class="nx-trade-symbol-select" aria-label="Pilih instrumen">'+['PAXG','BTC','ETH','GOLD'].map(function(symbol){return '<option value="'+symbol+'" '+(state.symbol===symbol?'selected':'')+'>'+symbol+'/USDT</option>';}).join('')+'</select><div class="nx-trade-source">'+source+'</div></div><div><div class="nx-trade-price '+(Number(m?.change)>=0?'up':'down')+'">'+currentPrice+'</div><span class="nx-trade-change '+(Number(m?.change)>=0?'up':'down')+'">'+(m?(Number(m.change)>=0?'+':'')+money(m.change,2)+'%':'Harga belum tersedia')+'</span></div></div><div class="nx-trade-balance"><small>Saldo Saya</small><b>'+money(balance,4)+' USDT</b></div></section>'+
 '<section class="nx-trade-market-grid"><article class="nx-trade-panel nx-trade-chart-panel"><div class="nx-trade-periods">'+periods.map(function(p){return '<button type="button" class="'+(state.tradePeriod===p?'active':'')+'" data-trade-period="'+p+'">'+p+'</button>';}).join('')+'</div><div class="nx-trade-chart">'+(state.tradeMarketError?'<div class="empty">'+esc(state.tradeMarketError)+'</div>':tradeCandleSvg(m?.candles,price))+'</div></article>'+
 '<article class="nx-trade-panel nx-trade-book-panel"><div class="nx-trade-book-head"><b>Order Book</b><small>'+(m?'LIVE':'OFFLINE')+'</small></div><div class="nx-trade-book-labels"><span>Harga (USDT)</span><span>Jumlah ('+esc(state.symbol)+')</span></div><div class="nx-book-rows">'+(m?orderRows(m.asks,'ask'):'<div class="empty">Tidak tersedia</div>')+'</div><div class="nx-book-last"><b>'+(price?money(price,4):'—')+'</b><small>Harga Terkini</small></div><div class="nx-book-rows">'+(m?orderRows(m.bids,'bid'):'<div class="empty">Tidak tersedia</div>')+'</div></article></section>'+
 '<section class="nx-trade-controls"><div class="nx-trade-side-grid"><button type="button" class="nx-trade-side '+(state.side==='LONG'?'is-long':'')+'" data-side="LONG">Panjang (Long)</button><button type="button" class="nx-trade-side '+(state.side==='SHORT'?'is-short':'')+'" data-side="SHORT">Pendek (Short)</button></div>'+
 '<div class="nx-trade-field"><div class="nx-trade-field-head"><b>Pilih Pengganda (Leverage)</b><small>5 pilihan + Manual</small></div><div class="nx-trade-multipliers">'+multipliers.map(function(v){return '<button type="button" class="'+(state.tradeMultiplier===v?'active':'')+'" data-trade-multiplier="'+v+'">'+String(v).replace('.',',')+'X</button>';}).join('')+'<button type="button" class="manual '+(state.tradeMultiplier===-1?'active':'')+'" data-trade-multiplier="manual">✎ Manual</button></div>'+
 (state.tradeMultiplier===-1?'<div class="nx-trade-manual"><label>Pengganda Manual (X)</label><input id="trade-manual-multiplier" inputmode="decimal" value="'+esc(state.tradeManualMultiplier)+'" placeholder="0,01 hingga 1.000.000"></div>':'')+'</div>'+
 '<div class="nx-trade-field"><div class="nx-trade-field-head"><b>Jumlah Tangan ⓘ</b><small>1 tangan = '+String(size).replace('.',',')+' '+esc(state.symbol)+'</small></div><div class="nx-trade-quantity"><button type="button" data-trade-qty-step="-" aria-label="Kurangi jumlah tangan" '+(quantity<=0?'disabled':'')+'>−</button><input id="trade-quantity" inputmode="decimal" value="'+esc(state.tradeQuantity)+'" placeholder="0,5" aria-label="Jumlah tangan"><button type="button" data-trade-qty-step="+" aria-label="Tambah jumlah tangan">＋</button></div></div>'+
 '<div class="nx-trade-estimate"><div><span>Estimasi margin</span><b id="trade-margin-preview">'+money(required,4)+' USDT</b></div><div><span>Estimasi quantity</span><b id="trade-quantity-preview">'+money(quantity*size,8)+' '+esc(state.symbol)+'</b></div></div>'+
 '<p class="nx-trade-hint">Margin dihitung ulang oleh server menggunakan harga pasar live. Saldo minimum 5 USDT. Posisi diproses melalui settlement Admin.</p></section>'+
 '<section class="nx-trade-positions"><div class="nx-trade-positions-title"><b>Posisi Saya</b><button type="button" data-refresh>Refresh</button></div>'+(state.positionsError?'<div class="notice">'+esc(state.positionsError)+'</div>':'')+(positionRows||'<div class="empty">Belum ada posisi trading.</div>')+'</section></div>'+
 '<footer class="nx-trade-action-footer"><div class="nx-trade-action-inner"><button id="open-trade" type="button" class="nx-trade-open '+(state.side==='SHORT'?'is-short':'is-long')+'" '+(enough?'':'disabled')+'><span>'+(state.side==='LONG'?'Buka Posisi Panjang (Long)':'Buka Posisi Pendek (Short)')+'</span><span class="nx-trade-required" id="trade-required">Required: '+(required>0?money(required,4)+' USDT':'— USDT')+'</span></button></div></footer>'+
 tradeConfirmationModal()+tradeResultModal();
}
function assetPrice(base){const row=state.market.find(x=>x.base===base);const price=Number(row&&row.price);return Number.isFinite(price)&&price>0?price:0}
function applyWalletMarketPrices(){
  state.wallet=state.wallet.map(function(row){
    if(row.asset==='USDT')return {...row,price_usdt:1};
    const quote=state.market.find(function(item){return item.base===row.asset;});
    const price=Number(quote&&quote.price);
    return {...row,price_usdt:state.marketLive&&Number.isFinite(price)&&price>0?price:0};
  });
}
async function refresh(){
  state.market=[];state.marketLive=false;
  const marketTask=api('/api/market').then(function(data){state.market=Array.isArray(data.markets)?data.markets:[];state.marketLive=data.isLive===true;state.marketStale=Boolean(data.stale);state.marketSource=String(data.source||'');state.marketUpdatedAt=String(data.updatedAt||'');}).catch(function(){state.market=[];state.marketLive=false;state.marketStale=false;state.marketSource='';state.marketUpdatedAt='';});
  if(state.user&&state.portal==='user'){
    const results=await Promise.allSettled([api('/api/wallet'),api('/api/transactions'),api('/api/trading/positions'),api('/api/notifications')]);
    if(results[0].status==='fulfilled'){state.wallet=Array.isArray(results[0].value.wallets)?results[0].value.wallets:[];state.walletTotalIdr=results[0].value.totalIdr!==null&&results[0].value.totalIdr!==undefined&&Number.isFinite(Number(results[0].value.totalIdr))?Number(results[0].value.totalIdr):null;state.walletError='';}
    else{state.walletTotalIdr=null;state.walletError=results[0].reason&&results[0].reason.message||'Saldo tidak dapat dimuat.';}
    if(results[1].status==='fulfilled'){state.transactions=Array.isArray(results[1].value.transactions)?results[1].value.transactions:[];state.transactionsError='';}
    else state.transactionsError=results[1].reason&&results[1].reason.message||'Riwayat tidak dapat dimuat.';
    if(results[2].status==='fulfilled'){state.positions=Array.isArray(results[2].value.positions)?results[2].value.positions:[];state.positionsError='';}
    else state.positionsError=results[2].reason&&results[2].reason.message||'Posisi belum dapat dimuat.';
    if(results[3].status==='fulfilled'){state.notifications=Array.isArray(results[3].value.items)?results[3].value.items:[];state.notificationsUnread=Number(results[3].value.unreadCount||0);state.notificationsError='';}
    else state.notificationsError=results[3].reason&&results[3].reason.message||'Notifikasi belum dapat dimuat.';
  }else{state.wallet=[];state.transactions=[];state.positions=[];state.notifications=[];state.notificationsUnread=0;}
  applyWalletMarketPrices();
  render();
  await marketTask;
  applyWalletMarketPrices();
  render();
}
function nav(){return \`<div class="kicker">NEXUS MARKETS</div><div class="title">Pasar bergerak. <span style="color:var(--gold)">Tetap terukur.</span></div><p class="muted">Terminal aset digital dengan dompet multi-aset dan simulasi trading dalam satu ruang kerja.</p>\`}
function authView(){
  const isControl=state.portal!=='user';
  const isLogin=state.tab==='login';
  const phoneStep=!isLogin&&state.registerStep==='phone';
  const title=isControl?(state.portal==='owner'?'Owner Login':'Admin Login'):isLogin?'Masuk Akun':phoneStep?'Buat Akun Baru':'Buat Kata Sandi';
  let form='';
  if(isControl){
    form='<form id="control-form"><label>Username '+(state.portal==='owner'?'Owner':'Admin')+'</label><input name="username" type="text" autocomplete="username" required placeholder="Username"><label>Password</label><input name="password" type="password" autocomplete="current-password" required placeholder="Password"><button style="width:100%;margin-top:16px" type="submit">Masuk '+(state.portal==='owner'?'Owner':'Admin')+'</button></form>';
  }else if(isLogin){
    form='<form id="auth-form"><label>Nomor WhatsApp</label><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" required><label>Kata Sandi</label><input name="password" type="password" autocomplete="current-password" minlength="6" required placeholder="Kata sandi"><button style="width:100%;margin-top:16px" type="submit">Masuk</button></form>';
  }else if(phoneStep){
    form='<form id="auth-form"><label>Nomor WhatsApp aktif</label><input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx atau +628xxxxxxxxxx" required><p class="tiny" style="margin-top:8px">Masukkan nomor yang akan digunakan sebagai identitas dan untuk login berikutnya.</p><button style="width:100%;margin-top:16px" type="submit">Konfirmasi Nomor</button></form>';
  }else{
    form='<form id="auth-form"><p class="muted">Nomor WhatsApp: <b>'+esc(state.registerPhone)+'</b></p><button type="button" class="ghost" data-register-back>← Kembali</button><label>Kata Sandi (minimal 6 karakter)</label><input name="password" type="password" autocomplete="new-password" minlength="6" maxlength="128" required placeholder="Buat kata sandi"><label>Kode Undangan</label><input name="inviteCode" type="text" autocomplete="off" maxlength="80" required placeholder="Masukkan kode undangan"><p class="tiny">Kode undangan hanya dapat digunakan satu kali.</p><button style="width:100%;margin-top:16px" type="submit">Daftar Sekarang</button></form>';
  }
  const tabs=isControl?'':'<div class="tabs"><button class="'+(isLogin?'active':'')+'" data-tab="login">Login</button><button class="'+(!isLogin?'active':'')+'" data-tab="register">Registrasi</button></div>';
  const portalKicker=state.portal==='owner'?'NEXUS OWNER PORTAL':isControl?'NEXUS ADMIN PORTAL':'NEXUS ACCOUNT';
  const notice=isControl?'<div class="notice">Akses terbatas. Gunakan kredensial yang disimpan pada Cloudflare Secrets.</div>':'<div class="notice">MODE SIMULASI: transaksi hanya berjalan pada saldo simulasi dan tidak memproses uang nyata.</div>';
  return '<div class="auth card"><div class="kicker">'+portalKicker+'</div><h1 class="title">'+title+'</h1><p class="muted">'+(state.portal==='owner'?'Masuk ke ruang kendali Owner NexusTrade.':state.portal==='admin'?'Masuk ke ruang operasional Admin NexusTrade.':'Akses wallet dan terminal trading simulasi.')+'</p>'+tabs+form+notice+'</div>';
}
function marketCard(m){return \`<div class="market"><div><b>\${esc(m.base)}/USDT</b><div class="tiny">\${esc(m.name)}</div></div><div style="text-align:right"><b>\${money(m.price, m.price<1?4:2)}</b><div class="\${Number(m.change24h)>=0?'up':'down'} tiny">\${Number(m.change24h)>=0?'+':''}\${money(m.change24h,2)}%</div></div></div>\`}
function walletValue(){return state.wallet.reduce((sum,w)=>sum+(Number(w.available||0)+Number(w.locked||0))*(w.asset==='USDT'?1:Number(w.price_usdt||0)),0)}
function maskPhone(value){ const digits=String(value||'').replace(/\\D/g,''); return digits.length>6?digits.slice(0,3)+'***'+digits.slice(-3):digits||'-'; }
function homeView(){
 const idr=state.wallet.find(function(w){return w.asset==='IDR';})||{available:0,locked:0};
 const usdt=state.wallet.find(function(w){return w.asset==='USDT';})||{available:0,locked:0};
 const totalIdr=state.walletTotalIdr;
 const phone=maskPhone(state.user&&state.user.phone||'');
 const byBase={};state.market.forEach(function(m){byBase[String(m.base||m.symbol||'').replace(/USDT$/,'')]=m;});
 const order=['BNB','ETH','PAXG','SOL','BTC','XRP','USDT'];
 const meta={BNB:['BNB','—'],ETH:['Ethereum','880.4M'],PAXG:['PAX Gold','245.8M'],SOL:['Solana','—'],BTC:['Bitcoin','1.2B'],XRP:['XRP','—'],USDT:['Tether','—']};
 const usd=(v,d)=>Number(v||0).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
 const rows=order.map(function(symbol){
  const m=byBase[symbol];if(!m)return '';
  const change=Number(m.change24h||0),up=change>=0,d=symbol==='BTC'?1:symbol==='USDT'||symbol==='XRP'?4:2;
  const path=up?'M2 17 L12 13 L22 15 L32 9 L42 7 L52 3':'M2 3 L12 8 L22 10 L32 8 L42 15 L52 19';
  const tradeable=['PAXG','BTC','ETH'].includes(symbol),tag=tradeable?'button':'div';
  return '<'+tag+' class="nx-market-row'+(tradeable?' is-tradable':'')+'"'+
    (tradeable?' type="button" data-page="trade" data-symbol="'+symbol+'" aria-label="Buka Trade '+symbol+'/USDT"':'')+
    '><span class="nx-token '+(symbol==='USDT'?'is-usdt':'')+'">'+(symbol==='PAXG'?'PAX':symbol==='USDT'?'USD':symbol)+'</span>'+
    '<span class="nx-market-name"><b>'+esc(meta[symbol][0])+'</b><small>Vol '+meta[symbol][1]+'</small></span>'+
    '<svg class="nx-market-spark" viewBox="0 0 56 22" aria-hidden="true"><path d="'+path+'" fill="none" stroke="'+(up?'#18d69b':'#f12655')+'" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'+
    '<span class="nx-market-price"><b>$'+usd(m.price,d)+'</b><small class="'+(up?'up':'down')+'">'+(up?'+':'')+usd(change,2)+'%</small></span>'+
    '<span class="nx-market-arrow">›</span></'+tag+'>';
 }).join('');
 const ticker=order.map(function(symbol){const m=byBase[symbol];if(!m)return '';const change=Number(m.change24h||0),d=symbol==='BTC'?1:symbol==='USDT'||symbol==='XRP'?4:2;return '<span class="nx-ticker-item"><b>'+symbol+'</b> $'+usd(m.price,d)+' <em class="'+(change>=0?'up':'down')+'">'+(change>=0?'+':'')+usd(change,2)+'%</em></span>';}).join('');
 const source=state.marketLive?(state.marketStale?'SNAPSHOT TERAKHIR':'LIVE · '+esc(state.marketSource||'Market')):'DATA PASAR BELUM TERSEDIA';
 return '<div class="nx-home"><header class="nx-home-header" id="topbar"><div class="nx-home-brand"><span class="nx-home-logo">N</span><span><b>NEXUSTRADE <i>++</i></b><small>Halo, '+esc(phone)+'</small></span></div><button type="button" class="nx-home-notification" data-notifications-toggle aria-label="Notifikasi">♧'+(Number(state.notificationsUnread||0)>0?'<i></i>':'')+'</button></header>'+notificationsPanel()+
 '<section class="nx-home-portfolio"><div class="nx-home-eyebrow">NEXUSTRADE ++</div><small>Total estimasi aset</small><strong>'+(totalIdr===null||!Number.isFinite(Number(totalIdr))?'—':'Rp '+money(totalIdr,0))+'</strong><div class="nx-home-balances"><span>IDR <b>'+money(Number(idr.available||0)+Number(idr.locked||0),0)+'</b></span><span>USDT <b>'+money(Number(usdt.available||0)+Number(usdt.locked||0),4)+'</b></span></div><div class="nx-home-status"><i></i> DATA SALDO AKUN</div></section>'+
 '<section class="nx-home-section"><div class="nx-home-section-title"><b>Akses cepat</b><small>Layanan akun</small></div><div class="nx-home-actions"><button type="button" data-page="deposit"><i>↓</i><b>Deposit</b><small>Tambah saldo</small></button><button type="button" data-page="exchange"><i>⇄</i><b>Exchange</b><small>Tukar aset</small></button><button type="button" data-page="withdraw"><i>↑</i><b>Withdraw</b><small>Tarik saldo</small></button><button type="button" data-page="transactions" data-tx-tab="history"><i>▤</i><b>Riwayat</b><small>Aktivitas akun</small></button></div></section>'+
 '<section class="nx-home-section"><button type="button" class="nx-home-start-trade" data-page="trade" data-symbol="PAXG"><span>ϟ</span><span><b>Mulai Trading Emas</b><small>PAXG/USDT</small></span><strong>›</strong></button></section>'+
 '<section class="nx-home-banner"><div><b>DISERTIFIKASI OLEH<br>PARA AHLI</b><p>ShariaEarn telah disertifikasi secara independen oleh Islamic Advisors. Menjamin pengawasan kepatuhan keuangan Islam.</p></div><span>◆</span><i></i></section>'+
 '<section class="nx-home-ticker"><small>MARKET LIVE</small><div class="nx-ticker-viewport">'+(ticker?'<div class="nx-ticker-track">'+ticker+ticker+'</div>':'<span class="empty">Data ticker belum tersedia.</span>')+'</div></section>'+
 '<section class="nx-home-section nx-popular"><div class="nx-home-section-title"><b>Pasar Populer</b><small>'+source+'</small></div>'+(rows?'<div class="nx-market-list">'+rows+'</div>':'<div class="empty">Data harga belum tersedia. Tidak ada harga contoh yang ditampilkan.</div>')+'</section></div>';
}
function transactionsView(){
 const rows=Array.isArray(state.transactions)?state.transactions:[];
 const count=k=>rows.filter(function(x){const t=String(x.type||'');return k==='all'||(k==='trade'?t.startsWith('trade_'):t===k)}).length;
 const filters=[['all','Semua'],['deposit','Deposit'],['withdraw','Withdraw'],['trade','Trade'],['exchange','Exchange']];
 return '<div class="nx-page nx-transaction-page"><header class="nx-page-title"><span><small>NEXUSTRADE ++</small><b>Riwayat Transaksi</b></span><button type="button" data-refresh aria-label="Refresh riwayat">↻</button></header>'+
 (state.transactionsError?'<div class="notice">Riwayat transaksi belum dapat dimuat: '+esc(state.transactionsError)+'</div>':'')+
 '<section class="nx-history-tools"><div class="nx-search"><span>⌕</span><input id="transaction-search" type="search" value="'+esc(state.txSearch||'')+'" placeholder="Cari transaksi, nominal, aset, status..."></div>'+
 '<div id="transaction-filter" class="nx-history-filters">'+filters.map(function(f){return '<button type="button" data-tx-filter="'+f[0]+'" class="'+((state.txFilter||'all')===f[0]?'active':'')+'">'+f[1]+' ('+count(f[0])+')</button>'}).join('')+'</div></section>'+
 '<section id="tx-results" class="nx-history-list">'+transactionHistoryRows()+'</section></div>';
}
function readProofDataUrl(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Format gambar tidak dapat dibaca.'));
    reader.onerror=()=>reject(new Error('Gagal membaca gambar.'));
    reader.readAsDataURL(blob);
  });
}
async function compressDepositProof(file){
  if(!file)throw new Error('Bukti transfer wajib diunggah.');
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Format gambar harus JPG, PNG, atau WEBP.');
  if(file.size>8*1024*1024)throw new Error('Ukuran gambar sumber maksimal 8 MB.');
  const maxBytes=512*1024;
  if(file.size<=maxBytes)return await readProofDataUrl(file);
  const bitmap=await createImageBitmap(file);
  try{
    let scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
    let width=Math.max(1,Math.round(bitmap.width*scale)),height=Math.max(1,Math.round(bitmap.height*scale));
    let quality=0.9,output=null;
    for(let attempt=0;attempt<7;attempt++){
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const context=canvas.getContext('2d');if(!context)throw new Error('Browser tidak dapat memproses gambar.');
      context.fillStyle='#ffffff';context.fillRect(0,0,width,height);context.drawImage(bitmap,0,0,width,height);
      output=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
      if(output&&output.size<=maxBytes)break;
      if(quality>0.72)quality-=0.06;else{width=Math.max(1,Math.round(width*0.84));height=Math.max(1,Math.round(height*0.84));quality=0.82;}
    }
    if(!output||output.size>maxBytes)throw new Error('Gambar masih terlalu besar. Pilih gambar yang lebih kecil.');
    const dataUrl=await readProofDataUrl(output);
    if(dataUrl.length>700000)throw new Error('Bukti setelah kompresi masih terlalu besar.');
    return dataUrl;
  }finally{bitmap.close();}
}
async function loadExchangeRate(){
 const panel=$('#exchange-rate');if(!panel)return;
 panel.textContent='Memuat kurs live…';
 try{
  const result=await api('/api/market?rates=exchange'),rate=Number(result.data&&result.data.rate);
  if(!Number.isFinite(rate)||rate<=0)throw new Error('Kurs live tidak valid.');
  state.exchangeRate=rate;state.exchangeRateSource=String(result.data.source||'ExchangeRate-API');state.exchangeRateUpdatedAt=result.data.updatedAt||new Date().toISOString();
  panel.innerHTML='<div><span>Kurs</span><b>1 USDT = Rp '+money(rate,2)+'</b></div><small>Sumber: '+esc(state.exchangeRateSource)+' · '+new Date(state.exchangeRateUpdatedAt).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})+'</small>';
  updateExchangePreview();
 }catch(error){const current=$('#exchange-rate');if(current)current.innerHTML='<div><span>Kurs</span><b>Kurs live tidak tersedia</b></div><small>'+esc(error.message||'Kurs live belum tersedia.')+'</small>';}
}
function updateExchangePreview(){
 const field=$('#exchange-amount'),output=$('#exchange-received');if(!field||!output)return;
 const from=state.exchangeFrom||'IDR',rate=Number(state.exchangeRate||0),amount=Number(String(field.value||'').replace(',','.'));
 const received=rate>0&&Number.isFinite(amount)&&amount>0?(from==='IDR'?amount/rate:amount*rate):0;
 output.value=from==='IDR'?(received>0?received.toFixed(5):'0.00000'):(received>0?'Rp '+money(received,0):'Rp 0');
}
function transactionHistoryRows(){
 const rows=Array.isArray(state.transactions)?state.transactions:[];
 const query=String(state.txSearch||'').trim().toLowerCase(),filter=state.txFilter||'all';
 const filtered=rows.filter(function(item){
  const type=String(item.type||'adjustment');
  if(filter==='deposit'&&type!=='deposit')return false;
  if(filter==='withdraw'&&type!=='withdraw')return false;
  if(filter==='trade'&&!type.startsWith('trade_'))return false;
  if(filter==='exchange'&&type!=='exchange')return false;
  if(!query)return true;
  return [item.id,item.type,item.event_type,item.asset,item.status,item.note,item.detail,item.amount].join(' ').toLowerCase().includes(query);
 });
 if(!filtered.length)return '<div class="nx-history-empty"><span>▤</span><b>'+(rows.length?'Tidak ada transaksi yang cocok':'Belum ada transaksi')+'</b><small>'+(rows.length?'Ubah pencarian atau filter transaksi.':'Aktivitas transaksi akan tampil di sini.')+'</small></div>';
 return filtered.map(function(item){
  let detail={};try{detail=JSON.parse(item.detail||'{}')}catch{}
  const type=String(item.type||'adjustment'),status=String(item.status||'completed').toLowerCase();
  const statusText=status==='pending'?'Menunggu':status==='approved'?'Disetujui':status==='rejected'?'Ditolak':status==='settled'?'Selesai':status==='failed'?'Gagal':'Selesai';
  const asset=String(item.asset||'').toUpperCase(),amount=Number(item.amount??item.available??0);
  const trade=type==='trade_pending'||type==='trade_settled',margin=Number(detail.margin??amount);
  const profit=detail.profitLoss===undefined?null:Number(detail.profitLoss),returned=detail.returnedBalance===undefined?null:Number(detail.returnedBalance);
  const delta=returned===null?null:Number((returned-margin).toFixed(4));
  let title=String(item.event_type||type).replaceAll('_',' ');
  if(type==='deposit')title='Deposit';if(type==='withdraw')title='Withdraw';if(type==='exchange')title='Exchange';if(trade)title='Trade';
  let amountText=asset==='IDR'?'Rp '+money(amount,0):money(amount,asset==='BTC'||asset==='ETH'?8:4)+' '+asset,extra='';
  if(trade){
   amountText=money(margin,4)+' USDT';
   extra='<div class="nx-tx-details"><div class="nx-tx-instrument"><b>'+esc(detail.symbol||asset)+'/USDT</b><span class="'+(String(detail.direction||'').toLowerCase()==='short'?'is-short':'is-long')+'">'+esc(String(detail.direction||'').toUpperCase())+'</span></div>'+
    '<div class="nx-tx-detail-row"><span>Margin dipotong</span><b class="negative">-'+money(margin,4)+' USDT</b></div>'+
    (profit===null?'':'<div class="nx-tx-detail-row"><span>Profit / Loss</span><b class="'+(profit>0?'positive':profit<0?'negative':'neutral')+'">'+(profit>0?'+':'')+money(profit,4)+' USDT</b></div>')+
    (returned===null?'':'<div class="nx-tx-detail-row"><span>Saldo kembali</span><b class="positive">'+money(returned,4)+' USDT</b></div>')+
    (delta===null?'':'<div class="nx-tx-detail-row nx-tx-balance"><span>Perubahan saldo</span><b class="'+(delta>0?'positive':delta<0?'negative':'neutral')+'">'+(delta>0?'+':'')+money(delta,4)+' USDT</b></div>')+
    (status==='pending'?'<small class="nx-tx-pending-note">Menunggu penyelesaian Admin.</small>':'')+
    (detail.settlementNote?'<small class="nx-tx-pending-note">Catatan: '+esc(detail.settlementNote)+'</small>':'')+'</div>';
  }else if(type==='exchange'){
   extra='<div class="nx-tx-details"><div class="nx-tx-detail-row"><span>Dikirim ('+esc(detail.from||'')+')</span><b class="negative">-'+money(detail.sentAmount,4)+' '+esc(detail.from||'')+'</b></div><div class="nx-tx-detail-row"><span>Diterima ('+esc(detail.to||'')+')</span><b class="positive">+'+money(detail.receivedAmount,4)+' '+esc(detail.to||'')+'</b></div></div>';
  }else if(type==='deposit'||type==='withdraw'){
   extra='<div class="nx-tx-details">'+(item.note?'<small>'+esc(item.note)+'</small>':'')+(detail.reviewNote?'<small>Catatan Admin: '+esc(detail.reviewNote)+'</small>':'')+'</div>';
  }else if(item.note)extra='<div class="nx-tx-details"><small>'+esc(item.note)+'</small></div>';
  const positive=(type==='deposit'&&(status==='approved'||status==='completed'))||type==='exchange';
  const negative=type==='withdraw'&&status!=='rejected';
  const date=new Date(item.created_at||Date.now()).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return '<article class="nx-history-card"><div class="nx-history-head"><b>'+esc(title)+'</b><span class="nx-status '+(status==='pending'?'pending':status==='rejected'||status==='failed'?'rejected':'settled')+'">'+statusText+'</span></div><div class="nx-history-amount"><b class="'+(positive?'positive':negative?'negative':'')+'">'+(positive?'+':negative?'-':'')+amountText+'</b><small>'+esc(asset)+' · '+esc(String(item.id||'').slice(0,12))+'</small></div>'+extra+'<div class="nx-history-date">'+esc(date)+'</div></article>';
 }).join('');
}
function depositView(){state.txTab='deposit';return '<div class="nx-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE</small><b>Deposit IDR</b></span></header><section class="card">'+txPanel()+'</section></div>';}
function exchangeView(){
 const from=state.exchangeFrom||'IDR',to=from==='IDR'?'USDT':'IDR';
 const source=state.wallet.find(w=>w.asset===from)||{available:0,locked:0};
 const target=state.wallet.find(w=>w.asset===to)||{available:0,locked:0};
 const bal=Number(source.available||0),rate=Number(state.exchangeRate||0);
 const amount=Number(String(state.exchangeAmount||'').replace(',','.'));
 const received=rate>0&&amount>0?(from==='IDR'?amount/rate:amount*rate):0;
 const fromBalance=from==='IDR'?'Rp '+money(bal,0):money(bal,5);
 const toBalance=to==='IDR'?'Rp '+money(Number(target.available||0),0):money(Number(target.available||0),5);
 const preview=to==='IDR'?'Rp '+money(received,0):received.toFixed(5);
 const time=state.exchangeRateUpdatedAt?new Date(state.exchangeRateUpdatedAt).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}):'';
 return '<div class="nx-page nx-exchange-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE ++</small><b>Transfer</b></span></header>'+
 '<section class="nx-exchange-heading"><h2>Penukaran Mata Uang</h2><span>'+from+' TO '+to+'</span></section>'+
 '<form id="exchange-form" class="nx-exchange-form"><input type="hidden" name="fromAsset" value="'+from+'"><input type="hidden" name="toAsset" value="'+to+'">'+
 '<section class="nx-exchange-card"><div class="nx-exchange-card-head"><span>Dari</span><b>Saldo: '+fromBalance+'</b></div><div class="nx-exchange-input-row"><span class="nx-exchange-asset '+(from==='IDR'?'is-idr':'')+'">'+(from==='IDR'?'<b>Rp</b> IDR':'USDT')+'</span><input id="exchange-amount" name="amount" type="number" min="0" step="'+(from==='IDR'?'1':'0.01')+'" inputmode="decimal" placeholder="0" value="'+esc(state.exchangeAmount||'')+'" required></div>'+
 (from==='IDR'?'<label class="nx-exchange-all"><input id="exchange-all" type="checkbox" '+(state.exchangeUseAll?'checked':'')+'><span>Semua (gunakan seluruh saldo IDR)</span></label>':'')+'</section>'+
 '<button type="button" class="nx-exchange-switch" data-exchange-switch aria-label="Tukar arah penukaran">⇄</button>'+
 '<section class="nx-exchange-card nx-exchange-to"><div class="nx-exchange-card-head"><span>Ke</span><b>Saldo: '+toBalance+'</b></div><div class="nx-exchange-input-row"><span class="nx-exchange-asset">'+to+'</span><input id="exchange-received" type="text" value="'+preview+'" readonly></div></section>'+
 '<section id="exchange-rate" class="nx-exchange-rate"><div><span>Kurs</span><b>'+(rate>0?'1 USDT = Rp '+money(rate,2):'Memuat kurs...')+'</b></div><small>'+(state.exchangeRateSource?'Sumber: '+esc(state.exchangeRateSource):'Mengambil kurs dari penyedia live')+(time?' · '+time:'')+'</small></section>'+
 '<button type="submit" class="nx-exchange-submit">Konfirmasi Penukaran</button></form></div>';
}
function withdrawView(){state.txTab='withdraw';return '<div class="nx-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE</small><b>Withdraw IDR</b></span></header><section class="card">'+txPanel()+'</section></div>';}
function txPanel(){
  const tab=state.txTab||'deposit';
  const idrWallet=state.wallet.find(function(w){return w.asset==='IDR';})||{available:0,locked:0};
  const bankList=['BCA','BNI','BRI','MANDIRI','CIMB NIAGA','DANAMON','JAGO','PERMATA','BSI','MEGA','BTN','OCBC','OVO','GOPAY','DANA'];
  if(tab==='history')return '<div class="row between"><h3>Riwayat Aktivitas</h3><button type="button" class="ghost" data-refresh>Refresh</button></div><div class="formgrid"><div><label>Pencarian</label><input id="transaction-search" value="'+esc(state.txSearch||'')+'" placeholder="ID, aset, jenis transaksi"></div><div><label>Filter Jenis</label><select id="transaction-filter"><option value="all" '+((state.txFilter||'all')==='all'?'selected':'')+'>Semua Aktivitas</option><option value="deposit" '+(state.txFilter==='deposit'?'selected':'')+'>Deposit</option><option value="withdraw" '+(state.txFilter==='withdraw'?'selected':'')+'>Withdrawal</option><option value="trade" '+(state.txFilter==='trade'?'selected':'')+'>Trading</option><option value="exchange" '+(state.txFilter==='exchange'?'selected':'')+'>Exchange</option><option value="adjustment" '+(state.txFilter==='adjustment'?'selected':'')+'>Penyesuaian / Registrasi</option></select></div></div><div id="tx-results">'+transactionHistoryRows()+'</div>';
  if(tab==='exchange')return '<h3>Transfer dan Exchange Aset</h3><div id="exchange-rate" class="notice">Memuat kurs USDT/IDR live…</div><form id="exchange-form"><label>Dari Aset</label><select name="fromAsset">'+['IDR','USDT','BTC','ETH','HT','TEST'].map(function(a){return '<option value="'+a+'" '+(a==='IDR'?'selected':'')+(a==='TEST'?' disabled':'')+'>'+a+'</option>';}).join('')+'</select><label>Ke Aset</label><select name="toAsset">'+['USDT','IDR','BTC','ETH','HT','TEST'].map(function(a){return '<option value="'+a+'" '+(a==='TEST'?' disabled':'')+'>'+a+'</option>';}).join('')+'</select><label>Nominal</label><input name="amount" inputmode="decimal" placeholder="Masukkan nominal" required><p class="tiny">USDT memakai kurs IDR live. BTC dan ETH mengikuti ticker live dikalikan kurs USDT/IDR. HT mengikuti referensi ShariaEarn. TEST tidak termasuk daftar Pasar Populer dan belum memiliki kurs yang didukung gambar acuan.</p><button style="width:100%;margin-top:12px">Konfirmasi Exchange</button></form>';
  if(tab==='withdraw'){
    const verified=Number(state.user.is_verified)===1&&Boolean(state.user.account_number);
    const bankInfo='<div class="listrow"><div class="row between"><span class="muted">Bank</span><b>'+esc(state.user.bank||'-')+'</b></div><div class="row between"><span class="muted">No. rekening</span><b>'+esc(maskPrivateValue(state.user.account_number,state.showBankAccount))+'</b></div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(state.user.account_number||'')+'">Salin Rekening</button></div><div class="row between"><span class="muted">Atas nama</span><b>'+esc(state.user.account_name||'-')+'</b></div></div>';
    return '<h3>Ajukan Withdrawal IDR</h3><div class="row between"><span class="muted">Saldo IDR tersedia</span><b>Rp '+money(idrWallet.available,0)+'</b></div>'+bankInfo+(verified?'<form id="withdraw-form"><input type="hidden" name="asset" value="IDR"><label>Nominal penarikan (IDR)</label><input name="amount" inputmode="numeric" pattern="[0-9]+" placeholder="100000" required><button style="width:100%;margin-top:12px">Ajukan Penarikan IDR</button></form>':'<div class="notice">Rekening harus terikat dan disetujui Admin pada deposit pertama sebelum withdrawal dapat diajukan.</div>')+'<div class="notice">Dana akan ditahan sampai keputusan Admin. Pengiriman bank eksternal diproses manual dan tidak ada pencairan bank otomatis.</div>';
  }
  const bound=Boolean(state.user.account_number);
  const bankBinding=bound
    ? '<div class="notice"><b>Rekening Penarikan Terikat</b><div class="tiny">'+esc(state.user.bank||'')+' · '+esc(maskPrivateValue(state.user.account_number,state.showBankAccount))+' · '+esc(state.user.account_name||'')+'</div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(state.user.account_number||'')+'">Salin Rekening</button></div></div>'
    : '<h3>Rekening Penarikan</h3><p class="tiny">Data rekening deposit pertama menjadi rekening withdrawal tetap setelah diperiksa Admin.</p><label>Pilih Bank / E-Wallet</label><select name="bank" required><option value="">Pilih bank</option>'+bankList.map(function(b){return '<option value="'+esc(b)+'">'+esc(b)+'</option>';}).join('')+'</select><label>Nomor Rekening</label><input name="accountNumber" inputmode="numeric" placeholder="1234567890" required><label>Nama Pemilik Rekening</label><input name="accountName" placeholder="Nama sesuai rekening" required>';
  return '<h3>Ajukan Deposit IDR</h3><div class="row between"><span class="muted">Saldo IDR saat ini</span><b>Rp '+money(idrWallet.available,0)+'</b></div><form id="deposit-form">'+bankBinding+'<input type="hidden" name="asset" value="IDR"><input type="hidden" name="method" value="Rekening Pribadi"><label>Jumlah Deposit IDR (minimum Rp 2.000.000)</label><input name="amount" inputmode="numeric" pattern="[0-9]+" min="2000000" placeholder="2000000" required><div class="presets">'+[2000000,3000000,5000000,10000000].map(function(v){return '<button type="button" class="secondary" data-deposit-preset="'+v+'">Rp '+money(v,0)+'</button>';}).join('')+'</div><label>Bukti Transfer (JPG / PNG / WEBP)</label><input name="proof" type="file" accept="image/jpeg,image/png,image/webp" required><div class="tiny">Ukuran sumber maksimal 8 MB, dikompres otomatis hingga maksimal 500 KB.</div><label>Catatan referensi (opsional)</label><input name="referenceNote" maxlength="180" placeholder="Nama pengirim / catatan"><button style="width:100%;margin-top:12px">Kirim Bukti Deposit</button></form><div class="notice">Permintaan deposit berstatus PENDING. Saldo IDR hanya ditambahkan setelah Admin memeriksa bukti transfer dan menyetujui permintaan.</div>';
}
async function adminView(){
  const [o,d,w,u,p,t,a,ac,inv]=await Promise.all([api('/api/admin/overview'),api('/api/admin/deposits'),api('/api/admin/withdrawals'),api('/api/admin/users'),api('/api/admin/positions'),api('/api/admin/trades'),api('/api/admin/audit'),api('/api/admin/accounts'),api('/api/admin/invites')]);
  const stats=o.stats||{};
  let html='<div class="kicker">CONTROL CENTER</div><div class="row between"><h1 class="title">Admin Console</h1><div class="actions" style="margin-top:0"><button class="ghost" data-refresh>Refresh</button><button type="button" class="ghost" id="logout">Keluar</button></div></div><nav class="tabs admin-tabs" aria-label="Navigasi Admin">'+[['dashboard','Ringkasan'],['deposits','Deposit'],['withdrawals','Withdrawal'],['trading','Trading'],['wallet','Saldo'],['users','Pengguna'],['accounts','Rekening'],['invites','Undangan'],['audit','Audit']].map(function(x){return '<button type="button" class="'+(x[0]===(state.adminTab||'dashboard')?'active':'secondary')+'" data-admin-tab="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</nav><div class="grid">';
  const statLabels={users:'Total User',verifiedUsers:'Terverifikasi',unverifiedUsers:'Belum Terverifikasi',frozenUsers:'Akun Dibekukan',openPositions:'Trade Pending',settledTrades:'Trade Selesai',pendingDeposits:'Deposit Pending',approvedDeposits:'Deposit Disetujui',approvedDepositIdr:'Total Deposit IDR',pendingWithdrawals:'Withdrawal Pending',approvedWithdrawals:'Withdrawal Disetujui',approvedWithdrawalIdr:'Total Withdrawal IDR',ledgerEntries:'Ledger Entries',walletUsdt:'Total Wallet USDT',walletIdr:'Total Wallet IDR'};
  html+='<div data-admin-panel="dashboard" class="span12"><div class="grid">';html+=Object.entries(stats).map(function(pair){const k=pair[0],v=Number(pair[1]||0);const label=statLabels[k]||k;const value=k==='approvedDepositIdr'||k==='approvedWithdrawalIdr'||k==='walletIdr'?'Rp '+money(v,0):k==='walletUsdt'?money(v,2)+' USDT':String(pair[1]);return '<section class="card span4"><div class="tiny">'+esc(label)+'</div><div class="balance" style="font-size:28px">'+esc(value)+'</div></section>';}).join('');html+='</div></div>';
  html+='<section data-admin-panel="deposits" class="card span12"><h3>Deposit IDR · Bukti Transfer</h3>'+((d.deposits||[]).map(function(x){
    const bank=[x.bank,x.account_number,x.account_name].filter(Boolean).join(' · ');
    const proof=Number(x.proofAvailable)===1?'<div class="proof-block"><button type="button" class="secondary" data-proof="'+esc(x.id)+'">Tampilkan bukti transfer</button><div id="proof-'+esc(x.id)+'"></div></div>':'<div class="tiny">Bukti transfer belum tersedia.</div>';
    return '<div class="listrow"><b>'+esc(x.display_name)+' · '+esc(x.phone||x.email||'')+' · Rp '+money(x.amount,0)+'</b><div class="tiny">'+esc(x.status)+' · '+esc(x.method||'Rekening Pribadi')+' · '+esc(x.reference_note||'')+'</div><div class="tiny">Rekening penarikan: '+esc(bank||'Belum terikat')+'</div>'+proof+(x.status==='PENDING'?'<div class="actions"><button data-review="deposit:approve:'+esc(x.id)+'">Approve</button><button class="danger" data-review="deposit:reject:'+esc(x.id)+'">Reject</button></div>':'')+'</div>';
  }).join('')||'<div class="empty">Tidak ada deposit IDR.</div>')+'</section>';
  html+='<section data-admin-panel="withdrawals" class="card span6"><h3>Withdrawal IDR</h3>'+((w.withdrawals||[]).map(function(x){return '<div class="listrow"><b>'+esc(x.display_name)+' · Rp '+money(x.amount,0)+'</b><div class="tiny">'+esc(x.status)+' · '+esc(x.destination)+'</div>'+(x.status==='PENDING'?'<div class="actions"><button data-review="withdrawal:approve:'+esc(x.id)+'">Approve</button><button class="danger" data-review="withdrawal:reject:'+esc(x.id)+'">Reject</button></div>':'')+'</div>';}).join('')||'<div class="empty">Tidak ada withdrawal.</div>')+'</section>';
  html+='<section data-admin-panel="trading" class="card span6"><h3>Trade Menunggu Settlement</h3>'+((t.trades||[]).map(function(x){
    return '<div class="listrow"><b>'+esc(x.display_name)+' · '+esc(x.phone||'')+' · '+esc(x.side)+' '+esc(x.symbol)+'</b><div class="tiny">Margin '+money(x.margin,4)+' USDT · '+money(x.multiplier_x||x.leverage,2)+'X · '+money(Number(x.hands_units||0)/100000000,4)+' tangan · Entry '+money(x.entry_price,4)+' · '+new Date(x.opened_at).toLocaleString('id-ID')+'</div><form class="formgrid" id="admin-trade-settle-'+esc(x.id)+'-form"><input type="hidden" name="positionId" value="'+esc(x.id)+'"><div><label>Profit / Loss (USDT)</label><input name="profitLoss" inputmode="decimal" placeholder="0 atau -0,50" required></div><div><label>Catatan Admin</label><input name="note" maxlength="180" placeholder="Catatan settlement"></div><div style="grid-column:1/-1"><button type="submit">Settle dan kembalikan margin</button></div></form></div>';
  }).join('')||'<div class="empty">Tidak ada trade menunggu settlement.</div>')+'</section>';
  html+='<section data-admin-panel="wallet" class="card span12"><h3>Penyesuaian Saldo Manual</h3><div class="notice">Setiap penyesuaian membutuhkan alasan dan otomatis masuk ledger serta audit log. Hanya saldo simulasi.</div><form id="admin-adjust-form" class="formgrid"><div><label>Pengguna</label><select name="userId" required>'+((u.users||[]).map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.display_name)+' · '+esc(x.phone||x.email)+'</option>';}).join(''))+'</select></div><div><label>Aset</label><select name="asset">'+['IDR','USDT','BTC','ETH','BNB','SOL','XRP','DOGE'].map(function(a){return '<option>'+a+'</option>';}).join('')+'</select></div><div><label>Arah</label><select name="direction"><option value="ADD">Tambah</option><option value="SUBTRACT">Kurangi</option></select></div><div><label>Nominal</label><input name="amount" inputmode="decimal" placeholder="0,01" required></div><div style="grid-column:1/-1"><label>Alasan (minimal 5 karakter)</label><input name="note" minlength="5" maxlength="180" required></div><div style="grid-column:1/-1"><button type="submit">Simpan penyesuaian saldo</button></div></form></section>';
  html+='<section data-admin-panel="trading" class="card span12"><h3>Monitoring Posisi Trading</h3>'+((p.positions||[]).length?(p.positions||[]).map(function(x){return '<div class="listrow row between"><div><b>'+esc(x.email||x.phone)+' · '+esc(x.side)+' '+esc(x.symbol)+'</b><div class="tiny">'+esc(x.status)+' · Margin '+money(Number(x.margin_units)/100000000,4)+' USDT · '+esc(x.leverage)+'x · Entry '+money(x.entry_price,2)+'</div></div><span class="tag">'+(x.status==='OPEN'?'Menunggu admin':'Closed')+'</span></div>';}).join(''):'<div class="empty">Belum ada posisi trading.</div>')+'</section>';
  html+='<section data-admin-panel="users" class="card span12"><h3>Pengguna</h3>'+((u.users||[]).map(function(x){const frozen=x.status==='FROZEN';return '<div class="listrow row between"><div><b>'+esc(x.display_name)+'</b><div class="tiny">'+esc(x.phone||x.email)+' · '+esc(x.role)+' · '+esc(x.status)+'</div></div><div class="actions"><span class="tag">'+money(Number(x.total_units_usdt)/100000000,2)+' USDT</span>'+(x.role==='user'?'<button type="button" class="'+(frozen?'secondary':'danger')+'" data-user-status="'+esc(x.id)+'|'+(frozen?'ACTIVE':'FROZEN')+'">'+(frozen?'Aktifkan':'Bekukan')+'</button>':'')+'</div></div>';}).join('')||'<div class="empty">Belum ada pengguna.</div>')+'</section>';
  html+='<section data-admin-panel="accounts" class="card span12"><div class="row between"><h3>Rekening Pengguna</h3><span class="pill">'+(ac.accounts||[]).length+' rekening</span></div>'+((ac.accounts||[]).map(function(x){return '<div class="listrow row between"><div><b>'+esc(x.display_name)+' · '+esc(x.phone||'')+'</b><div class="tiny">'+esc(x.bank||'-')+' · '+esc(x.account_number||'-')+' · '+esc(x.account_name||'-')+'</div><div class="tiny">'+(Number(x.is_verified)===1?'TERIKAT':'BELUM TERVERIFIKASI')+' · '+Number(x.transaction_count||0)+' transaksi</div></div><span class="tag">USDT '+money(Number(x.total_units_usdt)/100000000,2)+' · IDR '+money(Number(x.total_units_idr),0)+'</span></div>';}).join('')||'<div class="empty">Belum ada rekening yang terikat.</div>')+'</section>';
  html+='<section data-admin-panel="invites" class="card span12"><div class="row between"><div><h3>Kode Undangan User</h3><div class="tiny">Kode satu kali hanya ditampilkan saat dibuat. Database menyimpan SHA-256, bukan kode mentah.</div></div><span class="pill">ADMIN ONLY</span></div><form id="admin-invite-form" class="formgrid"><div><button type="submit">Buat Kode Undangan</button></div></form>'+
  (state.adminInviteCode?'<div class="notice" style="margin-top:12px"><b>Kode baru, salin sekarang:</b><div class="row between" style="margin-top:8px"><code>'+esc(state.adminInviteCode)+'</code><button type="button" class="secondary" data-copy-value="'+esc(state.adminInviteCode)+'">Salin</button></div><div class="tiny">Kode hanya dapat digunakan satu kali. Setelah panel dimuat ulang, kode mentah tidak dapat dilihat kembali.</div></div>':'')+
  '<div class="listrow"><b>Riwayat kode undangan</b><div class="tiny">Hanya status dan waktu. Hash maupun kode mentah tidak ditampilkan.</div></div>'+
  ((inv.invites||[]).map(function(x){const used=Number(x.use_count)>0,active=Number(x.is_active)===1;const status=!active?'NONAKTIF':used?'SUDAH DIPAKAI':'AKTIF · BELUM DIPAKAI';return '<div class="listrow row between"><div><b>'+status+'</b><div class="tiny">Dibuat: '+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</div><div class="tiny">'+(x.last_used_at?'Dipakai: '+new Date(x.last_used_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}):'Belum digunakan')+'</div></div><span class="tag">'+(active&&!used?'1 kali pakai':'Selesai')+'</span></div>';}).join('')||'<div class="empty">Belum ada kode undangan.</div>')+'</section>';
  html+='<section data-admin-panel="audit" class="card span12"><h3>Audit Log Admin</h3>'+((a.logs||[]).map(function(x){let meta={};try{meta=JSON.parse(x.metadata_json||'{}')}catch{}const req=meta.request||{};const location=[req.city,req.region,req.country].filter(Boolean).join(', ');return '<div class="listrow"><div class="row between"><b>'+esc(x.action)+'</b><span class="tiny">'+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</span></div><div class="tiny">'+esc(x.actor_email||'Admin')+' · '+esc(req.ip||'IP belum tercatat')+' · '+esc(location||'Lokasi belum tersedia')+'</div></div>';}).join('')||'<div class="empty">Belum ada audit log Admin.</div>')+'</section>';
  return html;
}

async function ownerView(){
  const params=new URLSearchParams({type:state.ownerActivityType,limit:'50',offset:String(state.ownerActivityOffset)});
  if(state.ownerActivitySearch)params.set('search',state.ownerActivitySearch);
  if(state.ownerActivityFrom)params.set('from',state.ownerActivityFrom);
  if(state.ownerActivityTo)params.set('to',state.ownerActivityTo);
  const [activity,audit,system]=await Promise.all([
    api('/api/owner/activity?'+params.toString()),
    api('/api/owner/audit'),
    api('/api/owner/system')
  ]);
  state.systemPaused=Boolean(system.system&&system.system.paused);
  state.systemPauseReason=system.system&&system.system.reason||'';
  const data=activity.data||{};
  const summary=data.summary||{deposits:{count:0,amount:0},withdrawals:{count:0,byAsset:[]}};
  const withdrawalTotal=(summary.withdrawals.byAsset||[]).map(function(x){
    return String(x.asset).toUpperCase()==='IDR'?'Rp '+money(x.amount,0):money(x.amount,8)+' '+String(x.asset).toUpperCase();
  }).join(' · ')||'Belum ada withdrawal yang disetujui';
  const items=(data.items||[]).map(function(x){
    const amount=String(x.asset).toUpperCase()==='IDR'?'Rp '+money(x.amount,0):money(x.amount,8)+' '+String(x.asset).toUpperCase();
    const date=x.reviewedAt||x.createdAt;
    const timestamp=date?new Date(date).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}):'Belum tercatat';
    const userLocation=[x.userCity,x.userRegion,x.userCountry].filter(Boolean).join(', ');
    const reviewerLocation=[x.reviewerCity,x.reviewerRegion,x.reviewerCountry].filter(Boolean).join(', ');
    return '<tr><td class="px-3 py-3">'+(x.type==='deposit'?'Deposit':'Withdrawal')+'</td><td class="px-3 py-3"><b>'+amount+'</b></td><td class="px-3 py-3">'+esc(x.userPhone||'-')+'</td><td class="px-3 py-3">'+esc(x.bank||'-')+'<div class="tiny">'+esc(x.accountNumber||'-')+'</div></td><td class="px-3 py-3">'+esc(x.status)+'<div class="tiny">'+esc(x.reviewedBy||'-')+'</div></td><td class="px-3 py-3">'+esc(timestamp)+'</td><td class="px-3 py-3">'+esc(x.userIp||'Belum tercatat')+'<div class="tiny">'+esc(userLocation||'Lokasi belum tersedia')+'</div></td><td class="px-3 py-3">'+esc(x.reviewerIp||'Belum tercatat')+'<div class="tiny">'+esc(reviewerLocation||'Lokasi belum tersedia')+'</div></td><td class="px-3 py-3">'+(x.type==='deposit'&&x.proofAvailable?'<button type="button" class="secondary" data-owner-proof="'+esc(x.id)+'">Lihat bukti</button><div id="owner-proof-'+esc(x.id)+'"></div>':'Belum tersedia')+'</td></tr>';
  }).join('');
  const filters='<form id="owner-activity-filter-form" class="formgrid"><div><label>Cari ID / nomor HP / bank / rekening</label><input name="search" maxlength="100" value="'+esc(state.ownerActivitySearch)+'" placeholder="Kata pencarian"></div><div><label>Dari tanggal</label><input type="date" name="from" value="'+esc(state.ownerActivityFrom)+'"></div><div><label>Sampai tanggal</label><input type="date" name="to" value="'+esc(state.ownerActivityTo)+'" min="'+esc(state.ownerActivityFrom)+'"></div><div><button type="submit">Terapkan Filter</button></div><div><button type="button" class="secondary" data-owner-reset>Reset</button></div></form>';
  const typeButtons='<div class="actions"><button class="'+(state.ownerActivityType==='all'?'':'secondary')+'" data-owner-type="all">Semua</button><button class="'+(state.ownerActivityType==='deposit'?'':'secondary')+'" data-owner-type="deposit">Deposit</button><button class="'+(state.ownerActivityType==='withdraw'?'':'secondary')+'" data-owner-type="withdraw">Withdrawal</button></div>';
  const pagination='<div class="row between"><span class="tiny">Menampilkan '+(data.total?state.ownerActivityOffset+1:0)+'–'+Math.min(state.ownerActivityOffset+50,Number(data.total||0))+' dari '+Number(data.total||0)+' transaksi</span><div class="actions"><button type="button" class="secondary" data-owner-page="prev" '+(state.ownerActivityOffset<=0?'disabled':'')+'>Sebelumnya</button><button type="button" class="secondary" data-owner-page="next" '+(state.ownerActivityOffset+50>=Number(data.total||0)?'disabled':'')+'>Berikutnya</button></div></div>';
  const auditRows=(audit.logs||[]).slice(0,50).map(function(x){let meta={};try{meta=JSON.parse(x.metadata_json||'{}')}catch{}const req=meta.request||{};const place=[req.city,req.region,req.country].filter(Boolean).join(', ');return '<div class="listrow"><div class="row between"><b>'+esc(x.action)+'</b><span class="tiny">'+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</span></div><div class="tiny">'+esc(x.actor_email||'System')+' · '+esc(x.entity_type)+' '+esc(x.entity_id||'')+'</div><div class="tiny">IP: '+esc(req.ip||'Belum tercatat')+' · Lokasi: '+esc(place||'Belum tersedia')+'</div><div class="tiny">'+esc(JSON.stringify(meta))+'</div></div>';}).join('');
  const systemPanel='<section class="card span12"><div class="row between"><div><h3>Kontrol Sistem</h3><div class="tiny">Status: <b>'+(state.systemPaused?'PAUSED':'ACTIVE')+'</b></div><div class="tiny">'+esc(state.systemPauseReason||'Aplikasi berjalan normal.')+'</div></div><span class="pill">OWNER ONLY</span></div><form id="owner-system-form" class="formgrid"><input type="hidden" name="paused" value="'+(state.systemPaused?'false':'true')+'"><div style="grid-column:1/-1"><label>Alasan / catatan</label><input name="reason" maxlength="180" placeholder="Contoh: pemeriksaan transaksi" '+(state.systemPaused?'':'required minlength="5"')+'></div><div style="grid-column:1/-1"><button type="submit" class="'+(state.systemPaused?'secondary':'danger')+'">'+(state.systemPaused?'Resume Aplikasi':'Pause Seluruh Aplikasi')+'</button></div></form><div class="tiny">Ketika dijeda, seluruh perubahan dan transaksi User serta Admin dihentikan. Login, pemantauan, dan Resume oleh Owner tetap tersedia.</div></section>';
  return '<div class="kicker">NEXUS OWNER</div><div class="row between"><h1 class="title">Owner Console</h1><div class="actions" style="margin-top:0"><button class="ghost" data-refresh>Refresh</button><button type="button" class="ghost" id="logout">Keluar</button></div></div><div class="grid">' +systemPanel+'<section class="card span6"><div class="tiny">DEPOSIT DISETUJUI</div><div class="balance">'+Number(summary.deposits.count||0).toLocaleString('id-ID')+'</div><div class="muted">Total nominal: Rp '+money(summary.deposits.amount,0)+'</div></section><section class="card span6"><div class="tiny">WITHDRAWAL DISETUJUI</div><div class="balance">'+Number(summary.withdrawals.count||0).toLocaleString('id-ID')+'</div><div class="muted">Total nominal: '+esc(withdrawalTotal)+'</div></section><section class="card span12"><div class="row between"><div><h3>Aktivitas Transaksi</h3><div class="tiny">Data rekening dan nomor pengguna ditampilkan tersamarkan.</div></div></div>'+typeButtons+filters+'<div class="overflow-x-auto" style="margin-top:14px"><table class="w-full" style="min-width:1120px"><thead><tr><th class="px-3 py-3">Jenis</th><th class="px-3 py-3">Nominal</th><th class="px-3 py-3">Pengguna</th><th class="px-3 py-3">Rekening</th><th class="px-3 py-3">Status / Pemeriksa</th><th class="px-3 py-3">Waktu</th><th class="px-3 py-3">IP User / Lokasi</th><th class="px-3 py-3">IP Admin / Lokasi</th><th class="px-3 py-3">Bukti</th></tr></thead><tbody>'+(items||'<tr><td colspan="9" class="px-3 py-8 text-center">Belum ada transaksi.</td></tr>')+'</tbody></table></div>'+pagination+'</section><section class="card span12"><h3>Audit Log</h3>'+(auditRows||'<div class="empty">Belum ada aktivitas audit.</div>')+'</section></div>';
}

function maskPrivateValue(value,show){
  const text=String(value||'');
  if(!text)return '-';
  if(show)return text;
  if(text.length<=4)return '••••';
  return text.slice(0,2)+'••••••'+text.slice(-4);
}
function legacyProfileView(){
  const phone=String(state.user.phone||state.user.email||'');
  const account=String(state.user.account_number||'');
  const bankInfo=account
    ? '<section class="card span12"><h3>Rekening Penarikan</h3><div class="row between"><span class="muted">Status</span><b>'+(Number(state.user.is_verified)===1?'TERIKAT & DISETUJUI':'TERIKAT · MENUNGGU PERSETUJUAN')+'</b></div><div class="row between"><span class="muted">Bank</span><b>'+esc(state.user.bank||'-')+'</b></div><div class="row between"><span class="muted">No. rekening</span><b>'+esc(maskPrivateValue(account,state.showBankAccount))+'</b></div><div class="row between"><span class="muted">Atas nama</span><b>'+esc(state.user.account_name||'-')+'</b></div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(account)+'">Salin Nomor Rekening</button></div><div class="tiny">Rekening withdrawal dikunci dari deposit pertama.</div></section>'
    : '<section class="card span12"><h3>Rekening Penarikan</h3><p class="muted">Rekening akan diikat saat deposit IDR pertama diajukan dengan bukti transfer dan data rekening.</p><button data-page="deposit">Daftarkan Rekening melalui Deposit</button></section>';
  const idr=state.wallet.find(function(w){return w.asset==='IDR';})||{available:0,locked:0};
  const usdt=state.wallet.find(function(w){return w.asset==='USDT';})||{available:0,locked:0};
  const adminLinks=['admin','owner'].includes(state.user.role)?'<section class="card span12"><div class="row between"><div><h3>Administration</h3><div class="muted">Monitoring aktivitas dan persetujuan</div></div><button data-page="admin">Buka Admin</button></div>'+(state.user.role==='owner'?'<div class="actions"><button data-page="owner">Buka Owner Console</button></div>':'')+'</section>':'';
  return '<div class="kicker">ACCOUNT</div><h1 class="title">Profil & Keamanan</h1><div class="grid"><section class="card span6"><div class="brandmark">'+esc((state.user.display_name||'N')[0].toUpperCase())+'</div><h2>'+esc(state.user.display_name)+'</h2><div class="muted">Nomor WhatsApp: '+esc(maskPrivateValue(phone,state.showPhone))+'</div><div class="actions"><button type="button" class="ghost" data-reveal-phone>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(phone)+'">Salin Nomor</button></div><div class="actions"><span class="pill">'+esc(state.user.role.toUpperCase())+'</span><span class="pill">'+esc(state.user.status)+'</span><span class="pill">'+(Number(state.user.is_verified)===1?'TERVERIFIKASI':'BELUM TERVERIFIKASI')+'</span></div><form id="profile-form"><label>Nama tampilan</label><input name="name" value="'+esc(state.user.display_name)+'" required minlength="2"><button style="width:100%;margin-top:10px">Simpan Profil</button></form><button class="secondary" id="logout" style="width:100%;margin-top:12px">Keluar</button></section>'+
  '<section class="card span6"><h3>Ringkasan Wallet</h3><div class="tiny">Saldo IDR tersedia</div><div class="balance" style="font-size:28px">Rp '+money(idr.available,0)+'</div><div class="tiny">Saldo USDT tersedia</div><div class="balance" style="font-size:28px">'+money(usdt.available,4)+' USDT</div><div class="actions"><button data-page="deposit">Deposit</button><button class="secondary" data-page="withdraw">Withdraw</button></div><div class="actions"><button class="secondary" data-page="exchange">Transfer / Exchange</button><button class="secondary" data-page="transactions" data-tx-tab="history">Riwayat</button></div></section>'+bankInfo+
  '<section class="card span12"><h3>Keamanan Akun</h3><form id="password-form"><label>Password saat ini</label><input name="currentPassword" type="password" autocomplete="current-password" required><label>Password baru (10–128 karakter)</label><input name="newPassword" type="password" autocomplete="new-password" minlength="10" maxlength="128" required><button style="width:100%;margin-top:12px">Ubah Password</button></form><p class="tiny">Setelah perubahan password, sesi akun ini akan diperbarui oleh server.</p></section>'+adminLinks+'</div>';
}
function profileView(){
 if(state.user&&state.user.role!=='user')return legacyProfileView();
 const user=state.user||{}, phone=String(user.phone||user.email||''), account=String(user.account_number||'');
 const isVerified=Number(user.is_verified)===1||user.is_verified===true;
 const total=state.walletTotalIdr;
 const usdt=state.wallet.find(function(w){return w.asset==='USDT';})||{available:0,locked:0};
 const bank=account?
  '<section class="nx-profile-panel"><div class="nx-panel-heading"><span class="nx-panel-icon">▤</span><span><b>Rekening Terikat</b><small>Informasi rekening yang terdaftar</small></span><strong class="nx-status settled">TERKAIT</strong></div>'+
  '<div class="nx-profile-row"><span>Bank / E-Wallet</span><b>'+esc(user.bank||'—')+'</b></div>'+
  '<div class="nx-profile-row"><span>Nomor rekening</span><div class="nx-account-value"><b>'+esc(maskPrivateValue(account,state.showBankAccount))+'</b><button type="button" data-reveal-bank aria-label="Tampilkan / sembunyikan">◉</button><button type="button" data-copy-value="'+esc(account)+'" aria-label="Salin nomor rekening">▢</button></div></div>'+
  '<div class="nx-profile-row"><span>Atas nama</span><b>'+esc(user.account_name||'—')+'</b></div>'+
  '<div class="nx-account-note">Rekening ini mengikuti pengaturan rekening terikat aplikasi dan digunakan pada proses penarikan.</div></section>'
  :'<section class="nx-profile-panel"><div class="nx-panel-heading"><span class="nx-panel-icon">▤</span><span><b>Rekening Terikat</b><small>Informasi rekening yang terdaftar</small></span><strong class="nx-status pending">BELUM ADA</strong></div><div class="nx-empty-account"><b>Rekening belum terhubung</b><small>Informasi rekening akan muncul setelah mengikuti proses deposit pertama.</small><button type="button" data-page="deposit">Buka Deposit</button></div></section>';
 return '<div class="nx-page nx-profile"><header class="nx-page-title"><span><small>NEXUSTRADE ++</small><b>Profil &amp; Dompet</b></span><strong>Akun Saya</strong></header>'+
 '<section class="nx-profile-hero"><div class="nx-profile-account"><span class="nx-profile-logo">N</span><div><small>NOMOR AKUN</small><div class="nx-account-id"><b>'+esc(maskPhone(phone))+'</b><button type="button" data-copy-value="'+esc(phone)+'" aria-label="Salin nomor akun">▢</button></div><span class="nx-verified">'+(isVerified?'◈ TERVERIFIKASI':'◈ BELUM TERVERIFIKASI')+'</span></div></div>'+
 '<div class="nx-profile-total"><small>Total estimasi aset</small><b>'+(total===null||!Number.isFinite(Number(total))?'—':'Rp '+money(total,0))+'</b><span>Perkiraan setara '+money(Number(usdt.available||0)+Number(usdt.locked||0),4)+' USDT</span><i>▣</i></div></section>'+
 bank+
 '<section class="nx-profile-actions"><button type="button" data-page="deposit"><i>↓</i><b>Deposit</b></button><button type="button" data-page="withdraw"><i>↑</i><b>Withdraw</b></button><button type="button" data-page="exchange"><i>⇄</i><b>Transfer</b></button></section>'+
 '<section class="nx-menu-panel"><div class="nx-menu-heading"><b>Menu Akun</b><small>Akses cepat ke layanan akun</small></div>'+
 '<button type="button" data-page="transactions" data-tx-tab="history"><span>▤</span><span><b>Riwayat Transaksi</b><small>Lihat seluruh aktivitas saldo</small></span><i>›</i></button>'+
 '<button type="button" data-page="deposit"><span>↓</span><span><b>Deposit IDR</b><small>Kirim bukti pembayaran</small></span><i>›</i></button>'+
 '<button type="button" data-page="exchange"><span>⇄</span><span><b>Penukaran Mata Uang</b><small>Konversi antar aset</small></span><i>›</i></button>'+
 '<button type="button" data-page="withdraw"><span>↑</span><span><b>Withdraw</b><small>Ajukan penarikan saldo</small></span><i>›</i></button></section>'+
 '<section class="nx-security"><span>♢</span><div><b>Keamanan Akun</b><small>Jaga kerahasiaan kata sandi dan kode verifikasi. Nomor rekening ditampilkan tersamarkan sampai Anda memilih untuk melihatnya.</small></div></section>'+
 '<button type="button" id="logout" class="nx-logout">⇥ Keluar dari Akun</button></div>';
}
function applyAdminTab(){const active=state.adminTab||'dashboard';$$('[data-admin-panel]').forEach(panel=>{panel.style.display=panel.dataset.adminPanel===active?'':'none'});$$('[data-admin-tab]').forEach(button=>{const selected=button.dataset.adminTab===active;button.classList.toggle('active',selected);button.classList.toggle('secondary',!selected)});}
function render(){const app=$('#app');const userArea=Boolean(state.user&&state.user.role==='user'&&state.portal==='user');document.body.classList.toggle('auth-screen',!state.user);document.body.classList.toggle('trade-page-active',Boolean(state.user&&state.portal==='user'&&state.page==='trade'));$('#whoami').textContent=state.user?state.user.display_name+' · '+state.user.role:state.portal==='admin'?'Admin Login':state.portal==='owner'?'Owner Login':'Guest';$('#live-status').textContent=state.user?(state.marketLive?(state.marketStale?'MARKET STALE':'LIVE TICKER'):'MARKET UNAVAILABLE'):state.portal==='admin'?'ADMIN PORTAL':state.portal==='owner'?'OWNER PORTAL':'SANDBOX';document.title=state.user?'NexusTrade | '+String(state.user.role||'Account').toUpperCase():state.portal==='admin'?'Admin Login | NexusTrade':state.portal==='owner'?'Owner Login | NexusTrade':'NexusTrade | NEXUS';if(!state.user){$('#bottom').style.display='none';app.innerHTML=authView();return}$('#bottom').style.display=userArea?'block':'none';$$('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===state.page));const views={home:homeView,transactions:transactionsView,deposit:depositView,exchange:exchangeView,withdraw:withdrawView,trade:tradeView,profile:profileView,admin:()=>'<div class="empty">Memuat admin…</div>',owner:()=>'<div class="empty">Memuat owner console…</div>'};app.innerHTML=(views[state.page]||homeView)();if(state.page==='exchange'||(state.page==='transactions'&&state.txTab==='exchange'))loadExchangeRate();if(state.page==='trade')loadTradeMarket();else if(state.tradeMarketTimer){clearInterval(state.tradeMarketTimer);state.tradeMarketTimer=null;}if(state.page==='admin')adminView().then(html=>{if(state.page==='admin'){app.innerHTML=html;applyAdminTab()}}).catch(e=>{if(state.page==='admin')app.innerHTML='<section class="card"><h3>Dashboard Admin belum dapat dimuat</h3><p class="muted">'+esc(e.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';toast(e.message)});if(state.page==='owner'&&state.user.role==='owner')ownerView().then(html=>{if(state.page==='owner')app.innerHTML=html}).catch(e=>{if(state.page==='owner')app.innerHTML='<section class="card"><h3>Dashboard Owner belum dapat dimuat</h3><p class="muted">'+esc(e.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';toast(e.message)});if(state.page==='owner'&&state.user.role!=='owner'){state.page='home';render()}}
async function boot(){
  try{
    const endpoint=state.portal==='admin'?'/api/admin/login':state.portal==='owner'?'/api/owner/login':'/api/auth/me';
    const m=await api(endpoint);
    state.user=m.user;
    state.page=state.portal==='admin'?'admin':state.portal==='owner'?'owner':'home';
  }catch{state.user=null}
  try{await refresh()}catch(e){toast(e.message);render()}
}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;try{if(b.hasAttribute('data-notifications-toggle')){state.notificationsOpen=!state.notificationsOpen;render();return}if(b.hasAttribute('data-notifications-read-all')){await api('/api/notifications',{method:'POST',body:{markAllRead:true}});state.notificationsOpen=true;await refresh();render();return}if(b.dataset.notificationRead){await api('/api/notifications',{method:'POST',body:{notificationId:b.dataset.notificationRead}});state.notificationsOpen=true;await refresh();render();return}if(b.dataset.tab){state.portal='user';history.replaceState(null,'','/');state.tab=b.dataset.tab;state.registerStep='phone';state.registerPhone='';render()}if(b.hasAttribute('data-register-back')){state.registerStep='phone';render()}if(b.hasAttribute('data-reveal-phone')){state.showPhone=!state.showPhone;render()}if(b.hasAttribute('data-reveal-bank')){state.showBankAccount=!state.showBankAccount;render()}if(b.dataset.copyValue){try{await navigator.clipboard.writeText(b.dataset.copyValue);toast('Data berhasil disalin.')}catch(copyError){toast('Clipboard tidak tersedia pada browser ini.')}}if(b.dataset.nav){state.page=b.dataset.nav;if(state.page==='transactions')state.txTab='history';render()}if(b.dataset.adminTab){state.adminTab=b.dataset.adminTab;applyAdminTab()}if(b.dataset.page){state.page=b.dataset.page;if(b.dataset.txTab)state.txTab=b.dataset.txTab;else if(state.page==='transactions')state.txTab='history';if(b.dataset.symbol)state.symbol=b.dataset.symbol;if(state.page==='exchange'){state.exchangeFrom='IDR';state.exchangeAmount='';state.exchangeUseAll=false;}render()}if(b.dataset.tx){state.txTab=b.dataset.tx;render()}if(b.hasAttribute('data-exchange-switch')){state.exchangeFrom=(state.exchangeFrom||'IDR')==='IDR'?'USDT':'IDR';state.exchangeAmount='';state.exchangeUseAll=false;render()}if(b.dataset.txFilter){state.txFilter=b.dataset.txFilter;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows();$('[data-tx-filter]').forEach(function(button){button.classList.toggle('active',button.dataset.txFilter===state.txFilter)})}if(b.dataset.ownerType){state.ownerActivityType=b.dataset.ownerType;state.ownerActivityOffset=0;render()}if(b.dataset.ownerPage){state.ownerActivityOffset=Math.max(0,state.ownerActivityOffset+(b.dataset.ownerPage==='next'?50:-50));render()}if(b.hasAttribute('data-owner-reset')){state.ownerActivityType='all';state.ownerActivityOffset=0;state.ownerActivitySearch='';state.ownerActivityFrom='';state.ownerActivityTo='';render()}if(b.dataset.depositPreset){const amountField=$('input[name="amount"]',$('#txpanel'));if(amountField)amountField.value=b.dataset.depositPreset;}if(b.dataset.proof){const proofData=await api('/api/admin/deposits/'+encodeURIComponent(b.dataset.proof)+'/proof');const host=document.getElementById('proof-'+b.dataset.proof);if(host)host.innerHTML='<img src="'+esc(proofData.proofDataUrl)+'" alt="Bukti transfer" style="display:block;width:min(100%,360px);max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:12px;margin:10px 0">';b.textContent='Bukti ditampilkan';}if(b.dataset.ownerProof){const proofData=await api('/api/owner/deposits/'+encodeURIComponent(b.dataset.ownerProof)+'/proof');const host=document.getElementById('owner-proof-'+b.dataset.ownerProof);if(host)host.innerHTML='<img src="'+esc(proofData.proofDataUrl)+'" alt="Bukti deposit" style="display:block;width:min(100%,360px);max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:12px;margin:10px 0">';b.textContent='Bukti ditampilkan';}if(b.dataset.userStatus){const parts=b.dataset.userStatus.split('|');await api('/api/admin/users/'+encodeURIComponent(parts[0])+'/status',{method:'POST',body:{status:parts[1]}});toast('Status akun User diperbarui.');await refresh();state.page='admin';render()}if(b.dataset.side){state.side=b.dataset.side;render()}if(b.dataset.tradePeriod){state.tradePeriod=b.dataset.tradePeriod;state.tradeMarketKey='';loadTradeMarket(true)}if(b.dataset.tradeMultiplier){state.tradeMultiplier=b.dataset.tradeMultiplier==='manual'?-1:Number(b.dataset.tradeMultiplier);if(state.tradeMultiplier!==-1)state.tradeManualMultiplier=String(state.tradeMultiplier).replace('.',',');render()}if(b.dataset.tradeQtyStep){const n=Math.max(0,Math.min(1000000,tradeNumber(state.tradeQuantity)+(b.dataset.tradeQtyStep==='+'?0.01:-0.01)));state.tradeQuantity=n?String(Number(n.toFixed(8))).replace('.',','):'';render()}if(b.dataset.margin){state.margin=b.dataset.margin;render()}if(b.dataset.lev){state.leverage=Number(b.dataset.lev);render()}if(b.dataset.step){state.margin=String(Math.max(.01,amount()+(b.dataset.step==='+' ? 0.01 : -0.01)).toFixed(2));render()}if(b.hasAttribute('data-refresh')){if(state.page==='admin'||state.page==='owner')render();else{await refresh();if(state.page==='trade')await loadTradeMarket(true)}}if(b.dataset.close){const idemId='trade-close:'+b.dataset.close;const payload={};const idemKey=idemFor(idemId,payload);await api('/api/trading/positions/'+b.dataset.close+'/close',{method:'POST',body:payload,idem:true,idemKey});clearIdem(idemId);toast('Posisi simulasi ditutup.');await refresh()}if(b.dataset.review){const [kind,action,id]=b.dataset.review.split(':');await api('/api/admin/'+(kind==='deposit'?'deposits':'withdrawals')+'/'+id+'/'+action,{method:'POST',body:{note:'Diproses melalui NexusTrade Admin'}});toast('Permintaan '+action+' berhasil.');await refresh();state.page='admin';render()}if(b.id==='logout'){const exitPortal=state.portal;const endpoint=state.user.role==='owner'?'/api/owner/logout':state.user.role==='admin'?'/api/admin/logout':'/api/auth/logout';await api(endpoint,{method:'POST'});state.user=null;state.page='home';state.portal=exitPortal;const nextPath=exitPortal==='admin'?'/admin':exitPortal==='owner'?'/owner':'/';history.replaceState(null,'',nextPath);render()}if(b.id==='open-trade'){
 const multiplier=state.tradeMultiplier===-1?tradeNumber(state.tradeManualMultiplier):Number(state.tradeMultiplier);
 const payload={symbol:state.symbol,side:state.side,quantity:tradeNumber(state.tradeQuantity),multiplier};
 const market=state.tradeMarket,price=Number(market&&market.price||0),size=tradeTanganSize(state.symbol);
 if(!payload.quantity||!Number.isFinite(multiplier)||multiplier<0.01||multiplier>1000000)throw new Error('Jumlah tangan atau multiplier tidak valid.');
 if(!market||market.stale||!Number.isFinite(price)||price<=0)throw new Error('Harga live tidak tersedia. Trade belum dapat dikonfirmasi.');
 const estimate=Math.round((payload.quantity*size*price/multiplier+Number.EPSILON)*10000)/10000;
 if(!Number.isFinite(estimate)||estimate<=0||estimate>tradeBalance()||tradeBalance()<5)throw new Error('Saldo USDT tidak mencukupi untuk estimasi margin.');
 state.tradeConfirm={payload:payload,price:price,margin:estimate};state.tradeBusy=false;render();
}
if(b.hasAttribute('data-trade-cancel')){state.tradeConfirm=null;state.tradeBusy=false;render()}
if(b.hasAttribute('data-trade-result-close')){state.tradeResult=null;render()}
if(b.hasAttribute('data-trade-confirm')){
 const confirmation=state.tradeConfirm;if(!confirmation||state.tradeBusy)return;
 state.tradeBusy=true;render();
 try{
  const idemId='trade-open';const idemKey=idemFor(idemId,confirmation.payload);
  const opened=await api('/api/trading/open',{method:'POST',body:confirmation.payload,idem:true,idemKey});
  clearIdem(idemId);state.tradeConfirm=null;state.tradeBusy=false;state.tradeResult=opened;state.tradeQuantity='';
  toast('Trade diterima. Status: '+String(opened.status||'PENDING')+'.');
  await refresh();state.page='trade';render();
 }catch(tradeError){state.tradeBusy=false;render();throw tradeError;}
}}catch(err){toast(err.message);const app=$('#app');if(!state.user&&app){const notice=app.querySelector('.notice');if(notice){notice.textContent=err.message;notice.style.borderColor='var(--danger)'}}}});
document.addEventListener('change',e=>{if(e.target.id==='exchange-all'){state.exchangeUseAll=Boolean(e.target.checked);const amount=$('#exchange-amount');if(amount){const wallet=state.wallet.find(w=>w.asset==='IDR')||{available:0};state.exchangeAmount=e.target.checked?String(Math.floor(Number(wallet.available||0))):'';amount.value=state.exchangeAmount;updateExchangePreview();}}if(e.target.id==='transaction-filter'){state.txFilter=e.target.value;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows()}if(e.target.id==='symbol'){state.symbol=e.target.value;render()}if(e.target.id==='trade-symbol'){state.symbol=e.target.value;state.tradeMarketKey='';loadTradeMarket(true)}if(e.target.id==='trade-quantity'){state.tradeQuantity=e.target.value;updateTradeOpenButton()}if(e.target.id==='trade-manual-multiplier'){state.tradeManualMultiplier=e.target.value;updateTradeOpenButton()}});
document.addEventListener('input',e=>{if(e.target.id==='exchange-amount'){state.exchangeAmount=e.target.value;updateExchangePreview()}if(e.target.id==='transaction-search'){state.txSearch=e.target.value;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows()}if(e.target.id==='margin-input'){state.margin=e.target.value;const value=$('#trade-estimate');if(value)value.textContent=state.margin}if(e.target.id==='trade-quantity'){state.tradeQuantity=e.target.value;updateTradeOpenButton()}if(e.target.id==='trade-manual-multiplier'){state.tradeManualMultiplier=e.target.value;updateTradeOpenButton()}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.id.endsWith('-form'))return;e.preventDefault();const data=Object.fromEntries(new FormData(f).entries());if(f.id==='deposit-form'){const pf=f.querySelector('[name="proof"]')?.files?.[0];data.proofMeta=pf?{name:pf.name,size:pf.size,lastModified:pf.lastModified}:null;}const needsIdem=f.id==='deposit-form'||f.id==='withdraw-form'||f.id==='exchange-form'||f.id==='admin-adjust-form'||f.id.startsWith('admin-trade-settle-');const idemKey=needsIdem?idemFor(f.id,data):null;const idemOpt=needsIdem?{idem:true,idemKey:idemKey}:{};try{if(f.id==='control-form'){
  const endpoint=state.portal==='admin'?'/api/admin/login':'/api/owner/login';
  const res=await api(endpoint,{method:'POST',body:data});
  state.user=res.user;state.page=state.portal==='owner'?'owner':'admin';
  const app=$('#app');
  document.body.classList.toggle('auth-screen',false);
  document.title='NexusTrade | '+(state.portal==='owner'?'OWNER':'ADMIN');
  $('#whoami').textContent=res.user.display_name+' · '+res.user.role;
  $('#live-status').textContent=state.portal==='owner'?'OWNER PORTAL':'ADMIN PORTAL';
  $('#bottom').style.display='none';
  app.innerHTML='<div class="empty">Memuat '+(state.portal==='owner'?'Owner Console':'Admin Console')+'…</div>';
  try{
    const dashboard=state.portal==='owner'?await ownerView():await adminView();
    if(state.page==='admin'){app.innerHTML=dashboard;applyAdminTab();}
    else app.innerHTML=dashboard;
    toast('Login '+(state.portal==='owner'?'Owner':'Admin')+' berhasil.');
  }catch(err){
    app.innerHTML='<section class="card"><h3>Dashboard '+(state.portal==='owner'?'Owner':'Admin')+' belum dapat dimuat</h3><p class="muted">'+esc(err.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';
    toast(err.message);
  }
}if(f.id==='auth-form'){
  if(state.tab==='login'){
    const res=await api('/api/auth/login',{method:'POST',body:data});
    state.user=res.user;state.page='home';render();toast('Selamat datang kembali.');try{await refresh()}catch(err){toast('Login berhasil, tetapi data dashboard gagal dimuat: '+err.message);render()}
  }else if(state.registerStep==='phone'){
    const rawPhone=String(data.phone||'').trim();
    const digits=rawPhone.replace(/[^0-9]/g,'');
    const normalizedPhone=digits.startsWith('62')?'0'+digits.slice(2):digits;
    if(!/^0[0-9]{9,15}$/.test(normalizedPhone)){toast('Format nomor WhatsApp tidak valid. Gunakan nomor aktif dengan kode negara Indonesia atau awalan 08.');return}
    state.registerPhone=normalizedPhone;
    state.registerStep='password';
    render();
  }else{
    const res=await api('/api/auth/register',{method:'POST',body:{phone:state.registerPhone,password:data.password,inviteCode:data.inviteCode}});
    state.user=res.user;state.registerStep='phone';state.registerPhone='';state.page='home';render();toast('Pendaftaran berhasil. Akun dan sesi berhasil dibuat.');try{await refresh()}catch(err){toast('Registrasi berhasil, tetapi data dashboard gagal dimuat: '+err.message);render()}
  }
}if(f.id==='deposit-form'){
  const proofFile=f.querySelector('[name="proof"]')?.files?.[0];
  const proofDataUrl=await compressDepositProof(proofFile);
  const payload={asset:'IDR',amount:data.amount,method:data.method,proofDataUrl:proofDataUrl,referenceNote:data.referenceNote,bank:data.bank,accountNumber:data.accountNumber,accountName:data.accountName};
  await api('/api/deposits',{method:'POST',body:payload,...idemOpt});
  clearIdem(f.id);toast('Bukti deposit IDR dikirim. Menunggu pemeriksaan Admin.');f.reset();
  const me=await api('/api/auth/me');state.user=me.user;await refresh();
}if(f.id==='withdraw-form'){
  await api('/api/withdrawals',{method:'POST',body:{asset:'IDR',amount:data.amount},...idemOpt});
  clearIdem(f.id);toast('Permintaan withdrawal IDR tercatat.');f.reset();await refresh();
}if(f.id==='exchange-form'){const exchanged=await api('/api/exchange',{method:'POST',body:data,...idemOpt});clearIdem(f.id);state.exchangeAmount='';state.exchangeUseAll=false;toast('Berhasil menukar '+exchanged.from+' '+exchanged.fromAsset+' → '+exchanged.to+' '+exchanged.toAsset+'.');await refresh();render()}if(f.id.startsWith('admin-trade-settle-')){const payload={profitLoss:data.profitLoss,note:data.note||''};await api('/api/admin/trades/'+data.positionId+'/settle',{method:'POST',body:payload,...idemOpt});clearIdem(f.id);toast('Trade berhasil diselesaikan dan margin dikembalikan.');await refresh();state.page='admin';render()}if(f.id==='owner-activity-filter-form'){state.ownerActivitySearch=String(data.search||'').trim();state.ownerActivityFrom=String(data.from||'');state.ownerActivityTo=String(data.to||'');state.ownerActivityOffset=0;state.page='owner';render()}if(f.id==='profile-form'){await api('/api/profile',{method:'PATCH',body:data});const me=await api('/api/auth/me');state.user=me.user;toast('Profil diperbarui.');render()}if(f.id==='password-form'){await api('/api/profile/password',{method:'POST',body:{currentPassword:data.currentPassword,newPassword:data.newPassword}});f.reset();toast('Password berhasil diperbarui.');await refresh()}if(f.id==='admin-invite-form'){const created=await api('/api/admin/invites',{method:'POST',body:{}});state.adminInviteCode=created.code;toast('Kode undangan satu kali berhasil dibuat. Salin sebelum meninggalkan panel.');state.page='admin';state.adminTab='invites';render()}if(f.id==='admin-adjust-form'){await api('/api/admin/wallet/adjust',{method:'POST',body:data,...idemOpt});clearIdem(f.id);toast('Penyesuaian saldo simulasi tercatat di ledger.');await refresh();state.page='admin';render()}if(f.id==='owner-system-form'){const paused=String(data.paused)==='true';const res=await api('/api/owner/system',{method:'POST',body:{paused,reason:data.reason||''}});state.systemPaused=Boolean(res.system&&res.system.paused);state.systemPauseReason=res.system&&res.system.reason||'';toast(state.systemPaused?'Aktivitas transaksi User dijeda.':'Aplikasi dilanjutkan.');state.page='owner';render()}}catch(err){toast(err.message)}});
boot();setInterval(()=>{if(state.user)refresh().catch(()=>{})},30000);
</script></body></html>`;
+usd(m.price,d)+'</b><small class="'+(up?'up':'down')+'">'+(up?'+':'')+usd(change,2)+'%</small></span><span class="nx-market-arrow">›</span></'+tag+'>';
 }).join('');
 const ticker=order.map(function(symbol){const m=byBase[symbol];if(!m)return '';const change=Number(m.change24h||0),d=symbol==='BTC'?1:symbol==='USDT'||symbol==='XRP'?4:2;return '<span class="nx-ticker-item"><b>'+symbol+'</b> $'+usd(m.price,d)+' <em class="'+(change>=0?'up':'down')+'">'+(change>=0?'+':'')+usd(change,2)+'%</em></span>';}).join('');
 const source=state.marketLive?(state.marketStale?'SNAPSHOT TERAKHIR':'LIVE · '+esc(state.marketSource||'Market')):'DATA PASAR BELUM TERSEDIA';
 return '<div class="nx-home"><header class="nx-home-header" id="topbar"><div class="nx-home-brand"><span class="nx-home-logo">N</span><span><b>NEXUSTRADE <i>++</i></b><small>Halo, '+esc(phone)+'</small></span></div><button type="button" class="nx-home-notification" data-notifications-toggle aria-label="Notifikasi">♧'+(Number(state.notificationsUnread||0)>0?'<i></i>':'')+'</button></header>'+notificationsPanel()+
 '<section class="nx-home-portfolio"><div class="nx-home-eyebrow">NEXUSTRADE ++</div><small>Total estimasi aset</small><strong>'+(totalIdr===null||!Number.isFinite(Number(totalIdr))?'—':'Rp '+money(totalIdr,0))+'</strong><div class="nx-home-balances"><span>IDR <b>'+money(Number(idr.available||0)+Number(idr.locked||0),0)+'</b></span><span>USDT <b>'+money(Number(usdt.available||0)+Number(usdt.locked||0),4)+'</b></span></div><div class="nx-home-status"><i></i> DATA SALDO AKUN</div></section>'+
 '<section class="nx-home-section"><div class="nx-home-section-title"><b>Akses cepat</b><small>Layanan akun</small></div><div class="nx-home-actions"><button type="button" data-page="deposit"><i>↓</i><b>Deposit</b><small>Tambah saldo</small></button><button type="button" data-page="exchange"><i>⇄</i><b>Exchange</b><small>Tukar aset</small></button><button type="button" data-page="withdraw"><i>↑</i><b>Withdraw</b><small>Tarik saldo</small></button><button type="button" data-page="transactions" data-tx-tab="history"><i>▤</i><b>Riwayat</b><small>Aktivitas akun</small></button></div></section>'+
 '<section class="nx-home-section"><button type="button" class="nx-home-start-trade" data-page="trade" data-symbol="PAXG"><span>ϟ</span><span><b>Mulai Trading Emas</b><small>PAXG/USDT</small></span><strong>›</strong></button></section>'+
 '<section class="nx-home-banner"><div><b>DISERTIFIKASI OLEH<br>PARA AHLI</b><p>ShariaEarn telah disertifikasi secara independen oleh Islamic Advisors. Menjamin pengawasan kepatuhan keuangan Islam.</p></div><span>◆</span><i></i></section>'+
 '<section class="nx-home-ticker"><small>MARKET LIVE</small><div class="nx-ticker-viewport">'+(ticker?'<div class="nx-ticker-track">'+ticker+ticker+'</div>':'<span class="empty">Data ticker belum tersedia.</span>')+'</div></section>'+
 '<section class="nx-home-section nx-popular"><div class="nx-home-section-title"><b>Pasar Populer</b><small>'+source+'</small></div>'+(rows?'<div class="nx-market-list">'+rows+'</div>':'<div class="empty">Data harga belum tersedia. Tidak ada harga contoh yang ditampilkan.</div>')+'</section></div>';
}
function transactionsView(){
 const rows=Array.isArray(state.transactions)?state.transactions:[];
 const count=k=>rows.filter(function(x){const t=String(x.type||'');return k==='all'||(k==='trade'?t.startsWith('trade_'):t===k)}).length;
 const filters=[['all','Semua'],['deposit','Deposit'],['withdraw','Withdraw'],['trade','Trade'],['exchange','Exchange']];
 return '<div class="nx-page nx-transaction-page"><header class="nx-page-title"><span><small>NEXUSTRADE ++</small><b>Riwayat Transaksi</b></span><button type="button" data-refresh aria-label="Refresh riwayat">↻</button></header>'+
 (state.transactionsError?'<div class="notice">Riwayat transaksi belum dapat dimuat: '+esc(state.transactionsError)+'</div>':'')+
 '<section class="nx-history-tools"><div class="nx-search"><span>⌕</span><input id="transaction-search" type="search" value="'+esc(state.txSearch||'')+'" placeholder="Cari transaksi, nominal, aset, status..."></div>'+
 '<div id="transaction-filter" class="nx-history-filters">'+filters.map(function(f){return '<button type="button" data-tx-filter="'+f[0]+'" class="'+((state.txFilter||'all')===f[0]?'active':'')+'">'+f[1]+' ('+count(f[0])+')</button>'}).join('')+'</div></section>'+
 '<section id="tx-results" class="nx-history-list">'+transactionHistoryRows()+'</section></div>';
}
function readProofDataUrl(blob){
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>typeof reader.result==='string'?resolve(reader.result):reject(new Error('Format gambar tidak dapat dibaca.'));
    reader.onerror=()=>reject(new Error('Gagal membaca gambar.'));
    reader.readAsDataURL(blob);
  });
}
async function compressDepositProof(file){
  if(!file)throw new Error('Bukti transfer wajib diunggah.');
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('Format gambar harus JPG, PNG, atau WEBP.');
  if(file.size>8*1024*1024)throw new Error('Ukuran gambar sumber maksimal 8 MB.');
  const maxBytes=512*1024;
  if(file.size<=maxBytes)return await readProofDataUrl(file);
  const bitmap=await createImageBitmap(file);
  try{
    let scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
    let width=Math.max(1,Math.round(bitmap.width*scale)),height=Math.max(1,Math.round(bitmap.height*scale));
    let quality=0.9,output=null;
    for(let attempt=0;attempt<7;attempt++){
      const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
      const context=canvas.getContext('2d');if(!context)throw new Error('Browser tidak dapat memproses gambar.');
      context.fillStyle='#ffffff';context.fillRect(0,0,width,height);context.drawImage(bitmap,0,0,width,height);
      output=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality));
      if(output&&output.size<=maxBytes)break;
      if(quality>0.72)quality-=0.06;else{width=Math.max(1,Math.round(width*0.84));height=Math.max(1,Math.round(height*0.84));quality=0.82;}
    }
    if(!output||output.size>maxBytes)throw new Error('Gambar masih terlalu besar. Pilih gambar yang lebih kecil.');
    const dataUrl=await readProofDataUrl(output);
    if(dataUrl.length>700000)throw new Error('Bukti setelah kompresi masih terlalu besar.');
    return dataUrl;
  }finally{bitmap.close();}
}
async function loadExchangeRate(){
 const panel=$('#exchange-rate');if(!panel)return;
 panel.textContent='Memuat kurs live…';
 try{
  const result=await api('/api/market?rates=exchange'),rate=Number(result.data&&result.data.rate);
  if(!Number.isFinite(rate)||rate<=0)throw new Error('Kurs live tidak valid.');
  state.exchangeRate=rate;state.exchangeRateSource=String(result.data.source||'ExchangeRate-API');state.exchangeRateUpdatedAt=result.data.updatedAt||new Date().toISOString();
  panel.innerHTML='<div><span>Kurs</span><b>1 USDT = Rp '+money(rate,2)+'</b></div><small>Sumber: '+esc(state.exchangeRateSource)+' · '+new Date(state.exchangeRateUpdatedAt).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})+'</small>';
  updateExchangePreview();
 }catch(error){const current=$('#exchange-rate');if(current)current.innerHTML='<div><span>Kurs</span><b>Kurs live tidak tersedia</b></div><small>'+esc(error.message||'Kurs live belum tersedia.')+'</small>';}
}
function updateExchangePreview(){
 const field=$('#exchange-amount'),output=$('#exchange-received');if(!field||!output)return;
 const from=state.exchangeFrom||'IDR',rate=Number(state.exchangeRate||0),amount=Number(String(field.value||'').replace(',','.'));
 const received=rate>0&&Number.isFinite(amount)&&amount>0?(from==='IDR'?amount/rate:amount*rate):0;
 output.value=from==='IDR'?(received>0?received.toFixed(5):'0.00000'):(received>0?'Rp '+money(received,0):'Rp 0');
}
function transactionHistoryRows(){
 const rows=Array.isArray(state.transactions)?state.transactions:[];
 const query=String(state.txSearch||'').trim().toLowerCase(),filter=state.txFilter||'all';
 const filtered=rows.filter(function(item){
  const type=String(item.type||'adjustment');
  if(filter==='deposit'&&type!=='deposit')return false;
  if(filter==='withdraw'&&type!=='withdraw')return false;
  if(filter==='trade'&&!type.startsWith('trade_'))return false;
  if(filter==='exchange'&&type!=='exchange')return false;
  if(!query)return true;
  return [item.id,item.type,item.event_type,item.asset,item.status,item.note,item.detail,item.amount].join(' ').toLowerCase().includes(query);
 });
 if(!filtered.length)return '<div class="nx-history-empty"><span>▤</span><b>'+(rows.length?'Tidak ada transaksi yang cocok':'Belum ada transaksi')+'</b><small>'+(rows.length?'Ubah pencarian atau filter transaksi.':'Aktivitas transaksi akan tampil di sini.')+'</small></div>';
 return filtered.map(function(item){
  let detail={};try{detail=JSON.parse(item.detail||'{}')}catch{}
  const type=String(item.type||'adjustment'),status=String(item.status||'completed').toLowerCase();
  const statusText=status==='pending'?'Menunggu':status==='approved'?'Disetujui':status==='rejected'?'Ditolak':status==='settled'?'Selesai':status==='failed'?'Gagal':'Selesai';
  const asset=String(item.asset||'').toUpperCase(),amount=Number(item.amount??item.available??0);
  const trade=type==='trade_pending'||type==='trade_settled',margin=Number(detail.margin??amount);
  const profit=detail.profitLoss===undefined?null:Number(detail.profitLoss),returned=detail.returnedBalance===undefined?null:Number(detail.returnedBalance);
  const delta=returned===null?null:Number((returned-margin).toFixed(4));
  let title=String(item.event_type||type).replaceAll('_',' ');
  if(type==='deposit')title='Deposit';if(type==='withdraw')title='Withdraw';if(type==='exchange')title='Exchange';if(trade)title='Trade';
  let amountText=asset==='IDR'?'Rp '+money(amount,0):money(amount,asset==='BTC'||asset==='ETH'?8:4)+' '+asset,extra='';
  if(trade){
   amountText=money(margin,4)+' USDT';
   extra='<div class="nx-tx-details"><div class="nx-tx-instrument"><b>'+esc(detail.symbol||asset)+'/USDT</b><span class="'+(String(detail.direction||'').toLowerCase()==='short'?'is-short':'is-long')+'">'+esc(String(detail.direction||'').toUpperCase())+'</span></div>'+
    '<div class="nx-tx-detail-row"><span>Margin dipotong</span><b class="negative">-'+money(margin,4)+' USDT</b></div>'+
    (profit===null?'':'<div class="nx-tx-detail-row"><span>Profit / Loss</span><b class="'+(profit>0?'positive':profit<0?'negative':'neutral')+'">'+(profit>0?'+':'')+money(profit,4)+' USDT</b></div>')+
    (returned===null?'':'<div class="nx-tx-detail-row"><span>Saldo kembali</span><b class="positive">'+money(returned,4)+' USDT</b></div>')+
    (delta===null?'':'<div class="nx-tx-detail-row nx-tx-balance"><span>Perubahan saldo</span><b class="'+(delta>0?'positive':delta<0?'negative':'neutral')+'">'+(delta>0?'+':'')+money(delta,4)+' USDT</b></div>')+
    (status==='pending'?'<small class="nx-tx-pending-note">Menunggu penyelesaian Admin.</small>':'')+
    (detail.settlementNote?'<small class="nx-tx-pending-note">Catatan: '+esc(detail.settlementNote)+'</small>':'')+'</div>';
  }else if(type==='exchange'){
   extra='<div class="nx-tx-details"><div class="nx-tx-detail-row"><span>Dikirim ('+esc(detail.from||'')+')</span><b class="negative">-'+money(detail.sentAmount,4)+' '+esc(detail.from||'')+'</b></div><div class="nx-tx-detail-row"><span>Diterima ('+esc(detail.to||'')+')</span><b class="positive">+'+money(detail.receivedAmount,4)+' '+esc(detail.to||'')+'</b></div></div>';
  }else if(type==='deposit'||type==='withdraw'){
   extra='<div class="nx-tx-details">'+(item.note?'<small>'+esc(item.note)+'</small>':'')+(detail.reviewNote?'<small>Catatan Admin: '+esc(detail.reviewNote)+'</small>':'')+'</div>';
  }else if(item.note)extra='<div class="nx-tx-details"><small>'+esc(item.note)+'</small></div>';
  const positive=(type==='deposit'&&(status==='approved'||status==='completed'))||type==='exchange';
  const negative=type==='withdraw'&&status!=='rejected';
  const date=new Date(item.created_at||Date.now()).toLocaleString('id-ID',{timeZone:'Asia/Jakarta',day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
  return '<article class="nx-history-card"><div class="nx-history-head"><b>'+esc(title)+'</b><span class="nx-status '+(status==='pending'?'pending':status==='rejected'||status==='failed'?'rejected':'settled')+'">'+statusText+'</span></div><div class="nx-history-amount"><b class="'+(positive?'positive':negative?'negative':'')+'">'+(positive?'+':negative?'-':'')+amountText+'</b><small>'+esc(asset)+' · '+esc(String(item.id||'').slice(0,12))+'</small></div>'+extra+'<div class="nx-history-date">'+esc(date)+'</div></article>';
 }).join('');
}
function depositView(){state.txTab='deposit';return '<div class="nx-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE</small><b>Deposit IDR</b></span></header><section class="card">'+txPanel()+'</section></div>';}
function exchangeView(){
 const from=state.exchangeFrom||'IDR',to=from==='IDR'?'USDT':'IDR';
 const source=state.wallet.find(w=>w.asset===from)||{available:0,locked:0};
 const target=state.wallet.find(w=>w.asset===to)||{available:0,locked:0};
 const bal=Number(source.available||0),rate=Number(state.exchangeRate||0);
 const amount=Number(String(state.exchangeAmount||'').replace(',','.'));
 const received=rate>0&&amount>0?(from==='IDR'?amount/rate:amount*rate):0;
 const fromBalance=from==='IDR'?'Rp '+money(bal,0):money(bal,5);
 const toBalance=to==='IDR'?'Rp '+money(Number(target.available||0),0):money(Number(target.available||0),5);
 const preview=to==='IDR'?'Rp '+money(received,0):received.toFixed(5);
 const time=state.exchangeRateUpdatedAt?new Date(state.exchangeRateUpdatedAt).toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}):'';
 return '<div class="nx-page nx-exchange-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE ++</small><b>Transfer</b></span></header>'+
 '<section class="nx-exchange-heading"><h2>Penukaran Mata Uang</h2><span>'+from+' TO '+to+'</span></section>'+
 '<form id="exchange-form" class="nx-exchange-form"><input type="hidden" name="fromAsset" value="'+from+'"><input type="hidden" name="toAsset" value="'+to+'">'+
 '<section class="nx-exchange-card"><div class="nx-exchange-card-head"><span>Dari</span><b>Saldo: '+fromBalance+'</b></div><div class="nx-exchange-input-row"><span class="nx-exchange-asset '+(from==='IDR'?'is-idr':'')+'">'+(from==='IDR'?'<b>Rp</b> IDR':'USDT')+'</span><input id="exchange-amount" name="amount" type="number" min="0" step="'+(from==='IDR'?'1':'0.01')+'" inputmode="decimal" placeholder="0" value="'+esc(state.exchangeAmount||'')+'" required></div>'+
 (from==='IDR'?'<label class="nx-exchange-all"><input id="exchange-all" type="checkbox" '+(state.exchangeUseAll?'checked':'')+'><span>Semua (gunakan seluruh saldo IDR)</span></label>':'')+'</section>'+
 '<button type="button" class="nx-exchange-switch" data-exchange-switch aria-label="Tukar arah penukaran">⇄</button>'+
 '<section class="nx-exchange-card nx-exchange-to"><div class="nx-exchange-card-head"><span>Ke</span><b>Saldo: '+toBalance+'</b></div><div class="nx-exchange-input-row"><span class="nx-exchange-asset">'+to+'</span><input id="exchange-received" type="text" value="'+preview+'" readonly></div></section>'+
 '<section id="exchange-rate" class="nx-exchange-rate"><div><span>Kurs</span><b>'+(rate>0?'1 USDT = Rp '+money(rate,2):'Memuat kurs...')+'</b></div><small>'+(state.exchangeRateSource?'Sumber: '+esc(state.exchangeRateSource):'Mengambil kurs dari penyedia live')+(time?' · '+time:'')+'</small></section>'+
 '<button type="submit" class="nx-exchange-submit">Konfirmasi Penukaran</button></form></div>';
}
function withdrawView(){state.txTab='withdraw';return '<div class="nx-page"><header class="nx-page-title"><button type="button" data-page="home">‹</button><span><small>NEXUSTRADE</small><b>Withdraw IDR</b></span></header><section class="card">'+txPanel()+'</section></div>';}
function txPanel(){
  const tab=state.txTab||'deposit';
  const idrWallet=state.wallet.find(function(w){return w.asset==='IDR';})||{available:0,locked:0};
  const bankList=['BCA','BNI','BRI','MANDIRI','CIMB NIAGA','DANAMON','JAGO','PERMATA','BSI','MEGA','BTN','OCBC','OVO','GOPAY','DANA'];
  if(tab==='history')return '<div class="row between"><h3>Riwayat Aktivitas</h3><button type="button" class="ghost" data-refresh>Refresh</button></div><div class="formgrid"><div><label>Pencarian</label><input id="transaction-search" value="'+esc(state.txSearch||'')+'" placeholder="ID, aset, jenis transaksi"></div><div><label>Filter Jenis</label><select id="transaction-filter"><option value="all" '+((state.txFilter||'all')==='all'?'selected':'')+'>Semua Aktivitas</option><option value="deposit" '+(state.txFilter==='deposit'?'selected':'')+'>Deposit</option><option value="withdraw" '+(state.txFilter==='withdraw'?'selected':'')+'>Withdrawal</option><option value="trade" '+(state.txFilter==='trade'?'selected':'')+'>Trading</option><option value="exchange" '+(state.txFilter==='exchange'?'selected':'')+'>Exchange</option><option value="adjustment" '+(state.txFilter==='adjustment'?'selected':'')+'>Penyesuaian / Registrasi</option></select></div></div><div id="tx-results">'+transactionHistoryRows()+'</div>';
  if(tab==='exchange')return '<h3>Transfer dan Exchange Aset</h3><div id="exchange-rate" class="notice">Memuat kurs USDT/IDR live…</div><form id="exchange-form"><label>Dari Aset</label><select name="fromAsset">'+['IDR','USDT','BTC','ETH','HT','TEST'].map(function(a){return '<option value="'+a+'" '+(a==='IDR'?'selected':'')+(a==='TEST'?' disabled':'')+'>'+a+'</option>';}).join('')+'</select><label>Ke Aset</label><select name="toAsset">'+['USDT','IDR','BTC','ETH','HT','TEST'].map(function(a){return '<option value="'+a+'" '+(a==='TEST'?' disabled':'')+'>'+a+'</option>';}).join('')+'</select><label>Nominal</label><input name="amount" inputmode="decimal" placeholder="Masukkan nominal" required><p class="tiny">USDT memakai kurs IDR live. BTC dan ETH mengikuti ticker live dikalikan kurs USDT/IDR. HT mengikuti referensi ShariaEarn. TEST tidak termasuk daftar Pasar Populer dan belum memiliki kurs yang didukung gambar acuan.</p><button style="width:100%;margin-top:12px">Konfirmasi Exchange</button></form>';
  if(tab==='withdraw'){
    const verified=Number(state.user.is_verified)===1&&Boolean(state.user.account_number);
    const bankInfo='<div class="listrow"><div class="row between"><span class="muted">Bank</span><b>'+esc(state.user.bank||'-')+'</b></div><div class="row between"><span class="muted">No. rekening</span><b>'+esc(maskPrivateValue(state.user.account_number,state.showBankAccount))+'</b></div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(state.user.account_number||'')+'">Salin Rekening</button></div><div class="row between"><span class="muted">Atas nama</span><b>'+esc(state.user.account_name||'-')+'</b></div></div>';
    return '<h3>Ajukan Withdrawal IDR</h3><div class="row between"><span class="muted">Saldo IDR tersedia</span><b>Rp '+money(idrWallet.available,0)+'</b></div>'+bankInfo+(verified?'<form id="withdraw-form"><input type="hidden" name="asset" value="IDR"><label>Nominal penarikan (IDR)</label><input name="amount" inputmode="numeric" pattern="[0-9]+" placeholder="100000" required><button style="width:100%;margin-top:12px">Ajukan Penarikan IDR</button></form>':'<div class="notice">Rekening harus terikat dan disetujui Admin pada deposit pertama sebelum withdrawal dapat diajukan.</div>')+'<div class="notice">Dana akan ditahan sampai keputusan Admin. Pengiriman bank eksternal diproses manual dan tidak ada pencairan bank otomatis.</div>';
  }
  const bound=Boolean(state.user.account_number);
  const bankBinding=bound
    ? '<div class="notice"><b>Rekening Penarikan Terikat</b><div class="tiny">'+esc(state.user.bank||'')+' · '+esc(maskPrivateValue(state.user.account_number,state.showBankAccount))+' · '+esc(state.user.account_name||'')+'</div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(state.user.account_number||'')+'">Salin Rekening</button></div></div>'
    : '<h3>Rekening Penarikan</h3><p class="tiny">Data rekening deposit pertama menjadi rekening withdrawal tetap setelah diperiksa Admin.</p><label>Pilih Bank / E-Wallet</label><select name="bank" required><option value="">Pilih bank</option>'+bankList.map(function(b){return '<option value="'+esc(b)+'">'+esc(b)+'</option>';}).join('')+'</select><label>Nomor Rekening</label><input name="accountNumber" inputmode="numeric" placeholder="1234567890" required><label>Nama Pemilik Rekening</label><input name="accountName" placeholder="Nama sesuai rekening" required>';
  return '<h3>Ajukan Deposit IDR</h3><div class="row between"><span class="muted">Saldo IDR saat ini</span><b>Rp '+money(idrWallet.available,0)+'</b></div><form id="deposit-form">'+bankBinding+'<input type="hidden" name="asset" value="IDR"><input type="hidden" name="method" value="Rekening Pribadi"><label>Jumlah Deposit IDR (minimum Rp 2.000.000)</label><input name="amount" inputmode="numeric" pattern="[0-9]+" min="2000000" placeholder="2000000" required><div class="presets">'+[2000000,3000000,5000000,10000000].map(function(v){return '<button type="button" class="secondary" data-deposit-preset="'+v+'">Rp '+money(v,0)+'</button>';}).join('')+'</div><label>Bukti Transfer (JPG / PNG / WEBP)</label><input name="proof" type="file" accept="image/jpeg,image/png,image/webp" required><div class="tiny">Ukuran sumber maksimal 8 MB, dikompres otomatis hingga maksimal 500 KB.</div><label>Catatan referensi (opsional)</label><input name="referenceNote" maxlength="180" placeholder="Nama pengirim / catatan"><button style="width:100%;margin-top:12px">Kirim Bukti Deposit</button></form><div class="notice">Permintaan deposit berstatus PENDING. Saldo IDR hanya ditambahkan setelah Admin memeriksa bukti transfer dan menyetujui permintaan.</div>';
}
async function adminView(){
  const [o,d,w,u,p,t,a,ac,inv]=await Promise.all([api('/api/admin/overview'),api('/api/admin/deposits'),api('/api/admin/withdrawals'),api('/api/admin/users'),api('/api/admin/positions'),api('/api/admin/trades'),api('/api/admin/audit'),api('/api/admin/accounts'),api('/api/admin/invites')]);
  const stats=o.stats||{};
  let html='<div class="kicker">CONTROL CENTER</div><div class="row between"><h1 class="title">Admin Console</h1><div class="actions" style="margin-top:0"><button class="ghost" data-refresh>Refresh</button><button type="button" class="ghost" id="logout">Keluar</button></div></div><nav class="tabs admin-tabs" aria-label="Navigasi Admin">'+[['dashboard','Ringkasan'],['deposits','Deposit'],['withdrawals','Withdrawal'],['trading','Trading'],['wallet','Saldo'],['users','Pengguna'],['accounts','Rekening'],['invites','Undangan'],['audit','Audit']].map(function(x){return '<button type="button" class="'+(x[0]===(state.adminTab||'dashboard')?'active':'secondary')+'" data-admin-tab="'+x[0]+'">'+x[1]+'</button>';}).join('')+'</nav><div class="grid">';
  const statLabels={users:'Total User',verifiedUsers:'Terverifikasi',unverifiedUsers:'Belum Terverifikasi',frozenUsers:'Akun Dibekukan',openPositions:'Trade Pending',settledTrades:'Trade Selesai',pendingDeposits:'Deposit Pending',approvedDeposits:'Deposit Disetujui',approvedDepositIdr:'Total Deposit IDR',pendingWithdrawals:'Withdrawal Pending',approvedWithdrawals:'Withdrawal Disetujui',approvedWithdrawalIdr:'Total Withdrawal IDR',ledgerEntries:'Ledger Entries',walletUsdt:'Total Wallet USDT',walletIdr:'Total Wallet IDR'};
  html+='<div data-admin-panel="dashboard" class="span12"><div class="grid">';html+=Object.entries(stats).map(function(pair){const k=pair[0],v=Number(pair[1]||0);const label=statLabels[k]||k;const value=k==='approvedDepositIdr'||k==='approvedWithdrawalIdr'||k==='walletIdr'?'Rp '+money(v,0):k==='walletUsdt'?money(v,2)+' USDT':String(pair[1]);return '<section class="card span4"><div class="tiny">'+esc(label)+'</div><div class="balance" style="font-size:28px">'+esc(value)+'</div></section>';}).join('');html+='</div></div>';
  html+='<section data-admin-panel="deposits" class="card span12"><h3>Deposit IDR · Bukti Transfer</h3>'+((d.deposits||[]).map(function(x){
    const bank=[x.bank,x.account_number,x.account_name].filter(Boolean).join(' · ');
    const proof=Number(x.proofAvailable)===1?'<div class="proof-block"><button type="button" class="secondary" data-proof="'+esc(x.id)+'">Tampilkan bukti transfer</button><div id="proof-'+esc(x.id)+'"></div></div>':'<div class="tiny">Bukti transfer belum tersedia.</div>';
    return '<div class="listrow"><b>'+esc(x.display_name)+' · '+esc(x.phone||x.email||'')+' · Rp '+money(x.amount,0)+'</b><div class="tiny">'+esc(x.status)+' · '+esc(x.method||'Rekening Pribadi')+' · '+esc(x.reference_note||'')+'</div><div class="tiny">Rekening penarikan: '+esc(bank||'Belum terikat')+'</div>'+proof+(x.status==='PENDING'?'<div class="actions"><button data-review="deposit:approve:'+esc(x.id)+'">Approve</button><button class="danger" data-review="deposit:reject:'+esc(x.id)+'">Reject</button></div>':'')+'</div>';
  }).join('')||'<div class="empty">Tidak ada deposit IDR.</div>')+'</section>';
  html+='<section data-admin-panel="withdrawals" class="card span6"><h3>Withdrawal IDR</h3>'+((w.withdrawals||[]).map(function(x){return '<div class="listrow"><b>'+esc(x.display_name)+' · Rp '+money(x.amount,0)+'</b><div class="tiny">'+esc(x.status)+' · '+esc(x.destination)+'</div>'+(x.status==='PENDING'?'<div class="actions"><button data-review="withdrawal:approve:'+esc(x.id)+'">Approve</button><button class="danger" data-review="withdrawal:reject:'+esc(x.id)+'">Reject</button></div>':'')+'</div>';}).join('')||'<div class="empty">Tidak ada withdrawal.</div>')+'</section>';
  html+='<section data-admin-panel="trading" class="card span6"><h3>Trade Menunggu Settlement</h3>'+((t.trades||[]).map(function(x){
    return '<div class="listrow"><b>'+esc(x.display_name)+' · '+esc(x.phone||'')+' · '+esc(x.side)+' '+esc(x.symbol)+'</b><div class="tiny">Margin '+money(x.margin,4)+' USDT · '+money(x.multiplier_x||x.leverage,2)+'X · '+money(Number(x.hands_units||0)/100000000,4)+' tangan · Entry '+money(x.entry_price,4)+' · '+new Date(x.opened_at).toLocaleString('id-ID')+'</div><form class="formgrid" id="admin-trade-settle-'+esc(x.id)+'-form"><input type="hidden" name="positionId" value="'+esc(x.id)+'"><div><label>Profit / Loss (USDT)</label><input name="profitLoss" inputmode="decimal" placeholder="0 atau -0,50" required></div><div><label>Catatan Admin</label><input name="note" maxlength="180" placeholder="Catatan settlement"></div><div style="grid-column:1/-1"><button type="submit">Settle dan kembalikan margin</button></div></form></div>';
  }).join('')||'<div class="empty">Tidak ada trade menunggu settlement.</div>')+'</section>';
  html+='<section data-admin-panel="wallet" class="card span12"><h3>Penyesuaian Saldo Manual</h3><div class="notice">Setiap penyesuaian membutuhkan alasan dan otomatis masuk ledger serta audit log. Hanya saldo simulasi.</div><form id="admin-adjust-form" class="formgrid"><div><label>Pengguna</label><select name="userId" required>'+((u.users||[]).map(function(x){return '<option value="'+esc(x.id)+'">'+esc(x.display_name)+' · '+esc(x.phone||x.email)+'</option>';}).join(''))+'</select></div><div><label>Aset</label><select name="asset">'+['IDR','USDT','BTC','ETH','BNB','SOL','XRP','DOGE'].map(function(a){return '<option>'+a+'</option>';}).join('')+'</select></div><div><label>Arah</label><select name="direction"><option value="ADD">Tambah</option><option value="SUBTRACT">Kurangi</option></select></div><div><label>Nominal</label><input name="amount" inputmode="decimal" placeholder="0,01" required></div><div style="grid-column:1/-1"><label>Alasan (minimal 5 karakter)</label><input name="note" minlength="5" maxlength="180" required></div><div style="grid-column:1/-1"><button type="submit">Simpan penyesuaian saldo</button></div></form></section>';
  html+='<section data-admin-panel="trading" class="card span12"><h3>Monitoring Posisi Trading</h3>'+((p.positions||[]).length?(p.positions||[]).map(function(x){return '<div class="listrow row between"><div><b>'+esc(x.email||x.phone)+' · '+esc(x.side)+' '+esc(x.symbol)+'</b><div class="tiny">'+esc(x.status)+' · Margin '+money(Number(x.margin_units)/100000000,4)+' USDT · '+esc(x.leverage)+'x · Entry '+money(x.entry_price,2)+'</div></div><span class="tag">'+(x.status==='OPEN'?'Menunggu admin':'Closed')+'</span></div>';}).join(''):'<div class="empty">Belum ada posisi trading.</div>')+'</section>';
  html+='<section data-admin-panel="users" class="card span12"><h3>Pengguna</h3>'+((u.users||[]).map(function(x){const frozen=x.status==='FROZEN';return '<div class="listrow row between"><div><b>'+esc(x.display_name)+'</b><div class="tiny">'+esc(x.phone||x.email)+' · '+esc(x.role)+' · '+esc(x.status)+'</div></div><div class="actions"><span class="tag">'+money(Number(x.total_units_usdt)/100000000,2)+' USDT</span>'+(x.role==='user'?'<button type="button" class="'+(frozen?'secondary':'danger')+'" data-user-status="'+esc(x.id)+'|'+(frozen?'ACTIVE':'FROZEN')+'">'+(frozen?'Aktifkan':'Bekukan')+'</button>':'')+'</div></div>';}).join('')||'<div class="empty">Belum ada pengguna.</div>')+'</section>';
  html+='<section data-admin-panel="accounts" class="card span12"><div class="row between"><h3>Rekening Pengguna</h3><span class="pill">'+(ac.accounts||[]).length+' rekening</span></div>'+((ac.accounts||[]).map(function(x){return '<div class="listrow row between"><div><b>'+esc(x.display_name)+' · '+esc(x.phone||'')+'</b><div class="tiny">'+esc(x.bank||'-')+' · '+esc(x.account_number||'-')+' · '+esc(x.account_name||'-')+'</div><div class="tiny">'+(Number(x.is_verified)===1?'TERIKAT':'BELUM TERVERIFIKASI')+' · '+Number(x.transaction_count||0)+' transaksi</div></div><span class="tag">USDT '+money(Number(x.total_units_usdt)/100000000,2)+' · IDR '+money(Number(x.total_units_idr),0)+'</span></div>';}).join('')||'<div class="empty">Belum ada rekening yang terikat.</div>')+'</section>';
  html+='<section data-admin-panel="invites" class="card span12"><div class="row between"><div><h3>Kode Undangan User</h3><div class="tiny">Kode satu kali hanya ditampilkan saat dibuat. Database menyimpan SHA-256, bukan kode mentah.</div></div><span class="pill">ADMIN ONLY</span></div><form id="admin-invite-form" class="formgrid"><div><button type="submit">Buat Kode Undangan</button></div></form>'+
  (state.adminInviteCode?'<div class="notice" style="margin-top:12px"><b>Kode baru, salin sekarang:</b><div class="row between" style="margin-top:8px"><code>'+esc(state.adminInviteCode)+'</code><button type="button" class="secondary" data-copy-value="'+esc(state.adminInviteCode)+'">Salin</button></div><div class="tiny">Kode hanya dapat digunakan satu kali. Setelah panel dimuat ulang, kode mentah tidak dapat dilihat kembali.</div></div>':'')+
  '<div class="listrow"><b>Riwayat kode undangan</b><div class="tiny">Hanya status dan waktu. Hash maupun kode mentah tidak ditampilkan.</div></div>'+
  ((inv.invites||[]).map(function(x){const used=Number(x.use_count)>0,active=Number(x.is_active)===1;const status=!active?'NONAKTIF':used?'SUDAH DIPAKAI':'AKTIF · BELUM DIPAKAI';return '<div class="listrow row between"><div><b>'+status+'</b><div class="tiny">Dibuat: '+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</div><div class="tiny">'+(x.last_used_at?'Dipakai: '+new Date(x.last_used_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}):'Belum digunakan')+'</div></div><span class="tag">'+(active&&!used?'1 kali pakai':'Selesai')+'</span></div>';}).join('')||'<div class="empty">Belum ada kode undangan.</div>')+'</section>';
  html+='<section data-admin-panel="audit" class="card span12"><h3>Audit Log Admin</h3>'+((a.logs||[]).map(function(x){let meta={};try{meta=JSON.parse(x.metadata_json||'{}')}catch{}const req=meta.request||{};const location=[req.city,req.region,req.country].filter(Boolean).join(', ');return '<div class="listrow"><div class="row between"><b>'+esc(x.action)+'</b><span class="tiny">'+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</span></div><div class="tiny">'+esc(x.actor_email||'Admin')+' · '+esc(req.ip||'IP belum tercatat')+' · '+esc(location||'Lokasi belum tersedia')+'</div></div>';}).join('')||'<div class="empty">Belum ada audit log Admin.</div>')+'</section>';
  return html;
}

async function ownerView(){
  const params=new URLSearchParams({type:state.ownerActivityType,limit:'50',offset:String(state.ownerActivityOffset)});
  if(state.ownerActivitySearch)params.set('search',state.ownerActivitySearch);
  if(state.ownerActivityFrom)params.set('from',state.ownerActivityFrom);
  if(state.ownerActivityTo)params.set('to',state.ownerActivityTo);
  const [activity,audit,system]=await Promise.all([
    api('/api/owner/activity?'+params.toString()),
    api('/api/owner/audit'),
    api('/api/owner/system')
  ]);
  state.systemPaused=Boolean(system.system&&system.system.paused);
  state.systemPauseReason=system.system&&system.system.reason||'';
  const data=activity.data||{};
  const summary=data.summary||{deposits:{count:0,amount:0},withdrawals:{count:0,byAsset:[]}};
  const withdrawalTotal=(summary.withdrawals.byAsset||[]).map(function(x){
    return String(x.asset).toUpperCase()==='IDR'?'Rp '+money(x.amount,0):money(x.amount,8)+' '+String(x.asset).toUpperCase();
  }).join(' · ')||'Belum ada withdrawal yang disetujui';
  const items=(data.items||[]).map(function(x){
    const amount=String(x.asset).toUpperCase()==='IDR'?'Rp '+money(x.amount,0):money(x.amount,8)+' '+String(x.asset).toUpperCase();
    const date=x.reviewedAt||x.createdAt;
    const timestamp=date?new Date(date).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'}):'Belum tercatat';
    const userLocation=[x.userCity,x.userRegion,x.userCountry].filter(Boolean).join(', ');
    const reviewerLocation=[x.reviewerCity,x.reviewerRegion,x.reviewerCountry].filter(Boolean).join(', ');
    return '<tr><td class="px-3 py-3">'+(x.type==='deposit'?'Deposit':'Withdrawal')+'</td><td class="px-3 py-3"><b>'+amount+'</b></td><td class="px-3 py-3">'+esc(x.userPhone||'-')+'</td><td class="px-3 py-3">'+esc(x.bank||'-')+'<div class="tiny">'+esc(x.accountNumber||'-')+'</div></td><td class="px-3 py-3">'+esc(x.status)+'<div class="tiny">'+esc(x.reviewedBy||'-')+'</div></td><td class="px-3 py-3">'+esc(timestamp)+'</td><td class="px-3 py-3">'+esc(x.userIp||'Belum tercatat')+'<div class="tiny">'+esc(userLocation||'Lokasi belum tersedia')+'</div></td><td class="px-3 py-3">'+esc(x.reviewerIp||'Belum tercatat')+'<div class="tiny">'+esc(reviewerLocation||'Lokasi belum tersedia')+'</div></td><td class="px-3 py-3">'+(x.type==='deposit'&&x.proofAvailable?'<button type="button" class="secondary" data-owner-proof="'+esc(x.id)+'">Lihat bukti</button><div id="owner-proof-'+esc(x.id)+'"></div>':'Belum tersedia')+'</td></tr>';
  }).join('');
  const filters='<form id="owner-activity-filter-form" class="formgrid"><div><label>Cari ID / nomor HP / bank / rekening</label><input name="search" maxlength="100" value="'+esc(state.ownerActivitySearch)+'" placeholder="Kata pencarian"></div><div><label>Dari tanggal</label><input type="date" name="from" value="'+esc(state.ownerActivityFrom)+'"></div><div><label>Sampai tanggal</label><input type="date" name="to" value="'+esc(state.ownerActivityTo)+'" min="'+esc(state.ownerActivityFrom)+'"></div><div><button type="submit">Terapkan Filter</button></div><div><button type="button" class="secondary" data-owner-reset>Reset</button></div></form>';
  const typeButtons='<div class="actions"><button class="'+(state.ownerActivityType==='all'?'':'secondary')+'" data-owner-type="all">Semua</button><button class="'+(state.ownerActivityType==='deposit'?'':'secondary')+'" data-owner-type="deposit">Deposit</button><button class="'+(state.ownerActivityType==='withdraw'?'':'secondary')+'" data-owner-type="withdraw">Withdrawal</button></div>';
  const pagination='<div class="row between"><span class="tiny">Menampilkan '+(data.total?state.ownerActivityOffset+1:0)+'–'+Math.min(state.ownerActivityOffset+50,Number(data.total||0))+' dari '+Number(data.total||0)+' transaksi</span><div class="actions"><button type="button" class="secondary" data-owner-page="prev" '+(state.ownerActivityOffset<=0?'disabled':'')+'>Sebelumnya</button><button type="button" class="secondary" data-owner-page="next" '+(state.ownerActivityOffset+50>=Number(data.total||0)?'disabled':'')+'>Berikutnya</button></div></div>';
  const auditRows=(audit.logs||[]).slice(0,50).map(function(x){let meta={};try{meta=JSON.parse(x.metadata_json||'{}')}catch{}const req=meta.request||{};const place=[req.city,req.region,req.country].filter(Boolean).join(', ');return '<div class="listrow"><div class="row between"><b>'+esc(x.action)+'</b><span class="tiny">'+new Date(x.created_at).toLocaleString('id-ID',{timeZone:'Asia/Jakarta'})+'</span></div><div class="tiny">'+esc(x.actor_email||'System')+' · '+esc(x.entity_type)+' '+esc(x.entity_id||'')+'</div><div class="tiny">IP: '+esc(req.ip||'Belum tercatat')+' · Lokasi: '+esc(place||'Belum tersedia')+'</div><div class="tiny">'+esc(JSON.stringify(meta))+'</div></div>';}).join('');
  const systemPanel='<section class="card span12"><div class="row between"><div><h3>Kontrol Sistem</h3><div class="tiny">Status: <b>'+(state.systemPaused?'PAUSED':'ACTIVE')+'</b></div><div class="tiny">'+esc(state.systemPauseReason||'Aplikasi berjalan normal.')+'</div></div><span class="pill">OWNER ONLY</span></div><form id="owner-system-form" class="formgrid"><input type="hidden" name="paused" value="'+(state.systemPaused?'false':'true')+'"><div style="grid-column:1/-1"><label>Alasan / catatan</label><input name="reason" maxlength="180" placeholder="Contoh: pemeriksaan transaksi" '+(state.systemPaused?'':'required minlength="5"')+'></div><div style="grid-column:1/-1"><button type="submit" class="'+(state.systemPaused?'secondary':'danger')+'">'+(state.systemPaused?'Resume Aplikasi':'Pause Seluruh Aplikasi')+'</button></div></form><div class="tiny">Ketika dijeda, seluruh perubahan dan transaksi User serta Admin dihentikan. Login, pemantauan, dan Resume oleh Owner tetap tersedia.</div></section>';
  return '<div class="kicker">NEXUS OWNER</div><div class="row between"><h1 class="title">Owner Console</h1><div class="actions" style="margin-top:0"><button class="ghost" data-refresh>Refresh</button><button type="button" class="ghost" id="logout">Keluar</button></div></div><div class="grid">' +systemPanel+'<section class="card span6"><div class="tiny">DEPOSIT DISETUJUI</div><div class="balance">'+Number(summary.deposits.count||0).toLocaleString('id-ID')+'</div><div class="muted">Total nominal: Rp '+money(summary.deposits.amount,0)+'</div></section><section class="card span6"><div class="tiny">WITHDRAWAL DISETUJUI</div><div class="balance">'+Number(summary.withdrawals.count||0).toLocaleString('id-ID')+'</div><div class="muted">Total nominal: '+esc(withdrawalTotal)+'</div></section><section class="card span12"><div class="row between"><div><h3>Aktivitas Transaksi</h3><div class="tiny">Data rekening dan nomor pengguna ditampilkan tersamarkan.</div></div></div>'+typeButtons+filters+'<div class="overflow-x-auto" style="margin-top:14px"><table class="w-full" style="min-width:1120px"><thead><tr><th class="px-3 py-3">Jenis</th><th class="px-3 py-3">Nominal</th><th class="px-3 py-3">Pengguna</th><th class="px-3 py-3">Rekening</th><th class="px-3 py-3">Status / Pemeriksa</th><th class="px-3 py-3">Waktu</th><th class="px-3 py-3">IP User / Lokasi</th><th class="px-3 py-3">IP Admin / Lokasi</th><th class="px-3 py-3">Bukti</th></tr></thead><tbody>'+(items||'<tr><td colspan="9" class="px-3 py-8 text-center">Belum ada transaksi.</td></tr>')+'</tbody></table></div>'+pagination+'</section><section class="card span12"><h3>Audit Log</h3>'+(auditRows||'<div class="empty">Belum ada aktivitas audit.</div>')+'</section></div>';
}

function maskPrivateValue(value,show){
  const text=String(value||'');
  if(!text)return '-';
  if(show)return text;
  if(text.length<=4)return '••••';
  return text.slice(0,2)+'••••••'+text.slice(-4);
}
function legacyProfileView(){
  const phone=String(state.user.phone||state.user.email||'');
  const account=String(state.user.account_number||'');
  const bankInfo=account
    ? '<section class="card span12"><h3>Rekening Penarikan</h3><div class="row between"><span class="muted">Status</span><b>'+(Number(state.user.is_verified)===1?'TERIKAT & DISETUJUI':'TERIKAT · MENUNGGU PERSETUJUAN')+'</b></div><div class="row between"><span class="muted">Bank</span><b>'+esc(state.user.bank||'-')+'</b></div><div class="row between"><span class="muted">No. rekening</span><b>'+esc(maskPrivateValue(account,state.showBankAccount))+'</b></div><div class="row between"><span class="muted">Atas nama</span><b>'+esc(state.user.account_name||'-')+'</b></div><div class="actions"><button type="button" class="ghost" data-reveal-bank>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(account)+'">Salin Nomor Rekening</button></div><div class="tiny">Rekening withdrawal dikunci dari deposit pertama.</div></section>'
    : '<section class="card span12"><h3>Rekening Penarikan</h3><p class="muted">Rekening akan diikat saat deposit IDR pertama diajukan dengan bukti transfer dan data rekening.</p><button data-page="deposit">Daftarkan Rekening melalui Deposit</button></section>';
  const idr=state.wallet.find(function(w){return w.asset==='IDR';})||{available:0,locked:0};
  const usdt=state.wallet.find(function(w){return w.asset==='USDT';})||{available:0,locked:0};
  const adminLinks=['admin','owner'].includes(state.user.role)?'<section class="card span12"><div class="row between"><div><h3>Administration</h3><div class="muted">Monitoring aktivitas dan persetujuan</div></div><button data-page="admin">Buka Admin</button></div>'+(state.user.role==='owner'?'<div class="actions"><button data-page="owner">Buka Owner Console</button></div>':'')+'</section>':'';
  return '<div class="kicker">ACCOUNT</div><h1 class="title">Profil & Keamanan</h1><div class="grid"><section class="card span6"><div class="brandmark">'+esc((state.user.display_name||'N')[0].toUpperCase())+'</div><h2>'+esc(state.user.display_name)+'</h2><div class="muted">Nomor WhatsApp: '+esc(maskPrivateValue(phone,state.showPhone))+'</div><div class="actions"><button type="button" class="ghost" data-reveal-phone>Lihat / Sembunyikan</button><button type="button" class="ghost" data-copy-value="'+esc(phone)+'">Salin Nomor</button></div><div class="actions"><span class="pill">'+esc(state.user.role.toUpperCase())+'</span><span class="pill">'+esc(state.user.status)+'</span><span class="pill">'+(Number(state.user.is_verified)===1?'TERVERIFIKASI':'BELUM TERVERIFIKASI')+'</span></div><form id="profile-form"><label>Nama tampilan</label><input name="name" value="'+esc(state.user.display_name)+'" required minlength="2"><button style="width:100%;margin-top:10px">Simpan Profil</button></form><button class="secondary" id="logout" style="width:100%;margin-top:12px">Keluar</button></section>'+
  '<section class="card span6"><h3>Ringkasan Wallet</h3><div class="tiny">Saldo IDR tersedia</div><div class="balance" style="font-size:28px">Rp '+money(idr.available,0)+'</div><div class="tiny">Saldo USDT tersedia</div><div class="balance" style="font-size:28px">'+money(usdt.available,4)+' USDT</div><div class="actions"><button data-page="deposit">Deposit</button><button class="secondary" data-page="withdraw">Withdraw</button></div><div class="actions"><button class="secondary" data-page="exchange">Transfer / Exchange</button><button class="secondary" data-page="transactions" data-tx-tab="history">Riwayat</button></div></section>'+bankInfo+
  '<section class="card span12"><h3>Keamanan Akun</h3><form id="password-form"><label>Password saat ini</label><input name="currentPassword" type="password" autocomplete="current-password" required><label>Password baru (10–128 karakter)</label><input name="newPassword" type="password" autocomplete="new-password" minlength="10" maxlength="128" required><button style="width:100%;margin-top:12px">Ubah Password</button></form><p class="tiny">Setelah perubahan password, sesi akun ini akan diperbarui oleh server.</p></section>'+adminLinks+'</div>';
}
function profileView(){
 if(state.user&&state.user.role!=='user')return legacyProfileView();
 const user=state.user||{}, phone=String(user.phone||user.email||''), account=String(user.account_number||'');
 const isVerified=Number(user.is_verified)===1||user.is_verified===true;
 const total=state.walletTotalIdr;
 const usdt=state.wallet.find(function(w){return w.asset==='USDT';})||{available:0,locked:0};
 const bank=account?
  '<section class="nx-profile-panel"><div class="nx-panel-heading"><span class="nx-panel-icon">▤</span><span><b>Rekening Terikat</b><small>Informasi rekening yang terdaftar</small></span><strong class="nx-status settled">TERKAIT</strong></div>'+
  '<div class="nx-profile-row"><span>Bank / E-Wallet</span><b>'+esc(user.bank||'—')+'</b></div>'+
  '<div class="nx-profile-row"><span>Nomor rekening</span><div class="nx-account-value"><b>'+esc(maskPrivateValue(account,state.showBankAccount))+'</b><button type="button" data-reveal-bank aria-label="Tampilkan / sembunyikan">◉</button><button type="button" data-copy-value="'+esc(account)+'" aria-label="Salin nomor rekening">▢</button></div></div>'+
  '<div class="nx-profile-row"><span>Atas nama</span><b>'+esc(user.account_name||'—')+'</b></div>'+
  '<div class="nx-account-note">Rekening ini mengikuti pengaturan rekening terikat aplikasi dan digunakan pada proses penarikan.</div></section>'
  :'<section class="nx-profile-panel"><div class="nx-panel-heading"><span class="nx-panel-icon">▤</span><span><b>Rekening Terikat</b><small>Informasi rekening yang terdaftar</small></span><strong class="nx-status pending">BELUM ADA</strong></div><div class="nx-empty-account"><b>Rekening belum terhubung</b><small>Informasi rekening akan muncul setelah mengikuti proses deposit pertama.</small><button type="button" data-page="deposit">Buka Deposit</button></div></section>';
 return '<div class="nx-page nx-profile"><header class="nx-page-title"><span><small>NEXUSTRADE ++</small><b>Profil &amp; Dompet</b></span><strong>Akun Saya</strong></header>'+
 '<section class="nx-profile-hero"><div class="nx-profile-account"><span class="nx-profile-logo">N</span><div><small>NOMOR AKUN</small><div class="nx-account-id"><b>'+esc(maskPhone(phone))+'</b><button type="button" data-copy-value="'+esc(phone)+'" aria-label="Salin nomor akun">▢</button></div><span class="nx-verified">'+(isVerified?'◈ TERVERIFIKASI':'◈ BELUM TERVERIFIKASI')+'</span></div></div>'+
 '<div class="nx-profile-total"><small>Total estimasi aset</small><b>'+(total===null||!Number.isFinite(Number(total))?'—':'Rp '+money(total,0))+'</b><span>Perkiraan setara '+money(Number(usdt.available||0)+Number(usdt.locked||0),4)+' USDT</span><i>▣</i></div></section>'+
 bank+
 '<section class="nx-profile-actions"><button type="button" data-page="deposit"><i>↓</i><b>Deposit</b></button><button type="button" data-page="withdraw"><i>↑</i><b>Withdraw</b></button><button type="button" data-page="exchange"><i>⇄</i><b>Transfer</b></button></section>'+
 '<section class="nx-menu-panel"><div class="nx-menu-heading"><b>Menu Akun</b><small>Akses cepat ke layanan akun</small></div>'+
 '<button type="button" data-page="transactions" data-tx-tab="history"><span>▤</span><span><b>Riwayat Transaksi</b><small>Lihat seluruh aktivitas saldo</small></span><i>›</i></button>'+
 '<button type="button" data-page="deposit"><span>↓</span><span><b>Deposit IDR</b><small>Kirim bukti pembayaran</small></span><i>›</i></button>'+
 '<button type="button" data-page="exchange"><span>⇄</span><span><b>Penukaran Mata Uang</b><small>Konversi antar aset</small></span><i>›</i></button>'+
 '<button type="button" data-page="withdraw"><span>↑</span><span><b>Withdraw</b><small>Ajukan penarikan saldo</small></span><i>›</i></button></section>'+
 '<section class="nx-security"><span>♢</span><div><b>Keamanan Akun</b><small>Jaga kerahasiaan kata sandi dan kode verifikasi. Nomor rekening ditampilkan tersamarkan sampai Anda memilih untuk melihatnya.</small></div></section>'+
 '<button type="button" id="logout" class="nx-logout">⇥ Keluar dari Akun</button></div>';
}
function applyAdminTab(){const active=state.adminTab||'dashboard';$$('[data-admin-panel]').forEach(panel=>{panel.style.display=panel.dataset.adminPanel===active?'':'none'});$$('[data-admin-tab]').forEach(button=>{const selected=button.dataset.adminTab===active;button.classList.toggle('active',selected);button.classList.toggle('secondary',!selected)});}
function render(){const app=$('#app');const userArea=Boolean(state.user&&state.user.role==='user'&&state.portal==='user');document.body.classList.toggle('auth-screen',!state.user);document.body.classList.toggle('trade-page-active',Boolean(state.user&&state.portal==='user'&&state.page==='trade'));$('#whoami').textContent=state.user?state.user.display_name+' · '+state.user.role:state.portal==='admin'?'Admin Login':state.portal==='owner'?'Owner Login':'Guest';$('#live-status').textContent=state.user?(state.marketLive?(state.marketStale?'MARKET STALE':'LIVE TICKER'):'MARKET UNAVAILABLE'):state.portal==='admin'?'ADMIN PORTAL':state.portal==='owner'?'OWNER PORTAL':'SANDBOX';document.title=state.user?'NexusTrade | '+String(state.user.role||'Account').toUpperCase():state.portal==='admin'?'Admin Login | NexusTrade':state.portal==='owner'?'Owner Login | NexusTrade':'NexusTrade | NEXUS';if(!state.user){$('#bottom').style.display='none';app.innerHTML=authView();return}$('#bottom').style.display=userArea?'block':'none';$$('[data-nav]').forEach(b=>b.classList.toggle('active',b.dataset.nav===state.page));const views={home:homeView,transactions:transactionsView,deposit:depositView,exchange:exchangeView,withdraw:withdrawView,trade:tradeView,profile:profileView,admin:()=>'<div class="empty">Memuat admin…</div>',owner:()=>'<div class="empty">Memuat owner console…</div>'};app.innerHTML=(views[state.page]||homeView)();if(state.page==='exchange'||(state.page==='transactions'&&state.txTab==='exchange'))loadExchangeRate();if(state.page==='trade')loadTradeMarket();else if(state.tradeMarketTimer){clearInterval(state.tradeMarketTimer);state.tradeMarketTimer=null;}if(state.page==='admin')adminView().then(html=>{if(state.page==='admin'){app.innerHTML=html;applyAdminTab()}}).catch(e=>{if(state.page==='admin')app.innerHTML='<section class="card"><h3>Dashboard Admin belum dapat dimuat</h3><p class="muted">'+esc(e.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';toast(e.message)});if(state.page==='owner'&&state.user.role==='owner')ownerView().then(html=>{if(state.page==='owner')app.innerHTML=html}).catch(e=>{if(state.page==='owner')app.innerHTML='<section class="card"><h3>Dashboard Owner belum dapat dimuat</h3><p class="muted">'+esc(e.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';toast(e.message)});if(state.page==='owner'&&state.user.role!=='owner'){state.page='home';render()}}
async function boot(){
  try{
    const endpoint=state.portal==='admin'?'/api/admin/login':state.portal==='owner'?'/api/owner/login':'/api/auth/me';
    const m=await api(endpoint);
    state.user=m.user;
    state.page=state.portal==='admin'?'admin':state.portal==='owner'?'owner':'home';
  }catch{state.user=null}
  try{await refresh()}catch(e){toast(e.message);render()}
}
document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;try{if(b.hasAttribute('data-notifications-toggle')){state.notificationsOpen=!state.notificationsOpen;render();return}if(b.hasAttribute('data-notifications-read-all')){await api('/api/notifications',{method:'POST',body:{markAllRead:true}});state.notificationsOpen=true;await refresh();render();return}if(b.dataset.notificationRead){await api('/api/notifications',{method:'POST',body:{notificationId:b.dataset.notificationRead}});state.notificationsOpen=true;await refresh();render();return}if(b.dataset.tab){state.portal='user';history.replaceState(null,'','/');state.tab=b.dataset.tab;state.registerStep='phone';state.registerPhone='';render()}if(b.hasAttribute('data-register-back')){state.registerStep='phone';render()}if(b.hasAttribute('data-reveal-phone')){state.showPhone=!state.showPhone;render()}if(b.hasAttribute('data-reveal-bank')){state.showBankAccount=!state.showBankAccount;render()}if(b.dataset.copyValue){try{await navigator.clipboard.writeText(b.dataset.copyValue);toast('Data berhasil disalin.')}catch(copyError){toast('Clipboard tidak tersedia pada browser ini.')}}if(b.dataset.nav){state.page=b.dataset.nav;if(state.page==='transactions')state.txTab='history';render()}if(b.dataset.adminTab){state.adminTab=b.dataset.adminTab;applyAdminTab()}if(b.dataset.page){state.page=b.dataset.page;if(b.dataset.txTab)state.txTab=b.dataset.txTab;else if(state.page==='transactions')state.txTab='history';if(b.dataset.symbol)state.symbol=b.dataset.symbol;if(state.page==='exchange'){state.exchangeFrom='IDR';state.exchangeAmount='';state.exchangeUseAll=false;}render()}if(b.dataset.tx){state.txTab=b.dataset.tx;render()}if(b.hasAttribute('data-exchange-switch')){state.exchangeFrom=(state.exchangeFrom||'IDR')==='IDR'?'USDT':'IDR';state.exchangeAmount='';state.exchangeUseAll=false;render()}if(b.dataset.txFilter){state.txFilter=b.dataset.txFilter;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows();$('[data-tx-filter]').forEach(function(button){button.classList.toggle('active',button.dataset.txFilter===state.txFilter)})}if(b.dataset.ownerType){state.ownerActivityType=b.dataset.ownerType;state.ownerActivityOffset=0;render()}if(b.dataset.ownerPage){state.ownerActivityOffset=Math.max(0,state.ownerActivityOffset+(b.dataset.ownerPage==='next'?50:-50));render()}if(b.hasAttribute('data-owner-reset')){state.ownerActivityType='all';state.ownerActivityOffset=0;state.ownerActivitySearch='';state.ownerActivityFrom='';state.ownerActivityTo='';render()}if(b.dataset.depositPreset){const amountField=$('input[name="amount"]',$('#txpanel'));if(amountField)amountField.value=b.dataset.depositPreset;}if(b.dataset.proof){const proofData=await api('/api/admin/deposits/'+encodeURIComponent(b.dataset.proof)+'/proof');const host=document.getElementById('proof-'+b.dataset.proof);if(host)host.innerHTML='<img src="'+esc(proofData.proofDataUrl)+'" alt="Bukti transfer" style="display:block;width:min(100%,360px);max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:12px;margin:10px 0">';b.textContent='Bukti ditampilkan';}if(b.dataset.ownerProof){const proofData=await api('/api/owner/deposits/'+encodeURIComponent(b.dataset.ownerProof)+'/proof');const host=document.getElementById('owner-proof-'+b.dataset.ownerProof);if(host)host.innerHTML='<img src="'+esc(proofData.proofDataUrl)+'" alt="Bukti deposit" style="display:block;width:min(100%,360px);max-height:260px;object-fit:contain;border:1px solid var(--line);border-radius:12px;margin:10px 0">';b.textContent='Bukti ditampilkan';}if(b.dataset.userStatus){const parts=b.dataset.userStatus.split('|');await api('/api/admin/users/'+encodeURIComponent(parts[0])+'/status',{method:'POST',body:{status:parts[1]}});toast('Status akun User diperbarui.');await refresh();state.page='admin';render()}if(b.dataset.side){state.side=b.dataset.side;render()}if(b.dataset.tradePeriod){state.tradePeriod=b.dataset.tradePeriod;state.tradeMarketKey='';loadTradeMarket(true)}if(b.dataset.tradeMultiplier){state.tradeMultiplier=b.dataset.tradeMultiplier==='manual'?-1:Number(b.dataset.tradeMultiplier);if(state.tradeMultiplier!==-1)state.tradeManualMultiplier=String(state.tradeMultiplier).replace('.',',');render()}if(b.dataset.tradeQtyStep){const n=Math.max(0,Math.min(1000000,tradeNumber(state.tradeQuantity)+(b.dataset.tradeQtyStep==='+'?0.01:-0.01)));state.tradeQuantity=n?String(Number(n.toFixed(8))).replace('.',','):'';render()}if(b.dataset.margin){state.margin=b.dataset.margin;render()}if(b.dataset.lev){state.leverage=Number(b.dataset.lev);render()}if(b.dataset.step){state.margin=String(Math.max(.01,amount()+(b.dataset.step==='+' ? 0.01 : -0.01)).toFixed(2));render()}if(b.hasAttribute('data-refresh')){if(state.page==='admin'||state.page==='owner')render();else{await refresh();if(state.page==='trade')await loadTradeMarket(true)}}if(b.dataset.close){const idemId='trade-close:'+b.dataset.close;const payload={};const idemKey=idemFor(idemId,payload);await api('/api/trading/positions/'+b.dataset.close+'/close',{method:'POST',body:payload,idem:true,idemKey});clearIdem(idemId);toast('Posisi simulasi ditutup.');await refresh()}if(b.dataset.review){const [kind,action,id]=b.dataset.review.split(':');await api('/api/admin/'+(kind==='deposit'?'deposits':'withdrawals')+'/'+id+'/'+action,{method:'POST',body:{note:'Diproses melalui NexusTrade Admin'}});toast('Permintaan '+action+' berhasil.');await refresh();state.page='admin';render()}if(b.id==='logout'){const exitPortal=state.portal;const endpoint=state.user.role==='owner'?'/api/owner/logout':state.user.role==='admin'?'/api/admin/logout':'/api/auth/logout';await api(endpoint,{method:'POST'});state.user=null;state.page='home';state.portal=exitPortal;const nextPath=exitPortal==='admin'?'/admin':exitPortal==='owner'?'/owner':'/';history.replaceState(null,'',nextPath);render()}if(b.id==='open-trade'){
 const multiplier=state.tradeMultiplier===-1?tradeNumber(state.tradeManualMultiplier):Number(state.tradeMultiplier);
 const payload={symbol:state.symbol,side:state.side,quantity:tradeNumber(state.tradeQuantity),multiplier};
 const market=state.tradeMarket,price=Number(market&&market.price||0),size=tradeTanganSize(state.symbol);
 if(!payload.quantity||!Number.isFinite(multiplier)||multiplier<0.01||multiplier>1000000)throw new Error('Jumlah tangan atau multiplier tidak valid.');
 if(!market||market.stale||!Number.isFinite(price)||price<=0)throw new Error('Harga live tidak tersedia. Trade belum dapat dikonfirmasi.');
 const estimate=Math.round((payload.quantity*size*price/multiplier+Number.EPSILON)*10000)/10000;
 if(!Number.isFinite(estimate)||estimate<=0||estimate>tradeBalance()||tradeBalance()<5)throw new Error('Saldo USDT tidak mencukupi untuk estimasi margin.');
 state.tradeConfirm={payload:payload,price:price,margin:estimate};state.tradeBusy=false;render();
}
if(b.hasAttribute('data-trade-cancel')){state.tradeConfirm=null;state.tradeBusy=false;render()}
if(b.hasAttribute('data-trade-result-close')){state.tradeResult=null;render()}
if(b.hasAttribute('data-trade-confirm')){
 const confirmation=state.tradeConfirm;if(!confirmation||state.tradeBusy)return;
 state.tradeBusy=true;render();
 try{
  const idemId='trade-open';const idemKey=idemFor(idemId,confirmation.payload);
  const opened=await api('/api/trading/open',{method:'POST',body:confirmation.payload,idem:true,idemKey});
  clearIdem(idemId);state.tradeConfirm=null;state.tradeBusy=false;state.tradeResult=opened;state.tradeQuantity='';
  toast('Trade diterima. Status: '+String(opened.status||'PENDING')+'.');
  await refresh();state.page='trade';render();
 }catch(tradeError){state.tradeBusy=false;render();throw tradeError;}
}}catch(err){toast(err.message);const app=$('#app');if(!state.user&&app){const notice=app.querySelector('.notice');if(notice){notice.textContent=err.message;notice.style.borderColor='var(--danger)'}}}});
document.addEventListener('change',e=>{if(e.target.id==='exchange-all'){state.exchangeUseAll=Boolean(e.target.checked);const amount=$('#exchange-amount');if(amount){const wallet=state.wallet.find(w=>w.asset==='IDR')||{available:0};state.exchangeAmount=e.target.checked?String(Math.floor(Number(wallet.available||0))):'';amount.value=state.exchangeAmount;updateExchangePreview();}}if(e.target.id==='transaction-filter'){state.txFilter=e.target.value;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows()}if(e.target.id==='symbol'){state.symbol=e.target.value;render()}if(e.target.id==='trade-symbol'){state.symbol=e.target.value;state.tradeMarketKey='';loadTradeMarket(true)}if(e.target.id==='trade-quantity'){state.tradeQuantity=e.target.value;updateTradeOpenButton()}if(e.target.id==='trade-manual-multiplier'){state.tradeManualMultiplier=e.target.value;updateTradeOpenButton()}});
document.addEventListener('input',e=>{if(e.target.id==='exchange-amount'){state.exchangeAmount=e.target.value;updateExchangePreview()}if(e.target.id==='transaction-search'){state.txSearch=e.target.value;const host=$('#tx-results');if(host)host.innerHTML=transactionHistoryRows()}if(e.target.id==='margin-input'){state.margin=e.target.value;const value=$('#trade-estimate');if(value)value.textContent=state.margin}if(e.target.id==='trade-quantity'){state.tradeQuantity=e.target.value;updateTradeOpenButton()}if(e.target.id==='trade-manual-multiplier'){state.tradeManualMultiplier=e.target.value;updateTradeOpenButton()}});
document.addEventListener('submit',async e=>{const f=e.target;if(!f.id.endsWith('-form'))return;e.preventDefault();const data=Object.fromEntries(new FormData(f).entries());if(f.id==='deposit-form'){const pf=f.querySelector('[name="proof"]')?.files?.[0];data.proofMeta=pf?{name:pf.name,size:pf.size,lastModified:pf.lastModified}:null;}const needsIdem=f.id==='deposit-form'||f.id==='withdraw-form'||f.id==='exchange-form'||f.id==='admin-adjust-form'||f.id.startsWith('admin-trade-settle-');const idemKey=needsIdem?idemFor(f.id,data):null;const idemOpt=needsIdem?{idem:true,idemKey:idemKey}:{};try{if(f.id==='control-form'){
  const endpoint=state.portal==='admin'?'/api/admin/login':'/api/owner/login';
  const res=await api(endpoint,{method:'POST',body:data});
  state.user=res.user;state.page=state.portal==='owner'?'owner':'admin';
  const app=$('#app');
  document.body.classList.toggle('auth-screen',false);
  document.title='NexusTrade | '+(state.portal==='owner'?'OWNER':'ADMIN');
  $('#whoami').textContent=res.user.display_name+' · '+res.user.role;
  $('#live-status').textContent=state.portal==='owner'?'OWNER PORTAL':'ADMIN PORTAL';
  $('#bottom').style.display='none';
  app.innerHTML='<div class="empty">Memuat '+(state.portal==='owner'?'Owner Console':'Admin Console')+'…</div>';
  try{
    const dashboard=state.portal==='owner'?await ownerView():await adminView();
    if(state.page==='admin'){app.innerHTML=dashboard;applyAdminTab();}
    else app.innerHTML=dashboard;
    toast('Login '+(state.portal==='owner'?'Owner':'Admin')+' berhasil.');
  }catch(err){
    app.innerHTML='<section class="card"><h3>Dashboard '+(state.portal==='owner'?'Owner':'Admin')+' belum dapat dimuat</h3><p class="muted">'+esc(err.message)+'</p><button type="button" data-refresh>Ulangi memuat dashboard</button></section>';
    toast(err.message);
  }
}if(f.id==='auth-form'){
  if(state.tab==='login'){
    const res=await api('/api/auth/login',{method:'POST',body:data});
    state.user=res.user;state.page='home';render();toast('Selamat datang kembali.');try{await refresh()}catch(err){toast('Login berhasil, tetapi data dashboard gagal dimuat: '+err.message);render()}
  }else if(state.registerStep==='phone'){
    const rawPhone=String(data.phone||'').trim();
    const digits=rawPhone.replace(/[^0-9]/g,'');
    const normalizedPhone=digits.startsWith('62')?'0'+digits.slice(2):digits;
    if(!/^0[0-9]{9,15}$/.test(normalizedPhone)){toast('Format nomor WhatsApp tidak valid. Gunakan nomor aktif dengan kode negara Indonesia atau awalan 08.');return}
    state.registerPhone=normalizedPhone;
    state.registerStep='password';
    render();
  }else{
    const res=await api('/api/auth/register',{method:'POST',body:{phone:state.registerPhone,password:data.password,inviteCode:data.inviteCode}});
    state.user=res.user;state.registerStep='phone';state.registerPhone='';state.page='home';render();toast('Pendaftaran berhasil. Akun dan sesi berhasil dibuat.');try{await refresh()}catch(err){toast('Registrasi berhasil, tetapi data dashboard gagal dimuat: '+err.message);render()}
  }
}if(f.id==='deposit-form'){
  const proofFile=f.querySelector('[name="proof"]')?.files?.[0];
  const proofDataUrl=await compressDepositProof(proofFile);
  const payload={asset:'IDR',amount:data.amount,method:data.method,proofDataUrl:proofDataUrl,referenceNote:data.referenceNote,bank:data.bank,accountNumber:data.accountNumber,accountName:data.accountName};
  await api('/api/deposits',{method:'POST',body:payload,...idemOpt});
  clearIdem(f.id);toast('Bukti deposit IDR dikirim. Menunggu pemeriksaan Admin.');f.reset();
  const me=await api('/api/auth/me');state.user=me.user;await refresh();
}if(f.id==='withdraw-form'){
  await api('/api/withdrawals',{method:'POST',body:{asset:'IDR',amount:data.amount},...idemOpt});
  clearIdem(f.id);toast('Permintaan withdrawal IDR tercatat.');f.reset();await refresh();
}if(f.id==='exchange-form'){const exchanged=await api('/api/exchange',{method:'POST',body:data,...idemOpt});clearIdem(f.id);state.exchangeAmount='';state.exchangeUseAll=false;toast('Berhasil menukar '+exchanged.from+' '+exchanged.fromAsset+' → '+exchanged.to+' '+exchanged.toAsset+'.');await refresh();render()}if(f.id.startsWith('admin-trade-settle-')){const payload={profitLoss:data.profitLoss,note:data.note||''};await api('/api/admin/trades/'+data.positionId+'/settle',{method:'POST',body:payload,...idemOpt});clearIdem(f.id);toast('Trade berhasil diselesaikan dan margin dikembalikan.');await refresh();state.page='admin';render()}if(f.id==='owner-activity-filter-form'){state.ownerActivitySearch=String(data.search||'').trim();state.ownerActivityFrom=String(data.from||'');state.ownerActivityTo=String(data.to||'');state.ownerActivityOffset=0;state.page='owner';render()}if(f.id==='profile-form'){await api('/api/profile',{method:'PATCH',body:data});const me=await api('/api/auth/me');state.user=me.user;toast('Profil diperbarui.');render()}if(f.id==='password-form'){await api('/api/profile/password',{method:'POST',body:{currentPassword:data.currentPassword,newPassword:data.newPassword}});f.reset();toast('Password berhasil diperbarui.');await refresh()}if(f.id==='admin-invite-form'){const created=await api('/api/admin/invites',{method:'POST',body:{}});state.adminInviteCode=created.code;toast('Kode undangan satu kali berhasil dibuat. Salin sebelum meninggalkan panel.');state.page='admin';state.adminTab='invites';render()}if(f.id==='admin-adjust-form'){await api('/api/admin/wallet/adjust',{method:'POST',body:data,...idemOpt});clearIdem(f.id);toast('Penyesuaian saldo simulasi tercatat di ledger.');await refresh();state.page='admin';render()}if(f.id==='owner-system-form'){const paused=String(data.paused)==='true';const res=await api('/api/owner/system',{method:'POST',body:{paused,reason:data.reason||''}});state.systemPaused=Boolean(res.system&&res.system.paused);state.systemPauseReason=res.system&&res.system.reason||'';toast(state.systemPaused?'Aktivitas transaksi User dijeda.':'Aplikasi dilanjutkan.');state.page='owner';render()}}catch(err){toast(err.message)}});
boot();setInterval(()=>{if(state.user)refresh().catch(()=>{})},30000);
</script></body></html>`;
