<script setup>
import { ref, computed } from 'vue'

// Basic Array
const fruits = ref(['Apple', 'Banana', 'Orange', 'Mango', 'Grape'])

// Array of Objects
const users = ref([
  { id: 1, name: 'John Doe', age: 25, role: 'Developer', active: true },
  { id: 2, name: 'Jane Smith', age: 30, role: 'Designer', active: true },
  { id: 3, name: 'Bob Johnson', age: 28, role: 'Manager', active: false },
  { id: 4, name: 'Alice Brown', age: 26, role: 'Developer', active: true },
  { id: 5, name: 'Charlie Wilson', age: 32, role: 'DevOps', active: true }
])

// Nested Objects
const categories = ref([
  {
    id: 1,
    name: 'Electronics',
    products: [
      { id: 101, name: 'Laptop', price: 15000000 },
      { id: 102, name: 'Smartphone', price: 8000000 }
    ]
  },
  {
    id: 2,
    name: 'Clothing',
    products: [
      { id: 201, name: 'T-Shirt', price: 150000 },
      { id: 202, name: 'Jeans', price: 300000 }
    ]
  }
])

// Object iteration
const userProfile = ref({
  name: 'John Doe',
  email: 'john@example.com',
  age: 25,
  role: 'Developer',
  country: 'Indonesia'
})

// Todo List with Filtering
const newTodo = ref('')
const todos = ref([
  { id: 1, text: 'Learn Vue.js', completed: true, priority: 'high' },
  { id: 2, text: 'Build a project', completed: false, priority: 'high' },
  { id: 3, text: 'Write documentation', completed: false, priority: 'medium' },
  { id: 4, text: 'Deploy to production', completed: false, priority: 'low' }
])

const filterStatus = ref('all') // all, active, completed
const sortBy = ref('id') // id, text, priority

const filteredTodos = computed(() => {
  let result = todos.value
  
  // Filter
  if (filterStatus.value === 'active') {
    result = result.filter(todo => !todo.completed)
  } else if (filterStatus.value === 'completed') {
    result = result.filter(todo => todo.completed)
  }
  
  // Sort
  if (sortBy.value === 'text') {
    result = [...result].sort((a, b) => a.text.localeCompare(b.text))
  } else if (sortBy.value === 'priority') {
    const priorityOrder = { high: 1, medium: 2, low: 3 }
    result = [...result].sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
  }
  
  return result
})

// Dynamic Table
const tableData = ref([
  { id: 1, product: 'Laptop', quantity: 2, price: 15000000 },
  { id: 2, product: 'Mouse', quantity: 5, price: 150000 },
  { id: 3, product: 'Keyboard', quantity: 3, price: 500000 }
])

const columns = ['Product', 'Quantity', 'Price', 'Total']

// Gallery
const images = ref([
  { id: 1, url: 'https://picsum.photos/200/200?random=1', title: 'Image 1', likes: 120, liked: false },
  { id: 2, url: 'https://picsum.photos/200/200?random=2', title: 'Image 2', likes: 85, liked: false },
  { id: 3, url: 'https://picsum.photos/200/200?random=3', title: 'Image 3', likes: 200, liked: false },
  { id: 4, url: 'https://picsum.photos/200/200?random=4', title: 'Image 4', likes: 150, liked: false },
  { id: 5, url: 'https://picsum.photos/200/200?random=5', title: 'Image 5', likes: 95, liked: false },
  { id: 6, url: 'https://picsum.photos/200/200?random=6', title: 'Image 6', likes: 175, liked: false }
])

// Functions
function addFruit() {
  const newFruit = prompt('Enter fruit name:')
  if (newFruit) {
    fruits.value.push(newFruit)
  }
}

function removeFruit(index) {
  fruits.value.splice(index, 1)
}

function toggleUserStatus(userId) {
  const user = users.value.find(u => u.id === userId)
  if (user) {
    user.active = !user.active
  }
}

function removeUser(userId) {
  users.value = users.value.filter(u => u.id !== userId)
}

function addTodo() {
  if (newTodo.value.trim()) {
    todos.value.push({
      id: Date.now(),
      text: newTodo.value,
      completed: false,
      priority: 'medium'
    })
    newTodo.value = ''
  }
}

function toggleTodo(todoId) {
  const todo = todos.value.find(t => t.id === todoId)
  if (todo) {
    todo.completed = !todo.completed
  }
}

function removeTodo(todoId) {
  todos.value = todos.value.filter(t => t.id !== todoId)
}

function changePriority(todoId, priority) {
  const todo = todos.value.find(t => t.id === todoId)
  if (todo) {
    todo.priority = priority
  }
}

function addTableRow() {
  const newRow = {
    id: Date.now(),
    product: 'New Product',
    quantity: 1,
    price: 100000
  }
  tableData.value.push(newRow)
}

function removeTableRow(id) {
  tableData.value = tableData.value.filter(row => row.id !== id)
}

function calculateTotal(quantity, price) {
  return quantity * price
}

function formatCurrency(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(value)
}

function toggleLike(imageId) {
  const image = images.value.find(img => img.id === imageId)
  if (image) {
    image.liked = !image.liked
    image.likes += image.liked ? 1 : -1
  }
}
</script>

<template>
  <div class="container">
    <h1>List Rendering (v-for)</h1>
    
    <!-- Basic Array -->
    <section>
      <h2>1. Basic Array Iteration</h2>
      <p>Render list dari array sederhana dengan v-for</p>
      
      <div class="demo-box">
        <h4>Fruit List:</h4>
        <ul class="fruit-list">
          <li v-for="(fruit, index) in fruits" :key="index">
            <span class="badge">{{ index + 1 }}</span>
            {{ fruit }}
            <button @click="removeFruit(index)" class="delete-btn">×</button>
          </li>
        </ul>
        
        <button @click="addFruit">Add Fruit</button>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;li v-for="(fruit, index) in fruits" :key="index"&gt;
  {{ index + 1 }}. {{ fruit }}
&lt;/li&gt;

// IMPORTANT: Selalu gunakan :key untuk performa optimal</pre>
      </div>
    </section>

    <!-- Array of Objects -->
    <section>
      <h2>2. Array of Objects</h2>
      <p>Render array dengan object yang memiliki multiple properties</p>
      
      <div class="demo-box">
        <div class="user-grid">
          <div 
            v-for="user in users" 
            :key="user.id"
            class="user-card"
            :class="{ inactive: !user.active }"
          >
            <div class="user-header">
              <h4>{{ user.name }}</h4>
              <span 
                class="status-badge"
                :class="user.active ? 'active' : 'inactive'"
              >
                {{ user.active ? 'Active' : 'Inactive' }}
              </span>
            </div>
            <p><strong>Age:</strong> {{ user.age }}</p>
            <p><strong>Role:</strong> {{ user.role }}</p>
            <div class="user-actions">
              <button @click="toggleUserStatus(user.id)">
                {{ user.active ? 'Deactivate' : 'Activate' }}
              </button>
              <button @click="removeUser(user.id)" class="danger-btn">
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;div v-for="user in users" :key="user.id"&gt;
  &lt;h4&gt;{{ user.name }}&lt;/h4&gt;
  &lt;p&gt;Age: {{ user.age }}&lt;/p&gt;
  &lt;p&gt;Role: {{ user.role }}&lt;/p&gt;
&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Nested v-for -->
    <section>
      <h2>3. Nested v-for</h2>
      <p>Render nested arrays dengan multiple v-for</p>
      
      <div class="demo-box">
        <div v-for="category in categories" :key="category.id" class="category">
          <h4>{{ category.name }}</h4>
          <div class="products">
            <div 
              v-for="product in category.products" 
              :key="product.id"
              class="product-card"
            >
              <strong>{{ product.name }}</strong>
              <span class="price">{{ formatCurrency(product.price) }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;div v-for="category in categories" :key="category.id"&gt;
  &lt;h4&gt;{{ category.name }}&lt;/h4&gt;
  &lt;div v-for="product in category.products" :key="product.id"&gt;
    {{ product.name }} - {{ product.price }}
  &lt;/div&gt;
&lt;/div&gt;</pre>
      </div>
    </section>

    <!-- Object Iteration -->
    <section>
      <h2>4. Object Iteration</h2>
      <p>Iterasi properties dari sebuah object</p>
      
      <div class="demo-box">
        <table class="info-table">
          <tbody>
            <tr v-for="(value, key, index) in userProfile" :key="key">
              <td class="key-col">{{ index + 1 }}. {{ key }}</td>
              <td class="value-col">{{ value }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;tr v-for="(value, key, index) in userProfile" :key="key"&gt;
  &lt;td&gt;{{ index + 1 }}. {{ key }}&lt;/td&gt;
  &lt;td&gt;{{ value }}&lt;/td&gt;
&lt;/tr&gt;

// v-for dengan object: (value, key, index)</pre>
      </div>
    </section>

    <!-- Filtered and Sorted Lists -->
    <section>
      <h2>5. Filtered & Sorted Lists</h2>
      <p>Kombinasi v-for dengan computed untuk filtering dan sorting</p>
      
      <div class="demo-box">
        <div class="todo-header">
          <div class="todo-input">
            <input 
              v-model="newTodo" 
              @keyup.enter="addTodo"
              placeholder="Add new todo..."
            >
            <button @click="addTodo">Add</button>
          </div>
          
          <div class="filters">
            <div class="filter-group">
              <label>Filter:</label>
              <select v-model="filterStatus">
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            
            <div class="filter-group">
              <label>Sort by:</label>
              <select v-model="sortBy">
                <option value="id">Default</option>
                <option value="text">Name</option>
                <option value="priority">Priority</option>
              </select>
            </div>
          </div>
        </div>
        
        <ul class="todo-list">
          <li 
            v-for="todo in filteredTodos" 
            :key="todo.id"
            :class="{ completed: todo.completed }"
          >
            <div class="todo-content">
              <input 
                type="checkbox" 
                :checked="todo.completed"
                @change="toggleTodo(todo.id)"
              >
              <span>{{ todo.text }}</span>
            </div>
            
            <div class="todo-meta">
              <select 
                :value="todo.priority"
                @change="changePriority(todo.id, $event.target.value)"
                class="priority-select"
                :class="`priority-${todo.priority}`"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
              
              <button @click="removeTodo(todo.id)" class="delete-btn">×</button>
            </div>
          </li>
        </ul>
        
        <div class="todo-stats">
          <span>Total: {{ todos.length }}</span>
          <span>Active: {{ todos.filter(t => !t.completed).length }}</span>
          <span>Completed: {{ todos.filter(t => t.completed).length }}</span>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>const filteredTodos = computed(() => {
  let result = todos.value
  
  if (filterStatus.value === 'active') {
    result = result.filter(todo => !todo.completed)
  }
  
  return result.sort((a, b) => a.text.localeCompare(b.text))
})

&lt;li v-for="todo in filteredTodos" :key="todo.id"&gt;</pre>
      </div>
    </section>

    <!-- Range v-for -->
    <section>
      <h2>6. v-for with Range</h2>
      <p>Gunakan v-for dengan angka untuk render elemen sejumlah tertentu</p>
      
      <div class="demo-box">
        <div class="number-grid">
          <div 
            v-for="n in 10" 
            :key="n"
            class="number-box"
            :style="{ backgroundColor: `hsl(${n * 36}, 70%, 60%)` }"
          >
            {{ n }}
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;div v-for="n in 10" :key="n"&gt;
  {{ n }}
&lt;/div&gt;

// n akan bernilai 1 sampai 10</pre>
      </div>
    </section>

    <!-- Dynamic Table -->
    <section>
      <h2>7. Praktik: Dynamic Table</h2>
      
      <div class="demo-box">
        <table class="data-table">
          <thead>
            <tr>
              <th v-for="column in columns" :key="column">{{ column }}</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in tableData" :key="row.id">
              <td>
                <input v-model="row.product" class="table-input">
              </td>
              <td>
                <input v-model.number="row.quantity" type="number" class="table-input">
              </td>
              <td>{{ formatCurrency(row.price) }}</td>
              <td><strong>{{ formatCurrency(calculateTotal(row.quantity, row.price)) }}</strong></td>
              <td>
                <button @click="removeTableRow(row.id)" class="delete-btn">×</button>
              </td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <td colspan="3"><strong>Grand Total:</strong></td>
              <td colspan="2">
                <strong>
                  {{ formatCurrency(tableData.reduce((sum, row) => 
                    sum + calculateTotal(row.quantity, row.price), 0)) }}
                </strong>
              </td>
            </tr>
          </tfoot>
        </table>
        
        <button @click="addTableRow">+ Add Row</button>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;tr v-for="row in tableData" :key="row.id"&gt;
  &lt;td&gt;{{ row.product }}&lt;/td&gt;
  &lt;td&gt;{{ row.quantity }}&lt;/td&gt;
  &lt;td&gt;{{ row.price }}&lt;/td&gt;
&lt;/tr&gt;</pre>
      </div>
    </section>

    <!-- Image Gallery -->
    <section>
      <h2>8. Praktik: Image Gallery</h2>
      
      <div class="demo-box">
        <div class="gallery">
          <div 
            v-for="image in images" 
            :key="image.id"
            class="gallery-item"
          >
            <img :src="image.url" :alt="image.title">
            <div class="gallery-info">
              <h5>{{ image.title }}</h5>
              <button 
                @click="toggleLike(image.id)"
                class="like-btn"
                :class="{ liked: image.liked }"
              >
                ❤ {{ image.likes }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="code-example">
        <pre v-pre>&lt;div v-for="image in images" :key="image.id"&gt;
  &lt;img :src="image.url" :alt="image.title"&gt;
  &lt;h5&gt;{{ image.title }}&lt;/h5&gt;
  &lt;span&gt;{{ image.likes }} likes&lt;/span&gt;
&lt;/div&gt;</pre>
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

/* Fruit List */
.fruit-list {
  list-style: none;
  padding: 0;
  margin-bottom: 15px;
}

.fruit-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px;
  background: #f5f5f5;
  margin: 8px 0;
  border-radius: 4px;
}

.badge {
  background: #42b983;
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: bold;
  min-width: 24px;
  text-align: center;
}

/* User Grid */
.user-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 15px;
}

.user-card {
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  transition: all 0.3s;
}

.user-card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transform: translateY(-2px);
}

.user-card.inactive {
  opacity: 0.6;
  border-style: dashed;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.user-header h4 {
  margin: 0;
  color: #333;
}

.status-badge {
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.status-badge.active {
  background: #e8f5e9;
  color: #42b983;
}

.status-badge.inactive {
  background: #ffebee;
  color: #ff6b6b;
}

.user-card p {
  margin: 5px 0;
  font-size: 14px;
}

.user-actions {
  display: flex;
  gap: 8px;
  margin-top: 10px;
}

/* Category & Products */
.category {
  margin-bottom: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 8px;
}

.category h4 {
  margin-top: 0;
  color: #42b983;
}

.products {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 10px;
  margin-top: 10px;
}

.product-card {
  padding: 15px;
  background: white;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.price {
  color: #42b983;
  font-weight: 600;
}

/* Table */
.info-table {
  width: 100%;
  border-collapse: collapse;
}

.info-table tr {
  border-bottom: 1px solid #e0e0e0;
}

.info-table td {
  padding: 12px;
}

.key-col {
  font-weight: 600;
  color: #555;
  text-transform: capitalize;
  width: 40%;
}

.value-col {
  color: #333;
}

/* Todo List */
.todo-header {
  margin-bottom: 20px;
}

.todo-input {
  display: flex;
  gap: 10px;
  margin-bottom: 15px;
}

.todo-input input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.filters {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.filter-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-group label {
  font-weight: 500;
  color: #555;
}

select {
  padding: 6px 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin-bottom: 15px;
}

.todo-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.todo-list li.completed .todo-content span {
  text-decoration: line-through;
}

.todo-content {
  display: flex;
  align-items: center;
  gap: 10px;
}

.todo-content input[type="checkbox"] {
  cursor: pointer;
}

.todo-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}

.priority-select {
  padding: 4px 8px;
  font-size: 12px;
  border-radius: 4px;
  font-weight: 500;
}

.priority-high {
  background: #ffebee;
  color: #c62828;
  border-color: #ef5350;
}

.priority-medium {
  background: #fff3e0;
  color: #e65100;
  border-color: #ff9800;
}

.priority-low {
  background: #e8f5e9;
  color: #2e7d32;
  border-color: #66bb6a;
}

.todo-stats {
  display: flex;
  gap: 20px;
  padding: 15px;
  background: #f5f5f5;
  border-radius: 4px;
  font-weight: 500;
}

/* Number Grid */
.number-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(60px, 1fr));
  gap: 10px;
}

.number-box {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-size: 24px;
  font-weight: bold;
  color: white;
  transition: transform 0.3s;
}

.number-box:hover {
  transform: scale(1.1);
}

/* Data Table */
.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 15px;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.data-table th {
  background: #f5f5f5;
  font-weight: 600;
  color: #555;
}

.data-table tfoot {
  background: #f5f5f5;
  font-weight: 600;
}

.table-input {
  width: 100%;
  padding: 6px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

/* Gallery */
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
}

.gallery-item {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s;
}

.gallery-item:hover {
  transform: scale(1.05);
}

.gallery-item img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.gallery-info {
  padding: 10px;
  background: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.gallery-info h5 {
  margin: 0;
  font-size: 14px;
}

.like-btn {
  background: transparent;
  color: #999;
  padding: 4px 8px;
  font-size: 14px;
}

.like-btn.liked {
  color: #ff6b6b;
}

/* Buttons */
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
  font-size: 18px;
  margin-left: auto;
}

.delete-btn:hover {
  background: #ff5252;
}

.danger-btn {
  background: #ff6b6b;
}

.danger-btn:hover {
  background: #ff5252;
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
