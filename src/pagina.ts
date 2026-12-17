export const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1181 — Grief Guide</title>
<style>
*{box-sizing:border-box}body{margin:0;font-family:system-ui,sans-serif;background:radial-gradient(900px 500px at 12% -10%,#0a2233,transparent),radial-gradient(800px 520px at 112% 112%,#0a2233,transparent),#06141f;color:#eaf7ff}
.wrap{max-width:1180px;margin:auto;padding:22px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;flex-wrap:wrap;gap:6px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:999px;padding:6px;backdrop-filter:blur(12px)}
.pill button{border:0;border-radius:999px;padding:8px 16px;background:transparent;color:#eaf7ff;font-weight:700;cursor:pointer}
.pill button.on{background:linear-gradient(90deg,#7dd3fc,#38bdf8);color:#140a10}
h1{font-size:clamp(30px,5vw,52px);margin:18px 0 4px}.sub{color:#a9cfe6;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:minmax(300px,460px) 1fr;gap:18px;margin-top:22px}
@media(max-width:860px){.grid{grid-template-columns:1fr}}
.card{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:26px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px rgba(0,0,0,.35);min-width:0}
.heroart{width:100%;max-width:380px;display:block;margin:auto}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:14px}
.kpi{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:20px;padding:16px}
.kpi b{font-size:30px;display:block;overflow-wrap:anywhere}.kpi span{color:#a9cfe6;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.row{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;padding:13px 16px;border-radius:16px;background:rgba(255,255,255,.06);margin-top:10px;border-left:6px solid #7dd3fc}
.row small{color:#a9cfe6}
textarea{width:100%;min-height:130px;border-radius:16px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#eaf7ff;padding:14px;font-family:monospace}
.btn{border:0;border-radius:999px;padding:12px 22px;font-weight:800;background:linear-gradient(90deg,#7dd3fc,#38bdf8);color:#140a10;cursor:pointer;margin-top:12px}
.note{color:#a9cfe6;font-size:14px;line-height:1.55;margin-top:18px}
.notecard{border:1px solid #7dd3fc66;border-radius:18px;padding:14px 16px;margin-top:16px;background:rgba(255,255,255,.05)}
</style></head><body><div class="wrap">
<header><div class="pill"><strong style="padding:8px 10px">ARA 1181</strong></div>
<nav class="pill" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p>
<div class="grid">
<section class="card"><h2 data-i18n="hero"></h2><svg class="heroart" viewBox="0 0 320 240" aria-hidden="true"><g transform="translate(20,60) scale(1.0)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><g transform="translate(120,34) scale(0.8)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><g transform="translate(200,86) scale(1.15)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><g transform="translate(70,130) scale(0.7)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><g transform="translate(180,150) scale(0.9)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><g transform="translate(250,40) scale(0.6)"><path d="M0 0 Q14 -14 30 0 Q46 -14 60 0" fill="none" stroke="#7dd3fc" stroke-width="5" stroke-linecap="round"/><circle cx="30" cy="4" r="4" fill="#38bdf8"/></g><path d="M0 225 Q80 205 160 222 T320 218" fill="none" stroke="#38bdf8" stroke-width="4" opacity="0.6"/></svg>
<div class="notecard"><strong data-i18n="note_label"></strong><p id="note" class="note" style="margin:6px 0 0"></p></div></section>
<section class="card"><h2 data-i18n="indicators"></h2><div class="kpis">
<div class="kpi"><span data-i18n="k1"></span><b id="k1">–</b></div>
<div class="kpi"><span data-i18n="k2"></span><b id="k2">–</b></div>
<div class="kpi"><span data-i18n="k3"></span><b id="k3">–</b></div>
<div class="kpi"><span data-i18n="k4"></span><b id="k4">–</b></div></div>
<h2 data-i18n="list"></h2><div id="items"></div></section>
</div>
<section class="card" style="margin-top:18px"><h2 data-i18n="try_"></h2><p class="note" data-i18n="tryhint"></p>
<textarea id="input"></textarea><br><button class="btn" id="run" data-i18n="analyze"></button>
<p id="msg" class="note"></p></section>
<p class="note" data-i18n="limits"></p>
</div>
<script>
const I18N={en:{title:"Grief Guide",subtitle:"A calm checklist for the practical and the tender — documents, people, care, memory and future — privately on your machine.",indicators:"Indicators",try_:"Try with your data",tryhint:"Paste JSON like the example file and analyze locally. Nothing leaves this machine.",analyze:"Analyze",limits:"Honest limits: a private, local organizer. It does not replace professional, medical or psychological support, and it offers no crisis counselling. If things feel unbearable, please reach out to a trusted person or a local support line in your country.",ok:"Updated.",err:"Invalid JSON or data.",hero:"Birds on the way",k1:"Guide steps",k2:"Done",k3:"Progress",k4:"Categories",list:"Next gentle steps",note_label:"Remember",note_pace:"There is no deadline for grief, and no required order of steps.",note_done:"Everything on this list is done — rest is also a step.",note_start:"Start with the smallest step, or none today. Both are fine."},pt:{title:"Guia de Luto",subtitle:"Uma lista calma para o prático e o delicado — documentos, pessoas, cuidado, memória e futuro — em privado na sua máquina.",indicators:"Indicadores",try_:"Experimente com seus dados",tryhint:"Cole JSON como o arquivo de exemplo e analise localmente. Nada sai desta máquina.",analyze:"Analisar",limits:"Limites honestos: um organizador local e privado. Não substitui apoio profissional, médico ou psicológico, e não oferece aconselhamento de crise. Se estiver insuportável, procure uma pessoa de confiança ou uma linha de apoio local do seu país.",ok:"Atualizado.",err:"JSON ou dados inválidos.",hero:"Pássaros no caminho",k1:"Passos do guia",k2:"Feitos",k3:"Progresso",k4:"Categorias",list:"Próximos passos gentis",note_label:"Lembre",note_pace:"Não há prazo para o luto, nem ordem obrigatória de passos.",note_done:"Tudo nesta lista está feito — descansar também é um passo.",note_start:"Comece pelo menor passo, ou nenhum hoje. Ambos estão bem."},es:{title:"Guía de Duelo",subtitle:"Una lista tranquila para lo práctico y lo delicado —documentos, personas, cuidado, memoria y futuro— en privado en tu máquina.",indicators:"Indicadores",try_:"Prueba con tus datos",tryhint:"Pega JSON como el archivo de ejemplo y analiza localmente. Nada sale de esta máquina.",analyze:"Analizar",limits:"Límites honestos: un organizador local y privado. No sustituye el apoyo profesional, médico o psicológico, y no ofrece asesoramiento en crisis. Si se vuelve insoportable, busca a una persona de confianza o una línea de apoyo local de tu país.",ok:"Actualizado.",err:"JSON o datos no válidos.",hero:"Pájaros en el camino",k1:"Pasos de la guía",k2:"Hechos",k3:"Progreso",k4:"Categorías",list:"Próximos pasos amables",note_label:"Recuerda",note_pace:"No hay plazo para el duelo ni orden obligatorio de pasos.",note_done:"Todo en esta lista está hecho: descansar también es un paso.",note_start:"Empieza por el paso más pequeño, o ninguno hoy. Ambos están bien."}};
let lang=localStorage.getItem("ara1181-lang")||"en"; if(!I18N[lang])lang="en";
let data=null;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;
 document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=I18N[lang][e.dataset.i18n]);
 document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("on",b.dataset.lang===lang));
 if(data)render();}
function render(){const d=data;
 ["k1","k2","k3","k4"].forEach((k,i)=>document.getElementById(k).textContent=d.kpis[i]);
 document.getElementById("note").textContent=I18N[lang][d.note_key]||"";
 document.getElementById("items").innerHTML=d.items.map(it=>'<div class="row"><span><strong>'+esc(it.label)+'</strong><br><small>'+esc(it.detail)+'</small></span><strong>'+esc(it.value)+'</strong></div>').join("");}
document.querySelectorAll("[data-lang]").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem("ara1181-lang",lang);apply();});
document.getElementById("run").onclick=async()=>{try{const r=await fetch("/api/guide",{method:"POST",headers:{"Content-Type":"application/json"},body:document.getElementById("input").value});
 if(!r.ok)throw 0; data=await r.json(); render(); document.getElementById("msg").textContent=I18N[lang].ok;}
 catch(e){document.getElementById("msg").textContent=I18N[lang].err;}};
fetch("/api/demo").then(r=>r.json()).then(d=>{data=d;apply();});
document.getElementById("input").value=JSON.stringify({"items": [{"title": "Request death certificates", "category": "practical", "done": true, "effort": 2}, {"title": "Notify bank and subscriptions", "category": "practical", "done": false, "effort": 3}, {"title": "Tell close friends", "category": "people", "done": true, "effort": 1}, {"title": "Choose a support person", "category": "people", "done": false, "effort": 1}, {"title": "Regular meals and water", "category": "care", "done": false, "effort": 1}, {"title": "Short daily walk", "category": "care", "done": true, "effort": 1}, {"title": "Keep one photo nearby", "category": "memory", "done": true, "effort": 1}, {"title": "Write a letter, unsent", "category": "memory", "done": false, "effort": 2}, {"title": "Plan the next month loosely", "category": "future", "done": false, "effort": 2}]},null,2);
apply();
</script></body></html>
`;
