const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');
const backToTopButton = document.querySelector('.back-to-top');
const typingTarget = document.getElementById('typing-text');
const contactForm = document.querySelector('.contact-form');
const formNote = document.getElementById('form-note');
const revealItems = document.querySelectorAll('.reveal');
const downloadCvButton = document.getElementById('download-cv');

const typingPhrases = [
    'cross-platform mobile apps.',
    'clean Laravel backends.',
    'responsive web interfaces.'
];

let phraseIndex = 0;
let characterIndex = 0;
let isDeleting = false;

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        navLinks.classList.toggle('open');
    });

    navItems.forEach((item) => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

const setActiveNavLink = () => {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);

        if (!link) {
            return;
        }

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navItems.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
        }
    });
};

const updateBackToTopVisibility = () => {
    if (!backToTopButton) {
        return;
    }

    backToTopButton.classList.toggle('visible', window.scrollY > 420);
};

const typeText = () => {
    if (!typingTarget) {
        return;
    }

    const currentPhrase = typingPhrases[phraseIndex];
    const displayedText = currentPhrase.slice(0, characterIndex);
    typingTarget.textContent = displayedText;

    if (!isDeleting && characterIndex < currentPhrase.length) {
        characterIndex += 1;
        window.setTimeout(typeText, 90);
        return;
    }

    if (!isDeleting && characterIndex === currentPhrase.length) {
        isDeleting = true;
        window.setTimeout(typeText, 1400);
        return;
    }

    if (isDeleting && characterIndex > 0) {
        characterIndex -= 1;
        window.setTimeout(typeText, 45);
        return;
    }

    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    window.setTimeout(typeText, 250);
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, {
    threshold: 0.18,
    rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => {
    setActiveNavLink();
    updateBackToTopVisibility();
});

if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

if (contactForm && formNote) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        formNote.textContent = 'Message ready to send. Connect this form to your preferred email or backend service.';
        contactForm.reset();
    });
}

if (downloadCvButton) {
    downloadCvButton.addEventListener('click', () => {
        const cvContent = [
            'MARK GLEAN',
            'IT Graduate | Flutter & Laravel Developer',
            '',
            'Tagline',
            'Building mobile and web solutions',
            '',
            'Core Skills',
            '- Flutter',
            '- Laravel',
            '- Supabase',
            '- JavaScript',
            '- HTML',
            '- CSS',
            '',
            'Projects',
            '- HandyTayo',
            '- Car Rental Transaction Processing System',
            '- Flutter CRUD App with Supabase',
            '',
            'Contact',
            '- Email: markglean.dev@email.com',
            '- GitHub: github.com/markglean',
            '- LinkedIn: linkedin.com/in/markglean'
        ].join('\n');

        const blob = new Blob([cvContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');

        link.href = url;
        link.download = 'Mark-Glean-CV.txt';
        link.click();

        URL.revokeObjectURL(url);
    });
}

setActiveNavLink();
updateBackToTopVisibility();
typeText();