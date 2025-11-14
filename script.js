// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                }
            }
        });
    });

    // Create floating particles
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = Math.random() * 10 + 10 + 's';
        particlesContainer.appendChild(particle);
    }

    // Skill bar animation
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target.querySelector('.skill-progress');
                const progress = progressBar.getAttribute('data-progress');
                progressBar.style.setProperty('--progress', progress + '%');
                progressBar.style.animation = 'fillProgress 2s ease forwards';
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.skill-card').forEach(card => {
        skillObserver.observe(card);
    });

    // Card animation on scroll
    const cards = document.querySelectorAll('.skill-card, .service-card, .about-card');
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(50px)';
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        cardObserver.observe(card);
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff6584';
            } else {
                input.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
        
        if (isValid) {
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });

    // Typing effect for hero text
    const typingText = document.querySelector('.typing-text');
    const text = typingText.textContent;
    typingText.textContent = '';
    let i = 0;

    function typeWriter() {
        if (i < text.length) {
            typingText.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }

    setTimeout(typeWriter, 500);

    // Add hover effect to navbar brand
    const navbarBrand = document.querySelector('.navbar-brand');
    navbarBrand.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    navbarBrand.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });

    // Parallax effect on hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.hero-content');
        if (parallax) {
            parallax.style.transform = 'translateY(' + scrolled * 0.5 + 'px)';
        }
    });
});




const textArray = [
 "Web Developer",
 "Front-end Developer",
 "Back-end Developer",
 "UI/UX Designer",
 "Project Manager",
 "Content Creater",
 "Freelancer",
 
];

let i = 0, j = 0, current = "", del = false;

function type() {
  const el = document.querySelector(".typing");
  const word = textArray[i];

  if (!del) {
    current = word.slice(0, j++);
  } else {
    current = word.slice(0, j--);
  }

  el.textContent = current;

  if (!del && j === word.length + 1) {
    del = true;
    setTimeout(type, 1000);
    return;
  }

  if (del && j === 0) {
    del = false;
    i = (i + 1) % textArray.length;
  }

  setTimeout(type, del ? 70 : 120);
}
type();


document.querySelectorAll('.skill-bar span').forEach(bar=>{
  let val = bar.getAttribute('data-progress');
  bar.style.setProperty('--skill-progress', val + '%');
});


document.addEventListener('mousemove', e => {
  document.body.style.setProperty('--glow-x', e.clientX + 'px');
  document.body.style.setProperty('--glow-y', e.clientY + 'px');
});
document.addEventListener('touchmove', e => {
  const t = e.touches[0];
  document.body.style.setProperty('--glow-x', t.clientX + 'px');
  document.body.style.setProperty('--glow-y', t.clientY + 'px');
});



  const reveals = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 100;

      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('active');
      } else {
        reveals[i].classList.remove('active');
      }
    }
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // initial check


window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

window.addEventListener("scroll", function(){
  document.querySelector(".navbar").classList.toggle("scrolled", window.scrollY > 50);
});

const skillCards = document.querySelectorAll('.skill-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const bar = entry.target.querySelector('.skill-bar span');
    const progress = bar.getAttribute('data-progress');

    if(entry.isIntersecting){
      // Add animation classes
      entry.target.classList.add('visible');
      bar.style.width = progress + '%';
    } else {
      // Remove animation so it can animate again
      entry.target.classList.remove('visible');
      bar.style.width = '0';
    }
  });
}, { threshold: 0.3 });

skillCards.forEach(card => observer.observe(card));

const aboutCards = document.querySelectorAll('.about-card');
const aboutImages = document.querySelectorAll('.about-img img');
const headings = document.querySelectorAll('.section-heading');
const stats = document.querySelectorAll('.stat-box');

const animateObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); // for repeat animation
    }
  });
},{ threshold: 0.3 });

aboutCards.forEach(card => animateObserver.observe(card));
aboutImages.forEach(img => animateObserver.observe(img));
headings.forEach(h => animateObserver.observe(h));
stats.forEach(s => animateObserver.observe(s));

const serviceCards = document.querySelectorAll('.service-card');

const serviceObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); // Repeat animation on scroll
    }
  });
},{ threshold: 0.3 });

serviceCards.forEach(card => serviceObserver.observe(card));


const processCards = document.querySelectorAll('.process-card');

const processObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); // Repeat animation on scroll
    }
  });
}, { threshold: 0.3 });

processCards.forEach(card => processObserver.observe(card));

const footer = document.querySelector('.footer');

const footerObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); // Re-animate on scroll
    }
  });
}, { threshold: 0.3 });

footerObserver.observe(footer);

const heroContent = document.querySelector('.hero-content');

const heroObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate');
    } else {
      entry.target.classList.remove('animate'); // repeat on scroll
    }
  });
}, { threshold: 0.3 });

heroObserver.observe(heroContent);

document.querySelectorAll('.skill-bar span').forEach(span=>{
  let value = span.getAttribute('data-progress');
  span.style.width = value + '%';
});