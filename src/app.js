// ============================================================
// app.js — Core app logic: routing, theme, clock, sidebar
// ============================================================

(function () {
    'use strict';

    // ---- Theme Toggle ----
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;

    const savedTheme = localStorage.getItem('railops-theme') || 'dark';
    html.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const current = html.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        html.setAttribute('data-theme', next);
        localStorage.setItem('railops-theme', next);
        showToast(next === 'dark' ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info');
    });

    // ---- Clock ----
    function updateClock() {
        const el = document.getElementById('currentTime');
        if (!el) return;
        const now = new Date();
        el.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ---- Sidebar Toggle ----
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mainWrapper = document.querySelector('.main-wrapper');
    let sidebarOpen = true;

    sidebarToggle.addEventListener('click', () => {
        sidebarOpen = !sidebarOpen;
        sidebar.classList.toggle('sidebar--collapsed', !sidebarOpen);
        mainWrapper.classList.toggle('main-wrapper--expanded', !sidebarOpen);
    });

    // ---- Navigation / Routing ----
    const pageMap = {
        dashboard: 'page-dashboard',
        timeline: 'page-timeline',
        trains: 'page-trains',
        schedules: 'page-schedules',
        stations: 'page-stations',
        analytics: 'page-analytics',
        alerts: 'page-alerts',
    };
    const pageTitles = {
        dashboard: { title: 'Operations Dashboard', sub: 'Real-time overview' },
        timeline: { title: 'Train Timeline', sub: 'Movement visualization' },
        trains: { title: 'Fleet Management', sub: 'All train units' },
        schedules: { title: 'Schedule Management', sub: 'Weekly timetable' },
        stations: { title: 'Stations Network', sub: 'Platform status' },
        analytics: { title: 'Analytics & Insights', sub: 'Performance trends' },
        alerts: { title: 'System Alerts', sub: 'Active notifications' },
    };

    function navigateTo(page) {
        // Hide all pages
        Object.values(pageMap).forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.remove('active');
        });
        // Show target
        const target = document.getElementById(pageMap[page]);
        if (target) {
            target.classList.add('active');
        }
        // Update nav
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });
        // Update page title
        const info = pageTitles[page] || {};
        const h1 = document.querySelector('.page-title h1');
        const p = document.querySelector('.page-title p');
        if (h1) h1.textContent = info.title || page;
        if (p) p.innerHTML = (info.sub || '') + ' · <span id="currentTime" class="mono">--:--:--</span>';
        updateClock();

        // Trigger page-specific init
        if (page === 'timeline') renderTimeline();
        if (page === 'trains') renderTrainsTable();
        if (page === 'schedules') renderSchedules();
        if (page === 'stations') renderStations();
        if (page === 'analytics') renderAnalytics();
        if (page === 'alerts') renderAlerts();

        // Mobile: close sidebar
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('mobile-open');
        }
    }

    // Nav click
    document.querySelectorAll('.nav-item, [data-page]').forEach(el => {
        el.addEventListener('click', (e) => {
            const page = el.dataset.page;
            if (page && pageMap[page]) {
                e.preventDefault();
                navigateTo(page);
            }
        });
    });

    // ---- Tooltip ----
    const tooltip = document.getElementById('tooltip');
    window.showTooltip = (el, text) => {
        const rect = el.getBoundingClientRect();
        tooltip.textContent = text;
        tooltip.classList.add('visible');
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
        tooltip.style.top = (rect.top - 36) + 'px';
    };
    window.hideTooltip = () => tooltip.classList.remove('visible');

    // ---- Toast ----
    window.showToast = (message, type = 'info') => {
        const container = document.getElementById('toastContainer');
        const icons = {
            info: '💡',
            success: '✅',
            warning: '⚠️',
            error: '🚨',
        };
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span>${icons[type] || '💡'}</span><span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('hiding');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // ---- Search input shortcut ----
    document.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('globalSearch').focus();
        }
        if (e.key === 'Escape') {
            document.getElementById('globalSearch').blur();
            window.hideTooltip();
            document.getElementById('trainDetailPanel').classList.remove('open');
        }
    });

    // Notification button toast
    document.getElementById('notifBtn').addEventListener('click', () => {
        showToast('You have 3 unresolved alerts', 'warning');
    });

    // Theme-aware select/inputs
    function styleSelects() {
        document.querySelectorAll('select').forEach(sel => {
            sel.style.background = getComputedStyle(document.documentElement).getPropertyValue('--bg-elevated').trim();
        });
    }
    styleSelects();
    const observer = new MutationObserver(styleSelects);
    observer.observe(html, { attributes: true, attributeFilter: ['data-theme'] });

    // Init dashboard on load
    navigateTo('dashboard');
})();
