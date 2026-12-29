/* Verne Engineering — R35. Asistente FAQ local, sin cookies, APIs ni persistencia. */
(() => {
  "use strict";
  const locales = {
  "es": {
    "title": "Asistente Verne",
    "subtitle": "Información y consultas",
    "open": "Abrir asistente de Verne",
    "close": "Cerrar asistente",
    "greet": "Hola, soy el asistente de Verne Engineering. ¿En qué puedo ayudarte? Puedes escribir una pregunta o elegir un tema.",
    "faq": "Asistente de respuestas frecuentes",
    "input": "Escribe tu consulta…",
    "send": "Enviar",
    "privacy": "Las consultas se procesan solo en tu navegador. No se guardan ni se envían automáticamente. Evita compartir información confidencial.",
    "fallback": "No tengo una respuesta específica para esa consulta. Puedo orientarte sobre nuestras áreas de servicio o ayudarte a contactar directamente con Verne Engineering.",
    "thanks": "¡De nada! Si tienes otra consulta, estoy aquí para orientarte.",
    "hello": "¡Hola! ¿Te interesa conocer nuestros servicios, solicitar un presupuesto o contactar con Verne?",
    "labels": {
      "services": "Servicios",
      "mechanical": "Diseño mecánico",
      "analysis": "Análisis y CFD",
      "automation": "Automatización",
      "quote": "Solicitar presupuesto",
      "contact": "Contactar",
      "development": "Diseño y desarrollo",
      "industrial": "Diseño industrial",
      "certification": "Certificación",
      "license": "Licencias de actividad",
      "engineering": "Ingeniería",
      "timing": "Plazos",
      "location": "Ubicación"
    },
    "answers": {
      "services": "Verne Engineering ofrece ingeniería, licencias de actividad, certificación, diseño y desarrollo, diseño mecánico e industrial, análisis computacional y automatización. ¿Sobre qué área quieres saber más?",
      "mechanical": "Desarrollamos componentes, conjuntos y mecanismos industriales, desde el concepto hasta el diseño CAD y la validación técnica. También trabajamos en mecanismos y resortes, considerando las normas técnicas aplicables.",
      "analysis": "El análisis computacional incluye análisis estructural y dinámica de fluidos (CFD). El alcance se define según el modelo, las cargas, las condiciones de operación y los objetivos de diseño.",
      "automation": "Desarrollamos herramientas y aplicaciones a medida para automatizar tareas repetitivas, gestionar datos técnicos y optimizar flujos de trabajo.",
      "quote": "Para valorar un presupuesto necesitamos conocer el objetivo del proyecto, los requisitos, los plazos y los entregables esperados. Escríbenos y estudiaremos tu consulta de forma personalizada.",
      "contact": "Puedes contactar directamente con Verne Engineering por correo electrónico: engineering@verne.cat. Te atenderemos personalmente para valorar tu proyecto.",
      "development": "Trabajamos en el desarrollo de producto, prototipos a escala, validación del concepto y diseño de experimentos. El alcance se define según las necesidades del proyecto.",
      "industrial": "El diseño industrial abarca definición de producto, concepto, viabilidad y ergonomía, teniendo en cuenta sus requisitos funcionales.",
      "certification": "Ofrecemos asesoramiento en certificación relacionada con automóviles, instalaciones industriales, maquinaria y gestión aeronáutica. Consulta el alcance concreto de tu proyecto.",
      "license": "Ofrecemos gestión técnica de licencias de actividad para locales, naves industriales e instalaciones. El alcance depende del tipo de actividad y los requisitos aplicables.",
      "engineering": "Ofrecemos servicios de ingeniería en tecnología de materiales, ensayos y mediciones, pruebas de campo y tecnología industrial.",
      "timing": "Los plazos dependen del alcance y de la documentación disponible. Cuéntanos qué necesitas y cuál es tu fecha objetivo para que podamos valorar la viabilidad.",
      "location": "Puedes consultarnos por correo electrónico para valorar el lugar y el alcance de tu proyecto."
    },
    "more": "Más información",
    "email": "Escribir a Verne",
    "subject": "Consulta desde verne.cat",
    "intro": "Hola, quisiera consultar un proyecto de ingeniería.",
    "contactPath": "/contactos.html",
    "servicePaths": {
      "mechanical": "/diseno-mecanico.html",
      "analysis": "/analisis-estructural-cfd.html",
      "automation": "/automatizacion-software.html"
    }
  },
  "ca": {
    "title": "Assistent Verne",
    "subtitle": "Informació i consultes",
    "open": "Obrir l’assistent de Verne",
    "close": "Tancar l’assistent",
    "greet": "Hola, soc l’assistent de Verne Engineering. En què et puc ajudar? Pots escriure una pregunta o triar un tema.",
    "faq": "Assistent de preguntes freqüents",
    "input": "Escriu la teva consulta…",
    "send": "Envia",
    "privacy": "Les consultes es processen només al teu navegador. No es desen ni s’envien automàticament. Evita compartir informació confidencial.",
    "fallback": "No tinc una resposta específica per a aquesta consulta. Et puc orientar sobre les nostres àrees de servei o ajudar-te a contactar directament amb Verne Engineering.",
    "thanks": "De res! Si tens una altra consulta, et puc orientar.",
    "hello": "Hola! T’interessa conèixer els nostres serveis, sol·licitar un pressupost o contactar amb Verne?",
    "labels": {
      "services": "Serveis",
      "mechanical": "Disseny mecànic",
      "analysis": "Anàlisi i CFD",
      "automation": "Automatització",
      "quote": "Sol·licitar pressupost",
      "contact": "Contactar",
      "development": "Disseny i desenvolupament",
      "industrial": "Disseny industrial",
      "certification": "Certificació",
      "license": "Llicències d’activitat",
      "engineering": "Enginyeria",
      "timing": "Terminis",
      "location": "Ubicació"
    },
    "answers": {
      "services": "Verne Engineering ofereix enginyeria, llicències d’activitat, certificació, disseny i desenvolupament, disseny mecànic i industrial, anàlisi computacional i automatització. Sobre quina àrea vols saber-ne més?",
      "mechanical": "Desenvolupem components, conjunts i mecanismes industrials, del concepte al disseny CAD i la validació tècnica. També treballem amb mecanismes i molles, considerant les normes tècniques aplicables.",
      "analysis": "L’anàlisi computacional inclou anàlisi estructural i dinàmica de fluids (CFD). L’abast es defineix segons el model, les càrregues, les condicions d’operació i els objectius de disseny.",
      "automation": "Desenvolupem eines i aplicacions a mida per automatitzar tasques repetitives, gestionar dades tècniques i optimitzar fluxos de treball.",
      "quote": "Per valorar un pressupost necessitem conèixer l’objectiu del projecte, els requisits, els terminis i els lliurables esperats. Escriu-nos i estudiarem la teva consulta de manera personalitzada.",
      "contact": "Pots contactar directament amb Verne Engineering per correu electrònic: engineering@verne.cat. T’atendrem personalment per valorar el teu projecte.",
      "development": "Treballem en el desenvolupament de producte, prototips a escala, validació del concepte i disseny d’experiments. L’abast es defineix segons les necessitats del projecte.",
      "industrial": "El disseny industrial inclou definició de producte, concepte, viabilitat i ergonomia, tenint en compte els requisits funcionals.",
      "certification": "Oferim assessorament en certificació relacionada amb automòbils, instal·lacions industrials, maquinària i gestió aeronàutica. Consulta l’abast concret del teu projecte.",
      "license": "Oferim gestió tècnica de llicències d’activitat per a locals, naus industrials i instal·lacions. L’abast depèn del tipus d’activitat i els requisits aplicables.",
      "engineering": "Oferim serveis d’enginyeria en tecnologia de materials, assaigs i mesures, proves de camp i tecnologia industrial.",
      "timing": "Els terminis depenen de l’abast i de la documentació disponible. Explica’ns què necessites i la teva data objectiu per valorar-ne la viabilitat.",
      "location": "Pots consultar-nos per correu electrònic per valorar el lloc i l’abast del teu projecte."
    },
    "more": "Més informació",
    "email": "Escriure a Verne",
    "subject": "Consulta des de verne.cat",
    "intro": "Hola, voldria consultar un projecte d’enginyeria.",
    "contactPath": "/ca/contacte.html",
    "servicePaths": {
      "mechanical": "/ca/disseny-mecanic.html",
      "analysis": "/ca/analisi-estructural-cfd.html",
      "automation": "/ca/automatitzacio-programari.html"
    }
  },
  "en": {
    "title": "Verne Assistant",
    "subtitle": "Information and enquiries",
    "open": "Open the Verne assistant",
    "close": "Close assistant",
    "greet": "Hello, I’m the Verne Engineering assistant. How can I help? Write a question or choose a topic.",
    "faq": "Frequently asked questions assistant",
    "input": "Type your enquiry…",
    "send": "Send",
    "privacy": "Enquiries are processed only in your browser. They are not stored or sent automatically. Please avoid sharing confidential information.",
    "fallback": "I don’t have a specific answer to that question. I can guide you through our service areas or help you contact Verne Engineering directly.",
    "thanks": "You’re welcome! I’m here if you have another question.",
    "hello": "Hello! Would you like to learn about our services, request a quote or contact Verne?",
    "labels": {
      "services": "Services",
      "mechanical": "Mechanical design",
      "analysis": "Analysis and CFD",
      "automation": "Automation",
      "quote": "Request a quote",
      "contact": "Contact",
      "development": "Design and development",
      "industrial": "Industrial design",
      "certification": "Certification",
      "license": "Operating permits",
      "engineering": "Engineering",
      "timing": "Lead times",
      "location": "Location"
    },
    "answers": {
      "services": "Verne Engineering offers engineering, operating permits, certification, design and development, mechanical and industrial design, computational analysis and automation. Which area would you like to explore?",
      "mechanical": "We develop industrial components, assemblies and mechanisms from concept through CAD design and technical validation. We also work with mechanisms and springs, considering applicable technical standards.",
      "analysis": "Computational analysis includes structural analysis and computational fluid dynamics (CFD). The scope depends on the model, loads, operating conditions and design objectives.",
      "automation": "We develop custom tools and applications to automate repetitive tasks, manage technical data and optimise workflows.",
      "quote": "To assess a quote, we need to understand the project goal, requirements, timetable and expected deliverables. Email us and we can review your enquiry individually.",
      "contact": "You can contact Verne Engineering directly by email at engineering@verne.cat. We can review your project with you personally.",
      "development": "We work on product development, scale prototypes, concept validation and design of experiments. The scope is tailored to the project's needs.",
      "industrial": "Industrial design covers product definition, concept, feasibility and ergonomics, taking functional requirements into account.",
      "certification": "We offer certification advice for automotive, industrial installations, machinery and aeronautical management. Contact us about your particular project.",
      "license": "We offer technical support for operating permits for premises, industrial buildings and facilities. The scope depends on the activity and applicable requirements.",
      "engineering": "We offer engineering services in materials technology, testing and measurements, field tests and industrial technology.",
      "timing": "Lead times depend on the scope and available documentation. Tell us what you need and your target date so we can assess feasibility.",
      "location": "Please contact us by email to discuss the location and scope of your project."
    },
    "more": "More information",
    "email": "Email Verne",
    "subject": "Enquiry from verne.cat",
    "intro": "Hello, I would like to discuss an engineering project.",
    "contactPath": "/en/contact.html",
    "servicePaths": {
      "mechanical": "/en/mechanical-design.html",
      "analysis": "/en/structural-analysis-cfd.html",
      "automation": "/en/automation-software.html"
    }
  }
};
  const lang = typeof document === "undefined" ? "es" : document.documentElement.lang.toLowerCase().split("-")[0];
  const c = locales[lang] || locales.es;
  const normalize = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
  const patterns = {
    quote: /\b(presupuesto|pressupost|preu|precio|coste|costo|cost|price|quote|quotation|pricing|tarifa|cuanto cuesta|quant costa|how much|oferta|budget)\b/,
    contact: /\b(contacto|contacte|contactar|contact|email|correo|correu|telefono|telefon|phone|mail|escribir|escriure|humano|persona|human|whatsapp)\b/,
    analysis: /\b(cfd|fem|fea|fluido|fluidos|fluids|fluids? dynamics|fluids? flow|estructural|structural|tensiones|deformaciones|simulacion|simulacio|simulation|computacional|computational|calculo|calcul)\b/,
    automation: /\b(automatizacion|automatitzacio|automation|automate|automatizar|automatitzar|software|programari|programacion|programacio|programming|aplicaciones|aplicacions|applications|scripts?|python|macro[s]?|digitalizacion|digitalitzacio)\b/,
    mechanical: /\b(mecanico|mecanica|mecanic|mecanica|mechanical|mecanismo[s]?|mecanisme[s]?|mechanism[s]?|resorte[s]?|muelle[s]?|molla[s]?|spring[s]?|cad|catia|ecss|ensamblaje|assemblies|assembly)\b/,
    industrial: /\b(diseno industrial|disseny industrial|industrial design|ergonomia|ergonomics|viabilidad|viabilitat|feasibility)\b/,
    development: /\b(prototipo[s]?|prototip[s]?|prototype[s]?|desarrollo|desenvolupament|development|validacion|validacio|validation|product design|producto|producte)\b/,
    certification: /\b(certificacion|certificacio|certification|certificado[s]?|certificat[s]?|certificate[s]?|homologacion|homologacio|homologation)\b/,
    license: /\b(licencia[s]?|llicencia|llicencies|licence[s]?|license[s]?|permiso[s]?|permis[s]?|permit[s]?|nave[s]?|naus|premises)\b/,
    engineering: /\b(materiale[s]?|materials?|ensayo[s]?|assaig[s]?|medicion|mesures|testing|measurement[s]?|field test[s]?|pruebas de campo|proves de camp)\b/,
    timing: /\b(plazo[s]?|termini[s]?|deadline[s]?|lead time[s]?|timing|duracion|duracio|duration|tarda[r]?|tiempo|temps|how long)\b/,
    location: /\b(donde|ubicacion|ubicacio|localizacion|localitzacio|location|where|address|direccion|adreca)\b/,
    services: /\b(servicio[s]?|servei[s]?|service[s]?|ingenieria|enginyeria|engineering|que haceis|que feu|what do you do|diseno|disseny|design)\b/
  };
  function classify(text) {
    const s = normalize(text);
    if (!s) return [];
    const specific = Object.keys(patterns).filter(key => key !== "services" && patterns[key].test(s));
    if (specific.length) return specific.slice(0,3);
    if (patterns.services.test(s)) return ["services"];
    if (/^(muchas |moltes |many )?(gracias|gracies|thanks|thank you)( .*)?$/.test(s)) return ["thanks"];
    if (/^(hola|hello|hi|hey|buenos dias|buenas tardes|bon dia|bona tarda|good morning|good afternoon)( .*)?$/.test(s)) return ["hello"];
    return [];
  }
  /* Exponer solo el clasificador a una prueba Node, sin alterar el navegador. */
  if (typeof module !== "undefined" && module.exports) { module.exports={classify,locales}; return; }
  if (document.getElementById("verne-chatbot")) return;
  const el = (tag, cls, value) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value) node.textContent = value;
    return node;
  };
  const link = (href,label) => {
    const a=el("a","vc-action",label);
    a.href=href;
    return a;
  };
  const email = "mailto:engineering@verne.cat?subject="+encodeURIComponent(c.subject)+"&body="+encodeURIComponent(c.intro);
  const root=el("div","vc-root"); root.id="verne-chatbot";
  const toggle=el("button","vc-toggle"); toggle.type="button";
  toggle.setAttribute("aria-label",c.open); toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls","vc-panel");
  toggle.title=c.open;
  toggle.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.6 0-3.1-.44-4.4-1.2L3.5 20l1.2-4A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" stroke-width="2.6"/></svg>';
  const panel=el("section","vc-panel");panel.id="vc-panel";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-labelledby","vc-title");panel.setAttribute("aria-describedby","vc-subtitle");
  const head=el("div","vc-head");
  const badge=el("span","vc-brand");badge.setAttribute("aria-hidden","true");
  const logo=el("img");logo.src="/verne-simbolo-transparente.png";logo.alt="";logo.width=32;logo.height=32;logo.decoding="async";badge.append(logo);
  const name=el("div","vc-heading");
  const title=el("h2","vc-title",c.title);title.id="vc-title";title.tabIndex=-1;
  const subtitle=el("p","vc-subtitle",c.faq);subtitle.id="vc-subtitle";name.append(title,subtitle);
  const close=el("button","vc-close","×");close.type="button";close.setAttribute("aria-label",c.close);
  head.append(badge,name,close);
  const log=el("div","vc-log");log.setAttribute("role","log");log.setAttribute("aria-live","polite");log.setAttribute("aria-relevant","additions text");log.tabIndex=0;
  const chips=el("div","vc-chips");
  const initial=["services","mechanical","analysis","automation","quote","contact"];
  const expanded=["engineering","license","certification","development","mechanical","industrial","analysis","automation"];
  function displayChips(keys) {
    chips.replaceChildren();
    for(const key of keys){
      const button=el("button","vc-chip",c.labels[key]);button.type="button";
      button.addEventListener("click",()=>{answer(c.labels[key],[key]);log.focus({preventScroll:true});});
      chips.append(button);
    }
  }
  function bubble(text,kind,actions=[]) {
    const message=el("div","vc-message vc-"+kind);
    message.append(el("p","vc-text",text));
    if(actions.length){const nav=el("div","vc-links");nav.append(...actions);message.append(nav);}
    log.append(message);log.scrollTop=log.scrollHeight;
  }
  function actionsFor(key){
    const actions=[];
    if(c.servicePaths[key]) actions.push(link(c.servicePaths[key],c.more));
    if(["quote","contact","timing","location","fallback"].includes(key)){
      actions.push(link(email,c.email));actions.push(link(c.contactPath,c.labels.contact));
    }
    return actions;
  }
  function answer(text,keys) {
    bubble(text,"user");
    const chosen=keys.length?keys:["fallback"];
    for(const key of chosen){
      bubble(c.answers[key]||c[key]||c.fallback,"bot",actionsFor(key));
    }
    displayChips(chosen.includes("services")?[...expanded,"quote","contact"]:initial);
    log.scrollTop=log.scrollHeight;
  }
  const form=el("form","vc-form");
  const input=el("input","vc-input");
  input.type="text";input.maxLength=280;input.placeholder=c.input;input.autocomplete="off";input.setAttribute("aria-label",c.input);input.setAttribute("enterkeyhint","send");
  const send=el("button","vc-send",c.send);send.type="submit";
  form.append(input,send);
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const text=input.value.trim();if(!text)return;
    input.value="";answer(text,classify(text));input.focus({preventScroll:true});
  });
  const privacy=el("p","vc-privacy",c.privacy);
  panel.append(head,log,chips,form,privacy);
  root.append(panel,toggle);document.body.append(root);
  bubble(c.greet,"bot");displayChips(initial);
  function openPanel(){
    panel.hidden=false;toggle.setAttribute("aria-expanded","true");
    toggle.setAttribute("aria-label",c.close);toggle.title=c.close;
    title.focus({preventScroll:true});log.scrollTop=log.scrollHeight;
  }
  function closePanel(){
    panel.hidden=true;toggle.setAttribute("aria-expanded","false");
    toggle.setAttribute("aria-label",c.open);toggle.title=c.open;toggle.focus({preventScroll:true});
  }
  toggle.addEventListener("click",()=>panel.hidden?openPanel():closePanel());
  close.addEventListener("click",closePanel);
  root.addEventListener("keydown",event=>{if(event.key==="Escape"&&!panel.hidden){event.preventDefault();closePanel();}});
})();
