<script setup>
import { ref, computed } from 'vue'

// v-if, v-else-if, v-else
const score = ref(75)
const showMessage = ref(true)
const loginStatus = ref('guest') // guest, user, admin

// v-show
const isVisible = ref(true)
const count = ref(0)

// Practical: User Authentication
const isLoggedIn = ref(false)
const username = ref('John Doe')
const userRole = ref('user') // user, admin, moderator

// Practical: Form Validation
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const showErrors = ref(false)

const emailError = computed(() => {
  if (!email.value) return 'Email is required'
  if (!email.value.includes('@')) return 'Email must be valid'
  return ''
})

const passwordError = computed(() => {
  if (!password.value) return 'Password is required'
  if (password.value.length < 6) return 'Password must be at least 6 characters'
  return ''
})

const confirmPasswordError = computed(() => {
  if (!confirmPassword.value) return 'Please confirm password'
  if (password.value !== confirmPassword.value) return 'Passwords do not match'
  return ''
})

const isFormValid = computed(() => {
  return !emailError.value && !passwordError.value && !confirmPasswordError.value
})

// Practical: Loading States
const isLoading = ref(false)
const data = ref(null)
const error = ref(null)

// Practical: Notification System
const notifications = ref([])
let notificationId = 0

// Functions
function getGrade() {
  if (score.value >= 90) return 'A - Excellent!'
  if (score.value >= 80) return 'B - Good!'
  if (score.value >= 70) return 'C - Average'
  if (score.value >= 60) return 'D - Pass'
  return 'F - Failed'
}

function getGradeColor() {
  if (score.value >= 90) return '#42b983'
  if (score.value >= 80) return '#4CAF50'
  if (score.value >= 70) return '#ffa500'
  if (score.value >= 60) return '#ff9800'
  return '#ff6b6b'
}

function login() {
  isLoggedIn.value = true
  username.value = 'John Doe'
  addNotification('Successfully logged in!', 'success')
}

function logout() {
  isLoggedIn.value = false
  userRole.value = 'user'
  addNotification('Successfully logged out!', 'info')
}

function switchRole(role) {
  userRole.value = role
  addNotification(`Role changed to ${role}`, 'info')
}

function validateForm() {
  showErrors.value = true
  if (isFormValid.value) {
    addNotification('Form is valid! ✓', 'success')
  } else {
    addNotification('Please fix form errors', 'error')
  }
}

function resetForm() {
  email.value = ''
  password.value = ''
  confirmPassword.value = ''
  showErrors.value = false
}

async function fetchData() {
  isLoading.value = true
  data.value = null
  error.value = null
  
  try {
    // Simulasi API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Simulasi random success/error
    if (Math.random() > 0.3) {
      data.value = {
        title: 'Data Loaded Successfully',
        items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']
      }
      addNotification('Data loaded successfully!', 'success')
    } else {
      throw new Error('Failed to fetch data')
    }
  } catch (e) {
    error.value = e.message
    addNotification('Failed to load data', 'error')
  } finally {
    isLoading.value = false
  }
}

function addNotification(message, type = 'info') {
  const id = notificationId++
  notifications.value.push({ id, message, type })
  
  setTimeout(() => {
    removeNotification(id)
  }, 3000)
}

function removeNotification(id) {
  notifications.value = notifications.value.filter(n => n.id !== id)
}

function incrementWithToggle() {
  count.value++
  if (count.value % 5 === 0) {
    isVisible.value = !isVisible.value
  }
}
</script>

<template>
  <div class="container">
    <h1>Conditional Rendering</h1>
    
    <!-- v-if, v-else-if, v-else -->
    <section>
      <h2>1. v-if, v-else-if, v-else</h2>
      <p>Merender elemen secara kondisional. Element di-remove dari DOM jika kondisi false</p>
      
      <div class="demo-box">
        <div class="score-input">
          <label>Score: {{ score }}</label>
          <input v-model.number="score" type="range" min="0" max="100">
        </div>
        
        <div class="grade-display" :style="{ borderColor: getGradeColor() }">
          <h3>{{ getGrade() }}</h3>
          <div class="grade-message">
            <p v-if="score >= 90" style="color: #42b983">
              🌟 Outstanding performance! Keep it up!
            </p>
            <p v-else-if="score >= 80" style="color: #4CAF50">
              👍 Great job! You're doing well!
            </p>
            <p v-else-if="score >= 70" style="color: #ffa500">
              😊 Good effort! You can do better!
            </p>
            <p v-else-if="score >= 60" style="color: #ff9800">
              ⚠️ You passed, but need to improve
            </p>
            <p v-else style="color: #ff6b6b">
              ❌ Need more practice to pass
            </p>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;p v-if="score >= 90"&gt;Excellent!&lt;/p&gt;
&lt;p v-else-if="score >= 80"&gt;Good!&lt;/p&gt;
&lt;p v-else-if="score >= 70"&gt;Average&lt;/p&gt;
&lt;p v-else&gt;Need improvement&lt;/p&gt;</pre>
      </div>
    </section>

    <!-- v-show -->
    <section>
      <h2>2. v-show vs v-if</h2>
      <p>v-show menggunakan CSS display, element tetap di DOM</p>
      
      <div class="demo-box">
        <div class="comparison">
          <div class="comparison-item">
            <h4>v-show (CSS display)</h4>
            <div v-show="isVisible" class="box show-box">
              Saya menggunakan v-show
              <p class="small">Element tetap di DOM, hanya hidden</p>
            </div>
          </div>
          
          <div class="comparison-item">
            <h4>v-if (DOM manipulation)</h4>
            <div v-if="isVisible" class="box if-box">
              Saya menggunakan v-if
              <p class="small">Element di-remove dari DOM</p>
            </div>
          </div>
        </div>
        
        <div class="controls">
          <button @click="isVisible = !isVisible">
            Toggle Visibility
          </button>
          <button @click="incrementWithToggle">
            Count: {{ count }} (Auto-toggle every 5)
          </button>
        </div>
        
        <div class="info-panel">
          <p><strong>Kapan menggunakan v-show?</strong></p>
          <ul>
            <li>✓ Toggle yang sering terjadi</li>
            <li>✓ Element sederhana</li>
            <li>✓ Performa penting untuk toggle</li>
          </ul>
          
          <p><strong>Kapan menggunakan v-if?</strong></p>
          <ul>
            <li>✓ Kondisi jarang berubah</li>
            <li>✓ Lazy rendering dibutuhkan</li>
            <li>✓ Conditional groups (v-else, v-else-if)</li>
          </ul>
        </div>
      </div>

      <div class="code-example">
        <pre>// v-show: Good for frequent toggles
&lt;div v-show="isVisible"&gt;Content&lt;/div&gt;

// v-if: Good for conditional blocks
&lt;div v-if="condition"&gt;Content&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Practical: Authentication -->
    <section>
      <h2>3. Praktik: User Authentication</h2>
      
      <div class="demo-box">
        <div v-if="!isLoggedIn" class="login-panel">
          <h3>Please Login</h3>
          <p>You need to login to access this content</p>
          <button @click="login">Login</button>
        </div>
        
        <div v-else class="dashboard">
          <div class="user-header">
            <h3>Welcome, {{ username }}!</h3>
            <button @click="logout" class="logout-btn">Logout</button>
          </div>
          
          <div class="role-selector">
            <p>Current Role: <strong>{{ userRole }}</strong></p>
            <button @click="switchRole('user')">User</button>
            <button @click="switchRole('moderator')">Moderator</button>
            <button @click="switchRole('admin')">Admin</button>
          </div>
          
          <div class="content-area">
            <!-- Content based on role -->
            <div v-if="userRole === 'admin'" class="admin-panel">
              <h4>🔐 Admin Panel</h4>
              <p>Full access to all features</p>
              <ul>
                <li>✓ Manage Users</li>
                <li>✓ System Settings</li>
                <li>✓ Analytics Dashboard</li>
                <li>✓ Database Access</li>
              </ul>
            </div>
            
            <div v-else-if="userRole === 'moderator'" class="moderator-panel">
              <h4>⚙️ Moderator Panel</h4>
              <p>Content moderation access</p>
              <ul>
                <li>✓ Review Content</li>
                <li>✓ Manage Comments</li>
                <li>✓ Ban Users</li>
              </ul>
            </div>
            
            <div v-else class="user-panel">
              <h4>👤 User Dashboard</h4>
              <p>Basic user access</p>
              <ul>
                <li>✓ View Profile</li>
                <li>✓ Edit Settings</li>
                <li>✓ Browse Content</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;div v-if="!isLoggedIn"&gt;
  &lt;button @click="login"&gt;Login&lt;/button&gt;
&lt;/div&gt;

&lt;div v-else&gt;
  &lt;h3&gt;Welcome, {{ username }}!&lt;/h3&gt;
  &lt;button @click="logout"&gt;Logout&lt;/button&gt;
&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Practical: Form Validation -->
    <section>
      <h2>4. Praktik: Form Validation</h2>
      
      <div class="demo-box">
        <form @submit.prevent="validateForm">
          <div class="form-group">
            <label>Email:</label>
            <input v-model="email" type="text" placeholder="Enter email">
            <p v-if="showErrors && emailError" class="error">{{ emailError }}</p>
          </div>
          
          <div class="form-group">
            <label>Password:</label>
            <input v-model="password" type="password" placeholder="Enter password">
            <p v-if="showErrors && passwordError" class="error">{{ passwordError }}</p>
          </div>
          
          <div class="form-group">
            <label>Confirm Password:</label>
            <input v-model="confirmPassword" type="password" placeholder="Confirm password">
            <p v-if="showErrors && confirmPasswordError" class="error">{{ confirmPasswordError }}</p>
          </div>
          
          <div class="form-actions">
            <button type="submit">Validate</button>
            <button type="button" @click="resetForm">Reset</button>
          </div>
          
          <div v-if="showErrors && isFormValid" class="success-message">
            ✓ All fields are valid!
          </div>
        </form>
      </div>

      <div class="code-example">
        <pre>&lt;p v-if="showErrors && emailError" class="error"&gt;
  {{ emailError }}
&lt;/p&gt;

const emailError = computed(() => {
  if (!email.value) return 'Email is required'
  if (!email.value.includes('@')) return 'Invalid email'
  return ''
})</pre>
      </div>
    </section>

    <!-- Practical: Loading States -->
    <section>
      <h2>5. Praktik: Loading States</h2>
      
      <div class="demo-box">
        <button @click="fetchData" :disabled="isLoading">
          {{ isLoading ? 'Loading...' : 'Fetch Data' }}
        </button>
        
        <div v-if="isLoading" class="loading-state">
          <div class="spinner"></div>
          <p>Loading data...</p>
        </div>
        
        <div v-else-if="error" class="error-state">
          <p>❌ Error: {{ error }}</p>
          <button @click="fetchData">Try Again</button>
        </div>
        
        <div v-else-if="data" class="success-state">
          <h4>✓ {{ data.title }}</h4>
          <ul>
            <li v-for="item in data.items" :key="item">{{ item }}</li>
          </ul>
        </div>
        
        <div v-else class="empty-state">
          <p>No data loaded yet. Click button to fetch data.</p>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;div v-if="isLoading"&gt;Loading...&lt;/div&gt;
&lt;div v-else-if="error"&gt;Error: {{ error }}&lt;/div&gt;
&lt;div v-else-if="data"&gt;{{ data }}&lt;/div&gt;
&lt;div v-else&gt;No data&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Notification System -->
    <div v-if="notifications.length > 0" class="notification-container">
      <div 
        v-for="notification in notifications" 
        :key="notification.id"
        :class="['notification', `notification-${notification.type}`]"
      >
        {{ notification.message }}
        <button @click="removeNotification(notification.id)" class="close-btn">×</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  max-width: 1000px;
}

section {
  margin: 30px 0;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  border-left: 4px solid #42b983;
}

h2 {
  color: #42b983;
  margin-top: 0;
}

.demo-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin: 15px 0;
}

/* Score Display */
.score-input {
  margin-bottom: 20px;
}

.score-input label {
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  font-size: 18px;
}

.score-input input {
  width: 100%;
}

.grade-display {
  padding: 20px;
  border: 3px solid;
  border-radius: 8px;
  text-align: center;
  transition: border-color 0.3s;
}

.grade-display h3 {
  margin: 0 0 15px 0;
  font-size: 24px;
}

.grade-message p {
  margin: 0;
  font-size: 16px;
  font-weight: 500;
}

/* Comparison */
.comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.comparison-item h4 {
  margin-top: 0;
  color: #42b983;
}

.box {
  padding: 20px;
  border-radius: 8px;
  font-weight: 500;
  text-align: center;
}

.show-box {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.if-box {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
}

.small {
  font-size: 12px;
  margin-top: 10px;
  opacity: 0.9;
}

.controls {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

button {
  padding: 10px 16px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

button:hover:not(:disabled) {
  background: #369970;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.info-panel {
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
}

.info-panel ul {
  margin: 10px 0;
  padding-left: 20px;
}

.info-panel li {
  margin: 5px 0;
}

/* Authentication */
.login-panel {
  text-align: center;
  padding: 40px;
}

.login-panel h3 {
  margin-top: 0;
  color: #42b983;
}

.dashboard {
  padding: 20px;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 15px;
  border-bottom: 2px solid #e0e0e0;
  margin-bottom: 20px;
}

.user-header h3 {
  margin: 0;
  color: #42b983;
}

.logout-btn {
  background: #ff6b6b;
}

.logout-btn:hover {
  background: #ff5252;
}

.role-selector {
  margin-bottom: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
}

.role-selector button {
  margin-right: 10px;
}

.content-area {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
}

.admin-panel {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
}

.moderator-panel {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
}

.user-panel {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 20px;
  border-radius: 8px;
}

.admin-panel h4,
.moderator-panel h4,
.user-panel h4 {
  margin-top: 0;
}

.admin-panel ul,
.moderator-panel ul,
.user-panel ul {
  list-style: none;
  padding: 0;
}

.admin-panel li,
.moderator-panel li,
.user-panel li {
  padding: 5px 0;
}

/* Form */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.form-group .error {
  color: #ff6b6b;
  font-size: 13px;
  margin: 5px 0 0 0;
}

.form-actions {
  display: flex;
  gap: 10px;
}

.success-message {
  margin-top: 20px;
  padding: 15px;
  background: #e8f5e9;
  color: #42b983;
  border-radius: 4px;
  font-weight: 500;
}

/* Loading States */
.loading-state,
.error-state,
.success-state,
.empty-state {
  padding: 40px;
  text-align: center;
  margin-top: 20px;
  border-radius: 8px;
}

.loading-state {
  background: #e3f2fd;
}

.error-state {
  background: #ffebee;
  color: #c62828;
}

.success-state {
  background: #e8f5e9;
}

.empty-state {
  background: #f5f5f5;
  color: #666;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin: 0 auto 15px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.success-state ul {
  list-style: none;
  padding: 0;
}

.success-state li {
  padding: 8px;
  background: white;
  margin: 8px 0;
  border-radius: 4px;
}

/* Notifications */
.notification-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notification {
  padding: 15px 40px 15px 15px;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  color: white;
  font-weight: 500;
  animation: slideIn 0.3s ease;
  position: relative;
  min-width: 250px;
}

.notification-success {
  background: #42b983;
}

.notification-error {
  background: #ff6b6b;
}

.notification-info {
  background: #1a73e8;
}

.close-btn {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.3);
  width: 24px;
  height: 24px;
  padding: 0;
  font-size: 18px;
  line-height: 1;
}

@keyframes slideIn {
  from {
    transform: translateX(400px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

.code-example {
  background: #272822;
  padding: 15px;
  border-radius: 6px;
  margin-top: 15px;
  overflow-x: auto;
}

.code-example pre {
  color: #f8f8f2;
  margin: 0;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.5;
}
</style>
