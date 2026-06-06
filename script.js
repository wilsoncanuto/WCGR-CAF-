// SPA Navigation Logic
function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
        item.classList.remove('active');
    });
    const navItems = document.querySelectorAll('.bottom-nav-item');
    if(pageId === 'home') navItems[0].classList.add('active');
    if(pageId === 'menu') navItems[1].classList.add('active');
    if(pageId === 'booking') navItems[2].classList.add('active');
    if(pageId === 'contact') navItems[3].classList.add('active');
    window.scrollTo(0, 0);
}

// Reservation Flow Logic
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Collect values
        const name = document.getElementById('resName').value;
        const date = document.getElementById('resDate').value;
        const time = document.getElementById('resTime').value;
        const people = document.getElementById('resPeople').value;
        const rawWhatsapp = document.getElementById('resWhatsApp').value;
        
        // Clean WhatsApp number
        const cleanedNumber = rawWhatsapp.replace(/\D/g, '');
        
        // Format the message
        const message = 
`☕ *WCGR CAFÉ - COMPROVANTE DE RESERVA* ☕
--------------------------------------
👤 *Cliente:* ${name}
📅 *Data:* ${date}
⏰ *Horário:* ${time}
👥 *Pessoas:* ${people}
--------------------------------------
✅ Sua mesa está garantida! Apresente este comprovante ao chegar. Estamos ansiosos para recebê-lo.`;

        // Encode for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Redirect to WhatsApp
        const whatsappUrl = `https://wa.me/${cleanedNumber}?text=${encodedMessage}`;
        window.open(whatsappUrl, '_blank');
        
        alert('Sua reserva foi gerada e o comprovante foi enviado para o seu WhatsApp!');
        this.reset();
    });
}

// Particle System Logic
const canvas = document.getElementById('particle-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 40;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.size = Math.random() * 2 + 1;
            this.speedY = (Math.random() * 0.5 + 0.2) * (prefersReducedMotion ? 0.1 : 1);
            this.speedX = (Math.random() * 0.2 - 0.1) * (prefersReducedMotion ? 0.1 : 1);
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            
            if (this.y < -10) {
                this.init();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 191, 105, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    initParticles();
    animate();
}