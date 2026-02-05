'use server'

// This is a Server Action - runs on the server
// The Flight protocol used to serialize/deserialize data has CVE-2025-55182

export async function submitMessage(formData) {
  const message = formData.get('message')

  // Server-side processing
  console.log('Server received message:', message)

  // In exploitation scenarios, malicious payloads could be embedded
  // in the serialized data processed by the Flight protocol

  const timestamp = new Date().toISOString()
  
  return {
    message: `Server processed: "${message}" at ${timestamp}`,
    timestamp: Date.now()
  }
}
