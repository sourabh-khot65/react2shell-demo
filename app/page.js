// This is a React Server Component
export default async function Home() {
  return (
    <main>
      <div style={{
        backgroundColor: '#fef2f2',
        border: '2px solid #dc2626',
        borderRadius: '8px',
        padding: '1.5rem',
        marginBottom: '2rem'
      }}>
        <h2 style={{ color: '#dc2626', marginTop: 0 }}>⚠️ WARNING - VULNERABLE VERSION</h2>
        <p><strong>This project uses React 19.0.0 which is vulnerable to CVE-2025-55182</strong></p>
        <p>This demo is for educational purposes only. Do NOT use in production!</p>
      </div>

      <section style={{ marginBottom: '2rem' }}>
        <h2>About CVE-2025-55182 (React2Shell)</h2>
        <ul>
          <li><strong>Severity:</strong> Critical (CVSS 10.0)</li>
          <li><strong>Type:</strong> Unauthenticated Remote Code Execution (RCE)</li>
          <li><strong>Cause:</strong> Insecure deserialization in React Server Components Flight protocol</li>
          <li><strong>Affected Versions:</strong> React 19.0.0, 19.1.0, 19.1.1, 19.2.0</li>
          <li><strong>Patched Versions:</strong> React 19.0.1, 19.1.2, 19.2.1+</li>
        </ul>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>What is React Server Components?</h2>
        <p>
          React Server Components (RSC) allow components to render on the server,
          sending only the necessary data to the client. The Flight protocol is used
          to serialize and deserialize this data between server and client.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>The Vulnerability</h2>
        <p>
          The vulnerability exists in the deserialization process of the RSC Flight protocol.
          Specially crafted requests can inject malicious payloads that get deserialized
          and executed on the server, leading to remote code execution.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Try the Demo</h2>
        <p>
          Visit the <a href="/server-action" style={{ color: '#3b82f6', textDecoration: 'underline' }}>Server Action Demo</a> to see
          React Server Components in action with this vulnerable version.
        </p>
      </section>

      <section style={{
        backgroundColor: '#f0fdf4',
        border: '2px solid #16a34a',
        borderRadius: '8px',
        padding: '1.5rem'
      }}>
        <h2 style={{ color: '#16a34a', marginTop: 0 }}>How to Protect Yourself</h2>
        <ol>
          <li>Update React to version 19.0.3, 19.1.4, or 19.2.3 (or later)</li>
          <li>Update Next.js to the latest patched version</li>
          <li>Review server component implementations</li>
          <li>Monitor for suspicious network activity</li>
        </ol>
      </section>
    </main>
  )
}
