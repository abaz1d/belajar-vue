<script setup>
import { ref, computed, watch } from 'vue'

// Basic Computed
const firstName = ref('John')
const lastName = ref('Doe')

const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})

// Computed dengan Getter dan Setter
const price = ref(100)
const quantity = ref(2)

const total = computed({
  get() {
    return price.value * quantity.value
  },
  set(newValue) {
    // Ketika total diubah, update quantity
    quantity.value = newValue / price.value
  }
})

// Shopping Cart Example
const items = ref([
  { id: 1, name: 'Laptop', price: 10000000, qty: 1 },
  { id: 2, name: 'Mouse', price: 150000, qty: 2 },
  { id: 3, name: 'Keyboard', price: 500000, qty: 1 }
])

const subtotal = computed(() => {
  return items.value.reduce((sum, item) => sum + (item.price * item.qty), 0)
})

const tax = computed(() => {
  return subtotal.value * 0.1 // 10% tax
})

const grandTotal = computed(() => {
  return subtotal.value + tax.value
})

// Filter Example
const searchQuery = ref('')
const todos = ref([
  { id: 1, text: 'Learn Vue.js', completed: true },
  { id: 2, text: 'Build a project', completed: false },
  { id: 3, text: 'Deploy to production', completed: false },
  { id: 4, text: 'Learn Composition API', completed: true }
])

const filteredTodos = computed(() => {
  if (!searchQuery.value) return todos.value
  
  return todos.value.filter(todo => 
    todo.text.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const completedTodos = computed(() => {
  return todos.value.filter(todo => todo.completed)
})

const incompleteTodos = computed(() => {
  return todos.value.filter(todo => !todo.completed)
})

const completionRate = computed(() => {
  if (todos.value.length === 0) return 0
  return Math.round((completedTodos.value.length / todos.value.length) * 100)
})

// Watcher Example
const message = ref('Hello')
const messageHistory = ref([])

watch(message, (newValue, oldValue) => {
  messageHistory.value.push({
    old: oldValue,
    new: newValue,
    time: new Date().toLocaleTimeString()
  })
})

// Functions
function addItem() {
  const newItem = {
    id: Date.now(),
    name: 'New Item',
    price: 100000,
    qty: 1
  }
  items.value.push(newItem)
}

function removeItem(id) {
  items.value = items.value.filter(item => item.id !== id)
}

function toggleTodo(id) {
  const todo = todos.value.find(t => t.id === id)
  if (todo) {
    todo.completed = !todo.completed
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
    <h1>Computed Properties</h1>
    
    <!-- Basic Computed -->
    <section>
      <h2>1. Basic Computed Property</h2>
      <p>Computed properties otomatis menghitung ulang ketika dependencies berubah</p>
      
      <div class="demo-box">
        <div class="input-group">
          <div>
            <label>First Name:</label>
            <input v-model="firstName" type="text">
          </div>
          <div>
            <label>Last Name:</label>
            <input v-model="lastName" type="text">
          </div>
        </div>
        
        <div class="result">
          <strong>Full Name:</strong> {{ fullName }}
        </div>
      </div>

      <div class="code-example">
        <pre>const firstName = ref('John')
const lastName = ref('Doe')

const fullName = computed(() => {
  return `${firstName.value} ${lastName.value}`
})</pre>
      </div>
    </section>

    <!-- Computed dengan Getter dan Setter -->
    <section>
      <h2>2. Computed dengan Getter dan Setter</h2>
      <p>Computed property dapat memiliki setter untuk mengubah nilai dependencies</p>
      
      <div class="demo-box">
        <div class="input-group">
          <div>
            <label>Price:</label>
            <input v-model.number="price" type="number">
          </div>
          <div>
            <label>Quantity:</label>
            <input v-model.number="quantity" type="number">
          </div>
          <div>
            <label>Total (editable):</label>
            <input v-model.number="total" type="number">
          </div>
        </div>
        
        <p class="info">💡 Coba ubah Total, quantity akan otomatis menyesuaikan!</p>
      </div>

      <div class="code-example">
        <pre>const total = computed({
  get() {
    return price.value * quantity.value
  },
  set(newValue) {
    quantity.value = newValue / price.value
  }
})</pre>
      </div>
    </section>

    <!-- Shopping Cart Example -->
    <section>
      <h2>3. Praktik: Shopping Cart</h2>
      
      <div class="demo-box">
        <div class="cart-header">
          <button @click="addItem">+ Add Item</button>
        </div>
        
        <table class="cart-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id">
              <td>{{ item.name }}</td>
              <td>{{ formatCurrency(item.price) }}</td>
              <td>
                <input v-model.number="item.qty" type="number" min="1" class="qty-input">
              </td>
              <td>{{ formatCurrency(item.price * item.qty) }}</td>
              <td>
                <button @click="removeItem(item.id)" class="delete-btn">×</button>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div class="cart-summary">
          <div class="summary-row">
            <span>Subtotal:</span>
            <strong>{{ formatCurrency(subtotal) }}</strong>
          </div>
          <div class="summary-row">
            <span>Tax (10%):</span>
            <strong>{{ formatCurrency(tax) }}</strong>
          </div>
          <div class="summary-row total">
            <span>Grand Total:</span>
            <strong>{{ formatCurrency(grandTotal) }}</strong>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre>const subtotal = computed(() => {
  return items.value.reduce((sum, item) => 
    sum + (item.price * item.qty), 0)
})

const tax = computed(() => subtotal.value * 0.1)
const grandTotal = computed(() => subtotal.value + tax.value)</pre>
      </div>
    </section>

    <!-- Filter dengan Computed -->
    <section>
      <h2>4. Filter dan Search dengan Computed</h2>
      
      <div class="demo-box">
        <div class="search-box">
          <input 
            v-model="searchQuery" 
            type="text" 
            placeholder="Search todos..."
          >
        </div>
        
        <div class="stats">
          <div class="stat-card">
            <div class="stat-value">{{ todos.length }}</div>
            <div class="stat-label">Total</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ completedTodos.length }}</div>
            <div class="stat-label">Completed</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ incompleteTodos.length }}</div>
            <div class="stat-label">Incomplete</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ completionRate }}%</div>
            <div class="stat-label">Progress</div>
          </div>
        </div>
        
        <ul class="todo-list">
          <li 
            v-for="todo in filteredTodos" 
            :key="todo.id"
            :class="{ completed: todo.completed }"
          >
            <label>
              <input 
                type="checkbox" 
                :checked="todo.completed"
                @change="toggleTodo(todo.id)"
              >
              {{ todo.text }}
            </label>
          </li>
        </ul>
        
        <p v-if="filteredTodos.length === 0" class="no-results">
          No todos found
        </p>
      </div>

      <div class="code-example">
        <pre>const filteredTodos = computed(() => {
  if (!searchQuery.value) return todos.value
  
  return todos.value.filter(todo => 
    todo.text.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const completedTodos = computed(() => {
  return todos.value.filter(todo => todo.completed)
})</pre>
      </div>
    </section>

    <!-- Watch vs Computed -->
    <section>
      <h2>5. Watch - Reactive Side Effects</h2>
      <p>Watch digunakan untuk side effects, sedangkan computed untuk nilai turunan</p>
      
      <div class="demo-box">
        <input v-model="message" type="text" placeholder="Type something...">
        
        <div v-if="messageHistory.length > 0" class="history">
          <h4>Change History:</h4>
          <ul>
            <li v-for="(item, index) in messageHistory" :key="index">
              <strong>{{ item.time }}</strong>: 
              "{{ item.old }}" → "{{ item.new }}"
            </li>
          </ul>
        </div>
      </div>

      <div class="code-example">
        <pre>watch(message, (newValue, oldValue) => {
  messageHistory.value.push({
    old: oldValue,
    new: newValue,
    time: new Date().toLocaleTimeString()
  })
})</pre>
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

.input-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-bottom: 15px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
  color: #555;
}

input[type="text"],
input[type="number"] {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  box-sizing: border-box;
}

.result {
  padding: 15px;
  background: #e8f5e9;
  border-radius: 4px;
  font-size: 16px;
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
  padding: 4px 10px;
  font-size: 16px;
}

.delete-btn:hover {
  background: #ff5252;
}

.info {
  color: #42b983;
  font-size: 14px;
  margin-top: 10px;
}

/* Cart Styles */
.cart-header {
  margin-bottom: 15px;
}

.cart-table {
  width: 100%;
  border-collapse: collapse;
  margin: 15px 0;
}

.cart-table th,
.cart-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.cart-table th {
  background: #f5f5f5;
  font-weight: 600;
}

.qty-input {
  width: 60px;
  padding: 4px;
  text-align: center;
}

.cart-summary {
  margin-top: 20px;
  padding-top: 15px;
  border-top: 2px solid #ddd;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 16px;
}

.summary-row.total {
  font-size: 20px;
  color: #42b983;
  border-top: 2px solid #ddd;
  padding-top: 12px;
  margin-top: 8px;
}

/* Stats */
.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 15px;
  margin: 20px 0;
}

.stat-card {
  background: linear-gradient(135deg, #42b983, #369970);
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}

.stat-value {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
}

/* Search */
.search-box {
  margin-bottom: 20px;
}

.search-box input {
  width: 100%;
}

/* Todo List */
.todo-list {
  list-style: none;
  padding: 0;
}

.todo-list li {
  padding: 12px;
  background: #f5f5f5;
  margin: 8px 0;
  border-radius: 4px;
  transition: background 0.3s;
}

.todo-list li:hover {
  background: #e8e8e8;
}

.todo-list li.completed {
  opacity: 0.6;
}

.todo-list li.completed label {
  text-decoration: line-through;
}

.todo-list label {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 10px;
}

.no-results {
  text-align: center;
  color: #999;
  padding: 20px;
}

/* History */
.history {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #ddd;
}

.history h4 {
  margin-top: 0;
  color: #42b983;
}

.history ul {
  list-style: none;
  padding: 0;
}

.history li {
  padding: 8px;
  background: #f5f5f5;
  margin: 5px 0;
  border-radius: 4px;
  font-size: 14px;
}
</style>
