// ================================
// Portfolio JavaScript
// ================================

// Navbar Shadow on Scroll

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(8,17,31,0.98)";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.4)";

    } else {

        header.style.background = "rgba(8,17,31,0.9)";
        header.style.boxShadow = "none";

    }

});

// Smooth Button Animation

const button = document.querySelector("button");

if (button) {

    button.addEventListener("mouseenter", () => {
        button.style.transform = "scale(1.05)";
    });

    button.addEventListener("mouseleave", () => {
        button.style.transform = "scale(1)";
    });

}

// Scroll Reveal (Temporary)

const revealElements = document.querySelectorAll(".about, .hero");

window.addEventListener("scroll", reveal);

function reveal() {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0px)";

        }

    });

}

// Initial Styles

revealElements.forEach((element) => {

    element.style.opacity = "0";
    element.style.transform = "translateY(50px)";
    element.style.transition = "all 1s ease";

});

reveal();

// ================= Typing Animation =================

const roles = [
    "AI Developer",
    "Data Analytics Enthusiast",
    "Full Stack Learner",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!isDeleting) {

        typing.textContent = currentRole.substring(0, charIndex++);

        if (charIndex > currentRole.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1200);

            return;

        }

    } else {

        typing.textContent = currentRole.substring(0, charIndex--);

        if (charIndex < 0) {

            isDeleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();
// ================= Scroll Progress =================

window.addEventListener("scroll", () => {

    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = (scrollTop / scrollHeight) * 100;

    document.getElementById("progress-bar").style.width =
        progress + "%";

});
// ================= Certificate Popup =================

function openCertificate(image){

    const modal = document.getElementById("certificateModal");
    const popupImage = document.getElementById("popupImage");

    if(modal && popupImage){

        modal.style.display = "flex";
        popupImage.src = image;

    }

}

function closeCertificate(){

    const modal = document.getElementById("certificateModal");

    if(modal){

        modal.style.display = "none";

    }

}

document.addEventListener("DOMContentLoaded", function(){

    const modal = document.getElementById("certificateModal");

    if(modal){

        modal.addEventListener("click", function(e){

            if(e.target === modal){

                closeCertificate();

            }

        });

    }

});
const menu=document.getElementById("menu-toggle");

const nav=document.getElementById("navbar");

menu.addEventListener("click",()=>{

    nav.classList.toggle("active");

});