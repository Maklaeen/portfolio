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

const header = document.querySelector('.site-header');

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
        item.addEventListener('click', (e) => {
            // smooth scroll with offset to account for sticky header
            const href = item.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
                const target = document.querySelector(href);
                if (target) {
                    const headerOffset = header ? header.offsetHeight + 12 : 84;
                    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
                    window.scrollTo({ top, behavior: 'smooth' });
                }
                return;
            }

            navLinks.classList.remove('open');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });
}

// Use IntersectionObserver for active nav link to improve accuracy
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        const id = entry.target.getAttribute('id');
        const link = document.querySelector(`.nav-links a[href="#${id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
            navItems.forEach((item) => item.classList.remove('active'));
            link.classList.add('active');
        }
    });
}, { threshold: 0.5 });

sections.forEach((s) => sectionObserver.observe(s));

const updateBackToTopVisibility = () => {
    if (!backToTopButton) return;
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
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealItems.forEach((item) => revealObserver.observe(item));

window.addEventListener('scroll', () => updateBackToTopVisibility());

if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

if (contactForm && formNote) {
    contactForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        formNote.textContent = 'Sending message...';
        const formData = new FormData(contactForm);
        const payload = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };

        try {
            const res = await fetch('/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!res.ok) throw new Error('Server error');
            const json = await res.json();
            formNote.textContent = json.message || 'Message sent — thanks!';
            contactForm.reset();
        } catch (err) {
            formNote.textContent = 'Could not send message. If you are running locally, see README for the backend example.';
            console.error(err);
        }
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

updateBackToTopVisibility();
typeText();