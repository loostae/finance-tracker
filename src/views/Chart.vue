<template>
  <div class="chart-page">
    <div class="header">
      <h1>趋势图表</h1>
    </div>

    <div v-if="records.length > 1" class="charts">
      <!-- 总资产趋势 -->
      <div class="chart-card">
        <div class="chart-title">总资产趋势</div>
        <canvas ref="assetsChart"></canvas>
      </div>

      <!-- 可支配趋势 -->
      <div class="chart-card">
        <div class="chart-title">可支配趋势</div>
        <canvas ref="kzpyChart"></canvas>
      </div>

      <!-- 房贷剩余趋势 -->
      <div class="chart-card">
        <div class="chart-title">房贷剩余趋势</div>
        <canvas ref="fangdaiChart"></canvas>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>至少需要2条记录才能显示趋势图</p>
      <router-link to="/input" class="add-btn">去录入</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { Chart, registerables } from 'chart.js'
import storage from '../utils/storage'

Chart.register(...registerables)

const records = ref([])
const assetsChart = ref(null)
const kzpyChart = ref(null)
const fangdaiChart = ref(null)

onMounted(async () => {
  records.value = storage.getRecords()
  // 按日期正序排列用于图表
  const sortedRecords = [...records.value].sort((a, b) => a.date.localeCompare(b.date))

  await nextTick()

  if (sortedRecords.length > 1) {
    createAssetsChart(sortedRecords)
    createKzpyChart(sortedRecords)
    createFangdaiChart(sortedRecords)
  }
})

function createAssetsChart(data) {
  const ctx = assetsChart.value.getContext('2d')
  const values = data.map(r => calculateAssets(r))
  const labels = data.map(r => formatDate(r.date))

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: '总资产',
        data: values,
        borderColor: '#2196F3',
        backgroundColor: 'rgba(33, 150, 243, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: (value) => formatMoney(value)
          }
        }
      }
    }
  })
}

function createKzpyChart(data) {
  const ctx = kzpyChart.value.getContext('2d')
  const values = data.map(r => r.kzpy || calculateAssets(r))
  const labels = data.map(r => formatDate(r.date))

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: '可支配',
        data: values,
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: (value) => formatMoney(value)
          }
        }
      }
    }
  })
}

function createFangdaiChart(data) {
  const ctx = fangdaiChart.value.getContext('2d')
  const values = data.map(r => parseFloat(r.hfSl) || 0)
  const labels = data.map(r => formatDate(r.date))

  new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: '房贷剩余',
        data: values,
        borderColor: '#F44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        fill: true,
        tension: 0.3
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: false,
          ticks: {
            callback: (value) => formatMoney(value)
          }
        }
      }
    }
  })
}

function formatDate(dateStr) {
  return storage.formatDate(dateStr)
}

function formatMoney(value) {
  if (value >= 10000) {
    return (value / 10000).toFixed(1) + '万'
  }
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
}

function calculateAssets(record) {
  return (parseFloat(record.jtYhDq) || 0) +
    (parseFloat(record.jtYhHq) || 0) +
    (parseFloat(record.zgYhHj) || 0) +
    (parseFloat(record.zgYhHq) || 0) +
    (parseFloat(record.gsYhYj) || 0) +
    (parseFloat(record.gsYhHq) || 0) +
    (parseFloat(record.zfbLc) || 0) +
    (parseFloat(record.zfbHq) || 0) +
    (parseFloat(record.wxHq) || 0)
}
</script>

<style scoped>
.chart-page {
  padding: 16px;
  padding-bottom: 80px;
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

.charts {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.chart-card canvas {
  width: 100% !important;
  height: 200px !important;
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
</style>
