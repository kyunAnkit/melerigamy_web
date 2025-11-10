document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('nav');
    
    navToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // 2. Animated Counter for Achievements Section
    const counters = document.querySelectorAll('.counter');
    const achievementsSection = document.getElementById('achievements');
    let countersAnimated = false;

    // Function to start the counter animation
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const count = 0;
        const duration = 2000; // 2 seconds
        
        // Calculate the step based on the target value for a smoother animation
        const step = target / (duration / 10); 

        const updateCount = () => {
            let currentCount = +counter.innerText.replace(/,/g, '');
            
            if (currentCount < target) {
                // Determine the next value, ensuring it doesn't overshoot the target
                let nextCount = currentCount + step;
                if (nextCount > target) {
                    nextCount = target;
                }
                
                // Use a simple number format
                counter.innerText = Math.ceil(nextCount).toLocaleString(); 
                
                // Request the next frame
                requestAnimationFrame(updateCount);
            } else {
                // Final value is exactly the target, formatted
                counter.innerText = target.toLocaleString(); 
            }
        };

        updateCount();
    };

    // Intersection Observer to start animation when section is in view
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                counters.forEach(animateCounter);
                countersAnimated = true; // Prevents re-animating on scroll
                observer.unobserve(achievementsSection); // Stop observing after animation starts
            }
        });
    }, {
        threshold: 0.5 // Start when 50% of the section is visible
    });

    if (achievementsSection) {
        observer.observe(achievementsSection);
    }

    // 3. Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Hide mobile menu on link click
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
            }

            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});