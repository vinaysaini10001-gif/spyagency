// Matrix/Grid Background Canvas
const initCanvas = () => {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height;

    const resize = () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const particles = [];
    const count = 40;

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1
        });
    }

    const drawGrid = () => {
        ctx.strokeStyle = 'rgba(57, 255, 20, 0.05)';
        ctx.lineWidth = 0.5;
        const spacing = 60;

        for (let x = 0; x < width; x += spacing) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }
        for (let y = 0; y < height; y += spacing) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
    };

    const animate = () => {
        ctx.clearRect(0, 0, width, height);
        drawGrid();

        ctx.fillStyle = 'rgba(57, 255, 20, 0.2)';
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0) p.x = width;
            if (p.x > width) p.x = 0;
            if (p.y < 0) p.y = height;
            if (p.y > height) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            // Connect nearby
            particles.forEach(p2 => {
                const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                if (dist < 150) {
                    ctx.strokeStyle = `rgba(57, 255, 20, ${0.1 * (1 - dist / 150)})`;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    };

    animate();
};

// Typing Animation
class TypeWriter {
    constructor(el, text, speed = 100) {
        this.el = el;
        this.text = text;
        this.speed = speed;
        this.index = 0;
    }

    type() {
        if (this.index < this.text.length) {
            this.el.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Stats Counter
const animateStats = () => {
    const stats = document.querySelectorAll('.stat-value');
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        let current = 0;
        const increment = target / 50;
        const update = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current);
                setTimeout(update, 20);
            } else {
                stat.textContent = target + '+';
            }
        };
        update();
    });
};

// World Map Canvas
const initMap = () => {
    const map = document.getElementById('map-container');
    if (!map) return;

    // Using a placeholder style for the interactive map
    const missions = [
        { name: "Op: Silent Echo", x: '25%', y: '30%', color: '#39FF14' },
        { name: "Op: Dark Web", x: '55%', y: '45%', color: '#39FF14' },
        { name: "Op: Red Sky", x: '80%', y: '25%', color: '#ff3914' },
        { name: "Op: Neon Rain", x: '65%', y: '70%', color: '#39FF14' },
    ];

    map.innerHTML = missions.map(m => `
        <div class="map-pip" style="left: ${m.x}; top: ${m.y}; background: ${m.color}">
            <div class="pip-label">${m.name}</div>
        </div>
    `).join('');
};

// Scroll Handler
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    initCanvas();
    initMap();
    animateStats();

    // Type hero headline
    const headline = document.querySelector('.hero-content h1');
    const text = headline.textContent;
    headline.textContent = '';
    new TypeWriter(headline, text, 80).type();

    const agentData = {
        'ghost': {
            name: 'GHOST',
            role: 'Digital Infiltration Specialist',
            stats: { stealth: '98%', tech: '99%', tactical: '85%', extraction: '70%' },
            missions: [
                { id: '104', objective: 'Xpsilon Leak Prevention', status: 'COMPLETED' },
                { id: '089', objective: 'Mainframe Breach', status: 'ONGOING' }
            ]
        },
        'falcon': {
            name: 'FALCON',
            role: 'Signals Intelligence Expert',
            stats: { stealth: '75%', tech: '94%', tactical: '96%', extraction: '82%' },
            missions: [
                { id: '022', objective: 'Satellite Hijack Recovery', status: 'COMPLETED' },
                { id: '095', objective: 'Airspace Monitoring', status: 'IDLE' }
            ]
        },
        'viper': {
            name: 'VIPER',
            role: 'Tactical Neutralization Agent',
            stats: { stealth: '90%', tech: '60%', tactical: '99%', extraction: '98%' },
            missions: [
                { id: '112', objective: 'Target H-1 Extraction', status: 'COMPLETED' },
                { id: '115', objective: 'Black Site Raid', status: 'FAILED' }
            ]
        }
    };

    const openDossier = (agentId) => {
        const data = agentData[agentId];
        if (!data) return;

        const modal = document.getElementById('dossierModal');
        modal.querySelector('.dossier-name').textContent = `ASSET CODE: ${data.name}`;
        modal.querySelector('.dossier-role').textContent = data.role;

        let statsHtml = '';
        for (const [stat, val] of Object.entries(data.stats)) {
            statsHtml += `
            <div>
                <div style="display:flex; justify-content:space-between; font-size:0.75rem">
                    <span style="text-transform:uppercase">${stat}</span>
                    <span>${val}</span>
                </div>
                <div class="progress-bar"><div class="progress-fill" style="width: ${val}"></div></div>
            </div>
        `;
        }
        modal.querySelector('.dossier-stats-grid').innerHTML = statsHtml;

        let missionsHtml = '';
        data.missions.forEach(m => {
            missionsHtml += `
            <div style="border-bottom: 1px dashed var(--border-color); padding: 0.5rem 0; font-size: 0.8rem">
                [${m.id}] ${m.objective} - <span class="neon-text">${m.status}</span>
            </div>
        `;
        });
        modal.querySelector('.dossier-missions').innerHTML = missionsHtml;
        modal.querySelector('.dossier-img').src = `assets/agents/${agentId}.png`;

        modal.style.display = 'flex';
    };

    // Initialize Agent Clicks
    document.querySelectorAll('.agent-card').forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            const name = card.querySelector('.agent-code').textContent.split(': ')[1].toLowerCase();
            openDossier(name);
        });
    });

    document.getElementById('closeDossier').addEventListener('click', () => {
        document.getElementById('dossierModal').style.display = 'none';
    });

    // Update restricted access simulation
    const showRestrictedDashboard = () => {
        document.getElementById('hero').style.display = 'none';
        document.getElementById('about').style.display = 'none';
        document.getElementById('operations').style.display = 'none';
        document.getElementById('agents').style.display = 'none';
        document.getElementById('hub').style.display = 'none';
        document.getElementById('contact').style.display = 'none';

        const dashboard = document.getElementById('restricted-area');
        dashboard.style.display = 'block';

        // Animate Coordinates
        const latVal = document.getElementById('lat-val');
        const lonVal = document.getElementById('lon-val');

        const updateCoords = () => {
            const lat = (Math.random() * 180 - 90).toFixed(4);
            const lon = (Math.random() * 360 - 180).toFixed(4);
            latVal.textContent = lat;
            lonVal.textContent = lon;
        };
        setInterval(updateCoords, 3000);

        // Animate Dashboard Feed
        const feed = dashboard.querySelector('.feed-grid');
        const updateFeed = () => {
            const time = new Date().toLocaleTimeString();
            const types = ['ASSET-COMMS', 'SAT-FEED', 'SIG-INTERCEPT', 'THREAT-DETECT'];
            const events = [
                'Encryption protocol updated to Level 9.',
                'Asset Ghost ping received from sector 7.',
                'Submarine cable traffic monitored at 40Gbps.',
                'Anomalous signal detected in the Southern Cross.',
                'Satellite Falcon bandwidth optimal at 98%.',
                'Global threat index recalculated: Status Green.'
            ];

            const type = types[Math.floor(Math.random() * types.length)];
            const msg = events[Math.floor(Math.random() * events.length)];

            const item = document.createElement('div');
            item.className = 'feed-item';
            item.innerHTML = `
                <span style="color: var(--text-secondary)">[${time}]</span> 
                <span class="neon-text">[${type}]</span> ${msg}
            `;
            feed.prepend(item);
            if (feed.children.length > 8) feed.lastChild.remove();
        };
        setInterval(updateFeed, 2500);
        updateFeed(); // Initial call

        // Mission Generator Logic
        const missionNames = ["NEON REIGN", "BLACK ICE", "SILENT VIPER", "CRIMSON TIDE", "COBALT SHADOW"];
        const objectives = ["Infiltrate secure server", "Exfiltrate asset H-4", "Neutralize rogue signal", "Sabotage energy grid", "Recover stolen encryption keys"];
        const locations = ["Berlin, Sector 4", "Tokyo Underground", "Moscow Black-site", "New York Digital Vault", "Swiss Server Farm"];

        const missionBtn = document.getElementById('genMissionBtn');
        const missionResult = document.getElementById('missionResult');

        missionBtn.addEventListener('click', () => {
            missionBtn.textContent = "GENERATING DOSSIER...";
            missionBtn.disabled = true;

            setTimeout(() => {
                const name = missionNames[Math.floor(Math.random() * missionNames.length)];
                const obj = objectives[Math.floor(Math.random() * objectives.length)];
                const loc = locations[Math.floor(Math.random() * locations.length)];

                missionResult.innerHTML = `
                    <div class="dossier-line"><span class="label-red">[CLASSIFIED]</span> OP: ${name}</div>
                    <div class="dossier-line">OBJECTIVE: ${obj}</div>
                    <div class="dossier-line">LOCATION: ${loc}</div>
                    <div class="dossier-line">CLEARANCE level: TOP SECRET</div>
                `;
                missionResult.style.display = 'block';
                missionBtn.textContent = "GENERATE DOSSIER";
                missionBtn.disabled = false;
            }, 1000);
        });

        // Decryption Logic
        const decryptText = (el, originalText) => {
            const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
            let iterations = 0;

            const interval = setInterval(() => {
                el.innerText = el.innerText.split("")
                    .map((char, index) => {
                        if (index < iterations) {
                            return originalText[index];
                        }
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join("");

                if (iterations >= originalText.length) {
                    clearInterval(interval);
                }

                iterations += 1 / 3;
            }, 30);
        };

        // Initialize Decrypt Buttons
        document.querySelectorAll('.decrypt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const textEl = btn.parentElement.querySelector('.encrypting-text');
                const messages = {
                    "KHW74X-L9P2-Q91Z": "GHOST INFILTRATION CONFIRMED."
                };
                const cipher = textEl.getAttribute('data-cipher');
                decryptText(textEl, messages[cipher] || "SYSTEM MESSAGE DECRYPTED.");
                btn.style.display = 'none';
            });
        });
    };

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(s => observer.observe(s));

    // Mobile Menu
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('nav');

    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
            burger.classList.toggle('toggle');
        });
    }

    // Login Authentication Simulation
    const authBtn = document.querySelector('#authorizeBtn');
    const terminal = document.querySelector('.terminal-loader');

    if (authBtn) {
        authBtn.addEventListener('click', () => {
            authBtn.disabled = true;
            terminal.innerHTML = '';
            const logs = [
                "> INITIALIZING CRYPTOGRAPHIC HANDSHAKE...",
                "> BYPASSING FIREWALL: LAYER 7...",
                "> HANDSHAKING WITH GLOBAL UPLINK...",
                "> ACCESSING ASSET DATABASE...",
                "> WARNING: UNAUTHORIZED SESSION DETECTED...",
                "> OVERRIDING SYSTEM PROMPT...",
                "> ACCESS GRANTED. WELCOME, COMMANDER."
            ];

            let i = 0;
            const printLog = () => {
                if (i < logs.length) {
                    const line = document.createElement('div');
                    line.textContent = logs[i];
                    terminal.appendChild(line);
                    terminal.scrollTop = terminal.scrollHeight;
                    i++;
                    setTimeout(printLog, 600);
                } else {
                    terminal.style.color = '#39FF14';
                    setTimeout(() => {
                        document.getElementById('loginModal').style.display = 'none';
                        showRestrictedDashboard();
                    }, 1500);
                }
            };
            printLog();
        });
    }
});

// Styles for map pips (injected for simplicity)
const style = document.createElement('style');
style.textContent = `
    .map-pip {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        box-shadow: 0 0 15px currentColor;
        cursor: pointer;
        transition: transform 0.3s;
    }
    .map-pip:hover {
        transform: scale(1.5);
    }
    .pip-label {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0,0,0,0.8);
        color: var(--neon-green);
        padding: 4px 8px;
        font-family: var(--font-mono);
        font-size: 0.7rem;
        white-space: nowrap;
        opacity: 0;
        transition: 0.3s;
        pointer-events: none;
        border: 1px solid var(--neon-green);
    }
    .map-pip:hover .pip-label {
        opacity: 1;
    }
`;
document.head.appendChild(style);
