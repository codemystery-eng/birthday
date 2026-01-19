const targetDate = new Date('January 20, 2026 00:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.getElementById('days').innerText = "00";
        document.getElementById('hours').innerText = "00";
        document.getElementById('minutes').innerText = "00";
        document.getElementById('seconds').innerText = "00";
        document.getElementById('btn-to-birthday').disabled = false;
        document.getElementById('countdown-sub').innerText = "The magic is ready!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

// Check every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Navigation
const pages = {
    countdown: document.getElementById('page-countdown'),
    birthday: document.getElementById('page-birthday'),
    letter: document.getElementById('page-letter')
};

function showPage(pageName) {
    Object.values(pages).forEach(p => p.classList.remove('active'));
    pages[pageName].classList.add('active');

    if (pageName === 'birthday') {
        startConfetti();
    }
}

document.getElementById('btn-to-birthday').addEventListener('click', () => showPage('birthday'));
document.getElementById('btn-to-letter').addEventListener('click', () => showPage('letter'));
document.getElementById('btn-back-to-start').addEventListener('click', () => showPage('countdown'));

// Simple Confetti effect
function startConfetti() {
    const container = document.getElementById('confetti');
    container.innerHTML = '';
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 3 + 's';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        container.appendChild(confetti);
    }
}

// Adding some styles for confetti pieces dynamically
const style = document.createElement('style');
style.textContent = `
    .confetti-piece {
        position: absolute;
        width: 10px;
        height: 20px;
        background: red;
        top: -20px;
        opacity: 0.7;
        animation: fall 3s linear infinite;
    }
    @keyframes fall {
        to { transform: translateY(100vh) rotate(720deg); }
    }
`;
document.head.appendChild(style);
