// ======================================
// RMS Electric Corporation
// Gallery Filter
// ======================================

const filterButtons = document.querySelectorAll(".filter-btn");

const projects = document.querySelectorAll(".project");

filterButtons.forEach(button => {

button.addEventListener("click", ()=>{

// Remove active button

filterButtons.forEach(btn=>{

btn.classList.remove("active");

});

button.classList.add("active");

const filter = button.dataset.filter;

// Show all

if(filter==="all"){

projects.forEach(project=>{

project.style.display="block";

project.style.opacity="1";

});

return;

}

// Filter

projects.forEach(project=>{

if(project.classList.contains(filter)){

project.style.display="block";

setTimeout(()=>{

project.style.opacity="1";

},100);

}

else{

project.style.opacity="0";

setTimeout(()=>{

project.style.display="none";

},300);

}

});

});

});

// ======================================
// Fade In Animation
// ======================================

const galleryObserver = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

projects.forEach(project=>{

project.style.opacity="0";

project.style.transform="translateY(40px)";

project.style.transition=".6s";

galleryObserver.observe(project);

});