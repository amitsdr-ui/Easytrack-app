<script>
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';
  let name = "";
  let loading = true;
  let error = "";
  let sidebarOpen = true;
  let darkMode = false;

  const sunIcon = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#19c3fb" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2m11-11h-2M3 12H1m17.07-7.07l-1.41 1.41M6.34 17.66l-1.41 1.41M17.66 17.66l-1.41-1.41M6.34 6.34l-1.41-1.41"/></svg>`;
  const moonIcon = `<svg width="22" height="22" fill="none" stroke="#19c3fb" stroke-width="2" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1111.21 3a7.5 7.5 0 0010.5 9.79z"/></svg>`;

  function toggleDarkMode() { darkMode = !darkMode; }

  const sidebar = [
    { name: 'Dashboard', icon: 'dashboard' },
    { name: 'Vehicles', icon: 'car' },
    { name: 'Fleet Assignment', icon: 'user' },
    { name: 'Route History', icon: 'route' },
    { name: 'Alert Log', icon: 'alert' },
    { name: 'Analytics', icon: 'chart' },
    { name: 'Settings', icon: 'settings' }
  ];

  const features = [
    { icon: 'car', title: 'All Vehicles', desc: 'View/add/edit/delete all registered vehicles and their details.' },
    { icon: 'user', title: 'Fleet Assignment', desc: 'Assign or manage drivers for each vehicle.' },
    { icon: 'route', title: 'Route History', desc: 'See route history and trips per vehicle (demo or static data).' },
    { icon: 'alert', title: 'Alert Log', desc: 'See latest alerts: overspeed, breakdown, maintenance.' },
    { icon: 'chart', title: 'Analytics', desc: 'See total vehicles, alerts, activity, and download reports.' },
    { icon: 'plus', title: 'Quick Add', desc: 'One-click add new vehicle or driver to your fleet dashboard.' }
  ];

  onMount(async () => {
    try {
      const res = await fetch("http://localhost:3000/api/auth/me");
      const data = await res.json();
      if (data.success && data.user && data.user.name) {
        name = data.user.name;
      } else {
        error = "No user data found!";
      }
    } catch (err) {
      error = "Network error. Is your backend running?";
    } finally {
      loading = false;
    }
  });

  function icon(name) {
    if (name === 'dashboard') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><rect width="8" height="8" x="3" y="3" rx="2"/><rect width="8" height="8" x="13" y="3" rx="2"/><rect width="8" height="8" x="3" y="13" rx="2"/><rect width="8" height="8" x="13" y="13" rx="2"/></svg>`;
    if (name === 'car') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><path d="M5 16v2.5a1.5 1.5 0 001.5 1.5h11a1.5 1.5 0 001.5-1.5V16M3 16v-2.6c0-.7.5-1.4 1.1-1.5l1.2-5A2 2 0 017.2 6h9.6a2 2 0 011.9 1.6l1.2 5c.7.1 1.1.8 1.1 1.5V16M3 16v0z"/><circle cx="6.5" cy="16.5" r="1.5"/><circle cx="17.5" cy="16.5" r="1.5"/></svg>`;
    if (name === 'user') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0114 0v2"/></svg>`;
    if (name === 'route') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M6 17v-7a2 2 0 012-2h8"/></svg>`;
    if (name === 'alert') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><path d="M10 14h4m-2-7v4m1 9a9 9 0 110-18 9 9 0 010 18z"/></svg>`;
    if (name === 'chart') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><path d="M4 18V8m4 10V4m4 14v-7m4 7v-4m4 4V2"/></svg>`;
    if (name === 'settings') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15A1.65 1.65 0 0021 13.6V10.4A1.65 1.65 0 0019.4 9M4.6 9A1.65 1.65 0 003 10.4v3.2A1.65 1.65 0 004.6 15m1.4 4A1.65 1.65 0 007.6 21h8.8a1.65 1.65 0 001.6-1.4"/></svg>`;
    if (name === 'plus') return `<svg width="22" height="22" fill="none" stroke="#19c3fb" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`;
    if (name === 'logout') return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f44336"><path d="M16 17.25V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1.75"/><polyline points="10 15 15 12 10 9"/><line x1="15" y1="12" x2="21" y2="12"/></svg>`;
    return '';
  }
  function handleLogout() { goto('/login'); }
</script>

<div class="ez-layout" class:darkmode={darkMode}>
  <aside class:collapsed={!sidebarOpen} class="ez-sidebar">
    <div class="ez-sidebar-top">
      <div class="ez-sidebar-logo-row">
        <img src="/2343803.png" alt="Easytrack" class="ez-sidebar-logo" />
        {#if sidebarOpen}<span>Easytrack</span>{/if}
      </div>
      <nav class="ez-sidebar-nav">
        {#each sidebar as s}
          <div class="ez-sidebar-item">
            {@html icon(s.icon)}
            {#if sidebarOpen}<span>{s.name}</span>{/if}
          </div>
        {/each}
      </nav>
    </div>
    <div class="ez-sidebar-logout">
      <div class="ez-sidebar-item ez-logout" on:click={handleLogout}>
        {@html icon('logout')}
        {#if sidebarOpen}<span>Logout</span>{/if}
      </div>
    </div>
  </aside>

  <main class="ez-dash-content">
    <header class="ez-dash-topbar">
      <button class="ez-sidebar-toggle-center" on:click={() => sidebarOpen = !sidebarOpen} title="Menu">
        <svg width="25" height="25" fill="none"><rect x="5" y="8" width="15" height="2.1" rx="1" fill="#19c3fb"/><rect x="5" y="15" width="15" height="2.1" rx="1" fill="#19c3fb"/></svg>
      </button>
      <span class="ez-dash-title">Dashboard</span>
      <div class="ez-dash-profile">
        <span class="ez-profile-avatar">
          {name && name.length > 0 ? name[0].toUpperCase() : "U"}
        </span>
        <span class="ez-profile-name">{name ? name : "User"}</span>
      </div>
      <button class="ez-mode-toggle" on:click={toggleDarkMode} title="Toggle dark mode">
        {@html darkMode ? moonIcon : sunIcon}
      </button>
    </header>
    <section class="ez-dash-features-section">
      <h2 class="ez-dash-h2">Powerful Features</h2>
      <p class="ez-dash-h2-desc">Everything you need to monitor, manage, and optimize your vehicle fleet</p>
      <div class="ez-dash-features">
        {#each features.slice(0,3) as f}
          <div 
            class="ez-feature-card"
            on:click={() => {
              if (f.title === 'All Vehicles') goto('/vehicles');
              else if (f.title === 'Fleet Assignment') goto('/fleet-assignment');
              else if (f.title === 'Route History') goto('/route-history');
            }}
            style={(
              f.title === 'All Vehicles'
              || f.title === 'Fleet Assignment'
              || f.title === 'Route History'
            ) ? 'cursor:pointer;' : ''}
          >
            <div class="ez-feature-icon">{@html icon(f.icon)}</div>
            <div class="ez-feature-head">{f.title}</div>
            <div class="ez-feature-desc">{f.desc}</div>
          </div>
        {/each}
      </div>
      <div class="ez-dash-features">
        {#each features.slice(3,6) as f}
          <div 
            class="ez-feature-card"
            on:click={() => {
              if (f.title === 'Alert Log') goto('/alert-log');
              else if (f.title === 'Analytics') goto('/analytics');
              else if (f.title === 'Quick Add') goto('/quick-add');
            }}
            style={(
              f.title === 'Alert Log'
              || f.title === 'Analytics'
              || f.title === 'Quick Add'
            ) ? 'cursor:pointer;' : ''}
          >
            <div class="ez-feature-icon">{@html icon(f.icon)}</div>
            <div class="ez-feature-head">{f.title}</div>
            <div class="ez-feature-desc">{f.desc}</div>
          </div>
        {/each}
      </div>
    </section>
  </main>
</div>

<style>
  .darkmode {
  background: #101624 !important;
}
.darkmode .ez-dash-content {
  background: linear-gradient(120deg,#142236 86%,#12213f 120%) !important;
}
.darkmode .ez-dash-topbar,
.darkmode .ez-sidebar {
  background: #14202d !important;
  color: #e4f6ff !important;
}
.darkmode .ez-sidebar-logo-row,
.darkmode .ez-sidebar {
  color: #5ad2ef !important;
}
.darkmode .ez-sidebar-item,
.darkmode .ez-sidebar-item span {
  color: #beeaff !important;
}
.darkmode .ez-sidebar-item:hover, .darkmode .ez-sidebar-item.active {
  background: #1c3450 !important;
  color: #74f7ff !important;
  border-left: 4px solid #00dffe !important;
}
.darkmode .ez-sidebar-logout, .darkmode .ez-logout {
  color: #ff94ad !important;
  background: #111925 !important;
}
.darkmode .ez-sidebar-logout {
  border-top: 1.5px solid #274468 !important;
}
.darkmode .ez-sidebar-item.ez-logout:hover {
  color: #fff !important;
  background: #f1627d !important;
  border-left: 4px solid #ffd6e1 !important;
}
.darkmode .ez-profile-avatar {
  background: #37c3fa !important;
  color: #000000ff !important;
  box-shadow: 0 2px 12px #1ae3fb44;
}
.darkmode .ez-profile-name {
  color: #004a94ff !important;
  font-weight: 600;
  letter-spacing: 0.02em;
}
/* NEW: Ensure visibility for Dashboard heading and brand in dark mode */
.darkmode .ez-dash-title {
  color: #69dfff !important;
  font-weight: bold;
}
.darkmode .ez-sidebar-logo-row span {
  color: #51e0ff !important;
  font-weight: bold;
}
.darkmode .ez-dash-h2 {
  color: #47e6ff !important;
  text-shadow: 0 2px 12px #102732;
}
.darkmode .ez-dash-h2-desc {
  color: #9deaf6 !important;
}
.darkmode .ez-feature-card {
  background: #1d273a !important;
  color: #e2fcff !important;
  border-color: #48e6ff !important;
  box-shadow: 0 3px 18px #09192977;
}
.darkmode .ez-feature-card:hover, 
.darkmode .ez-feature-card:focus-visible {
  background: #213147 !important;
  box-shadow: 0 18px 54px 0 #16e3e666,0 13px 45px 0 #2eddf6;
  border-color: #30e2ff !important;
}
.darkmode .ez-feature-head {
  color: #71dbff !important;
}
.darkmode .ez-feature-desc {
  color: #a8eaff !important;
}
.darkmode .ez-feature-icon {
  background: #183550 !important;
  color: #93eaff !important;
}

/* --- LIGHT MODE styles unchanged below --- */
.ez-layout { display: flex; width: 100vw; min-height: 100vh;}
.ez-sidebar {
  width: 220px; min-width: 220px;
  background: #fff;
  border-right: 1.5px solid #e9f5fa;
  min-height: 100vh;
  display: flex; flex-direction: column; justify-content: space-between;
  transition: width .2s;
}
.ez-sidebar.collapsed { width: 64px; min-width:64px;}
.ez-sidebar-top { flex: 1;}
.ez-sidebar-logo-row {
  display: flex; align-items: center; gap: 10px;
  font-size: 1.36rem; font-weight: bold; color: #19c3fb;
  padding: 31px 0 39px 20px;
  position: relative;
}
.ez-sidebar-logo { width: 36px; height: 36px; }
.ez-sidebar-toggle, .ez-sidebar-toggle-center {
  background: none; border: none; cursor:pointer; margin-left: auto; padding: 0 6px;
  display: flex; align-items: center; justify-content: center;
}
.ez-sidebar-toggle-center { margin-left: 9px; margin-right: 16px;}
.ez-sidebar.collapsed .ez-sidebar-logo-row span,
.ez-sidebar.collapsed .ez-sidebar-item span { display: none;}
.ez-sidebar-nav { display: flex; flex-direction: column; gap: 4px; }
.ez-sidebar-item {
  display: flex; align-items: center; gap: 13px;
  padding: 13px 12px 13px 22px;
  font-size: 1.13rem;
  color: #244555;
  cursor: pointer;
  border-left: 4px solid transparent;
  border-radius: 6px 0 0 6px;
  font-weight: 500;
  transition: background .14s, color .14s;
}
.ez-sidebar-item:hover, .ez-sidebar-item.active {
  background: #eaf9ff;
  color: #1279e0;
  border-left: 4px solid #19c3fb;
}
.ez-sidebar-logout {
  margin-top: auto;
  width: 100%;
  position: sticky;
  bottom: 0px;
  background: #fff;
  z-index: 2; border-top: 1.5px solid #e9f5fa;
}
.ez-logout { color: #f44336 !important; }
.ez-sidebar-item svg { display: block; }
.ez-dash-content {
  flex: 1;
  background: linear-gradient(90deg,#fafdff,#e9fafd 100%);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
.ez-dash-topbar {
  display: flex; 
  align-items: center; 
  background: #fff;
  border-bottom: 1.5px solid #e9fafd;
  padding: 0 42px 0 0;
  height: 74px;
}
.ez-dash-topbar button { margin-right: 10px; }
.ez-dash-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #253a51;
  margin-right: auto;
}
.ez-dash-profile {
  margin-left:auto; display: flex; align-items: center; gap: 14px;
  background: #eaf6fb;
  color: #1279e0;
  font-weight: 500;
  border-radius: 18px;
  padding: 7.8px 17px 7.8px 8px;
  font-size: 1.15rem;
  letter-spacing: .01em;
}
.ez-profile-avatar {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #3495e7;
  color: #fff;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  font-size: 1.32rem;
  font-weight: bold;
  margin-right: 6px;
  box-shadow: 0 2px 8px #2196f34a;
}
.ez-profile-name {
  font-weight: 500;
  color: #1279e0;
  font-size: 1.07rem;
}
.ez-mode-toggle {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px 12px;
  font-size: 1.44rem;
  margin-left: 20px;
  color: #19c3fb;
  border-radius: 9px;
  transition: background .16s, box-shadow .15s;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
}
.ez-mode-toggle:hover { background: #eaf9ff; box-shadow: 0 2px 9px #19c3fb22;}

.ez-dash-features-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  min-width: 340px;
  padding: 54px 0 12px 0;
}
.ez-dash-h2 {
  text-align: center;
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 11px;
}
.ez-dash-h2-desc {
  color: #4e718b;
  font-size: 1.186rem;
  text-align: center;
  margin-bottom: 42px;
}
.ez-dash-features {
  display: flex;
  flex-wrap: wrap;
  gap: 48px 64px;
  justify-content: center;
  width: 97vw;
  max-width: 1750px;
  margin-bottom: 58px;
}
.ez-feature-card {
  background: #fff;
  padding: 62px 52px 38px 52px;
  border-radius: 28px;
  width: 525px;
  height: 238px;
  max-width: 98vw;
  min-height: 190px;
  box-shadow: 0 3px 17px #a2e5f811;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  transition:
    box-shadow .19s,
    border-color .19s,
    transform .19s,
    z-index .21s;
  border: 3px solid #e1f8ff;
  z-index: 1;
  font-size: 1.21rem;
}
.ez-feature-card:hover, .ez-feature-card:focus-visible {
  box-shadow: 0 26px 90px 0 #19c3fb55,0 13px 45px 0 #16e3e66b;
  border-color: #19c3fb;
  transform: scale(1.10);
  z-index: 11;
  background: #f2fdff;
  cursor: pointer;
}
.ez-feature-icon {
  margin-bottom: 18px;
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #eaf9ff;
  border-radius: 13px;
  font-size: 2.3rem;
}
.ez-feature-head {
  font-weight: bold;
  font-size: 1.26rem;
  margin-bottom: 3px;
  color: #14324e;
}
.ez-feature-desc {
  font-size: 1.06rem;
  color: #466382;
  line-height: 1.39;
  margin-top: 2px;
}
@media (max-width: 1400px) {
  .ez-feature-card { width: 430px; height: 210px; }
  .ez-dash-features { gap: 36px 36px; }
}
@media (max-width: 1100px) {
  .ez-dash-features { flex-direction: column; align-items: center;}
  .ez-feature-card { width: 94vw; max-width: 360px; }
  .ez-sidebar { width: 60px; min-width:60px;}
}
</style>
