<template>
  <div class="history-page">
    <div class="header">
      <h1>历史记录</h1>
    </div>

    <!-- 导入按钮 -->
    <div class="import-section">
      <input
        type="file"
        ref="fileInput"
        accept=".xlsx,.xls"
        @change="importExcel"
        style="display: none"
      />
      <button class="import-btn" @click="$refs.fileInput.click()">
        导入Excel数据
      </button>
    </div>

    <div v-if="records.length > 0" class="records-list">
      <div v-for="record in records" :key="record.id" class="record-card">
        <router-link :to="`/detail/${record.id}`" class="record-link">
          <div class="record-header">
            <span class="record-date">{{ formatDate(record.date) }}</span>
            <button class="delete-btn" @click.prevent="deleteRecord(record.id)">删除</button>
          </div>
          <div class="record-content">
            <div class="record-row">
              <span>总资产</span>
              <span class="value">{{ formatMoney(calculateAssets(record)) }}</span>
            </div>
            <div class="record-row">
              <span>可支配</span>
              <span class="value">{{ formatMoney(record.kzpy || calculateAssets(record)) }}</span>
            </div>
            <div class="record-row">
              <span>房贷剩余</span>
              <span class="value">{{ formatMoney(record.hfSl || 0) }}</span>
            </div>
          </div>
        </router-link>
      </div>
    </div>

    <div v-else class="empty-state">
      <p>暂无历史记录</p>
      <router-link to="/input" class="add-btn">去录入</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as XLSX from 'xlsx'
import storage from '../utils/storage'

const records = ref([])
const fileInput = ref(null)

onMounted(() => {
  records.value = storage.getRecords()
})

// Excel字段映射
const fieldMapping = {
  '日期': 'date',
  '交通银行': 'jtYhDq',
  '__EMPTY': 'jtYhHq',
  '中国银行': 'zgYhHj',
  '__EMPTY_1': 'zgYhHq',
  '工商银行': 'gsYhYj',
  '__EMPTY_2': 'gsYhHq',
  '支付宝': 'zfbLc',
  '__EMPTY_3': 'zfbHq',
  '微信': 'wxHq',
  '花呗': 'huBei',
  '招商信用卡': 'zsXyk',
  '邮储信用卡': 'yxXyk',
  '可支配': 'kzpy',
  '当月可支配': 'dykZpy',
  '总': 'zsr',
  '收入': 'zsr',
  '开销计算': 'zkc',
  '还房贷': 'hfDk',
  '房贷还剩': 'hfSl'
}

function importExcel(event) {
  const file = event.target.files[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    try {
      const data = new Uint8Array(e.target.result)
      const workbook = XLSX.read(data, { type: 'array' })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      const jsonData = XLSX.utils.sheet_to_json(sheet)

      // 过滤有效记录（必须有日期）
      const validRecords = jsonData.filter(row => row['日期'])

      if (validRecords.length === 0) {
        alert('未找到有效的记录数据')
        return
      }

      let importCount = 0
      validRecords.forEach(row => {
        const dateVal = row['日期']
        let dateStr

        if (typeof dateVal === 'number') {
          // Excel日期序列号
          const excelDate = new Date((dateVal - 25569) * 86400 * 1000)
          dateStr = String(excelDate.getFullYear()) +
            String(excelDate.getMonth() + 1).padStart(2, '0') +
            String(excelDate.getDate()).padStart(2, '0')
        } else {
          dateStr = String(dateVal)
        }

        const record = {
          id: Date.now() + importCount,
          date: dateStr,
          jtYhDq: parseFloat(row['交通银行']) || 0,
          jtYhHq: parseFloat(row['__EMPTY']) || 0,
          zgYhHj: parseFloat(row['中国银行']) || 0,
          zgYhHq: parseFloat(row['__EMPTY_1']) || 0,
          gsYhYj: parseFloat(row['工商银行']) || 0,
          gsYhHq: parseFloat(row['__EMPTY_2']) || 0,
          zfbLc: parseFloat(row['支付宝']) || 0,
          zfbHq: parseFloat(row['__EMPTY_3']) || 0,
          wxHq: parseFloat(row['微信']) || 0,
          huBei: parseFloat(row['花呗']) || 0,
          zsXyk: parseFloat(row['招商信用卡']) || 0,
          yxXyk: parseFloat(row['邮储信用卡']) || 0,
          kzpy: parseFloat(row['可支配']) || 0,
          dykZpy: parseFloat(row['当月可支配']) || 0,
          zsr: parseFloat(row['总'] || row['收入']) || 0,
          zkc: parseFloat(row['开销计算']) || 0,
          hfDk: parseFloat(row['还房贷']) || 0,
          hfSl: parseFloat(row['房贷还剩']) || 0
        }

        storage.addRecord(record)
        importCount++
      })

      records.value = storage.getRecords()
      alert(`成功导入 ${importCount} 条记录！`)

      // 清空文件选择
      event.target.value = ''
    } catch (error) {
      console.error('导入失败:', error)
      alert('导入失败，请检查Excel文件格式')
    }
  }
  reader.readAsArrayBuffer(file)
}

function formatDate(dateStr) {
  return storage.formatDate(dateStr)
}

function formatMoney(value) {
  if (value === undefined || value === null || value === '/') return '0'
  const num = parseFloat(value)
  return isNaN(num) ? '0' : num.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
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

function deleteRecord(id) {
  if (confirm('确定要删除这条记录吗？')) {
    records.value = storage.deleteRecord(id)
  }
}
</script>

<style scoped>
.history-page {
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

.import-section {
  margin-bottom: 16px;
}

.import-btn {
  width: 100%;
  padding: 12px;
  background: #4CAF50;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.import-btn:active {
  background: #388E3C;
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.record-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.record-link {
  display: block;
  text-decoration: none;
  color: inherit;
  padding: 16px;
}

.record-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.record-date {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.delete-btn {
  padding: 4px 12px;
  background: #ffebee;
  color: #F44336;
  border: none;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
}

.record-row {
  display: flex;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 14px;
}

.record-row .value {
  font-weight: 600;
  color: #2196F3;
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
