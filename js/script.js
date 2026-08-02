const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let current = 0;

// Display the current slide
function showSlide(index){

    slides.forEach(slide=>slide.classList.remove("active"));
    dots.forEach(dot=>dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");

}

showSlide(current);

// Next button
document.querySelector(".next").addEventListener("click",()=>{

    current++;

    if(current>=slides.length){

        current=0;

    }

    showSlide(current);

});

// Previous button
document.querySelector(".prev").addEventListener("click",()=>{

    current--;

    if(current<0){

        current=slides.length-1;

    }

    showSlide(current);

});

// View Menu Button
document.getElementById("startBtn").addEventListener("click",()=>{

    document.getElementById("menu").scrollIntoView({

        behavior:"smooth"

    });

});

// Click image to enlarge
const viewer=document.getElementById("viewer");

const viewerImage=document.getElementById("viewerImage");

slides.forEach(slide=>{

    slide.addEventListener("click",()=>{

        viewer.style.display="flex";

        viewerImage.src=slide.src;

    });

});

// Close viewer
document.getElementById("close").addEventListener("click",()=>{

    viewer.style.display="none";

});

// Close by clicking background
viewer.addEventListener("click",(e)=>{

    if(e.target===viewer){

        viewer.style.display="none";

    }

});

// Keyboard support
document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        current++;

        if(current>=slides.length){

            current=0;

        }

        showSlide(current);

    }

    if(e.key==="ArrowLeft"){

        current--;

        if(current<0){

            current=slides.length-1;

        }

        showSlide(current);

    }

    if(e.key==="Escape"){

        viewer.style.display="none";

    }

});

/* ==========================
   FADE-IN ANIMATION
========================== */

const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add('show');

        }

    });

});

fadeElements.forEach(element => {

    observer.observe(element);

});

/* ==========================
   LOADING SCREEN
========================== */

window.addEventListener("load", function(){

    const loader = document.getElementById("loader");

    if(loader){

        setTimeout(function(){

            loader.classList.add("hide");

        }, 1000);

    }

});

/* ==========================
   SCROLL TO TOP BUTTON
========================== */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

/* ==========================
   PWA - SERVICE WORKER
========================== */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker.register("./service-worker.js")
            .then(() => {

                console.log("Service Worker Registered");

            })
            .catch(error => {

                console.log("Service Worker Registration Failed:", error);

            });

    });

}