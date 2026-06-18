export const rules = {
  required: (v) => !!v || 'จำเป็นต้องกรอกข้อมูล',
  email: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'รูปแบบอีเมลไม่ถูกต้อง',
  minLength: (min) => (v) => !v || v.length >= min || `ต้องมีอย่างน้อย ${min} ตัวอักษร`,
  maxLength: (max) => (v) => !v || v.length <= max || `ต้องไม่เกิน ${max} ตัวอักษร`,
  password: (v) =>
    !v ||
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v) ||
    'รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร พร้อมตัวพิมพ์ใหญ่ ตัวพิมพ์เล็ก และตัวเลข',
  numeric: (v) => !v || /^\d+$/.test(v) || 'ต้องเป็นตัวเลขเท่านั้น',
  dateRange: (start, end) => {
    if (!start || !end) return true
    return new Date(start) <= new Date(end) || 'วันที่สิ้นสุดต้องอยู่หลังวันที่เริ่มต้น'
  }
}

export function useValidation() {
  return { rules }
}
