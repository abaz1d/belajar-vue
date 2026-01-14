<script setup>
import { ref } from 'vue'

// Basic Events
const clickCount = ref(0)
const message = ref('')
const inputValue = ref('')

// Event Modifiers
const parentClicks = ref(0)
const childClicks = ref(0)
const formSubmits = ref(0)
const rightClicks = ref(0)

// Key Modifiers
const keyPresses = ref([])
const enterPressed = ref(0)
const escPressed = ref(0)

// Mouse Events
const mousePosition = ref({ x: 0, y: 0 })
const clickPosition = ref({ x: 0, y: 0 })
const isMouseOver = ref(false)

// Multiple Handlers
const eventLog = ref([])

// Custom Counter with Events
const counter = ref(0)
const counterHistory = ref([])

// Form Events
const formData = ref({
  username: '',
  email: '',
  message: ''
})
const formSubmissions = ref([])

// Dynamic Event Example
const activeButton = ref(null)

// Functions
function handleClick() {
  clickCount.value++
  message.value = `Button clicked ${clickCount.value} times`
}

function handleInput(event) {
  inputValue.value = event.target.value
}

function handleDoubleClick() {
  message.value = 'Double clicked!'
}

function handleParentClick() {
  parentClicks.value++
  logEvent('Parent clicked')
}

function handleChildClick() {
  childClicks.value++
  logEvent('Child clicked (without .stop)')
}

function handleChildClickStop() {
  childClicks.value++
  logEvent('Child clicked (with .stop - parent not triggered)')
}

function handleFormSubmit() {
  formSubmits.value++
  logEvent('Form submitted (prevented default)')
}

function handleContextMenu() {
  rightClicks.value++
  logEvent('Right click prevented!')
}

function handleKeyPress(event) {
  keyPresses.value.unshift({
    key: event.key,
    time: new Date().toLocaleTimeString()
  })
  if (keyPresses.value.length > 5) {
    keyPresses.value.pop()
  }
}

function handleEnter() {
  enterPressed.value++
  logEvent('Enter key pressed!')
}

function handleEsc() {
  escPressed.value++
  logEvent('Escape key pressed!')
}

function handleMouseMove(event) {
  mousePosition.value = {
    x: event.offsetX,
    y: event.offsetY
  }
}

function handleClickWithPosition(event) {
  clickPosition.value = {
    x: event.clientX,
    y: event.clientY
  }
  logEvent(`Clicked at (${event.clientX}, ${event.clientY})`)
}

function handleMouseEnter() {
  isMouseOver.value = true
}

function handleMouseLeave() {
  isMouseOver.value = false
}

function logEvent(eventName) {
  eventLog.value.unshift({
    name: eventName,
    time: new Date().toLocaleTimeString()
  })
  if (eventLog.value.length > 10) {
    eventLog.value.pop()
  }
}

function increment() {
  counter.value++
  counterHistory.value.push({
    action: 'increment',
    value: counter.value,
    time: new Date().toLocaleTimeString()
  })
}

function decrement() {
  counter.value--
  counterHistory.value.push({
    action: 'decrement',
    value: counter.value,
    time: new Date().toLocaleTimeString()
  })
}

function reset() {
  counter.value = 0
  counterHistory.value.push({
    action: 'reset',
    value: 0,
    time: new Date().toLocaleTimeString()
  })
}

function submitForm(event) {
  event.preventDefault()
  formSubmissions.value.push({
    ...formData.value,
    time: new Date().toLocaleTimeString()
  })
  formData.value = { username: '', email: '', message: '' }
  logEvent('Form submitted successfully')
}

function handleButtonClick(buttonName, event) {
  activeButton.value = buttonName
  logEvent(`${buttonName} button clicked`)
}

function handleMultipleEvents() {
  logEvent('Multiple events triggered')
  message.value = 'Multiple handlers executed!'
}

function clearEventLog() {
  eventLog.value = []
}

function clearKeyPresses() {
  keyPresses.value = []
}
</script>

<template>
  <div class="container">
    <h1>Event Handling</h1>
    
    <!-- Basic Events -->
    <section>
      <h2>1. Basic Event Handling</h2>
      <p>Gunakan <code>@</code> atau <code>v-on:</code> untuk mendengarkan event</p>
      
      <div class="demo-box">
        <div class="button-group">
          <button @click="handleClick">Click Me!</button>
          <button @dblclick="handleDoubleClick">Double Click</button>
          <button @click="clickCount++">Inline Handler</button>
        </div>
        
        <div class="result-box">
          <p><strong>Click Count:</strong> {{ clickCount }}</p>
          <p><strong>Message:</strong> {{ message || 'No action yet' }}</p>
        </div>
        
        <div class="input-demo">
          <input 
            @input="handleInput"
            placeholder="Type something..."
          >
          <p><strong>Input Value:</strong> {{ inputValue }}</p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Method Handler
&lt;button @click="handleClick"&gt;Click&lt;/button&gt;

// Inline Handler
&lt;button @click="count++"&gt;Increment&lt;/button&gt;

// Event with parameter
&lt;button @click="handleClick($event)"&gt;Click&lt;/button&gt;</pre>
      </div>
    </section>

    <!-- Event Modifiers -->
    <section>
      <h2>2. Event Modifiers</h2>
      <p>Modifiers untuk mengubah behavior event handling</p>
      
      <div class="demo-box">
        <div class="modifier-demo">
          <h4>.stop - Stop Propagation</h4>
          <div class="parent-box" @click="handleParentClick">
            Parent ({{ parentClicks }} clicks)
            <div class="child-box" @click="handleChildClick">
              Child without .stop
            </div>
            <div class="child-box" @click.stop="handleChildClickStop">
              Child with .stop
            </div>
          </div>
        </div>

        <div class="modifier-demo">
          <h4>.prevent - Prevent Default</h4>
          <form @submit.prevent="handleFormSubmit">
            <input type="text" placeholder="Type and press Enter">
            <button type="submit">Submit ({{ formSubmits }} submits)</button>
          </form>
        </div>

        <div class="modifier-demo">
          <h4>.prevent - Context Menu</h4>
          <div 
            class="context-box"
            @contextmenu.prevent="handleContextMenu"
          >
            Right click me! ({{ rightClicks }} prevented)
          </div>
        </div>

        <div class="modifier-demo">
          <h4>.once - Execute Once</h4>
          <button @click.once="logEvent('Button clicked once!')">
            Click Me Once
          </button>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Stop propagation
&lt;div @click.stop="handler"&gt;&lt;/div&gt;

// Prevent default
&lt;form @submit.prevent="handler"&gt;&lt;/form&gt;

// Execute only once
&lt;button @click.once="handler"&gt;&lt;/button&gt;

// Chain modifiers
&lt;button @click.stop.prevent="handler"&gt;&lt;/button&gt;</pre>
      </div>
    </section>

    <!-- Key Modifiers -->
    <section>
      <h2>3. Key Modifiers</h2>
      <p>Listen ke keyboard events dengan key modifiers</p>
      
      <div class="demo-box">
        <div class="key-demo">
          <h4>All Keys</h4>
          <input 
            @keyup="handleKeyPress"
            placeholder="Press any key..."
          >
          <div v-if="keyPresses.length > 0" class="key-log">
            <div v-for="(press, index) in keyPresses" :key="index" class="key-item">
              <strong>{{ press.key }}</strong> at {{ press.time }}
            </div>
          </div>
          <button @click="clearKeyPresses" v-if="keyPresses.length > 0">Clear</button>
        </div>

        <div class="key-demo">
          <h4>Specific Keys</h4>
          <input 
            @keyup.enter="handleEnter"
            @keyup.esc="handleEsc"
            placeholder="Press Enter or Esc..."
          >
          <p>Enter pressed: {{ enterPressed }} times</p>
          <p>Escape pressed: {{ escPressed }} times</p>
        </div>

        <div class="key-demo">
          <h4>Multiple Key Modifiers</h4>
          <input 
            @keyup.ctrl.enter="logEvent('Ctrl + Enter pressed')"
            @keyup.shift.delete="logEvent('Shift + Delete pressed')"
            placeholder="Try Ctrl+Enter or Shift+Delete"
          >
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Specific keys
&lt;input @keyup.enter="submit"&gt;
&lt;input @keyup.esc="cancel"&gt;
&lt;input @keyup.delete="remove"&gt;

// System modifiers
&lt;input @keyup.ctrl.enter="send"&gt;
&lt;input @click.ctrl="handler"&gt;
&lt;input @click.shift="handler"&gt;
&lt;input @click.alt="handler"&gt;

// Key aliases
.enter .tab .delete .esc .space
.up .down .left .right</pre>
      </div>
    </section>

    <!-- Mouse Events -->
    <section>
      <h2>4. Mouse Events</h2>
      <p>Handle berbagai mouse events dan positions</p>
      
      <div class="demo-box">
        <div class="mouse-demo">
          <h4>Mouse Position Tracker</h4>
          <div 
            class="tracker-box"
            @mousemove="handleMouseMove"
            @mouseenter="handleMouseEnter"
            @mouseleave="handleMouseLeave"
            :class="{ active: isMouseOver }"
          >
            <p v-if="isMouseOver">
              X: {{ mousePosition.x }}, Y: {{ mousePosition.y }}
            </p>
            <p v-else>Move mouse over this box</p>
          </div>
        </div>

        <div class="mouse-demo">
          <h4>Click Position</h4>
          <div 
            class="click-box"
            @click="handleClickWithPosition"
          >
            Click anywhere in this box
            <div v-if="clickPosition.x > 0" class="click-marker">
              Last click: ({{ clickPosition.x }}, {{ clickPosition.y }})
            </div>
          </div>
        </div>

        <div class="mouse-demo">
          <h4>Mouse Button Modifiers</h4>
          <div class="button-box">
            <button @click.left="logEvent('Left click')">Left Click</button>
            <button @click.middle="logEvent('Middle click')">Middle Click</button>
            <button @click.right.prevent="logEvent('Right click')">Right Click</button>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Mouse events
&lt;div @click="handler"&gt;&lt;/div&gt;
&lt;div @dblclick="handler"&gt;&lt;/div&gt;
&lt;div @mouseenter="handler"&gt;&lt;/div&gt;
&lt;div @mouseleave="handler"&gt;&lt;/div&gt;
&lt;div @mousemove="handler"&gt;&lt;/div&gt;

// Mouse button modifiers
&lt;button @click.left="handler"&gt;&lt;/button&gt;
&lt;button @click.middle="handler"&gt;&lt;/button&gt;
&lt;button @click.right="handler"&gt;&lt;/button&gt;</pre>
      </div>
    </section>

    <!-- Multiple Event Handlers -->
    <section>
      <h2>5. Multiple Event Handlers</h2>
      <p>Jalankan multiple handlers untuk satu event</p>
      
      <div class="demo-box">
        <button 
          @click="handleMultipleEvents(); logEvent('Handler 1'); logEvent('Handler 2')"
        >
          Click for Multiple Handlers
        </button>
        
        <div class="result-box">
          <p>{{ message }}</p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>// Inline multiple handlers
&lt;button @click="handler1(); handler2(); handler3()"&gt;
  Click
&lt;/button&gt;

// Method with multiple calls
&lt;button @click="handleMultiple"&gt;Click&lt;/button&gt;

function handleMultiple() {
  handler1()
  handler2()
  handler3()
}</pre>
      </div>
    </section>

    <!-- Practical: Counter with History -->
    <section>
      <h2>6. Praktik: Interactive Counter</h2>
      
      <div class="demo-box">
        <div class="counter-display">
          <h3>{{ counter }}</h3>
        </div>
        
        <div class="button-group">
          <button @click="decrement" class="btn-danger">-</button>
          <button @click="reset" class="btn-warning">Reset</button>
          <button @click="increment" class="btn-success">+</button>
        </div>
        
        <div class="history-box">
          <h4>History:</h4>
          <ul>
            <li v-for="(item, index) in counterHistory.slice(0, 5)" :key="index">
              <span :class="`action-${item.action}`">{{ item.action }}</span>
              → {{ item.value }} at {{ item.time }}
            </li>
          </ul>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;button @click="increment"&gt;+&lt;/button&gt;
&lt;button @click="decrement"&gt;-&lt;/button&gt;
&lt;button @click="reset"&gt;Reset&lt;/button&gt;

function increment() {
  counter.value++
  counterHistory.value.push({
    action: 'increment',
    value: counter.value
  })
}</pre>
      </div>
    </section>

    <!-- Practical: Form Handling -->
    <section>
      <h2>7. Praktik: Form Event Handling</h2>
      
      <div class="demo-box">
        <form @submit="submitForm" class="event-form">
          <div class="form-group">
            <label>Username:</label>
            <input 
              v-model="formData.username"
              @focus="logEvent('Username focused')"
              @blur="logEvent('Username blurred')"
              placeholder="Enter username"
            >
          </div>
          
          <div class="form-group">
            <label>Email:</label>
            <input 
              v-model="formData.email"
              type="email"
              @input="logEvent('Email input changed')"
              placeholder="Enter email"
            >
          </div>
          
          <div class="form-group">
            <label>Message:</label>
            <textarea 
              v-model="formData.message"
              @keyup.ctrl.enter="submitForm"
              placeholder="Type message (Ctrl+Enter to submit)"
            ></textarea>
          </div>
          
          <button type="submit">Submit Form</button>
        </form>
        
        <div v-if="formSubmissions.length > 0" class="submissions">
          <h4>Form Submissions:</h4>
          <div v-for="(submission, index) in formSubmissions.slice(0, 3)" :key="index" class="submission-item">
            <strong>{{ submission.username }}</strong> ({{ submission.email }})
            <p>{{ submission.message }}</p>
            <small>{{ submission.time }}</small>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;form @submit.prevent="submitForm"&gt;
  &lt;input 
    @focus="handleFocus"
    @blur="handleBlur"
    @input="handleInput"
  &gt;
  &lt;textarea @keyup.ctrl.enter="submit"&gt;&lt;/textarea&gt;
  &lt;button type="submit"&gt;Submit&lt;/button&gt;
&lt;/form&gt;</pre>
      </div>
    </section>

    <!-- Dynamic Events -->
    <section>
      <h2>8. Dynamic Event Handlers</h2>
      
      <div class="demo-box">
        <div class="dynamic-buttons">
          <button 
            v-for="btn in ['Button A', 'Button B', 'Button C']"
            :key="btn"
            @click="handleButtonClick(btn, $event)"
            :class="{ active: activeButton === btn }"
          >
            {{ btn }}
          </button>
        </div>
        
        <div class="result-box">
          <p>Active Button: <strong>{{ activeButton || 'None' }}</strong></p>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;button 
  v-for="btn in buttons"
  :key="btn"
  @click="handleClick(btn, $event)"
&gt;
  {{ btn }}
&lt;/button&gt;

function handleClick(btnName, event) {
  console.log('Button:', btnName)
  console.log('Event:', event)
}</pre>
      </div>
    </section>

    <!-- Event Log Panel -->
    <div v-if="eventLog.length > 0" class="event-log-panel">
      <div class="log-header">
        <h3>Event Log</h3>
        <button @click="clearEventLog" class="clear-btn">Clear</button>
      </div>
      <div class="log-content">
        <div v-for="(log, index) in eventLog" :key="index" class="log-item">
          <span class="log-time">{{ log.time }}</span>
          <span class="log-name">{{ log.name }}</span>
        </div>
      </div>
    </div>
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

code {
  background: #272822;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
}

/* Buttons */
.button-group {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 15px;
}

button {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

button:hover {
  background: #369970;
  transform: translateY(-2px);
}

button:active {
  transform: translateY(0);
}

.btn-success {
  background: #42b983;
}

.btn-danger {
  background: #ff6b6b;
}

.btn-danger:hover {
  background: #ff5252;
}

.btn-warning {
  background: #ffa500;
}

.btn-warning:hover {
  background: #ff9500;
}

/* Result Box */
.result-box {
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
  margin-top: 15px;
}

.result-box p {
  margin: 8px 0;
}

/* Input Demo */
.input-demo {
  margin-top: 20px;
}

.input-demo input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 10px;
}

/* Modifier Demo */
.modifier-demo {
  margin: 20px 0;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
}

.modifier-demo h4 {
  margin-top: 0;
  color: #42b983;
}

.parent-box {
  padding: 20px;
  background: #e3f2fd;
  border: 2px solid #2196f3;
  border-radius: 6px;
  cursor: pointer;
}

.child-box {
  padding: 15px;
  background: #fff3e0;
  border: 2px solid #ff9800;
  border-radius: 6px;
  margin: 10px 0;
  cursor: pointer;
  transition: transform 0.2s;
}

.child-box:hover {
  transform: scale(1.02);
}

.context-box {
  padding: 40px;
  background: #f3e5f5;
  border: 2px dashed #9c27b0;
  border-radius: 6px;
  text-align: center;
  cursor: pointer;
}

/* Key Demo */
.key-demo {
  margin: 20px 0;
}

.key-demo input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  margin-bottom: 10px;
}

.key-log {
  background: #f5f5f5;
  padding: 10px;
  border-radius: 4px;
  margin: 10px 0;
}

.key-item {
  padding: 8px;
  background: white;
  margin: 5px 0;
  border-radius: 4px;
  border-left: 3px solid #42b983;
}

/* Mouse Demo */
.mouse-demo {
  margin: 20px 0;
}

.tracker-box {
  height: 200px;
  background: #e8f5e9;
  border: 2px solid #4caf50;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s;
}

.tracker-box.active {
  background: #c8e6c9;
}

.click-box {
  height: 200px;
  background: #fff3e0;
  border: 2px solid #ff9800;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: crosshair;
  position: relative;
}

.click-marker {
  position: absolute;
  bottom: 10px;
  left: 10px;
  font-size: 12px;
  background: rgba(0,0,0,0.7);
  color: white;
  padding: 5px 10px;
  border-radius: 4px;
}

.button-box {
  display: flex;
  gap: 10px;
}

/* Counter */
.counter-display {
  text-align: center;
  padding: 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 8px;
  margin-bottom: 20px;
}

.counter-display h3 {
  font-size: 72px;
  margin: 0;
  color: white;
}

.history-box {
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
}

.history-box h4 {
  margin-top: 0;
  color: #42b983;
}

.history-box ul {
  list-style: none;
  padding: 0;
}

.history-box li {
  padding: 8px;
  background: white;
  margin: 5px 0;
  border-radius: 4px;
}

.action-increment {
  color: #42b983;
  font-weight: bold;
}

.action-decrement {
  color: #ff6b6b;
  font-weight: bold;
}

.action-reset {
  color: #ffa500;
  font-weight: bold;
}

/* Form */
.event-form {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
  font-family: inherit;
}

.form-group textarea {
  resize: vertical;
  min-height: 80px;
}

.submissions {
  margin-top: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 6px;
}

.submissions h4 {
  margin-top: 0;
  color: #42b983;
}

.submission-item {
  padding: 12px;
  background: white;
  margin: 10px 0;
  border-radius: 4px;
  border-left: 3px solid #42b983;
}

.submission-item strong {
  color: #42b983;
}

.submission-item p {
  margin: 8px 0;
}

.submission-item small {
  color: #999;
  font-size: 12px;
}

/* Dynamic Buttons */
.dynamic-buttons {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.dynamic-buttons button.active {
  background: #1a73e8;
  box-shadow: 0 4px 12px rgba(26, 115, 232, 0.4);
}

/* Event Log Panel */
.event-log-panel {
  position: fixed;
  bottom: 20px;
  right: 20px;
  width: 350px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.2);
  overflow: hidden;
  z-index: 1000;
}

.log-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px;
  background: #42b983;
  color: white;
}

.log-header h3 {
  margin: 0;
  font-size: 16px;
}

.clear-btn {
  background: rgba(255,255,255,0.3);
  padding: 6px 12px;
  font-size: 12px;
}

.clear-btn:hover {
  background: rgba(255,255,255,0.4);
}

.log-content {
  max-height: 300px;
  overflow-y: auto;
  padding: 10px;
}

.log-item {
  padding: 8px;
  background: #f5f5f5;
  margin: 5px 0;
  border-radius: 4px;
  font-size: 13px;
  display: flex;
  justify-content: space-between;
}

.log-time {
  color: #999;
  font-size: 11px;
}

.log-name {
  color: #333;
  font-weight: 500;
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
</style>
