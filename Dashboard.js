const DASHBOARD_ESTILO = `.dash-head{display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:6px}
.dash-head .home-sub{margin-bottom:16px}
.dash-kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:16px}
.dash-kpi{--c:var(--acc);display:flex;gap:12px;align-items:center;background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:14px 16px;box-shadow:var(--sh);cursor:pointer;position:relative;overflow:hidden;transition:.18s}
.dash-kpi::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--c)}
.dash-kpi:hover{transform:translateY(-3px);box-shadow:var(--sh-md)}
.dash-kpi-ic{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:1.25rem;background:color-mix(in srgb,var(--c) 14%,#fff);flex-shrink:0}
.dash-kpi-v{font-size:1.65rem;font-weight:800;line-height:1.1;color:var(--c)}
.dash-kpi-l{font-size:.76rem;font-weight:600;color:var(--text);margin-top:1px}
.dash-kpi-s{font-size:.7rem;color:var(--muted);margin-top:1px}
.dash-content{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,320px);gap:16px;align-items:start}
.dash-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:16px}
.dash-card{background:var(--surface);border:1px solid var(--border);border-radius:14px;padding:18px;box-shadow:var(--sh);min-width:0}
.dash-s4:has(.dash-leg-i:hover),.dash-s4:has(.dash-leg-i:focus-visible){z-index:40}
.dash-upcoming{display:flex;flex-direction:column;height:clamp(280px,55vh,560px);min-height:0}
.dash-upcoming .dash-time{flex:1;min-height:0;overflow-y:auto;padding-right:4px}
.dash-upcoming .dash-ti{flex-shrink:0}
.dash-s3{grid-column:span 3}
.dash-s4{grid-column:span 4}
.dash-s5{grid-column:span 5}
.dash-s6{grid-column:span 6}
.dash-s8{grid-column:span 8}
.dash-ct{font-size:.74rem;font-weight:700;text-transform:uppercase;letter-spacing:.09em;color:var(--muted);margin-bottom:14px;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.dash-cs{font-size:.7rem;font-weight:500;text-transform:none;letter-spacing:0}
.dash-vazio{text-align:center;color:var(--muted);font-size:.82rem;padding:26px 10px}
.dash-donut-wrap{display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center}
.dash-donut{width:150px;height:150px;flex-shrink:0}
.dash-seg{transition:stroke-dasharray .9s cubic-bezier(.2,.8,.2,1)}
.dash-donut-v{font-size:26px;font-weight:800;fill:var(--text);font-family:var(--font)}
.dash-donut-l{font-size:9.5px;fill:var(--muted);font-family:var(--font)}
.dash-leg{display:flex;flex-direction:column;gap:9px;font-size:.8rem}
.dash-leg-i{position:relative;display:flex;width:100%;align-items:center;gap:8px;padding:6px 8px;border:0;border-radius:8px;background:transparent;color:var(--text);font:inherit;text-align:left;cursor:pointer}
.dash-leg-i:hover,.dash-leg-i:focus-visible{background:var(--acc-lt)}
.dash-leg-i:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dash-leg-i i{width:10px;height:10px;border-radius:3px;display:inline-block}
.dash-status-count{margin-left:auto;padding-left:14px;font-weight:700}
.dash-status-tip{position:absolute;z-index:30;top:0;left:calc(100% + 8px);width:250px;max-width:calc(100vw - 32px);padding:10px 12px;border:1px solid var(--border);border-radius:10px;background:var(--surface);box-shadow:var(--sh-md);color:var(--text);text-align:left;visibility:hidden;opacity:0;transform:translateX(-3px);transition:opacity .15s,transform .15s,visibility .15s;pointer-events:auto}
.dash-status-tip::before{position:absolute;top:0;right:100%;width:8px;height:100%;content:''}
.dash-leg-i:hover .dash-status-tip,.dash-leg-i:focus-visible .dash-status-tip{visibility:visible;opacity:1;transform:translateX(0)}
.dash-status-list{display:flex;flex-direction:column;gap:6px}
.dash-status-item{display:block;overflow:hidden;font-size:.75rem;font-weight:600;text-overflow:ellipsis;white-space:nowrap}
.dash-status-empty{display:block;color:var(--muted);font-size:.75rem;font-weight:500}
.dash-cols{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:8px;height:190px;align-items:end}
.dash-col{display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end;gap:4px}
.dash-col[onclick]{cursor:pointer}
.dash-col[onclick]:focus-visible{outline:2px solid var(--acc);outline-offset:3px;border-radius:8px}
.dash-col-n{font-size:.74rem;font-weight:700;height:16px;color:var(--text)}
.dash-col-track{flex:1;width:100%;display:flex;align-items:flex-end;background:#f4f6fd;border-radius:7px;overflow:hidden}
.dash-col-bar{width:100%;background:linear-gradient(180deg,#818cf8,var(--acc));border-radius:7px 7px 0 0;transform-origin:bottom;animation:dashGrowY .7s cubic-bezier(.2,.8,.2,1) both;transition:filter .15s}
.dash-col:hover .dash-col-bar{filter:brightness(1.12)}
.dash-col.late .dash-col-bar{background:linear-gradient(180deg,#f87171,var(--danger))}
.dash-col.atual .dash-col-bar{background:linear-gradient(180deg,#fbbf24,var(--warn))}
.dash-col-l{font-size:.62rem;color:var(--muted);white-space:nowrap}
.dash-col.late .dash-col-l{color:var(--danger);font-weight:700}
.dash-rows{display:flex;flex-direction:column;gap:12px}
.dash-row{display:grid;grid-template-columns:minmax(0,130px) minmax(0,1fr) auto;gap:10px;align-items:center;font-size:.8rem}
.dash-row-n{display:flex;align-items:center;gap:7px;min-width:0}
.dash-row-n span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.dash-row-t{font-size:.72rem;color:var(--muted);white-space:nowrap}
.dash-row[onclick]{cursor:pointer;border-radius:8px;padding:3px 5px;margin:-3px -5px;transition:background .15s}
.dash-row[onclick]:hover{background:var(--acc-lt)}
.dash-row[onclick]:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dash-bar{height:10px;border-radius:999px;background:#eef1fb;overflow:hidden;display:flex}
.dash-bar>div{height:100%;transform-origin:left;animation:dashGrowX .8s cubic-bezier(.2,.8,.2,1) both}
.dash-prios{display:flex;flex-direction:column;gap:10px}
.dash-prio{display:grid;grid-template-columns:62px minmax(0,1fr) 24px;gap:8px;align-items:center;font-size:.76rem}
.dash-prio[onclick]{cursor:pointer;border-radius:8px}
.dash-prio[onclick]:hover{background:var(--acc-lt)}
.dash-prio[onclick]:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dash-prio-l{color:var(--muted)}
.dash-prio-n{text-align:right;font-weight:700}
.dash-ins{display:flex;flex-direction:column;gap:10px}
.dash-in{display:flex;gap:12px;padding:11px 13px;border-radius:12px;border:1px solid var(--border);border-left-width:4px;background:#fcfcff;transition:.15s}
.dash-in[onclick]{cursor:pointer}
.dash-in[onclick]:hover{transform:translateX(3px);box-shadow:var(--sh)}
.dash-in.danger{border-left-color:var(--danger);background:#fff7f7}
.dash-in.warn{border-left-color:var(--warn);background:#fffbf0}
.dash-in.info{border-left-color:var(--acc);background:#f8f9ff}
.dash-in.ok{border-left-color:var(--ok);background:#f4fdf9}
.dash-in-ic{font-size:1.25rem;line-height:1.2}
.dash-in-t{font-weight:700;font-size:.86rem}
.dash-in-d{font-size:.78rem;color:var(--muted);margin-top:2px}
.dash-foco{display:flex;flex-direction:column;gap:9px;max-height:360px;overflow-y:auto;padding-right:4px}
.dash-minhas{cursor:pointer}
.dash-fi{display:flex;align-items:center;gap:11px;padding:10px 12px;border:1px solid var(--border);border-radius:12px;cursor:pointer;transition:.15s;background:#fff}
.dash-fi:hover{border-color:var(--acc);box-shadow:var(--sh)}
.dash-fi-b{width:4px;align-self:stretch;border-radius:4px;flex-shrink:0}
.dash-fi-i{flex:1;min-width:0}
.dash-fi-n{font-weight:600;font-size:.85rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dash-fi-c{font-size:.72rem;color:var(--muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dash-fi-actions{display:flex;align-items:center;gap:6px;flex-shrink:0}
.dash-fi-edit{width:auto;padding:5px 8px;border:1px solid var(--border);border-radius:8px;background:#fff;color:var(--text);font:600 .72rem var(--font);cursor:pointer}
.dash-fi-edit:hover{border-color:var(--acc);color:var(--acc)}
.dash-time{display:flex;flex-direction:column;gap:9px}
.dash-ti{display:flex;align-items:center;gap:11px;cursor:pointer;padding:6px;border-radius:10px;transition:.15s}
.dash-ti:hover{background:var(--acc-lt)}
.dash-ti-d{width:44px;border-radius:10px;padding:5px 0;text-align:center;flex-shrink:0;color:#fff;background:linear-gradient(135deg,var(--acc),#6366f1)}
.dash-ti-d.pz{background:linear-gradient(135deg,var(--warn),#fbbf24)}
.dash-ti-d b{display:block;font-size:1.05rem;line-height:1}
.dash-ti-d small{font-size:.58rem;text-transform:uppercase;letter-spacing:.06em;opacity:.9}
.dash-ti-n{font-weight:600;font-size:.83rem}
.dash-ti-s{font-size:.72rem;color:var(--muted)}
@keyframes dashGrowY{from{transform:scaleY(0)}}
@keyframes dashGrowX{from{transform:scaleX(0)}}
@media(max-width:1000px){
    .dash-content{grid-template-columns:minmax(0,1fr)}
    .dash-upcoming{height:clamp(280px,55vh,420px)}
}
@media(max-width:1200px){
    .dash-kpis{grid-template-columns:repeat(3,minmax(0,1fr))}
    .dash-s3,.dash-s4,.dash-s5,.dash-s8{grid-column:span 6}
}
@media(max-width:760px){
    .dash-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}
    .dash-s3,.dash-s4,.dash-s5,.dash-s6,.dash-s8{grid-column:span 12}
    .dash-row{grid-template-columns:minmax(0,100px) minmax(0,1fr) auto}
}
/* ===== Layout em uma tela (sem rolagem da pagina) ===== */
.dash-wrap{display:flex;flex-direction:column;gap:12px;min-width:0}
.dash-wrap .dash-head{margin-bottom:0;align-items:center}
.dash-wrap .home-greeting{font-size:1.4rem;margin-bottom:0;line-height:1.2}
.dash-wrap .home-sub{margin-bottom:0;font-size:.8rem}
.dash-wrap .dash-kpis{margin-bottom:0;gap:12px}
.dash-wrap .dash-kpi{padding:10px 14px;gap:10px}
.dash-wrap .dash-kpi-ic{width:36px;height:36px;font-size:1.05rem;border-radius:10px}
.dash-wrap .dash-kpi-v{font-size:1.4rem}
.dash-wrap .dash-kpi-l{font-size:.74rem}
.dash-wrap .notice-wrap{margin:0!important;padding:8px 14px}
.dash-c{padding:14px 16px;display:flex;flex-direction:column;min-width:0;min-height:260px}
.dash-c .dash-ct{margin-bottom:10px;flex-shrink:0}
.dash-scroll{flex:1;min-height:0;overflow-y:auto;padding-right:4px}
.dash-scroll .dash-foco{max-height:none;overflow:visible;padding-right:0}
.dash-c .dash-row{grid-template-columns:minmax(0,86px) minmax(0,1fr) auto;gap:8px;font-size:.76rem}
.dash-c.ga-mp .dash-row{grid-template-columns:minmax(0,150px) minmax(0,1fr) auto}
.dash-c .dash-in{padding:8px 11px;gap:10px}
.dash-c .dash-in-d{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dash-line-box{position:relative;flex:1;min-height:200px}
.dash-line-svg{position:absolute;left:0;top:0;display:block}
.dash-nota{display:block;margin-top:6px;flex-shrink:0;color:var(--muted)}
    .dash-filtros{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.dash-cat{display:inline-flex;align-items:center;gap:8px;font-size:.74rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.dash-cat-top{width:auto;padding:6px 30px 6px 12px;font-size:.82rem;font-weight:600;border-radius:9px;text-transform:none;letter-spacing:0;color:var(--text)}
.dash-cat-sel{width:auto;max-width:60%;padding:4px 24px 4px 9px;border:1px solid var(--border);border-radius:8px;background:#fff;font:600 .72rem var(--font);color:var(--text);text-transform:none;letter-spacing:0;cursor:pointer}
.dash-cat-sel:focus{outline:2px solid var(--acc);outline-offset:1px}
.dash-lg{display:flex;gap:12px;font-size:.7rem;font-weight:600;text-transform:none;letter-spacing:0;color:var(--muted)}
.dash-lg i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:5px;vertical-align:middle}
@media(min-width:1201px) and (min-height:600px){
    .main:has(#tab-home.active){padding-top:20px;padding-bottom:20px}
    .dash-c{min-height:0;overflow:hidden}
    .dash-line-box{min-height:0}
    .dash-c:has(.dash-leg-i:hover),.dash-c:has(.dash-leg-i:focus-visible){z-index:40}
    .dash-c .dash-donut{width:clamp(88px,14vh,112px);height:clamp(88px,14vh,112px)}
    .dash-c .dash-donut-wrap{flex-wrap:nowrap;gap:10px;justify-content:center}
    .dash-c .dash-leg{gap:2px;font-size:.74rem;min-width:0}
    .dash-c .dash-leg-i{padding:4px 6px}
}
.dash-fluxo{margin-top:16px;min-width:0}
.dash-fluxo .dash-ct{margin-bottom:10px}
.dash-fx-top{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px}
.dash-fx-leg{display:flex;gap:14px;flex-wrap:wrap;font-size:.7rem;font-weight:600;color:var(--muted)}
.dash-fx-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}
.dash-fx-leg i.dep{width:18px;height:0;border-radius:0;border-top:2px dashed #f59e0b;background:none;vertical-align:3px}
.dash-fx-qtd{display:inline-flex;align-items:center;gap:8px;font-size:.72rem;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:.06em}
.dash-fx-sel{padding:4px 24px 4px 9px;border:1px solid var(--border);border-radius:8px;background:#fff;font:600 .74rem var(--font);color:var(--text);cursor:pointer}
.dash-fx-sel:focus{outline:2px solid var(--acc);outline-offset:1px}
.dash-fx-box{position:relative;width:100%;overflow:hidden}
.dash-fx-canvas{position:relative}
.dash-fx-svg{position:absolute;left:0;top:0;pointer-events:none;overflow:visible}
.dash-fx-link{fill:none;stroke:#94a3b8;stroke-width:2}
.dash-fx-dep{fill:none;stroke:#f59e0b;stroke-width:1.6;stroke-dasharray:5 4;opacity:.42;transition:opacity .15s}
.dash-fx-dep.on{opacity:1;stroke-width:2.2}
.dash-fx-n{--fc:var(--acc);position:absolute;box-sizing:border-box;display:flex;gap:9px;align-items:flex-start;padding:9px 10px;background:var(--surface);border:1px solid var(--border);border-left:4px solid var(--fc);border-radius:12px;box-shadow:var(--sh);cursor:pointer;overflow:hidden;transition:transform .15s,box-shadow .15s,opacity .15s}
.dash-fx-n:hover,.dash-fx-n:focus-visible{transform:translateY(-2px);box-shadow:var(--sh-md)}
.dash-fx-n:focus-visible{outline:2px solid var(--acc);outline-offset:2px}
.dash-fx-n.late{--fc:var(--danger)}
.dash-fx-n.hoje{--fc:#f97316}
.dash-fx-n.sem7{--fc:var(--warn)}
.dash-fx-n.depois{--fc:var(--acc)}
.dash-fx-n.semprazo{--fc:#94a3b8}
.dash-fx-num{flex-shrink:0;width:24px;height:24px;border-radius:50%;background:var(--fc);color:#fff;font-size:.72rem;font-weight:800;display:flex;align-items:center;justify-content:center}
.dash-fx-b{min-width:0;flex:1}
.dash-fx-nm{font-weight:700;font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dash-fx-sub{font-size:.68rem;color:var(--muted);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dash-fx-tags{display:flex;align-items:center;gap:5px;margin-top:6px;flex-wrap:nowrap;overflow:hidden}
.dash-fx-tags .badge{flex-shrink:0;white-space:nowrap}
.dash-fx-p{flex-shrink:0;font-size:.66rem;font-weight:800;padding:1px 6px;border-radius:999px;color:#fff;background:var(--pc,#94a3b8)}
.dash-fx-s{flex-shrink:0;font-size:.74rem}
.dash-fx-k{flex-shrink:0;font-size:.64rem;font-weight:700;padding:1px 6px;border-radius:999px;background:#fffbeb;color:#b45309;border:1px solid #fde68a;white-space:nowrap}
.dash-fx-k.lib{background:#f5f3ff;color:#6d28d9;border-color:#ddd6fe}
.dash-fx-t{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:6px;border-radius:999px;font-size:.78rem;font-weight:700}
.dash-fx-t.ini{background:var(--acc-lt);color:var(--acc);border:1px solid color-mix(in srgb,var(--acc) 30%,#fff)}
.dash-fx-t.fim{background:#ecfdf5;color:#047857;border:1px solid #a7f3d0}
.dash-fx-canvas.hl .dash-fx-n:not(.rel){opacity:.42}
.dash-fx-canvas.hl .dash-fx-n.rel{box-shadow:var(--sh-md)}

.dash-grid2{--dash-u:36px;display:grid;grid-template-columns:repeat(20,minmax(0,1fr));grid-auto-rows:var(--dash-u);grid-auto-flow:row dense;gap:12px}
.dash-w{position:relative;min-width:0;min-height:0}
.dash-wc{height:100%;min-height:0}
.dash-wc>.dash-card,.dash-wc>.dash-kpi{height:100%;box-sizing:border-box;margin:0}
.dash-w .dash-c{min-height:0;overflow:hidden}
.dash-w .dash-line-box{min-height:0}
.dash-w[data-w="st"] .dash-c{overflow:visible}
.dash-w:has(.dash-leg-i:hover),.dash-w:has(.dash-leg-i:focus-visible){z-index:40}
.dash-wc>.dash-fluxo{margin-top:0;display:flex;flex-direction:column;overflow:hidden}
.dash-fluxo .dash-fx-top{flex-shrink:0}
.dash-fluxo .dash-fx-box{flex:1;min-height:0;overflow-y:auto;overflow-x:hidden;scrollbar-gutter:stable}
.dash-cfg-btn.active{background:var(--acc);color:#fff;border-color:var(--acc)}
.dash-edit-bar{display:flex;align-items:center;gap:10px 16px;flex-wrap:wrap;padding:9px 14px;border:1px dashed color-mix(in srgb,var(--acc) 55%,#fff);border-radius:12px;background:var(--acc-lt);font-size:.78rem;color:var(--text)}
.dash-edit-bar span{color:var(--muted)}
.dash-tray{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.dash-chip{border:1px solid var(--border);background:#fff;border-radius:999px;padding:3px 10px;font:600 .72rem var(--font);color:var(--text);cursor:pointer}
.dash-chip:hover{border-color:var(--acc);color:var(--acc)}
.dash-edit .dash-w{outline:2px dashed color-mix(in srgb,var(--acc) 55%,#fff);outline-offset:2px;border-radius:14px}
.dash-edit .dash-wc{opacity:.9}
.dash-edit .dash-w.dash-arrastando{opacity:.35}
.dash-edit .dash-w::after{content:attr(data-tam);position:absolute;left:10px;bottom:6px;font:700 .62rem var(--font);color:var(--acc);background:#fff;border:1px solid var(--border);border-radius:6px;padding:0 5px;pointer-events:none;z-index:3}
.dash-ov{position:absolute;inset:0;pointer-events:none;z-index:5}
.dash-ov-t{position:absolute;top:5px;left:5px;right:5px;display:flex;align-items:center;gap:4px}
.dash-ov-sp{flex:1}
.dash-ob{pointer-events:auto;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:7px;background:#fff;color:var(--text);font-size:.72rem;line-height:1;cursor:pointer;box-shadow:var(--sh);padding:0}
.dash-ob:hover,.dash-ob:focus-visible{border-color:var(--acc);color:var(--acc)}
.dash-edit .dash-w{cursor:grab}
.dash-edit .dash-w:active{cursor:grabbing}
.dash-rz{pointer-events:auto;position:absolute;right:3px;bottom:3px;width:22px;height:22px;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:7px;background:#fff;color:var(--acc);font-size:.8rem;cursor:nwse-resize;touch-action:none;box-shadow:var(--sh);padding:0}
.dash-pop{cursor:default;pointer-events:auto;position:absolute;top:34px;right:5px;z-index:60;width:min(270px,calc(100% - 10px));padding:12px;border:1px solid var(--border);border-radius:12px;background:var(--surface);box-shadow:var(--sh-md);font-size:.8rem;display:flex;flex-direction:column;gap:6px}
.dash-pop-t{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:.74rem;text-transform:uppercase;letter-spacing:.07em;color:var(--muted)}
.dash-pop-i{display:flex;align-items:center;gap:8px;padding:4px 2px;cursor:pointer;font-weight:600}
.dash-pop-i i{width:10px;height:10px;border-radius:3px;display:inline-block;flex-shrink:0}
.dash-pop-i span{flex:1;min-width:0}
.dash-pop-i b{min-width:20px;text-align:right}
.dash-pop-n{font-size:.68rem;color:var(--muted);line-height:1.4}
@media(max-width:1200px){
    .dash-grid2{--dash-u:34px}
    .dash-w{grid-column:span 10!important}
    .dash-w[data-w="fx"]{grid-column:span 20!important}
}
@media(max-width:760px){
    .dash-w-card{grid-column:span 20!important}
}
`;

document.head.appendChild(Object.assign(document.createElement('style'), { textContent: DASHBOARD_ESTILO }));

let dashEscopo = localStorage.getItem('fd-dash-escopo') || 'workspace';
let dashDados = null;
let dashCategoria = localStorage.getItem('fd-dash-categoria') || '';
let dashFluxoQtd = localStorage.getItem('fd-dash-fluxo-qtd') || '12';

function dashCategoriaDoProjeto(pid) {
    const projetos = typeof wsProjetos !== 'undefined' ? wsProjetos : [];
    const pastas = typeof wsPastasProjetos !== 'undefined' ? wsPastasProjetos : [];
    const p = projetos.find(x => x.id === pid);
    const pasta = p && p.pasta_id ? pastas.find(x => String(x.id) === String(p.pasta_id)) : null;
    return pasta && pasta.categoria ? pasta.categoria : '';
}
function dashNaCategoria(e) {
    if (!dashCategoria) return true;
    const c = dashCategoriaDoProjeto(e.sessoes && e.sessoes.projetos ? e.sessoes.projetos.id : null);
    return dashCategoria === '__none__' ? !c : c === dashCategoria;
}
function dashCategorias() {
    const pastas = typeof wsPastasProjetos !== 'undefined' ? wsPastasProjetos : [];
    return [...new Set(pastas.map(p => p.categoria).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}
function dashSetCategoria(v) {
    dashCategoria = v;
    localStorage.setItem('fd-dash-categoria', v);
    dashRender();
}
function dashSeletorCategoria(cats, classe) {
    if (!cats.length) return '';
    return `<select class="${classe}" aria-label="Filtrar o dashboard por categoria" title="Filtra todos os indicadores do dashboard" onchange="dashSetCategoria(this.value)">
        <option value="">Todas as categorias</option>
        ${cats.map(c => `<option value="${escH(c)}" ${dashCategoria === c ? 'selected' : ''}>${escH(c)}</option>`).join('')}
        <option value="__none__" ${dashCategoria === '__none__' ? 'selected' : ''}>Sem categoria</option>
    </select>`;
}

const DASH_COR_STATUS = { naoIniciado: '#cbd5e1', andamento: '#f59e0b', concluido: '#10b991' };
const DASH_COR_PRIO = ['#94a3b8', '#38bdf8', '#818cf8', '#f59e0b', '#ef4444'];
const DASH_LBL_PRIO = ['0 · Baixa', '1', '2', '3', '4 · Alta'];

function dashFmt(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }
function dashData(s) { return new Date(s + 'T00:00:00'); }
function dashHoje() { const h = new Date(); h.setHours(0, 0, 0, 0); return h; }
function dashDias(s) { return Math.round((dashData(s) - dashHoje()) / 86400000); }
function dashCurta(s) { return dashData(s).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }); }
function dashPl(n, s, p) { return n === 1 ? s : p; }
function dashPct(a, b) { return b ? Math.round(a / b * 100) : 0; }

function dashMetricas(lista) {
    const abertas = lista.filter(e => e.status !== 'Concluído');
    const m = {
        total: lista.length,
        abertas,
        naoIniciado: lista.filter(e => e.status === 'Não iniciado').length,
        andamento: lista.filter(e => e.status === 'Em andamento').length,
        concluidas: lista.filter(e => e.status === 'Concluído').length,
        vencidas: abertas.filter(e => e.prazo && dashDias(e.prazo) < 0).sort((a, b) => a.prazo.localeCompare(b.prazo)),
        hoje: abertas.filter(e => e.prazo && dashDias(e.prazo) === 0),
        proximas: abertas.filter(e => e.prazo && dashDias(e.prazo) > 0 && dashDias(e.prazo) <= 7).sort((a, b) => a.prazo.localeCompare(b.prazo)),
        semPrazo: abertas.filter(e => !e.prazo),
        semResp: abertas.filter(e => !e.responsavel_id),
        altaPrio: abertas.filter(e => (e.prioridade || 0) >= 3)
    };
    m.taxa = dashPct(m.concluidas, m.total);
    return m;
}

function dashPorResponsavel(lista) {
    const mapa = new Map();
    lista.forEach(e => {
        const k = e.responsavel_id || 0;
        if (!mapa.has(k)) {
            const u = wsMembers.find(x => x.id === k);
            mapa.set(k, { id: k, nome: k ? (u ? u.nome : 'Ex-membro') : 'Sem responsável', nao: 0, and: 0, ok: 0, total: 0, abertas: 0 });
        }
        const r = mapa.get(k);
        r.total++;
        if (e.status === 'Concluído') r.ok++;
        else { r.abertas++; if (e.status === 'Em andamento') r.and++; else r.nao++; }
    });
    return [...mapa.values()].sort((a, b) => b.abertas - a.abertas || b.total - a.total).slice(0, 6);
}

function dashPorProjeto(lista) {
    const mapa = new Map();
    lista.forEach(e => {
        const p = e.sessoes && e.sessoes.projetos;
        if (!p) return;
        if (!mapa.has(p.id)) mapa.set(p.id, { id: p.id, nome: p.nome, total: 0, ok: 0, vencidas: 0 });
        const r = mapa.get(p.id);
        r.total++;
        if (e.status === 'Concluído') r.ok++;
        else if (e.prazo && dashDias(e.prazo) < 0) r.vencidas++;
    });
    return [...mapa.values()].sort((a, b) => b.total - a.total).slice(0, 7);
}

function dashSemanas(abertas) {
    const ini = dashHoje();
    ini.setDate(ini.getDate() - ((ini.getDay() + 6) % 7));
    const b = [{ rotulo: 'Atrasadas', n: 0, tipo: 'late' }];
    for (let i = 0; i < 8; i++) {
        const d = new Date(ini);
        d.setDate(d.getDate() + i * 7);
        b.push({ rotulo: dashCurta(dashFmt(d)), n: 0, tipo: i === 0 ? 'atual' : 'norm', data: dashFmt(d) });
    }
    abertas.forEach(e => {
        if (!e.prazo) return;
        if (dashDias(e.prazo) < 0) { b[0].n++; return; }
        const idx = Math.floor(Math.round((dashData(e.prazo) - ini) / 86400000) / 7);
        if (idx >= 0 && idx < 8) b[idx + 1].n++;
    });
    return b;
}

function dashPrioridades(abertas) {
    const n = [0, 0, 0, 0, 0];
    abertas.forEach(e => { n[Math.min(4, Math.max(0, e.prioridade || 0))]++; });
    return n;
}

function dashDonut(partes, centro, sub) {
    const r = 54, C = 2 * Math.PI * r;
    const total = partes.reduce((t, p) => t + p.v, 0);
    let acc = 0;
    const segs = partes.filter(p => p.v > 0).map(p => {
        const len = p.v / total * C;
        const vis = Math.max(len - (partes.filter(x => x.v > 0).length > 1 ? 2 : 0), 0.5);
        const s = `<circle class="dash-seg" cx="70" cy="70" r="${r}" fill="none" stroke="${p.cor}" stroke-width="16" stroke-dasharray="0 ${C}" stroke-dashoffset="${-acc}" data-da="${vis} ${C - vis}" transform="rotate(-90 70 70)"><title>${escH(p.nome)}: ${p.v}</title></circle>`;
        acc += len;
        return s;
    }).join('');
    return `<svg viewBox="0 0 140 140" class="dash-donut"><circle cx="70" cy="70" r="${r}" fill="none" stroke="#eef2ff" stroke-width="16"/>${segs}<text x="70" y="70" text-anchor="middle" class="dash-donut-v">${centro}</text><text x="70" y="87" text-anchor="middle" class="dash-donut-l">${sub}</text></svg>`;
}

function dashLegendaStatus(chave, nome, status, cor, etapas) {
    const correspondentes = etapas.filter(etapa => etapa.status === status);
    const relacionadas = correspondentes.slice(0, 5);
    const tooltipId = `dash-status-${chave}`;
    const lista = relacionadas.length
        ? `<span class="dash-status-list">${relacionadas.map(etapa => `<span class="dash-status-item">${escH(etapa.nome)}</span>`).join('')}</span>`
        : '<span class="dash-status-empty">Nenhuma etapa neste status.</span>';
    return `<button type="button" class="dash-leg-i" onclick="dashMostrarEtapasStatus('${status}','${nome}')" aria-label="${nome}: ${correspondentes.length} ${dashPl(correspondentes.length, 'etapa', 'etapas')}" aria-describedby="${tooltipId}"><i style="background:${cor}"></i>${nome}<span class="dash-status-count">${correspondentes.length}</span><span class="dash-status-tip" id="${tooltipId}" role="tooltip">${lista}</span></button>`;
}

function dashMostrarEtapasStatus(status, nome) {
    const etapas = dashEtapasNoEscopo().filter(etapa => etapa.status === status);
    const conteudo = etapas.length ? `<div class="dash-foco">${etapas.map(etapa => {
        const sessao = etapa.sessoes;
        const projeto = sessao?.projetos;
        return `<div class="dash-fi" ${projeto ? `onclick="dashAbrirProjetoEtapa(${projeto.id})"` : ''}>
            <span class="dash-fi-b" style="background:${status === 'Concluído' ? 'var(--ok)' : status === 'Em andamento' ? 'var(--warn)' : '#cbd5e1'}"></span>
            <div class="dash-fi-i">
                <div class="dash-fi-n">${escH(etapa.nome)}</div>
                <div class="dash-fi-c">${escH(projeto?.nome || 'Projeto')} · ${escH(sessao?.nome || 'Atividade')}${etapa.prazo ? ` · ${dashCurta(etapa.prazo)}` : ''}</div>
            </div>
            <div class="dash-fi-actions"><span class="badge ${status === 'Concluído' ? 'b-green' : status === 'Em andamento' ? 'b-amber' : 'b-gray'}">${escH(status)}</span>
                ${currentUserCanEdit ? `<button class="dash-fi-edit" onclick="event.stopPropagation();editarEtapa(${etapa.id})">✏️ Editar</button>` : ''}
            </div>
        </div>`;
    }).join('')}</div>` : '<div class="dash-vazio">Nenhuma etapa neste status.</div>';
    abrirModal(`Etapas · ${escH(nome)}`, conteudo, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}

function dashColunas(semanas) {
    const max = Math.max(1, ...semanas.map(s => s.n));
    return `<div class="dash-cols">${semanas.map(s => `
        <div class="dash-col ${s.tipo}" role="button" tabindex="0" onclick="dashMostrarEtapasSemana('${s.tipo}','${s.data || ''}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dashMostrarEtapasSemana('${s.tipo}','${s.data || ''}')}" title="${s.n} ${dashPl(s.n, 'prazo', 'prazos')} · clique para ver etapas">
            <div class="dash-col-n">${s.n || ''}</div>
            <div class="dash-col-track"><div class="dash-col-bar" style="height:${s.n ? Math.max(6, s.n / max * 100) : 0}%"></div></div>
            <div class="dash-col-l">${s.rotulo}</div>
        </div>`).join('')}</div>`;
}

function dashMostrarEtapasSemana(tipo, inicio) {
    const hoje = dashFmt(dashHoje());
    const fimSemana = new Date(dashData(inicio));
    fimSemana.setDate(fimSemana.getDate() + 7);
    const etapas = dashEtapasNoEscopo().filter(etapa => {
        if (etapa.status === 'Concluído' || !etapa.prazo) return false;
        return tipo === 'late'
            ? etapa.prazo < hoje
            : etapa.prazo >= inicio && etapa.prazo < dashFmt(fimSemana);
    }).sort((a, b) => a.prazo.localeCompare(b.prazo));

    const titulo = tipo === 'late'
        ? 'Etapas atrasadas'
        : `Etapas da semana de ${dashCurta(inicio)}`;
    const conteudo = etapas.length ? `<div class="dash-foco">${etapas.map(etapa => {
        const sessao = etapa.sessoes;
        const projeto = sessao?.projetos;
        return `<div class="dash-fi" ${projeto ? `onclick="dashAbrirProjetoEtapa(${projeto.id})"` : ''}>
            <span class="dash-fi-b" style="background:${etapa.status === 'Em andamento' ? 'var(--warn)' : '#cbd5e1'}"></span>
            <div class="dash-fi-i">
                <div class="dash-fi-n">${escH(etapa.nome)}</div>
                <div class="dash-fi-c">${escH(projeto?.nome || 'Projeto')} · ${escH(sessao?.nome || 'Atividade')} · ${dashCurta(etapa.prazo)}</div>
            </div>
            <div class="dash-fi-actions"><span class="badge ${etapa.status === 'Em andamento' ? 'b-amber' : 'b-gray'}">${escH(etapa.status)}</span>
                ${currentUserCanEdit ? `<button class="dash-fi-edit" onclick="event.stopPropagation();editarEtapa(${etapa.id})">✏️ Editar</button>` : ''}
            </div>
        </div>`;
    }).join('')}</div>` : '<div class="dash-vazio">Nenhuma etapa em aberto neste período.</div>';
    abrirModal(titulo, conteudo, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}

function dashEtapasNoEscopo() {
    const base = dashDados.etapas.filter(dashNaCategoria);
    return dashEscopo === 'meu'
        ? base.filter(etapa => etapa.responsavel_id === currentUser.id)
        : base;
}

function dashAbrirProjetoEtapa(projetoId) {
    fecharModal();
    switchTab('projetos');
    abrirProjeto(projetoId);
}

function dashLinhasResp(rows) {
    const max = Math.max(1, ...rows.map(r => r.total));
    return `<div class="dash-rows">${rows.map(r => {
        const u = wsMembers.find(x => x.id === r.id);
        const av = u ? avatar(u) : `<span class="av" style="background:#94a3b8">?</span>`;
        const w = k => r[k] / max * 100;
        return `<div class="dash-row" role="button" tabindex="0" onclick="dashMostrarEtapasResponsavel(${r.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dashMostrarEtapasResponsavel(${r.id})}" title="${escH(r.nome)}: ${r.ok} concluídas · ${r.and} em andamento · ${r.nao} não iniciadas · clique para ver etapas">
            <div class="dash-row-n">${av}<span>${escH(r.id ? r.nome.split(' ')[0] : 'Sem resp.')}</span></div>
            <div class="dash-bar"><div style="width:${w('ok')}%;background:${DASH_COR_STATUS.concluido}"></div><div style="width:${w('and')}%;background:${DASH_COR_STATUS.andamento}"></div><div style="width:${w('nao')}%;background:${DASH_COR_STATUS.naoIniciado}"></div></div>
            <div class="dash-row-t">${r.abertas} ${dashPl(r.abertas, 'aberta', 'abertas')}</div>
        </div>`;
    }).join('')}</div>`;
}

function dashMostrarEtapasResponsavel(responsavelId) {
    const etapas = dashEtapasNoEscopo().filter(etapa =>
        (etapa.responsavel_id || 0) === responsavelId
    ).sort((a, b) => {
        if (a.status === 'Concluído' && b.status !== 'Concluído') return 1;
        if (a.status !== 'Concluído' && b.status === 'Concluído') return -1;
        if (!a.prazo) return 1;
        if (!b.prazo) return -1;
        return a.prazo.localeCompare(b.prazo);
    });
    const nome = responsavelId
        ? wsMembers.find(membro => membro.id === responsavelId)?.nome || 'Ex-membro'
        : 'Sem responsável';
    const conteudo = etapas.length ? `<div class="dash-foco">${etapas.map(etapa => {
        const sessao = etapa.sessoes;
        const projeto = sessao?.projetos;
        return `<div class="dash-fi" ${projeto ? `onclick="dashAbrirProjetoEtapa(${projeto.id})"` : ''}>
            <span class="dash-fi-b" style="background:${etapa.status === 'Concluído' ? 'var(--ok)' : etapa.status === 'Em andamento' ? 'var(--warn)' : '#cbd5e1'}"></span>
            <div class="dash-fi-i">
                <div class="dash-fi-n">${escH(etapa.nome)}</div>
                <div class="dash-fi-c">${escH(projeto?.nome || 'Projeto')} · ${escH(sessao?.nome || 'Atividade')}${etapa.prazo ? ` · ${dashCurta(etapa.prazo)}` : ''}</div>
            </div>
            <div class="dash-fi-actions"><span class="badge ${etapa.status === 'Concluído' ? 'b-green' : etapa.status === 'Em andamento' ? 'b-amber' : 'b-gray'}">${escH(etapa.status)}</span>
                ${currentUserCanEdit ? `<button class="dash-fi-edit" onclick="event.stopPropagation();editarEtapa(${etapa.id})">✏️ Editar</button>` : ''}
            </div>
        </div>`;
    }).join('')}</div>` : '<div class="dash-vazio">Nenhuma etapa para este responsável neste filtro.</div>';
    abrirModal(`Etapas · ${escH(nome)}`, conteudo, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}

function dashLinhasProj(rows) {
    return `<div class="dash-rows">${rows.map(p => {
        const pct = dashPct(p.ok, p.total);
        return `<div class="dash-row" title="${escH(p.nome)}: ${p.ok} de ${p.total} concluídas">
            <div class="dash-row-n"><span>${escH(p.nome)}</span></div>
            <div class="dash-bar"><div style="width:${pct}%;background:linear-gradient(90deg,#34d399,${DASH_COR_STATUS.concluido})"></div></div>
            <div class="dash-row-t">${pct}%${p.vencidas ? ` · <b style="color:var(--danger)">${p.vencidas}⚠</b>` : ''}</div>
        </div>`;
    }).join('')}</div>`;
}

function dashLinhasPrio(n) {
    const max = Math.max(1, ...n);
    return `<div class="dash-prios">${n.map((v, i) => `
        <div class="dash-prio" role="button" tabindex="0" onclick="dashMostrarEtapasPrioridade(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dashMostrarEtapasPrioridade(${i})}" title="Clique para ver as etapas">
        <span class="dash-prio-l">${DASH_LBL_PRIO[i]}</span>
        <div class="dash-bar"><div style="width:${v / max * 100}%;background:${DASH_COR_PRIO[i]}"></div></div>
        <span class="dash-prio-n">${v}</span></div>`).join('')}</div>`;
}

function dashMostrarEtapasPrioridade(prioridade) {
    const etapas = dashEtapasNoEscopo().filter(etapa =>
        etapa.status !== 'Concluído' &&
        Math.min(4, Math.max(0, etapa.prioridade || 0)) === prioridade
    );
    const conteudo = etapas.length ? `<div class="dash-foco">${etapas.map(etapa => {
        const sessao = etapa.sessoes;
        const projeto = sessao?.projetos;
        return `<div class="dash-fi" ${projeto ? `onclick="dashAbrirProjetoEtapa(${projeto.id})"` : ''}>
            <span class="dash-fi-b" style="background:${DASH_COR_PRIO[prioridade]}"></span>
            <div class="dash-fi-i">
                <div class="dash-fi-n">${escH(etapa.nome)}</div>
                <div class="dash-fi-c">${escH(projeto?.nome || 'Projeto')} · ${escH(sessao?.nome || 'Atividade')}${etapa.prazo ? ` · ${dashCurta(etapa.prazo)}` : ''}</div>
            </div>
            <div class="dash-fi-actions"><span class="badge ${etapa.status === 'Em andamento' ? 'b-amber' : 'b-gray'}">${escH(etapa.status)}</span>
                ${currentUserCanEdit ? `<button class="dash-fi-edit" onclick="event.stopPropagation();editarEtapa(${etapa.id})">✏️ Editar</button>` : ''}
            </div>
        </div>`;
    }).join('')}</div>` : '<div class="dash-vazio">Nenhuma etapa aberta nesta prioridade.</div>';
    abrirModal(`Prioridade ${DASH_LBL_PRIO[prioridade]}`, conteudo, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}

function dashInsights(m, porResp, porProj, semanas, extra = []) {
    const l = [];
    const ws = dashEscopo === 'workspace';
    if (m.vencidas.length) {
        const mais = m.vencidas[0];
        const dias = -dashDias(mais.prazo);
        l.push({ p: 5, cls: 'danger', ic: '🔥', t: `${m.vencidas.length} ${dashPl(m.vencidas.length, 'etapa vencida', 'etapas vencidas')}`, d: `A mais antiga é "${mais.nome}", atrasada há ${dias} ${dashPl(dias, 'dia', 'dias')}.`, data: mais.prazo });
    }
    if (m.hoje.length) {
        const nomes = m.hoje.slice(0, 2).map(e => `"${e.nome}"`).join(' e ');
        l.push({ p: 4, cls: 'warn', ic: '⏰', t: `${m.hoje.length} ${dashPl(m.hoje.length, 'prazo vence hoje', 'prazos vencem hoje')}`, d: `${nomes}${m.hoje.length > 2 ? ` e mais ${m.hoje.length - 2}` : ''}.`, data: dashFmt(dashHoje()) });
    }
    if (m.proximas.length) {
        const prox = m.proximas[0];
        const dias = dashDias(prox.prazo);
        l.push({ p: 3, cls: 'info', ic: '📆', t: `${m.proximas.length} ${dashPl(m.proximas.length, 'prazo', 'prazos')} nos próximos 7 dias`, d: `O próximo é "${prox.nome}", em ${dias} ${dashPl(dias, 'dia', 'dias')}.`, data: prox.prazo });
    }
    const topo = porResp.find(r => r.id);
    if (ws && topo && m.abertas.length >= 4 && topo.abertas / m.abertas.length >= 0.4) {
        l.push({ p: 3, cls: 'warn', ic: '⚖️', t: 'Carga concentrada', d: `${topo.nome} responde por ${dashPct(topo.abertas, m.abertas.length)}% das etapas em aberto (${topo.abertas} de ${m.abertas.length}).` });
    }
    if (ws && m.semResp.length) {
        l.push({ p: 3, cls: 'warn', ic: '🙋', t: `${m.semResp.length} ${dashPl(m.semResp.length, 'etapa sem responsável', 'etapas sem responsável')}`, d: 'Atribua um responsável para que nenhuma entrega fique sem dono.' });
    }
    if (m.altaPrio.length) {
        l.push({ p: 2, cls: 'warn', ic: '🚩', t: `${m.altaPrio.length} ${dashPl(m.altaPrio.length, 'etapa', 'etapas')} de alta prioridade em aberto`, d: 'Prioridade 3 ou 4 ainda não concluída.' });
    }
    if (m.semPrazo.length) {
        l.push({ p: 1, cls: 'info', ic: '🗓️', t: `${m.semPrazo.length} ${dashPl(m.semPrazo.length, 'etapa aberta sem prazo', 'etapas abertas sem prazo')}`, d: 'Sem data de entrega elas não aparecem na Agenda.' });
    }
    const pior = porProj.filter(p => p.total >= 3).sort((a, b) => a.ok / a.total - b.ok / b.total)[0];
    if (pior && pior.ok / pior.total < 0.5) {
        l.push({ p: 1, cls: 'info', ic: '🧭', t: 'Projeto com menor avanço', d: `"${pior.nome}" está com ${dashPct(pior.ok, pior.total)}% concluído (${pior.ok} de ${pior.total}).` });
    }
    const pico = [...semanas.slice(1)].sort((a, b) => b.n - a.n)[0];
    if (pico && pico.n >= 3) {
        l.push({ p: 1, cls: 'info', ic: '📈', t: 'Semana mais cheia', d: `A semana de ${pico.rotulo} concentra ${pico.n} prazos.`, data: pico.data });
    }
    if (m.total && m.concluidas === m.total) {
        l.push({ p: 0, cls: 'ok', ic: '🎉', t: 'Tudo concluído', d: 'Todas as etapas deste escopo foram finalizadas.' });
    } else if (m.taxa >= 70 && !m.vencidas.length) {
        l.push({ p: 0, cls: 'ok', ic: '🚀', t: 'Bom ritmo', d: `${m.taxa}% das etapas concluídas e nenhuma vencida.` });
    }
    l.push(...extra);
    if (!l.length) l.push({ p: 0, cls: 'info', ic: '✨', t: 'Nada a destacar', d: 'Sem alertas por enquanto.' });
    return l.sort((a, b) => b.p - a.p).slice(0, 5);
}

function dashRenderInsight(i) {
    return `<div class="dash-in ${i.cls}" onclick="${i.data ? `dashIrData('${i.data}')` : `switchTab('progresso')`}">
        <div class="dash-in-ic">${i.ic}</div>
        <div><div class="dash-in-t">${escH(i.t)}</div><div class="dash-in-d">${escH(i.d)}</div></div>
    </div>`;
}

function dashFoco(minhas) {
    const abertas = minhas.filter(e => e.status !== 'Concluído');
    const ord = [...abertas].sort((a, b) => {
        if (!a.prazo && !b.prazo) return (b.prioridade || 0) - (a.prioridade || 0);
        if (!a.prazo) return 1;
        if (!b.prazo) return -1;
        return a.prazo.localeCompare(b.prazo);
    });
    if (!ord.length) return '<div class="dash-vazio">🎉 Nenhuma etapa em aberto atribuída a você.</div>';
    return `<div class="dash-foco">${ord.map(e => {
        const cor = !e.prazo ? '#cbd5e1' : dashDias(e.prazo) < 0 ? 'var(--danger)' : dashDias(e.prazo) <= 2 ? 'var(--warn)' : 'var(--acc)';
        const sessao = e.sessoes;
        const projeto = sessao && sessao.projetos;
        const projetoId = projeto && projeto.id != null ? projeto.id : sessao && sessao.projeto_id;
        const proj = projeto ? projeto.nome : '—';
        return `<div class="dash-fi" onclick="event.stopPropagation();dashIrParaProjeto(${projetoId})">
            <div class="dash-fi-b" style="background:${cor}"></div>
            <div class="dash-fi-i"><div class="dash-fi-n">${escH(e.nome)}</div><div class="dash-fi-c">📁 ${escH(proj)} · ${e.status}</div></div>
            ${e.prazo ? `<span class="badge ${prazoClass(e.prazo, e.status)}">${prazoLabel(e.prazo, e.status)}</span>` : '<span class="badge b-gray">Sem prazo</span>'}
        </div>`;
    }).join('')}</div>`;
}

function dashIrParaProjeto(projetoId) {
    if (projetoId == null) {
        toast('Não foi possível identificar o projeto desta atividade.', 'warning');
        return;
    }
    const projeto = wsProjetos.find(p => String(p.id) === String(projetoId));
    if (!projeto) {
        toast('Não foi possível localizar o projeto desta atividade.', 'warning');
        return;
    }
    switchTab('projetos');
    abrirProjeto(projeto.id);
}

function dashLinhaTempo(lista, eventos) {
    const itens = [];
    eventos.forEach(ev => itens.push({ data: ev.data, nome: ev.nome, sub: ev.hora ? `🕐 ${ev.hora.slice(0, 5)}` : 'Evento', pz: false }));
    lista.filter(e => e.status !== 'Concluído' && e.prazo && dashDias(e.prazo) >= 0 && dashDias(e.prazo) <= 14)
        .forEach(e => itens.push({ data: e.prazo, nome: e.nome, sub: `⏰ Prazo · ${e.sessoes && e.sessoes.projetos ? e.sessoes.projetos.nome : '—'}`, pz: true }));
    itens.sort((a, b) => a.data.localeCompare(b.data));
    if (!itens.length) return '<div class="dash-vazio">📭 Nada agendado para os próximos 14 dias.</div>';
    return `<div class="dash-time">${itens.map(i => {
        const d = dashData(i.data);
        return `<div class="dash-ti" onclick="dashIrData('${i.data}')">
            <div class="dash-ti-d ${i.pz ? 'pz' : ''}"><b>${String(d.getDate()).padStart(2, '0')}</b><small>${d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '')}</small></div>
            <div style="min-width:0"><div class="dash-ti-n">${escH(i.nome)}</div><div class="dash-ti-s">${escH(i.sub)}</div></div>
        </div>`;
    }).join('')}</div>`;
}

function dashIrData(data) {
    if (typeof agIrParaData === 'function') agIrParaData(data);
    else switchTab('eventos');
}

function dashTrocarEscopo(e) {
    dashEscopo = e;
    localStorage.setItem('fd-dash-escopo', e);
    dashRender();
}

function dashAnimar(c) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
        c.querySelectorAll('.dash-seg').forEach(s => s.setAttribute('stroke-dasharray', s.dataset.da));
    }));
    c.querySelectorAll('.dash-num').forEach(el => {
        const alvo = +el.dataset.v, suf = el.dataset.s || '', t0 = performance.now();
        const passo = t => {
            const p = Math.min(1, (t - t0) / 700);
            el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))) + suf;
            if (p < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
    });
}

function dashMeusProjetoIds() {
    const uid = currentUser.id, ids = new Set();
    (typeof wsProjetos !== 'undefined' ? wsProjetos : []).forEach(p => {
        const noProjeto = (p.projeto_usuarios || []).some(x => x.usuario_id === uid);
        const emSessao = (p.sessoes || []).some(s => (s.sessao_usuarios || []).some(x => x.usuario_id === uid));
        if (noProjeto || emSessao) ids.add(p.id);
    });
    dashDados.etapas.forEach(e => { if (e.responsavel_id === uid && e.sessoes?.projetos) ids.add(e.sessoes.projetos.id); });
    return ids;
}

function dashMeusProjetos(todas) {
    const ids = dashMeusProjetoIds(), uid = currentUser.id;
    return (typeof wsProjetos !== 'undefined' ? wsProjetos : []).filter(p => ids.has(p.id) && (!dashCategoria || (dashCategoria === '__none__' ? !dashCategoriaDoProjeto(p.id) : dashCategoriaDoProjeto(p.id) === dashCategoria))).map(p => {
        const et = todas.filter(e => e.sessoes?.projetos?.id === p.id);
        const minhas = et.filter(e => e.responsavel_id === uid && e.status !== 'Concluído');
        const ok = et.filter(e => e.status === 'Concluído').length;
        return { id: p.id, nome: p.nome, total: et.length, ok, pct: dashPct(ok, et.length), minhas: minhas.length, atrasadas: minhas.filter(e => e.prazo && dashDias(e.prazo) < 0).length };
    }).sort((a, b) => b.minhas - a.minhas || b.atrasadas - a.atrasadas || a.nome.localeCompare(b.nome, 'pt-BR'));
}

function dashLinhasMeusProj(rows) {
    return `<div class="dash-rows">${rows.map(p => `<div class="dash-row" role="button" tabindex="0" onclick="dashIrParaProjeto(${p.id})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dashIrParaProjeto(${p.id})}" title="${escH(p.nome)}: ${p.ok} de ${p.total} etapas concluídas">
        <div class="dash-row-n"><span>${escH(p.nome)}</span></div>
        <div class="dash-bar"><div style="width:${p.pct}%;background:linear-gradient(90deg,#34d399,${DASH_COR_STATUS.concluido})"></div></div>
        <div class="dash-row-t">${p.pct}% · <b>${p.minhas}</b> ${dashPl(p.minhas, 'sua', 'suas')}${p.atrasadas ? ` · <b style="color:var(--danger)">${p.atrasadas}⚠</b>` : ''}</div>
    </div>`).join('')}</div>`;
}

// Serie acumulada por semana de prazo: 4 semanas para tras e 8 para frente.
// Planejado = etapas com prazo ate o fim da semana; Concluido = dessas, as ja concluidas.
function dashSerieTempo(lista) {
    const ANT = 4, POS = 8, hoje = dashHoje();
    const seg = new Date(hoje);
    seg.setDate(seg.getDate() - ((seg.getDay() + 6) % 7) - ANT * 7);
    const comPrazo = lista.filter(e => e.prazo);
    const pontos = [];
    let fim0 = null;
    for (let i = 0; i <= ANT + POS; i++) {
        const fim = new Date(seg);
        fim.setDate(fim.getDate() + i * 7 + 6);
        if (i === 0) fim0 = fim;
        const ate = comPrazo.filter(e => e.prazo <= dashFmt(fim));
        pontos.push({ rotulo: dashCurta(dashFmt(fim)), plan: ate.length, feito: ate.filter(e => e.status === 'Concluído').length, atual: i === ANT });
    }
    return {
        pontos, idxAtual: ANT,
        hojeFrac: (hoje - fim0) / (7 * 86400000),
        semPrazo: lista.length - comPrazo.length,
        max: pontos[pontos.length - 1].plan
    };
}

function dashLinhaSvg(serie, w, h) {
    const PL = 28, PR = 12, PT = 12, PB = 22;
    const iw = w - PL - PR, ih = h - PT - PB, P = serie.pontos, n = P.length;
    const max = Math.max(4, Math.ceil(serie.max / 4) * 4);
    const X = i => PL + i * iw / (n - 1);
    const Y = v => PT + ih - v / max * ih;
    const f = v => v.toFixed(1);
    const trecho = (key, de, ate) => P.slice(de, ate + 1).map((p, k) => `${k ? 'L' : 'M'}${f(X(de + k))} ${f(Y(p[key]))}`).join(' ');
    const grade = [0, 1, 2, 3, 4].map(k => {
        const v = max / 4 * k, y = Y(v);
        return `<line x1="${PL}" x2="${w - PR}" y1="${f(y)}" y2="${f(y)}" stroke="#eef1fb"/><text x="${PL - 6}" y="${f(y + 3)}" text-anchor="end" font-size="9.5" fill="#94a3b8">${v}</text>`;
    }).join('');
    const passo = iw / (n - 1) < 40 ? 2 : 1;
    const eixo = P.map((p, i) => i % passo ? '' : `<text x="${f(X(i))}" y="${h - 6}" text-anchor="middle" font-size="9.5" fill="#94a3b8">${p.rotulo}</text>`).join('');
    const at = serie.idxAtual, xHoje = X(serie.hojeFrac);
    const area = `${trecho('feito', 0, at)} L${f(X(at))} ${f(Y(0))} L${f(X(0))} ${f(Y(0))} Z`;
    const zonas = P.map((p, i) => `<rect x="${f(X(i) - iw / (n - 1) / 2)}" y="${PT}" width="${f(iw / (n - 1))}" height="${ih}" fill="transparent"><title>Até ${p.rotulo}: planejado ${p.plan} · concluído ${p.feito}</title></rect>`).join('');
    const dots = P.map((p, i) => i <= at ? `<circle cx="${f(X(i))}" cy="${f(Y(p.feito))}" r="${i === at ? 3.5 : 2.2}" fill="#10b991"/>` : '').join('')
        + P.map((p, i) => `<circle cx="${f(X(i))}" cy="${f(Y(p.plan))}" r="${i === at ? 3.5 : 2.2}" fill="#4f46e5"/>`).join('');
    return `<svg class="dash-line-svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="Gráfico de linha: etapas planejadas e concluídas por semana de prazo">
        <defs><linearGradient id="dashGradFeito" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#10b991" stop-opacity=".22"/><stop offset="1" stop-color="#10b991" stop-opacity="0"/></linearGradient></defs>
        ${grade}${eixo}
        <path d="${area}" fill="url(#dashGradFeito)"/>
        <line x1="${f(xHoje)}" x2="${f(xHoje)}" y1="${PT}" y2="${PT + ih}" stroke="#cbd5e1" stroke-dasharray="3 3"/>
        <text x="${f(xHoje + 4)}" y="${PT + 8}" font-size="9" fill="#94a3b8">hoje</text>
        <path d="${trecho('plan', 0, at)}" fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="${trecho('plan', at, n - 1)}" fill="none" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="5 4" stroke-linecap="round" opacity=".75"/>
        <path d="${trecho('feito', 0, at)}" fill="none" stroke="#10b991" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
        ${dots}${zonas}
    </svg>`;
}

let dashRO = null;
function dashMontarLinha(c, serie) {
    if (dashRO) { dashRO.disconnect(); dashRO = null; }
    const box = c.querySelector('.dash-line-box');
    if (!box) return;
    const desenhar = () => {
        const w = box.clientWidth, h = box.clientHeight;
        if (w < 120 || h < 80) return;
        box.innerHTML = dashLinhaSvg(serie, w, h);
    };
    desenhar();
    if ('ResizeObserver' in window) { dashRO = new ResizeObserver(desenhar); dashRO.observe(box); }
}

let dashRO2 = null;

function dashFluxoPontos(e) {
    const dias = e.prazo ? dashDias(e.prazo) : null;
    const prio = Math.min(4, Math.max(0, e.prioridade || 0));
    const prazoPts = dias === null ? 0 : dias < 0 ? 70 + Math.min(20, -dias) : Math.max(0, 50 - dias * 3);
    const andPts = e.status === 'Em andamento' ? 6 : 0;
    return { dias, prio, pontos: prazoPts + prio * 12 + andPts };
}

function dashFluxoDados(escopo) {
    const conds = typeof wsCondicoes !== 'undefined' && Array.isArray(wsCondicoes) ? wsCondicoes : [];
    const todas = dashDados.etapas;
    const porId = new Map(todas.map(e => [e.id, e]));
    const porSessao = new Map();
    todas.forEach(e => {
        const sid = e.sessoes && e.sessoes.id;
        if (sid == null) return;
        if (!porSessao.has(sid)) porSessao.set(sid, []);
        porSessao.get(sid).push(e);
    });
    const nomeSessao = id => {
        const doDash = (porSessao.get(id) || [])[0];
        if (doDash && doDash.sessoes) return doDash.sessoes.nome;
        const ps = typeof wsProjetos !== 'undefined' ? wsProjetos : [];
        for (const p of ps) { const s = (p.sessoes || []).find(x => x.id === id); if (s) return s.nome; }
        return 'Atividade';
    };
    const abertas = escopo.filter(e => e.status !== 'Concluído');
    const noFluxo = new Set(abertas.map(e => e.id));
    const antes = new Map(abertas.map(e => [e.id, new Set()]));
    const externos = new Map(abertas.map(e => [e.id, new Map()]));
    const alvosDe = (tipo, id) => tipo === 'etapa' ? (porId.has(id) ? [porId.get(id)] : []) : (porSessao.get(id) || []);
    conds.forEach(c => {
        const alvos = alvosDe(c.alvo_tipo, c.alvo_id).filter(a => noFluxo.has(a.id));
        if (!alvos.length) return;
        const pre = alvosDe(c.cond_tipo, c.cond_id);
        alvos.forEach(a => {
            if (c.cond_tipo === 'sessao' && !pre.length) { externos.get(a.id).set('s' + c.cond_id, nomeSessao(c.cond_id)); return; }
            pre.forEach(p => {
                if (p.id === a.id || p.status === 'Concluído') return;
                if (noFluxo.has(p.id)) antes.get(a.id).add(p.id);
                else externos.get(a.id).set('e' + p.id, p.nome);
            });
        });
    });
    const nos = abertas.map(e => {
        const p = dashFluxoPontos(e);
        return { e, ...p, eff: p.pontos, antes: antes.get(e.id), ext: [...externos.get(e.id).values()], antesPos: [], liberaPos: [], pos: 0 };
    });
    const porNo = new Map(nos.map(n => [n.e.id, n]));
    for (let k = 0; k < nos.length; k++) {
        let mudou = false;
        nos.forEach(n => n.antes.forEach(pid => {
            const p = porNo.get(pid);
            if (p && p.eff < n.eff + 0.01) { p.eff = n.eff + 0.01; mudou = true; }
        }));
        if (!mudou) break;
    }
    const melhor = (a, b) => b.eff - a.eff || (a.e.prazo || '9999').localeCompare(b.e.prazo || '9999') || b.prio - a.prio || a.e.nome.localeCompare(b.e.nome, 'pt-BR');
    const feitos = new Set(), ordem = [], resto = nos.slice();
    while (resto.length) {
        const livres = resto.filter(n => [...n.antes].every(id => feitos.has(id)));
        const prox = (livres.length ? livres : resto).reduce((a, b) => (melhor(a, b) <= 0 ? a : b));
        ordem.push(prox);
        feitos.add(prox.e.id);
        resto.splice(resto.indexOf(prox), 1);
    }
    ordem.forEach((n, i) => { n.pos = i + 1; });
    const arestas = [];
    ordem.forEach(n => n.antes.forEach(pid => {
        const p = porNo.get(pid);
        if (!p) return;
        n.antesPos.push(p.pos);
        p.liberaPos.push(n.pos);
        arestas.push([p.pos, n.pos]);
    }));
    const lim = dashFluxoQtd === 'todas' ? Infinity : (+dashFluxoQtd || 12);
    const visiveis = ordem.slice(0, lim);
    return {
        ordem, visiveis, total: ordem.length,
        arestas: arestas.filter(([a, b]) => a <= visiveis.length && b <= visiveis.length),
        bloqueadas: ordem.filter(n => n.antes.size || n.ext.length).length
    };
}

function dashFluxoNo(n, p, NW) {
    const e = n.e, s = e.sessoes, pr = s && s.projetos;
    const pid = pr && pr.id != null ? pr.id : s && s.projeto_id;
    const alvo = pid == null ? 'null' : pid;
    const faixa = n.dias === null ? 'semprazo' : n.dias < 0 ? 'late' : n.dias === 0 ? 'hoje' : n.dias <= 7 ? 'sem7' : 'depois';
    const antes = n.antesPos.slice().sort((a, b) => a - b), libera = n.liberaPos.slice().sort((a, b) => a - b);
    const motivo = [
        `#${n.pos}`,
        n.dias === null ? 'Sem prazo' : n.dias < 0 ? `Atrasada há ${-n.dias} ${dashPl(-n.dias, 'dia', 'dias')}` : n.dias === 0 ? 'Vence hoje' : `Vence em ${n.dias} ${dashPl(n.dias, 'dia', 'dias')}`,
        `Prioridade ${n.prio}`,
        e.status === 'Em andamento' ? 'Em andamento' : '',
        libera.length ? `Libera ${libera.map(x => '#' + x).join(', ')}` : '',
        antes.length ? `Depois de ${antes.map(x => '#' + x).join(', ')}` : '',
        n.ext.length ? `Aguarda ${n.ext.join(', ')} (fora desta lista)` : '',
        `${Math.round(n.pontos)} pts`
    ].filter(Boolean).join(' · ');
    const tags = [
        e.prazo ? `<span class="badge ${prazoClass(e.prazo, e.status)}">${prazoLabel(e.prazo, e.status)}</span>` : '<span class="badge b-gray">Sem prazo</span>',
        `<span class="dash-fx-p" style="--pc:${DASH_COR_PRIO[n.prio]}">P${n.prio}</span>`,
        e.status === 'Em andamento' ? '<span class="dash-fx-s" title="Em andamento">⚡</span>' : '',
        antes.length || n.ext.length ? `<span class="dash-fx-k" title="${escH(antes.length ? 'Depois de ' + antes.map(x => '#' + x).join(', ') : 'Aguarda ' + n.ext.join(', '))}">🔒 ${antes.length ? antes.slice(0, 2).map(x => '#' + x).join(' ') + (antes.length > 2 ? '…' : '') : n.ext.length + ' ext.'}</span>` : '',
        libera.length ? `<span class="dash-fx-k lib" title="${escH('Libera ' + libera.map(x => '#' + x).join(', '))}">🔑 ${libera.slice(0, 2).map(x => '#' + x).join(' ')}${libera.length > 2 ? '…' : ''}</span>` : ''
    ].join('');
    return `<div class="dash-fx-n ${faixa}" data-pos="${n.pos}" role="button" tabindex="0" style="left:${p.x}px;top:${p.y}px;width:${NW}px;height:${p.h}px" title="${escH(motivo)}" onclick="dashIrParaProjeto(${alvo})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();dashIrParaProjeto(${alvo})}" onmouseenter="dashFluxoRealce(${n.pos})" onmouseleave="dashFluxoLimpa()" onfocus="dashFluxoRealce(${n.pos})" onblur="dashFluxoLimpa()">
        <span class="dash-fx-num">${n.pos}</span>
        <div class="dash-fx-b"><div class="dash-fx-nm">${escH(e.nome)}</div><div class="dash-fx-sub">📁 ${escH(pr ? pr.nome : '—')} · ${escH(s ? s.nome : '—')}</div><div class="dash-fx-tags">${tags}</div></div>
    </div>`;
}

function dashFluxoDesenho(f, W) {
    const PAD = 4, GX = 44, GY = 40, NH = 82, TH = 40, NW = Math.max(150, Math.min(220, W - PAD * 2));
    const cols = Math.max(1, Math.floor((W - PAD * 2 + GX) / (NW + GX)));
    const ox = Math.max(PAD, Math.floor((W - (cols * NW + (cols - 1) * GX)) / 2));
    const cel = [{ t: 'ini' }, ...f.visiveis.map(n => ({ t: 'no', n })), { t: 'fim' }];
    const pos = cel.map((c, i) => {
        const r = Math.floor(i / cols), k = i % cols, col = r % 2 ? cols - 1 - k : k, h = c.t === 'no' ? NH : TH;
        return { ...c, i, r, x: ox + col * (NW + GX), y: PAD + r * (NH + GY) + (NH - h) / 2, h, cy: PAD + r * (NH + GY) + NH / 2 };
    });
    const linhas = Math.ceil(cel.length / cols), H = PAD * 2 + linhas * NH + (linhas - 1) * GY;
    const setas = pos.slice(0, -1).map((a, i) => {
        const b = pos[i + 1];
        if (a.r === b.r) {
            const d = a.r % 2 ? -1 : 1, x1 = d > 0 ? a.x + NW : a.x, x2 = d > 0 ? b.x : b.x + NW;
            return `<path class="dash-fx-link" d="M${x1} ${a.cy} L${x2 - d * 3} ${b.cy}" marker-end="url(#dashFxSeta)"/>`;
        }
        const cx = a.x + NW / 2;
        return `<path class="dash-fx-link" d="M${cx} ${a.y + a.h} L${cx} ${b.y - 3}" marker-end="url(#dashFxSeta)"/>`;
    }).join('');
    const porPos = new Map(pos.filter(p => p.t === 'no').map(p => [p.n.pos, p]));
    const borda = (ux, uy) => Math.min(ux ? (NW / 2) / Math.abs(ux) : Infinity, uy ? (NH / 2) / Math.abs(uy) : Infinity) + 3;
    const deps = f.arestas.map(([a, b]) => {
        const pa = porPos.get(a), pb = porPos.get(b);
        if (!pa || !pb) return '';
        const A = { x: pa.x + NW / 2, y: pa.y + pa.h / 2 }, B = { x: pb.x + NW / 2, y: pb.y + pb.h / 2 };
        const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy) || 1;
        const m = Math.min(70, 24 + len * 0.12) * ((a + b) % 2 ? 1 : -1);
        const C = { x: (A.x + B.x) / 2 - dy / len * m, y: (A.y + B.y) / 2 + dx / len * m };
        const norm = (P, Q) => { const vx = Q.x - P.x, vy = Q.y - P.y, l = Math.hypot(vx, vy) || 1; return { x: vx / l, y: vy / l }; };
        const u1 = norm(A, C), u2 = norm(B, C), t1 = borda(u1.x, u1.y), t2 = borda(u2.x, u2.y);
        const S = { x: A.x + u1.x * t1, y: A.y + u1.y * t1 }, E = { x: B.x + u2.x * t2, y: B.y + u2.y * t2 };
        const q = v => v.toFixed(1);
        return `<path class="dash-fx-dep" data-a="${a}" data-b="${b}" d="M${q(S.x)} ${q(S.y)} Q${q(C.x)} ${q(C.y)} ${q(E.x)} ${q(E.y)}" marker-end="url(#dashFxSetaDep)"/>`;
    }).join('');
    const resto = f.total - f.visiveis.length;
    const caixas = pos.map(p => {
        if (p.t === 'ini') return `<div class="dash-fx-t ini" style="left:${p.x}px;top:${p.y}px;width:${NW}px;height:${p.h}px">▶ Início</div>`;
        if (p.t === 'fim') return `<div class="dash-fx-t fim" style="left:${p.x}px;top:${p.y}px;width:${NW}px;height:${p.h}px">${resto > 0 ? `⋯ mais ${resto} na fila` : '🏁 Tudo concluído'}</div>`;
        return dashFluxoNo(p.n, p, NW);
    }).join('');
    return `<div class="dash-fx-canvas" style="height:${H}px">
        <svg class="dash-fx-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Fluxograma com a ordem sugerida para concluir as etapas em aberto">
            <defs>
                <marker id="dashFxSeta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#94a3b8"/></marker>
                <marker id="dashFxSetaDep" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#f59e0b"/></marker>
            </defs>
            ${deps}${setas}
        </svg>
        ${caixas}
    </div>`;
}

function dashFluxoCard(f, animar) {
    const leg = [['var(--danger)', 'Atrasada'], ['#f97316', 'Vence hoje'], ['var(--warn)', 'Até 7 dias'], ['var(--acc)', 'Mais adiante'], ['#94a3b8', 'Sem prazo']]
        .map(([cor, nome]) => `<span><i style="background:${cor}"></i>${nome}</span>`).join('');
    const seletor = `<label class="dash-fx-qtd"><span>Mostrar</span><select class="dash-fx-sel" aria-label="Quantidade de etapas no fluxograma" onchange="dashFluxoSetQtd(this.value)">${['8', '12', '20', '40', 'todas'].map(v => `<option value="${v}" ${dashFluxoQtd === v ? 'selected' : ''}>${v === 'todas' ? 'Todas' : v}</option>`).join('')}</select></label>`;
    const sub = f.total
        ? `${f.visiveis.length < f.total ? `primeiras ${f.visiveis.length} de ${f.total}` : `${f.total} ${dashPl(f.total, 'etapa', 'etapas')}`} · prazo + prioridade${f.bloqueadas ? ` · ${f.bloqueadas} ${dashPl(f.bloqueadas, 'depende de outra', 'dependem de outras')}` : ''}`
        : 'prazo + prioridade';
    const corpo = f.total
        ? `<div class="dash-fx-top"><div class="dash-fx-leg">${leg}${f.arestas.length ? '<span><i class="dep"></i>Depende de</span>' : ''}</div>${seletor}</div><div class="dash-fx-box"></div>`
        : '<div class="dash-vazio">🎉 Nenhuma etapa em aberto neste escopo.</div>';
    return `<div class="dash-card dash-fluxo${animar ? ' anim-item' : ''}" id="dash-fluxo"${animar ? ' style="animation-delay:.24s"' : ''}>
        <div class="dash-ct">Ordem de execução<span class="dash-cs">${sub}</span></div>
        ${corpo}
    </div>`;
}

function dashMontarFluxo(c, f) {
    if (dashRO2) { dashRO2.disconnect(); dashRO2 = null; }
    const box = c.querySelector('.dash-fx-box');
    if (!box || !f.visiveis.length) return;
    let ultimo = 0;
    const desenhar = () => {
        const w = Math.floor(box.clientWidth);
        if (w < 160 || w === ultimo) return;
        ultimo = w;
        box.innerHTML = dashFluxoDesenho(f, w);
    };
    desenhar();
    if ('ResizeObserver' in window) { dashRO2 = new ResizeObserver(desenhar); dashRO2.observe(box); }
}

function dashFluxoSetQtd(v) {
    dashFluxoQtd = v;
    localStorage.setItem('fd-dash-fluxo-qtd', v);
    const card = document.getElementById('dash-fluxo');
    if (!card) return;
    const f = dashFluxoDados(dashEtapasNoEscopo());
    card.outerHTML = dashFluxoCard(f, false);
    dashMontarFluxo(document.getElementById('home-container'), f);
}

function dashFluxoRealce(pos) {
    const cv = document.querySelector('.dash-fx-canvas');
    if (!cv) return;
    cv.classList.add('hl');
    const rel = new Set([pos]);
    cv.querySelectorAll('.dash-fx-dep').forEach(p => {
        const liga = +p.dataset.a === pos || +p.dataset.b === pos;
        p.classList.toggle('on', liga);
        if (liga) { rel.add(+p.dataset.a); rel.add(+p.dataset.b); }
    });
    cv.querySelectorAll('.dash-fx-n').forEach(el => el.classList.toggle('rel', rel.has(+el.dataset.pos)));
}

function dashFluxoLimpa() {
    const cv = document.querySelector('.dash-fx-canvas');
    if (!cv) return;
    cv.classList.remove('hl');
    cv.querySelectorAll('.on, .rel').forEach(el => el.classList.remove('on', 'rel'));
}

const DASH_PADRAO_FATIAS = ['concluidas', 'andamento', 'naoiniciadas'];
const DASH_FATIAS = [
    { id: 'concluidas', nome: 'Concluídas', cor: DASH_COR_STATUS.concluido, ordem: 0, prec: 0, pred: e => e.status === 'Concluído' },
    { id: 'andamento', nome: 'Em andamento', cor: DASH_COR_STATUS.andamento, ordem: 1, prec: 4, pred: e => e.status === 'Em andamento' },
    { id: 'naoiniciadas', nome: 'Não iniciadas', cor: DASH_COR_STATUS.naoIniciado, ordem: 2, prec: 5, pred: e => e.status === 'Não iniciado' },
    { id: 'atrasadas', nome: 'Atrasadas', cor: '#ef4444', extra: true, ordem: 3, prec: 1, pred: e => e.status !== 'Concluído' && !!e.prazo && dashDias(e.prazo) < 0 },
    { id: 'altaprio', nome: 'Alta prioridade', cor: '#a855f7', extra: true, ordem: 4, prec: 2, pred: e => e.status !== 'Concluído' && (e.prioridade || 0) >= 3 },
    { id: 'semresp', nome: 'Sem responsável', cor: '#64748b', extra: true, ordem: 5, prec: 3, pred: e => e.status !== 'Concluído' && !e.responsavel_id }
];

let dashCfg = null;
let dashCfgChave = '';
let dashEditando = false;
let dashPop = null;
let dashArrastando = null;
let dashSwapEm = 0;
let dashU = 36;
let dashResizeLigado = false;

function dashChave() { return `fd-dash-cfg-${currentWorkspace.id}-${currentUser.id}`; }
function dashCfgGet() {
    const ch = dashChave();
    if (!dashCfg || dashCfgChave !== ch) {
        dashCfgChave = ch;
        try {
            const v = JSON.parse(localStorage.getItem(ch));
            dashCfg = v && typeof v === 'object' && !Array.isArray(v) ? v : {};
        } catch (e) { dashCfg = {}; }
    }
    return dashCfg;
}
function dashCfgSalvar() { localStorage.setItem(dashChave(), JSON.stringify(dashCfgGet())); }
function dashEscKey() { return dashEscopo === 'meu' ? 'meu' : 'ws'; }
function dashCfgEsc() {
    const c = dashCfgGet(), k = dashEscKey();
    if (!c[k] || typeof c[k] !== 'object' || Array.isArray(c[k])) c[k] = {};
    return c[k];
}
function dashClamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

function dashDefs(meu) {
    const k = id => ({ id, tipo: 'kpi', w: 4, h: 2, minW: 2, maxW: 10, minH: 2, maxH: 4 });
    const c = (id, w, h, minW = 4, minH = 3) => ({ id, tipo: 'card', w, h, minW, maxW: 20, minH, maxH: 24 });
    const kpis = ['k-total', 'k-taxa', 'k-and', 'k-venc', 'k-prox'].map(k);
    return meu
        ? [...kpis, c('fo', 8, 7), c('ln', 7, 7), c('px', 5, 14), c('mp', 8, 7), c('in', 7, 7), c('fx', 20, 8, 8)]
        : [...kpis, c('st', 5, 7), c('ln', 10, 7), c('px', 5, 14), c('pj', 5, 7), c('rs', 5, 7), c('in', 5, 7), c('fx', 20, 8, 8)];
}

function dashLayout(meu) {
    const defs = dashDefs(meu), sc = dashCfgEsc();
    const salva = Array.isArray(sc.ordem) ? sc.ordem.filter(id => defs.some(d => d.id === id)) : [];
    const ordem = [...new Set([...salva, ...defs.map(d => d.id)])];
    const tam = sc.tam && typeof sc.tam === 'object' ? sc.tam : {};
    const ocultos = Array.isArray(sc.ocultos) ? sc.ocultos : [];
    return ordem.map(id => {
        const d = defs.find(x => x.id === id), t = tam[id] || {};
        return {
            id, def: d, oculto: ocultos.includes(id),
            w: dashClamp(Math.round(+t.w) || d.w, d.minW, d.maxW),
            h: dashClamp(Math.round(+t.h) || d.h, d.minH, d.maxH)
        };
    });
}

function dashFatiasAtivas() {
    const salvo = dashCfgGet().pizza;
    const ids = Array.isArray(salvo) ? salvo : DASH_PADRAO_FATIAS;
    return DASH_FATIAS.filter(f => ids.includes(f.id));
}

function dashFatias(escopo) {
    const ativas = dashFatiasAtivas();
    const porPrec = ativas.slice().sort((a, b) => a.prec - b.prec);
    const mapa = new Map(ativas.map(f => [f.id, { ...f, v: 0, etapas: [] }]));
    escopo.forEach(e => {
        const f = porPrec.find(x => x.pred(e));
        if (!f) return;
        const r = mapa.get(f.id);
        r.v++;
        r.etapas.push(e);
    });
    const lista = ativas.slice().sort((a, b) => a.ordem - b.ordem).map(f => mapa.get(f.id));
    return { ativas: lista, total: lista.reduce((t, f) => t + f.v, 0) };
}

function dashLegendaFatia(f) {
    const rel = f.etapas.slice(0, 5), id = `dash-fatia-${f.id}`;
    const lista = rel.length
        ? `<span class="dash-status-list">${rel.map(e => `<span class="dash-status-item">${escH(e.nome)}</span>`).join('')}</span>`
        : '<span class="dash-status-empty">Nenhuma etapa nesta fatia.</span>';
    return `<button type="button" class="dash-leg-i" onclick="dashMostrarEtapasFatia('${f.id}')" aria-label="${f.nome}: ${f.v} ${dashPl(f.v, 'etapa', 'etapas')}" aria-describedby="${id}"><i style="background:${f.cor}"></i>${f.nome}<span class="dash-status-count">${f.v}</span><span class="dash-status-tip" id="${id}" role="tooltip">${lista}</span></button>`;
}

function dashMostrarEtapasFatia(id) {
    const f = dashFatias(dashEtapasNoEscopo()).ativas.find(x => x.id === id);
    if (!f) return;
    const conteudo = f.etapas.length ? `<div class="dash-foco">${f.etapas.map(etapa => {
        const sessao = etapa.sessoes;
        const projeto = sessao?.projetos;
        return `<div class="dash-fi" ${projeto ? `onclick="dashAbrirProjetoEtapa(${projeto.id})"` : ''}>
            <span class="dash-fi-b" style="background:${f.cor}"></span>
            <div class="dash-fi-i">
                <div class="dash-fi-n">${escH(etapa.nome)}</div>
                <div class="dash-fi-c">${escH(projeto?.nome || 'Projeto')} · ${escH(sessao?.nome || 'Atividade')}${etapa.prazo ? ` · ${dashCurta(etapa.prazo)}` : ''}</div>
            </div>
            <div class="dash-fi-actions"><span class="badge ${etapa.status === 'Concluído' ? 'b-green' : etapa.status === 'Em andamento' ? 'b-amber' : 'b-gray'}">${escH(etapa.status)}</span>
                ${currentUserCanEdit ? `<button class="dash-fi-edit" onclick="event.stopPropagation();editarEtapa(${etapa.id})">✏️ Editar</button>` : ''}
            </div>
        </div>`;
    }).join('')}</div>` : '<div class="dash-vazio">Nenhuma etapa nesta fatia.</div>';
    abrirModal(`Etapas · ${escH(f.nome)}`, conteudo, [{ label: 'Fechar', cls: 'btn-s', action: 'fecharModal()' }]);
}

function dashPopHtml(id) {
    if (id !== 'st') return '';
    const fat = dashFatias(dashEtapasNoEscopo()), ativas = new Map(fat.ativas.map(f => [f.id, f]));
    const itens = DASH_FATIAS.slice().sort((a, b) => a.ordem - b.ordem).map(f => {
        const on = ativas.has(f.id);
        return `<label class="dash-pop-i"><input type="checkbox" ${on ? 'checked' : ''} onchange="dashPizzaFatia('${f.id}', this.checked)"><i style="background:${f.cor}"></i><span>${f.nome}</span><b>${on ? ativas.get(f.id).v : ''}</b></label>`;
    }).join('');
    return `<div class="dash-pop" role="dialog" aria-label="Fatias do gráfico de status"><div class="dash-pop-t">Fatias do gráfico<button type="button" class="dash-ob" onclick="dashPopAbrir('st')" aria-label="Fechar">✕</button></div>${itens}<div class="dash-pop-n">Cada etapa entra na primeira fatia ativa que a descreve: Atrasadas, Alta prioridade, Sem responsável e depois Em andamento ou Não iniciadas.</div><button type="button" class="btn btn-s btn-sm" onclick="dashPizzaPadrao()">Fatias padrão</button></div>`;
}

function dashWidgetHtml(x, idx, inner, titulo, edit) {
    const d = x.def, nome = escH(titulo);
    const ov = edit ? `<div class="dash-ov"><div class="dash-ov-t">
            <button type="button" class="dash-ob" onclick="dashMover('${x.id}',-1)" title="Mover para trás" aria-label="Mover ${nome} para trás">◀</button>
            <button type="button" class="dash-ob" onclick="dashMover('${x.id}',1)" title="Mover para frente" aria-label="Mover ${nome} para frente">▶</button>
            <span class="dash-ov-sp"></span>
            ${x.id === 'st' ? `<button type="button" class="dash-ob" onclick="dashPopAbrir('${x.id}')" title="Configurar as fatias do gráfico" aria-label="Configurar ${nome}">⚙</button>` : ''}
            <button type="button" class="dash-ob" onclick="dashOcultar('${x.id}')" title="Ocultar este indicador" aria-label="Ocultar ${nome}">👁</button>
        </div><button type="button" class="dash-rz" onpointerdown="dashResizeIni(event,'${x.id}')" onkeydown="dashResizeTecla(event,'${x.id}')" title="Arraste para redimensionar (ou use as setas do teclado)" aria-label="Redimensionar ${nome}">◢</button></div>${dashPop === x.id ? dashPopHtml(x.id) : ''}` : '';
    return `<div class="dash-w dash-w-${d.tipo}" data-w="${x.id}" data-tam="${x.w}×${x.h}" style="grid-column:span ${x.w};grid-row:span ${x.h};order:${idx}"${edit ? ` draggable="true" onpointerdown="dashDragArmar(event)" ondragstart="dashDragIni(event,'${x.id}')" ondragend="dashDragFim()" ondragover="dashDragSobre(event,'${x.id}')" ondrop="event.preventDefault()"` : ''}><div class="dash-wc"${edit ? ' inert' : ''}>${inner}</div>${ov}</div>`;
}

function dashAjustarU() {
    const g = document.querySelector('.dash-grid2');
    if (!g) return;
    dashU = dashClamp(Math.floor((window.innerHeight - 360) / 14), 30, 42);
    g.style.setProperty('--dash-u', dashU + 'px');
    if (!dashResizeLigado) { dashResizeLigado = true; window.addEventListener('resize', dashAjustarU); }
}

function dashConfigurar() {
    dashEditando = !dashEditando;
    dashPop = null;
    dashRender(false);
}

function dashOcultar(id) {
    const e = dashCfgEsc();
    e.ocultos = [...new Set([...(Array.isArray(e.ocultos) ? e.ocultos : []), id])];
    if (dashPop === id) dashPop = null;
    dashCfgSalvar();
    dashRender(false);
}

function dashMostrar(id) {
    const e = dashCfgEsc();
    e.ocultos = (Array.isArray(e.ocultos) ? e.ocultos : []).filter(x => x !== id);
    dashCfgSalvar();
    dashRender(false);
}

function dashMover(id, dir) {
    const lay = dashLayout(dashEscopo === 'meu'), vis = lay.filter(x => !x.oculto).map(x => x.id);
    const i = vis.indexOf(id), j = i + dir;
    if (i < 0 || j < 0 || j >= vis.length) return;
    const ordem = lay.map(x => x.id), a = ordem.indexOf(id), b = ordem.indexOf(vis[j]);
    ordem.splice(a, 1);
    ordem.splice(b, 0, id);
    dashCfgEsc().ordem = ordem;
    dashCfgSalvar();
    dashRender(false);
}

function dashDefinirTam(id, w, h) {
    const d = dashDefs(dashEscopo === 'meu').find(x => x.id === id);
    if (!d) return null;
    const t = { w: dashClamp(Math.round(w), d.minW, d.maxW), h: dashClamp(Math.round(h), d.minH, d.maxH) };
    const e = dashCfgEsc();
    e.tam = { ...(e.tam && typeof e.tam === 'object' ? e.tam : {}), [id]: t };
    dashCfgSalvar();
    return t;
}

function dashAplicarTam(id, w, h) {
    const el = document.querySelector(`.dash-w[data-w="${id}"]`);
    if (!el) return;
    el.style.gridColumn = `span ${w}`;
    el.style.gridRow = `span ${h}`;
    el.dataset.tam = `${w}×${h}`;
}

function dashDragArmar(ev) {
    const el = ev.target.closest && ev.target.closest('.dash-w');
    if (el) el.draggable = !ev.target.closest('.dash-rz, .dash-ob, .dash-pop');
}

function dashDragIni(ev, id) {
    dashArrastando = id;
    ev.dataTransfer.effectAllowed = 'move';
    ev.dataTransfer.setData('text/plain', id);
    const el = ev.target.closest('.dash-w');
    if (el) {
        const r = el.getBoundingClientRect();
        if (ev.dataTransfer.setDragImage) ev.dataTransfer.setDragImage(el, Math.max(0, (ev.clientX || 0) - r.left), Math.max(0, (ev.clientY || 0) - r.top));
        el.classList.add('dash-arrastando');
    }
}

function dashDragSobre(ev, alvo) {
    if (!dashArrastando || dashArrastando === alvo) return;
    ev.preventDefault();
    const agora = Date.now();
    if (agora - dashSwapEm < 140) return;
    dashSwapEm = agora;
    const ordem = dashLayout(dashEscopo === 'meu').map(x => x.id), a = ordem.indexOf(dashArrastando), b = ordem.indexOf(alvo);
    if (a < 0 || b < 0) return;
    ordem.splice(a, 1);
    ordem.splice(b, 0, dashArrastando);
    dashCfgEsc().ordem = ordem;
    document.querySelectorAll('.dash-w').forEach(el => { el.style.order = ordem.indexOf(el.dataset.w); });
}

function dashDragFim() {
    document.querySelectorAll('.dash-arrastando').forEach(el => el.classList.remove('dash-arrastando'));
    if (!dashArrastando) return;
    dashArrastando = null;
    dashSwapEm = 0;
    dashCfgSalvar();
}

function dashResizeIni(ev, id) {
    ev.preventDefault();
    ev.stopPropagation();
    const el = ev.target.closest('.dash-w'), grade = el && el.parentElement;
    const d = dashDefs(dashEscopo === 'meu').find(x => x.id === id);
    if (!el || !d) return;
    el.draggable = false;
    const GAP = 12, colW = (grade.clientWidth - 19 * GAP) / 20, r = el.getBoundingClientRect();
    const x0 = ev.clientX, y0 = ev.clientY, w0 = r.width, h0 = r.height;
    let atual = null;
    const mover = e => {
        const w = dashClamp(Math.round((w0 + e.clientX - x0 + GAP) / (colW + GAP)), d.minW, d.maxW);
        const h = dashClamp(Math.round((h0 + e.clientY - y0 + GAP) / (dashU + GAP)), d.minH, d.maxH);
        atual = { w, h };
        dashAplicarTam(id, w, h);
    };
    const fim = () => {
        window.removeEventListener('pointermove', mover);
        window.removeEventListener('pointerup', fim);
        window.removeEventListener('pointercancel', fim);
        el.draggable = true;
        if (atual) dashDefinirTam(id, atual.w, atual.h);
    };
    window.addEventListener('pointermove', mover);
    window.addEventListener('pointerup', fim);
    window.addEventListener('pointercancel', fim);
}

function dashResizeTecla(ev, id) {
    const passo = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[ev.key];
    if (!passo) return;
    ev.preventDefault();
    const x = dashLayout(dashEscopo === 'meu').find(l => l.id === id);
    if (!x) return;
    const t = dashDefinirTam(id, x.w + passo[0], x.h + passo[1]);
    if (t) dashAplicarTam(id, t.w, t.h);
}

function dashRestaurar() {
    if (!confirm('Restaurar a posição, o tamanho e a visibilidade padrão dos indicadores?')) return;
    delete dashCfgGet()[dashEscKey()];
    dashPop = null;
    dashCfgSalvar();
    dashRender(false);
}

function dashPopAbrir(id) {
    dashPop = dashPop === id ? null : id;
    dashRender(false);
}

function dashPizzaFatia(id, ligado) {
    const c = dashCfgGet(), atual = Array.isArray(c.pizza) ? c.pizza : DASH_PADRAO_FATIAS.slice();
    c.pizza = ligado ? [...new Set([...atual, id])] : atual.filter(x => x !== id);
    dashCfgSalvar();
    dashRender(false);
}

function dashPizzaPadrao() {
    delete dashCfgGet().pizza;
    dashCfgSalvar();
    dashRender(false);
}

function dashRender(animar = true) {
    const c = document.getElementById('home-container');
    const cats = dashCategorias();
    if (dashCategoria && dashCategoria !== '__none__' && !cats.includes(dashCategoria)) dashCategoria = '';
    const todas = dashDados.etapas.filter(dashNaCategoria);
    const meu = dashEscopo === 'meu';
    const escopo = meu ? todas.filter(e => e.responsavel_id === currentUser.id) : todas;
    const m = dashMetricas(escopo);
    const porResp = dashPorResponsavel(escopo);
    const porProj = dashPorProjeto(escopo);
    const semanas = dashSemanas(m.abertas);
    const meusProj = meu ? dashMeusProjetos(todas) : [];
    const extra = [];
    if (meu) {
        const ids = new Set(meusProj.map(p => p.id));
        const orfas = todas.filter(e => e.status !== 'Concluído' && !e.responsavel_id && ids.has(e.sessoes?.projetos?.id));
        if (orfas.length) extra.push({ p: 3, cls: 'warn', ic: '🙋', t: `${orfas.length} ${dashPl(orfas.length, 'etapa sem responsável', 'etapas sem responsável')} nos seus projetos`, d: 'Você pode assumir algumas pela aba Projetos.' });
    }
    const insights = dashInsights(m, porResp, porProj, semanas, extra);
    const serie = dashSerieTempo(escopo);
    const hora = new Date().getHours();
    const saudacao = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
    const eventos = dashDados.eventos.filter(ev => dashDias(ev.data) <= 14);
    const proxPrazo = [...m.hoje, ...m.proximas][0];

    const kpis = [
        meu
            ? { ic: '📁', l: 'Meus projetos', v: meusProj.length, sub: `${m.abertas.length} ${dashPl(m.abertas.length, 'etapa sua em aberto', 'etapas suas em aberto')}`, cor: 'var(--acc)', alvo: 'projetos' }
            : { ic: '📋', l: 'Total de etapas', v: m.total, sub: `${m.abertas.length} em aberto`, cor: 'var(--acc)', alvo: 'progresso' },
        { ic: '🎯', l: meu ? 'Minha conclusão' : 'Taxa de conclusão', v: m.taxa, s: '%', sub: `${m.concluidas} de ${m.total} concluídas`, cor: 'var(--ok)', alvo: 'progresso' },
        { ic: '⚡', l: 'Em andamento', v: m.andamento, sub: `${m.naoIniciado} ainda não iniciadas`, cor: 'var(--warn)', alvo: 'progresso' },
        { ic: '🔥', l: 'Vencidas', v: m.vencidas.length, sub: m.hoje.length ? `${m.hoje.length} ${dashPl(m.hoje.length, 'vence', 'vencem')} hoje` : 'nenhuma vence hoje', cor: m.vencidas.length ? 'var(--danger)' : 'var(--muted)', alvo: 'eventos' },
        { ic: '⏳', l: 'Próximos 7 dias', v: m.hoje.length + m.proximas.length, sub: proxPrazo ? `próximo: ${dashCurta(proxPrazo.prazo)}` : 'sem prazos à vista', cor: '#7c3aed', alvo: 'eventos' }
    ];

    const avisoHtml = typeof avisoAtivo !== 'undefined' && avisoAtivo
        ? `<div class="notice-wrap anim-item"><span class="n-icon">📌</span><div class="n-text"><span class="n-label">Recado do Administrador</span><span class="n-msg">${escH(avisoAtivo.mensagem)}</span></div></div>`
        : '';
    const vazio = '<div class="dash-vazio">Sem etapas para exibir.</div>';

    const A = animar ? ' anim-item' : '';
    const atraso = d => animar ? ` style="animation-delay:${d}s"` : '';
    const card = (d, inner) => `<div class="dash-card dash-c${A}"${atraso(d)}>${inner}</div>`;
    const tile = (k, i) => `<div class="dash-kpi${A}" style="--c:${k.cor}${animar ? `;animation-delay:${i * 0.05}s` : ''}" onclick="switchTab('${k.alvo}')">
        <div class="dash-kpi-ic">${k.ic}</div>
        <div><div class="dash-kpi-v"><span class="dash-num" data-v="${k.v}" data-s="${k.s || ''}">${k.v}${k.s || ''}</span></div>
        <div class="dash-kpi-l">${k.l}</div><div class="dash-kpi-s">${k.sub}</div></div>
    </div>`;
    const fat = dashFatias(escopo);
    const pizza = m.total
        ? (fat.ativas.length && fat.total
            ? `<div class="dash-donut-wrap">${dashDonut(fat.ativas.map(f => ({ nome: f.nome, v: f.v, cor: f.cor })), m.taxa + '%', 'concluído')}<div class="dash-leg">${fat.ativas.map(f => dashLegendaFatia(f)).join('')}</div></div>`
            : '<div class="dash-vazio">Nenhuma fatia ativa neste gráfico.<br>Use o ⚙ no modo Configurar para escolher as fatias.</div>')
        : vazio;
    const meuFoco = todas.filter(e => e.responsavel_id === currentUser.id);
    const fluxo = dashFluxoDados(escopo);
    const render = {
        'k-total': () => tile(kpis[0], 0),
        'k-taxa': () => tile(kpis[1], 1),
        'k-and': () => tile(kpis[2], 2),
        'k-venc': () => tile(kpis[3], 3),
        'k-prox': () => tile(kpis[4], 4),
        st: () => card(.08, `<div class="dash-ct">Status das etapas${dashSeletorCategoria(cats, 'dash-cat-sel')}</div>${pizza}`),
        ln: () => card(.12, `<div class="dash-ct">${meu ? 'Meu ritmo no tempo' : 'Prazos no tempo'}<span class="dash-lg"><span><i style="background:#4f46e5"></i>Planejado</span><span><i style="background:#10b991"></i>Concluído</span></span></div>
        ${serie.max
            ? `<div class="dash-line-box"></div><span class="dash-cs dash-nota">Acumulado por semana de prazo${serie.semPrazo ? ` · ${serie.semPrazo} sem prazo ficam fora` : ''}</span>`
            : '<div class="dash-vazio">Nenhuma etapa com prazo para montar o gráfico.</div>'}`),
        pj: () => card(.14, `<div class="dash-ct">Progresso por projeto</div>
            <div class="dash-scroll">${porProj.length ? dashLinhasProj(porProj) : vazio}</div>`),
        rs: () => card(.16, `<div class="dash-ct">Carga por responsável</div>
            <div class="dash-scroll">${porResp.length ? dashLinhasResp(porResp) : vazio}</div>`),
        in: () => card(.18, `<div class="dash-ct">${meu ? 'Para você' : 'Insights'}</div>
        <div class="dash-scroll"><div class="dash-ins">${insights.slice(0, 4).map(dashRenderInsight).join('')}</div></div>`),
        px: () => card(.2, `<div class="dash-ct">Próximos 14 dias<span class="dash-cs">${meu ? 'seus prazos e eventos' : 'prazos e eventos'}</span></div>
        <div class="dash-scroll">${dashLinhaTempo(escopo, eventos)}</div>`),
        fo: () => card(.08, `<div class="dash-ct">Meu foco<span class="dash-cs">${m.abertas.length} em aberto · por prazo</span></div>
            <div class="dash-scroll">${dashFoco(meuFoco)}</div>`),
        mp: () => card(.14, `<div class="dash-ct">Meus projetos<span class="dash-cs">progresso do projeto · etapas suas em aberto</span></div>
            <div class="dash-scroll">${meusProj.length ? dashLinhasMeusProj(meusProj) : '<div class="dash-vazio">Você ainda não está em nenhum projeto.</div>'}</div>`),
        fx: () => dashFluxoCard(fluxo, animar)
    };
    const titulos = {
        'k-total': kpis[0].l, 'k-taxa': kpis[1].l, 'k-and': kpis[2].l, 'k-venc': kpis[3].l, 'k-prox': kpis[4].l,
        st: 'Status das etapas', ln: meu ? 'Meu ritmo no tempo' : 'Prazos no tempo', pj: 'Progresso por projeto', rs: 'Carga por responsável',
        in: meu ? 'Para você' : 'Insights', px: 'Próximos 14 dias', fo: 'Meu foco', mp: 'Meus projetos', fx: 'Ordem de execução'
    };
    const lay = dashLayout(meu), ordem = lay.map(x => x.id);
    const edit = dashEditando;
    const grade = lay.filter(x => !x.oculto).map(x => dashWidgetHtml(x, ordem.indexOf(x.id), render[x.id](), titulos[x.id], edit)).join('');
    const ocultos = lay.filter(x => x.oculto);
    const barra = edit
        ? `<div class="dash-edit-bar"><b>Configurando o dashboard</b><span>Arraste o indicador para mover · puxe ◢ para redimensionar · 👁 oculta · ⚙ abre as opções do gráfico</span>${ocultos.length ? `<span class="dash-tray">Ocultos: ${ocultos.map(o => `<button type="button" class="dash-chip" onclick="dashMostrar('${o.id}')">＋ ${escH(titulos[o.id])}</button>`).join('')}</span>` : ''}</div>`
        : '';

    c.innerHTML = `<div class="dash-wrap${edit ? ' dash-edit' : ''}">
        <div class="dash-head${A}">
            <div>
                <div class="home-greeting">${saudacao}, ${escH(currentUser.nome.split(' ')[0])}! 👋</div>
                <div class="home-sub">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })} · ${escH(currentWorkspace.nome)}</div>
            </div>
            <div class="dash-filtros">
                ${cats.length ? `<label class="dash-cat"><span>Categoria</span>${dashSeletorCategoria(cats, 'fsel dash-cat-top')}</label>` : ''}
                <div class="proj-view-switch">
                    <button class="btn btn-s btn-sm ${meu ? 'active' : ''}" onclick="dashTrocarEscopo('meu')">Meu trabalho</button>
                    <button class="btn btn-s btn-sm ${meu ? '' : 'active'}" onclick="dashTrocarEscopo('workspace')">Workspace</button>
                </div>
                <button class="btn btn-s btn-sm dash-cfg-btn${edit ? ' active' : ''}" onclick="dashConfigurar()" title="Mostrar, ocultar, mover e redimensionar os indicadores">${edit ? '✓ Concluir' : '⚙ Configurar'}</button>
                ${edit ? '<button class="btn btn-s btn-sm" onclick="dashRestaurar()" title="Voltar ao layout padrão">↺ Padrão</button>' : ''}
            </div>
        </div>
        ${avisoHtml}
        ${barra}
        <div class="dash-grid2">${grade}</div>
    </div>`;
    dashAjustarU();
    dashAnimar(c);
    dashMontarLinha(c, serie);
    dashMontarFluxo(c, fluxo);
}

async function carregarHome() {
    const c = document.getElementById('home-container');
    if (!dashDados) c.innerHTML = '<div class="loading-c"><div class="spinner"></div></div>';
    const hoje = dashHoje();
    const fim = new Date(hoje);
    fim.setDate(fim.getDate() + 14);
    const [rEt, rEv] = await Promise.all([
        sb.from('etapas')
            .select('id, nome, status, prazo, prioridade, responsavel_id, sessoes!inner(id, nome, projeto_id, projetos!inner(id, nome, workspace_id))')
            .eq('sessoes.projetos.workspace_id', currentWorkspace.id),
        sb.from('eventos').select('*')
            .eq('workspace_id', currentWorkspace.id)
            .gte('data', dashFmt(hoje)).lte('data', dashFmt(fim))
            .order('data', { ascending: true }).order('hora', { ascending: true })
    ]);
    if (rEt.error) {
        c.innerHTML = `<div class="empty-state"><div class="ei">⚠️</div><h3>Erro ao carregar o dashboard</h3><p>${escH(rEt.error.message)}</p></div>`;
        return;
    }
    dashDados = { etapas: rEt.data || [], eventos: rEv.data || [] };
    dashRender();
}