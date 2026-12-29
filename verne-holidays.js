/* Verne Engineering — felicitación temporal R37. No se usan cookies. */
(() => {
  "use strict";
  const end = Date.parse("2027-01-06T23:00:00Z");
  const start = Date.parse("2026-12-29T00:00:00Z");
  const active = (now) => now >= start && now < end;
  const texts = {
    es: {greeting:"¡Felices fiestas!",wish:"y feliz año nuevo",message:"Que 2027 llegue lleno de nuevos proyectos, ideas y oportunidades.",close:"Cerrar felicitación"},
    ca: {greeting:"Bones festes!",wish:"i feliç any nou",message:"Que el 2027 arribi ple de nous projectes, idees i oportunitats.",close:"Tancar la felicitació"},
    en: {greeting:"Happy holidays!",wish:"and a happy new year",message:"May 2027 bring new projects, ideas and opportunities.",close:"Close holiday greeting"}
  };
  if(typeof module!=="undefined"&&module.exports){module.exports={active,texts};return;}
  if(!active(Date.now())||document.getElementById("verne-holiday-2027"))return;
  const key="verne-holiday-2027-r37-dismissed";
  try{if(localStorage.getItem(key)==="1")return;}catch(_){}
  const language=document.documentElement.lang.toLowerCase().split("-")[0];
  const c=texts[language]||texts.es;

  const el=(tag,cls,value)=>{
    const x=document.createElement(tag);if(cls)x.className=cls;if(value)x.textContent=value;return x;
  };
  const dialog=el("dialog","vh-dialog");dialog.id="verne-holiday-2027";
  dialog.setAttribute("aria-labelledby","vh-greeting");dialog.setAttribute("aria-describedby","vh-copy");
  const card=el("div","vh-card");
  const close=el("button","vh-close","×");close.type="button";close.setAttribute("aria-label",c.close);close.setAttribute("autofocus","");
  const mark=el("div","vh-brand");
  const logo=el("img","vh-logo");logo.src="/logo-verne.png";logo.alt="Verne Engineering";logo.width=90;logo.height=55;
  const brand=el("span","brand-subtitle");brand.setAttribute("aria-label","ENGINEERING");
  brand.append(el("span","brand-engineer","ENGINEER"),el("span","brand-ing","ING"));mark.append(logo,brand);
  const decoration=el("div","vh-graphic");decoration.setAttribute("aria-hidden","true");decoration.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" fill=\"none\" aria-hidden=\"true\">\n<defs>\n <radialGradient id=\"vh-bg\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ebece8\"/></radialGradient>\n <linearGradient id=\"vh-metal\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\" gradientUnits=\"objectBoundingBox\"><stop stop-color=\"#fff\"/><stop offset=\".34\" stop-color=\"#f8f9f8\"/><stop offset=\".68\" stop-color=\"#d8dfdf\"/><stop offset=\"1\" stop-color=\"#adb9bb\"/></linearGradient>\n <linearGradient id=\"vh-edge\" x2=\"0\" y2=\"1\"><stop stop-color=\"#b9c9cc\"/><stop offset=\"1\" stop-color=\"#7c9298\"/></linearGradient>\n <linearGradient id=\"vh-gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f6e5bb\"/><stop offset=\".35\" stop-color=\"#cba35b\"/><stop offset=\".57\" stop-color=\"#9d763f\"/><stop offset=\".8\" stop-color=\"#ead09b\"/><stop offset=\"1\" stop-color=\"#b68e4b\"/></linearGradient>\n <radialGradient id=\"vh-hole\"><stop stop-color=\"#526b74\"/><stop offset=\"1\" stop-color=\"#203d4b\"/></radialGradient>\n <filter id=\"vh-cast\" x=\"-35%\" y=\"-35%\" width=\"180%\" height=\"180%\"><feDropShadow dx=\"5\" dy=\"10\" stdDeviation=\"9\" flood-color=\"#213d49\" flood-opacity=\".23\"/></filter>\n <filter id=\"vh-soft-shadow\"><feGaussianBlur stdDeviation=\"8\"/></filter>\n <g id=\"vh-spoke\">\n   <path d=\"M197 174 L197 116 L177 95 L162 102 L152 93 L166 75 L181 69 L195 83 L195 49 L210 25 L225 49 L225 83 L239 69 L254 75 L268 93 L258 102 L243 95 L223 116 L223 174Z\" fill=\"#809497\" opacity=\".8\" transform=\"translate(2 5)\"/>\n   <path d=\"M197 174 L197 116 L177 95 L162 102 L152 93 L166 75 L181 69 L195 83 L195 49 L210 25 L225 49 L225 83 L239 69 L254 75 L268 93 L258 102 L243 95 L223 116 L223 174Z\" fill=\"url(#vh-metal)\" stroke=\"#fff\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/>\n   <path d=\"M210 155V49M210 131L177 83M210 131L243 83\" stroke=\"url(#vh-gold)\" stroke-width=\"5.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n   <path d=\"M210 155V49M210 131L177 83M210 131L243 83\" stroke=\"#fff6d8\" stroke-opacity=\".5\" stroke-width=\"1.3\" stroke-linecap=\"round\"/>\n   <circle cx=\"210\" cy=\"142\" r=\"7\" fill=\"url(#vh-gold)\" stroke=\"#9e7b45\" stroke-width=\".6\"/><path d=\"M207 142h6\" stroke=\"#8f6c37\" stroke-width=\"1\" stroke-linecap=\"round\"/>\n   <circle cx=\"177\" cy=\"83\" r=\"4.3\" fill=\"url(#vh-gold)\" stroke=\"#9e7b45\" stroke-width=\".5\"/><circle cx=\"243\" cy=\"83\" r=\"4.3\" fill=\"url(#vh-gold)\" stroke=\"#9e7b45\" stroke-width=\".5\"/>\n </g>\n</defs>\n<path d=\"M0 0h420v400H0z\" fill=\"url(#vh-bg)\"/>\n<ellipse cx=\"215\" cy=\"355\" rx=\"136\" ry=\"15\" fill=\"#75878c\" opacity=\".18\" filter=\"url(#vh-soft-shadow)\"/>\n<g opacity=\".35\" stroke=\"#bfc9c6\" stroke-width=\".8\" fill=\"none\"><circle cx=\"210\" cy=\"200\" r=\"182\" stroke-dasharray=\"2 7\"/><path d=\"M210 12V28M210 372v16M22 200h16M382 200h16\"/></g>\n<g filter=\"url(#vh-cast)\">\n <circle cx=\"210\" cy=\"200\" r=\"113\" stroke=\"#7d9499\" stroke-width=\"15\"/>\n <circle cx=\"210\" cy=\"200\" r=\"113\" stroke=\"url(#vh-metal)\" stroke-width=\"12\"/>\n <circle cx=\"210\" cy=\"200\" r=\"112\" stroke=\"url(#vh-gold)\" stroke-width=\"4\"/>\n <g><use href=\"#vh-spoke\" transform=\"rotate(0 210 200)\"/><use href=\"#vh-spoke\" transform=\"rotate(60 210 200)\"/><use href=\"#vh-spoke\" transform=\"rotate(120 210 200)\"/><use href=\"#vh-spoke\" transform=\"rotate(180 210 200)\"/><use href=\"#vh-spoke\" transform=\"rotate(240 210 200)\"/><use href=\"#vh-spoke\" transform=\"rotate(300 210 200)\"/></g>\n <polygon points=\"210.0,157.0 215.6,150.3 221.1,151.3 224.2,159.4 228.7,161.3 236.6,157.7 241.2,160.9 240.4,169.6 243.6,173.2 252.3,173.4 255.0,178.3 250.6,185.8 251.9,190.4 259.7,194.4 260.0,200.0 252.7,204.8 251.9,209.6 257.2,216.5 255.0,221.7 246.4,222.9 243.6,226.8 245.4,235.4 241.2,239.1 232.9,236.4 228.7,238.7 226.5,247.2 221.1,248.7 214.8,242.7 210.0,243.0 204.4,249.7 198.9,248.7 195.8,240.6 191.3,238.7 183.4,242.3 178.8,239.1 179.6,230.4 176.4,226.8 167.7,226.6 165.0,221.7 169.4,214.2 168.1,209.6 160.3,205.6 160.0,200.0 167.3,195.2 168.1,190.4 162.8,183.5 165.0,178.3 173.6,177.1 176.4,173.2 174.6,164.6 178.8,160.9 187.1,163.6 191.3,161.3 193.5,152.8 198.9,151.3 205.2,157.3\" fill=\"#809497\" transform=\"translate(2 5)\" stroke=\"#738b91\" stroke-width=\"1\"/>\n <polygon points=\"210.0,157.0 215.6,150.3 221.1,151.3 224.2,159.4 228.7,161.3 236.6,157.7 241.2,160.9 240.4,169.6 243.6,173.2 252.3,173.4 255.0,178.3 250.6,185.8 251.9,190.4 259.7,194.4 260.0,200.0 252.7,204.8 251.9,209.6 257.2,216.5 255.0,221.7 246.4,222.9 243.6,226.8 245.4,235.4 241.2,239.1 232.9,236.4 228.7,238.7 226.5,247.2 221.1,248.7 214.8,242.7 210.0,243.0 204.4,249.7 198.9,248.7 195.8,240.6 191.3,238.7 183.4,242.3 178.8,239.1 179.6,230.4 176.4,226.8 167.7,226.6 165.0,221.7 169.4,214.2 168.1,209.6 160.3,205.6 160.0,200.0 167.3,195.2 168.1,190.4 162.8,183.5 165.0,178.3 173.6,177.1 176.4,173.2 174.6,164.6 178.8,160.9 187.1,163.6 191.3,161.3 193.5,152.8 198.9,151.3 205.2,157.3\" fill=\"url(#vh-metal)\" stroke=\"#fff\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/>\n <circle cx=\"210\" cy=\"200\" r=\"31\" fill=\"url(#vh-gold)\" stroke=\"#b18c4e\" stroke-width=\"1\"/>\n <circle cx=\"210\" cy=\"200\" r=\"21\" fill=\"url(#vh-metal)\" stroke=\"#fdfcf8\" stroke-width=\"1.8\"/>\n <circle cx=\"210\" cy=\"200\" r=\"12\" fill=\"url(#vh-hole)\" stroke=\"#92aaaf\" stroke-width=\"2\"/>\n <circle cx=\"210\" cy=\"200\" r=\"38\" stroke=\"#96a9ab\" stroke-width=\"1\" stroke-dasharray=\"3 5\"/>\n</g>\n<g fill=\"url(#vh-gold)\" opacity=\".8\"><path d=\"M42 54l2 7 7 2-7 2-2 7-2-7-7-2 7-2z\"/><path d=\"M378 68l2 8 8 2-8 2-2 8-2-8-8-2 8-2z\"/><path d=\"M44 312l2 7 7 2-7 2-2 7-2-7-7-2 7-2z\"/><circle cx=\"365\" cy=\"312\" r=\"3\"/><circle cx=\"70\" cy=\"36\" r=\"2\"/><circle cx=\"355\" cy=\"39\" r=\"2\"/></g>\n</svg>";
  const content=el("div","vh-content");
  const greeting=el("h2","vh-greeting",c.greeting);greeting.id="vh-greeting";
  const wish=el("p","vh-wish",c.wish);
  const year=el("p","vh-year","2027");
  const message=el("p","vh-copy",c.message);message.id="vh-copy";
  content.append(mark,greeting,wish,year,message);
  card.append(decoration,content,close);dialog.append(card);
  document.body.append(dialog);
  let dismissed=false;
  const previousOverflow=document.body.style.overflow;
  const remember=()=>{try{localStorage.setItem(key,"1");}catch(_){}};
  function dismiss(){
    if(dismissed)return;dismissed=true;remember();
    if(dialog.open&&typeof dialog.close==="function")dialog.close();
    dialog.remove();document.body.style.overflow=previousOverflow;
  }
  close.addEventListener("click",dismiss);
  dialog.addEventListener("cancel",e=>{e.preventDefault();dismiss();});
  dialog.addEventListener("click",e=>{if(e.target===dialog)dismiss();});
  document.addEventListener("keydown",function escape(e){if(dismissed){document.removeEventListener("keydown",escape);return;}if(e.key==="Escape"&&dialog.open){e.preventDefault();dismiss();}});
  if(typeof dialog.showModal==="function"){
    dialog.showModal();
  }else{
    dialog.setAttribute("open","");dialog.setAttribute("role","dialog");dialog.setAttribute("aria-modal","true");
  }
  document.body.style.overflow="hidden";
})();