import { ServerActionForm } from './server-action-form'

// This is a React Server Component
export default function ServerActionPage() {
  return (
    <main>
      <div style={{
        backgroundColor: '#fef2f2',
        border: '2px solid #dc2626',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#dc2626', marginTop: 0 }}>Server Actions Demo</h2>
        <p>This page demonstrates Server Actions using the vulnerable RSC Flight protocol.</p>
      </div>

      <ServerActionForm />

      <section style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
        <h3>About This Demo</h3>
        <p>
          Server Actions use the same serialization/deserialization mechanism vulnerable
          to CVE-2025-55182. Data sent to the server uses the Flight protocol, which in
          React 19.0.0 has a critical insecure deserialization flaw.
        </p>
        <p style={{ fontSize: '0.9em', color: '#6b7280' }}>
          Note: Actual exploitation requires deep understanding of the Flight protocol internals.
        </p>
      </section>

      <div style={{ marginTop: '2rem' }}>
        <a href="/" style={{ color: '#3b82f6', textDecoration: 'underline' }}>← Back to Home</a>
      </div>
    </main>
  )
}
