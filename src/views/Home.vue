<template>
  <div class="home">
    <div class="header">
      <h1>存款管理</h1>
    </div>

    <div v-if="latestRecord" class="summary">
      <div class="summary-title">最新汇总 ({{ formatDate(latestRecord.date) }})</div>

      <div class="summary-card">
        <div class="summary-item">
          <span class="label">可支配</span>
          <span class="value">{{ formatMoney(latestRecord.kzpy) }}</span>
        </div>
        <div class="summary-item">
          <span class="label">当月可支配</span>
          <span class="value">{{ formatMoney(latestRecord.dykZpy) }}</span>
        </div>
        <div class="summary-item">
          <span class="label">总收入</span>
          <span class="value income">{{ formatMoney(latestRecord.zsr) }}</span>
        </div>
        <div class="summary-item">
          <span class="label">总开销</span>
          <span class="value expense">{{ formatMoney(latestRecord.zkc) }}</span>
        </div>
        <div class="summary-item">
          <span class="label">房贷剩余</span>
          <span class="value">{{ formatMoney(latestRecord.hfSl) }}</span>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>暂无记录</p>
      <router-link to="/input" class="add-btn">开始录入</router-link>
    </div>

    <div class="quick-actions">
      <h3>快捷操作</h3>
      <div class="actions-grid">
        <router-link to="/input" class="action-btn">
          <span class="action-icon">➕</span>
          <span>录入数据</span>
        </router-link>
        <router-link to="/chart" class="action-btn">
          <span class="action-icon">📈</span>
          <span>查看图表</span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import storage from '../utils/storage'

const latestRecord = ref(null)

onMounted(() => {
  latestRecord.value = storage.getLatestRecord()
})

function formatDate(dateStr) {
  return storage.formatDate(dateStr)
}

function formatMoney(value) {
  if (value === undefined || value === null || value === '/') return '0'
  const num = parseFloat(value)
  return isNaN(num) ? '0' : num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

</script>

<style scoped>
.home {
  padding: 16px;
}

.header {
  text-align: center;
  margin-bottom: 20px;
}

.header h1 {
  font-size: 24px;
  color: #333;
  margin: 0;
}

.summary {
  margin-bottom: 20px;
}

.summary-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 10px;
}

.summary-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.summary-item {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f0f0f0;
}

.summary-item:last-child {
  border-bottom: none;
}

.label {
  color: #666;
  font-size: 14px;
}

.value {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.value.income {
  color: #4CAF50;
}

.value.expense {
  color: #F44336;
}

.total-assets {
  background: linear-gradient(135deg, #2196F3, #1976D2);
  border-radius: 12px;
  padding: 20px;
  margin-top: 16px;
  color: white;
}

.total-title {
  font-size: 14px;
  opacity: 0.9;
}

.total-value {
  font-size: 32px;
  font-weight: bold;
  margin-top: 8px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  background: white;
  border-radius: 12px;
}

.empty-state p {
  color: #999;
  margin-bottom: 20px;
}

.add-btn {
  display: inline-block;
  padding: 12px 32px;
  background: #2196F3;
  color: white;
  text-decoration: none;
  border-radius: 8px;
}

.quick-actions {
  margin-top: 20px;
}

.quick-actions h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 12px;
}

.actions-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  text-decoration: none;
  color: #333;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.action-icon {
  font-size: 20px;
}
</style>
