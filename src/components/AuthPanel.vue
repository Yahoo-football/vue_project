<template>
  <section class="auth-shell">
    <div class="hero">
      <p class="eyebrow">Laravel Sanctum API</p>
      <h1>Account Access</h1>
      <p class="lead">
        Use the same routes from your backend: <code>/login</code>, <code>/register</code>,
        <code>/profile</code>, and <code>/logout</code>.
      </p>
    </div>

    <div class="panel">
      <div class="tabs" role="tablist" aria-label="Auth actions">
        <button
          type="button"
          class="tab"
          :class="{ active: mode === 'login' }"
          @click="switchMode('login')"
        >
          Login
        </button>
        <button
          type="button"
          class="tab"
          :class="{ active: mode === 'register' }"
          @click="switchMode('register')"
        >
          Register
        </button>
      </div>

      <div class="status-card" v-if="currentUser">
        <div>
          <p class="status-label">Authenticated</p>
          <h2>{{ currentUser.name || 'User' }}</h2>
          <p>{{ currentUser.email }}</p>
        </div>
        <button type="button" class="logout-btn" @click="handleLogout" :disabled="busy">
          {{ busy ? 'Logging out...' : 'Logout' }}
        </button>
      </div>

      <form v-if="mode === 'login'" class="form" @submit.prevent="handleLogin">
        <div class="field">
          <label for="login-email">Email</label>
          <input id="login-email" v-model="loginForm.email" type="email" autocomplete="email" required />
        </div>
        <div class="field">
          <label for="login-password">Password</label>
          <input
            id="login-password"
            v-model="loginForm.password"
            type="password"
            autocomplete="current-password"
            required
          />
        </div>
        <button class="primary-btn" type="submit" :disabled="busy">
          {{ busy ? 'Signing in...' : 'Login' }}
        </button>
      </form>

      <form v-else class="form" @submit.prevent="handleRegister">
        <div class="field">
          <label for="register-name">Name</label>
          <input id="register-name" v-model="registerForm.name" type="text" autocomplete="name" required />
        </div>
        <div class="field">
          <label for="register-email">Email</label>
          <input id="register-email" v-model="registerForm.email" type="email" autocomplete="email" required />
        </div>
        <div class="field">
          <label for="register-password">Password</label>
          <input
            id="register-password"
            v-model="registerForm.password"
            type="password"
            autocomplete="new-password"
            required
          />
        </div>
        <div class="field">
          <label for="register-password-confirmation">Confirm Password</label>
          <input
            id="register-password-confirmation"
            v-model="registerForm.password_confirmation"
            type="password"
            autocomplete="new-password"
            required
          />
        </div>
        <button class="primary-btn" type="submit" :disabled="busy">
          {{ busy ? 'Creating account...' : 'Register' }}
        </button>
      </form>

      <div class="profile-box">
        <div class="profile-head">
          <div>
            <p class="status-label">Profile route</p>
            <h3>/profile</h3>
          </div>
          <button type="button" class="secondary-btn" @click="loadProfile" :disabled="busy">
            {{ busy ? 'Loading...' : 'Fetch Profile' }}
          </button>
        </div>

        <pre v-if="profileJson">{{ profileJson }}</pre>
        <p v-else class="hint">Use the button above after login or register to call the protected profile route.</p>
      </div>

      <p v-if="message" class="message success">{{ message }}</p>
      <p v-if="error" class="message error">{{ error }}</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import authService, { type AuthCredentials, type AuthUser, type RegisterPayload } from '@/services/authService'
import { getStoredToken } from '@/services/apiClient'

type Mode = 'login' | 'register'

const mode = ref<Mode>('login')
const busy = ref(false)
const message = ref('')
const error = ref('')
const currentUser = ref<AuthUser | null>(null)
const profileJson = ref('')

const loginForm = ref<AuthCredentials>({
  email: '',
  password: '',
})

const registerForm = ref<RegisterPayload>({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})

const statusText = computed(() => (currentUser.value ? 'Logged in' : 'Not logged in'))

const clearFeedback = () => {
  message.value = ''
  error.value = ''
}

const switchMode = (nextMode: Mode) => {
  mode.value = nextMode
  clearFeedback()
}

const loadProfile = async () => {
  clearFeedback()
  busy.value = true
  try {
    const profile = await authService.profile()
    currentUser.value = profile
    profileJson.value = JSON.stringify(profile, null, 2)
    message.value = 'Profile loaded successfully.'
  } catch (err) {
    currentUser.value = null
    profileJson.value = ''
    error.value = 'Unable to load profile. Make sure you are authenticated.'
    console.error(err)
  } finally {
    busy.value = false
  }
}

const handleLogin = async () => {
  clearFeedback()
  busy.value = true
  try {
    const result = await authService.login(loginForm.value)
    if (result.user) currentUser.value = result.user
    if (result.user) profileJson.value = JSON.stringify(result.user, null, 2)
    message.value = 'Login successful.'
    await loadProfile()
  } catch (err) {
    error.value = 'Login failed. Check your credentials and API response.'
    console.error(err)
  } finally {
    busy.value = false
  }
}

const handleRegister = async () => {
  clearFeedback()
  busy.value = true
  try {
    const result = await authService.register(registerForm.value)
    if (result.user) currentUser.value = result.user
    if (result.user) profileJson.value = JSON.stringify(result.user, null, 2)
    message.value = 'Registration successful.'
    await loadProfile()
    mode.value = 'login'
  } catch (err) {
    error.value = 'Registration failed. Please verify the backend validation rules.'
    console.error(err)
  } finally {
    busy.value = false
  }
}

const handleLogout = async () => {
  clearFeedback()
  busy.value = true
  try {
    await authService.logout()
    currentUser.value = null
    profileJson.value = ''
    loginForm.value = { email: '', password: '' }
    registerForm.value = {
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
    }
    message.value = 'Logged out successfully.'
  } catch (err) {
    error.value = 'Logout failed.'
    console.error(err)
  } finally {
    busy.value = false
  }
}

onMounted(() => {
  if (getStoredToken()) {
    loadProfile()
  }
})
</script>

<style scoped>
.auth-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 24px;
  padding: 32px;
  background:
    radial-gradient(circle at top left, rgba(86, 204, 242, 0.18), transparent 30%),
    radial-gradient(circle at bottom right, rgba(47, 128, 237, 0.16), transparent 28%),
    linear-gradient(180deg, #f8fbff 0%, #eef4ff 100%);
  color: #102a43;
}

.hero,
.panel {
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.82);
  backdrop-filter: blur(18px);
  box-shadow: 0 24px 80px rgba(15, 23, 42, 0.12);
  border: 1px solid rgba(148, 163, 184, 0.2);
}

.hero {
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow,
.status-label {
  text-transform: uppercase;
  letter-spacing: 0.14em;
  font-size: 12px;
  font-weight: 700;
  color: #0f766e;
}

h1 {
  font-size: clamp(2.4rem, 5vw, 4.6rem);
  line-height: 0.95;
  margin: 14px 0 18px;
}

.lead {
  max-width: 50ch;
  font-size: 1.05rem;
  line-height: 1.7;
  color: #334155;
}

.panel {
  padding: 24px;
}

.tabs {
  display: inline-flex;
  gap: 8px;
  padding: 6px;
  border-radius: 16px;
  background: #e2e8f0;
  margin-bottom: 20px;
}

.tab,
.primary-btn,
.secondary-btn,
.logout-btn {
  border: 0;
  cursor: pointer;
  transition: transform 0.15s ease, opacity 0.15s ease, background 0.15s ease;
}

.tab {
  padding: 10px 18px;
  border-radius: 12px;
  background: transparent;
  color: #334155;
  font-weight: 700;
}

.tab.active {
  background: white;
  color: #0f172a;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.08);
}

.form {
  display: grid;
  gap: 16px;
  margin-bottom: 22px;
}

.field label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
}

.field input {
  width: 100%;
  padding: 14px 15px;
  border-radius: 14px;
  border: 1px solid #cbd5e1;
  background: white;
  font: inherit;
}

.field input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.primary-btn,
.secondary-btn,
.logout-btn {
  border-radius: 14px;
  padding: 12px 18px;
  font-weight: 700;
}

.primary-btn {
  background: linear-gradient(135deg, #2563eb, #0f766e);
  color: white;
}

.secondary-btn {
  background: #e2e8f0;
  color: #0f172a;
}

.logout-btn {
  background: #fee2e2;
  color: #991b1b;
}

.status-card,
.profile-box {
  border-radius: 18px;
  border: 1px solid #dbe4f0;
  background: #f8fbff;
  padding: 18px;
}

.status-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.profile-box {
  margin-bottom: 18px;
}

.profile-head {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  margin-bottom: 14px;
}

pre {
  margin: 0;
  padding: 16px;
  border-radius: 14px;
  background: #0f172a;
  color: #dbeafe;
  overflow: auto;
}

.hint {
  color: #475569;
}

.message {
  padding: 12px 14px;
  border-radius: 14px;
  font-weight: 600;
}

.message.success {
  background: #dcfce7;
  color: #166534;
}

.message.error {
  background: #fee2e2;
  color: #991b1b;
}

code {
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(15, 23, 42, 0.08);
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

@media (max-width: 960px) {
  .auth-shell {
    grid-template-columns: 1fr;
    padding: 18px;
  }
}

@media (max-width: 640px) {
  .hero,
  .panel {
    padding: 18px;
    border-radius: 18px;
  }

  .status-card,
  .profile-head {
    flex-direction: column;
    align-items: stretch;
  }

  .tabs {
    width: 100%;
  }

  .tab {
    flex: 1;
  }
}
</style>
