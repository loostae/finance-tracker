<template>
  <div class="input-page">
    <div class="header">
      <h1>录入数据</h1>
    </div>

    <div class="form">
      <!-- 日期选择 -->
      <div class="form-group">
        <label>日期</label>
        <input type="date" v-model="form.date" class="date-input" />
      </div>

      <!-- 交通银行 -->
      <div class="form-section">
        <div class="section-title">交通银行</div>
        <div class="form-row">
          <div class="form-group">
            <label>定期</label>
            <input type="number" v-model.number="form.jtYhDq" placeholder="0" />
          </div>
          <div class="form-group">
            <label>活期</label>
            <input type="number" v-model.number="form.jtYhHq" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 中国银行 -->
      <div class="form-section">
        <div class="section-title">中国银行</div>
        <div class="form-row">
          <div class="form-group">
            <label>黄金</label>
            <input type="number" v-model.number="form.zgYhHj" placeholder="0" />
          </div>
          <div class="form-group">
            <label>活期</label>
            <input type="number" v-model.number="form.zgYhHq" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 工商银行 -->
      <div class="form-section">
        <div class="section-title">工商银行</div>
        <div class="form-row">
          <div class="form-group">
            <label>养老金</label>
            <input type="number" v-model.number="form.gsYhYj" placeholder="0" />
          </div>
          <div class="form-group">
            <label>活期</label>
            <input type="number" v-model.number="form.gsYhHq" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 支付宝 -->
      <div class="form-section">
        <div class="section-title">支付宝</div>
        <div class="form-row">
          <div class="form-group">
            <label>理财</label>
            <input type="number" v-model.number="form.zfbLc" placeholder="0" />
          </div>
          <div class="form-group">
            <label>活期</label>
            <input type="number" v-model.number="form.zfbHq" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 微信 -->
      <div class="form-section">
        <div class="section-title">微信</div>
        <div class="form-group">
          <label>活期</label>
          <input type="number" v-model.number="form.wxHq" placeholder="0" />
        </div>
      </div>

      <!-- 信用卡 -->
      <div class="form-section">
        <div class="section-title">信用卡（负数表示欠款）</div>
        <div class="form-row">
          <div class="form-group">
            <label>花呗</label>
            <input type="number" v-model.number="form.huBei" placeholder="0" />
          </div>
          <div class="form-group">
            <label>招商信用卡</label>
            <input type="number" v-model.number="form.zsXyk" placeholder="0" />
          </div>
        </div>
        <div class="form-group">
          <label>邮储信用卡</label>
          <input type="number" v-model.number="form.yxXyk" placeholder="0" />
        </div>
      </div>

      <!-- 房贷 -->
      <div class="form-section">
        <div class="section-title">房贷</div>
        <div class="form-row">
          <div class="form-group">
            <label>本月还款</label>
            <input type="number" v-model.number="form.hfDk" placeholder="0" />
          </div>
          <div class="form-group">
            <label>房贷剩余</label>
            <input type="number" v-model.number="form.hfSl" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 本金利息 -->
      <div class="form-section">
        <div class="section-title">本金利息</div>
        <div class="form-row">
          <div class="form-group">
            <label>本金</label>
            <input type="number" v-model.number="form.bj" placeholder="0" />
          </div>
          <div class="form-group">
            <label>利息</label>
            <input type="number" v-model.number="form.lx" placeholder="0" />
          </div>
        </div>
      </div>

      <!-- 汇总预览 -->
      <div class="summary-preview">
        <div class="preview-title">汇总预览</div>
        <div class="preview-item">
          <span>总资产：</span>
          <span class="value">{{ formatMoney(totalAssets) }}</span>
        </div>
        <div class="preview-item">
          <span>可支配：</span>
          <span class="value">{{ formatMoney(calculateKzpy()) }}</span>
        </div>
      </div>

      <button class="save-btn" @click="saveRecord">保存记录</button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import storage from '../utils/storage'

const router = useRouter()

const today = new Date()
const form = reactive({
  date: `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`,
  jtYhDq: 0,
  jtYhHq: 0,
  zgYhHj: 0,
  zgYhHq: 0,
  gsYhYj: 0,
  gsYhHq: 0,
  zfbLc: 0,
  zfbHq: 0,
  wxHq: 0,
  huBei: 0,
  zsXyk: 0,
  yxXyk: 0,
  hfDk: 0,
  hfSl: 0,
  bj: 0,
  lx: 0,
  kzpy: 0,
  dykZpy: 0,
  zsr: 0,
  zkc: 0
})

const totalAssets = computed(() => {
  return form.jtYhDq + form.jtYhHq + form.zgYhHj + form.zgYhHq +
    form.gsYhYj + form.gsYhHq + form.zfbLc + form.zfbHq + form.wxHq
})

function calculateKzpy() {
  const assets = totalAssets.value
  const debts = Math.abs(form.huBei) + Math.abs(form.zsXyk) + Math.abs(form.yxXyk)
  return assets - debts
}

function formatMoney(value) {
  if (value === undefined || value === null) return '0'
  return value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

function saveRecord() {
  const dateStr = form.date.replace(/-/g, '')
  const record = {
    id: Date.now(),
    date: dateStr,
    ...form,
    kzpy: calculateKzpy(),
    dykZpy: calculateKzpy(),
    zsr: totalAssets.value,
    zkc: Math.abs(form.huBei) + Math.abs(form.zsXyk) + Math.abs(form.yxXyk)
  }
  storage.addRecord(record)
  alert('保存成功！')
  router.push('/')
}
</script>

<style scoped>
.input-page {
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

.form {
  background: white;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.form-group {
  margin-bottom: 12px;
}

.form-group label {
  display: block;
  font-size: 14px;
  color: #666;
  margin-bottom: 4px;
}

.form-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #2196F3;
}

.date-input {
  color: #333;
}

.form-section {
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px dashed #e0e0e0;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #2196F3;
  margin-bottom: 12px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.summary-preview {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.preview-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.preview-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
}

.preview-item .value {
  font-weight: 600;
  color: #2196F3;
}

.save-btn {
  width: 100%;
  padding: 14px;
  background: #2196F3;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.save-btn:active {
  background: #1976D2;
}
</style>
