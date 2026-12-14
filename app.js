(function () {
  /* CONFIGURAÇÃO: endereços das ferramentas digitais e dos PDFs dos cadernos. */
  var MAPA_URL = "https://magnificent-fox-2c384a.netlify.app/";
  var DASHBOARD_URL = "https://pedromenndess.github.io/dashboard_caderno_3/?aba=aptidao&nivel=territorios&mapa=AG-A";

  var CADERNOS = [
    {
      n: 1,
      t: "Diagnóstico Eletroenergético Territorializado",
      curto: "Diagnóstico",
      d: "Linha de base verificável da infraestrutura elétrica (BDGD 2025): geração centralizada e GD, rede AT/MT/BT, 101 subestações, 318 alimentadores, consumo e qualidade (DEC/FEC e tensão).",
      pdf: "cadernos/PEEPI_Caderno_01_Diagnostico.pdf",
      paginas: "",
      ind: [
        "Geração centralizada (7.168,8 MW) e GD (806 MW)",
        "Extensão de rede AT/MT/BT (126.335 km)",
        "101 subestações e 318 alimentadores",
        "Consumo municipal e por classe (4.905,9 GWh)",
        "Qualidade: DEC, FEC e conformidade de tensão"
      ],
      kpis: [
        ["Geração instalada", "7.168,8 MW"],
        ["Rede elétrica", "126.335 km"],
        ["Subestações", "101 SEs"]
      ],
      tags: ["BDGD 2025", "224 municípios", "7 blocos"]
    },
    {
      n: 2,
      t: "Cenários e Projeções",
      curto: "Cenários 2035",
      d: "Projeções de demanda e necessidades de reforço da infraestrutura elétrica no horizonte até 2035, com estimativas de potência (MVA), investimentos (CAPEX) e obras do PDD 2026–2035.",
      pdf: "cadernos/PEEPI_Caderno_02_Cenarios.pdf",
      paginas: "",
      ind: [
        "Projeção de demanda por cenário até 2035",
        "Reforço necessário por município e subestação (MVA)",
        "Lacuna de investimento e CAPEX estimado (R$ mi)",
        "Integração com o PDD 2026–2035 da distribuidora"
      ],
      kpis: [
        ["Horizonte", "2025–2035"],
        ["Reforço moderado", "247,3 MVA"],
        ["CAPEX estimado", "R$ 375 mi"]
      ],
      tags: ["Horizonte 2035", "PDD 2026–2035", "44 SEs"]
    },
    {
      n: 3,
      t: "Componente Social",
      curto: "Social · IVEL",
      d: "Condições de acesso à energia elétrica, cobertura da Tarifa Social, programa Luz para Todos, continuidade do fornecimento e Índice de Vulnerabilidade Elétrica (IVEL).",
      pdf: "cadernos/PEEPI_Caderno_03_Social.pdf",
      paginas: "",
      ind: [
        "Índice de Vulnerabilidade Elétrica (IVEL)",
        "Cobertura estimada da Tarifa Social (TSEE)",
        "Domicílios beneficiados pelo Luz para Todos",
        "Classificação municipal de continuidade (DEC/FEC)"
      ],
      kpis: [
        ["Índice síntese", "IVEL (5 dim.)"],
        ["Unidades cons.", "1,75 milhão"],
        ["Recorte", "224 mun."]
      ],
      tags: ["Tarifa Social", "Luz para Todos", "IVEL"]
    },
    {
      n: 4,
      t: "Componente Ambiental",
      curto: "Ambiental",
      d: "Condicionantes ambientais e territoriais do Estado organizados em triagem R1 a R4: unidades de conservação, APPs, recursos hídricos, estresse hídrico, terras indígenas, quilombolas e biomas.",
      pdf: "cadernos/PEEPI_Caderno_04_Ambiental.pdf",
      paginas: "",
      ind: [
        "Triagem ambiental em 4 classes (R1 a R4)",
        "Unidades de conservação federais e estaduais",
        "Terras indígenas, quilombolas e assentamentos",
        "Bacias hidrográficas, APPs e estresse hídrico"
      ],
      kpis: [
        ["Classes C4", "R1 a R4"],
        ["Biomas", "Caatinga · Cerrado"],
        ["Integração", "Camadas C5"]
      ],
      tags: ["Triagem R1–R4", "SEMARH · IBGE", "MapBiomas"]
    },
    {
      n: 5,
      t: "Territorialização e Zoneamento Eletroenergético Estratégico",
      curto: "Aptidão C5",
      d: "Integra os cadernos anteriores via análise multicritério AHP em grade de 1 km (254.131 células), gerando 6 mapas oficiais de aptidão por vetor produtivo e suporte à Análise de Conexão.",
      pdf: "cadernos/PEEPI_Caderno_05_Zoneamento.pdf",
      paginas: "",
      ind: [
        "Indústria Geral (MT e AT 69/138 kV)",
        "Agro Agrícola (AG-A) e Agro Pecuária (AG-P)",
        "Data Centers (69/138 kV)",
        "Hidrogênio Verde — H2V (Rede Básica ≥ 230 kV)",
        "Análise de Conexão e rota de menor custo (100 m)"
      ],
      kpis: [
        ["Grade C5", "1 km · 254 mil"],
        ["Mapas AHP", "6 vetores"],
        ["Rota de linha", "Grade 100 m"]
      ],
      tags: ["AHP · Grade 1 km", "6 vetores", "224 municípios"]
    }
  ];

  function dd(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  /* Renderiza a biblioteca de cadernos */
  var mapaCapa = '<svg class="capa-mapa" viewBox="-16 -16 307 432" aria-hidden="true"><use href="#uf-pi"/></svg>';
  var bib = document.getElementById("biblioteca");
  if (bib) {
    bib.innerHTML = CADERNOS.map(function (c) {
      var botao = '<a class="btn-pdf" href="' + esc(c.pdf) + '" download target="_blank" rel="noopener noreferrer"><svg width="14" height="14"><use href="#i-pdf"/></svg>Baixar PDF</a>';
      return (
        '<article class="livro" id="caderno-' + c.n + '">' +
        '<div class="capa" aria-hidden="true">' + mapaCapa +
        '<span class="sig">PEEPI</span><span class="rotc">CADERNO</span><span class="n">' + dd(c.n) + '</span>' +
        '<span class="t">' + esc(c.t) + '</span><span class="pe">Governo do Estado do Piauí</span></div>' +
        '<div class="meta"><span class="rot">Caderno ' + dd(c.n) + (c.paginas ? ' · ' + esc(c.paginas) + ' p.' : '') + '</span>' +
        '<h3>' + esc(c.t) + '</h3><p class="desc">' + esc(c.d) + '</p>' +
        '<div class="linha-acao"><span class="fmt">PDF' + (c.paginas ? ' · ' + esc(c.paginas) + ' p.' : '') + '</span>' + botao + '</div></div>' +
        '</article>'
      );
    }).join("");
  }

  /* Acordeões e links dos nós da estrutura */
  CADERNOS.forEach(function (c) {
    var no = document.getElementById("no-" + c.n);
    if (!no) return;
    var lista;
    if (c.n !== 5) {
      lista = document.createElement("ul");
      lista.className = "sub";
      lista.innerHTML = c.ind.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    } else {
      lista = no.querySelector(".zonas");
    }
    if (lista) {
      var idBox = "sub-" + c.n;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tg-sub";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", idBox);
      btn.setAttribute("aria-label", "Mostrar conteúdo do Caderno " + c.n);
      btn.title = "Ver mais";
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      var box = document.createElement("div");
      box.className = "sub-box";
      box.id = idBox;
      var dentro = document.createElement("div");
      dentro.appendChild(lista);
      box.appendChild(dentro);
      var ac = no.querySelector(".acesso");
      no.querySelector(".cab-no").appendChild(btn);
      no.insertBefore(box, ac);
      btn.addEventListener("click", function () {
        var aberto = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", aberto ? "false" : "true");
        btn.title = aberto ? "Ver mais" : "Ver menos";
        no.classList.toggle("aberto", !aberto);
      });
    }
    var lm = no.querySelector('a[href="#mapa-' + c.n + '"]');
    if (lm) { lm.href = MAPA_URL; lm.target = "_blank"; lm.rel = "noopener noreferrer"; }
    var lp = no.querySelector('a[href="#painel-' + c.n + '"]');
    if (lp) { lp.href = DASHBOARD_URL; lp.target = "_blank"; lp.rel = "noopener noreferrer"; }
  });

  /* Prévia interativa da seção Plataforma (Mapa Interativo WebGIS + Dashboard animado) */
  var GRAF_DASH = {
    1: '<svg class="dash-anim" viewBox="0 0 300 120"><circle cx="60" cy="60" r="36" fill="none" stroke="#d3dce8" stroke-width="16"/><circle class="arc-anim" cx="60" cy="60" r="36" fill="none" stroke="#0b4ea2" stroke-width="16" stroke-dasharray="142 226" transform="rotate(-90 60 60)"/><circle class="arc-anim" cx="60" cy="60" r="36" fill="none" stroke="#f5be1a" stroke-width="16" stroke-dasharray="76 226" stroke-dashoffset="-142" style="animation-delay:.18s" transform="rotate(-90 60 60)"/><g class="fade-anim" fill="#0e1b2e" font-family="Inter,sans-serif" font-size="9"><circle cx="132" cy="34" r="4" fill="#0b4ea2"/><text x="142" y="37">Eólica · 4.487,6 MW (62,6%)</text><circle cx="132" cy="54" r="4" fill="#f5be1a"/><text x="142" y="57">Solar UFV · 2.403,4 MW (33,5%)</text><circle cx="132" cy="74" r="4" fill="#3a7bd5"/><text x="142" y="77">Hidrelétrica · 237,3 MW</text><circle cx="132" cy="94" r="4" fill="#94a3b8"/><text x="142" y="97">Térmica · 40,5 MW</text></g></svg>',
    2: '<svg class="dash-anim" viewBox="0 0 300 120"><g stroke="#d3dce8"><path d="M20 100H290M20 70H290M20 40H290"/></g><path class="fade-anim" d="M20 92 L80 84 L140 72 L200 54 L290 30 L290 100 L20 100Z" fill="#dce8f7"/><path class="line-draw" d="M20 92 L80 84 L140 72 L200 54 L290 30" fill="none" stroke="#0b4ea2" stroke-width="2.5"/><path class="line-draw-2" d="M20 92 L80 86 L140 80 L200 70 L290 56" fill="none" stroke="#3a7bd5" stroke-width="2" stroke-dasharray="5 4"/><circle class="pulse-dot" cx="290" cy="30" r="4.5" fill="#f5be1a" stroke="#0b4ea2" stroke-width="1.5"/></svg>',
    3: '<svg class="dash-anim" viewBox="0 0 300 120"><path d="M20 104H290" stroke="#d3dce8"/><g fill="#3a7bd5"><rect class="bar-anim" x="36" y="50" width="26" height="54"/><rect class="bar-anim" x="86" y="30" width="26" height="74" fill="#0b4ea2" style="animation-delay:.1s"/><rect class="bar-anim" x="136" y="62" width="26" height="42" style="animation-delay:.2s"/><rect class="bar-anim" x="186" y="42" width="26" height="62" style="animation-delay:.3s"/><rect class="bar-anim" x="236" y="72" width="26" height="32" style="animation-delay:.4s"/></g></svg>',
    4: '<svg class="dash-anim" viewBox="0 0 300 120"><g fill="none" stroke="#d3dce8"><path d="M0 40 C80 26 120 66 200 50 S280 40 300 50"/><path d="M0 84 C80 74 140 104 220 88 S280 84 300 92"/></g><g fill="#0c7d47" fill-opacity=".75"><path class="fade-anim" d="M50 20 l40 6 12 26 -30 18 -28 -18z"/><path class="fade-anim" d="M200 70 l40 -6 14 24 -22 22 -36 -10z" style="animation-delay:.2s"/></g><path class="line-draw" d="M140 6 C154 44 132 80 160 116" fill="none" stroke="#3a7bd5" stroke-width="3"/></svg>',
    5: '<svg class="dash-anim" viewBox="0 0 300 120"><g stroke="#fff" stroke-width="3"><rect class="fade-anim" x="20" y="8" width="86" height="52" fill="#0b4ea2"/><rect class="fade-anim" x="106" y="8" width="86" height="52" fill="#3a7bd5" style="animation-delay:.08s"/><rect class="fade-anim" x="192" y="8" width="88" height="52" fill="#dce8f7" style="animation-delay:.16s"/><rect class="fade-anim" x="20" y="60" width="86" height="54" fill="#dce8f7" style="animation-delay:.24s"/><rect class="fade-anim" x="106" y="60" width="86" height="54" fill="#0b4ea2" style="animation-delay:.32s"/><rect class="fade-anim" x="192" y="60" width="88" height="54" fill="#3a7bd5" style="animation-delay:.4s"/></g><circle class="pulse-dot" cx="150" cy="86" r="7" fill="#f5be1a"/></svg>'
  };

  function mapaBase(tituloCamada, conteudo, legenda) {
    return (
      '<svg class="mapa-previa" viewBox="0 0 420 290" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Prévia animada do Mapa Eletroenergético do Piauí">' +
      '<defs>' +
      '<pattern id="prev-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0v24" fill="none" stroke="#e2e8f0" stroke-width=".7"/></pattern>' +
      '</defs>' +
      '<rect width="420" height="290" fill="#f8fafc"/>' +
      '<rect width="420" height="290" fill="url(#prev-grid)"/>' +
      '<g transform="translate(54 50) scale(.56)">' +
      '<use href="#uf-pi" fill="#dbeafe" stroke="#1351b4" stroke-width="4.5" stroke-linejoin="round"/>' +
      conteudo +
      '</g>' +
      '<g transform="translate(14 14)" font-family="Inter,sans-serif">' +
      '<rect width="212" height="26" rx="6" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<circle cx="13" cy="13" r="4" fill="#0c7d47"/>' +
      '<text x="24" y="16.5" font-size="9.5" font-weight="600" fill="#0f172a">' + esc(tituloCamada) + '</text>' +
      '</g>' +
      '<g transform="translate(380 14)" font-family="Inter,sans-serif" font-weight="700" font-size="13" fill="#334155">' +
      '<rect width="26" height="52" rx="6" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<text x="9" y="21">+</text>' +
      '<line x1="5" y1="26" x2="21" y2="26" stroke="#e2e8f0"/>' +
      '<text x="9.5" y="44">−</text>' +
      '</g>' +
      '<g transform="translate(232 172)" font-family="Inter,sans-serif">' +
      '<rect width="174" height="104" rx="8" fill="rgba(255,255,255,0.96)" stroke="#cbd5e1"/>' +
      '<text x="12" y="21" font-family="Montserrat,sans-serif" font-weight="700" font-size="9" fill="#1351b4">CAMADAS ATIVAS</text>' +
      legenda +
      '</g>' +
      '</svg>'
    );
  }

  var GRAF_MAPA = {
    1: mapaBase(
      "C1 · Rede Elétrica & Subestações",
      '<path class="rede-anim" d="M206.5 10L156.9 114.2L119 196L146.2 196.4L221.5 211.6L183.6 274.3M119 196L71.4 218.9L81.1 309L42.2 376.1" fill="none" stroke="#f59e0b" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle class="pulso" cx="156.9" cy="114.2" r="14" fill="#1351b4" opacity=".45"/>' +
      '<circle class="pulso pulso-2" cx="183.6" cy="274.3" r="12" fill="#0c7d47" opacity=".45"/>' +
      '<g fill="#1351b4" stroke="#ffffff" stroke-width="4"><circle cx="206.5" cy="10" r="8"/><circle cx="156.9" cy="114.2" r="10" fill="#f5be1a"/><circle cx="146.2" cy="196.4" r="8"/><circle cx="221.5" cy="211.6" r="8"/><circle cx="183.6" cy="274.3" r="8"/><circle cx="81.1" cy="309" r="8"/><circle cx="42.2" cy="376.1" r="8"/></g>',
      '<circle cx="18" cy="42" r="4.5" fill="#f5be1a" stroke="#062b5f" stroke-width="1.5"/><text x="29" y="45" font-size="9" fill="#0e1b2e">101 Subestações (BDGD)</text>' +
      '<line x1="13" y1="63" x2="24" y2="63" stroke="#f59e0b" stroke-width="3" stroke-dasharray="3 2"/><text x="29" y="66" font-size="9" fill="#0e1b2e">Linhas AT 69 / 138 / 230 kV</text>' +
      '<circle cx="18" cy="84" r="4.5" fill="#1351b4"/><text x="29" y="87" font-size="9" fill="#0e1b2e">318 Alimentadores MT</text>'
    ),
    2: mapaBase(
      "C2 · Cenários & Reforços 2035",
      '<circle class="pulso" cx="156.9" cy="114.2" r="22" fill="#0b4ea2" opacity=".35"/>' +
      '<circle class="pulso pulso-2" cx="215" cy="215" r="20" fill="#f59e0b" opacity=".45"/>' +
      '<circle class="pulso" cx="84" cy="308" r="18" fill="#0c7d47" opacity=".4"/>' +
      '<path class="rede-anim" d="M156.9 114.2L215 215M156.9 114.2L119 196L84 308" fill="none" stroke="#1351b4" stroke-width="5" stroke-linecap="round"/>' +
      '<g fill="#f5be1a" stroke="#062b5f" stroke-width="3"><circle cx="156.9" cy="114.2" r="9"/><circle cx="215" cy="215" r="9"/><circle cx="84" cy="308" r="9"/></g>',
      '<circle cx="18" cy="42" r="4.5" fill="#f5be1a" stroke="#062b5f" stroke-width="1.5"/><text x="29" y="45" font-size="9" fill="#0e1b2e">44 SEs com reforço 2035</text>' +
      '<circle cx="18" cy="63" r="4.5" fill="#0b4ea2"/><text x="29" y="66" font-size="9" fill="#0e1b2e">Obras do PDD 2026–2035</text>' +
      '<circle cx="18" cy="84" r="4.5" fill="#0c7d47"/><text x="29" y="87" font-size="9" fill="#0e1b2e">Lacuna municipal (R$ mi)</text>'
    ),
    3: mapaBase(
      "C3 · Componente Social & IVEL",
      '<g opacity=".85">' +
      '<circle class="celula-anim" cx="152" cy="122" r="26" fill="#0c7d47"/>' +
      '<circle class="celula-anim" cx="122" cy="225" r="30" fill="#3a7bd5" style="animation-delay:.5s"/>' +
      '<circle class="celula-anim" cx="185" cy="265" r="24" fill="#f5be1a" style="animation-delay:1s"/>' +
      '<circle class="celula-anim" cx="72" cy="322" r="28" fill="#0b4ea2" style="animation-delay:1.4s"/>' +
      '</g>',
      '<circle cx="18" cy="42" r="4.5" fill="#0b4ea2"/><text x="29" y="45" font-size="9" fill="#0e1b2e">Índice IVEL por município</text>' +
      '<circle cx="18" cy="63" r="4.5" fill="#0c7d47"/><text x="29" y="66" font-size="9" fill="#0e1b2e">Tarifa Social (TSEE)</text>' +
      '<circle cx="18" cy="84" r="4.5" fill="#f5be1a"/><text x="29" y="87" font-size="9" fill="#0e1b2e">Luz para Todos (2023–25)</text>'
    ),
    4: mapaBase(
      "C4 · Ambiental & Triagem R1–R4",
      '<g fill="#0c7d47" opacity=".62">' +
      '<path class="celula-anim" d="M110 175l34-12 18 26-28 24-26-14z"/>' +
      '<path class="celula-anim" d="M178 240l36-8 14 28-24 22-30-12z" style="animation-delay:.7s"/>' +
      '<path class="celula-anim" d="M58 295l34-10 12 28-26 20-24-12z" style="animation-delay:1.2s"/>' +
      '</g>' +
      '<path class="rede-anim" d="M180 35C148 110 135 185 110 265S75 350 55 390" fill="none" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>',
      '<rect x="13" y="37" width="9" height="9" rx="2" fill="#0c7d47"/><text x="29" y="45" font-size="9" fill="#0e1b2e">Triagem R1–R4 e UCs</text>' +
      '<line x1="13" y1="63" x2="24" y2="63" stroke="#0284c7" stroke-width="3"/><text x="29" y="66" font-size="9" fill="#0e1b2e">Rios, APPs e Sub-bacias</text>' +
      '<rect x="13" y="79" width="9" height="9" rx="2" fill="#65a30d"/><text x="29" y="87" font-size="9" fill="#0e1b2e">Caatinga, Cerrado e TIs</text>'
    ),
    5: mapaBase(
      "C5 · Aptidão & Análise de Conexão",
      '<g stroke="#ffffff" stroke-width="1.2">' +
      '<rect class="celula-anim" x="122" y="140" width="24" height="24" fill="#0c7d47"/>' +
      '<rect class="celula-anim" x="146" y="140" width="24" height="24" fill="#16a34a" style="animation-delay:.3s"/>' +
      '<rect class="celula-anim" x="122" y="164" width="24" height="24" fill="#22c55e" style="animation-delay:.6s"/>' +
      '<rect class="celula-anim" x="146" y="164" width="24" height="24" fill="#f5be1a" style="animation-delay:.9s"/>' +
      '<rect class="celula-anim" x="72" y="290" width="24" height="24" fill="#0c7d47" style="animation-delay:.5s"/>' +
      '<rect class="celula-anim" x="96" y="290" width="24" height="24" fill="#22c55e" style="animation-delay:1s"/>' +
      '</g>' +
      '<path class="rota-anim" d="M134 152 Q165 182 184 235 T215 215" fill="none" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round"/>' +
      '<circle class="pulso" cx="134" cy="152" r="13" fill="#dc2626" opacity=".5"/>' +
      '<circle cx="134" cy="152" r="8" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>' +
      '<circle cx="215" cy="215" r="9" fill="#0b4ea2" stroke="#ffffff" stroke-width="3"/>',
      '<rect x="13" y="37" width="9" height="9" rx="2" fill="#0c7d47"/><text x="29" y="45" font-size="9" fill="#0e1b2e">Aptidão AHP (grade 1 km)</text>' +
      '<line x1="13" y1="63" x2="24" y2="63" stroke="#dc2626" stroke-width="3"/><text x="29" y="66" font-size="9" fill="#0e1b2e">Rota de menor custo (100 m)</text>' +
      '<circle cx="18" cy="84" r="4.5" fill="#dc2626"/><text x="29" y="87" font-size="9" fill="#0e1b2e">Ponto de conexão e obra/ERD</text>'
    )
  };

  var moduloAtual = 1;
  var modoAtual = "mapa";
  var tabs = document.querySelectorAll(".janela [role=tab]");
  var modoBtns = document.querySelectorAll(".modo-switch button");

  function renderJanela() {
    tabs.forEach(function (t) {
      t.setAttribute("aria-selected", t.dataset.p === String(moduloAtual) ? "true" : "false");
    });
    modoBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.modo === modoAtual ? "true" : "false");
    });
    var c = CADERNOS[moduloAtual - 1];
    var ehMapa = modoAtual === "mapa";
    document.querySelector(".janela .painel").classList.toggle("is-mapa", ehMapa);
    document.getElementById("jt").textContent = "Dashboard · " + dd(moduloAtual) + " · " + c.curto;
    document.getElementById("jf").innerHTML = c.tags.map(function (tg) {
      return "<span>" + esc(tg) + "</span>";
    }).join("");
    document.getElementById("jk").innerHTML = c.kpis.map(function (kp) {
      return "<div><small>" + esc(kp[0]) + "</small><b>" + esc(kp[1]) + "</b></div>";
    }).join("");
    var jg = document.getElementById("jg");
    jg.classList.toggle("is-mapa", ehMapa);
    jg.innerHTML = ehMapa ? GRAF_MAPA[moduloAtual] : GRAF_DASH[moduloAtual];
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      moduloAtual = +t.dataset.p;
      renderJanela();
    });
  });
  modoBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      modoAtual = b.dataset.modo;
      renderJanela();
    });
  });
  renderJanela();

  /* Menu mobile da barra institucional SEPLAN */
  var seplanBtn = document.getElementById("seplan-mobile-btn");
  var seplanDrop = document.getElementById("seplan-mobile-dropdown");
  if (seplanBtn && seplanDrop) {
    seplanBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var aberto = seplanDrop.classList.toggle("seplan-apps-bar__mobile-dropdown--active");
      seplanBtn.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!seplanBtn.contains(e.target) && !seplanDrop.contains(e.target)) {
        seplanDrop.classList.remove("seplan-apps-bar__mobile-dropdown--active");
        seplanBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Menu mobile do portal PEEPI */
  var menu = document.getElementById("menu-btn");
  var nav = document.getElementById("nav");
  if (menu && nav) {
    menu.addEventListener("click", function () {
      var aberto = nav.classList.toggle("aberto");
      menu.setAttribute("aria-expanded", aberto ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("aberto");
        menu.setAttribute("aria-expanded", "false");
      });
    });
  }

  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelector(".hero .cena").pauseAnimations();
    }
  } catch (e) {}
})();
