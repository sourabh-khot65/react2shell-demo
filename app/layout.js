export const metadata = {
  title: 'React2Shell Demo - CVE-2025-55182',
  description: 'Educational demonstration of React Server Components vulnerability',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'system-ui, sans-serif',
        maxWidth: '800px',
        margin: '0 auto',
        padding: '2rem',
        lineHeight: '1.6'
      }}>
        <header style={{
          borderBottom: '2px solid #e5e7eb',
          paddingBottom: '1rem',
          marginBottom: '2rem'
        }}>
          <h1 style={{ color: '#dc2626' }}>⚠️ React2Shell Vulnerability Demo</h1>
          <p style={{ color: '#6b7280' }}>CVE-2025-55182 - Educational Purpose Only</p>
        </header>
        {children}
      </body>
    </html>
  )
}
