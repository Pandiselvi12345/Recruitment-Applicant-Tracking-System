export const statusColor = (s) => {
  const map = { DRAFT:'gray',PENDING:'yellow',APPROVED:'green',ACTIVE:'blue',CLOSED:'red',APPLIED:'blue',SCREENING:'purple',L1:'orange',L2:'orange',HR:'teal',OFFER:'green',JOINED:'green',REJECTED:'red',DRAFTED:'gray',SENT:'blue',ACCEPTED:'green',DECLINED:'red',SCHEDULED:'blue',COMPLETED:'green',CANCELLED:'red' }
  return map[s] || 'gray'
}
