
/* =====================================
   YEEZUS THEME
===================================== */

const music = document.getElementById("music");
const playButton = document.getElementById("playButton");

const disc = document.getElementById("disc");

const poem = document.getElementById("poem");

const reflection = document.querySelector(".disc-reflection");

const noise = document.getElementById("noise");

let playing = false;


/* =====================================
   FADE IN
===================================== */

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition="opacity 1.2s";

    requestAnimationFrame(()=>{

        document.body.style.opacity="1";

    });

});


/* =====================================
   PLAYER
===================================== */

function playMusic(){

    music.play();

    playing=true;

    playButton.innerHTML="❚❚";

    disc.style.animationPlayState="running";

}

function pauseMusic(){

    music.pause();

    playing=false;

    playButton.innerHTML="▶";

    disc.style.animationPlayState="paused";

}

playButton.addEventListener("click",()=>{

    if(playing){

        pauseMusic();

    }else{

        playMusic();

    }

});


/* =====================================
   TYPEWRITER
===================================== */

const originalText = poem.textContent.trim();

poem.textContent="";

let i=0;

function typeWriter(){

    if(i<originalText.length){

        poem.textContent+=originalText.charAt(i);

        i++;

        setTimeout(typeWriter,28);

    }

}

setTimeout(typeWriter,700);


/* =====================================
   REFLEXO DO CD
===================================== */

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth)*100;

    const y=(e.clientY/window.innerHeight)*100;

    reflection.style.background=

    `radial-gradient(circle at ${x}% ${y}%,

    rgba(255,255,255,.30),

    transparent 35%)`;

});


/* =====================================
   GRANULADO
===================================== */

setInterval(()=>{

    noise.style.opacity=(0.03+Math.random()*0.04);

},150);


/* =====================================
   PARALLAX DO TEXTO
===================================== */

const main=document.querySelector("main");

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*10;

    const y=(e.clientY/window.innerHeight-.5)*10;

    main.style.transform=

    `translate(${x}px,${y}px)`;

});


/* =====================================
   TECLA ESPAÇO
===================================== */

document.addEventListener("keydown",(e)=>{

    if(e.code==="Space"){

        e.preventDefault();

        playButton.click();

    }

});


/* =====================================
   PRELOAD
===================================== */

music.load();
