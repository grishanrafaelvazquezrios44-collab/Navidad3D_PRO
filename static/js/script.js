// NAVIDAD 3D PRO - nieve, luces, personalización, música y fuegos artificiales
const snowCanvas = document.getElementById("snowCanvas");
const snowCtx = snowCanvas.getContext("2d");
const fxCanvas = document.getElementById("fxCanvas");
const fxCtx = fxCanvas.getContext("2d");
let flakes = [], particles = [], snowEnabled = true, snowCount = 95;

function resizeCanvases() {
  const dpr = window.devicePixelRatio || 1;
  [snowCanvas, fxCanvas].forEach(c => {
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px";
    c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  });
  makeFlakes();
}
function makeFlakes() {
  flakes = Array.from({length:snowCount},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.4+.5,v:Math.random()*1.2+.35,drift:Math.random()*.7-.35,a:Math.random()*.6+.2}));
}
function snowLoop() {
  snowCtx.clearRect(0,0,innerWidth,innerHeight);
  if(snowEnabled) flakes.forEach(f=>{
    snowCtx.beginPath(); snowCtx.arc(f.x,f.y,f.r,0,Math.PI*2);
    snowCtx.fillStyle=`rgba(255,255,255,${f.a})`; snowCtx.fill();
    f.y+=f.v; f.x+=f.drift+Math.sin(f.y/40)*.2;
    if(f.y>innerHeight+5){f.y=-5;f.x=Math.random()*innerWidth;}
    if(f.x<-5)f.x=innerWidth+5; if(f.x>innerWidth+5)f.x=-5;
  });
  requestAnimationFrame(snowLoop);
}
function burst(x,y) {
  const colors=["#ffe5a1","#ff626d","#8beac1","#9edfff","#ffffff"];
  for(let i=0;i<75;i++){
    const angle=Math.random()*Math.PI*2, speed=Math.random()*4+1;
    particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:1,color:colors[Math.floor(Math.random()*colors.length)],size:Math.random()*3+1});
  }
}
function fxLoop() {
  fxCtx.clearRect(0,0,innerWidth,innerHeight);
  particles=particles.filter(p=>p.life>0);
  particles.forEach(p=>{
    p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.99;p.life-=.012;
    fxCtx.globalAlpha=Math.max(0,p.life);fxCtx.fillStyle=p.color;
    fxCtx.beginPath();fxCtx.arc(p.x,p.y,p.size,0,Math.PI*2);fxCtx.fill();
  });
  fxCtx.globalAlpha=1;requestAnimationFrame(fxLoop);
}
window.addEventListener("resize",resizeCanvases);resizeCanvases();snowLoop();fxLoop();

const toast=document.getElementById("toast");let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);}

const modal=document.getElementById("messageModal");
const person=document.getElementById("personName");
const customMessage=document.getElementById("customMessage");
const modalTitle=document.getElementById("modalTitle");
const modalText=document.getElementById("modalText");
function refreshMessage(){
  const name=person.value.trim();
  modalTitle.textContent=name?`¡Feliz Navidad, ${name}!`:"¡Feliz Navidad!";
  modalText.textContent=customMessage.value.trim()||"Que esta Navidad esté llena de alegría y buenos momentos.";
}
document.getElementById("updateCard").addEventListener("click",()=>{refreshMessage();showToast("¡Tu tarjeta quedó personalizada! ✨");});
function openModal(){refreshMessage();modal.classList.add("show");modal.setAttribute("aria-hidden","false");burst(innerWidth/2,innerHeight/2);}
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true");}
document.getElementById("surpriseBtn").addEventListener("click",openModal);
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("modalOk").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

document.getElementById("presentBtn").addEventListener("click",e=>{
  e.currentTarget.classList.toggle("open");
  burst(innerWidth*.25,innerHeight*.68);
  showToast("¡Una sorpresa llena de buenos deseos! 🎁");
});

document.getElementById("snowToggle").addEventListener("change",e=>{snowEnabled=e.target.checked;});
document.getElementById("snowRange").addEventListener("input",e=>{snowCount=Number(e.target.value);makeFlakes();});
document.getElementById("lightsToggle").addEventListener("change",e=>{document.body.classList.toggle("no-lights",!e.target.checked);});
document.getElementById("nightToggle").addEventListener("change",e=>{document.body.classList.toggle("night-mode",e.target.checked);});
document.getElementById("themeBtn").addEventListener("click",()=>{document.body.classList.toggle("night-mode");document.getElementById("nightToggle").checked=document.body.classList.contains("night-mode");});

document.getElementById("fireworksBtn").addEventListener("click",()=>{
  burst(innerWidth*.28,innerHeight*.32);burst(innerWidth*.72,innerHeight*.28);burst(innerWidth*.52,innerHeight*.45);
  showToast("¡Que comience el espectáculo! ✨");
});

document.getElementById("copyBtn").addEventListener("click",async()=>{
  const name=person.value.trim();
  const msg=(name?name+", ":"")+customMessage.value.trim();
  try{
    if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(msg);
    else {const t=document.createElement("textarea");t.value=msg;document.body.appendChild(t);t.select();document.execCommand("copy");t.remove();}
    document.getElementById("copyFeedback").textContent="Mensaje copiado. ¡Ya puedes compartirlo!";
  }catch(err){document.getElementById("copyFeedback").textContent="No se pudo copiar automáticamente; selecciona el texto para copiarlo.";}
});

const audio=document.getElementById("christmasAudio");
const musicBtn=document.getElementById("musicBtn");
musicBtn.addEventListener("click",async()=>{
  const label=document.getElementById("musicLabel"),icon=document.getElementById("musicIcon");
  if(audio.paused){
    try{await audio.play();label.textContent="Pausar música";icon.textContent="Ⅱ";}
    catch(err){label.textContent="Falta rodolfo.mp3";showToast("Pon rodolfo.mp3 en static/audio para activar la canción.");}
  }else{audio.pause();label.textContent="Activar música";icon.textContent="♫";}
});

// Cuenta regresiva para el 25 de diciembre del año actual o siguiente
function updateCountdown(){
  const now=new Date();let target=new Date(now.getFullYear(),11,25,0,0,0);
  if(now>target)target=new Date(now.getFullYear()+1,11,25,0,0,0);
  const days=Math.ceil((target-now)/(1000*60*60*24));
  document.getElementById("daysLeft").textContent=days;
}
updateCountdown();
