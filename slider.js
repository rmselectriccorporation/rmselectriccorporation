// ===============================
// RMS Hero Image Slider
// ===============================

const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".next");
const prev = document.querySelector(".prev");
const dotsContainer = document.querySelector(".dots");

let current = 0;
let timer;

// Create dots
slides.forEach((slide, index) => {

    const dot = document.createElement("span");

    dot.className = "dot";

    if(index===0)
        dot.classList.add("active");

    dot.addEventListener("click",()=>{

        showSlide(index);

    });

    dotsContainer.appendChild(dot);

});

const dots = document.querySelectorAll(".dot");

// Show slide

function showSlide(index){

    slides.forEach(slide=>{

        slide.classList.remove("active");

    });

    dots.forEach(dot=>{

        dot.classList.remove("active");

    });

    slides[index].classList.add("active");

    dots[index].classList.add("active");

    current=index;

}

// Next

function nextSlide(){

    current++;

    if(current>=slides.length)
        current=0;

    showSlide(current);

}

// Previous

function prevSlide(){

    current--;

    if(current<0)
        current=slides.length-1;

    showSlide(current);

}

next.addEventListener("click",()=>{

    nextSlide();

    restartTimer();

});

prev.addEventListener("click",()=>{

    prevSlide();

    restartTimer();

});

// Auto Slide

function startTimer(){

    timer=setInterval(nextSlide,4000);

}

function restartTimer(){

    clearInterval(timer);

    startTimer();

}

startTimer();

// Pause on hover

const slider=document.querySelector(".hero-slider");

slider.addEventListener("mouseenter",()=>{

clearInterval(timer);

});

slider.addEventListener("mouseleave",()=>{

startTimer();

});

// Keyboard Support

document.addEventListener("keydown",(e)=>{

if(e.key==="ArrowRight"){

nextSlide();

restartTimer();

}

if(e.key==="ArrowLeft"){

prevSlide();

restartTimer();

}

});