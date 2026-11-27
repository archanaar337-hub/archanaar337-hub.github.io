var typed = new Typed(".text", {
    strings: ["Full-Stack Developer", "AI Enthusiast", "Cybersecurity Learner", "Cloud Practitioner"],
    typeSpeed: 80,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
});
// Skills Section Scroll Animation
const skillsSection = document.querySelector('#skills');
const animatedElements = document.querySelectorAll(
    '.progress-line, .progress-line span, .progress-line span::after, .progress-line span::before, .Technical-bars .bar .info span, .progress-bar, .path, .radial-bar .percentage, .radial-bar .text'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Reset and replay animations when scrolled into view
            skillsSection.classList.remove('animate-skills');
            void skillsSection.offsetWidth; // trigger reflow
            skillsSection.classList.add('animate-skills');
        }
    });
}, { threshold: 0.3 });

if (skillsSection) {
    observer.observe(skillsSection);
}