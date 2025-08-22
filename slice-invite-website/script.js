document.addEventListener("DOMContentLoaded", () => {
    // Copy button functionality
    const copyButton = document.getElementById("copyButton");
    const inviteCode = document.getElementById("inviteCode");
    const redirectLink = "https://t.sliceit.com/s?c=sqS9j5S&ic=MDEJA67321";

    if (copyButton && inviteCode) {
        copyButton.addEventListener("click", () => {
            const codeToCopy = inviteCode.textContent;
            navigator.clipboard.writeText(codeToCopy).then(() => {
                // Visual feedback for copy action
                copyButton.textContent = "Copied!";
                copyButton.classList.add("copied");
                
                // Redirect to Slice app after a short delay
                setTimeout(() => {
                    window.location.href = redirectLink;
                }, 1500);
                
                // Add pulse animation to the code
                inviteCode.classList.add("pulse");
                setTimeout(() => {
                    inviteCode.classList.remove("pulse");
                }, 1000);
            }).catch(err => {
                console.error("Failed to copy: ", err);
                copyButton.textContent = "Error!";
                setTimeout(() => {
                    copyButton.textContent = "Copy Code";
                }, 2000);
            });
        });
    }

    // Intersection Observer for fade-in animations on scroll
    const sections = document.querySelectorAll("section");
    const faqItems = document.querySelectorAll(".faq-item");
    const featureItems = document.querySelectorAll("#features ul li");

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    // Observer for sections
    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer for FAQ items with staggered delay
    const faqObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = "translateY(0)";
                }, index * 150); // Staggered animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer for feature items with staggered delay
    const featureObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = "translateY(0)";
                }, index * 150); // Staggered animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply observers
    sections.forEach(section => {
        if (section.id !== "hero") { // Skip hero section as it has its own animations
            section.style.opacity = 0;
            section.style.transform = "translateY(30px)";
            section.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
            sectionObserver.observe(section);
        }
    });

    faqItems.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = "translateY(20px)";
        item.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        faqObserver.observe(item);
    });

    featureItems.forEach(item => {
        item.style.opacity = 0;
        item.style.transform = "translateY(20px)";
        item.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        featureObserver.observe(item);
    });

    // Add parallax effect to floating elements
    const handleMouseMove = (e) => {
        const floatingElements = document.querySelectorAll('.floating-element');
        
        floatingElements.forEach((elem, index) => {
            const speed = index * 0.01 + 0.03;
            const x = (window.innerWidth - e.pageX * speed) / 100;
            const y = (window.innerHeight - e.pageY * speed) / 100;
            
            elem.style.transform = `translateX(${x}px) translateY(${y}px)`;
        });
    };

    document.addEventListener('mousemove', handleMouseMove);

    // Add pulse animation to the invitation code on page load
    setTimeout(() => {
        if (inviteCode) {
            inviteCode.classList.add("pulse");
            setTimeout(() => {
                inviteCode.classList.remove("pulse");
            }, 1000);
        }
    }, 1500);
});



// Add 3D tilt effect to the code container
const codeContainer = document.querySelector('.code-container');
if (codeContainer) {
    codeContainer.addEventListener('mousemove', (e) => {
        const rect = codeContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const tiltX = (y - centerY) / 10;
        const tiltY = (centerX - x) / 10;
        
        codeContainer.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    codeContainer.addEventListener('mouseleave', () => {
        codeContainer.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
}

// Add scroll progress indicator
const createScrollIndicator = () => {
    const indicator = document.createElement('div');
    indicator.className = 'scroll-indicator';
    indicator.style.position = 'fixed';
    indicator.style.top = '0';
    indicator.style.left = '0';
    indicator.style.height = '4px';
    indicator.style.width = '0%';
    indicator.style.background = 'linear-gradient(to right, #ff00cc, #3333ff)';
    indicator.style.zIndex = '2000';
    indicator.style.transition = 'width 0.2s ease-out';
    document.body.appendChild(indicator);
    
    window.addEventListener('scroll', () => {
        const scrollTotal = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (window.scrollY / scrollTotal) * 100;
        indicator.style.width = `${scrollProgress}%`;
    });
};

createScrollIndicator();

// Add smooth scroll for navigation links
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for header height
                behavior: 'smooth'
            });
        }
    });
});

// Add hover effect for navigation links
navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'translateY(-3px)';
        link.style.transition = 'transform 0.3s ease';
    });
    
    link.addEventListener('mouseleave', () => {
        link.style.transform = 'translateY(0)';
    });
});

// Create floating particles in the hero section
const createParticles = () => {
    const hero = document.getElementById('hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random styles
        particle.style.position = 'absolute';
        particle.style.width = `${Math.random() * 10 + 3}px`;
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(255, 255, 255, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        
        // Animation
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite alternate`;
        
        hero.appendChild(particle);
    }
};

createParticles();

