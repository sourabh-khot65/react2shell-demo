'use client'

import { useState } from 'react'
import { submitMessage } from './actions'

export function ServerActionForm() {
  const [result, setResult] = useState('')

  async function handleSubmit(formData) {
    const response = await submitMessage(formData)
    setResult(response.message)
  }

  return (
    <div>
      <form action={handleSubmit} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        padding: '1.5rem',
        border: '1px solid #e5e7eb',
        borderRadius: '8px'
      }}>
        <div>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>
            Message:
          </label>
          <input
            type="text"
            id="message"
            name="message"
            placeholder="Enter a message"
            required
            style={{
              width: '100%',
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '1rem'
            }}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: '0.75rem 1.5rem',
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            cursor: 'pointer',
            fontWeight: 500
          }}
        >
          Submit Server Action
        </button>
      </form>

      {result && (
        <div style={{
          marginTop: '1rem',
          padding: '1rem',
          backgroundColor: '#f0fdf4',
          border: '1px solid #86efac',
          borderRadius: '4px'
        }}>
          <strong>Server Response:</strong> {result}
        </div>
      )}
    </div>
  )
}
