// ============================================================
// dashboard.js — Animated stat counters, live train list, bar chart, ring chart
// ============================================================

// ---- Animated Counter ----
function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const startTime = performance.now();
    const easeOut = t => 1 - Math.pow(1 - t, 3);

    function tick(now) {
        const t = Math.min((now - startTime) / duration, 1);
        const value = Math.round(easeOut(t) * target);
        el.textContent = prefix + value.toLocaleString('en-IN') + suffix;
        if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

// ---- Intersection Observer for counters ----
function initCounters() {
    const cards = document.querySelectorAll('.stat-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.dataset.delay || 0, 10);
                entry.target.style.animationDelay = delay + 'ms';
                const el = entry.target.querySelector('.stat-value[data-target]');
                if (el && !el.dataset.animated) {
                    el.dataset.animated = '1';
                    setTimeout(() => animateCounter(el), delay);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    cards.forEach(c => observer.observe(c));
}

// ---- Live Train Status List ----
function renderTrainStatusList() {
    const container = document.getElementById('trainStatusList');
    if (!container) return;
    container.innerHTML = '';

    TRAINS.slice(0, 8).forEach((train, i) => {
        const item = document.createElement('div');
        item.className = 'train-status-item';
        item.style.animationDelay = (i * 40) + 'ms';
        item.innerHTML = `
      <span class="tsi-number">#${train.number}</span>
      <div class="tsi-route">
        <div class="tsi-name">${train.name}</div>
        <div class="tsi-stops">${train.from} → ${train.to}</div>
      </div>
      <div class="tsi-progress-wrap">
        <div class="tsi-progress-label">${train.progress}%</div>
        <div class="tsi-progress-bar">
          <div class="tsi-progress-fill" style="width:${train.progress}%"></div>
        </div>
      </div>
      <span class="tsi-speed">${train.speed > 0 ? train.speed + ' km/h' : '— km/h'}</span>
      <span class="tsi-status-badge badge--${train.status}">${statusLabel(train.status)}</span>
    `;
        item.addEventListener('click', () => showToast(`Train ${train.number}: ${train.name} — ${statusLabel(train.status)}`, 'info'));
        container.appendChild(item);
    });
}

function statusLabel(s) {
    const map = { 'on-time': 'On Time', 'delayed': 'Delayed', 'stopped': 'Stopped', 'maintenance': 'Maintenance', 'cancelled': 'Cancelled' };
    return map[s] || s;
}

// ---- Ring Chart (canvas) ----
function drawRingChart(canvasId, segments, legendId, animate = true) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = canvas.width / 2, cy = canvas.height / 2;
    const outerR = 85, innerR = 58;
    const gap = 0.02;
    const total = segments.reduce((a, s) => a + s.pct, 0);

    let progress = 0;
    const duration = 1200;
    const startTime = performance.now();

    function draw(now) {
        const t = animate ? Math.min((now - startTime) / duration, 1) : 1;
        const eased = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let angle = -Math.PI / 2;
        segments.forEach(seg => {
            const slice = (seg.pct / total) * Math.PI * 2 * eased;
            ctx.beginPath();
            ctx.arc(cx, cy, outerR, angle + gap, angle + slice - gap);
            ctx.arc(cx, cy, innerR, angle + slice - gap, angle + gap, true);
            ctx.closePath();
            ctx.fillStyle = seg.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = seg.color + '44';
            ctx.fill();
            ctx.shadowBlur = 0;
            angle += slice;
        });

        if (t < 1) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);

    // Legend
    const legendEl = document.getElementById(legendId);
    if (!legendEl) return;
    legendEl.innerHTML = segments.map(s => `
    <div class="ring-legend-item">
      <div class="ring-legend-dot" style="background:${s.color}"></div>
      <span class="ring-legend-label">${s.label}</span>
      <span class="ring-legend-value">${s.count !== undefined ? s.count : s.pct + '%'}</span>
    </div>
  `).join('');
}

// ---- Bar Chart ----
function renderBarChart(dataKey = 'today') {
    const container = document.getElementById('throughputChart');
    if (!container) return;
    const data = HOURLY_THROUGHPUT[dataKey];
    const avg = HOURLY_THROUGHPUT.avg;
    const labels = HOURLY_THROUGHPUT.labels;
    const maxVal = Math.max(...data, ...avg);

    container.innerHTML = '';
    data.forEach((val, i) => {
        const pct = (val / maxVal * 100).toFixed(1);
        const avgPct = (avg[i] / maxVal * 100).toFixed(1);
        const group = document.createElement('div');
        group.className = 'bar-group';

        const todayBar = document.createElement('div');
        todayBar.className = 'bar-col bar-col--today';
        todayBar.style.height = '0';
        todayBar.title = `${labels[i]}:00 — ${val.toLocaleString()} passengers`;
        todayBar.addEventListener('mouseenter', () => showTooltip(todayBar, `${labels[i]}:00 · ${val.toLocaleString()} pax`));
        todayBar.addEventListener('mouseleave', hideTooltip);

        const label = document.createElement('div');
        label.className = 'bar-label';
        label.textContent = labels[i];

        group.appendChild(todayBar);
        group.appendChild(label);
        container.appendChild(group);

        requestAnimationFrame(() => {
            setTimeout(() => {
                todayBar.style.height = pct + '%';
                todayBar.style.transition = `height 0.6s cubic-bezier(0.4,0,0.2,1) ${i * 40}ms`;
            }, 100);
        });
    });

    // Tabs
    document.getElementById('tab-today').addEventListener('click', function () {
        this.classList.add('active-tab');
        document.getElementById('tab-week').classList.remove('active-tab');
        renderBarChart('today');
    });
    document.getElementById('tab-week').addEventListener('click', function () {
        this.classList.add('active-tab');
        document.getElementById('tab-today').classList.remove('active-tab');
        renderBarChart('avg');
    });
}

// ---- Departures ----
function renderDepartures() {
    const container = document.getElementById('departureList');
    if (!container) return;
    container.innerHTML = '';
    DEPARTURES.forEach(dep => {
        const el = document.createElement('div');
        el.className = 'departure-item';
        const isDelayed = dep.status === 'delayed';
        el.innerHTML = `
      <span class="dep-time" style="color:${isDelayed ? 'var(--accent-orange)' : 'var(--text-primary)'}">${dep.time}</span>
      <div class="dep-route">
        <div class="dep-dest">${dep.destination}</div>
        <div class="dep-platform">Train #${dep.trainNum}${isDelayed ? ` · <span style="color:var(--accent-orange)">+${dep.delay} min delay</span>` : ''}</div>
      </div>
      <span class="dep-pf-badge">PF ${dep.platform}</span>
    `;
        el.addEventListener('click', () => showToast(`Next train to ${dep.destination} — Platform ${dep.platform}`, 'info'));
        container.appendChild(el);
    });
}

// ---- Initialize Dashboard ----
function initDashboard() {
    initCounters();
    renderTrainStatusList();
    drawRingChart('fleetRingChart', FLEET_STATUS, 'ringLegend');
    renderBarChart();
    renderDepartures();

    // Auto-refresh live train list every 30s
    setInterval(() => {
        // Simulate speed changes
        TRAINS.forEach(t => {
            if (t.speed > 0) t.speed = Math.max(60, Math.min(150, t.speed + Math.round((Math.random() - 0.5) * 10)));
            if (t.progress < 100 && t.status !== 'cancelled' && t.status !== 'maintenance') {
                t.progress = Math.min(100, t.progress + Math.random() * 0.5);
            }
        });
        renderTrainStatusList();
    }, 30000);
}

// Auto-init when script loads (called from app.js navigateTo)
window.initDashboard = initDashboard;

// Eagerly init if dashboard is active
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDashboard);
} else {
    initDashboard();
}
