// 存储工具类
const STORAGE_KEY = 'finance_records'

export default {
  // 获取所有记录
  getRecords() {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  },

  // 保存记录
  saveRecords(records) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
  },

  // 添加记录
  addRecord(record) {
    const records = this.getRecords()
    // 检查是否已存在相同日期的记录
    const existingIndex = records.findIndex(r => r.date === record.date)
    if (existingIndex >= 0) {
      records[existingIndex] = record
    } else {
      records.push(record)
    }
    // 按日期排序
    records.sort((a, b) => b.date.localeCompare(a.date))
    this.saveRecords(records)
    return records
  },

  // 删除记录
  deleteRecord(id) {
    const records = this.getRecords()
    const filtered = records.filter(r => r.id !== id)
    this.saveRecords(filtered)
    return filtered
  },

  // 获取最新记录（房贷剩余如果不是0，返回该记录；如果是0则找上一条非0的）
  getLatestRecord() {
    const records = this.getRecords()
    if (records.length === 0) return null

    const latest = records[0]
    const hfSl = parseFloat(latest.hfSl)

    // 如果最新记录房贷为0或NaN，往后找非0的
    if (!latest.hfSl || isNaN(hfSl) || hfSl === 0) {
      for (let i = 1; i < records.length; i++) {
        const nextHfSl = parseFloat(records[i].hfSl)
        if (!isNaN(nextHfSl) && nextHfSl !== 0) {
          return records[i]
        }
      }
    }

    return latest
  },

  // 格式化日期
  formatDate(dateStr) {
    if (!dateStr) return ''
    const year = dateStr.substring(0, 4)
    const month = dateStr.substring(4, 6)
    const day = dateStr.substring(6, 8)
    return `${year}-${month}-${day}`
  },

  // 解析日期
  parseDate(date) {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}${month}${day}`
  }
}
