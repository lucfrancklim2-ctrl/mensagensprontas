document.addEventListener('DOMContentLoaded', () => {
    // Add simple animation observer for scroll reveals
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Initial setup for animated elements
    const elementsToAnimate = document.querySelectorAll('.card, .benefit-item, .stat-box, .module-item');
    
    elementsToAnimate.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) ${index * 0.1}s`;
        observer.observe(el);
    });

    const revealLeft = document.querySelectorAll('.reveal-left');
    revealLeft.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(-50px)';
        el.style.transition = `all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)`;
        observer.observe(el);
    });

    const revealRight = document.querySelectorAll('.reveal-right');
    revealRight.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateX(50px)';
        el.style.transition = `all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1) 0.2s`;
        observer.observe(el);
    });

    // Chat mockups animation delay setup
    const chatBubbles = document.querySelectorAll('.chat-bubble');
    chatBubbles.forEach((bubble) => {
        bubble.style.opacity = '0';
        bubble.style.transform = 'translateY(10px)';
        observer.observe(bubble);
    });

    // Update the observer specifically for chat bubbles
    const chatObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Class-based delay (delay-1, delay-2, etc)
                let delay = 0;
                if (entry.target.classList.contains('delay-1')) delay = 0.2;
                if (entry.target.classList.contains('delay-2')) delay = 0.8;
                if (entry.target.classList.contains('delay-3')) delay = 1.4;
                if (entry.target.classList.contains('delay-4')) delay = 2.0;
                
                entry.target.style.transition = `all 0.5s ease-out ${delay}s`;
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                chatObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    chatBubbles.forEach(bubble => chatObserver.observe(bubble));

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
