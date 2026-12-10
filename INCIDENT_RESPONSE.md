# Security Incident Response Plan (SOP)
## Neoatom Biztech Solutions Private Limited

This Standard Operating Procedure (SOP) establishes the incident management lifecycle for Neoatom Biztech Solutions Private Limited in accordance with the **Information Technology (The Indian Computer Emergency Response Team and Manner of Performing Functions and Duties) Rules, 2013**, CERT-In Directions of April 28, 2022, and Section 8(6) of the **Digital Personal Data Protection Act, 2023**.

---

## 1. Incident Classification Framework

| Severity Level | Definition | Examples | SLA to Assemble Team |
|---|---|---|---|
| **P1 - Critical** | Catastrophic impact; personal data exfiltration, database ransomware, payment compromise, or full service outage. | Database dump exfiltrated, administrative account compromised, unauthorized modification of payment gateway webhook. | Immediate (< 15 mins) |
| **P2 - High** | Major disruption; partial compromise of non-PII systems, privilege escalation attempt, persistent DDoS attack. | Repeated rate-limit bypasses, unauthorized inventory price alteration, credential stuffing attack targeting customer accounts. | < 1 hour |
| **P3 - Medium** | Limited impact; vulnerability identified with low exploitability, suspicious automated scanning, single staff laptop compromised. | High-frequency 401/403 anomalies from specific CIDR blocks, minor CSP violation spikes, unhandled exceptions leaking stack trace. | < 4 hours |
| **P4 - Low** | Informational anomaly; isolated failed logins, routine port scans on edge proxy. | Routine bot scans against `/admin`, automated vulnerability scanners probing non-existent routes. | < 24 hours |

---

## 2. Incident Response Team (IRT) Roster

| Role | Responsibility | Contact Channel |
|---|---|---|
| **Incident Commander (IC)** | Directs response, authorizes emergency shutdowns, coordinates all tracks. | Primary: `ic@neoatom.in` / +91 89208 29542 |
| **DevSecOps / Technical Lead** | Log forensics, network containment, vulnerability patching, key rotation. | Primary: `devops@neoatom.in` |
| **Data Protection / Grievance Officer** | DPDP Act assessment, breach notification to Data Protection Board & users. | Primary: `grievance@neoatom.in` |
| **Legal & Regulatory Counsel** | CERT-In statutory filings, law enforcement coordination (Delhi Cyber Cell). | Primary: `legal@neoatom.in` |
| **Customer Communications Lead** | Public status updates, customer service FAQs, direct notifications. | Primary: `support@neoatom.in` |

---

## 3. Incident Lifecycle Phases

```
┌────────────────┐     ┌───────────────┐     ┌───────────────┐
│ 1. Detection   │ ──> │ 2. Containment│ ──> │3. Eradication │
└────────────────┘     └───────────────┘     └───────────────┘
                                                     │
┌────────────────┐     ┌───────────────┐             │
│ 5. Post-Mortem │ <── │  4. Recovery  │ <───────────┘
└────────────────┘     └───────────────┘
```

### Phase 1: Detection & Triage
1. **Sources:** Nginx access logs, Docker logs, Next.js telemetry, Prisma database queries, Razorpay webhook validation failures, CSP reports.
2. **Action:**
   * Record UTC timestamp and trigger internal incident bridge (`#incident-war-room`).
   * Preserve volatile evidence (run `docker inspect`, copy raw Nginx access logs to `/var/log/forensics/`).
   * Assign Severity Level (P1–P4).

### Phase 2: Containment
1. **Short-Term Containment:**
   * **Network Isolation:** Block attacking IP/CIDR at Nginx / Cloudflare WAF:
     ```bash
     # Example Nginx deny rule
     iptables -A INPUT -s <ATTACKER_IP> -j DROP
     ```
   * **Session Invalidation:** Revoke all active admin sessions by cycling `JWT_SECRET` in `.env`:
     ```bash
     openssl rand -base64 32 > /tmp/new_jwt.key
     ```
   * **Database Protection:** If data manipulation is detected, set SQLite/Postgres to read-only mode to prevent further exfiltration or corruption.
2. **Long-Term Containment:**
   * Isolate affected application containers while keeping unaffected services operational.

### Phase 3: Eradication & Remediation
1. Identify root cause (e.g. exploited package dependency, unauthenticated route, brute-force bypass).
2. Apply code fix or configuration patch.
3. Rotate all production credentials:
   - `DATABASE_URL` credentials.
   - `JWT_SECRET` and `ENCRYPTION_SECRET`.
   - `RAZORPAY_KEY_SECRET`.
   - `LIVEKIT_API_SECRET`.
4. Rebuild Docker containers from clean Git commit tag without cache (`docker compose build --no-cache`).

### Phase 4: Recovery & Verification
1. Restore database from verified, clean snapshot taken prior to intrusion.
2. Verify system integrity (run automated test suite, verify database checksums).
3. Gradually re-enable inbound traffic while monitoring rate-limiting dashboards.
4. Verify all services are responsive (checkout, video meetings, admin panel).

### Phase 5: Post-Mortem & Continuous Improvement
1. Conduct blame-free Root Cause Analysis (RCA) meeting within 5 business days.
2. Document chronological incident timeline and lessons learned.
3. Update firewall rules, CSP directives, or automated test suites to prevent recurrence.

---

## 4. Statutory & Regulatory Notification Mandates

### 4.1 CERT-In Mandatory Reporting (6-Hour Window)
Under the **CERT-In Directions (April 2022)**, cybersecurity incidents of the following types must be reported to CERT-In **within 6 hours** of noticing:
- Targeted scanning/probing of critical networks.
- Compromise of critical systems/information.
- Unauthorized access of IT systems/data.
- Defacement of website or intrusion into website.
- Data breaches / Data leaks.
- Attacks on servers such as database, mail, and DNS.

**CERT-In Contact:**
- **Email:** `incident@cert-in.org.in`
- **Phone:** 1800-11-4949 / +91-11-22902699
- **Incident Reporting Form:** [https://www.cert-in.org.in](https://www.cert-in.org.in)

### 4.2 Data Protection Board of India (DPBI) Notice (72-Hour Window)
Under **Section 8(6) of the DPDP Act 2023**, if a breach of personal data occurs, the Data Fiduciary must notify:
1. The **Data Protection Board of India (DPBI)** in the prescribed format.
2. Every **affected Data Principal** without unreasonable delay.

**Information Required in DPBI Notice:**
- Nature and description of the breach.
- Number of affected individuals and categories of data involved.
- Probable consequences of the breach.
- Measures taken or proposed to remediate and mitigate the breach.
- Contact details of the Data Protection Officer / Grievance Officer.

---

## 5. Affected Customer Notification Template

```
Subject: Important Security Notice Regarding Your Neoatom Biztech Account

Dear [Customer Name],

We are writing to inform you of a data security incident that may have involved some of your personal information. At Neoatom Biztech Solutions Private Limited, we hold the privacy and security of your personal information with the utmost importance.

1. What Happened:
On [Date, Time IST], our security monitoring detected unauthorized access to [specify system, e.g., an archival server]. Our DevSecOps team immediately contained the incident within [X minutes], isolated the affected systems, and closed the vulnerability.

2. What Information Was Involved:
Based on our forensic analysis, the data involved may have included:
- Name and email address
- Shipping address and phone number
[Specify: Financial payment details, card numbers, and UPI PINs are NEVER stored on our servers and were NOT compromised.]

3. What We Have Done:
- Immediately revoked all active session tokens and rotated cryptographic keys.
- Reported the incident to CERT-In and the Data Protection Board of India in accordance with statutory regulations.
- Hardened access controls and initiated an independent security audit.

4. What You Should Do:
- Remain vigilant against unsolicited communications (emails, SMS, phone calls) requesting financial or credential details.
- We will NEVER ask you for your passwords, OTPs, or payment PINs over phone or email.

5. For More Information:
If you have any questions or concerns, please contact our dedicated Grievance & Privacy Team:
- Email: privacy@neoatom.in / grievance@neoatom.in
- Phone: +91 89208 29542 (10 AM to 6 PM IST)
- Grievance Portal: https://neoatom.in/policies/grievance-officer

Sincerely,
Grievance Officer
Neoatom Biztech Solutions Private Limited
B24, Deepali Building, Nehru Place, New Delhi - 110019
```
