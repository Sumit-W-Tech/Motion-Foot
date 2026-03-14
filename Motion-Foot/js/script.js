document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. UI & NAVBAR LOGIC
    // ==========================================
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // ==========================================
    // 2. SCROLL ANIMATIONS (Intersection Observer)
    // ==========================================
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, { root: null, rootMargin: '0px 0px -50px 0px', threshold: 0.05 });

    document.querySelectorAll('.animate-on-scroll').forEach((elem) => {
        scrollObserver.observe(elem);
    });

    // ==========================================
    // 3. FORM SUBMISSION
    // ==========================================
    const enquiryForm = document.getElementById('enquiryForm');
    if(enquiryForm) {
        enquiryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const mobileInput = document.getElementById('mobileNumber').value.trim();
            if(!/^[0-9]{10}$/.test(mobileInput)) {
                alert("Please enter a valid 10-digit mobile number.");
                return; 
            }
            document.getElementById('formSuccess').classList.remove('d-none');
            setTimeout(() => {
                submitToWhatsApp();
                enquiryForm.reset();
                document.getElementById('formSuccess').classList.add('d-none');
            }, 1500);
        });
    }
});

function submitToWhatsApp() {
    const name = document.getElementById('fullName').value.trim() || 'Student';
    const countryCode = document.getElementById('countryCode').value;
    const mobile = document.getElementById('mobileNumber').value.trim();
    const courseElem = document.getElementById('course');
    const course = courseElem ? courseElem.options[courseElem.selectedIndex].value : '';
    let waMessage = `*New Admission Enquiry*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Mobile:* ${encodeURIComponent(countryCode + ' ' + mobile)}%0A*Course:* ${encodeURIComponent(course)}`;
    window.open(`https://wa.me/917774076503?text=${waMessage}`, '_blank');
}

// ==========================================
// 4. LIVE CHATBOT LOGIC
// ==========================================
const chatTrigger = document.getElementById('chatbot-trigger');
const chatWindow = document.getElementById('chatbot-window');
const chatClose = document.getElementById('chatbot-close');
const chatBody = document.getElementById('chat-body');
const chatInput = document.getElementById('chat-input');
const chatSend = document.getElementById('chat-send');

if(chatTrigger && chatWindow) {
    chatTrigger.addEventListener('click', () => {
        chatWindow.classList.add('active');
        chatTrigger.style.display = 'none'; 
    });
    chatClose.addEventListener('click', () => {
        chatWindow.classList.remove('active');
        setTimeout(() => { chatTrigger.style.display = 'block'; }, 300); 
    });
    chatSend.addEventListener('click', processUserMessage);
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') processUserMessage();
    });
}

function appendMessage(text, sender) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-msg');
    msgDiv.classList.add(sender === 'user' ? 'user-msg' : 'bot-msg');
    msgDiv.innerHTML = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendQuickReply(text) {
    if(chatInput) chatInput.value = text;
    processUserMessage();
}

function processUserMessage() {
    if(!chatInput) return;
    const userText = chatInput.value.trim();
    if (userText === "") return;

    appendMessage(userText, 'user');
    chatInput.value = '';

    const optionsDiv = document.querySelector('.chat-options');
    if(optionsDiv) optionsDiv.style.display = 'none';

    setTimeout(() => {
        let botReply = getBotResponse(userText.toLowerCase());
        appendMessage(botReply, 'bot');
    }, 600); 
}

function getBotResponse(input) {
    if (input.includes('course') || input.includes('animation') || input.includes('vfx')) {
        return "We offer professional courses in Graphic Design, 2D/3D Animation, VFX, and a B.VOC Degree! <br><br> <a href='index.html#courses' class='text-primary-yellow fw-bold'>Click here to view all courses.</a>";
    } 
    else if (input.includes('fee') || input.includes('cost') || input.includes('price')) {
        return "Our course fees depend on the duration (3 months to 3 years). We also offer easy EMI options! <br><br> Would you like to chat with our counselor on WhatsApp for exact pricing? <br> <a href='https://wa.me/917774076503' target='_blank' class='btn btn-success btn-sm mt-2'><i class='fab fa-whatsapp'></i> Yes, Chat Now</a>";
    }
    else if (input.includes('admission') || input.includes('apply') || input.includes('join')) {
        return "Admissions are currently open! You can fill out our quick enquiry form and our team will call you back. <br><br> <a href='contact.html' class='btn btn-primary-yellow btn-sm mt-2 text-dark'>Fill Enquiry Form</a>";
    }
    else {
        return "I am still learning, but our human experts would love to help you! <br><br> Please call us at <strong>8421311677</strong> or message us on WhatsApp. <br> <a href='https://wa.me/917774076503' target='_blank' class='btn btn-success btn-sm mt-2'><i class='fab fa-whatsapp'></i> Chat on WhatsApp</a>";
    }
}

// ==========================================
// 5. LIVE INTERACTIVE VFX BACKGROUND
// ==========================================
const canvas = document.getElementById('vfxCanvas');

if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];

    const mouse = { x: null, y: null, radius: 120 };
    window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
    window.addEventListener('mouseout', () => { mouse.x = null; mouse.y = null; });

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() * 1) - 0.5;
            this.speedY = (Math.random() * 1) - 0.5;
            // Particles will be mostly soft white, with a few yellow ones mixed in
            this.color = Math.random() > 0.3 ? 'rgba(255, 255, 255, 0.4)' : 'rgba(255, 222, 89, 0.7)';
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > width || this.x < 0) this.speedX *= -1;
            if (this.y > height || this.y < 0) this.speedY *= -1;

            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = dx * dx + dy * dy; // Faster math without square roots
                if (distance < mouse.radius * mouse.radius) {
                    let force = (mouse.radius - Math.sqrt(distance)) / mouse.radius;
                    this.x -= (dx / Math.sqrt(distance)) * force * 3;
                    this.y -= (dy / Math.sqrt(distance)) * force * 3;
                }
            }
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        // Capped at 80 particles for high performance on the dark background
        let numberOfParticles = Math.min(80, (width * height) / 15000); 
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a + 1; b < particles.length; b++) {
                let dx = particles[a].x - particles[b].x;
                let dy = particles[a].y - particles[b].y;
                let distance = dx * dx + dy * dy; 

                if (distance < 15000) {
                    let opacity = 1 - (distance / 15000);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animateInteractiveCanvas() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        connectParticles();
        requestAnimationFrame(animateInteractiveCanvas);
    }

    initParticles();
    animateInteractiveCanvas();
}