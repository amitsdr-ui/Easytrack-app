<script>
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  let vehicles = [
    { name: 'Truck A', plate: 'ABC-123', type: 'Cargo Truck', status: 'Active' },
    { name: 'Van B', plate: 'XYZ-456', type: 'Delivery Van', status: 'Active' },
    { name: 'Car C', plate: 'DEF-789', type: 'Sedan', status: 'Maintenance' }
  ];
  let newName = '';
  let newPlate = '';
  let newType = '';

  function addVehicle() {
    if (!newName || !newPlate || !newType) return;
    vehicles = [...vehicles, { name: newName, plate: newPlate, type: newType, status: 'Active' }];
    newName = newPlate = newType = '';
  }

  function deleteVehicle(idx) {
    vehicles = vehicles.filter((v, i) => i !== idx);
  }

  function goBack() {
    goto('/dashboard');
  }
</script>

<div class="vehicle-container">
  <button class="back-dash-btn" on:click={goBack}>
    <svg width="17" height="17" style="margin-right:8px;vertical-align:-4px" fill="none" stroke="#19c3fb" stroke-width="2"><path d="M11 3 5 9l6 6"/></svg>
    Back to Dashboard
  </button>

  <h1 class="vehicle-page-title">All Vehicles</h1>

  <div class="vehicle-card">
    <div class="card-title">Add New Vehicle</div>
    <form class="vehicle-form" on:submit|preventDefault={addVehicle}>
      <input class="vehicle-input" type="text" placeholder="Vehicle Name" bind:value={newName} />
      <input class="vehicle-input" type="text" placeholder="License Plate" bind:value={newPlate} />
      <input class="vehicle-input" type="text" placeholder="Type" bind:value={newType} />
      <button class="add-btn" type="submit">
        <svg width="17" height="17" style="margin-right:6px;" fill="none" stroke="#fff" stroke-width="2"><path d="M8.5 3v11m-5.5-5.5h11"/></svg>
        Add Vehicle
      </button>
    </form>
  </div>

  <div class="vehicle-card" style="margin-top:30px;">
    <div class="card-title">Vehicle List</div>
    <table class="vehicle-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>License Plate</th>
          <th>Type</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {#each vehicles as v, idx}
          <tr>
            <td><strong>{v.name}</strong></td>
            <td>{v.plate}</td>
            <td>{v.type}</td>
            <td>
              {#if v.status === 'Active'}
                <span class="status-pill active">Active</span>
              {:else}
                <span class="status-pill maintenance">Maintenance</span>
              {/if}
            </td>
            <td>
              <button class="icon-btn edit-btn" title="Edit" disabled>
                <svg width="17" height="17" fill="none" stroke="#111" stroke-width="2"><path d="M12.5 4.5 14 6a2.13 2.13 0 0 1 0 3l-6.7 6.7c-.4.4-1.1.4-1.5 0l-1.2-1.2c-.4-.4-.4-1.1 0-1.5l6.7-6.7a2.13 2.13 0 0 1 3 0Z"/></svg>
              </button>
              <button class="icon-btn delete-btn" title="Delete" on:click={() => deleteVehicle(idx)}>
                <svg width="17" height="17" fill="none" stroke="#e44444" stroke-width="2"><path d="M6 6v6m5-6v6"/><path d="M2 4h13M5 4v-1c0-.6.4-1 1-1h3c.6 0 1 .4 1 1v1m4 0v10c0 .6-.4 1-1 1H5c-.6 0-1-.4-1-1V4"/></svg>
              </button>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</div>

<style>
body { background: #f9fdff; }
.vehicle-container {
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
.vehicle-page-title {
  font-size: 2.2rem;
  font-weight: bold;
  color: #232d46;
  margin-bottom: 14px;
  margin-left: 4px;
}
.vehicle-card {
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
.vehicle-form {
  display: flex;
  gap: 18px;
  align-items: center;
  margin-bottom: 0;
}
.vehicle-input {
  flex: 1;
  border: none;
  background: #f6fbff;
  border-radius: 11px;
  padding: 13px 22px;
  font-size: 1.13rem;
  color: #223e4a;
  margin-right: 0;
  box-shadow: 0 2px 9px #19c3fb13;
}
.vehicle-input:focus {
  outline: 2px solid #19c3fb77;
}
.add-btn {
  background: #19c3fb;
  color: #fff;
  font-weight: bold;
  font-size: 1.08rem;
  border: none;
  border-radius: 11px;
  padding: 13px 31px;
  display: flex;
  align-items: center;
  gap: 7px;
  box-shadow: 0 2px 12px #19c3fb13;
  cursor: pointer;
  margin-left: 9px;
  transition: background .13s;
}
.add-btn:hover {
  background: #17a2dc;
}
.vehicle-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0 0;
  font-size: 1.01rem;
  margin-top: 3px;
}
.vehicle-table th {
  font-weight: bold;
  background: none;
  padding: 11px 6px 9px 4px;
  color: #243c59;
  font-size: 1rem;
}
.vehicle-table td {
  padding: 12px 7px 12px 2px;
  vertical-align: middle;
  border-top: 1px solid #eaf3fa;
}
.vehicle-table tr:first-child td, .vehicle-table tr:first-child th {
  border-top: none;
}
.vehicle-table td button.icon-btn {
  background: transparent;
  border: none;
  padding: 5px 9px 5px 6px;
  border-radius: 8px;
  cursor: pointer;
  box-shadow: none;
  transition: background .11s;
  vertical-align: middle;
}
.vehicle-table td button.icon-btn.edit-btn:hover {
  background: #f2faff;
}
.vehicle-table td button.icon-btn.delete-btn:hover {
  background: #fff3f4;
}
.status-pill {
  font-size: 0.97rem;
  padding: 6px 17px;
  border-radius: 15px;
  font-weight: 500;
  margin-right: 4px;
  box-shadow: 0 2px 7px #1acefb11;
  display: inline-block;
}
.status-pill.active {
  background: #eafdff;
  color: #1acefb;
  border: 1px solid #9eedff;
}
.status-pill.maintenance {
  background: #f3f3ff;
  color: #a29af9;
  border: 1px solid #e3eaff;
}
</style>
