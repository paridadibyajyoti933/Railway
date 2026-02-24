// ============================================================
// stations.js — Stations grid cards
// ============================================================

window.renderStations = function () {
    const container = document.getElementById('stationsGrid');
    if (!container) return;
    container.innerHTML = '';

    const searchInput = document.getElementById('stationSearch');

    function renderCards(list) {
        container.innerHTML = '';
        list.forEach((station, i) => {
            const cls = station.dailyPassengers > 200000 ? 'strip--high' : 'strip--mid';
            const card = document.createElement('div');
            card.className = 'station-card';
            card.style.animationDelay = `${i * 40}ms`;
            card.innerHTML = `
        <div class="station-card-header">
          <span class="station-code">${station.code}</span>
          <span class="station-zone-badge">${station.zone}</span>
        </div>
        <div class="station-name">${station.name}</div>
        <div class="station-city">${station.city}</div>
        <div class="station-stats">
          <div class="station-stat">
            <div class="station-stat-val">${station.platforms}</div>
            <div class="station-stat-key">Platforms</div>
          </div>
          <div class="station-stat">
            <div class="station-stat-val">${station.dailyTrains}</div>
            <div class="station-stat-key">Daily Trains</div>
          </div>
          <div class="station-stat">
            <div class="station-stat-val">${(station.dailyPassengers / 1000).toFixed(0)}K</div>
            <div class="station-stat-key">Passengers</div>
          </div>
        </div>
        <div class="station-strip ${cls}"></div>
      `;
            card.addEventListener('click', () => {
                showToast(`${station.name} (${station.code}) — Rating: ${station.rating}★`, 'info');
            });
            container.appendChild(card);
        });
    }

    renderCards(STATIONS);

    if (searchInput && !searchInput.dataset.bound) {
        searchInput.dataset.bound = '1';
        searchInput.addEventListener('input', () => {
            const q = searchInput.value.toLowerCase();
            const filtered = STATIONS.filter(s =>
                s.name.toLowerCase().includes(q) ||
                s.code.toLowerCase().includes(q) ||
                s.city.toLowerCase().includes(q) ||
                s.zone.toLowerCase().includes(q)
            );
            renderCards(filtered);
        });
    }
};
