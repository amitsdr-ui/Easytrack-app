<script>
  import { goto } from '$app/navigation';
</script>

<div style="background:linear-gradient(90deg,#fafdff,#f3fbfd 100%);min-height:100vh;">
  <!-- Header Row - Centered Alignment -->
  <header class="ez-header">
    <div class="header-container">
      <div class="header-left">
        <img src="/2343803.png" alt="Easytrack" class="logo-icon" />
        <span class="header-title">Easytrack</span>
      </div>
      <div class="header-right">
        <button class="ez-login" on:click={() => goto('/login')}>Login</button>
        <button class="ez-cta-btn" on:click={() => goto('/login')}>Get Started</button>
      </div>
    </div>
  </header>
  <div class="header-separator"></div>

  <!-- Main content (also in same container width as header) -->
  <div class="container ez-main-section">
    <div class="row align-items-center">
      <div class="col-md-7 py-4">
        <div class="mb-3">
          <span class="ez-pill">Next-Gen Vehicle Tracking</span>
        </div>
        <h1 class="fw-bold mb-2 ez-headline">
          Track Your Fleet with
          <br />
          <span style="color:#19c3fb;">Precision</span>
        </h1>
        <p class="text-muted mb-4 ez-lead">
          Real-time vehicle tracking, smart analytics, and instant alerts. Everything you need to manage your fleet efficiently.
        </p>
        <div class="d-flex gap-3 mb-3">
          <button class="ez-main-btn" on:click={() => goto('/login')}>Start Tracking Free <span style="font-size:1.12em;">⚡</span></button>
        </div>
        <div class="d-flex gap-4 mt-1 ez-meta-row">
          <span class="ez-meta-item">
            <span style="color:#41db85; font-size:1.4rem; margin-right:3px;">•</span> <span class="ez-meta-text">Live Tracking</span>
          </span>
          <span class="ez-meta-item">
            <svg width="20" viewBox="0 0 24 24" fill="none" style="vertical-align:middle;">
              <circle cx="12" cy="12" r="10" stroke="#19c3fb" stroke-width="2"/>
              <path d="M12 13v-2M12 16h.01" stroke="#19c3fb" stroke-width="2" stroke-linecap="round" />
            </svg>
            <span class="ez-meta-text">Secure &amp; Private</span>
          </span>
        </div>
      </div>
      <div class="col-md-5 py-4 text-center">
        <img src="hero-tracking-CLKUFuLo.jpg" alt="Fleet map screenshot" class="ez-main-image" />
      </div>
    </div>
  </div>
  <!-- CTA Section -->
  <div class="ez-bottom-cta">
    <div class="ez-cta-inner">
      <h2 class="ez-cta-head">Ready to Get Started?</h2>
      <p class="ez-cta-desc">
        Join thousands of businesses that trust Easytrack for their vehicle management
      </p>
      <button class="ez-cta-trial-btn" on:click={() => goto('/login')}>
        Sign Up <span style="font-size:1.06em;"></span>
      </button>
    </div>
  </div>
  <footer class="ez-footer">
    &copy; 2024 Easytrack. All rights reserved.
  </footer>
</div>

<style>
/* Header always centered with max width, just like main content */
.ez-header {
  background: rgba(249,252,255,0.98);
  border: 0;
  padding-top: 32px;
  padding-bottom: 0;
  width: 100%;
  display: flex;
  justify-content: center;
}
.header-container {
  width: 86%;
  max-width: 1400px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 13px;
}
.logo-icon {
  width: 65px;
  height: 65px;
  object-fit: contain;
}
.header-title {
  font-size: 2.9rem;
  font-weight: bold;
  color: #19c3fb;
  letter-spacing: -1px;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 21px;
}
.ez-login {
  background: none;
  color: #222;
  font-weight: 500;
  font-size: 1.1rem;
  border: none;
  outline: none;
  border-radius: 11px;
  padding: 7px 22px;
  transition: background .19s, color .17s;
  cursor: pointer;
}
.ez-login:hover, .ez-login:focus-visible {
  background: #F44336;
  color: #fff;
}
.ez-cta-btn {
  background: #19c3fb;
  color: #fff;
  font-weight: 600;
  padding: 8px 23px;
  font-size: 1.13rem;
  border-radius: 15px;
  border: none;
  box-shadow: 0 4px 18px 0 #19c3fb22;
  cursor: pointer;
  transition: background .18s, box-shadow .2s;
}
.ez-cta-btn:hover {
  background: #1279e0;
}
.header-separator {
  width: 100%;
  border-bottom: 2px solid #e3f2fd;
  box-shadow: 0 2px 10px 0 rgba(45,169,221,.06);
  margin-top: 18px;
  margin-bottom: 0;
}
.container.ez-main-section, .ez-cta-inner {
  width: 86%;
  max-width: 1400px;
}
.ez-main-section { margin: 54px auto 0 auto; }
.ez-pill {
  background: #e3f2fd;
  color: #1279e0;
  font-size: 0.84rem;
  padding: 2.5px 13px;
  border-radius: 99px;
  font-weight: 400;
  letter-spacing: .05em;
  box-shadow: 0 1px 10px 0 #d7f7ff77;
  border: none;
  display: inline-block;
}
.ez-headline {
  font-size: 4.2rem;
  line-height: 1.08;
  letter-spacing: -1.9px;
  margin-top: 11px;
  margin-bottom: 0.25em;
}
.ez-lead {
  font-size: 1.55rem;
  line-height: 1.36;
  margin-bottom: 1.2em;
}
.ez-main-btn {
  background: linear-gradient(90deg, #19c3fb 0%, #1279e0 100%);
  color: #fff;
  font-weight: 400; /* <- NOT bold! */
  border-radius: 0.9rem;
  border: none;
  padding: 11px 20px;
  font-size: 1.01rem;
  box-shadow: 0 4px 16px 0 rgba(25,195,251,0.14);
  cursor: pointer;
  transition: transform 0.13s, box-shadow 0.18s, background 0.18s;
}
.ez-main-btn:active,
.ez-main-btn:focus-visible {
  transform: scale(1.03);
  box-shadow: 0 0 0 7px #19c3fb33, 0 16px 35px -8px #19c3fb44;
  outline: none;
}
.ez-main-btn:hover {
  background: linear-gradient(90deg, #1279e0 0%, #19c3fb 100%);
  box-shadow: 0 8px 26px 0 #19c3fb33;
  transform: scale(1.01);
}
.ez-meta-row {
  gap: 38px;
  font-size: 1rem;
  margin-top: 7px;
  color: #9097A4;
}
.ez-meta-item {
  display: flex; align-items: center; gap: 7px;
}
.ez-meta-text {
  font-size: 1.02rem;
  font-weight: 400;
  color: #447198;
}
.ez-main-image {
  width: 100%;
  max-width: 1000px;
  border-radius: 12px;
  box-shadow: 0 0 54px #d7f7ff;
  margin-top: 18px;
}
.ez-bottom-cta {
  width: 100%;
  display: flex;
  justify-content: center;
  margin-top: 80px;
  margin-bottom: 0;
}
.ez-cta-inner {
  background: linear-gradient(120deg, #e9fafd 80%, #f6fdff 100%);
  border: 2px solid #e0f4fd;
  border-radius: 18px;
  padding: 46px 0 48px 0;
  text-align: center;
  box-shadow: 0 3px 22px 0 #19c3fb0d;
  margin: 0 auto;
}
.ez-cta-head {
  font-size: 2.3rem;
  font-weight: bold;
  color: #192d3e;
  letter-spacing: -1px;
  margin-bottom: 13px;
  margin-top: 0;
}
.ez-cta-desc {
  font-size: 1.18rem;
  color: #476682;
  margin-bottom: 28px;
}
.ez-cta-trial-btn {
  background: linear-gradient(90deg, #19c3fb 0%, #1279e0 100%);
  color: #fff;
  border: none;
  border-radius: 13px;
  font-size: 1.04rem;
  padding: 13px 38px;
  margin-top: 5px;
  box-shadow: 0 4px 16px 0 #71e7fd2a;
  font-weight: 500;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition: background .17s, box-shadow .21s;
}
.ez-cta-trial-btn:hover {
  background: linear-gradient(90deg, #1279e0 45%, #13bbf7 100%);
  color: #fff;
}
.ez-footer {
  margin-top: 46px;
  padding: 21px 0 13px 0;
  text-align: center;
  color: #464949ff;
  font-size: 1.13rem;
  font-weight: 400;
  letter-spacing: 0.03em;
  background: transparent;
}
</style>
