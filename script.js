// Smooth scroll for navigation links

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', function(e) {

    e.preventDefault();

    const targetId = this.getAttribute('href').substring(1);

    document.getElementById(targetId).scrollIntoView({

      behavior: 'smooth'

    });

  });

});

// Highlight active menu item while scrolling

window.addEventListener('scroll', () => {

  let sections = document.querySelectorAll("section");

  let scrollPos = window.scrollY + 100;

  sections.forEach(section => {

    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {

      document.querySelectorAll(".nav-links a").forEach(link => {

        link.classList.remove("active");

      });

      document.querySelector(`.nav-links a[href="#${section.id}"]`).classList.add("active");

    }

  });

});

// Typing effect in Hero section

const text = " my digital portfolio";

let i = 0;

function typingEffect() {

  if (i < text.length) {

    document.querySelector(".hero h2 span").innerHTML += text.charAt(i);

    i++;

    setTimeout(typingEffect, 100);

  }

}

typingEffect();

