<script setup>
import { ref } from 'vue'

const message = ref('Hello Vue!')
const rawHtml = ref('<span style="color: red;">This is red text</span>')
const dynamicId = ref('my-element')
const isDisabled = ref(false)
const url = ref('https://vuejs.org')
const number = ref(5)
const ok = ref(true)
</script>

<template>
  <div class="container">
    <h1>Template Syntax</h1>
    
    <!-- Text Interpolation -->
    <section>
      <h2>1. Text Interpolation (Mustache Syntax)</h2>
      <p>Message: {{ message }}</p>
      <p>Uppercase: {{ message.toUpperCase() }}</p>
      <p>Expression: {{ number * 2 }}</p>
    </section>

    <!-- Raw HTML -->
    <section>
      <h2>2. Raw HTML (v-html)</h2>
      <p>Using v-html: <span v-html="rawHtml"></span></p>
      <p class="warning">⚠️ Never use v-html on user-provided content!</p>
    </section>

    <!-- Attribute Bindings -->
    <section>
      <h2>3. Attribute Bindings (v-bind or :)</h2>
      <div :id="dynamicId" class="box">Dynamic ID: {{ dynamicId }}</div>
      <button :disabled="isDisabled">{{ isDisabled ? 'Disabled' : 'Enabled' }} Button</button>
      <button @click="isDisabled = !isDisabled">Toggle Disabled</button>
      <br><br>
      <a :href="url" target="_blank">Visit Vue.js (Dynamic Link)</a>
    </section>

    <!-- JavaScript Expressions -->
    <section>
      <h2>4. JavaScript Expressions</h2>
      <p>Ternary operator: {{ ok ? 'YES' : 'NO' }}</p>
      <p>Math operation: {{ number + 10 }}</p>
      <p>String method: {{ message.split('').reverse().join('') }}</p>
      <p>Date: {{ new Date().toLocaleDateString() }}</p>
    </section>

    <!-- Directives -->
    <section>
      <h2>5. Directives</h2>
      <p v-if="ok">This is visible when ok is true</p>
      <p v-show="ok">This uses v-show (CSS display)</p>
      <input v-model="message" placeholder="Edit message" />
    </section>

    <!-- Dynamic Arguments -->
    <section>
      <h2>6. Dynamic Arguments</h2>
      <p>You can use dynamic arguments in directives:</p>
      <code>v-bind:[attributeName]="value"</code>
      <code>v-on:[eventName]="handler"</code>
    </section>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  max-width: 800px;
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

.box {
  padding: 10px;
  background: #e0e0e0;
  border-radius: 4px;
  margin: 10px 0;
}

button {
  padding: 8px 16px;
  margin: 5px;
  border: none;
  border-radius: 4px;
  background: #42b983;
  color: white;
  cursor: pointer;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

button:not(:disabled):hover {
  background: #369970;
}

input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 300px;
  margin-top: 10px;
}

code {
  background: #272822;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  display: block;
  margin: 5px 0;
}

.warning {
  color: #ff6b6b;
  font-size: 0.9em;
}

a {
  color: #42b983;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
