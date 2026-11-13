export const validateName = (v) => /^[a-zA-Z\s]{2,100}$/.test(v)
export const validateEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
export const validatePhone = (v) => /^\d{10}$/.test(v)
export const validatePassword = (v) => v && v.length >= 8 && /[A-Z]/.test(v) && /[a-z]/.test(v) && /\d/.test(v) && /[^a-zA-Z0-9]/.test(v)
