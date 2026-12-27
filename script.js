const menuBtn = document.getElementById('menuBtn');
const mobileDropdown = document.getElementById('mobileDropdown');

menuBtn.addEventListener('click', () => {
    mobileDropdown.classList.toggle('open');
});

document.querySelectorAll('.mobile-dropdown a').forEach(link => {
    link.addEventListener('click', () => {
        mobileDropdown.classList.remove('open');
    });
});

const roles = ["Full-Stack Development", "Java & DSA", "MERN Stack Web Apps", "Problem Solving"];
let roleIdx = 0;
let charIdx = 0;
let deleting = false;
const roleEl = document.getElementById('role');

function runTyping() {
    const word = roles[roleIdx];
    roleEl.textContent = deleting ? word.substring(0, charIdx - 1) : word.substring(0, charIdx + 1);
    charIdx += deleting ? -1 : 1;

    let delay = deleting ? 50 : 100;
    if (!deleting && charIdx === word.length) {
        delay = 1600;
        deleting = true;
    } else if (deleting && charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        delay = 350;
    }
    setTimeout(runTyping, delay);
}
runTyping();

const revealEls = document.querySelectorAll('.reveal-up');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-item-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 160) {
            current = sec.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userName = document.getElementById('name').value;
    formStatus.textContent = `Thanks ${userName}! Your message has been sent.`;
    contactForm.reset();
    setTimeout(() => {
        formStatus.textContent = '';
    }, 4000);
});

const videoModal = document.getElementById('videoModal');
const modalVideo = document.getElementById('modalVideo');
videoModal.addEventListener('hidden.bs.modal', () => {
    modalVideo.pause();
});

// 1. Top Scroll Progress Bar
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = `${percent}%`;
});

// 2. Card Mouse Spotlight Effect
document.querySelectorAll('.glass-card, .project-box').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// 3. Interactive Developer Terminal
const terminalInput = document.getElementById('terminalInput');
const terminalOutput = document.getElementById('terminalOutput');
const terminalModal = document.getElementById('terminalModal');

const commands = {
    help: "Available commands: <span class='cmd-hint'>about</span>, <span class='cmd-hint'>skills</span>, <span class='cmd-hint'>projects</span>, <span class='cmd-hint'>dsa</span>, <span class='cmd-hint'>contact</span>, <span class='cmd-hint'>clear</span>",
    about: "Deepak Adlak — B.Tech CSE Student at BIST Bhopal (CGPA: 7.34). Passionate about Java, DSA & MERN Stack.",
    skills: "Languages: Java, C/C++, JS | Web: HTML, CSS, React, Node, Express | DB: MySQL, MongoDB",
    projects: "1. Kaamgar - Connect (Full-Stack Marketplace) | 2. College Information System (SQL Web Portal)",
    dsa: "300+ Problems Solved: 100+ LeetCode (2025 & 2026 50-Day Badges), 150+ GFG, 50+ CodeChef.",
    contact: "Email: dadlak908@gmail.com | Phone: +91 9098339896 | Bhopal, MP"
};

terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = terminalInput.value.trim().toLowerCase();
        if (!cmd) return;

        terminalOutput.innerHTML += `<p class="term-line"><span class="prompt">deepak@dev:~$</span> ${cmd}</p>`;

        if (cmd === 'clear') {
            terminalOutput.innerHTML = '';
        } else if (commands[cmd]) {
            terminalOutput.innerHTML += `<p class="term-line muted">${commands[cmd]}</p>`;
        } else {
            terminalOutput.innerHTML += `<p class="term-line muted">Command not found: '${cmd}'. Type <span class='cmd-hint'>help</span>.</p>`;
        }

        terminalInput.value = '';
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
    }
});

// Terminal khulte hi input par auto-focus aur Ctrl+K shortcut
terminalModal.addEventListener('shown.bs.modal', () => terminalInput.focus());
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        bootstrap.Modal.getOrCreateInstance(terminalModal).toggle();
    }
});