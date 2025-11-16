<script>
  import { goto } from '$app/navigation';

  let tab = 'vehicle';

  // For Add Vehicle form
  let vName = '';
  let vPlate = '';
  let vType = '';

  function addVehicle() {
    // Integration placeholder: add vehicle to backend here
    vName = vPlate = vType = '';
    alert('Vehicle added!');
  }

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="quickadd-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>
  <h1 class="quickadd-title">Quick Add</h1>

  <div class="quickadd-card">
    <div class="quickadd-tabs">
      <button class="quickadd-tab {tab==='vehicle' ? 'active' : ''}" on:click={() => tab='vehicle'}>
        <svg width="19" height="19" style="margin-right:10px;" fill="none" stroke="#1cc5ff" stroke-width="2"><ellipse cx="9.5" cy="9.5" rx="8" ry="6"/><circle cx="9.5" cy="13" r="2"/></svg>
        Add Vehicle
      </button>
      <button class="quickadd-tab {tab==='driver' ? 'active' : ''}" on:click={() => tab='driver'}>
        <svg width="19" height="19" style="margin-right:10px;" fill="none" stroke="#1cc5ff" stroke-width="2"><circle cx="9.5" cy="7" r="4"/><path d="M3 17v-2a6.5 6.5 0 0113 0v2"/></svg>
        Add Driver
      </button>
    </div>

    {#if tab === 'vehicle'}
      <form class="quickadd-form" on:submit|preventDefault={addVehicle}>
        <label>
          <span>Vehicle Name</span>
          <input type="text" placeholder="e.g., Truck A" bind:value={vName} required />
        </label>
        <label>
          <span>License Plate</span>
          <input type="text" placeholder="e.g., ABC-123" bind:value={vPlate} required />
        </label>
        <label>
          <span>Vehicle Type</span>
          <input type="text" placeholder="e.g., Cargo Truck" bind:value={vType} required />
        </label>
        <button class="add-btn" type="submit">
          <svg width="17" height="17" style="margin-right:7px;" fill="none" stroke="#fff" stroke-width="2"><ellipse cx="8.5" cy="8.5" rx="7" ry="5.5"/><circle cx="8.5" cy="13" r="2"/></svg>
          Add Vehicle
        </button>
      </form>
    {:else}
      <form class="quickadd-form">
        <label>
          <span>Driver Name</span>
          <input type="text" placeholder="e.g., Rajiv Singh" required />
        </label>
        <label>
          <span>Phone Number</span>
          <input type="text" placeholder="e.g., 9876543210" required />
        </label>
        <button class="add-btn" type="submit">
          <svg width="17" height="17" style="margin-right:7px;" fill="none" stroke="#fff" stroke-width="2"><circle cx="8.5" cy="6" r="3"/><path d="M2.5 17v-1.5a6.5 6.5 0 0113 0V17"/></svg>
          Add Driver
        </button>
      </form>
    {/if}
  </div>
</div>

<style>
body { background: #f9fdff; }
.quickadd-container {
  max-width: 620px;
  margin: 45px auto 0 auto;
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
  margin-bottom: 24px;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 12px #19c3fb21;
}
.back-dash-btn:hover { background: #d2f2ff; }
.quickadd-title {
  font-size: 2.1rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 28px;
  margin-left: 3px;
}
.quickadd-card {
  background: #fff;
  border-radius: 15px;
  box-shadow: 0 4px 44px #18deeb12;
  padding: 28px 35px 37px 35px;
}
.quickadd-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 25px;
}
.quickadd-tab {
  flex: 1;
  background: #f3faff;
  border: none;
  font-size: 1.12rem;
  font-weight: 600;
  color: #222b4f;
  border-radius: 8px 8px 0 0;
  padding: 11px 0;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: background .15s;
}
.quickadd-tab.active {
  background: #eafaff;
  color: #19c3fb;
  box-shadow: 0 3px 18px #19c3fb17;
}
.quickadd-form {
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-top: 14px;
}
.quickadd-form label {
  font-weight: 500;
  color: #183f5c;
  display: flex;
  flex-direction: column;
  gap: 9px;
  font-size: 1.12rem;
}
.quickadd-form input {
  border: none;
  background: #f4fbff;
  border-radius: 8px;
  padding: 15px 18px;
  font-size: 1.08rem;
  margin-top: 5px;
  margin-bottom: 0;
  color: #24344a;
  box-shadow: 0 2px 8px #19c3fb0a;
  transition: outline .13s;
}
.quickadd-form input:focus { outline: 2px solid #1df3ea73; }
.add-btn {
  background: #19c3fb;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 15px 0;
  margin-top: 30px;
  width: 100%;
  font-size: 1.07rem;
  font-weight: 600;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 2px 11px #19c3fb14;
  cursor: pointer;
  transition: background .13s;
}
.add-btn:hover { background: #17a2dc; }
</style>
