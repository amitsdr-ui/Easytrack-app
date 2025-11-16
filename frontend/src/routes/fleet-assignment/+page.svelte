<script>
  import { goto } from '$app/navigation';

  let vehicles = [
    { name: 'Truck A', plate: 'ABC-123', driver: 'Rajiv Singh' },
    { name: 'Van B', plate: 'XYZ-456', driver: 'Open' },
    { name: 'Car C', plate: 'DEF-789', driver: 'Priya Nair' }
  ];

  let drivers = ['Rajiv Singh', 'Priya Nair', 'Akash Gupta', 'Open'];
  let assigned = vehicles.map(v => v.driver);

  function assignDriver(idx, event) {
    assigned[idx] = event.target.value;
    vehicles[idx].driver = event.target.value;
  }

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="fleet-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>
  <h1 class="fleet-title">Fleet Assignment</h1>
  <div class="fleet-card">
    <div class="card-title">Assign Drivers to Vehicles</div>
    <table class="fleet-table">
      <thead>
        <tr>
          <th>Vehicle</th>
          <th>License Plate</th>
          <th>Assigned Driver</th>
        </tr>
      </thead>
      <tbody>
        {#each vehicles as v, idx}
          <tr>
            <td>{v.name}</td>
            <td>{v.plate}</td>
            <td>
              <select class="fleet-select" bind:value={assigned[idx]} on:change={(e) => assignDriver(idx, e)}>
                {#each drivers as d}
                  <option value={d}>{d}</option>
                {/each}
              </select>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
body { background: #f9fdff; }
.fleet-container {
  max-width: 980px;
  margin: 42px auto;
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
  margin-bottom: 24px;
  letter-spacing: 0.03em;
  box-shadow: 0 2px 12px #19c3fb21;
  transition: background .13s;
}
.back-dash-btn:hover { background: #d2f2ff; }
.fleet-title {
  font-size: 2.2rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 14px;
  margin-left: 4px;
}
.fleet-card {
  background: #fff;
  border-radius: 19px;
  box-shadow: 0 4px 54px #22caf855;
  padding: 28px 30px 26px 30px;
  margin-bottom: 8px;
}
.card-title {
  font-weight: bold;
  font-size: 1.41rem;
  margin-bottom: 16px;
  color: #163c60;
}
.fleet-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 0;
  font-size: 1.01rem;
  margin-top: 3px;
}
.fleet-table th {
  font-weight: bold;
  background: none;
  padding: 11px 6px 9px 4px;
  color: #243c59;
  font-size: 1rem;
}
.fleet-table td {
  padding: 12px 7px 12px 2px;
  vertical-align: middle;
  border-top: 1px solid #eaf3fa;
}
.fleet-table tr:first-child td, .fleet-table tr:first-child th {
  border-top: none;
}
.fleet-select {
  border: none;
  background: #f6fbff;
  border-radius: 11px;
  padding: 9px 22px 9px 11px;
  font-size: 1.09rem;
  color: #223e4a;
  box-shadow: 0 2px 7px #19c3fb19;
  margin-right: 0;
}
.fleet-select:focus { outline: 2px solid #19c3fb77; }
</style>
