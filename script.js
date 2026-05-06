// Initialize Intersection Observer for Scroll Animations
document.addEventListener("DOMContentLoaded", () => {
    
    // Select all elements that need to be animated
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');

    // Create an Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'visible' class when the element comes into view
                entry.target.classList.add('visible');
                // Optional: Stop observing once the animation has triggered
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px"
    });

    // Observe each element
    animatedElements.forEach(element => {
        observer.observe(element);
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.8)';
            navbar.style.boxShadow = 'none';
        }
    });

    // To ensure hero content loads with animation immediately
    const heroContent = document.querySelector('.hero-content');
    setTimeout(() => {
        heroContent.classList.add('visible');
    }, 100);

    // Optional: Interactive glow effect on hero shoe based on mouse movement
    const heroSection = document.querySelector('.hero');
    const heroShoe = document.querySelector('.hero-shoe');

    if (window.innerWidth > 768) {
        heroSection.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            
            // Pauses the keyframe animation while interacting
            heroShoe.style.animation = 'none'; 
            heroShoe.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1.05)`;
        });

        heroSection.addEventListener('mouseleave', () => {
            // Restore animation and reset transform
            heroShoe.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
            setTimeout(() => {
                heroShoe.style.animation = 'float 6s ease-in-out infinite';
            }, 500); // Wait for transition to finish
        });
    }
});
