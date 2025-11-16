<script>
  import { goto } from '$app/navigation';

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="analytics-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>
  <h1 class="analytics-title">Analytics</h1>

  <div class="analytics-grid">
    <div class="metric-card">
      <div class="metric-head">Total Distance</div>
      <div class="metric-icon">
        <svg width="29" height="29" fill="none" viewBox="0 0 24 24"><path d="M17 17a6 6 0 10-8 0M21 21L3 3" stroke="#1de5fb" stroke-width="2" /></svg>
      </div>
      <div class="metric-main">2,543 <span class="unit">km</span></div>
      <div class="metric-sub good">+12.5% from last month</div>
    </div>
    <div class="metric-card">
      <div class="metric-head">Fuel Efficiency</div>
      <div class="metric-icon">
        <svg width="29" height="29" fill="none" viewBox="0 0 24 24"><path d="M15 16a4 4 0 11-8 0c0-5 8-5 8 0ZM20 13V7a2 2 0 00-2-2h-2.879a2 2 0 00-1.414.586l-7.121 7.121a2 2 0 000 2.828l2.879 2.879a2 2 0 002.828 0l6.465-6.465a6 6 0 11-8.485 8.485l-1.414-1.415a6 6 0 118.485-8.484l1.415 1.415A2 2 0 0020 13z" stroke="#1ddde0" stroke-width="2"/></svg>
      </div>
      <div class="metric-main">8.2 <span class="unit">L/100km</span></div>
      <div class="metric-sub warn">-5.3% from last month</div>
    </div>
    <div class="metric-card">
      <div class="metric-head">Active Vehicles</div>
      <div class="metric-icon">
        <svg width="29" height="29" fill="none" viewBox="0 0 24 24"><path d="M4 15v2a2 2 0 002 2h1m10-4v2a2 2 0 002 2h-1M12 20v-3.75M8 9v-2a4 4 0 118 0v2" stroke="#1dc6ff" stroke-width="2"/></svg>
      </div>
      <div class="metric-main">24</div>
      <div class="metric-sub good">+2 from last month</div>
    </div>
    <div class="metric-card">
      <div class="metric-head">Operating Cost</div>
      <div class="metric-icon">
        <svg width="27" height="27" fill="none" viewBox="0 0 16 16"><rect width="16" height="16" rx="8" fill="#eafdff"/><text x="4" y="13" font-size="10" fill="#19c3fb">$</text></svg>
      </div>
      <div class="metric-main">$12,450</div>
      <div class="metric-sub good">+8.7% from last month</div>
    </div>
  </div>

  <div class="analytics-panel">
    <div class="panel-title">Performance Overview</div>
    <div style="color:#95aec2; text-align:center; margin-top:60px;">
      Chart visualization would appear here
    </div>
  </div>
</div>

<style>
body { background: #f9fdff; }
.analytics-container {
  max-width: 1200px;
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
.analytics-title {
  font-size: 2.2rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 27px;
  margin-left: 4px;
}
.analytics-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px 34px;
  margin-bottom: 32px;
}
.metric-card {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 3px 30px #1ae9fa0c;
  padding: 30px 27px 20px 32px;
  min-width: 280px;
  margin-bottom: 5px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 105px;
}
.metric-head {
  color: #6ba0d7;
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 11px;
}
.metric-main {
  font-size: 2rem;
  font-weight: bold;
  color: #13283b;
  margin-bottom: 2px;
}
.metric-card .unit {
  font-size: 1.03rem;
  color: #6ca5c9;
  margin-left: 7px;
  font-weight: normal;
}
.metric-sub {
  font-size: 1.01rem;
  margin-top: 7px;
  font-weight: 500;
}
.metric-sub.good {
  color: #23be8d;
}
.metric-sub.warn {
  color: #e65c55;
}
.metric-icon {
  position: absolute;
  top: 17px;
  right: 18px;
  width: 36px;
  height: 36px;
  background: #e9f8ff;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 11px;
  font-size: 1.48rem;
}
.analytics-panel {
  margin-top: 13px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 44px #1ae9fa17;
  padding: 38px 37px 62px 37px;
}
.panel-title {
  font-size: 1.21rem;
  font-weight: bold;
  margin-bottom: 9px;
  color: #223a5d;
}
@media (max-width: 900px) {
  .analytics-grid { grid-template-columns: 1fr; }
  .metric-card { min-width: 0; }
}
</style>
