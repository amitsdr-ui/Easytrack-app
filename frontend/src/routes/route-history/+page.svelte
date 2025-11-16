<script>
  import { goto } from '$app/navigation';

  let routes = [
    {
      vehicle: 'Truck A',
      plate: 'ABC-123',
      date: '2024-01-15 08:30',
      trips: ['Warehouse A', 'Customer Site B'],
      distance: '45.2 km',
      duration: '1h 20m'
    },
    {
      vehicle: 'Van B',
      plate: 'XYZ-456',
      date: '2024-01-15 10:15',
      trips: ['Depot Central', 'Distribution Center'],
      distance: '28.7 km',
      duration: '45m'
    },
    {
      vehicle: 'Car C',
      plate: 'DEF-789',
      date: '2024-01-15 14:00',
      trips: ['Office', 'Client Meeting'],
      distance: '12.3 km',
      duration: '25m'
    }
  ];

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="route-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>
  <h1 class="route-title">Route History</h1>

  {#each routes as r}
    <div class="route-card">
      <div class="route-card-header">
        <div class="route-icon">
          <svg width="33" height="33" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#e9f8ff"/><circle cx="12" cy="12" r="6" fill="#adf3ff"/><circle cx="12" cy="12" r="3.6" fill="#19c3fb"/></svg>
        </div>
        <div>
          <div class="vehicle-main"><b>{r.vehicle} - {r.plate}</b></div>
          <div class="date">{r.date}</div>
        </div>
        <div class="route-metrics">
          <div class="metric">
            <svg width="18" height="18" fill="none" stroke="#1dc6ff"><path d="M2 10c2-5 8-7 12-2 3 4 2 8-1 10s-8-1-11-8z"/></svg>
            <span>{r.distance}</span>
          </div>
          <div class="metric" style="margin-top:9px;">
            <svg width="17" height="17" fill="none" stroke="#62b9de"><circle cx="8.5" cy="8.5" r="7" /><path d="M8.5 4v5h3"/></svg>
            <span>{r.duration}</span>
          </div>
        </div>
      </div>
      <div class="route-timeline">
        {#each r.trips as t, i}
          <div class="route-step">
            <div class={i === 0 ? "dot start-dot" : "dot"}></div>
            <div class={i === 0 ? "route-place highlight" : "route-place"}>{t}</div>
          </div>
        {/each}
      </div>
    </div>
  {/each}
</div>

<style>
body { background: #f9fdff; }
.route-container {
  max-width: 1000px;
  margin: 36px auto 0 auto;
  background: transparent;
}
.back-dash-btn {
  background: #eaf6ff;
  color: #19c3fb;
  font-weight: bold;
  border: none;
  padding: 12px 28px;
  border-radius: 9px;
  font-size: 1rem;
  cursor: pointer;
  margin-bottom: 28px;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 12px #19c3fb21;
  transition: background .13s;
}
.back-dash-btn:hover { background: #d2f2ff; }
.route-title {
  font-size: 2.2rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 28px;
  margin-left: 4px;
}
.route-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 44px #1ae9fa17;
  padding: 28px 32px 18px 32px;
  margin-bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-width: 320px;
}
.route-card-header {
  display: flex;
  align-items: flex-start;
  gap: 18px;
}
.route-icon {
  margin-top: 4px;
  margin-right: 4px;
  flex-shrink: 0;
}
.vehicle-main {
  font-size: 1.18rem;
  margin-bottom: 3px;
  color: #1e294f;
}
.date { color: #7e9db9; font-size: 1rem; margin-bottom: 2px; }
.route-metrics {
  margin-left: auto;
  text-align: right;
  display: flex;
  flex-direction: column;
  gap: 1px;
  align-items: flex-end;
}
.metric {
  color: #1dc6ff;
  font-size: 1.03rem;
  font-weight: 500;
  display:flex; align-items:center; gap:6px;
}
.route-timeline {
  margin-top: 18px;
  margin-left: 58px;
}
.route-step {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 11px;
  min-height: 24px;
}
.dot {
  width: 13px;
  height: 13px;
  background: #e5f6ff;
  border-radius: 50%;
  border: 2.2px solid #baeaff;
}
.start-dot {
  background: #1ce1fc;
  border: 2.2px solid #1ce1fc;
}
.route-place {
  font-size: 1.02rem;
  color: #658ad6;
  margin-bottom: 2px;
}
.route-place.highlight {
  color: #134c72;
  font-weight: 600;
  font-size: 1.11rem;
}
</style>
