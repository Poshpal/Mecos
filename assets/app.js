/* ============================================================
   Lumen Estudio — funcionalidad de la página
   La estructura vive en index.html y los estilos en styles.css.
   ============================================================ */
/* ================================================================
   ✏️  EDITA AQUÍ TODO EL CONTENIDO DE LA PÁGINA
   Cambia textos, precios, fotos y datos de contacto en este
   objeto CONFIG; el resto de la página se actualiza solo.
   Las imágenes viven en la carpeta assets/.
   ================================================================ */
var CONFIG = {
  brand: "LUMEN",                 // nombre corto (logo)
  brandSub: "Foto & Film",
  brandName: "Lumen Estudio",     // nombre completo
  phone: "+52 55 0000 0000",      // ← tu WhatsApp real
  email: "hola@tuestudio.mx",     // ← tu correo real
  coverage: "Tu ciudad y alrededores",

  marquee: ["Bodas","XV años","Cumpleaños","Bautizos","Aniversarios","Eventos corporativos","Graduaciones"],

  services: [
    { title:"Bodas", img:"assets/boda.jpg",
      alt:"Pareja de novios posando de noche entre luces de bengala",
      text:"Desde los preparativos hasta el último baile: ceremonia, retratos de pareja y fiesta, con un estilo editorial y natural.",
      tags:["Foto + video","Sesión de pareja","Álbum impreso"] },
    { title:"XV años", img:"assets/xv.jpg",
      alt:"Quinceañera con vestido dorado posando junto a su pastel",
      text:"Sesión previa, vals, brindis y fiesta. Retratos que hacen justicia al vestido y a meses de preparación.",
      tags:["Sesión previa","Vals y fiesta","Video resumen"] },
    { title:"Cumpleaños y celebraciones", img:"assets/cumple.jpg",
      alt:"Grupo de amigos celebrando un cumpleaños entre confeti y pastel",
      text:"Cumpleaños, aniversarios, bautizos y reuniones familiares con cobertura ágil y entregas rápidas para compartir.",
      tags:["Cobertura por horas","Entrega exprés","Galería para invitados"] },
    { title:"Eventos sociales y corporativos", img:"assets/corporativo.webp",
      alt:"Invitados conviviendo en la recepción de un evento corporativo",
      text:"Galas, lanzamientos y eventos de empresa con imagen profesional lista para prensa y redes sociales.",
      tags:["Foto editorial","Video para redes","Entrega el mismo día"] }
  ],

  split: {
    foto: { title:"Fotografía que cuenta sin posar",
      img:"assets/foto.webp",
      alt:"Fotógrafa retratando a una pareja de novios al atardecer",
      text:"Trabajamos como invitados discretos: anticipamos el abrazo, la lágrima y la carcajada antes de que sucedan, y dirigimos solo cuando hace falta el retrato perfecto.",
      points:["Galería digital privada en alta resolución","Edición de color con estilo propio y consistente","Selección de favoritas lista para imprimir","Respaldo de tu material por 12 meses"] },
    film: { title:"Video con sonido y emoción reales",
      img:"assets/video.webp",
      alt:"Videógrafo grabando a una pareja de novios con estabilizador",
      text:"Votos, brindis y risas con audio limpio, montados en una película breve que querrás ver cada aniversario — y un resumen vertical para tus redes.",
      points:["Película principal de 3 a 5 minutos","Resumen vertical para Instagram y TikTok","Audio profesional de votos y discursos","Opción de grabación completa de ceremonia"] }
  },

  galleryFilters: [
    { id:"todos", label:"Todos" },
    { id:"bodas", label:"Bodas" },
    { id:"celebraciones", label:"Celebraciones" },
    { id:"detras", label:"Detrás de cámaras" }
  ],
  gallery: [
    { img:"assets/hero.jpg", cat:"bodas", size:"wide", title:"Salida entre bengalas",
      alt:"Pareja recién casada abrazándose entre luces de bengala" },
    { img:"assets/xv.jpg", cat:"celebraciones", size:"tall", title:"XV años en dorado",
      alt:"Quinceañera con vestido dorado junto a su pastel" },
    { img:"assets/video.webp", cat:"detras", size:"", title:"Filmando la ceremonia",
      alt:"Videógrafo grabando a una pareja con estabilizador" },
    { img:"assets/cumple.jpg", cat:"celebraciones", size:"wide", title:"Confeti y pastel",
      alt:"Amigos celebrando un cumpleaños entre confeti" },
    { img:"assets/boda.jpg", cat:"bodas", size:"tall", title:"Retrato de novios",
      alt:"Pareja de novios posando de noche entre bengalas" },
    { img:"assets/foto.webp", cat:"detras", size:"", title:"Sesión al atardecer",
      alt:"Fotógrafa retratando a una pareja al atardecer" },
    { img:"assets/gala.jpg", cat:"celebraciones", size:"tall", title:"Noche de gala",
      alt:"Invitados conviviendo en una recepción de gala" },
    { img:"assets/corporativo.webp", cat:"celebraciones", size:"wide", title:"Recepción corporativa",
      alt:"Invitados en la recepción de un evento corporativo" },
    { img:"assets/gala2.webp", cat:"bodas", size:"", title:"Brindis entre amigos",
      alt:"Grupo de invitados riendo durante un brindis" }
  ],

  packages: [
    { name:"Esencial", featured:false,
      for:"Cumpleaños y celebraciones íntimas",
      price:"Precio por definir", priceNote:"cotización según fecha y ciudad",
      features:["Hasta 4 horas de cobertura","1 fotógrafo o 1 videógrafo","Galería digital privada","Entrega en 7 días"] },
    { name:"Signature", featured:true, tag:"El favorito",
      for:"Bodas y XV años completos",
      price:"Precio por definir", priceNote:"cotización según fecha y ciudad",
      features:["Hasta 8 horas de cobertura","Foto + video, equipo de 3","Sesión previa o de pareja","Película resumen + galería","Entrega en 15 días"] },
    { name:"Cinema", featured:false,
      for:"Eventos grandes, sin perder nada",
      price:"Precio por definir", priceNote:"cotización según fecha y ciudad",
      features:["Cobertura de día completo","Foto + video, equipo de 4","Dron y segunda cámara de video","Álbum impreso premium","Entrega prioritaria"] }
  ],

  steps: [
    { title:"Platicamos", text:"Una llamada breve para conocer tu evento, tu estilo y lo que no puede faltar." },
    { title:"Apartas tu fecha", text:"Firmamos contrato y con un anticipo tu fecha queda bloqueada solo para ti." },
    { title:"Celebras", text:"Llegamos antes, cubrimos todo con discreción y tú solo disfrutas el día." },
    { title:"Revives", text:"Recibes tu galería y película en una liga privada, listas para compartir." }
  ],

  eventTypes: ["Boda","XV años","Cumpleaños","Bautizo / primera comunión","Aniversario","Evento corporativo","Otro"],

  faq: [
    { q:"¿Con cuánta anticipación debo apartar mi fecha?",
      a:"Para bodas y XV años recomendamos de 6 a 12 meses, sobre todo en temporada alta (noviembre a febrero y mayo). Para cumpleaños y eventos corporativos solemos tener disponibilidad con pocas semanas." },
    { q:"¿Puedo contratar solo foto o solo video?",
      a:"Sí. Cada servicio funciona por separado, pero al contratar ambos con el mismo equipo el estilo queda consistente y nadie aparece en la toma del otro." },
    { q:"¿Cómo y cuándo recibo mi material?",
      a:"En una galería digital privada que puedes compartir con tus invitados. Los tiempos de entrega dependen del paquete: de 7 a 15 días para foto y de 3 a 4 semanas para la película." },
    { q:"¿Viajan a otros destinos?",
      a:"Sí, cubrimos eventos fuera de la ciudad; solo se suman viáticos de traslado y hospedaje cuando aplica. Cuéntanos el destino en el formulario y lo incluimos en la cotización." },
    { q:"¿Qué pasa si cambia la fecha de mi evento?",
      a:"Puedes reagendar una vez sin costo avisando con al menos 30 días, sujeto a disponibilidad. Todo queda por escrito en el contrato." }
  ]
};

/* ================= render (no necesitas tocar esto) ================= */
(function(){
  "use strict";
  var $ = function(s,c){ return (c||document).querySelector(s); };
  var esc = function(s){ return String(s).replace(/[&<>"']/g,function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };

  document.querySelectorAll("[data-bind]").forEach(function(el){
    var k = el.getAttribute("data-bind");
    if (CONFIG[k]) el.textContent = CONFIG[k];
  });
  $("#year").textContent = new Date().getFullYear();

  /* marquesina */
  var seq = CONFIG.marquee.map(function(w){ return "<span>"+esc(w)+"</span><span><i>✦</i></span>"; }).join("");
  $("#marquee").innerHTML = seq + seq;

  /* servicios */
  $("#services").innerHTML = CONFIG.services.map(function(s,i){
    return '<a class="service" href="#cotizar" data-service="'+esc(s.title)+'">' +
      '<img src="'+esc(s.img)+'" alt="'+esc(s.alt)+'" loading="lazy">' +
      '<div class="service-body"><span class="service-num">0'+(i+1)+'</span>' +
      "<h3>"+esc(s.title)+"</h3><p>"+esc(s.text)+"</p><ul>" +
      s.tags.map(function(t){ return "<li>"+esc(t)+"</li>"; }).join("") +
      "</ul></div></a>";
  }).join("");

  /* foto / film */
  var panel = $("#panel-split");
  function renderSplit(key){
    var d = CONFIG.split[key];
    panel.innerHTML =
      '<div class="split-media"><img src="'+esc(d.img)+'" alt="'+esc(d.alt)+'"></div>' +
      '<div class="split-copy"><h3>'+esc(d.title)+"</h3><p>"+esc(d.text)+"</p><ul>" +
      d.points.map(function(p){ return "<li>"+esc(p)+"</li>"; }).join("") +
      "</ul></div>";
  }
  renderSplit("foto");
  var tabs = [$("#tab-foto"), $("#tab-film")];
  function selectTab(tab){
    tabs.forEach(function(t){
      var on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", tab.id);
    renderSplit(tab.id === "tab-foto" ? "foto" : "film");
  }
  tabs.forEach(function(t,i){
    t.addEventListener("click", function(){ selectTab(t); });
    t.addEventListener("keydown", function(e){
      if (e.key === "ArrowRight" || e.key === "ArrowLeft"){
        var n = tabs[(i+1)%tabs.length]; selectTab(n); n.focus();
      }
    });
  });

  /* portafolio + filtros */
  var galleryEl = $("#gallery");
  galleryEl.innerHTML = CONFIG.gallery.map(function(g,i){
    return '<button type="button" class="shot '+esc(g.size)+'" data-cat="'+esc(g.cat)+'" data-i="'+i+'" aria-label="Ampliar: '+esc(g.title)+'">' +
      '<img src="'+esc(g.img)+'" alt="'+esc(g.alt)+'" loading="lazy">' +
      "<figcaption>"+esc(g.title)+"</figcaption></button>";
  }).join("");
  $("#filters").innerHTML = CONFIG.galleryFilters.map(function(f,i){
    return '<button type="button" data-filter="'+esc(f.id)+'" aria-pressed="'+(i===0)+'">'+esc(f.label)+"</button>";
  }).join("");
  $("#filters").addEventListener("click", function(e){
    var btn = e.target.closest("button[data-filter]"); if(!btn) return;
    this.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b===btn); });
    var f = btn.getAttribute("data-filter");
    galleryEl.querySelectorAll(".shot").forEach(function(s){
      s.hidden = !(f === "todos" || s.getAttribute("data-cat") === f);
    });
  });

  /* lightbox */
  var lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap"), current = 0;
  function visibleShots(){
    return Array.prototype.filter.call(galleryEl.querySelectorAll(".shot"), function(s){ return !s.hidden; });
  }
  function showShot(shot){
    var g = CONFIG.gallery[+shot.getAttribute("data-i")];
    lbImg.src = g.img; lbImg.alt = g.alt; lbCap.textContent = g.title;
    current = visibleShots().indexOf(shot);
  }
  galleryEl.addEventListener("click", function(e){
    var shot = e.target.closest(".shot"); if(!shot) return;
    showShot(shot);
    if (lb.showModal) lb.showModal(); else lb.setAttribute("open","");
  });
  function step(d){
    var v = visibleShots(); if(!v.length) return;
    showShot(v[(current + d + v.length) % v.length]);
  }
  $("#lbPrev").addEventListener("click", function(){ step(-1); });
  $("#lbNext").addEventListener("click", function(){ step(1); });
  $("#lbClose").addEventListener("click", function(){ lb.close(); });
  lb.addEventListener("click", function(e){ if(e.target === lb) lb.close(); });
  lb.addEventListener("keydown", function(e){
    if(e.key === "ArrowLeft") step(-1);
    if(e.key === "ArrowRight") step(1);
  });

  /* paquetes */
  $("#packages").innerHTML = CONFIG.packages.map(function(p){
    return '<article class="pack'+(p.featured ? " featured" : "")+'">' +
      (p.tag ? '<span class="pack-tag">'+esc(p.tag)+"</span>" : "") +
      "<h3>"+esc(p.name)+'</h3><p class="pack-for">'+esc(p.for)+"</p>" +
      '<div class="pack-price">'+esc(p.price)+"<small>"+esc(p.priceNote)+"</small></div><ul>" +
      p.features.map(function(f){ return "<li>"+esc(f)+"</li>"; }).join("") +
      '</ul><a class="btn '+(p.featured ? "btn-gold" : "btn-ghost")+'" href="#cotizar" data-pack="'+esc(p.name)+'">Cotizar '+esc(p.name)+"</a></article>";
  }).join("");

  /* proceso */
  $("#steps").innerHTML = CONFIG.steps.map(function(s,i){
    return '<div class="step reveal"><div class="step-num">'+(i+1)+".</div><h3>"+esc(s.title)+"</h3><p>"+esc(s.text)+"</p></div>";
  }).join("");

  /* faq */
  $("#faqList").innerHTML = CONFIG.faq.map(function(f){
    return "<details><summary>"+esc(f.q)+"</summary><p>"+esc(f.a)+"</p></details>";
  }).join("");

  /* formulario */
  var typeSel = $("#f-type"), packSel = $("#f-pack");
  typeSel.innerHTML = CONFIG.eventTypes.map(function(t){ return "<option>"+esc(t)+"</option>"; }).join("");
  packSel.innerHTML = '<option value="">Aún no lo sé, quiero recomendación</option>' +
    CONFIG.packages.map(function(p){ return "<option>"+esc(p.name)+"</option>"; }).join("");

  document.addEventListener("click", function(e){
    var a = e.target.closest("[data-pack],[data-service]"); if(!a) return;
    if (a.hasAttribute("data-pack")) packSel.value = a.getAttribute("data-pack");
    if (a.hasAttribute("data-service")){
      var t = a.getAttribute("data-service");
      for (var i=0;i<typeSel.options.length;i++){
        if (t.indexOf(typeSel.options[i].text.split(" ")[0]) === 0){ typeSel.selectedIndex = i; break; }
      }
    }
  });

  var summary = $("#summary"), summaryText = $("#summaryText"), hint = $("#formHint");
  $("#quoteForm").addEventListener("submit", function(e){
    e.preventDefault();
    var name = $("#f-name").value.trim();
    if (!name){
      hint.textContent = "Escribe tu nombre para generar el mensaje.";
      $("#f-name").focus(); return;
    }
    var dateVal = $("#f-date").value;
    var dateTxt = "por definir";
    if (dateVal){
      var d = new Date(dateVal + "T12:00:00");
      dateTxt = d.toLocaleDateString("es-MX",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
    }
    var lines = [
      "Hola " + CONFIG.brandName + ", soy " + name + ".",
      "Quiero cotizar " + typeSel.value.toLowerCase() + " para el " + dateTxt + ".",
      "Lugar: " + ($("#f-city").value.trim() || "por definir") + ".",
      "Paquete de interés: " + (packSel.value || "quiero recomendación") + "."
    ];
    var msg = $("#f-msg").value.trim();
    if (msg) lines.push("Detalles: " + msg);
    lines.push("¿Tienen disponibilidad? ¡Gracias!");
    var message = lines.join("\n");
    summaryText.textContent = message;
    var waBtn = $("#waBtn");
    var digits = String(CONFIG.phone || "").replace(/\D/g, "");
    if (digits.length >= 10 && !/0{4,}/.test(digits)) {
      waBtn.href = "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
      waBtn.removeAttribute("aria-disabled");
      waBtn.textContent = "Enviar por WhatsApp";
      hint.textContent = "Revisa el mensaje y envíalo directo por WhatsApp, o cópialo si prefieres.";
    } else {
      waBtn.href = "#";
      waBtn.setAttribute("aria-disabled", "true");
      waBtn.textContent = "WhatsApp: falta el número real";
      hint.textContent = "El botón de WhatsApp se activará solo cuando pongas el número real en CONFIG.phone; mientras tanto puedes copiar el mensaje.";
    }
    summary.classList.add("show");
    summary.scrollIntoView({behavior:"smooth", block:"nearest"});
  });
  $("#copyBtn").addEventListener("click", function(){
    var btn = this, text = summaryText.textContent;
    function done(){ btn.textContent = "¡Copiado!"; setTimeout(function(){ btn.textContent = "Copiar mensaje"; }, 2200); }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(done, function(){ fallback(); });
    } else fallback();
    function fallback(){
      var ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch(err){}
      ta.remove();
    }
  });

  /* navegación */
  var nav = $("#nav"), menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  function onScroll(){ nav.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  menuBtn.addEventListener("click", function(){
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    if (open) nav.classList.add("scrolled");
  });
  navLinks.addEventListener("click", function(e){
    if (e.target.closest("a")){
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded","false");
    }
  });

  /* reveal al hacer scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold:.12});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }
})();
