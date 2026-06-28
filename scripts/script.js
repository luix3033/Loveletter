/* ==========================================
   CARTA PARA ELA ❤️
   PARTE 1
========================================== */


/* ==========================================
   SCROLL SUAVE
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",e=>{

        const target=document.querySelector(link.getAttribute("href"));

        if(!target)return;

        e.preventDefault();

        target.scrollIntoView({

            behavior:"smooth",

            block:"start"

        });

    });

});


/* ==========================================
   OBSERVER
========================================== */

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

            const typing=entry.target.querySelector(".typing");

            if(typing&&!typing.dataset.done){

                typeWriter(typing);

                typing.dataset.done=true;

            }

        }

    });

},{
    threshold:.35
});

sections.forEach(section=>observer.observe(section));


/* ==========================================
   PLAYER
========================================== */

const music=document.getElementById("music");

const playButton=document.getElementById("play-btn");

const startButton=document.getElementById("start-button");

let playing=false;


function playMusic(){

    music.play();

    playing=true;

    playButton.innerHTML="⏸";

}


function pauseMusic(){

    music.pause();

    playing=false;

    playButton.innerHTML="▶";

}


playButton.addEventListener("click",()=>{

    if(playing){

        pauseMusic();

    }else{

        playMusic();

    }

});


if(startButton){

    startButton.addEventListener("click",()=>{

        if(!playing){

            playMusic();

        }

    });

}


/* ==========================================
   MÁQUINA DE ESCREVER
========================================== */

function typeWriter(element){

    const text=element.dataset.text||element.textContent;

    element.dataset.text=text;

    element.textContent="";

    let i=0;

    const timer=setInterval(()=>{

        element.textContent+=text.charAt(i);

        i++;

        if(i>=text.length){

            clearInterval(timer);

            element.style.borderRight="none";

        }

    },22);

}


/* ==========================================
   PÉTALAS
========================================== */

const petals=document.getElementById("petals");


function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";


    const size=12+Math.random()*18;

    petal.style.width=size+"px";

    petal.style.height=size+"px";


    petal.style.left=Math.random()*100+"vw";


    petal.style.opacity=.4+Math.random()*.6;


    petal.style.animationDuration=

    (6+Math.random()*7)+"s";


    petal.style.animationDelay=

    Math.random()*2+"s";


    petals.appendChild(petal);


    setTimeout(()=>{

        petal.remove();

    },13000);

}


setInterval(createPetal,300);


/* ==========================================
   EFEITO NAS IMAGENS
========================================== */

const images=document.querySelectorAll("img");

images.forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.05) rotate(-2deg)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1) rotate(0deg)";

    });

});


/* ==========================================
   REVELAR TÍTULOS
========================================== */

const titles=document.querySelectorAll("h2,h3");

titles.forEach(title=>{

    title.style.opacity="0";

    title.style.transform="translateY(-20px)";

});


const titleObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.transition=".8s";

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.4
});


titles.forEach(title=>{

    titleObserver.observe(title);

});


/* ==========================================
   PRELOAD DAS IMAGENS
========================================== */

window.addEventListener("load",()=>{

    document.querySelectorAll("img").forEach(img=>{

        const preload=new Image();

        preload.src=img.src;

    });

});

/* ==========================================
   CONTADOR DE TEMPO JUNTOS
========================================== */

const counter = document.getElementById("counter");

if(counter){

    const startDate = new Date("2026-01-14T00:00:00");

    function updateCounter(){

        const now = new Date();

        const diff = now - startDate;

        if(diff < 0){

            counter.innerHTML = "Nossa história começa em breve ❤️";

            return;

        }

        const days = Math.floor(diff/(1000*60*60*24));

        const hours = Math.floor(diff/(1000*60*60))%24;

        const minutes = Math.floor(diff/(1000*60))%60;

        const seconds = Math.floor(diff/1000)%60;

        counter.innerHTML =

        `${days} dias<br>

        <span>

        ${hours}h

        ${minutes}m

        ${seconds}s

        </span>`;

    }

    updateCounter();

    setInterval(updateCounter,1000);

}


/* ==========================================
   CARROSSEL
========================================== */

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide=>{

        slide.classList.remove("active-slide");

    });

    slides[index].classList.add("active-slide");

}

if(slides.length){

    showSlide(0);

    setInterval(()=>{

        currentSlide++;

        if(currentSlide>=slides.length){

            currentSlide=0;

        }

        showSlide(currentSlide);

    },4000);

}


/* ==========================================
   CORAÇÕES FLUTUANDO
========================================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=

    (14+Math.random()*20)+"px";

    heart.style.animationDuration=

    (4+Math.random()*3)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}


/* cria apenas quando chega no final */

const gallery=document.getElementById("gallery");

if(gallery){

    const galleryObserver=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                setInterval(createHeart,700);

            }

        });

    });

    galleryObserver.observe(gallery);

}


/* ==========================================
   PARTÍCULAS BRILHANTES
========================================== */

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.style.position="fixed";

    sparkle.style.width="3px";

    sparkle.style.height="3px";

    sparkle.style.background="white";

    sparkle.style.borderRadius="50%";

    sparkle.style.opacity=Math.random();

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    sparkle.style.pointerEvents="none";

    sparkle.style.boxShadow=

    "0 0 10px white";

    sparkle.style.zIndex="-1";

    sparkle.style.transition="3s";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.style.opacity="0";

    },2000);

    setTimeout(()=>{

        sparkle.remove();

    },5000);

}

setInterval(createSparkle,250);


/* ==========================================
   BARRA DE PROGRESSO DA MÚSICA
========================================== */

const progress=document.getElementById("progress");

if(progress){

    music.addEventListener("timeupdate",()=>{

        if(music.duration){

            const value=

            (music.currentTime/music.duration)*100;

            progress.style.width=value+"%";

        }

    });

}


/* ==========================================
   EFEITO NAS FOTOS
========================================== */

slides.forEach(slide=>{

    slide.addEventListener("mouseenter",()=>{

        slide.style.transform=

        "scale(1.05) rotate(-2deg)";

    });

    slide.addEventListener("mouseleave",()=>{

        slide.style.transform="";

    });

});


/* ==========================================
   FADE DA PÁGINA
========================================== */

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    document.body.style.transition="1.2s";

    requestAnimationFrame(()=>{

        document.body.style.opacity="1";

    });

});


/* ==========================================
   PRELOAD DA MÚSICA
========================================== */

music.load();

/* ==========================================
   ENVELOPE
========================================== */

const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

if(envelope && letter){

    envelope.addEventListener("click",()=>{

        envelope.classList.toggle("opened");

        setTimeout(()=>{

            letter.classList.toggle("show-letter");

        },500);

    });

}


/* ==========================================
   BRILHO DO CURSOR
========================================== */

const glow=document.createElement("div");

glow.id="cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove",e=>{

    glow.style.left=e.clientX+"px";

    glow.style.top=e.clientY+"px";

});


/* ==========================================
   SWIPE DO CARROSSEL
========================================== */

const carousel=document.querySelector(".carousel");

if(carousel && slides.length){

    let startX=0;

    carousel.addEventListener("touchstart",e=>{

        startX=e.touches[0].clientX;

    });

    carousel.addEventListener("touchend",e=>{

        const endX=e.changedTouches[0].clientX;

        const diff=startX-endX;

        if(Math.abs(diff)<40)return;

        if(diff>0){

            currentSlide++;

            if(currentSlide>=slides.length){

                currentSlide=0;

            }

        }else{

            currentSlide--;

            if(currentSlide<0){

                currentSlide=slides.length-1;

            }

        }

        showSlide(currentSlide);

    });

}
/* ==========================================
   NAVEGAÇÃO PELO TECLADO
========================================== */

const pageLinks = [...document.querySelectorAll('a[href^="#"]')];

document.addEventListener("keydown",(e)=>{

    const current = window.location.hash || "#welcome";

    let index = pageLinks.findIndex(link=>link.getAttribute("href")==current);

    if(index===-1) index=0;

    if(e.key==="ArrowDown"){

        e.preventDefault();

        if(index < pageLinks.length-1){

            document.querySelector(
                pageLinks[index+1].getAttribute("href")
            ).scrollIntoView({
                behavior:"smooth"
            });

        }

    }

    if(e.key==="ArrowUp"){

        e.preventDefault();

        if(index>0){

            document.querySelector(
                pageLinks[index-1].getAttribute("href")
            ).scrollIntoView({
                behavior:"smooth"
            });

        }

    }

});


/* ==========================================
   VIBRAÇÃO (CELULAR)
========================================== */

function vibrate(ms=25){

    if(navigator.vibrate){

        navigator.vibrate(ms);

    }

}

document.querySelectorAll("a").forEach(btn=>{

    btn.addEventListener("click",()=>{

        vibrate();

    });

});


/* ==========================================
   PARTÍCULAS DOURADAS
========================================== */

function createGoldenParticle(){

    const p=document.createElement("div");

    p.style.position="fixed";

    p.style.width="4px";

    p.style.height="4px";

    p.style.borderRadius="50%";

    p.style.background="#ffe38a";

    p.style.left=Math.random()*100+"vw";

    p.style.top=Math.random()*100+"vh";

    p.style.opacity=".8";

    p.style.pointerEvents="none";

    p.style.boxShadow="0 0 12px #ffe38a";

    p.style.transition="4s linear";

    document.body.appendChild(p);

    requestAnimationFrame(()=>{

        p.style.transform="translateY(-150px)";

        p.style.opacity="0";

    });

    setTimeout(()=>{

        p.remove();

    },4000);

}

setInterval(createGoldenParticle,600);


/* ==========================================
   EFEITO PARALLAX NAS FOTOS
========================================== */

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*10;

    const y=(e.clientY/window.innerHeight-.5)*10;

    document.querySelectorAll(".slide").forEach(slide=>{

        slide.style.transform=

        `translate(${x}px,${y}px)`;

    });

});


/* ==========================================
   FINAL DA CARTA
========================================== */

const end=document.getElementById("gallery");

if(end){

    const finalObserver=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                document.body.classList.add("final-scene");

            }

        });

    },{

        threshold:.5

    });

    finalObserver.observe(end);

}


/* ==========================================
   MENSAGEM FINAL
========================================== */

setTimeout(()=>{

    console.log("❤️ Feito com amor por Luis.");

},1000);