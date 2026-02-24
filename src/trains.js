// ============================================================
// trains.js — Trains table with search, filter, status badges
// ============================================================

window.renderTrainsTable = function () {
    const tbody = document.getElementById('trainsTableBody');
    if (!tbody) return;
    tbody.innerHTML = '';

    const typeMap = {
        'Rajdhani': { cls: 'raj', label: 'Rajdhani' },
        'Shatabdi': { cls: 'exp', label: 'Shatabdi' },
        'Duronto': { cls: 'exp', label: 'Duronto' },
        'Express': { cls: 'exp', label: 'Express' },
        'Mail': { cls: 'pass', label: 'Mail' },
        'Passenger': { cls: 'pass', label: 'Passenger' },
    };

    function renderRows(trains) {
        tbody.innerHTML = '';
        trains.forEach((train, i) => {
            const typeMeta = typeMap[train.type] || { cls: '', label: train.type };
            const delayCls = train.delay === 0 ? 'td-delay--zero' : train.delay <= 20 ? 'td-delay--minor' : 'td-delay--major';
            const tr = document.createElement('tr');
            tr.style.animationDelay = `${i * 30}ms`;
            tr.innerHTML = `
        <td><span class="td-train-num">#${train.number}</span></td>
        <td><span class="td-name">${train.name}</span></td>
        <td><span class="td-type-badge ${typeMeta.cls}">${typeMeta.label}</span></td>
        <td style="white-space:nowrap;font-weight:600;">${train.from} → ${train.to}</td>
        <td><span class="td-time">${train.dep}</span></td>
        <td><span class="td-time">${train.eta}</span></td>
        <td><span class="tsi-status-badge badge--${train.status}">${statusLbl(train.status)}</span></td>
        <td><span class="td-delay ${delayCls}">${train.delay === 0 ? '—' : '+' + train.delay + 'm'}</span></td>
        <td>
          <div class="action-btns">
            <button class="btn-icon-sm" title="Track" onclick="showToast('Tracking ${train.name}','info')">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>
            </button>
            <button class="btn-icon-sm" title="Details" onclick="showToast('Opening ${train.name} details','info')">
              <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
            <button class="btn-icon-sm" title="Edit">
              <svg viewBox="0 0 24 24" fill="none"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
          </div>
        </td>
      `;
            tbody.appendChild(tr);
        });
    }

    renderRows(TRAINS);

    // ---- Search filter ----
    const searchInput = document.getElementById('trainSearch');
    const statusFilter = document.getElementById('trainStatusFilter');

    function applyFilters() {
        const query = (searchInput ? searchInput.value.toLowerCase() : '');
        const statusVal = statusFilter ? statusFilter.value : 'All Status';

        const filtered = TRAINS.filter(t => {
            const matchesSearch = !query ||
                t.name.toLowerCase().includes(query) ||
                t.number.includes(query) ||
                t.from.toLowerCase().includes(query) ||
                t.to.toLowerCase().includes(query);
            const matchesStatus = statusVal === 'All Status' ||
                (statusVal === 'Running' && t.status === 'on-time') ||
                (statusVal === 'Delayed' && t.status === 'delayed') ||
                (statusVal === 'Stopped' && t.status === 'stopped') ||
                (statusVal === 'Maintenance' && t.status === 'maintenance');
            return matchesSearch && matchesStatus;
        });
        renderRows(filtered);
    }

    if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = '1';
        searchInput.addEventListener('input', applyFilters);
    }
    if (statusFilter && !statusFilter.dataset.bound) {
        statusFilter.dataset.bound = '1';
        statusFilter.addEventListener('change', applyFilters);
    }
};

function statusLbl(s) {
    const m = { 'on-time': 'On Time', 'delayed': 'Delayed', 'stopped': 'Stopped', 'maintenance': 'Maint.', 'cancelled': 'Cancelled' };
    return m[s] || s;
}
