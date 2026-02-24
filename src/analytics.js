// ============================================================
// analytics.js — Charts: revenue line, delay donut, route performance, sparkline
// ============================================================

window.renderAnalytics = function () {
    renderRevenueChart();
    drawRingChart('delayDonut', DELAY_DISTRIBUTION, 'delayLegend');
    renderRoutesPerformance();
    renderPunctualitySparkline();
};

// ---- Revenue Line Chart (SVG) ----
function renderRevenueChart() {
    const container = document.getElementById('revenueChart');
    if (!container) return;
    container.innerHTML = '';

    const data = MONTHLY_REVENUE;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const W = container.clientWidth || 500;
    const H = 180;
    const pad = { top: 10, bottom: 30, left: 40, right: 20 };
    const chartW = W - pad.left - pad.right;
    const chartH = H - pad.top - pad.bottom;
    const maxVal = Math.max(...data) * 1.1;
    const minVal = Math.min(...data) * 0.9;

    const xScale = (i) => pad.left + (i / (data.length - 1)) * chartW;
    const yScale = (v) => pad.top + chartH - ((v - minVal) / (maxVal - minVal)) * chartH;

    const points = data.map((v, i) => `${xScale(i)},${yScale(v)}`).join(' ');
    const areaPoints = `${pad.left},${pad.top + chartH} ${points} ${pad.left + chartW},${pad.top + chartH}`;

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W);
    svg.setAttribute('height', H);

    // Grid lines
    for (let yi = 0; yi <= 4; yi++) {
        const y = pad.top + (yi / 4) * chartH;
        const val = Math.round(maxVal - (yi / 4) * (maxVal - minVal));
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', pad.left); line.setAttribute('x2', pad.left + chartW);
        line.setAttribute('y1', y); line.setAttribute('y2', y);
        line.setAttribute('stroke', 'rgba(255,255,255,0.05)');
        line.setAttribute('stroke-width', '1');
        svg.appendChild(line);
        // Label
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', pad.left - 6); text.setAttribute('y', y + 4);
        text.setAttribute('text-anchor', 'end');
        text.setAttribute('font-size', '9');
        text.setAttribute('fill', 'rgba(150,160,180,0.7)');
        text.textContent = val;
        svg.appendChild(text);
    }

    // Area fill
    const area = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    area.setAttribute('points', areaPoints);
    area.setAttribute('fill', 'url(#revenueGrad)');
    area.setAttribute('opacity', '0.35');
    svg.appendChild(area);

    // Line
    const polyline = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    polyline.setAttribute('points', points);
    polyline.setAttribute('fill', 'none');
    polyline.setAttribute('stroke', '#4d8fff');
    polyline.setAttribute('stroke-width', '2.5');
    polyline.setAttribute('stroke-linecap', 'round');
    polyline.setAttribute('stroke-linejoin', 'round');
    const len = polyline.getTotalLength ? polyline.getTotalLength() : 1000;
    polyline.style.strokeDasharray = len;
    polyline.style.strokeDashoffset = len;
    polyline.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1)';
    svg.appendChild(polyline);

    // Dots
    data.forEach((v, i) => {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', xScale(i)); circle.setAttribute('cy', yScale(v));
        circle.setAttribute('r', '4');
        circle.setAttribute('fill', '#4d8fff');
        circle.setAttribute('stroke', 'var(--bg-surface)');
        circle.setAttribute('stroke-width', '2');
        circle.style.opacity = '0';
        circle.style.transition = `opacity 0.3s ease ${0.8 + i * 0.05}s`;
        // Tooltip
        circle.addEventListener('mouseenter', (e) => {
            showTooltip(circle, `${months[i]}: ₹${v}M revenue`);
        });
        circle.addEventListener('mouseleave', hideTooltip);
        svg.appendChild(circle);
        setTimeout(() => { circle.style.opacity = '1'; }, 200);

        // Month label
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', xScale(i)); text.setAttribute('y', H - 8);
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-size', '9');
        text.setAttribute('fill', 'rgba(150,160,180,0.7)');
        text.textContent = months[i];
        svg.appendChild(text);
    });

    // Gradient def
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    grad.setAttribute('id', 'revenueGrad'); grad.setAttribute('x1', '0'); grad.setAttribute('y1', '0'); grad.setAttribute('x2', '0'); grad.setAttribute('y2', '1');
    grad.innerHTML = `<stop offset="0%" stop-color="#4d8fff" stop-opacity=".6"/><stop offset="100%" stop-color="#4d8fff" stop-opacity="0"/>`;
    defs.appendChild(grad);
    svg.insertBefore(defs, svg.firstChild);

    container.appendChild(svg);
    setTimeout(() => { polyline.style.strokeDashoffset = '0'; }, 100);
}

// ---- Route Performance ----
function renderRoutesPerformance() {
    const container = document.getElementById('analyticsRoutes');
    if (!container) return;
    container.innerHTML = '';

    ROUTES_PERFORMANCE.forEach((route, i) => {
        const bar = document.createElement('div');
        bar.className = 'route-row';
        bar.innerHTML = `
      <div class="route-name">${route.name}</div>
      <div class="route-bar-wrap">
        <div class="route-bar-track">
          <div class="route-bar-fill" style="width:0%; background:${route.punctuality >= 95 ? 'linear-gradient(90deg,var(--accent-green),var(--accent-teal))' : route.punctuality >= 90 ? 'linear-gradient(90deg,var(--accent-blue),var(--accent-teal))' : 'linear-gradient(90deg,var(--accent-orange),var(--accent-red))'}"></div>
        </div>
      </div>
      <div class="route-val">${route.punctuality}%</div>
    `;
        container.appendChild(bar);
        setTimeout(() => {
            const fill = bar.querySelector('.route-bar-fill');
            fill.style.transition = `width 0.8s cubic-bezier(0.4,0,0.2,1) ${i * 80}ms`;
            fill.style.width = route.punctuality + '%';
        }, 100);
    });
}

// ---- Punctuality Sparkline ----
function renderPunctualitySparkline() {
    const container = document.getElementById('punctualitySparkline');
    if (!container) return;
    container.innerHTML = '';

    const data = PUNCTUALITY_TREND;
    const W = container.clientWidth || 400;
    const H = 160;
    const padL = 40, padB = 24, padT = 10;
    const chartW = W - padL - 20;
    const chartH = H - padB - padT;
    const minV = Math.min(...data) - 2;
    const maxV = Math.max(...data) + 2;

    const xS = (i) => padL + (i / (data.length - 1)) * chartW;
    const yS = (v) => padT + chartH - ((v - minV) / (maxV - minV)) * chartH;
    const pts = data.map((v, i) => `${xS(i)},${yS(v)}`).join(' ');

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.setAttribute('width', W); svg.setAttribute('height', H);

    // Area
    const apts = `${padL},${padT + chartH} ${pts} ${padL + chartW},${padT + chartH}`;
    const area = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    area.setAttribute('points', apts); area.setAttribute('fill', 'url(#sparkGrad)'); area.setAttribute('opacity', '0.25');
    svg.appendChild(area);

    // Line
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    line.setAttribute('points', pts); line.setAttribute('fill', 'none');
    line.setAttribute('stroke', 'var(--accent-green)'); line.setAttribute('stroke-width', '2'); line.setAttribute('stroke-linecap', 'round');
    svg.appendChild(line);

    // Y-axis labels
    [minV, Math.round((minV + maxV) / 2), maxV].forEach(v => {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', padL - 6); t.setAttribute('y', yS(v) + 4);
        t.setAttribute('text-anchor', 'end'); t.setAttribute('font-size', '9');
        t.setAttribute('fill', 'rgba(150,160,180,0.7)');
        t.textContent = v + '%';
        svg.appendChild(t);
    });

    // Defs
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
    g.setAttribute('id', 'sparkGrad'); g.setAttribute('x1', '0'); g.setAttribute('y1', '0'); g.setAttribute('x2', '0'); g.setAttribute('y2', '1');
    g.innerHTML = `<stop offset="0%" stop-color="#22d3a0" stop-opacity=".8"/><stop offset="100%" stop-color="#22d3a0" stop-opacity="0"/>`;
    defs.appendChild(g); svg.insertBefore(defs, svg.firstChild);
    container.appendChild(svg);
}

// Reuse drawRingChart from dashboard.js
// (already global from the script loading order)
