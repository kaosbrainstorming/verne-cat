/* Verne Engineering — felicitación temporal R38. No se usan cookies. */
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
  const key="verne-holiday-2027-r38-dismissed";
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
  const decoration=el("div","vh-graphic");decoration.setAttribute("aria-hidden","true");decoration.innerHTML="<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 420 400\" fill=\"none\" aria-hidden=\"true\">\n<defs>\n <radialGradient id=\"t-bg\" cx=\".49\" cy=\".35\" r=\".75\"><stop stop-color=\"#f8fcfb\"/><stop offset=\"1\" stop-color=\"#e0e9e7\"/></radialGradient>\n <linearGradient id=\"t-front\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#8fceca\"/><stop offset=\".35\" stop-color=\"#279b98\"/><stop offset=\".7\" stop-color=\"#087b81\"/><stop offset=\"1\" stop-color=\"#075360\"/></linearGradient>\n <linearGradient id=\"t-right\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#277e83\"/><stop offset=\".5\" stop-color=\"#105767\"/><stop offset=\"1\" stop-color=\"#132f40\"/></linearGradient>\n <linearGradient id=\"t-light\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e1f3eb\"/><stop offset=\".5\" stop-color=\"#8cc6bd\"/><stop offset=\"1\" stop-color=\"#368e91\"/></linearGradient>\n <linearGradient id=\"t-gold\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fef0c9\"/><stop offset=\".35\" stop-color=\"#d8b260\"/><stop offset=\".67\" stop-color=\"#a97a36\"/><stop offset=\"1\" stop-color=\"#e7c983\"/></linearGradient>\n <radialGradient id=\"t-ball\" cx=\".3\" cy=\".23\" r=\".85\"><stop stop-color=\"#fff4cc\"/><stop offset=\".35\" stop-color=\"#d9b469\"/><stop offset=\"1\" stop-color=\"#93692f\"/></radialGradient>\n <linearGradient id=\"t-base\" x1=\"0\" x2=\"0\" y1=\"0\" y2=\"1\"><stop stop-color=\"#e9e5d8\"/><stop offset=\".5\" stop-color=\"#baa67e\"/><stop offset=\"1\" stop-color=\"#8b7854\"/></linearGradient>\n <filter id=\"t-shadow\" x=\"-35%\" y=\"-35%\" width=\"180%\" height=\"180%\"><feDropShadow dx=\"7\" dy=\"10\" stdDeviation=\"7\" flood-color=\"#113944\" flood-opacity=\".22\"/></filter>\n <filter id=\"t-ground\"><feGaussianBlur stdDeviation=\"10\"/></filter>\n <g id=\"t-spark\"><path d=\"M0-10 2.4-2.4 10 0 2.4 2.4 0 10-2.4 2.4-10 0-2.4-2.4Z\" fill=\"url(#t-gold)\"/></g>\n</defs>\n<path d=\"M0 0h420v400H0z\" fill=\"url(#t-bg)\"/>\n<g fill=\"#fff\" opacity=\".8\"><circle cx=\"68\" cy=\"79\" r=\"2.7\"/><circle cx=\"335\" cy=\"67\" r=\"3.1\"/><circle cx=\"48\" cy=\"147\" r=\"2\"/><circle cx=\"358\" cy=\"163\" r=\"3\"/><circle cx=\"87\" cy=\"208\" r=\"2\"/><circle cx=\"329\" cy=\"223\" r=\"2.4\"/><circle cx=\"53\" cy=\"286\" r=\"2.8\"/><circle cx=\"365\" cy=\"293\" r=\"2.2\"/></g>\n<g opacity=\".7\"><use href=\"#t-spark\" x=\"85\" y=\"106\" transform=\"translate(25 32) scale(.7)\"/><use href=\"#t-spark\" x=\"346\" y=\"109\"/><use href=\"#t-spark\" x=\"52\" y=\"245\"/><use href=\"#t-spark\" x=\"354\" y=\"255\" transform=\"translate(75 55) scale(.77)\"/></g>\n<ellipse cx=\"220\" cy=\"360\" rx=\"137\" ry=\"15\" fill=\"#647b7e\" opacity=\".24\" filter=\"url(#t-ground)\"/>\n<g filter=\"url(#t-shadow)\">\n <!-- Peana torneada y eje central -->\n <ellipse cx=\"210\" cy=\"346\" rx=\"71\" ry=\"13\" fill=\"#8e7a55\"/>\n <path d=\"M139 335h142v11c0 8-32 14-71 14s-71-6-71-14Z\" fill=\"url(#t-base)\"/>\n <ellipse cx=\"210\" cy=\"335\" rx=\"71\" ry=\"13\" fill=\"#e2d5b6\" stroke=\"#f8eed8\" stroke-width=\"1.1\"/>\n <rect x=\"200\" y=\"287\" width=\"20\" height=\"46\" rx=\"3\" fill=\"url(#t-gold)\"/>\n <!-- Tres cuerpos plegados, con aristas y caras de distinto acabado -->\n <path d=\"M210 155 79 294 210 323 341 294Z\" fill=\"url(#t-front)\" stroke=\"#d3ece3\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n <path d=\"M210 155 210 323 341 294Z\" fill=\"url(#t-right)\" stroke=\"#4aa5a0\" stroke-width=\"1\"/>\n <path d=\"M210 155 79 294 210 281Z\" fill=\"url(#t-light)\" opacity=\".55\"/>\n <path d=\"M79 294 210 323 341 294\" stroke=\"#c6a05d\" stroke-width=\"2.1\" stroke-linejoin=\"round\"/>\n <path d=\"M210 103 107 228 210 254 313 228Z\" fill=\"url(#t-front)\" stroke=\"#d3ece3\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n <path d=\"M210 103 210 254 313 228Z\" fill=\"url(#t-right)\" stroke=\"#4aa5a0\" stroke-width=\"1\"/>\n <path d=\"M210 103 107 228 210 215Z\" fill=\"url(#t-light)\" opacity=\".55\"/>\n <path d=\"M107 228 210 254 313 228\" stroke=\"#d4ae69\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n <path d=\"M210 53 141 164 210 185 279 164Z\" fill=\"url(#t-front)\" stroke=\"#e5f3ed\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n <path d=\"M210 53 210 185 279 164Z\" fill=\"url(#t-right)\" stroke=\"#4aa5a0\" stroke-width=\"1\"/>\n <path d=\"M210 53 141 164 210 153Z\" fill=\"url(#t-light)\" opacity=\".62\"/>\n <path d=\"M141 164 210 185 279 164\" stroke=\"#d9b46b\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n <!-- Remates dorados y ornamentos esféricos -->\n <path d=\"M163 151Q207 171 258 145M137 212Q208 245 281 211M106 281Q210 315 314 277\" stroke=\"url(#t-gold)\" stroke-width=\"2.5\" stroke-linecap=\"round\" fill=\"none\"/>\n <g fill=\"url(#t-ball)\" stroke=\"#e2bc73\" stroke-width=\".6\"><circle cx=\"177\" cy=\"126\" r=\"6\"/><circle cx=\"242\" cy=\"149\" r=\"7\"/><circle cx=\"158\" cy=\"197\" r=\"7.5\"/><circle cx=\"266\" cy=\"213\" r=\"8\"/><circle cx=\"132\" cy=\"273\" r=\"8.5\"/><circle cx=\"231\" cy=\"290\" r=\"7.5\"/><circle cx=\"288\" cy=\"269\" r=\"8.5\"/></g>\n <path d=\"M210 15 218 32 237 35 223 48 226 66 210 57 194 66 197 48 183 35 202 32Z\" fill=\"url(#t-gold)\" stroke=\"#f6e1aa\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n <path d=\"M210 15 210 43 237 35 223 48 210 43 226 66 210 57 210 43 194 66 197 48 210 43 183 35 202 32Z\" fill=\"#ad7d38\" opacity=\".25\"/>\n <circle cx=\"210\" cy=\"43\" r=\"4\" fill=\"#f3d996\"/>\n</g></svg>";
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