

const poem = document.getElementById("poem");

const text = poem.textContent.trim();

poem.textContent = "";

let i = 0;

function type(){

    if(i < text.length){

        poem.textContent += text.charAt(i);

        i++;

        setTimeout(type,28);

    }

}

setTimeout(type,1200);

const particles = document.getElementById("particles");

function fairy(){

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random()*100+"vw";

    p.style.animationDuration = 5 + Math.random()*5 + "s";

    particles.appendChild(p);

    setTimeout(()=>p.remove(),10000);

}

setInterval(fairy,250);

const glow = document.getElementById("glow");

document.addEventListener("mousemove",e=>{

    glow.style.left = e.clientX+"px";

    glow.style.top = e.clientY+"px";

});

const music = document.getElementById("music");

const button = document.getElementById("musicButton");

let playing = false;

button.onclick = ()=>{

    if(playing){

        music.pause();

        button.innerHTML="♫";

    }else{

        music.play();

        button.innerHTML="❚❚";

    }

    playing=!playing;

};