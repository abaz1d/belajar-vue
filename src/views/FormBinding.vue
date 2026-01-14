<script setup>
import { ref, computed } from 'vue'

// Text Input
const username = ref('')
const email = ref('')
const message = ref('')
const lazyText = ref('')
const numberValue = ref(0)
const trimmedText = ref('')

// Checkbox
const singleCheckbox = ref(false)
const checkedNames = ref([])
const hobbies = ['Reading', 'Gaming', 'Coding', 'Sports', 'Music']
const selectedHobbies = ref([])

// Radio
const selectedGender = ref('')
const selectedPlan = ref('')
const plans = [
  { id: 'free', name: 'Free Plan', price: 0 },
  { id: 'basic', name: 'Basic Plan', price: 99000 },
  { id: 'pro', name: 'Pro Plan', price: 299000 }
]

// Select
const selectedCountry = ref('')
const countries = ['Indonesia', 'Malaysia', 'Singapore', 'Thailand', 'Philippines']
const selectedSkills = ref([])
const skills = ['JavaScript', 'Vue.js', 'React', 'Angular', 'Node.js', 'Python', 'PHP']

// Range
const volume = ref(50)
const brightness = ref(75)
const temperature = ref(20)

// Dynamic Form
const formData = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  age: '',
  gender: '',
  country: '',
  interests: [],
  bio: '',
  newsletter: false,
  terms: false
})

const formSubmissions = ref([])

// File Upload Simulation
const fileName = ref('')
const fileSize = ref(0)

// Validation
const errors = computed(() => {
  const err = {}
  
  if (formData.value.name && formData.value.name.length < 3) {
    err.name = 'Name must be at least 3 characters'
  }
  
  if (formData.value.email && !formData.value.email.includes('@')) {
    err.email = 'Email must be valid'
  }
  
  if (formData.value.password && formData.value.password.length < 6) {
    err.password = 'Password must be at least 6 characters'
  }
  
  if (formData.value.confirmPassword && formData.value.password !== formData.value.confirmPassword) {
    err.confirmPassword = 'Passwords do not match'
  }
  
  if (formData.value.age && (formData.value.age < 1 || formData.value.age > 120)) {
    err.age = 'Age must be between 1 and 120'
  }
  
  return err
})

const isFormValid = computed(() => {
  return Object.keys(errors.value).length === 0 &&
    formData.value.name &&
    formData.value.email &&
    formData.value.password &&
    formData.value.confirmPassword &&
    formData.value.gender &&
    formData.value.country &&
    formData.value.terms
})

// Functions
function handleFileUpload(event) {
  const file = event.target.files[0]
  if (file) {
    fileName.value = file.name
    fileSize.value = (file.size / 1024).toFixed(2) // KB
  }
}

function submitForm() {
  if (isFormValid.value) {
    formSubmissions.value.push({
      ...formData.value,
      time: new Date().toLocaleTimeString()
    })
    
    // Reset form
    formData.value = {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      age: '',
      gender: '',
      country: '',
      interests: [],
      bio: '',
      newsletter: false,
      terms: false
    }
    
    alert('Form submitted successfully!')
  }
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value)
}
</script>

<template>
  <div class="container">
    <h1>Form Input Bindings (v-model)</h1>
    
    <!-- Text Input -->
    <section>
      <h2>1. Text Input</h2>
      <p>Gunakan v-model untuk two-way data binding pada input</p>
      
      <div class="demo-box">
        <div class="form-group">
          <label>Username:</label>
          <input v-model="username" type="text" placeholder="Enter username">
          <p class="display-value">Value: <strong>{{ username || '(empty)' }}</strong></p>
        </div>
        
        <div class="form-group">
          <label>Email:</label>
          <input v-model="email" type="email" placeholder="Enter email">
          <p class="display-value">Value: <strong>{{ email || '(empty)' }}</strong></p>
        </div>
        
        <div class="form-group">
          <label>Multiline Message:</label>
          <textarea 
            v-model="message" 
            placeholder="Enter message"
            rows="4"
          ></textarea>
          <p class="display-value">Length: {{ message.length }} characters</p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;input v-model="username" type="text"&gt;
&lt;textarea v-model="message"&gt;&lt;/textarea&gt;

// Equivalent to:
&lt;input 
  :value="username"
  @input="username = $event.target.value"
&gt;</pre>
      </div>
    </section>

    <!-- v-model Modifiers -->
    <section>
      <h2>2. v-model Modifiers</h2>
      <p>Modifier untuk mengubah behavior v-model</p>
      
      <div class="demo-box">
        <div class="form-group">
          <label>.lazy - Update on change event:</label>
          <input v-model.lazy="lazyText" type="text" placeholder="Type and blur">
          <p class="display-value">Value: <strong>{{ lazyText || '(empty)' }}</strong></p>
          <p class="info">💡 Nilai update setelah input di-blur, bukan setiap keystroke</p>
        </div>
        
        <div class="form-group">
          <label>.number - Auto convert to number:</label>
          <input v-model.number="numberValue" type="number" placeholder="Enter number">
          <p class="display-value">
            Value: <strong>{{ numberValue }}</strong> 
            (Type: {{ typeof numberValue }})
          </p>
        </div>
        
        <div class="form-group">
          <label>.trim - Remove whitespace:</label>
          <input v-model.trim="trimmedText" type="text" placeholder="  Try adding spaces  ">
          <p class="display-value">Value: "{{ trimmedText }}"</p>
          <p class="info">💡 Whitespace di awal dan akhir otomatis dihapus</p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// .lazy - update on change, not input
&lt;input v-model.lazy="text"&gt;

// .number - convert to number
&lt;input v-model.number="age" type="number"&gt;

// .trim - remove whitespace
&lt;input v-model.trim="name"&gt;

// Chain modifiers
&lt;input v-model.lazy.trim="text"&gt;</pre>
      </div>
    </section>

    <!-- Checkbox -->
    <section>
      <h2>3. Checkbox</h2>
      <p>Single checkbox untuk boolean, multiple untuk array</p>
      
      <div class="demo-box">
        <div class="form-group">
          <h4>Single Checkbox:</h4>
          <label class="checkbox-label">
            <input v-model="singleCheckbox" type="checkbox">
            Accept Terms & Conditions
          </label>
          <p class="display-value">Value: <strong>{{ singleCheckbox }}</strong></p>
        </div>
        
        <div class="form-group">
          <h4>Multiple Checkboxes:</h4>
          <div class="checkbox-grid">
            <label 
              v-for="hobby in hobbies" 
              :key="hobby"
              class="checkbox-label"
            >
              <input 
                v-model="selectedHobbies" 
                type="checkbox"
                :value="hobby"
              >
              {{ hobby }}
            </label>
          </div>
          <p class="display-value">
            Selected: <strong>{{ selectedHobbies.length > 0 ? selectedHobbies.join(', ') : '(none)' }}</strong>
          </p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Single checkbox (boolean)
&lt;input v-model="accepted" type="checkbox"&gt;
// accepted: true or false

// Multiple checkboxes (array)
&lt;input v-model="selected" type="checkbox" value="A"&gt;
&lt;input v-model="selected" type="checkbox" value="B"&gt;
// selected: ['A', 'B']</pre>
      </div>
    </section>

    <!-- Radio -->
    <section>
      <h2>4. Radio Buttons</h2>
      <p>Radio untuk memilih satu option dari beberapa pilihan</p>
      
      <div class="demo-box">
        <div class="form-group">
          <h4>Gender:</h4>
          <div class="radio-group">
            <label class="radio-label">
              <input v-model="selectedGender" type="radio" value="male">
              Male
            </label>
            <label class="radio-label">
              <input v-model="selectedGender" type="radio" value="female">
              Female
            </label>
            <label class="radio-label">
              <input v-model="selectedGender" type="radio" value="other">
              Other
            </label>
          </div>
          <p class="display-value">Selected: <strong>{{ selectedGender || '(none)' }}</strong></p>
        </div>
        
        <div class="form-group">
          <h4>Choose Plan:</h4>
          <div class="plan-grid">
            <label 
              v-for="plan in plans" 
              :key="plan.id"
              class="plan-card"
              :class="{ selected: selectedPlan === plan.id }"
            >
              <input 
                v-model="selectedPlan" 
                type="radio" 
                :value="plan.id"
              >
              <div class="plan-info">
                <strong>{{ plan.name }}</strong>
                <span class="plan-price">{{ formatCurrency(plan.price) }}/month</span>
              </div>
            </label>
          </div>
          <p class="display-value">Selected Plan: <strong>{{ selectedPlan || '(none)' }}</strong></p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;input v-model="picked" type="radio" value="option1"&gt;
&lt;input v-model="picked" type="radio" value="option2"&gt;

// picked akan berisi value dari radio yang dipilih</pre>
      </div>
    </section>

    <!-- Select -->
    <section>
      <h2>5. Select Dropdown</h2>
      <p>Select untuk single atau multiple selection</p>
      
      <div class="demo-box">
        <div class="form-group">
          <label>Country (Single Select):</label>
          <select v-model="selectedCountry">
            <option value="">-- Select Country --</option>
            <option v-for="country in countries" :key="country" :value="country">
              {{ country }}
            </option>
          </select>
          <p class="display-value">Selected: <strong>{{ selectedCountry || '(none)' }}</strong></p>
        </div>
        
        <div class="form-group">
          <label>Skills (Multiple Select):</label>
          <select v-model="selectedSkills" multiple size="5">
            <option v-for="skill in skills" :key="skill" :value="skill">
              {{ skill }}
            </option>
          </select>
          <p class="info">💡 Hold Ctrl/Cmd untuk memilih multiple</p>
          <p class="display-value">
            Selected: <strong>{{ selectedSkills.length > 0 ? selectedSkills.join(', ') : '(none)' }}</strong>
          </p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Single select
&lt;select v-model="selected"&gt;
  &lt;option value="a"&gt;A&lt;/option&gt;
  &lt;option value="b"&gt;B&lt;/option&gt;
&lt;/select&gt;

// Multiple select
&lt;select v-model="selected" multiple&gt;
  &lt;option value="a"&gt;A&lt;/option&gt;
  &lt;option value="b"&gt;B&lt;/option&gt;
&lt;/select&gt;
// selected: ['a', 'b']</pre>
      </div>
    </section>

    <!-- Range Input -->
    <section>
      <h2>6. Range Input (Slider)</h2>
      <p>Input type range untuk nilai numerik dengan slider</p>
      
      <div class="demo-box">
        <div class="form-group">
          <label>Volume: {{ volume }}%</label>
          <input 
            v-model.number="volume" 
            type="range" 
            min="0" 
            max="100"
            class="slider"
          >
          <div class="slider-bar">
            <div class="slider-fill" :style="{ width: volume + '%' }"></div>
          </div>
        </div>
        
        <div class="form-group">
          <label>Brightness: {{ brightness }}%</label>
          <input 
            v-model.number="brightness" 
            type="range" 
            min="0" 
            max="100"
            class="slider"
          >
          <div 
            class="brightness-demo"
            :style="{ opacity: brightness / 100 }"
          >
            Sample Text
          </div>
        </div>
        
        <div class="form-group">
          <label>Temperature: {{ temperature }}°C</label>
          <input 
            v-model.number="temperature" 
            type="range" 
            min="0" 
            max="40"
            class="slider"
          >
          <div 
            class="temperature-demo"
            :style="{ 
              backgroundColor: `hsl(${temperature * 6}, 70%, 60%)` 
            }"
          >
            {{ temperature }}°C
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;input 
  v-model.number="value" 
  type="range" 
  min="0" 
  max="100"
&gt;

// value akan otomatis menjadi number dengan .number modifier</pre>
      </div>
    </section>

    <!-- Practical: Complete Form -->
    <section>
      <h2>7. Praktik: Complete Registration Form</h2>
      
      <div class="demo-box">
        <form @submit.prevent="submitForm" class="registration-form">
          <div class="form-row">
            <div class="form-group">
              <label>Full Name: *</label>
              <input 
                v-model.trim="formData.name" 
                type="text"
                placeholder="Enter your name"
                :class="{ error: errors.name }"
              >
              <span v-if="errors.name" class="error-message">{{ errors.name }}</span>
            </div>
            
            <div class="form-group">
              <label>Email: *</label>
              <input 
                v-model.trim="formData.email" 
                type="email"
                placeholder="Enter your email"
                :class="{ error: errors.email }"
              >
              <span v-if="errors.email" class="error-message">{{ errors.email }}</span>
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Password: *</label>
              <input 
                v-model="formData.password" 
                type="password"
                placeholder="Enter password"
                :class="{ error: errors.password }"
              >
              <span v-if="errors.password" class="error-message">{{ errors.password }}</span>
            </div>
            
            <div class="form-group">
              <label>Confirm Password: *</label>
              <input 
                v-model="formData.confirmPassword" 
                type="password"
                placeholder="Confirm password"
                :class="{ error: errors.confirmPassword }"
              >
              <span v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</span>
            </div>
          </div>
          
          <div class="form-row">
            <div class="form-group">
              <label>Age:</label>
              <input 
                v-model.number="formData.age" 
                type="number"
                placeholder="Enter your age"
                :class="{ error: errors.age }"
              >
              <span v-if="errors.age" class="error-message">{{ errors.age }}</span>
            </div>
            
            <div class="form-group">
              <label>Gender: *</label>
              <select v-model="formData.gender">
                <option value="">-- Select Gender --</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          
          <div class="form-group">
            <label>Country: *</label>
            <select v-model="formData.country">
              <option value="">-- Select Country --</option>
              <option v-for="country in countries" :key="country" :value="country">
                {{ country }}
              </option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Interests:</label>
            <div class="checkbox-grid">
              <label 
                v-for="hobby in hobbies" 
                :key="hobby"
                class="checkbox-label"
              >
                <input 
                  v-model="formData.interests" 
                  type="checkbox"
                  :value="hobby"
                >
                {{ hobby }}
              </label>
            </div>
          </div>
          
          <div class="form-group">
            <label>Bio:</label>
            <textarea 
              v-model="formData.bio" 
              placeholder="Tell us about yourself"
              rows="4"
            ></textarea>
          </div>
          
          <div class="form-group">
            <label class="checkbox-label">
              <input v-model="formData.newsletter" type="checkbox">
              Subscribe to newsletter
            </label>
          </div>
          
          <div class="form-group">
            <label class="checkbox-label">
              <input v-model="formData.terms" type="checkbox">
              I accept terms and conditions *
            </label>
          </div>
          
          <button 
            type="submit" 
            :disabled="!isFormValid"
            class="submit-btn"
          >
            Register
          </button>
          
          <div v-if="!isFormValid" class="validation-message">
            Please fill all required fields correctly
          </div>
        </form>
        
        <div v-if="formSubmissions.length > 0" class="submissions">
          <h3>Recent Submissions:</h3>
          <div 
            v-for="(submission, index) in formSubmissions.slice(0, 3)" 
            :key="index"
            class="submission-card"
          >
            <h4>{{ submission.name }}</h4>
            <p><strong>Email:</strong> {{ submission.email }}</p>
            <p><strong>Age:</strong> {{ submission.age || 'Not provided' }}</p>
            <p><strong>Gender:</strong> {{ submission.gender }}</p>
            <p><strong>Country:</strong> {{ submission.country }}</p>
            <p><strong>Interests:</strong> {{ submission.interests.join(', ') || 'None' }}</p>
            <p v-if="submission.bio"><strong>Bio:</strong> {{ submission.bio }}</p>
            <p><strong>Newsletter:</strong> {{ submission.newsletter ? 'Yes' : 'No' }}</p>
            <small>Submitted at {{ submission.time }}</small>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;form @submit.prevent="submitForm"&gt;
  &lt;input v-model.trim="formData.name" type="text"&gt;
  &lt;input v-model.number="formData.age" type="number"&gt;
  &lt;select v-model="formData.country"&gt;...&lt;/select&gt;
  &lt;input v-model="formData.interests" type="checkbox"&gt;
  &lt;textarea v-model="formData.bio"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;

const isFormValid = computed(() => {
  return formData.value.name && 
         formData.value.email &&
         formData.value.terms
})</pre>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  max-width: 1100px;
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

/* Form Groups */
.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #555;
}

.form-group h4 {
  margin: 0 0 10px 0;
  color: #42b983;
}

input[type="text"],
input[type="email"],
input[type="number"],
input[type="password"],
select,
textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: #42b983;
}

input.error {
  border-color: #ff6b6b;
}

textarea {
  resize: vertical;
  font-family: inherit;
}

select[multiple] {
  padding: 5px;
}

/* Display Value */
.display-value {
  padding: 10px;
  background: #f5f5f5;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 14px;
}

.display-value strong {
  color: #42b983;
}

.info {
  color: #666;
  font-size: 13px;
  margin-top: 8px;
  font-style: italic;
}

/* Checkboxes */
.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: background 0.3s;
}

.checkbox-label:hover {
  background: #f5f5f5;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  cursor: pointer;
}

/* Radio */
.radio-group {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.radio-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 16px;
  border: 2px solid #ddd;
  border-radius: 4px;
  transition: all 0.3s;
}

.radio-label:hover {
  border-color: #42b983;
  background: #f5f5f5;
}

.radio-label input[type="radio"] {
  width: auto;
  cursor: pointer;
}

/* Plan Cards */
.plan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
}

.plan-card {
  padding: 20px;
  border: 2px solid #ddd;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.plan-card:hover {
  border-color: #42b983;
  box-shadow: 0 4px 12px rgba(66, 185, 131, 0.2);
}

.plan-card.selected {
  border-color: #42b983;
  background: #e8f5e9;
}

.plan-card input[type="radio"] {
  width: auto;
}

.plan-info {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.plan-price {
  color: #42b983;
  font-weight: 600;
}

/* Slider */
.slider {
  width: 100%;
  margin: 10px 0;
}

.slider-bar {
  height: 20px;
  background: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  margin-top: 10px;
}

.slider-fill {
  height: 100%;
  background: linear-gradient(90deg, #42b983, #369970);
  transition: width 0.3s;
}

.brightness-demo {
  padding: 20px;
  background: #333;
  color: white;
  text-align: center;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 20px;
  font-weight: bold;
}

.temperature-demo {
  padding: 20px;
  text-align: center;
  border-radius: 4px;
  margin-top: 10px;
  font-size: 24px;
  font-weight: bold;
  color: white;
  transition: background-color 0.3s;
}

/* Registration Form */
.registration-form {
  max-width: 800px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.error-message {
  display: block;
  color: #ff6b6b;
  font-size: 13px;
  margin-top: 5px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  margin-top: 20px;
}

.submit-btn:hover:not(:disabled) {
  background: #369970;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 185, 131, 0.3);
}

.submit-btn:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.validation-message {
  margin-top: 10px;
  padding: 10px;
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 4px;
  color: #856404;
  text-align: center;
}

/* Submissions */
.submissions {
  margin-top: 30px;
  padding: 20px;
  background: #f5f5f5;
  border-radius: 8px;
}

.submissions h3 {
  margin-top: 0;
  color: #42b983;
}

.submission-card {
  padding: 20px;
  background: white;
  border-radius: 8px;
  margin: 15px 0;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.submission-card h4 {
  margin: 0 0 15px 0;
  color: #42b983;
}

.submission-card p {
  margin: 8px 0;
  font-size: 14px;
}

.submission-card small {
  color: #999;
  font-size: 12px;
}

/* Code Example */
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

code {
  background: #272822;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
}
</style>
