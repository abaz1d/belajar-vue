<script setup></script>

<template>
  <div id="app">
    <nav>
      <h2>Vue Learning Paths</h2>
      <ul>
        <li><router-link to="/template-syntax">Template Syntax</router-link></li>
        <li><router-link to="/reactivity">Reactivity</router-link></li>
        <li><router-link to="/computed">Computed</router-link></li>
        <li><router-link to="/class-style">Class & Style</router-link></li>
        <li><router-link to="/conditional-rendering">Conditional Rendering</router-link></li>
        <li><router-link to="/list-rendering">List Rendering</router-link></li>
        <li><router-link to="/event-handling">Event Handling</router-link></li>
        <li><router-link to="/form-binding">Form Binding</router-link></li>
      </ul>
    </nav>
    <main>
      <router-view />
    </main>
  </div>
</template>

<style scoped>
#app {
  display: flex;
  min-height: 100vh;
}

nav {
  width: 250px;
  background-color: #f5f5f5;
  padding: 20px;
  border-right: 1px solid #ddd;
}

nav h2 {
  margin-top: 0;
  font-size: 1.2em;
  color: #42b983;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav li {
  margin-bottom: 10px;
}

nav a {
  text-decoration: none;
  color: #333;
  display: block;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

nav a:hover {
  background-color: #e0e0e0;
}

nav a.router-link-active {
  background-color: #42b983;
  color: white;
}

main {
  flex: 1;
  padding: 20px;
}
</style>
