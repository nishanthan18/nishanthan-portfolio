/* =====================================================
   CUSTOM CURSOR
===================================================== */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursor-ring');
let cx = 0, cy = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
    cx = e.clientX; cy = e.clientY;
    cursor.style.left = cx + 'px';
    cursor.style.top  = cy + 'px';
});

function lerpRing() {
    rx += (cx - rx) * 0.14;
    ry += (cy - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(lerpRing);
}
lerpRing();

document.querySelectorAll('a,button,.proj-card,.skill-card,.contact-card,.stat-pill,.f-btn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

/* =====================================================
   ANIMATED CANVAS BACKGROUND
===================================================== */
const canvas = document.getElementById('bg-canvas');
const ctx    = canvas.getContext('2d');
let W, H, pts = [], frame = 0;

function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', () => { resize(); initPts(); });

function initPts() {
    pts = [];
    const n = Math.min(90, Math.floor((W * H) / 14000));
    for (let i = 0; i < n; i++) {
        pts.push({
            x: Math.random() * W,
            y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.8 + 0.5,
            hue: [180, 270, 310, 200][Math.floor(Math.random()*4)]
        });
    }
}
initPts();

function drawCanvas() {
    ctx.clearRect(0, 0, W, H);
    frame++;

    // Nebula blobs
    const blobs = [
        { x: W * 0.15, y: H * 0.2,  r: W * 0.25, c: 'rgba(0,245,196,0.025)' },
        { x: W * 0.8,  y: H * 0.3,  r: W * 0.2,  c: 'rgba(123,97,255,0.03)' },
        { x: W * 0.5,  y: H * 0.8,  r: W * 0.22, c: 'rgba(255,78,205,0.02)' },
    ];
    blobs.forEach(b => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.c);
        g.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = g;
        ctx.fill();
    });

    // Particles
    pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        // Mouse repulsion
        const dx = cx - p.x, dy = cy - p.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) { p.x -= dx / dist * 0.4; p.y -= dy / dist * 0.4; }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue},80%,60%,0.6)`;
        ctx.fill();
    });

    // Connections
    for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
            const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
            const d = Math.sqrt(dx*dx + dy*dy);
            if (d < 130) {
                const op = (1 - d/130) * 0.15;
                ctx.beginPath();
                ctx.moveTo(pts[i].x, pts[i].y);
                ctx.lineTo(pts[j].x, pts[j].y);
                ctx.strokeStyle = `rgba(0,245,196,${op})`;
                ctx.lineWidth = 0.6;
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(drawCanvas);
}
drawCanvas();

/* =====================================================
   SCROLL PROGRESS
===================================================== */
window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('progress').style.width = (window.scrollY / h * 100) + '%';
    // Nav scroll state
    document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 50);
});

/* =====================================================
   REVEAL ON SCROLL
===================================================== */
const revObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add('visible'), i * 60);
            revObs.unobserve(e.target);
        }
    });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* =====================================================
   COUNTERS
===================================================== */
const cntObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = +el.dataset.target;
        const suffix = el.dataset.suffix || '+';
        let n = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const tick = setInterval(() => {
            n = Math.min(n + step, target);
            el.textContent = n + suffix;
            if (n >= target) clearInterval(tick);
        }, 30);
        cntObs.unobserve(el);
    });
}, { threshold: 0.6 });
document.querySelectorAll('[data-target]').forEach(el => cntObs.observe(el));

/* =====================================================
   MAGNETIC SKILL CARDS
===================================================== */
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 100;
        const y = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
    });
});

/* =====================================================
   PROJECT FILTERS
===================================================== */
const fBtns = document.querySelectorAll('.f-btn');
const pCards = document.querySelectorAll('.proj-card');

fBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        fBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        pCards.forEach(c => {
            const show = cat === 'all' || c.dataset.category === cat;
            c.style.display = show ? 'flex' : 'none';
        });
    });
});

/* =====================================================
   PROJECT MODAL
   (ids below match the onclick="openModal('id')" calls in index.html)
===================================================== */
const PROJECTS = {
    codesage: {
        type: 'GENERATIVE AI · 2026',
        title: 'CodeSage AI — Intelligent Code Review Assistant',
        desc: 'An AI-powered code review platform using Groq and Gemini LLMs to detect bugs, security vulnerabilities, and optimize code, with documentation and test generation. Integrated Supabase authentication with Google OAuth for secure user access.',
        feats: ['Bug & security vulnerability detection','Code optimization suggestions','Auto-generated documentation','Test generation workflow','Supabase auth + Google OAuth','Groq & Gemini LLM backends']
    },
    arogyam: {
        type: 'HEALTHCARE AI · 2025',
        title: 'Arogyam.ai — Personalized Healthcare Advisor',
        desc: 'A doctor–patient consultation platform with role-based dashboards, secure real-time chat, multilingual translation, and intelligent query routing across medical specializations.',
        feats: ['Role-based dashboards (doctor/patient)','Secure real-time chat','Google Cloud Translation for multilingual support','Specialization-based query routing','Dockerized deployment','Hugging Face Transformers integration']
    },
    fraud: {
        type: 'MACHINE LEARNING · 2024',
        title: 'ShieldFinance — Financial Fraud Detection',
        desc: 'An LSTM-based fraud detection model trained on financial transaction data. Preprocessed transaction records, trained and evaluated the model, and shipped a Streamlit frontend to flag fraudulent withdrawals exceeding a set threshold.',
        feats: ['LSTM sequence model (Keras/TensorFlow)','Feature engineering pipeline','Threshold-based fraud flagging','Model scaler + saved .keras/.h5 artifacts','Streamlit prediction frontend','Trained on transaction history dataset']
    },
    wifi: {
        type: 'NETWORK SECURITY · 2024',
        title: 'Rogue Wi-Fi & Packet Analyzer',
        desc: 'A dual-module network security system detecting rogue access points and performing real-time packet classification to identify anomalies and threats.',
        feats: ['Rogue access point detection (ESP32)','Real-time packet capture & classification (Scapy)','ML-based anomaly detection','Streamlit monitoring dashboard']
    },
    attrition: {
        type: 'MACHINE LEARNING · 2024',
        title: 'Employee Attrition Prediction',
        desc: 'A supervised machine learning project using the IBM HR Analytics dataset to analyze and predict employee attrition patterns.',
        feats: ['Data preprocessing pipeline','Feature engineering','Exploratory data analysis','Supervised model training','Cross-validation & evaluation','Feature importance analysis']
    },
    profile: {
        type: 'DATA / NLP',
        title: 'Profile Matrix — Resume Analyzer & Shortlisting Tool',
        desc: 'A fully offline, rule-based resume parser and candidate shortlisting app. No external AI/LLM API is used — extraction runs entirely on regex, date parsing, and a built-in keyword database. Computes stack-wise and merged total experience, and flags fields it could not confidently detect instead of leaving them blank.',
        feats: ['Multi-column PDF/DOCX parsing incl. hyperlink-only contact links','Stack-wise experience breakdown (not one inflated total)','Overlap-aware total experience calculation','Project & tech-stack extraction table','Multi-resume shortlisting with CSV export','Dark/light theme toggle']
    },
    chatnexus: {
        type: 'GENERATIVE AI',
        title: 'ChatNexus — AI Website Analyzer',
        desc: 'A Streamlit app that scrapes any given URL and lets you have a conversation with its content using the Gemini API. Extracts article text, title, and publish metadata, then answers follow-up questions grounded in that page.',
        feats: ['URL content extraction (newspaper3k)','Gemini-powered Q&A over page content','Persistent chat history per session','Live analytics: questions asked & sites analyzed','Custom Streamlit UI/theming']
    },
    cryptoverse: {
        type: 'WEB APP',
        title: 'Cryptoverse — Crypto Market Tracker',
        desc: 'A JavaScript web app for browsing live cryptocurrency market data — prices, market cap, and coin details — in a clean, browsable interface.',
        feats: ['Live crypto market data','Coin listing & detail views','Responsive JavaScript frontend']
    }
};

function openModal(id) {
    const p = PROJECTS[id]; if (!p) return;
    document.getElementById('mType').textContent = p.type;
    document.getElementById('mTitle').textContent = p.title;
    document.getElementById('mDesc').textContent = p.desc;
    document.getElementById('mFeats').innerHTML = p.feats.map(f =>
        `<div class="modal-feat"><i class="fas fa-check-circle"></i>${f}</div>`).join('');
    document.getElementById('projModal').classList.add('show');
}
function closeModal() { document.getElementById('projModal').classList.remove('show'); }
document.getElementById('projModal').addEventListener('click', e => { if(e.target.id==='projModal') closeModal(); });
window.openModal = openModal;
window.closeModal = closeModal;

/* =====================================================
   COMMAND PALETTE
===================================================== */
function openCmd() {
    document.getElementById('cmdPalette').classList.add('show');
    setTimeout(() => document.getElementById('cmdInput').focus(), 80);
}
function closeCmd() { document.getElementById('cmdPalette').classList.remove('show'); }
function closeOutside(e) { if(e.target.id==='cmdPalette') closeCmd(); }

document.getElementById('cmdInput').addEventListener('input', function() {
    const val = this.value.toLowerCase();
    document.querySelectorAll('.cmd-item').forEach(el => {
        el.style.display = el.textContent.toLowerCase().includes(val) ? 'flex' : 'none';
    });
});

document.addEventListener('keydown', e => {
    if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k') { e.preventDefault(); openCmd(); }
    if (e.key==='Escape') { closeCmd(); closeModal(); }
});

function cmdGo(target) {
    closeCmd();
    document.querySelector(target)?.scrollIntoView({ behavior:'smooth' });
}
window.openCmd = openCmd; window.closeCmd = closeCmd; window.closeOutside = closeOutside; window.cmdGo = cmdGo;

/* =====================================================
   TERMINAL
===================================================== */
const tInput  = document.getElementById('termInput');
const tOutput = document.getElementById('termOutput');

const COMMANDS = {
    help:       () => `Commands: about | skills | projects | experience | contact | stack | status | clear`,
    about:      () => `AI/ML & Data Analytics developer — B.Tech (AI & DS), Sri Eshwar College of Engineering, 2022-2026.`,
    skills:     () => `Python · ML · GenAI · RAG · LLMs · SQL · Streamlit · Flask · Django · Pandas`,
    stack:      () => `→ AI: Scikit-learn · TensorFlow · ChromaDB · Ollama\n→ Web: Streamlit · Flask · Supabase · React`,
    projects:   () => `CodeSage AI · Arogyam.ai · ShieldFinance · Rogue Wi-Fi Detector · Attrition Predictor · Profile Matrix · ChatNexus · Cryptoverse`,
    experience: () => `Sourcesys Technologies → V3 Analytics → CodSoft → RV Tech Learn`,
    contact:    () => `nishanthangs209@gmail.com · github.com/nishanthan18`,
    status:     () => `→ B.Tech (AI & DS) — graduated 2026\n→ Sri Eshwar College of Engineering\n→ Available for full-time opportunities`,
    clear:      () => '__clear__'
};

function addLine(text, cls) {
    text.split('\n').forEach(line => {
        const d = document.createElement('div');
        d.className = cls || 't-dim';
        d.textContent = line;
        tOutput.insertBefore(d, tInput.parentElement);
    });
    tOutput.scrollTop = tOutput.scrollHeight;
}

tInput.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    const cmd = tInput.value.trim().toLowerCase();
    if (!cmd) return;
    addLine('$ ' + cmd, 't-dim');
    tInput.value = '';

    const fn = COMMANDS[cmd];
    if (!fn) { addLine(`command not found: ${cmd}. Try "help"`, 't-pink'); return; }
    const res = fn();
    if (res === '__clear__') {
        Array.from(tOutput.children).forEach(c => { if(c !== tInput.parentElement) c.remove(); });
    } else {
        addLine(res, 't-green');
    }
});

/* =====================================================
   ACTIVE NAV
===================================================== */
const secs = document.querySelectorAll('section[id]');
const navAs = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let cur = '';
    secs.forEach(s => { if (window.scrollY >= s.offsetTop - 200) cur = s.id; });
    navAs.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
}, { passive: true });

/* =====================================================
   MOBILE MENU → reuse cmd palette
===================================================== */
document.querySelector('.mobile-toggle')?.addEventListener('click', openCmd);

/* =====================================================
   TILT PROJECT CARDS
===================================================== */
document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-8px) rotateX(${(-y*6).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg)`;
        card.style.transformOrigin = 'center center';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

/* =====================================================
   INITIAL LOG
===================================================== */
console.log('%cNISHANTHAN GS', 'font-size:20px;font-weight:900;color:#00f5c4;');
console.log('%cAI · ML · Data Analytics Developer', 'color:#7b61ff;font-size:12px;');
console.log('%cCtrl+K for command palette', 'color:#3d5070;font-size:11px;');