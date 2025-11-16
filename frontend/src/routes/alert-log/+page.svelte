<script>
  import { goto } from '$app/navigation';

  let alerts = [
    {
      type: "critical",
      title: "Critical Speed Violation",
      desc: "Vehicle exceeded speed limit by 25 km/h",
      vehicle: "Truck A - ABC-123",
      time: "2024-01-15 14:30"
    },
    {
      type: "warning",
      title: "Maintenance Due",
      desc: "Scheduled maintenance is approaching in 3 days",
      vehicle: "Van B - XYZ-456",
      time: "2024-01-15 12:15"
    },
    {
      type: "info",
      title: "Route Completed",
      desc: "Delivery route successfully completed",
      vehicle: "Car C - DEF-789",
      time: "2024-01-15 11:00"
    },
    {
      type: "warning",
      title: "Low Fuel Alert",
      desc: "Fuel level below 20%",
      vehicle: "Truck A - ABC-123",
      time: "2024-01-15 09:45"
    }
  ];

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="alert-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>
  <h1 class="alert-title">Alert Log</h1>

  {#each alerts as a}
    <div class="alert-card">
      <div class="alert-row">
        <div class="alert-icon">
          {#if a.type === 'critical'}
            <svg width="32" height="32" fill="#ffe0e0" viewBox="0 0 24 24"><circle cx="16" cy="16" r="16" fill="#fff0f1"/><circle cx="16" cy="16" r="14" fill="#ffe0e0"/><circle cx="12" cy="12" r="11" fill="#ffebee"/><circle cx="12" cy="12" r="8" fill="#ff7774"/><text x="9" y="20" font-size="17" fill="#ed1733">!</text></svg>
          {:else if a.type === 'warning'}
            <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#fffceb"/><circle cx="16" cy="16" r="11" fill="#ffe38a"/><path d="M16 11v6m0 4v2" stroke="#eab221" stroke-width="2"/><circle cx="16" cy="21.5" r="1.1" fill="#eab221"/></svg>
          {:else}
            <svg width="32" height="32" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#eafdff"/><circle cx="16" cy="16" r="11" fill="#84e3ff"/><path d="M10 21c0-2.42 3-7.5 6-7.5s6 5.08 6 7.5" stroke="#16c8ee" stroke-width="2"/><circle cx="16" cy="17.1" r="2.7" fill="#19c3fb"/></svg>
          {/if}
        </div>
        <div>
          <div class="alert-headline">{a.title}</div>
          <div class="alert-desc">{a.desc}</div>
          <div class="alert-meta">{a.vehicle} &nbsp; • &nbsp; {a.time}</div>
        </div>
      </div>
    </div>
  {/each}
</div>

<style>
body { background: #f9fdff; }
.alert-container {
  max-width: 980px;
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
  margin-bottom: 20px;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 12px #19c3fb21;
}
.back-dash-btn:hover { background: #d2f2ff; }
.alert-title {
  font-size: 2.2rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 27px;
  margin-left: 4px;
}
.alert-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 44px #1ae9fa17;
  padding: 23px 30px 16px 30px;
  margin-bottom: 17px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.alert-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}
.alert-icon { margin-right: 12px; min-width: 38px; }
.alert-headline {
  font-size: 1.19rem;
  font-weight: bold;
  margin-bottom: 6px;
  color: #2b213c;
}
.alert-desc {
  color: #4f6275;
  font-size: 1.08rem;
  margin-bottom: 7px;
  margin-top: -3px;
}
.alert-meta {
  font-size: 0.98rem;
  color: #83a2c1;
}
</style>
