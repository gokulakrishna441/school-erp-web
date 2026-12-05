# Security policy

Report vulnerabilities privately to the maintainers, not in public issues.

Baseline for the whole School ERP: OWASP ASVS Level 2 (web/API), OWASP MASVS (mobile), India's DPDP Act 2023 and CERT-In directions.

In this repo:

- Never store tokens in plain storage: web uses httpOnly cookies set by the API; mobile uses `expo-secure-store`.
- Never log OTPs, tokens or personal data.
- No secrets in git (`.env*`, signing keys are ignored); CI runs gitleaks, Semgrep and `pnpm audit`; Dependabot runs weekly.
- Validation uses the shared Zod schemas, and the API validates again: the client is never trusted.
- The web app sends HSTS, frame, referrer and permissions headers (`next.config.ts`).
