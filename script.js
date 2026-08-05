/* ==========================================
        MOBILE MENU
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle){

    menuToggle.addEventListener("click",()=>{

        navLinks.classList.toggle("active");

    });

}


/* Close menu after clicking */

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});



/* ==========================================
        STICKY NAVBAR
========================================== */

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY>50){

        header.style.boxShadow="0 10px 30px rgba(0,0,0,.10)";

    }else{

        header.style.boxShadow="0 5px 20px rgba(0,0,0,.06)";

    }

});



/* ==========================================
        BACK TO TOP
========================================== */

const backToTop=document.getElementById("backToTop");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        backToTop.style.display="flex";

    }else{

        backToTop.style.display="none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});



/* ==========================================
        PAGE LOADER
========================================== */

window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    loader.style.opacity="0";

    loader.style.visibility="hidden";

});



/* ==========================================
        SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});



/* ==========================================
        FAQ ACCORDION
========================================== */

const faqItems=document.querySelectorAll(".faq-item");

faqItems.forEach(item=>{

    const answer=item.querySelector("p");

    answer.style.display="none";

    item.addEventListener("click",()=>{

        const open=answer.style.display==="block";

        faqItems.forEach(i=>{

            i.querySelector("p").style.display="none";

        });

        answer.style.display=open?"none":"block";

    });

});



/* ==========================================
        SCROLL ANIMATION
========================================== */

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(

".why-card,.test-card,.process-card,.testimonial-card,.faq-item"

).forEach(el=>{

    el.classList.add("fade-up");

    observer.observe(el);

});



/* ==========================================
        ACTIVE MENU
========================================== */

const sections=document.querySelectorAll("section");
const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#"+current){

            link.classList.add("active");

        }

    });

});