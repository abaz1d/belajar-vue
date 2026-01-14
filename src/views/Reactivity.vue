<script setup>
import { ref, reactive, toRefs, isRef, unref } from 'vue'

// ref - untuk primitive values
const count = ref(0)
const message = ref('Hello Reactivity!')
const isActive = ref(true)

// reactive - untuk objects
const user = reactive({
  name: 'Budi',
  age: 25,
  email: 'budi@example.com'
})

const state = reactive({
  todos: ['Learn Vue', 'Build Project', 'Deploy App'],
  newTodo: ''
})

// Menggunakan toRefs untuk destructure reactive object
const { name, age, email } = toRefs(user)

// Functions
function increment() {
  count.value++
}

function decrement() {
  count.value--
}

function reset() {
  count.value = 0
}

function updateMessage() {
  message.value = 'Message updated at ' + new Date().toLocaleTimeString()
}

function updateUser() {
  user.age++
  user.name = user.name === 'Budi' ? 'Ahmad' : 'Budi'
}

function addTodo() {
  if (state.newTodo.trim()) {
    state.todos.push(state.newTodo)
    state.newTodo = ''
  }
}

function removeTodo(index) {
  state.todos.splice(index, 1)
}

// Demonstrasi ref utilities
function checkIsRef() {
  alert(`count is ref: ${isRef(count)}\nuser is ref: ${isRef(user)}`)
}

function showUnrefValue() {
  alert(`Unref count value: ${unref(count)}`)
}
</script>

<template>
  <div class="container">
    <h1>Reactivity Fundamentals</h1>
    
    <!-- ref() untuk Primitive Values -->
    <section>
      <h2>1. ref() - Reactive Primitive Values</h2>
      <p>ref() membuat nilai primitif menjadi reactive. Akses value dengan <code>.value</code></p>
      
      <div class="demo-box">
        <h3>Counter: {{ count }}</h3>
        <div class="button-group">
          <button @click="decrement">-</button>
          <button @click="increment">+</button>
          <button @click="reset">Reset</button>
        </div>
        
        <div class="mt-20">
          <p><strong>Message:</strong> {{ message }}</p>
          <button @click="updateMessage">Update Message</button>
        </div>

        <div class="mt-20">
          <label>
            <input type="checkbox" v-model="isActive">
            Is Active: {{ isActive }}
          </label>
        </div>
      </div>

      <div class="code-example">
        <pre>const count = ref(0)
const message = ref('Hello')

// Dalam script, akses dengan .value
count.value++

// Dalam template, tidak perlu .value
{{ count }}</pre>
      </div>
    </section>

    <!-- reactive() untuk Objects -->
    <section>
      <h2>2. reactive() - Reactive Objects</h2>
      <p>reactive() membuat object menjadi reactive. Tidak perlu <code>.value</code></p>
      
      <div class="demo-box">
        <h3>User Info</h3>
        <p><strong>Name:</strong> {{ user.name }}</p>
        <p><strong>Age:</strong> {{ user.age }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <button @click="updateUser">Update User</button>
      </div>

      <div class="code-example">
        <pre>const user = reactive({
  name: 'Budi',
  age: 25,
  email: 'budi@example.com'
})

// Akses langsung tanpa .value
user.age++</pre>
      </div>
    </section>

    <!-- toRefs() -->
    <section>
      <h2>3. toRefs() - Destructure Reactive Object</h2>
      <p>toRefs() mempertahankan reactivity saat destructure object</p>
      
      <div class="demo-box">
        <h3>Destructured Values</h3>
        <p><strong>Name:</strong> {{ name }}</p>
        <p><strong>Age:</strong> {{ age }}</p>
        <p><strong>Email:</strong> {{ email }}</p>
        <p class="info">✓ Values tetap reactive karena menggunakan toRefs()</p>
      </div>

      <div class="code-example">
        <pre>const { name, age, email } = toRefs(user)

// Sekarang name, age, email adalah ref
// Tetap reactive dengan user object</pre>
      </div>
    </section>

    <!-- Practical Example -->
    <section>
      <h2>4. Praktik: Todo List</h2>
      
      <div class="demo-box">
        <div class="todo-input">
          <input 
            v-model="state.newTodo" 
            @keyup.enter="addTodo"
            placeholder="Add new todo..."
          >
          <button @click="addTodo">Add</button>
        </div>
        
        <ul class="todo-list">
          <li v-for="(todo, index) in state.todos" :key="index">
            {{ todo }}
            <button @click="removeTodo(index)" class="delete-btn">×</button>
          </li>
        </ul>
        
        <p class="info">Total todos: {{ state.todos.length }}</p>
      </div>

      <div class="code-example">
        <pre>const state = reactive({
  todos: ['Learn Vue', 'Build Project'],
  newTodo: ''
})

function addTodo() {
  state.todos.push(state.newTodo)
  state.newTodo = ''
}</pre>
      </div>
    </section>

    <!-- Ref Utilities -->
    <section>
      <h2>5. Ref Utilities</h2>
      
      <div class="demo-box">
        <button @click="checkIsRef">Check isRef()</button>
        <button @click="showUnrefValue">Show unref() Value</button>
      </div>

      <div class="code-example">
        <pre>import { isRef, unref } from 'vue'

isRef(count)  // true
isRef(user)   // false (reactive, bukan ref)
unref(count)  // mengambil value dari ref</pre>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container {
  padding: 20px;
  max-width: 900px;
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

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 10px;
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

.delete-btn {
  background: #ff6b6b;
  padding: 2px 8px;
  font-size: 18px;
  margin-left: 10px;
}

.delete-btn:hover {
  background: #ff5252;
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

code {
  background: #272822;
  color: #f8f8f2;
  padding: 2px 6px;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
}

.mt-20 {
  margin-top: 20px;
}

.info {
  color: #42b983;
  font-size: 14px;
  margin-top: 10px;
}

input[type="text"],
input[type="checkbox"] {
  margin-right: 8px;
}

input[type="text"] {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.todo-input {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.todo-input input {
  flex: 1;
}

.todo-list {
  list-style: none;
  padding: 0;
}

.todo-list li {
  padding: 10px;
  background: #f5f5f5;
  margin: 8px 0;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

h3 {
  margin-top: 0;
  color: #333;
}

label {
  display: flex;
  align-items: center;
  cursor: pointer;
}
</style>
