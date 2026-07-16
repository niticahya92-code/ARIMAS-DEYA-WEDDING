/* ==========================================
   THE WEDDING OF
   Deya Ananda & Arimas Brammatiyo
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       ELEMENT
    ===================================== */

    const loading = document.getElementById("loading");
    const cover = document.getElementById("cover");
    const openBtn = document.getElementById("open");

    const music = document.getElementById("music");
    const musicBtn = document.getElementById("musicBtn");

    const topBtn = document.getElementById("topBtn");

    const guest = document.getElementById("guest");

    /* =====================================
       LOADING
    ===================================== */

    window.addEventListener("load", function () {

        setTimeout(function () {

            loading.classList.add("hide");

        },1000);

    });

    /* =====================================
       BUKA UNDANGAN
    ===================================== */

    document.body.style.overflow = "hidden";

    openBtn.addEventListener("click", function(){

        cover.classList.add("hide");

        document.body.style.overflowY="auto";

        music.play();

    });

    /* =====================================
       MUSIK
    ===================================== */

    music.volume = 0.5;

    musicBtn.addEventListener("click",function(){

        if(music.paused){

            music.play();

            musicBtn.innerHTML='<i class="fa-solid fa-music"></i>';

        }else{

            music.pause();

            musicBtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';

        }

    });

    /* =====================================
       NAMA TAMU
       contoh :
       ?to=Bapak Ahmad
    ===================================== */

    const params=new URLSearchParams(window.location.search);

    const to=params.get("to");

    if(to){

        guest.innerHTML=decodeURIComponent(to);

    }

    /* =====================================
       COUNTDOWN
    ===================================== */

    const targetDate=new Date("2026-08-08T08:00:00").getTime();

    function countdown(){

        const now=new Date().getTime();

        const distance=targetDate-now;

        const day=Math.floor(distance/(1000*60*60*24));

        const hour=Math.floor((distance%(1000*60*60*24))/(1000*60*60));

        const minute=Math.floor((distance%(1000*60*60))/(1000*60));

        const second=Math.floor((distance%(1000*60))/1000);

        document.getElementById("day").innerHTML=day;

        document.getElementById("hour").innerHTML=hour;

        document.getElementById("minute").innerHTML=minute;

        document.getElementById("second").innerHTML=second;

        if(distance<0){

            document.getElementById("day").innerHTML=0;
            document.getElementById("hour").innerHTML=0;
            document.getElementById("minute").innerHTML=0;
            document.getElementById("second").innerHTML=0;

        }

    }

    countdown();

    setInterval(countdown,1000);

    /* =====================================
       SMOOTH SCROLL
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const tujuan=document.querySelector(this.getAttribute("href"));

            tujuan.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

    /* =====================================
       BACK TO TOP
    ===================================== */

    window.addEventListener("scroll",function(){

        if(window.scrollY>500){

            topBtn.classList.add("show");

        }else{

            topBtn.classList.remove("show");

        }

    });

    topBtn.addEventListener("click",function(){

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

});
/* =====================================
   AUTO SCROLL (FAST)
=====================================*/

const autoScrollBtn = document.getElementById("autoScrollBtn");

let autoScroll = false;
let autoFrame = null;

function startAutoScroll() {

    if (!autoScroll) return;

    window.scrollBy(0, 1);

    if (
        window.innerHeight + window.scrollY >=
        document.body.scrollHeight
    ) {
        autoScroll = false;
        autoScrollBtn.innerHTML =
            '<i class="fa-solid fa-angles-down"></i>';
        cancelAnimationFrame(autoFrame);
        return;
    }

    autoFrame = requestAnimationFrame(startAutoScroll);
}

if (autoScrollBtn) {

    autoScrollBtn.addEventListener("click", function () {

        autoScroll = !autoScroll;

        if (autoScroll) {

            autoScrollBtn.innerHTML =
                '<i class="fa-solid fa-pause"></i>';

            startAutoScroll();

        } else {

            autoScrollBtn.innerHTML =
                '<i class="fa-solid fa-angles-down"></i>';

            cancelAnimationFrame(autoFrame);

        }

    });

}

/* =====================================
   AOS
===================================== */

if (typeof AOS !== "undefined") {

    AOS.init({

        duration: 900,
        once: true,
        easing: "ease-in-out"

    });

}

/* =====================================
   GLIGHTBOX
===================================== */

if (typeof GLightbox !== "undefined") {

    GLightbox({

        selector: ".glightbox"

    });

}

/* =====================================
   COPY REKENING
===================================== */

const copyButtons = document.querySelectorAll(".copy-btn");

copyButtons.forEach(button => {

    button.addEventListener("click", () => {

        const rekening = button.dataset.copy;

        navigator.clipboard.writeText(rekening).then(() => {

            const oldText = button.innerHTML;

            button.innerHTML = "✓ Berhasil Disalin";

            setTimeout(() => {

                button.innerHTML = oldText;

            }, 2000);

        });

    });

});

/* =====================================
   BOTTOM NAVIGATION ACTIVE
===================================== */

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".bottom-nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;
        const height = section.offsetHeight;

        if (scrollY >= top && scrollY < top + height) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});

/* =====================================
   ANIMASI ANGKA COUNTDOWN
===================================== */

const countItems = document.querySelectorAll(".count-item h1");

countItems.forEach(item => {

    item.style.transition = "0.3s";

});

setInterval(() => {

    countItems.forEach(item => {

        item.classList.add("pulse");

        setTimeout(() => {

            item.classList.remove("pulse");

        }, 300);

    });

}, 1000);

/* =====================================
   PARALLAX HERO
===================================== */

window.addEventListener("scroll", () => {

    const hero = document.querySelector(".hero");

    if (hero) {

        hero.style.backgroundPositionY =
            window.pageYOffset * 0.4 + "px";

    }

});
