  (function() {

    emailjs.init('8Y5VAmBCs7yZVKus9');   
  })();


  document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();  

    emailjs.sendForm(service_y5umk7d,template_htvnjy5, this
    ).then(function() {
      alert("✅ Message Sent Successfully to Sugumaran J!");
    }, function(error) {
      console.error('EmailJS error:', error);
      alert("❌ Failed to send message. Try again!");
    });

    this.reset();  
  });

// ================= MOBILE NAVBAR TOGGLE =================
const menuBtn = document.getElementById('menu-btn');
const menuIcon = menuBtn.querySelector('i');
const navbar = document.getElementById('navbar');

menuBtn.addEventListener('click', () => {
  navbar.classList.toggle('active');
  menuIcon.classList.toggle('fa-bars');
  menuIcon.classList.toggle('fa-xmark');
});

// Close menu when clicking any nav link
document.querySelectorAll('#navbar a').forEach(link => {
  link.addEventListener('click', () => {
    navbar.classList.remove('active');
    menuIcon.classList.remove('fa-xmark');
    menuIcon.classList.add('fa-bars');
  });
});

// ================= TYPED TEXT EFFECT =================
document.addEventListener('DOMContentLoaded', function () {
  new Typed('.multiple-text', {
    strings: ['Web Developer!', 'Software Developer!', 'Full Stack Developer!', 'Editor!'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
  });
});

// ================= ACTIVE LINK ON SCROLL + STICKY HEADER =================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('#navbar a');
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  let scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    const sectionHeight = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      const activeLink = document.querySelector(`#navbar a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });

  // Sticky Navbar
  header.classList.toggle('sticky', scrollY > 100);
});

// ================= SCROLL REVEAL =================
ScrollReveal({
  distance: '80px',
  duration: 2000,
  delay: 200
});

ScrollReveal().reveal('.hero .content, .heading', { origin: 'top' });
ScrollReveal().reveal('.hero .image-box, .portfolio-box, .contact-form', { origin: 'bottom' });
ScrollReveal().reveal('.hero h1, .about-img', { origin: 'left' });
ScrollReveal().reveal('.hero p, .about-content', { origin: 'right' });

// ================= SMOOTH SCROLL =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});



ScrollReveal({
  distance: '60px',
  duration: 1600,
  delay: 200,
  reset: true
});

ScrollReveal().reveal('.heading', { origin: 'top' });
ScrollReveal().reveal('.edu-box, .certification-box, .portfolio-box', { interval: 150 });
ScrollReveal().reveal('.about-img', { origin: 'left' });
ScrollReveal().reveal('.about-content', { origin: 'right' });
ScrollReveal().reveal('.hero .content', { origin: 'top' });
ScrollReveal().reveal('.contact-card', { origin: 'bottom' });

// ✅ FOOTER BACK TO TOP FIX


window.addEventListener("scroll", () => {
  const topBtn = document.querySelector(".footer-iconTop");
  if (window.scrollY > 300) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

document.addEventListener("mousemove", e => {
  document.body.style.setProperty("--x", e.clientX + "px");
  document.body.style.setProperty("--y", e.clientY + "px");
});


