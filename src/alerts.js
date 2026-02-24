// ============================================================
// alerts.js — System alerts page renderer
// ============================================================

window.renderAlerts = function () {
    const container = document.getElementById('alertsList');
    if (!container) return;
    container.innerHTML = '';

    const iconsSVG = {
        warning: `<svg viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="currentColor" stroke-width="2"/><path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        delay: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><polyline points="12 6 12 12 16 14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        info: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
        check: `<svg viewBox="0 0 24 24" fill="none"><path d="M22 11.08V12a10 10 0 11-5.93-9.14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><polyline points="22 4 12 14.01 9 11.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    };

    ALERTS.forEach((alert, i) => {
        const el = document.createElement('div');
        el.className = `alert-item alert-item--${alert.type}`;
        el.style.opacity = '0';
        el.style.transform = 'translateY(12px)';
        el.innerHTML = `
      <div class="alert-icon alert-icon--${alert.type}">${iconsSVG[alert.icon] || iconsSVG.info}</div>
      <div class="alert-body">
        <div class="alert-title">${alert.title}</div>
        <div class="alert-desc">${alert.desc}</div>
        <div class="alert-meta">
          <span class="alert-time">${alert.time} · ${alert.age}</span>
          <span class="alert-train-tag">${alert.train}</span>
        </div>
      </div>
      <div class="alert-actions">
        <button class="btn-dismiss" onclick="dismissAlert(this)">Dismiss</button>
      </div>
    `;
        container.appendChild(el);
        setTimeout(() => {
            el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, i * 90);
    });
};

window.dismissAlert = function (btn) {
    const alertEl = btn.closest('.alert-item');
    alertEl.style.transition = 'opacity 0.25s, transform 0.25s, max-height 0.35s, margin 0.35s, padding 0.35s';
    alertEl.style.overflow = 'hidden';
    alertEl.style.maxHeight = alertEl.offsetHeight + 'px';
    requestAnimationFrame(() => {
        alertEl.style.opacity = '0';
        alertEl.style.transform = 'translateX(20px)';
        alertEl.style.maxHeight = '0';
        alertEl.style.marginBottom = '0';
        alertEl.style.paddingTop = '0';
        alertEl.style.paddingBottom = '0';
        alertEl.style.borderWidth = '0';
    });
    setTimeout(() => alertEl.remove(), 400);
    showToast('Alert dismissed', 'success');
};
