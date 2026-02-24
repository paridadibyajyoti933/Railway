// ============================================================
// schedules.js — Weekly schedule grid
// ============================================================

window.renderSchedules = function () {
    const container = document.getElementById('scheduleDays');
    if (!container) return;
    container.innerHTML = '';

    const today = new Date();
    // Show Mon-Sun of the current week
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const baseDate = new Date(2026, 1, 20); // Feb 20

    for (let d = 0; d < 7; d++) {
        const date = new Date(baseDate);
        date.setDate(baseDate.getDate() + d);
        const isToday = date.getDate() === 24; // Feb 24

        const dayTrains = SCHEDULE_DATA.filter(t => t.day === d);

        const dayEl = document.createElement('div');
        dayEl.className = 'schedule-day';

        dayEl.innerHTML = `
      <div class="schedule-day-header">
        <div class="sched-day-name">${dayNames[d]}</div>
        <div class="sched-day-date ${isToday ? 'today' : ''}">${date.getDate()}</div>
      </div>
      <div class="schedule-trains">
        ${dayTrains.map(t => `
          <div class="sched-block sched-block--${t.type}" onclick="showToast('Train #${t.trainNum}: ${t.name}','info')">
            <div class="sched-train-num">#${t.trainNum}</div>
            <div class="sched-train-name">${t.name}</div>
            <div class="sched-train-time">DEP ${t.time}</div>
          </div>
        `).join('')}
        ${dayTrains.length === 0 ? '<div style="font-size:0.72rem;color:var(--text-tertiary);text-align:center;padding:16px 0;">No trains</div>' : ''}
      </div>
    `;

        container.appendChild(dayEl);
    }
};
