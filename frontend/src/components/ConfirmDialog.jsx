import React from 'react'
import Modal from './Modal.jsx'

export default function ConfirmDialog({ message, onConfirm, onCancel, loading }) {
  return (
    <Modal title="Confirm" onClose={onCancel} footer={
      <>
        <button className="btn btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm} disabled={loading}>
          {loading ? 'Processing...' : 'Confirm'}
        </button>
      </>
    }>
      <p style={{ fontSize: 15 }}>{message}</p>
    </Modal>
  )
}



