/* Verne Engineering — felicitación temporal R36. No se usan cookies. */
(() => {
  "use strict";
  const end = Date.parse("2027-01-06T23:00:00Z");
  const start = Date.parse("2026-12-29T00:00:00Z");
  const active = (now) => now >= start && now < end;
  const texts = {
    es: {greeting:"¡Felices fiestas!",wish:"y feliz año nuevo",message:"Que 2027 llegue lleno de nuevos proyectos, ideas y oportunidades.",button:"Continuar a la web",close:"Cerrar felicitación"},
    ca: {greeting:"Bones festes!",wish:"i feliç any nou",message:"Que el 2027 arribi ple de nous projectes, idees i oportunitats.",button:"Continuar al web",close:"Tancar la felicitació"},
    en: {greeting:"Happy holidays!",wish:"and a happy new year",message:"May 2027 bring new projects, ideas and opportunities.",button:"Continue to the website",close:"Close holiday greeting"}
  };
  if(typeof module!=="undefined"&&module.exports){module.exports={active,texts};return;}
  if(!active(Date.now())||document.getElementById("verne-holiday-2027"))return;
  const key="verne-holiday-2027-dismissed";
  try{if(localStorage.getItem(key)==="1")return;}catch(_){}
  const language=document.documentElement.lang.toLowerCase().split("-")[0];
  const c=texts[language]||texts.es;

  const el=(tag,cls,value)=>{
    const x=document.createElement(tag);if(cls)x.className=cls;if(value)x.textContent=value;return x;
  };
  const dialog=el("dialog","vh-dialog");dialog.id="verne-holiday-2027";
  dialog.setAttribute("aria-labelledby","vh-greeting");dialog.setAttribute("aria-describedby","vh-copy");
  const card=el("div","vh-card");
  const close=el("button","vh-close","×");close.type="button";close.setAttribute("aria-label",c.close);
  const mark=el("div","vh-brand");
  const logo=el("img","vh-logo");logo.src="/logo-verne.png";logo.alt="Verne Engineering";logo.width=90;logo.height=55;
  mark.append(logo,el("span","vh-wordmark","ENGINEERING"));
  const decoration=el("div","vh-decoration");decoration.setAttribute("aria-hidden","true");decoration.innerHTML='<svg viewBox="0 0 360 70" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M8 57C80 57 105 13 180 13S280 57 352 57" opacity=".45"/><path d="M24 64C93 64 116 27 180 27S267 64 336 64" opacity=".28"/><path d="M180 0v34m-17-17h34m-29-12 24 24m0-24-24 24"/><path d="M67 15v20m-10-10h20M293 15v20m-10-10h20M29 34v12m-6-6h12M331 34v12m-6-6h12"/><circle cx="127" cy="8" r="2" fill="currentColor"/><circle cx="233" cy="8" r="2" fill="currentColor"/></g></svg>';
  const greeting=el("h2","vh-greeting",c.greeting);greeting.id="vh-greeting";
  const wish=el("p","vh-wish",c.wish);
  const year=el("p","vh-year","2027");
  const message=el("p","vh-copy",c.message);message.id="vh-copy";
  const action=el("button","vh-action",c.button);action.type="button";action.setAttribute("autofocus","");
  card.append(close,mark,decoration,greeting,wish,year,message,action);dialog.append(card);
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
  action.addEventListener("click",dismiss);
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