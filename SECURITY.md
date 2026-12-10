# Security Policy & Vulnerability Disclosure
## Neoatom Biztech Solutions Private Limited

Neoatom Biztech Solutions Private Limited takes the security and integrity of our digital systems, e-commerce platform, and customer personal data very seriously. We welcome responsible security researchers and ethical hackers who help us identify and remediate vulnerabilities through coordinated vulnerability disclosure.

---

## 1. RFC 9116 Standard Security Information

Our security metadata is published in accordance with [RFC 9116](https://www.rfc-editor.org/rfc/rfc9116) at:
- **Canonical URL:** `https://neoatom.in/.well-known/security.txt`
- **Security Contact:** `mailto:security@neoatom.in`
- **Emergency Telephone:** `+91 89208 29542` (10:00 AM – 6:00 PM IST)
- **Supported Languages:** English (`en`), Hindi (`hi`)
- **Policy Document:** `https://neoatom.in/security`

---

## 2. Scope & Target Assets

### 2.1 In-Scope Targets
- Public storefront web application: `https://neoatom.in/*`
- Storefront and administrative API endpoints: `https://neoatom.in/api/*`
- WebRTC video demonstration infrastructure: `https://neoatom.in/meet/*`
- Admin management portal: `https://neoatom.in/admin/*`

### 2.2 Out-of-Scope Activities & Targets
- Denial of Service (DoS / DDoS) attacks or resource exhaustion attempts.
- Physical attacks against our offices or retail collection point at **B24, Deepali Building, Nehru Place, New Delhi**.
- Social engineering, phishing, or spear-phishing of employees, contractors, or customers.
- Attacks against third-party service providers (e.g. Razorpay payment infrastructure, LiveKit Cloud, SMS/WhatsApp gateways, DNS providers).
- Automated scanner spam that generates high-volume, low-severity noise without reproducible Proof of Concept.

---

## 3. Safe Harbor Commitment

If you conduct security research in accordance with this policy:
- We will consider your research **authorized** and will not pursue legal action against you under the **Information Technology Act, 2000** or applicable criminal codes.
- We will work collaboratively with you to understand, reproduce, and remediate the issue promptly.
- We will acknowledge your contributions publicly on our Hall of Fame (with your permission).

To remain covered by Safe Harbor, you must:
1. Make a good faith effort to avoid privacy violations, data destruction, and interruption or degradation of our services.
2. Only interact with test accounts you own or with explicit written permission from the account owner.
3. Not exfiltrate customer personal data; if sensitive PII is encountered, immediately halt testing and report the finding.
4. Provide us with a reasonable time window (minimum 90 days from report acknowledgment) to remediate the vulnerability before publicly disclosing it.

---

## 4. How to Report a Vulnerability

Please email your vulnerability report to **`security@neoatom.in`** with the subject line:
`[Vulnerability Report] <Short Summary> - <Target Endpoint>`

**Include the following details in your report:**
- Detailed steps to reproduce the vulnerability, including HTTP request/response transcripts or curl commands.
- Potential impact and Common Weakness Enumeration (CWE) classification.
- Proposed remediation steps or code patches if known.
- Your handle or preferred name for our Hall of Fame.

---

## 5. Our Response Commitments & Timelines

| Milestone | Target Response SLA |
|---|---|
| **Initial Acknowledgment** | Within 24 hours of receiving report |
| **Triage & Validation** | Within 72 hours of receiving report |
| **Status Updates** | Every 5 business days until resolution |
| **Remediation Release** | 7–30 days (dependent on severity and complexity) |
| **Coordinated Disclosure** | Joint public disclosure after remediation is deployed |

---

## 6. Hall of Fame & Acknowledgments

We express our gratitude to researchers who have helped protect our platform and customers through responsible disclosure:
- *Researchers who report valid, previously unknown vulnerabilities will be listed here after remediation.*

For questions regarding this policy, contact our Security Engineering team at `security@neoatom.in`.
