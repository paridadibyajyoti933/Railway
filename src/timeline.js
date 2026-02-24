// ============================================================
// timeline.js — Interactive Train Timeline Visualization
// ============================================================

window.renderTimeline = function () {
    const header = document.getElementById('timelineHeader');
    const body = document.getElementById('timelineBody');
    if (!header || !body) return;

    const HOURS_START = 0;  // midnight
    const HOURS_SHOWN = 10; // show 0–10 = 10h window
    const HOUR_WIDTH = 72;  // px per hour
    const totalWidth = HOURS_SHOWN * HOUR_WIDTH;

    // ---- Header: time labels ----
    header.innerHTML = '';
    for (let h = HOURS_START; h <= HOURS_START + HOURS_SHOWN; h++) {
        const label = document.createElement('div');
        label.className = 'timeline-time-label';
        label.style.width = HOUR_WIDTH + 'px';
        label.style.flexShrink = '0';
        label.textContent = String(h % 24).padStart(2, '0') + ':00';
        header.appendChild(label);
    }

    // ---- Body rows ----
    body.innerHTML = '';

    TIMELINE_TRAINS.forEach((train, idx) => {
        const row = document.createElement('div');
        row.className = 'timeline-row';

        // Label
        const labelDiv = document.createElement('div');
        labelDiv.className = 'timeline-train-label';
        labelDiv.innerHTML = `<div class="ttl-num">#${train.number}</div><div class="ttl-name">${train.name}</div>`;
        row.appendChild(labelDiv);

        // Track
        const track = document.createElement('div');
        track.className = 'timeline-track';
        track.style.minWidth = totalWidth + 'px';

        // Grid lines
        for (let h = 0; h <= HOURS_SHOWN; h++) {
            const line = document.createElement('div');
            line.className = 'timeline-grid-line';
            line.style.left = (h * HOUR_WIDTH) + 'px';
            track.appendChild(line);
        }

        // Event blocks
        train.events.forEach((ev, evIdx) => {
            const block = document.createElement('div');
            block.className = `timeline-block block--${ev.status}`;

            const left = (ev.start - HOURS_START) * HOUR_WIDTH;
            const width = (ev.end - ev.start) * HOUR_WIDTH;

            block.style.left = Math.max(0, left) + 'px';
            block.style.width = Math.max(24, width) + 'px';
            block.style.opacity = '0';
            block.style.transform = 'scaleX(0.6)';
            block.style.transformOrigin = 'left center';
            block.textContent = ev.route;

            block.addEventListener('click', (e) => {
                e.stopPropagation();
                openTrainDetail(train, ev);
            });
            block.addEventListener('mouseenter', () => {
                const label = `${ev.route} • ${statusLabel(ev.status)} • Stops: ${ev.stops}`;
                showTooltip(block, label);
            });
            block.addEventListener('mouseleave', hideTooltip);

            track.appendChild(block);

            // Animate in with staggered delay
            setTimeout(() => {
                block.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
                block.style.opacity = '1';
                block.style.transform = 'scaleX(1)';
            }, 80 + idx * 60 + evIdx * 40);
        });

        row.appendChild(track);
        body.appendChild(row);
    });

    // ---- Now indicator ----
    const now = new Date();
    const currentH = now.getHours() + now.getMinutes() / 60;
    if (currentH >= HOURS_START && currentH <= HOURS_START + HOURS_SHOWN) {
        const rows = body.querySelectorAll('.timeline-track');
        rows.forEach(track => {
            const nowLine = document.createElement('div');
            nowLine.style.cssText = `
        position:absolute; top:0; bottom:0;
        left:${(currentH - HOURS_START) * HOUR_WIDTH}px;
        width:2px;
        background:var(--accent-red);
        opacity:0.7;
        z-index:10;
      `;
            const dot = document.createElement('div');
            dot.style.cssText = `
        position:absolute; top:-4px; left:-4px;
        width:10px; height:10px;
        border-radius:50%;
        background:var(--accent-red);
        box-shadow:0 0 8px var(--accent-red);
      `;
            nowLine.appendChild(dot);
            track.appendChild(nowLine);
        });
    }

    // ---- Refresh button ----
    const refreshBtn = document.getElementById('refreshTimeline');
    if (refreshBtn && !refreshBtn.dataset.bound) {
        refreshBtn.dataset.bound = '1';
        refreshBtn.addEventListener('click', () => {
            refreshBtn.textContent = '⟳ Refreshing...';
            setTimeout(() => {
                renderTimeline();
                refreshBtn.textContent = '⟳ Refresh';
                showToast('Timeline refreshed', 'success');
            }, 600);
        });
    }

    // Filter
    const filterBtn = document.getElementById('timelineFilter');
    if (filterBtn && !filterBtn.dataset.bound) {
        filterBtn.dataset.bound = '1';
        filterBtn.addEventListener('change', renderTimeline);
    }
};

// ---- Train Detail Panel ----
function openTrainDetail(train, ev) {
    const panel = document.getElementById('trainDetailPanel');
    const content = document.getElementById('detailContent');
    if (!panel || !content) return;

    const statusColors = {
        'on-time': 'var(--accent-green)',
        'delayed': 'var(--accent-orange)',
        'cancelled': 'var(--accent-red)',
        'maintenance': 'var(--accent-purple)',
    };

    content.innerHTML = `
    <div class="detail-title">${train.name}</div>
    <div class="detail-sub">#${train.number}</div>
    <div style="margin-top:12px;">
      <span class="tsi-status-badge badge--${ev.status}" style="font-size:0.75rem; padding:4px 12px;">
        ${statusLabel(ev.status)}
      </span>
    </div>
    <div class="detail-section">
      <div class="detail-section-label">Route Details</div>
      <div class="detail-row"><span class="detail-key">Route</span><span class="detail-val">${ev.route}</span></div>
      <div class="detail-row"><span class="detail-key">Departure</span><span class="detail-val">${String(Math.floor(ev.start)).padStart(2, '0')}:00</span></div>
      <div class="detail-row"><span class="detail-key">Arrival</span><span class="detail-val">${String(Math.floor(ev.end)).padStart(2, '0')}:${ev.end % 1 === 0.5 ? '30' : '00'}</span></div>
      <div class="detail-row"><span class="detail-key">Stops</span><span class="detail-val">${ev.stops}</span></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-label">Operations</div>
      <div class="detail-row"><span class="detail-key">Status</span><span class="detail-val" style="color:${statusColors[ev.status]}">${statusLabel(ev.status)}</span></div>
      <div class="detail-row"><span class="detail-key">Journey Time</span><span class="detail-val">${((ev.end - ev.start) * 60).toFixed(0)} min</span></div>
      <div class="detail-row"><span class="detail-key">Track</span><span class="detail-val">Main Line</span></div>
      <div class="detail-row"><span class="detail-key">Loco</span><span class="detail-val">WAP-5</span></div>
    </div>
    <div style="margin-top:20px; display:flex; gap:10px; flex-wrap:wrap;">
      <button class="btn btn--ghost btn--sm" onclick="showToast('Tracking ${train.name}', 'success')">📍 Track Live</button>
      <button class="btn btn--ghost btn--sm" onclick="showToast('Delay info sent', 'info')">📨 Notify Delay</button>
    </div>
  `;

    panel.classList.add('open');
}

// Close detail panel
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.getElementById('closeDetail');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            document.getElementById('trainDetailPanel').classList.remove('open');
        });
    }
});

function statusLabel(s) {
    const map = { 'on-time': 'On Time', 'delayed': 'Delayed', 'stopped': 'Stopped', 'maintenance': 'Maintenance', 'cancelled': 'Cancelled' };
    return map[s] || s;
}
