<script>
  import { goto } from '$app/navigation';
  let signupName = "";
  let signupEmail = "";
  let signupPassword = "";
  let loginEmail = "";
  let loginPassword = "";
  let error = "";
  let activeTab = "login";
  const backendUrl = "http://localhost:3000";

  async function handleSignup(e) {
    error = "";
    const res = await fetch(`${backendUrl}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: signupEmail, // uses email as username for backend
        name: signupName,
        password: signupPassword
      })
    });
    const data = await res.json();
    if (data.success) {
      goto("/dashboard");
    } else {
      error = data.message;
    }
  }
  async function handleLogin(e) {
    error = "";
    const res = await fetch(`${backendUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: loginEmail, // uses email as username for backend
        password: loginPassword
      })
    });
    const data = await res.json();
    if (data.success) {
      goto("/dashboard");
    } else {
      error = data.message;
    }
  }
</script>

<div class="d-flex align-items-center justify-content-center min-vh-100 bg-light" style="background:linear-gradient(90deg,#fafdff,#f2fcff 100%)">
  <div class="bg-white p-5" style="width:400px; border-radius:1.25rem; box-shadow:0 4px 32px 0 rgba(25,195,251,0.15);">
    <div class="text-center mb-2">
      <img src="/2343803.png" alt="Easytrack" style="width:50px;" />
      <h2 class="fw-bold mb-3" style="color:#19c3fb; font-size:2rem;">Easytrack</h2>
    </div>
    <div class="auth-tabs mb-3" id="authTab" role="tablist">
      <button class="nav-link {activeTab==='login' ? 'active' : ''}" type="button" on:click={()=>activeTab='login'}>Login</button>
      <button class="nav-link {activeTab==='signup' ? 'active' : ''}" type="button" on:click={()=>activeTab='signup'}>Sign Up</button>
    </div>
    {#if error}
      <div class="alert alert-danger my-2">{error}</div>
    {/if}
    <div class="tab-content" id="authTabContent">
      {#if activeTab === 'login'}
      <div class="tab-pane fade show active" id="login" role="tabpanel">
        <form on:submit|preventDefault={handleLogin}>
          <div class="mb-3">
            <label class="form-label fw-semibold">Email</label>
            <input type="email" bind:value={loginEmail} class="form-control rounded-3" placeholder="Enter email">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold">Password</label>
            <input type="password" bind:value={loginPassword} class="form-control rounded-3" placeholder="••••••••">
          </div>
          <button type="submit" class="lovable-btn w-100 py-2 mt-2">Login</button>
        </form>
      </div>
      {/if}
      {#if activeTab === 'signup'}
      <div class="tab-pane fade show active" id="signup" role="tabpanel">
        <form on:submit|preventDefault={handleSignup}>
          <div class="mb-3">
            <label class="form-label fw-semibold">Full Name</label>
            <input type="text" bind:value={signupName} class="form-control rounded-3" placeholder="Your full name">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold">Email</label>
            <input type="email" bind:value={signupEmail} class="form-control rounded-3" placeholder="you@example.com">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold">Password</label>
            <input type="password" bind:value={signupPassword} class="form-control rounded-3" placeholder="••••••••">
          </div>
          <button type="submit" class="lovable-btn w-100 py-2 mt-2">Sign Up</button>
        </form>
      </div>
      {/if}
    </div>
  </div>
</div>

<style>
.auth-tabs {
  background: #f3f6fa;
  border-radius: 0.6rem;
  padding: 4px;
  display: flex;
  margin-bottom: 1.5rem;
  gap: 0;
}
.auth-tabs .nav-link {
  border: none !important;
  background: none !important;
  color: #666;
  width: 50%;
  text-align: center;
  font-weight: 500;
  border-radius: 0.6rem !important;
  transition: background 0.2s, color 0.2s;
}
.auth-tabs .nav-link.active {
  background: #fff !important;
  color: #259ef4 !important;
  font-weight: 600;
  box-shadow: 0 1px 7px 0 rgba(25,195,251,0.07);
}
.lovable-btn {
  background: linear-gradient(90deg, #19c3fb 0%, #1279e0 100%);
  color: #fff;
  font-weight: bold;
  border-radius: 0.5rem;
  border: none;
  box-shadow: 0 6px 32px 0 rgba(25,195,251,0.18), 0 1.5px 3px 0 rgba(0,0,0,0.10);
  transition:
    transform 0.13s cubic-bezier(0.4,0,0.2,1),
    box-shadow 0.18s cubic-bezier(0.4,0,0.2,1),
    background 0.18s cubic-bezier(0.4,0,0.2,1);
}
.lovable-btn:active,
.lovable-btn:focus-visible {
  transform: scale(1.08);
  box-shadow:
    0 0 0 8px #19c3fb33,
    0 0 18px 0 #1279e033,
    0 20px 56px -8px #19c3fb44;
  outline: none;
}
.lovable-btn:hover {
  background: linear-gradient(90deg, #1279e0 0%, #19c3fb 100%);
  box-shadow: 0 10px 34px 0 #19c3fb33, 0 2px 6px 0 rgba(0,0,0,0.11);
  transform: scale(1.03);
}
</style>
