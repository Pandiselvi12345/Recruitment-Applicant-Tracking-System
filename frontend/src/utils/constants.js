export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'
export const ROLES = { ADMIN: 'ADMIN', RECRUITER: 'RECRUITER', HIRING_MANAGER: 'HIRING_MANAGER', INTERVIEWER: 'INTERVIEWER', CANDIDATE: 'CANDIDATE', HR_HEAD: 'HR_HEAD' }
export const STAGES = ['APPLIED','SCREENING','L1','L2','HR','OFFER','JOINED','REJECTED']
export const OFFER_STATUSES = ['DRAFTED','APPROVED','SENT','ACCEPTED','DECLINED']
export const DEPARTMENTS = ['Engineering','Product','Design','Marketing','Sales','HR','Finance','Operations']
export const DEPARTMENT_MAP = { Engineering:1, Product:2, Design:3, Marketing:4, Sales:5, HR:6, Finance:7, Operations:8 }
