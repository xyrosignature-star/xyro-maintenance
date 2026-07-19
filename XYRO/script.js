/* ======================================
   XYRO Premium Maintenance Page
   script.js
====================================== */

const particles = document.getElementById("particles");

if (particles) {

    const total = 45;

    for (let i = 0; i < total; i++) {

        const p = document.createElement("span");

        const size = Math.random() * 6 + 2;

        p.style.position = "absolute";
        p.style.width = size + "px";
        p.style.height = size + "px";

        p.style.left = Math.random() * 100 + "%";
        p.style.top = Math.random() * 100 + "%";

        p.style.borderRadius = "50%";

        p.style.background =
            "rgba(212,175,55," + (Math.random() * 0.6 + 0.2) + ")";

        p.style.boxShadow =
            "0 0 12px rgba(212,175,55,.8)";

        p.style.animation =
            `floatParticle ${6 + Math.random() * 10}s linear infinite`;

        p.style.animationDelay =
            Math.random() * 10 + "s";

        particles.appendChild(p);

    }

}


/* Mouse Glow */

const glow = document.createElement("div");

glow.style.position = "fixed";
glow.style.width = "220px";
glow.style.height = "220px";
glow.style.borderRadius = "50%";
glow.style.pointerEvents = "none";
glow.style.background =
"radial-gradient(circle, rgba(212,175,55,.18), transparent 70%)";
glow.style.filter = "blur(25px)";
glow.style.transform = "translate(-50%,-50%)";
glow.style.zIndex = "1";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left = e.clientX+"px";

glow.style.top = e.clientY+"px";

});


/* Floating Animation */

const style = document.createElement("style");

style.innerHTML = `

@keyframes floatParticle{

0%{

transform:translateY(0);

opacity:0;

}

20%{

opacity:1;

}

100%{

transform:translateY(-220px);

opacity:0;

}

}

`;

document.head.appendChild(style);