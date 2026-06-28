

/* ==========================================
   RED DEAD THEME
========================================== */

const music = document.getElementById("music");
const playButton = document.getElementById("playButton");

const poem = document.getElementById("poem");
const stars = document.getElementById("stars");
const embers = document.getElementById("embers");
const sky = document.getElementById("sky");
const sun = document.getElementById("sun");

let playing = false;

/* ==========================================
   FADE DE ENTRADA
========================================== */

window.addEventListener("load",()=>{

    document.body.style.opacity="0";
    document.body.style.transition="opacity 1.5s";

    requestAnimationFrame(()=>{

        document.body.style.opacity="1";

    });

});


/* ==========================================
   PLAYER
========================================== */

function playMusic(){

    music.play();

    playButton.innerHTML="❚❚";

    playing=true;

}

function pauseMusic(){

    music.pause();

    playButton.innerHTML="▶";

    playing=false;

}

playButton.addEventListener("click",()=>{

    if(playing){

        pauseMusic();

    }else{

        playMusic();

    }

});


/* ==========================================
   MÁQUINA DE ESCREVER
========================================== */

const originalText = poem.textContent.trim();

poem.textContent="";

let index=0;

function typeWriter(){

    if(index<originalText.length){

        poem.textContent += originalText.charAt(index);

        index++;

        setTimeout(typeWriter,30);

    }

}

setTimeout(typeWriter,1200);


/* ==========================================
   BRASAS
========================================== */

function createEmber(){

    const ember=document.createElement("div");

    ember.style.position="absolute";

    ember.style.width="6px";

    ember.style.height="6px";

    ember.style.borderRadius="50%";

    ember.style.background="#ffb347";

    ember.style.left=(Math.random()*50-5)+"px";

    ember.style.bottom="10px";

    ember.style.opacity="1";

    ember.style.pointerEvents="none";

    ember.style.boxShadow="0 0 10px orange";

    embers.appendChild(ember);

    let x=(Math.random()*40)-20;

    let y=0;

    const timer=setInterval(()=>{

        y+=2;

        ember.style.transform=

        `translate(${x}px,-${y}px)`;

        ember.style.opacity-=0.02;

        if(y>180){

            clearInterval(timer);

            ember.remove();

        }

    },25);

}

setInterval(createEmber,120);


/* ==========================================
   CÉU ESCURECENDO
========================================== */

let dark=0;

setInterval(()=>{

    dark+=0.002;

    if(dark>0.35) return;

    sky.style.filter=`brightness(${1-dark})`;

},120);


/* ==========================================
   ESTRELAS
========================================== */

let opacity=0;

setInterval(()=>{

    opacity+=0.005;

    if(opacity>0.8) opacity=0.8;

    stars.style.opacity=opacity;

},150);


/* ==========================================
   VENTO
========================================== */

const grass=document.getElementById("grass");

let wind=0;

setInterval(()=>{

    wind+=0.03;

    grass.style.transform=

    `translateX(${Math.sin(wind)*8}px)`;

},30);


/* ==========================================
   PARALLAX
========================================== */

const letter=document.getElementById("letter");

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*12;

    const y=(e.clientY/window.innerHeight-.5)*12;

    letter.style.transform=

    `translate(${x}px,${y}px)`;

});


/* ==========================================
   ESPAÇO = PLAY
========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        playButton.click();

    }

});


/* ==========================================
   SOM DO VENTO
========================================== */

window.addEventListener("focus",()=>{

    if(playing){

        music.play();

    }

});

window.addEventListener("blur",()=>{

    music.pause();

});


/* ==========================================
   MENSAGEM
========================================== */

console.log("May we ride together forever. ❤️");