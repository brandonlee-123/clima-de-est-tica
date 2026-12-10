/* ===== Élara — comportamento do site ===== */

/* 1. CONFIGURAÇÃO: edite aqui para colocar no ar */
const CONFIG = {
  whatsapp: "",   // só dígitos com DDI e DDD, ex.: "5511987654321". Vazio = modo demonstração
  telefone: "",   // ex.: "+551133334444"
  endpoint: "",   // URL de um sistema de agenda/CRM que receba POST em JSON (opcional)
  redes: { Instagram: "", Facebook: "", TikTok: "" },
};
const FOTOS_LOCAIS = [];
const foto = (id, w = 800) => FOTOS_LOCAIS.includes(id) ? `assets/img/${id}.jpg` : `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=78`;

/* 2. TRATAMENTOS (duração em minutos, configurável) */
const T = (id, cat, nome, min, img, desc, beneficios) => ({ id, cat, nome, min, img, desc, beneficios });
const TRATAMENTOS = [
  T("limpeza","facial","Limpeza de pele profunda",75,"1761718209708-9ab9ba1c7252","Higienização, esfoliação, extração cuidadosa e máscara calmante.",["Sensação de pele renovada","Remoção de impurezas"]),
  T("peeling","facial","Peeling facial",45,"1761718209835-c8586b7dcac0","Renovação superficial com ativos escolhidos conforme a avaliação.",["Auxilia na textura","Favorece o viço"]),
  T("microagulhamento","facial","Microagulhamento",60,"1689103595290-020380d2f618","Técnica que estimula a pele por meio de microperfurações controladas.",["Apoia a produção de colágeno","Auxilia na textura"]),
  T("hidratacao","facial","Hidratação facial",50,"1616394584738-fc6e612e71b9","Reposição de água e nutrientes com máscaras e séruns.",["Conforto e maciez","Aparência luminosa"]),
  T("rejuvenescimento","facial","Rejuvenescimento",60,"1570172619644-dfd03ed5d881","Protocolo combinado voltado à firmeza e ao viço, definido em avaliação.",["Cuidado com a firmeza","Suaviza a aparência de linhas finas"]),
  T("manchas","facial","Cuidado para manchas",60,"1552693673-1bf958298935","Plano para uniformizar o tom, com orientação de fotoproteção.",["Auxilia na uniformidade","Rotina orientada para casa"]),
  T("drenagem","corporal","Drenagem linfática",60,"1639162906614-0603b0ae95fd","Manobras suaves e rítmicas que acompanham o sistema linfático.",["Sensação de leveza","Auxilia no inchaço"]),
  T("modeladora","corporal","Massagem modeladora",50,"1544161515-4ab6ce6db874","Movimentos firmes e intensos em regiões escolhidas.",["Estimula a circulação local","Sensação de pele tonificada"]),
  T("celulite","corporal","Cuidado para celulite",60,"1619451427882-6aaaded0cc61","Combinação de técnicas manuais e recursos indicados em avaliação.",["Auxilia no aspecto da pele","Plano acompanhado"]),
  T("radiofrequencia","corporal","Radiofrequência corporal",45,"1689103722266-1f2f837145e7","Aquecimento controlado das camadas da pele.",["Cuidado com a firmeza","Procedimento não invasivo"]),
  T("corpo","corporal","Ritual de cuidados corporais",75,"1786359410255-f0144e1a38e0","Esfoliação, máscara e hidratação para o corpo todo.",["Maciez","Momento de pausa"]),
  T("relaxante","bem","Massagem relaxante",60,"1600334129128-685c5582fd35","Toques lentos, aromas e silêncio para desacelerar.",["Relaxamento","Alívio da sensação de tensão"]),
  T("autocuidado","bem","Ritual de autocuidado",90,"1620733723572-11c53f73a416","Experiência com cuidado facial, massagem e chá.",["Tempo para si","Conforto"]),
  T("personalizado","bem","Protocolo personalizado",60,"1706795033728-9232ef548a16","Plano montado a partir da sua avaliação e da sua rotina.",["Foco nas suas prioridades","Revisão periódica"]),
];
const CATEGORIAS = { facial: "Facial", corporal: "Corporal", bem: "Bem-estar" };

/* 3. EQUIPE (dados demonstrativos). Preencha "registro" apenas com dado real */
const EQUIPE = [
  { id:"helena", nome:"Helena Duarte", area:"Estética facial", img:"1544005313-94ddf0286df2", bio:"Dedica-se ao cuidado da pele com protocolos delicados e orientação para casa.", registro:"" },
  { id:"marina", nome:"Marina Valente", area:"Estética corporal", img:"1494790108377-be9c29b29330", bio:"Conduz drenagens e protocolos corporais com atenção ao conforto.", registro:"" },
  { id:"clara", nome:"Clara Nogueira", area:"Bem-estar e massoterapia", img:"1554151228-14d9def656e4", bio:"Cria experiências de relaxamento em ritmo calmo e acolhedor.", registro:"" },
];

/* 4. ARTIGOS demonstrativos */
const ARTIGOS = [
  ["Por que o protetor solar vem antes de qualquer tratamento.",["A radiação ultravioleta contribui para manchas e para o envelhecimento precoce da pele. Por isso a proteção diária costuma ser a base de qualquer plano.","Aplique pela manhã em quantidade generosa e reaplique ao longo do dia, principalmente após suor ou água. Chapéu e sombra ajudam.","Em caso de manchas novas ou que mudam de forma, procure um dermatologista."]],
  ["Limpar, hidratar e proteger: o essencial antes de somar produtos.",["Comece com um limpador suave, de manhã e à noite.","Escolha um hidratante adequado ao seu tipo de pele. Peles oleosas também precisam de hidratação.","Finalize o dia com proteção solar pela manhã. Introduza novidades uma por vez, para perceber como a pele reage."]],
  ["Hábitos simples que mantêm a pele do corpo confortável.",["Banhos muito quentes e demorados podem ressecar. Prefira água morna.","Hidrate logo após o banho e esfolie com delicadeza, sem exagerar na frequência.","Água, sono e movimento fazem parte do cuidado, mas não substituem avaliação quando há queixa persistente."]],
  ["Dor, sessões e resultados: respostas honestas para dúvidas comuns.",["Mito: um único procedimento resolve tudo. Em geral há um plano, e os resultados variam de pessoa para pessoa.","Verdade: a avaliação prévia é importante, pois existem contraindicações.","Mito: quanto mais forte, melhor. Intensidade inadequada pode irritar ou machucar a pele."]],
  ["Cuidar de si pode ser leve, possível e sem comparação.",["Autocuidado não precisa ser caro nem demorado. Dez minutos de pausa já contam.","Comparar a própria pele com imagens filtradas cria expectativas irreais.","Se a preocupação com a aparência causar sofrimento frequente, vale conversar com um profissional de saúde mental."]],
];

const LEGAL = {
  privacidade: ["Política de privacidade", `<p><b>Modelo demonstrativo.</b> Revise com apoio jurídico antes de publicar.</p><h4>Dados coletados</h4><p>Nome, telefone, procedimento, preferência de horário e comentários que você informar.</p><h4>Finalidade</h4><p>Responder à sua solicitação. Dados de saúde não devem ser enviados pelos formulários.</p><h4>Armazenamento</h4><p>Nesta versão o site não grava os dados em servidor. Eles seguem apenas pelo canal que você escolher enviar. O mapa e as fotos são carregados de serviços de terceiros.</p><h4>Seus direitos (LGPD)</h4><p>Você pode pedir acesso, correção ou exclusão pelo e-mail contato@elara.example.</p>`],
  termos: ["Termos de uso", `<p><b>Modelo demonstrativo.</b> Revise com apoio jurídico antes de publicar.</p><h4>Conteúdo</h4><p>As informações têm caráter geral e não substituem avaliação profissional.</p><h4>Agendamento</h4><p>O envio é uma solicitação e depende de confirmação da clínica.</p><h4>Resultados e valores</h4><p>Resultados variam entre pessoas. Valores e campanhas exibidos são ilustrativos.</p>`],
};

/* ===== Utilidades ===== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let toastT;
function aviso(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 4500); }
const modal = $("#modal");
function abrirModal(html) { $("#m-body").innerHTML = html; $("h3", modal).id = "m-title"; modal.showModal(); modal.scrollTop = 0; }
function whatsapp(texto) {
  if (CONFIG.whatsapp) return window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  abrirModal(`<h3>Modo demonstração</h3><p>Com o número da clínica configurado, o WhatsApp abre com esta mensagem:</p><p style="white-space:pre-line;background:#efe7dc;padding:18px;border-radius:8px">${esc(texto)}</p><p>Nada foi enviado.</p>`);
}

/* ===== Tratamentos, equipe, rodapé ===== */
function listar(cat) {
  $("#cards").innerHTML = TRATAMENTOS.filter(t => cat === "todos" || t.cat === cat).map(t => `
  <article class="card"><div class="pic"><img src="${foto(t.img)}" alt="${t.nome}" loading="lazy"></div>
  <div class="body"><small>${CATEGORIAS[t.cat]} · cerca de ${t.min} min</small><h3>${t.nome}</h3><p>${t.desc}</p>
  <ul>${t.beneficios.map(b => `<li>${b}</li>`).join("")}</ul>
  <div class="row"><button class="link" data-more="${t.id}">Saiba mais</button><a class="btn btn-dark" href="#agendar" data-book="${t.id}">Agendar procedimento</a></div></div></article>`).join("");
}
listar("facial");
$("#team").innerHTML = EQUIPE.map(p => `<article class="person reveal"><div class="pic"><img src="${foto(p.img)}" alt="Foto ilustrativa de ${p.nome}" loading="lazy"></div>
  <span class="demo">Perfil demonstrativo</span><h3>${p.nome}</h3><small>${p.area}</small><p>${p.bio}${p.registro ? `<br>${p.registro}` : ""}</p>
  <a class="btn btn-line" href="#agendar" data-pro="${p.id}">Agendar atendimento</a></article>`).join("");
$("#f-list").innerHTML = ["limpeza","microagulhamento","hidratacao","drenagem","radiofrequencia","relaxante"].map(id => `<li><button data-more="${id}">${TRATAMENTOS.find(t => t.id === id).nome}</button></li>`).join("");
$$("[data-resumo]").forEach((p, i) => p.textContent = ARTIGOS[i][0]);
$("#year").textContent = new Date().getFullYear();

/* ===== Agendamento ===== */
const form = $("#book"), passos = $$(".step"), marcas = $$(".steps li");
const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
const limite = new Date(hoje.getFullYear(), hoje.getMonth() + 3, 0);
let passo = 0, mes = new Date(hoje.getFullYear(), hoje.getMonth(), 1), data = null, hora = "", pro = "";
$("#f-proc").innerHTML = `<option value="">Selecione</option><option value="avaliacao">Avaliação personalizada</option>` +
  Object.entries(CATEGORIAS).map(([k, v]) => `<optgroup label="${v}">${TRATAMENTOS.filter(t => t.cat === k).map(t => `<option value="${t.id}">${t.nome}</option>`).join("")}</optgroup>`).join("");
$("#pros").innerHTML = [{ id:"qualquer", nome:"Sem preferência", area:"A equipe indica conforme o procedimento" }, ...EQUIPE].map(p => `<label>
  ${p.img ? `<img src="${foto(p.img, 160)}" alt="">` : `<span class="any" aria-hidden="true">✦</span>`}<span><b>${p.nome}</b>${p.area}</span><input type="radio" name="pro" value="${p.id}"></label>`).join("");

const nomeProc = () => $("#f-proc").value ? $("#f-proc").selectedOptions[0].text : "";
const nomePro = () => pro === "qualquer" ? "Sem preferência" : EQUIPE.find(p => p.id === pro)?.nome || "";
const dataTxt = () => data ? data.toLocaleDateString("pt-BR", { weekday:"short", day:"2-digit", month:"long" }) : "";
function resumo() { [["#s-proc",nomeProc()],["#s-pro",nomePro()],["#s-date",dataTxt()],["#s-time",hora]].forEach(([s,v]) => $(s).textContent = v || "—"); }

/* Horários conforme o funcionamento: seg–sex 08–19h, sáb 08–13h */
function horarios(d) {
  const dia = d.getDay(); if (dia === 0) return [];
  const base = dia === 6 ? ["08:00","09:00","10:00","11:00","12:00"] : ["08:00","09:00","10:00","11:00","13:00","14:00","15:00","16:00","17:00","18:00"];
  const agora = new Date();
  return base.filter(h => { const x = new Date(d); x.setHours(+h.slice(0,2), 0); return x > agora; });
}
function calendario() {
  $("#month").textContent = mes.toLocaleDateString("pt-BR", { month:"long", year:"numeric" });
  const total = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
  let h = "<span></span>".repeat(mes.getDay());
  for (let n = 1; n <= total; n++) {
    const d = new Date(mes.getFullYear(), mes.getMonth(), n);
    const off = d < hoje || d > limite || !horarios(d).length;
    h += `<button type="button" data-day="${n}" ${off ? "disabled" : ""} aria-label="${d.toLocaleDateString("pt-BR",{day:"numeric",month:"long"})}" aria-pressed="${+d === +data}" class="${+d === +data ? "on" : ""}">${n}</button>`;
  }
  $("#days").innerHTML = h;
  $("#prev").disabled = mes <= hoje;
  $("#next").disabled = new Date(mes.getFullYear(), mes.getMonth() + 1, 1) > limite;
}
function slots() { $("#slots").innerHTML = data ? horarios(data).map(h => `<button type="button" data-h="${h}" aria-pressed="${h === hora}" class="${h === hora ? "on" : ""}">${h}</button>`).join("") : "<p>Escolha uma data.</p>"; }
$("#prev").onclick = () => { mes.setMonth(mes.getMonth() - 1); calendario(); };
$("#next").onclick = () => { mes.setMonth(mes.getMonth() + 1); calendario(); };
$("#days").onclick = e => { const n = e.target.dataset.day; if (!n) return; data = new Date(mes.getFullYear(), mes.getMonth(), +n); hora = ""; calendario(); slots(); resumo(); $("#err").textContent = ""; };
$("#slots").onclick = e => { if (!e.target.dataset.h) return; hora = e.target.dataset.h; slots(); resumo(); $("#err").textContent = ""; };
form.addEventListener("change", e => { if (e.target.name === "pro") pro = e.target.value; e.target.removeAttribute("aria-invalid"); $("#err").textContent = ""; resumo(); });

function irPara(n) {
  passo = n;
  passos.forEach((p, i) => p.classList.toggle("on", i === n));
  marcas.forEach((m, i) => { m.classList.toggle("on", i <= n); i === n ? m.setAttribute("aria-current","step") : m.removeAttribute("aria-current"); });
  $("#back").hidden = n === 0;
  $("#go").textContent = n === 3 ? "Confirmar solicitação" : "Continuar";
  $("#err").textContent = "";
}
$("#f-phone").addEventListener("input", e => {
  const d = e.target.value.replace(/\D/g, "").slice(0, 11), c = d.length > 10 ? 7 : 6;
  e.target.value = d.length > c ? `(${d.slice(0,2)}) ${d.slice(2,c)}-${d.slice(c)}` : d.length > 2 ? `(${d.slice(0,2)}) ${d.slice(2)}` : d;
});
function validar() {
  const falha = (msg, el) => { $("#err").textContent = msg; if (el) { el.setAttribute("aria-invalid","true"); el.focus(); } return false; };
  if (passo === 0 && !$("#f-proc").value) return falha("Escolha um procedimento.", $("#f-proc"));
  if (passo === 1 && !pro) return falha("Selecione um profissional ou “Sem preferência”.");
  if (passo === 2 && (!data || !hora)) return falha("Escolha uma data e um horário.");
  if (passo === 2 && !horarios(data).includes(hora)) return falha("Esse horário já passou. Escolha outro.");
  if (passo === 3) {
    if ($("#f-name").value.trim().length < 3) return falha("Informe seu nome.", $("#f-name"));
    if (!/^[1-9]{2}(9\d{8}|[2-5]\d{7})$/.test($("#f-phone").value.replace(/\D/g, ""))) return falha("Informe um telefone válido com DDD.", $("#f-phone"));
    if (!$("#f-ok").checked) return falha("Marque a concordância para continuar.", $("#f-ok"));
  }
  return true;
}
let pedido = null;
const mensagem = p => `Olá! Gostaria de solicitar um horário na Élara.\nProcedimento: ${p.procedimento}\nProfissional: ${p.profissional}\nData: ${p.data}\nHorário: ${p.horario}\nNome: ${p.nome}\nTelefone: ${p.telefone}${p.observacao ? `\nObservação: ${p.observacao}` : ""}`;
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (!validar()) return;
  if (passo < 3) { irPara(passo + 1); $("legend", passos[passo]).scrollIntoView({ block:"nearest" }); return; }
  pedido = { procedimento:nomeProc(), profissional:nomePro(), data:dataTxt(), horario:hora, nome:$("#f-name").value.trim(), telefone:$("#f-phone").value, observacao:$("#f-note").value.trim() };
  if (CONFIG.endpoint) {
    $("#go").disabled = true;
    try { const r = await fetch(CONFIG.endpoint, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(pedido) }); if (!r.ok) throw 0; }
    catch { $("#err").textContent = "Não foi possível enviar agora. Tente novamente."; return; }
    finally { $("#go").disabled = false; }
  }
  $("#receipt").innerHTML = Object.entries({ Procedimento:pedido.procedimento, Profissional:pedido.profissional, Data:pedido.data, "Horário":pedido.horario, Nome:pedido.nome, Contato:pedido.telefone }).map(([k,v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
  form.classList.add("finished"); $("#done").hidden = false; $("#done").focus({ preventScroll:true }); form.scrollIntoView();
});
$("#back").onclick = () => irPara(passo - 1);
$("#send").onclick = () => whatsapp(mensagem(pedido));
function reiniciar() { form.classList.remove("finished"); $("#done").hidden = true; irPara(0); }
$("#again").onclick = () => { form.reset(); data = null; hora = pro = ""; calendario(); slots(); resumo(); reiniciar(); };
calendario(); slots();

/* ===== Cliques gerais (delegação) ===== */
document.addEventListener("click", e => {
  const el = e.target.closest("[data-book],[data-pro],[data-more],[data-post],[data-legal],[data-wa],[data-social],[data-tel]");
  if (!el) return;
  const d = el.dataset;
  if (d.book || d.pro) {
    if (modal.open) modal.close();
    reiniciar();
    if (d.book) $("#f-proc").value = d.book;
    if (d.note) $("#f-note").value = `Tenho interesse em: ${d.note}`;
    if (d.pro) { pro = d.pro; $(`input[name=pro][value="${d.pro}"]`).checked = true; }
    resumo();
  } else if (d.more) {
    const t = TRATAMENTOS.find(x => x.id === d.more);
    abrirModal(`<img class="hero-img" src="${foto(t.img, 1200)}" alt="${t.nome}"><p class="eyebrow">${CATEGORIAS[t.cat]} · cerca de ${t.min} min</p><h3>${t.nome}</h3><p>${t.desc}</p><h4>Possíveis benefícios</h4><ul>${t.beneficios.map(b => `<li>${b}</li>`).join("")}</ul><h4>Antes de realizar</h4><p>Informe gestação, alergias, medicamentos em uso e condições de saúde. A indicação depende de avaliação, e os resultados variam entre pessoas.</p><a class="btn btn-dark" href="#agendar" data-book="${t.id}">Agendar procedimento</a>`);
  } else if (d.post) {
    const i = +d.post, card = el.closest(".post");
    abrirModal(`<p class="eyebrow">${$(".eyebrow", card).textContent} · artigo demonstrativo</p><h3>${$("h3", card).textContent}</h3>${ARTIGOS[i][1].map(p => `<p>${p}</p>`).join("")}<p><small>Conteúdo informativo. Não substitui orientação profissional.</small></p>`);
  } else if (d.legal) abrirModal(`<h3>${LEGAL[d.legal][0]}</h3>${LEGAL[d.legal][1]}`);
  else if (el.hasAttribute("data-wa")) whatsapp("Olá! Vim pelo site e gostaria de saber mais sobre a Élara.");
  else if (d.social) CONFIG.redes[d.social] ? window.open(CONFIG.redes[d.social], "_blank", "noopener") : aviso(`${d.social}: perfil demonstrativo, sem link ativo.`);
  else if (el.hasAttribute("data-tel")) CONFIG.telefone ? location.href = `tel:${CONFIG.telefone}` : aviso("Telefone demonstrativo.");
});
$("[data-tel]").setAttribute("href", "#contato");
$$("dialog").forEach(d => { $(".x", d).onclick = () => d.close(); d.addEventListener("click", e => { if (e.target === d) d.close(); }); });

/* ===== Filtros ===== */
$$(".treatments .tabs button").forEach(b => b.onclick = () => { $$(".treatments .tabs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); listar(b.dataset.f); });
$$("#gtabs button").forEach(b => b.onclick = () => { $$("#gtabs button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); $$(".g").forEach(g => { g.hidden = b.dataset.g !== "todos" && g.dataset.cat !== b.dataset.g; g.classList.add("seen"); }); });

/* ===== Galeria ampliada ===== */
const lb = $("#lightbox"); let atual = 0, visiveis = [];
function mostrar(i) {
  atual = (i + visiveis.length) % visiveis.length; const g = visiveis[atual];
  const img = $("img", lb); img.src = $("img", g).getAttribute("src").startsWith("assets/") ? $("img", g).getAttribute("src") : g.dataset.full;
  img.alt = g.dataset.cap; $("figcaption", lb).textContent = `${g.dataset.cap} · ${atual + 1}/${visiveis.length}`;
}
$$(".g").forEach(g => g.onclick = () => { visiveis = $$(".g").filter(x => !x.hidden); mostrar(visiveis.indexOf(g)); lb.showModal(); });
$(".lb-p").onclick = () => mostrar(atual - 1);
$(".lb-n").onclick = () => mostrar(atual + 1);
lb.addEventListener("keydown", e => { if (e.key === "ArrowLeft") mostrar(atual - 1); if (e.key === "ArrowRight") mostrar(atual + 1); });
let x0 = null; lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive:true });
lb.addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1)); });

/* ===== Antes e depois, depoimentos, feedback ===== */
$$(".ba input").forEach(r => r.oninput = () => r.parentElement.style.setProperty("--pos", r.value + "%"));
const rail = $("#rail"), andar = s => rail.scrollBy({ left: s * ($(".depo").offsetWidth + 24), behavior:"smooth" });
$("#r-prev").onclick = () => andar(-1); $("#r-next").onclick = () => andar(1);
$("#fb").addEventListener("submit", e => {
  e.preventDefault();
  const nota = $("input[name=nota]:checked")?.value, nome = $("#fb-name").value.trim(), texto = $("#fb-text").value.trim();
  const erro = !nota ? "Escolha uma nota." : nome.length < 2 ? "Informe seu nome." : texto.length < 10 ? "Escreva pelo menos 10 caracteres." : "";
  $("#fb-err").textContent = erro; if (erro) return;
  whatsapp(`Feedback sobre a Élara\nNota: ${nota}/5\nNome: ${nome}\nComentário: ${texto}\nAutoriza publicação: ${$("#fb-pub").checked ? "sim" : "não"}`);
});

/* ===== Menu, rolagem, animações ===== */
const burger = $(".burger"), menu = $("#menu");
function setMenu(a) { menu.classList.toggle("open", a); burger.setAttribute("aria-expanded", a); burger.setAttribute("aria-label", a ? "Fechar menu" : "Abrir menu"); document.body.style.overflow = a ? "hidden" : ""; }
burger.onclick = () => setMenu(!menu.classList.contains("open"));
menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });
matchMedia("(min-width:1241px)").addEventListener("change", () => setMenu(false));
addEventListener("scroll", () => $("#top").classList.toggle("small", scrollY > 40), { passive:true });

const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#menu a:not(.btn)").forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id)); }), { rootMargin:"-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

function contar(el) {
  const fim = +el.dataset.count, t0 = performance.now();
  const f = t => { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(fim * (1 - (1 - p) ** 3)).toLocaleString("pt-BR"); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; e.target.classList.add("seen"); $$("[data-count]", e.target).forEach(contar); io.unobserve(e.target); }), { threshold:.08 });
$$(".reveal").forEach(el => io.observe(el));

/* Aberto/fechado no fuso de São Paulo */
(() => {
  const p = new Intl.DateTimeFormat("en-US", { timeZone:"America/Sao_Paulo", weekday:"short", hour:"numeric", hourCycle:"h23" }).formatToParts(new Date());
  const dia = p.find(x => x.type === "weekday").value, h = +p.find(x => x.type === "hour").value;
  const aberto = dia !== "Sun" && h >= 8 && h < (dia === "Sat" ? 13 : 19);
  $("#status").textContent = aberto ? "Aberto agora" : "Fechado agora";
})();
