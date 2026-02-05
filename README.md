# React2Shell Vulnerability Demo (CVE-2025-55182)

⚠️ **WARNING: This project contains VULNERABLE versions of React for educational purposes only!**

## About

This is an educational demonstration of CVE-2025-55182 (React2Shell), a critical remote code execution vulnerability in React Server Components.

## Vulnerability Details

- **CVE ID:** CVE-2025-55182
- **Severity:** Critical (CVSS 10.0)
- **Type:** Unauthenticated Remote Code Execution (RCE)
- **Cause:** Insecure deserialization in React Server Components Flight protocol

### Affected Versions
- React: 19.0.0, 19.1.0, 19.1.1, 19.2.0
- Next.js: ≥14.3.0-canary.77, ≥15, ≥16

### Patched Versions
- React: 19.0.1, 19.1.2, 19.2.1, 19.0.3, 19.1.4, 19.2.3+
- Next.js: Check official Next.js security advisories

## This Demo Uses

- **React:** 19.0.0 (VULNERABLE)
- **React-DOM:** 19.0.0 (VULNERABLE)
- **Next.js:** 15.1.0

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## What This Demo Shows

### React Server Components (RSC)
- Server-side rendering with React 19
- The Flight protocol for client-server communication
- Server Actions that use the vulnerable serialization mechanism

### The Vulnerability
The Flight protocol in React Server Components uses serialization/deserialization to pass data between client and server. In the vulnerable versions, this mechanism has an insecure deserialization flaw that allows:
- Arbitrary code execution on the server
- No authentication required
- Exploitable via specially crafted HTTP requests

## Learn More

- [react2shell.com](https://react2shell.com/) - Official vulnerability information
- [React Security Advisory](https://react.dev/blog/2025/12/03/critical-security-vulnerability-in-react-server-components)
- [Wiz Security Analysis](https://www.wiz.io/blog/critical-vulnerability-in-react-cve-2025-55182)

## Disclaimer

This project is for EDUCATIONAL PURPOSES ONLY. Do not:
- Deploy this to production
- Use this for malicious purposes
- Test this vulnerability on systems you don't own

Always update to patched versions in real applications!

## How to Fix

To secure your applications:

1. Update React:
```bash
npm install react@19.0.3 react-dom@19.0.3
```

2. Update Next.js to the latest patched version

3. Run security audit:
```bash
npm audit fix
```

## License

MIT - Educational use only
