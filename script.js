
document.addEventListener('DOMContentLoaded', () => {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        const setMenu = (isOpen) => {
            navLinks.classList.toggle('open', isOpen);
            menuToggle.classList.toggle('active', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
        };

        menuToggle.addEventListener('click', () => {
            setMenu(!navLinks.classList.contains('open'));
        });

        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });
    }

    // LIGHT / DARK MODE
    const themeToggle = document.getElementById('themeToggle');
    const root = document.documentElement;

    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');

        if (savedTheme === 'dark') {
            root.setAttribute('data-theme', 'dark');
            themeToggle.checked = true;
        }

        themeToggle.addEventListener('change', () => {
            if (themeToggle.checked) {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            } else {
                root.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // ABOUT CARDS
    const aboutCards = document.querySelectorAll('.about-card');

    aboutCards.forEach(card => {
        card.addEventListener('click', () => {
            const isOpen = card.classList.contains('is-open');

            card.classList.toggle('is-open', !isOpen);
            card.setAttribute('aria-expanded', String(!isOpen));
        });
    });

    // SKILLS TIMELINE ANIMATION
    const skillsSection = document.querySelector('#skills');

    if (skillsSection && 'IntersectionObserver' in window) {

        const timeline = skillsSection.querySelector('.skills-timeline');
        const timelineItems = skillsSection.querySelectorAll('.timeline-item');
        const heading = skillsSection.querySelector('.skills-heading');

        // Enable animation styles only after observer is ready
        root.classList.add('skills-animation-ready');

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    if (heading) {
                        heading.classList.add('is-visible');
                    }

                    if (timeline) {
                        timeline.classList.add('is-visible');
                    }

                    timelineItems.forEach((item, index) => {
                        item.style.transitionDelay = `${index * 150}ms`;
                        item.classList.add('is-visible');
                    });

                } else {

                    if (heading) {
                        heading.classList.remove('is-visible');
                    }

                    if (timeline) {
                        timeline.classList.remove('is-visible');
                    }

                    timelineItems.forEach(item => {
                        item.classList.remove('is-visible');
                        item.style.transitionDelay = '0ms';
                    });

                }

            });

        }, {
            threshold: 0.15
        });

        observer.observe(skillsSection);

    } else {

        // Fallback: keep everything visible
        document.querySelectorAll(
            '#skills .timeline-item, #skills .skills-heading'
        ).forEach(item => {
            item.classList.add('is-visible');
        });

    }

});


// LOADING SKELETON AND SECTION TRANSITIONS
(() => {
    // One skeleton per section, shaped like its content
    const bone = (type = '') => '<div class="bone ' + type + '"></div>';
    const text = bone('bone-short') + bone('bone-title') + bone() + bone() + bone('bone-short');
    const heading = '<div class="sk-head">' + bone('bone-short') + bone('bone-title') + '</div>';
    const shapes = {
        home: '<div>' + text + '</div>' + bone('bone-photo'),
        about: bone('bone-photo') + '<div>' + text + '</div>',
        skills: heading + '<div class="sk-grid sk-four">' + bone('bone-box').repeat(4) + '</div>',
        projects: heading + '<div class="sk-grid">' + bone('bone-box').repeat(2) + '</div>',
        contact: heading + '<div class="sk-head">' + bone() + bone() + bone('bone-short') + '</div>'
    };

    const skeletons = Object.entries(shapes).map(([id, html]) => {
        const el = document.createElement('div');
        el.className = 'section-skeleton sk-' + id;
        el.setAttribute('aria-hidden', 'true');
        el.innerHTML = html;
        document.getElementById(id).append(el);
        return el;
    });

    const hide = () => skeletons.forEach(el => {
        el.classList.add('is-done');
        setTimeout(() => el.remove(), 400);
    });
    // Stays for 1.5 seconds after loading so it is easy to see
    window.addEventListener('load', () => setTimeout(hide, 1500));
    setTimeout(hide, 4000);

    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
    }, { rootMargin: '0px 0px -20% 0px' });

    // Skills already has its own animation
    document.querySelectorAll('main > section:not(#skills)').forEach(section => {
        section.classList.add('reveal');
        sectionObserver.observe(section);
    });
})();
