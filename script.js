/* ── HAMBURGER ─────────────────────────────────────────────── */
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('open');
    mobileMenu.classList.toggle('open');
});

/* ── ORBIT CANVAS ─────────────────────────────────────────── */
const canvas = document.getElementById('orbitCanvas');
const ctx = canvas.getContext('2d');

const CX = 300, CY = 300;

const RINGS = [
    { r: 110, speed: 22, dir: 1 },
    { r: 185, speed: 34, dir: -1 },
    { r: 260, speed: 48, dir: 1 },
];

const NODES = [
    { ring: 0, angle: 30, icon: '⚡', color: '#f59e0b' },
    { ring: 0, angle: 150, icon: '🔮', color: '#8b5cf6' },
    { ring: 0, angle: 270, icon: '🛡️', color: '#10b981' },
    { ring: 1, angle: 60, icon: '🤖', color: '#a855f7' },
    { ring: 1, angle: 160, icon: '📊', color: '#3b82f6' },
    { ring: 1, angle: 260, icon: '🌐', color: '#06b6d4' },
    { ring: 1, angle: 340, icon: '🔗', color: '#ec4899' },
    { ring: 2, angle: 20, icon: '✨', color: '#f472b6' },
    { ring: 2, angle: 120, icon: '🎯', color: '#f97316' },
    { ring: 2, angle: 200, icon: '💡', color: '#eab308' },
    { ring: 2, angle: 300, icon: '🚀', color: '#6366f1' },
];

const SIZE_BY_RING = [24, 22, 20];

let startTime = null;

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
}

function drawFrame(ts) {
    if (!startTime) startTime = ts;
    const elapsed = (ts - startTime) / 1000; // seconds

    ctx.clearRect(0, 0, 600, 600);

    // ── orbit rings
    RINGS.forEach((ring, i) => {
        ctx.beginPath();
        ctx.arc(CX, CY, ring.r, 0, Math.PI * 2);
        const alpha = i === 0 ? 0.3 : i === 1 ? 0.2 : 0.12;
        ctx.strokeStyle = `rgba(168,85,247,${alpha})`;
        ctx.lineWidth = i === 2 ? 1 : 1.5;
        if (i === 2) {
            ctx.setLineDash([6, 8]);
        } else {
            ctx.setLineDash([]);
        }
        ctx.stroke();
        ctx.setLineDash([]);
    });

    // ── center glow
    const grd = ctx.createRadialGradient(CX, CY, 0, CX, CY, 75);
    grd.addColorStop(0, 'rgba(168,85,247,0.35)');
    grd.addColorStop(1, 'rgba(168,85,247,0)');
    ctx.beginPath();
    ctx.arc(CX, CY, 75, 0, Math.PI * 2);
    ctx.fillStyle = grd;
    ctx.fill();

    // ── center circle border
    ctx.beginPath();
    ctx.arc(CX, CY, 58, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(168,85,247,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // ── center text
    ctx.textAlign = 'center';
    ctx.font = "bold 26px 'Bitcount Prop Single', sans-serif";
    ctx.fillStyle = 'white';
    ctx.fillText('500K+', CX, CY - 6);
    ctx.font = "11px 'Space Grotesk', sans-serif";
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ctx.letterSpacing = '1.5px';
    ctx.fillText('ACTIVE USERS', CX, CY + 16);
    ctx.letterSpacing = '0px';

    // ── nodes
    NODES.forEach(node => {
        const ring = RINGS[node.ring];
        const speed = ring.speed;
        const dir = ring.dir;
        const angleDeg = node.angle + elapsed * (360 / speed) * dir;
        const rad = (angleDeg * Math.PI) / 180;
        const x = CX + ring.r * Math.cos(rad);
        const y = CY + ring.r * Math.sin(rad);
        const size = SIZE_BY_RING[node.ring];
        const rgb = hexToRgb(node.color);

        // glow under
        const glowGrd = ctx.createRadialGradient(x, y, 0, x, y, size + 8);
        glowGrd.addColorStop(0, `rgba(${rgb},0.25)`);
        glowGrd.addColorStop(1, `rgba(${rgb},0)`);
        ctx.beginPath();
        ctx.arc(x, y, size + 8, 0, Math.PI * 2);
        ctx.fillStyle = glowGrd;
        ctx.fill();

        // node bg
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},0.22)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${rgb},0.6)`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // icon
        ctx.font = `${node.ring === 0 ? 16 : 14}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'white';
        ctx.fillText(node.icon, x, y);
        ctx.textBaseline = 'alphabetic';
    });

    requestAnimationFrame(drawFrame);
}

requestAnimationFrame(drawFrame);