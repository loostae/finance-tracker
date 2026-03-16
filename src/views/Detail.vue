<template>
  <div class="detail-page">
    <div class="header">
      <button class="back-btn" @click="goBack">← 返回</button>
      <h1>记录详情</h1>
    </div>

    <div v-if="record" class="detail-content">
      <div class="date-display">{{ formatDate(record.date) }}</div>

      <div class="section">
        <div class="section-title">资产</div>
        <div class="detail-row">
          <span>家庭邮储定存</span>
          <span>{{ formatMoney(record.jtYhDq) }}</span>
        </div>
        <div class="detail-row">
          <span>家庭邮储活期</span>
          <span>{{ formatMoney(record.jtYhHq) }}</span>
        </div>
        <div class="detail-row">
          <span>zg邮储合计</span>
          <span>{{ formatMoney(record.zgYhHj) }}</span>
        </div>
        <div class="detail-row">
          <span>zg邮储活期</span>
          <span>{{ formatMoney(record.zgYhHq) }}</span>
        </div>
        <div class="detail-row">
          <span>公司邮储余额</span>
          <span>{{ formatMoney(record.gsYhYj) }}</span>
        </div>
        <div class="detail-row">
          <span>公司邮储活期</span>
          <span>{{ formatMoney(record.gsYhHq) }}</span>
        </div>
        <div class="detail-row">
          <span>支付宝理财</span>
          <span>{{ formatMoney(record.zfbLc) }}</span>
        </div>
        <div class="detail-row">
          <span>支付宝活期</span>
          <span>{{ formatMoney(record.zfbHq) }}</span>
        </div>
        <div class="detail-row">
          <span>微信活期</span>
          <span>{{ formatMoney(record.wxHq) }}</span>
        </div>
        <div class="detail-row">
          <span>花呗</span>
          <span>{{ formatMoney(record.huBei) }}</span>
        </div>
        <div class="detail-row">
          <span>招商信用卡</span>
          <span>{{ formatMoney(record.zsXyk) }}</span>
        </div>
        <div class="detail-row">
          <span>邮储信用卡</span>
          <span>{{ formatMoney(record.yxXyk) }}</span>
        </div>
      </div>

      <div class="section">
        <div class="section-title">汇总</div>
        <div class="detail-row highlight">
          <span>总资产</span>
          <span>{{ formatMoney(calculateAssets()) }}</span>
        </div>
        <div class="detail-row highlight">
          <span>可支配</span>
          <span>{{ formatMoney(record.kzpy) }}</span>
        </div>
        <div class="detail-row highlight">
          <span>当月可支配</span>
          <span>{{ formatMoney(record.dykZpy) }}</span>
        </div>
        <div class="detail-row highlight">
          <span>总收入</span>
          <span>{{ formatMoney(record.zsr) }}</span>
        </div>
        <div class="detail-row highlight">
          <span>总开销</span>
          <span>{{ formatMoney(record.zkc) }}</span>
        </div>
        <div class="detail-row highlight">
          <span>房贷剩余</span>
          <span>{{ formatMoney(record.hfSl) }}</span>
        </div>
      </div>

      <div class="action-buttons">
        <button class="delete-btn" @click="deleteRecord">删除</button>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>记录不存在</p>
      <router-link to="/history" class="back-link">返回历史记录</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import storage from '../utils/storage'

const route = useRoute()
const router = useRouter()
const record = ref(null)

onMounted(() => {
  const id = route.params.id
  const records = storage.getRecords()
  record.value = records.find(r => r.id == id)
})

function formatDate(dateStr) {
  return storage.formatDate(dateStr)
}

function formatMoney(value) {
  if (value === undefined || value === null || value === '/') return '0'
  const num = parseFloat(value)
  return isNaN(num) ? '0' : num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function calculateAssets() {
  if (!record.value) return 0
  const r = record.value
  return (parseFloat(r.jtYhDq) || 0) +
    (parseFloat(r.jtYhHq) || 0) +
    (parseFloat(r.zgYhHj) || 0) +
    (parseFloat(r.zgYhHq) || 0) +
    (parseFloat(r.gsYhYj) || 0) +
    (parseFloat(r.gsYhHq) || 0) +
    (parseFloat(r.zfbLc) || 0) +
    (parseFloat(r.zfbHq) || 0) +
    (parseFloat(r.wxHq) || 0)
}

function goBack() {
  router.back()
}

function deleteRecord() {
  if (confirm('确定要删除这条记录吗？')) {
    storage.deleteRecord(record.value.id)
    router.push('/history')
  }
}
</script>

<style scoped>
.detail-page {
  padding: 16px;
  padding-bottom: 80px;
}

.header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 18px;
  color: #2196F3;
  cursor: pointer;
  padding: 4px 8px;
}

.header h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
}

.detail-content {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.date-display {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  text-align: center;
  padding-bottom: 16px;
  border-bottom: 1px solid #f0f0f0;
  margin-bottom: 16px;
}

.section {
  margin-bottom: 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;
  font-size: 14px;
  color: #333;
}

.detail-row:last-child {
  border-bottom: none;
}

.detail-row.highlight {
  font-weight: 600;
}

.detail-row.highlight span:last-child {
  color: #2196F3;
}

.action-buttons {
  display: flex;
  gap: 12px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.delete-btn {
  flex: 1;
  padding: 12px;
  background: #ffebee;
  color: #F44336;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
}

.empty-state {
  text-align: center;
  padding: 40px;
}

.empty-state p {
  color: #999;
  margin-bottom: 20px;
}

.back-link {
  color: #2196F3;
  text-decoration: none;
}
</style>
