const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CHAVE = "dash-estudos-v1";
const dia = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

/* ---------- estado ---------- */
const PADRAO = () => ({ feitos:Object.fromEntries(JA_FEITOS.map(k=>[k,"antes"])), tarefas:[], dias:[], quiz:{}, erradas:{}, ritmo:"auto" });
let E = PADRAO();
try { const s = JSON.parse(localStorage.getItem(CHAVE)); if (s) E = Object.assign(PADRAO(), s); } catch {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch { alert("Este navegador bloqueou o salvamento. Exporte um backup."); } };
const marcarDia = () => { if (!E.dias.includes(dia())) E.dias.push(dia()); };

/* ---------- abas ---------- */
function abrir(id){
  if (!["estudos","quiz","noticias"].includes(id)) id = "estudos";
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("ativo", b.dataset.aba===id));
  document.querySelectorAll(".aba").forEach(a=>a.classList.toggle("ativa", a.id===id));
  if (id==="estudos") desenhar();
}
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{ location.hash=b.dataset.aba; });
addEventListener("hashchange", ()=>abrir(location.hash.slice(1)));

/* ---------- estudos ---------- */
const chave = (t,a) => `${t.id}:${a[0]}`;
const feitas = t => t.aulas.filter(a=>E.feitos[chave(t,a)]).length;
const proxima = id => { const t = TRILHAS.find(t=>t.id===id); const a = t.aulas.find(a=>!E.feitos[chave(t,a)]); return a && {t,a}; };

function ritmoAtual(){
  if (E.ritmo!=="auto") return E.ritmo;
  const d = new Date(), m = d.getMonth()+1;
  return (m===12 || m===1 || m===7 || (m===11 && d.getDate()>=23)) ? "ferias" : "letivo";
}
function sequencia(){
  const d = new Date(); let n = 0;
  if (!E.dias.includes(dia(d))) d.setDate(d.getDate()-1);
  while (true){
    if (E.dias.includes(dia(d))) n++;
    else if (d.getDay()!==0) break;          // domingo livre não quebra a sequência
    d.setDate(d.getDate()-1);
  }
  return n;
}

function desenharPlano(){
  const primeiro = ids => ids.map(proxima).find(Boolean);
  const principal = primeiro(["py1","py2","py3","pd","eng"]);
  const segundo = primeiro(["sql","est","git"]);
  const terceiro = primeiro(["claude","web"]);
  const nome = p => p ? `${p.t.nome}: ${p.a[1]}` : "Revisão livre";
  const impar = new Date().getDate()%2;
  const blocos = ritmoAtual()==="ferias"
    ? [["75 min",nome(principal),"Assista e digite o código junto. Pausa de 5 min a cada 25."],
       ["60 min",nome(segundo),"Troque de assunto para não cansar."],
       ["30 min",nome(terceiro),"Parte mais leve do dia."],
       ["15 min","10 perguntas na aba Perguntas","Sobre o que você acabou de ver."]]
    : [["45 min",nome(impar?principal:segundo),"Uma aula ou os exercícios dela."],
       ["15 min","10 perguntas na aba Perguntas","Revisão rápida."]];
  const domingo = new Date().getDay()===0;
  $("#plano").innerHTML = (domingo?'<p class="nota">Domingo é livre. Se quiser adiantar algo:</p>':"") +
    blocos.map(([t,n,d])=>`<div class="bloco"><b>${t}</b><div>${esc(n)}<div class="nota">${d}</div></div></div>`).join("");
}

function desenharTrilhas(){
  const abertas = new Set([...document.querySelectorAll("details.trilha[open]")].map(d=>d.dataset.id));
  const primeira = !document.querySelector("details.trilha");
  let fase = 0;
  $("#trilhas").innerHTML = TRILHAS.map(t=>{
    const n = feitas(t), tot = t.aulas.length, pct = Math.round(n/tot*100);
    const titulo = t.fase!==fase ? `<div class="fase">${FASES[fase=t.fase]}</div>` : "";
    const selo = n===tot ? '<span class="selo ok">Concluída</span>' : t.agora ? '<span class="selo agora">Em andamento</span>' : "";
    return `${titulo}<details class="trilha" data-id="${t.id}" ${abertas.has(t.id)||(primeira&&t.agora)?"open":""}>
      <summary><div class="linha"><h3>${esc(t.nome)}</h3><span>${selo} <span class="nota">${n}/${tot}</span></span></div>
      <div class="barra"><i style="width:${pct}%"></i></div></summary>
      ${t.url?`<p style="margin:10px 0"><a href="${t.url}" target="_blank" rel="noopener">Abrir curso ↗</a></p>`:""}
      <ul class="lista">${t.aulas.map((a,i)=>{
        const ok = !!E.feitos[chave(t,a)];
        const url = a[3] || (/^http/.test(a[2]||"")?a[2]:"");
        const det = /^http/.test(a[2]||"")?"":a[2];
        return `<li class="${ok?"feito":""}"><input type="checkbox" id="${chave(t,a)}" data-t="${t.id}" data-i="${i}" ${ok?"checked":""}>
          <label class="txt" for="${chave(t,a)}">${esc(a[1])}${det?`<div class="nota">${esc(det)}</div>`:""}</label>
          ${url?`<a class="mini" href="${url}" target="_blank" rel="noopener">abrir ↗</a>`:""}
          ${!ok&&i>0?`<button class="mini" data-ate="${i}" data-t="${t.id}">concluir até aqui</button>`:""}</li>`;
      }).join("")}</ul></details>`;
  }).join("");
}
$("#trilhas").addEventListener("click", ev=>{
  const el = ev.target; const t = TRILHAS.find(t=>t.id===el.dataset.t); if (!t) return;
  if (el.type==="checkbox"){
    const k = chave(t,t.aulas[+el.dataset.i]);
    if (el.checked){ E.feitos[k]=dia(); marcarDia(); } else delete E.feitos[k];
  } else if (el.dataset.ate){
    // marcadas em lote contam como "antes": não inflam a semana nem a sequência
    t.aulas.slice(0,+el.dataset.ate+1).forEach(a=>{ E.feitos[chave(t,a)] ||= "antes"; });
  } else return;
  salvar(); desenhar();
});

function desenharTarefas(){
  const l = [...E.tarefas].sort((a,b)=>a.ok-b.ok || (a.data||"9999").localeCompare(b.data||"9999"));
  $("#tarefas").innerHTML = l.map(x=>{
    const br = x.data ? x.data.split("-").reverse().join("/") : "";
    return `<li class="${x.ok?"feito":""}"><input type="checkbox" data-id="${esc(x.id)}" ${x.ok?"checked":""} aria-label="Concluir">
      <div class="txt">${esc(x.texto)}${br?`<div class="nota ${!x.ok&&x.data<dia()?"atrasada":""}">${esc(br)}</div>`:""}</div>
      <button class="mini" data-del="${esc(x.id)}">excluir</button></li>`;
  }).join("") || '<li class="nota">Nenhuma tarefa. Adicione a primeira acima.</li>';
}
$("#form-tarefa").onsubmit = ev => {
  ev.preventDefault();
  E.tarefas.push({id:String(Date.now()), texto:$("#tarefa-texto").value.trim(), data:$("#tarefa-data").value, ok:false});
  ev.target.reset(); salvar(); desenhar();
};
$("#tarefas").addEventListener("click", ev=>{
  const {id,del} = ev.target.dataset;
  if (del) E.tarefas = E.tarefas.filter(x=>x.id!==del);
  else if (id){ const x = E.tarefas.find(x=>x.id===id); x.ok = ev.target.checked; if (x.ok) marcarDia(); }
  else return;
  salvar(); desenhar();
});

function desenharResumo(){
  const todas = TRILHAS.reduce((s,t)=>s+t.aulas.length,0);
  const ok = TRILHAS.reduce((s,t)=>s+feitas(t),0);
  const limite = new Date(); limite.setDate(limite.getDate()-6);
  const semana = Object.values(E.feitos).filter(d=>d!=="antes" && d>=dia(limite)).length;
  const py = TRILHAS.find(t=>t.id==="py1");
  $("#resumo").innerHTML = [
    [`${feitas(py)}/${py.aulas.length}`,"aulas do Python Mundo 1"],
    [`${Math.round(ok/todas*100)}%`,"do plano completo"],
    [semana,"itens concluídos em 7 dias"],
    [sequencia(),"dias seguidos estudando"]
  ].map(([v,r])=>`<div class="kpi"><b>${v}</b><span>${r}</span></div>`).join("");
}
function desenharDesempenho(){
  const l = Object.entries(E.quiz).filter(([k])=>TEMAS[k]).map(([k,[c,t]])=>[TEMAS[k],Math.round(c/t*100),t]).sort((a,b)=>a[1]-b[1]);
  $("#desempenho").innerHTML = l.length
    ? l.map(([n,p,t])=>`<div style="margin-bottom:10px"><div class="linha"><span>${n}</span><span class="nota">${p}% de ${t}</span></div><div class="barra"><i style="width:${p}%;background:var(${p<60?"--erro":p<80?"--alerta":"--ok"})"></i></div></div>`).join("")
    : '<p class="nota">Responda perguntas para ver seus pontos fracos aqui.</p>';
}
function desenhar(){ desenharResumo(); desenharPlano(); desenharTarefas(); desenharTrilhas(); desenharDesempenho(); }

$("#ritmo").value = E.ritmo;
$("#ritmo").onchange = ev => { E.ritmo = ev.target.value; salvar(); desenharPlano(); };

/* ---------- timer (usa o relógio, para não atrasar com a aba em segundo plano) ---------- */
let minutos = 25, resta = 25*60, fim = 0, tic = null;
const mmss = s => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
const mostraTimer = () => { $("#timer").textContent = mmss(resta); };
function parar(){ clearInterval(tic); tic = null; $("#timer-iniciar").textContent = "Iniciar"; document.title = "Dash de Estudos Aprofundados"; }
$("#timer-iniciar").onclick = () => {
  if (tic) return parar();
  if (!resta) resta = minutos*60;
  fim = Date.now()+resta*1000; $("#timer-iniciar").textContent = "Pausar";
  tic = setInterval(()=>{
    resta = Math.max(0, Math.round((fim-Date.now())/1000)); mostraTimer(); document.title = `${mmss(resta)} · Foco`;
    if (!resta){ parar(); document.title = "Tempo esgotado!"; if (minutos>5){ marcarDia(); salvar(); desenharResumo(); } }
  }, 500);
};
document.querySelectorAll("[data-min]").forEach(b=>b.onclick=()=>{ parar(); minutos=+b.dataset.min; resta=minutos*60; mostraTimer(); });

/* ---------- backup ---------- */
$("#exportar").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(E)],{type:"application/json"}));
  a.download = `estudos-${dia()}.json`; a.click(); URL.revokeObjectURL(a.href);
};
$("#importar").onchange = async ev => {
  try {
    const d = JSON.parse(await ev.target.files[0].text());
    if (!d.feitos || !Array.isArray(d.tarefas)) throw 0;
    if (!confirm("Substituir o progresso deste navegador pelo backup?")) return;
    E = Object.assign(PADRAO(), d); salvar(); $("#ritmo").value = E.ritmo; desenhar();
  } catch { alert("Esse arquivo não é um backup do painel."); }
  ev.target.value = "";
};

/* ---------- quiz ---------- */
const embaralha = a => { a=[...a]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const PERGUNTAS = Object.fromEntries(Object.entries(BANCO).map(([tema,l])=>[tema, l.map(p=>({tema, q:p[0], certa:p[1], alts:p.slice(1,6), exp:p[6]}))]));
// primeiro as que você errou, depois sorteio
const sortear = (tema,n) => { const l = embaralha(PERGUNTAS[tema]); l.sort((a,b)=>!!E.erradas[b.q]-!!E.erradas[a.q]); return l.slice(0,n); };
let Q = null, cfg = {modo:"materia", tema:"py1", qtd:10, sim:"concurso"}, relogio = null;
const area = $("#quiz-area");

function menu(){
  clearInterval(relogio); Q = null;
  const escolha = (grupo,valor,titulo,sub) => `<button class="escolha ${cfg[grupo]==valor?"sel":""}" data-g="${grupo}" data-v="${valor}">${titulo}<small>${sub}</small></button>`;
  area.innerHTML = `<article class="cartao"><h2>Como você quer treinar?</h2><div class="opcoes-grade">
      ${escolha("modo","materia","Foco na matéria","Um tema, com correção na hora")}
      ${escolha("modo","simulado","Simulado","Concurso ou vaga, com tempo e nota no final")}</div>
    ${cfg.modo==="materia"
      ? `<h2>Tema</h2><div class="opcoes-grade">${Object.entries(TEMAS).map(([k,n])=>escolha("tema",k,n,`${BANCO[k].length} perguntas`)).join("")}</div>
         <h2>Quantidade</h2><div class="botoes">${[5,10,20].map(n=>`<button class="btn sec ${cfg.qtd===n?"sel":""}" data-g="qtd" data-v="${n}">até ${n}</button>`).join("")}</div>`
      : `<div class="opcoes-grade">${Object.entries(SIMULADOS).map(([k,s])=>escolha("sim",k,s.nome,`${s.detalhe} · ${Object.values(s.mix).reduce((a,b)=>a+b)} questões · ${s.minutos} min`)).join("")}</div>
         <p class="nota">Perguntas escritas para treino, não são de provas anteriores.</p>`}
    <div class="botoes"><button class="btn" data-acao="comecar">Começar</button></div></article>`;
}
function comecar(){
  const s = SIMULADOS[cfg.sim], sim = cfg.modo==="simulado";
  const lista = sim ? Object.entries(s.mix).flatMap(([t,n])=>sortear(t,n)) : sortear(cfg.tema,cfg.qtd);
  Q = { sim, i:0, l:lista.map(p=>({...p, alts:embaralha(p.alts), r:null})), fim: sim ? Date.now()+s.minutos*60000 : 0 };
  if (sim) relogio = setInterval(()=>{
    const s = Math.max(0, Math.round((Q.fim-Date.now())/1000)), el = $("#relogio");
    if (el) el.textContent = mmss(s);
    if (!s) finalizar();
  }, 500);
  questao();
}
const alternativas = (p,revela) => p.alts.map((a,i)=>{
  const c = revela ? (a===p.certa?"certa":a===p.r?"errada":"") : (a===p.r?"sel":"");
  return `<button class="alt ${c}" data-alt="${i}" ${revela?"disabled":""}><b>${"ABCDE"[i]}</b><span>${esc(a)}</span></button>`;
}).join("");
function questao(){
  const p = Q.l[Q.i], revela = !Q.sim && p.r!==null, ultima = Q.i===Q.l.length-1;
  area.innerHTML = `<article class="cartao">
    <div class="linha"><span class="nota">${TEMAS[p.tema]} · ${Q.i+1} de ${Q.l.length}</span>${Q.sim?`<b id="relogio">${mmss(Math.max(0,Math.round((Q.fim-Date.now())/1000)))}</b>`:""}</div>
    <div class="barra"><i style="width:${(Q.i+1)/Q.l.length*100}%"></i></div>
    <div class="pergunta">${esc(p.q)}</div>${alternativas(p,revela)}
    ${revela?`<div class="explica">${p.r===p.certa?"Certo.":"Não foi dessa vez."} ${esc(p.exp)}</div>`:""}
    <div class="botoes">
      ${Q.sim&&Q.i>0?'<button class="btn sec" data-acao="voltar">Anterior</button>':""}
      ${(Q.sim||revela)&&!ultima?'<button class="btn" data-acao="avancar">Próxima</button>':""}
      ${(Q.sim&&ultima)||(revela&&ultima)?'<button class="btn" data-acao="finalizar">Ver resultado</button>':""}
      <button class="btn sec" data-acao="sair">Sair</button>
    </div></article>`;
}
function finalizar(){
  if (!Q) return;
  clearInterval(relogio);
  const porTema = {}; let acertos = 0;
  Q.l.forEach(p=>{
    const ok = p.r===p.certa; if (ok) acertos++;
    const t = porTema[p.tema] ||= [0,0]; t[1]++; if (ok) t[0]++;
    if (p.r!==null || Q.sim){ const g = E.quiz[p.tema] ||= [0,0]; g[1]++; if (ok){ g[0]++; delete E.erradas[p.q]; } else E.erradas[p.q]=1; }
  });
  marcarDia(); salvar();
  area.innerHTML = `<article class="cartao"><h2>Resultado</h2><div class="timer">${Math.round(acertos/Q.l.length*100)}%</div>
    <p style="text-align:center">${acertos} de ${Q.l.length} corretas</p>
    <ul class="lista">${Object.entries(porTema).map(([t,[c,n]])=>`<li><span class="txt">${TEMAS[t]}</span><span>${c}/${n}</span></li>`).join("")}</ul>
    <div class="botoes"><button class="btn" data-acao="comecar">Refazer com outras</button><button class="btn sec" data-acao="sair">Voltar ao menu</button></div></article>
    ${Q.l.filter(p=>p.r!==p.certa).map(p=>`<article class="cartao"><span class="nota">${TEMAS[p.tema]}</span><div class="pergunta">${esc(p.q)}</div>${alternativas(p,true)}<div class="explica">${esc(p.exp)}</div></article>`).join("")}`;
  scrollTo(0,0);
}
area.addEventListener("click", ev=>{
  const b = ev.target.closest("button"); if (!b) return;
  const {g,v,acao,alt} = b.dataset;
  if (g){ cfg[g] = g==="qtd" ? +v : v; return menu(); }
  if (alt!==undefined){ const p = Q.l[Q.i]; p.r = p.alts[+alt]; return questao(); }
  if (acao==="comecar") comecar();
  if (acao==="avancar"){ Q.i++; questao(); }
  if (acao==="voltar"){ Q.i--; questao(); }
  if (acao==="finalizar"){
    const brancos = Q.l.filter(p=>p.r===null).length;
    if (!brancos || confirm(`${brancos} em branco. Finalizar mesmo assim?`)) finalizar();
  }
  if (acao==="sair") menu();
});

/* ---------- cursos grátis ---------- */
const REMOTO = "https://raw.githubusercontent.com/HEICPORTO/HEICPORTO.github.io/main/estudos/noticias.json";
let noticias = [], filtro = "Todas";
function desenharNoticias(){
  const areas = ["Todas", ...new Set(noticias.map(n=>n.area))];
  $("#filtros").innerHTML = areas.map(a=>`<button class="btn sec ${a===filtro?"sel":""}" data-area="${esc(a)}">${esc(a)}</button>`).join("");
  $("#lista-noticias").innerHTML = noticias.filter(n=>filtro==="Todas"||n.area===filtro).filter(n=>/^https?:\/\//.test(n.link)).map(n=>
    `<li><div class="txt"><a href="${esc(n.link)}" target="_blank" rel="noopener noreferrer">${esc(n.titulo)}</a>
     <div class="nota">${esc(n.data.split("-").reverse().join("/"))} · ${esc(n.fonte)} · ${esc(n.area)}</div></div></li>`).join("")
    || '<li class="nota">Nada por aqui ainda.</li>';
}
$("#filtros").onclick = ev => { if (ev.target.dataset.area){ filtro = ev.target.dataset.area; desenharNoticias(); } };
async function carregarNoticias(){
  // tenta o arquivo mais novo do repositório; se falhar, usa a cópia publicada
  for (const url of [REMOTO, "noticias.json"]){
    try {
      const r = await fetch(url, {cache:"no-store"}); if (!r.ok) continue;
      const d = await r.json(); noticias = d.itens;
      $("#atualizado").textContent = "Atualizado em " + new Date(d.atualizado).toLocaleDateString("pt-BR");
      break;
    } catch {}
  }
  desenharNoticias();
}
$("#catalogo").innerHTML = CATALOGO.map(([n,d,u])=>`<div class="item-cat"><b>${n}</b><p>${d}</p><a href="${u}" target="_blank" rel="noopener">Acessar ↗</a></div>`).join("");

menu(); carregarNoticias(); abrir(location.hash.slice(1));
