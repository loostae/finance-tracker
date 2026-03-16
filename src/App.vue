<template>
  <div class="app">
    <router-view />
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item" active-class="active">
        <span class="nav-icon">📊</span>
        <span class="nav-text">首页</span>
      </router-link>
      <router-link to="/input" class="nav-item" active-class="active">
        <span class="nav-icon">✏️</span>
        <span class="nav-text">录入</span>
      </router-link>
      <router-link to="/history" class="nav-item" active-class="active">
        <span class="nav-icon">📋</span>
        <span class="nav-text">历史</span>
      </router-link>
      <router-link to="/chart" class="nav-item" active-class="active">
        <span class="nav-icon">📈</span>
        <span class="nav-text">图表</span>
      </router-link>
    </nav>
  </div>
</template>

<script setup>
</script>

<style scoped>
.app {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding-bottom: 70px;
}

.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: white;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  z-index: 100;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #999;
  font-size: 12px;
}

.nav-icon {
  font-size: 20px;
  margin-bottom: 2px;
}

.nav-item.active {
  color: #2196F3;
}
</style>
