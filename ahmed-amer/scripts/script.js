document.addEventListener("DOMContentLoaded", function () {
    // Options for the observer (which intersections to observe)
    let options = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    // Callback function to run when intersections are observed
    function handleIntersection(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }

    // Create an intersection observer
    let observer = new IntersectionObserver(handleIntersection, options);

    // Target elements to observe
    let targets = document.querySelectorAll('.animate-on-scroll');
    targets.forEach(target => observer.observe(target));
});

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth'
        });
    }
}