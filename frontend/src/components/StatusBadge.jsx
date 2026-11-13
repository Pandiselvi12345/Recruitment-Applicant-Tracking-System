import React from 'react'
import { statusColor } from '../utils/formatStatus.js'

export default function StatusBadge({ status }) {
  const color = statusColor(status)
  return <span className={`badge badge-${color}`}>{status}</span>
}
