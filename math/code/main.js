  document.addEventListener('DOMContentLoaded', function() {
            const hamburger = document.getElementById('hamburger');
            const navMenu = document.getElementById('nav-menu');
            if (hamburger) {
                hamburger.addEventListener('click', function() {
                    hamburger.classList.toggle('active');
                    navMenu.classList.toggle('active');
                });
            }
            
           
            const navLinks = document.querySelectorAll('.nav-menu a');
            navLinks.forEach(link => {
                link.addEventListener('click', function() {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
            const btnsecth = document.getElementById('btn-sec-th');
            const secth = document.getElementById('sec-th');
            const btnInfo = document.getElementById('btn-info');
            const aboutLink = document.getElementById('about');
            const homeLink = document.getElementById('home');
            const infoSection = document.getElementById('info');
            
            if (btnsecth && secth) {
                btnsecth.addEventListener('click', function() {
                    secth.scrollIntoView({ behavior: 'smooth' });
                });
            }




            if (btnInfo && infoSection) {
                btnInfo.addEventListener('click', function() {
                    infoSection.scrollIntoView({ behavior: 'smooth' });
                });
            }
            
            if (aboutLink && infoSection) {
                aboutLink.addEventListener('click', function() {
                    infoSection.scrollIntoView({ behavior: 'smooth' });
                });
            }
            
            if (homeLink) {
                homeLink.addEventListener('click', function() {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                });
            }
            
  
            window.addEventListener('scroll', function() {
                const header = document.getElementById('hed');
                if (window.scrollY > 50) {
                    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
                    header.style.top = '10px';
                } else {
                    header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
                    header.style.top = '15px';
                }
            });
            
   
            const images = document.querySelectorAll('img');
            images.forEach(img => {
       
                img.loading = 'lazy';
                
       
                if (!img.alt) {
                    img.alt = 'صورة الأستاذ سيف اللامي';
                }
            });
            
        
            window.addEventListener('resize', function() {
      
                if (window.innerWidth > 768) {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                }
            });
        });
        
       
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {

            document.querySelectorAll('*').forEach(el => {
                el.style.animation = 'none';
            });
        }