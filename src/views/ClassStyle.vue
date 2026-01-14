<script setup>
import { ref, computed } from 'vue'

// Class Binding Examples
const isActive = ref(true)
const hasError = ref(false)
const isDisabled = ref(false)

// Object Syntax
const classObject = ref({
  active: true,
  'text-danger': false,
  highlighted: true
})

// Array Syntax
const activeClass = ref('active')
const errorClass = ref('text-danger')

// Style Binding Examples
const fontSize = ref(16)
const textColor = ref('#42b983')
const bgColor = ref('#ffffff')

const styleObject = ref({
  color: '#42b983',
  fontSize: '20px',
  fontWeight: 'bold'
})

// Practical Example: Theme Switcher
const theme = ref('light')
const themes = {
  light: {
    background: '#ffffff',
    color: '#333333',
    border: '#e0e0e0'
  },
  dark: {
    background: '#1a1a1a',
    color: '#ffffff',
    border: '#444444'
  },
  blue: {
    background: '#e3f2fd',
    color: '#0d47a1',
    border: '#90caf9'
  }
}

const currentTheme = computed(() => themes[theme.value])

// Practical Example: Progress Bar
const progress = ref(0)
const progressColor = computed(() => {
  if (progress.value < 30) return '#ff6b6b'
  if (progress.value < 70) return '#ffa500'
  return '#42b983'
})

// Button States
const buttonState = ref('default')
const buttonStates = ['default', 'primary', 'success', 'warning', 'danger']

// Animation Example
const isAnimating = ref(false)

// Functions
function toggleActive() {
  isActive.value = !isActive.value
}

function toggleError() {
  hasError.value = !hasError.value
}

function toggleDisabled() {
  isDisabled.value = !isDisabled.value
}

function toggleClassObject(className) {
  classObject.value[className] = !classObject.value[className]
}

function increaseProgress() {
  if (progress.value < 100) {
    progress.value += 10
  }
}

function decreaseProgress() {
  if (progress.value > 0) {
    progress.value -= 10
  }
}

function resetProgress() {
  progress.value = 0
}

function animate() {
  isAnimating.value = true
  setTimeout(() => {
    isAnimating.value = false
  }, 1000)
}
</script>

<template>
  <div class="container">
    <h1>Class and Style Bindings</h1>
    
    <!-- Class Binding: Object Syntax -->
    <section>
      <h2>1. Class Binding - Object Syntax</h2>
      <p>Gunakan object untuk toggle multiple classes</p>
      
      <div class="demo-box">
        <div 
          class="box"
          :class="{ active: isActive, error: hasError, disabled: isDisabled }"
        >
          Dynamic Box
          <div class="status">
            <span v-if="isActive">✓ Active</span>
            <span v-if="hasError">✗ Error</span>
            <span v-if="isDisabled">⊘ Disabled</span>
          </div>
        </div>
        
        <div class="controls">
          <button @click="toggleActive">Toggle Active</button>
          <button @click="toggleError">Toggle Error</button>
          <button @click="toggleDisabled">Toggle Disabled</button>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;div :class="{ active: isActive, error: hasError }"&gt;
  Dynamic Box
&lt;/div&gt;

const isActive = ref(true)
const hasError = ref(false)</pre>
      </div>
    </section>

    <!-- Class Binding: Array Syntax -->
    <section>
      <h2>2. Class Binding - Array Syntax</h2>
      <p>Gunakan array untuk menerapkan multiple classes</p>
      
      <div class="demo-box">
        <div class="box" :class="[activeClass, errorClass]">
          Array Class Binding
        </div>
        
        <div class="box" :class="[isActive ? activeClass : '', errorClass]">
          Conditional Array Binding
        </div>
        
        <div class="box" :class="[{ active: isActive }, errorClass]">
          Mixed Array & Object
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;div :class="[activeClass, errorClass]"&gt;&lt;/div&gt;
&lt;div :class="[isActive ? 'active' : '']"&gt;&lt;/div&gt;
&lt;div :class="[{ active: isActive }, errorClass]"&gt;&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Inline Style Binding -->
    <section>
      <h2>3. Inline Style Binding</h2>
      <p>Bind styles secara dinamis dengan object atau string</p>
      
      <div class="demo-box">
        <div class="style-demo" :style="{ 
          color: textColor, 
          fontSize: fontSize + 'px',
          backgroundColor: bgColor,
          padding: '20px',
          borderRadius: '8px'
        }">
          Styled Text
        </div>
        
        <div class="controls">
          <div class="control-group">
            <label>Font Size: {{ fontSize }}px</label>
            <input v-model.number="fontSize" type="range" min="12" max="48">
          </div>
          
          <div class="control-group">
            <label>Text Color:</label>
            <input v-model="textColor" type="color">
          </div>
          
          <div class="control-group">
            <label>Background Color:</label>
            <input v-model="bgColor" type="color">
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;div :style="{ 
  color: textColor, 
  fontSize: fontSize + 'px',
  backgroundColor: bgColor 
}"&gt;&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Style Object Binding -->
    <section>
      <h2>4. Style Object Binding</h2>
      <p>Gunakan object untuk mengelola multiple styles</p>
      
      <div class="demo-box">
        <div class="style-demo" :style="styleObject">
          Styled with Object
        </div>
        
        <div class="controls">
          <button @click="styleObject.fontSize = '24px'">Increase Font</button>
          <button @click="styleObject.fontSize = '16px'">Decrease Font</button>
          <button @click="styleObject.color = '#ff6b6b'">Red</button>
          <button @click="styleObject.color = '#42b983'">Green</button>
        </div>
      </div>

      <div class="code-example">
        <pre>const styleObject = ref({
  color: '#42b983',
  fontSize: '20px',
  fontWeight: 'bold'
})

&lt;div :style="styleObject"&gt;Styled&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Practical: Theme Switcher -->
    <section>
      <h2>5. Praktik: Theme Switcher</h2>
      
      <div class="demo-box">
        <div class="theme-selector">
          <button 
            v-for="themeName in Object.keys(themes)" 
            :key="themeName"
            @click="theme = themeName"
            :class="{ selected: theme === themeName }"
          >
            {{ themeName }}
          </button>
        </div>
        
        <div 
          class="themed-card"
          :style="{
            backgroundColor: currentTheme.background,
            color: currentTheme.color,
            borderColor: currentTheme.border
          }"
        >
          <h3>{{ theme.toUpperCase() }} Theme</h3>
          <p>This card adapts to the selected theme</p>
          <p>Background: {{ currentTheme.background }}</p>
          <p>Text Color: {{ currentTheme.color }}</p>
          <p>Border: {{ currentTheme.border }}</p>
        </div>
      </div>

      <div class="code-example">
        <pre>const currentTheme = computed(() => themes[theme.value])

&lt;div :style="{
  backgroundColor: currentTheme.background,
  color: currentTheme.color,
  borderColor: currentTheme.border
}"&gt;&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Practical: Progress Bar -->
    <section>
      <h2>6. Praktik: Dynamic Progress Bar</h2>
      
      <div class="demo-box">
        <div class="progress-container">
          <div 
            class="progress-bar"
            :style="{
              width: progress + '%',
              backgroundColor: progressColor
            }"
          >
            {{ progress }}%
          </div>
        </div>
        
        <div class="controls">
          <button @click="decreaseProgress">-10%</button>
          <button @click="increaseProgress">+10%</button>
          <button @click="resetProgress">Reset</button>
        </div>
        
        <p class="info">
          Color changes based on progress:
          <span style="color: #ff6b6b;">Red (&lt;30%)</span>,
          <span style="color: #ffa500;">Orange (30-70%)</span>,
          <span style="color: #42b983;">Green (&gt;70%)</span>
        </p>
      </div>

      <div class="code-example">
        <pre>const progressColor = computed(() => {
  if (progress.value < 30) return '#ff6b6b'
  if (progress.value < 70) return '#ffa500'
  return '#42b983'
})

&lt;div :style="{ 
  width: progress + '%',
  backgroundColor: progressColor 
}"&gt;&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Button States -->
    <section>
      <h2>7. Praktik: Dynamic Button States</h2>
      
      <div class="demo-box">
        <div class="button-showcase">
          <button 
            v-for="state in buttonStates"
            :key="state"
            :class="['btn', `btn-${state}`]"
            @click="buttonState = state"
          >
            {{ state }}
          </button>
        </div>
        
        <div class="selected-state">
          <p>Selected State: <strong :class="`text-${buttonState}`">{{ buttonState }}</strong></p>
        </div>
      </div>

      <div class="code-example">
        <pre>&lt;button 
  v-for="state in buttonStates"
  :class="['btn', `btn-${state}`]"
&gt;
  {{ state }}
&lt;/button&gt;</pre>
      </div>
    </section>

    <!-- Animation with Classes -->
    <section>
      <h2>8. Animation dengan Classes</h2>
      
      <div class="demo-box">
        <div 
          class="animated-box"
          :class="{ animating: isAnimating }"
        >
          Animated Box
        </div>
        
        <button @click="animate">Animate!</button>
      </div>

      <div class="code-example">
        <pre>.animated-box.animating {
  animation: bounce 1s ease;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-30px); }
}</pre>
      </div>
    </section>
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

.box {
  padding: 20px;
  border: 2px solid #ddd;
  border-radius: 8px;
  margin: 10px 0;
  text-align: center;
  font-weight: bold;
  transition: all 0.3s ease;
}

.box.active {
  background: #42b983;
  color: white;
  border-color: #42b983;
}

.box.error {
  background: #ff6b6b;
  color: white;
  border-color: #ff6b6b;
}

.box.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.status {
  margin-top: 10px;
  font-size: 14px;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
}

button {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.3s;
}

button:hover {
  background: #369970;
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

.style-demo {
  text-align: center;
  font-weight: bold;
  transition: all 0.3s ease;
}

.control-group {
  margin: 10px 0;
}

.control-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

input[type="range"] {
  width: 100%;
}

input[type="color"] {
  width: 100px;
  height: 40px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

/* Theme Switcher */
.theme-selector {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.theme-selector button {
  text-transform: capitalize;
}

.theme-selector button.selected {
  background: #1a73e8;
}

.themed-card {
  padding: 30px;
  border: 2px solid;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.themed-card h3 {
  margin-top: 0;
}

/* Progress Bar */
.progress-container {
  width: 100%;
  height: 40px;
  background: #e0e0e0;
  border-radius: 20px;
  overflow: hidden;
  margin: 20px 0;
}

.progress-bar {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  transition: all 0.3s ease;
  min-width: 40px;
}

.info {
  color: #666;
  font-size: 14px;
  margin-top: 10px;
}

/* Button States */
.button-showcase {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.btn {
  padding: 10px 20px;
  font-weight: 500;
}

.btn-default {
  background: #6c757d;
}

.btn-primary {
  background: #1a73e8;
}

.btn-success {
  background: #42b983;
}

.btn-warning {
  background: #ffa500;
}

.btn-danger {
  background: #ff6b6b;
}

.selected-state {
  padding: 15px;
  background: #f5f5f5;
  border-radius: 4px;
}

.text-default { color: #6c757d; }
.text-primary { color: #1a73e8; }
.text-success { color: #42b983; }
.text-warning { color: #ffa500; }
.text-danger { color: #ff6b6b; }

/* Animation */
.animated-box {
  width: 200px;
  height: 200px;
  background: linear-gradient(135deg, #42b983, #1a73e8);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 20px;
  font-weight: bold;
  margin: 20px auto;
}

.animated-box.animating {
  animation: bounce 1s ease;
}

@keyframes bounce {
  0%, 100% { 
    transform: translateY(0) scale(1); 
  }
  25% {
    transform: translateY(-30px) scale(1.1);
  }
  50% { 
    transform: translateY(-50px) scale(1.2) rotate(5deg); 
  }
  75% {
    transform: translateY(-30px) scale(1.1);
  }
}
</style>
