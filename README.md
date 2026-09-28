# Cybersecurity Penetration Testing Portfolio

This repository contains a cybersecurity coursework report and a small browser-based project tracker. The [penetration-testing report](Cybersecuritypenetrationtesting.docx) documents tool demonstrations and discusses how their output could inform a security assessment in a **Southants Solutions scenario**. The report does not establish that the named organization was tested or that its systems were compromised.

## Objectives

- Demonstrate host discovery, service enumeration, traffic inspection, vulnerability research, and reporting techniques.
- Explain what each technique can reveal and how an assessor might turn observations into remediation priorities.
- Keep observed tool output separate from hypothetical risks and recommendations.

## Repository contents

| File | Purpose |
| --- | --- |
| [Cybersecuritypenetrationtesting.docx](Cybersecuritypenetrationtesting.docx) | Coursework narrative, screenshots, and references across scanning, sniffing, system security, malware analysis, vulnerability analysis, social engineering, and enumeration. |
| [index.html](index.html), [script.js](script.js), [styles.css](styles.css) | Static project tracker for entering, searching, and deleting portfolio entries. Entries are stored in the visitor's browser using `localStorage`; they are not shared project evidence. |

## Tools used or discussed

The report includes demonstrations or discussion of the following tools and resources. Inclusion here does not imply a confirmed vulnerability or successful compromise.

| Activity | Tools and resources named in the report |
| --- | --- |
| Network discovery and enumeration | Nmap, Angry IP Scanner, MegaPing, NetBIOS Enumerator, enum4linux |
| Traffic and protocol security | Wireshark, macof, Yersinia, Cain & Abel |
| Credential and system security demonstrations | Responder, L0phtCrack, Armitage, whitespace steganography, shell commands |
| File and malware inspection | Hybrid Analysis, Detect It Easy (DIE) |
| Vulnerability research and assessment | CWE, CVE, Nessus, Nikto |
| Social engineering awareness | Social-Engineer Toolkit (SET), PhishTank |

## Methodology outlined in the report

1. **Define scope:** Identify systems, permissions, rules of engagement, and safe test windows before any live testing.
2. **Discover and enumerate:** Collect host, port, service, operating-system, and account-policy observations using appropriately scoped tools.
3. **Inspect and research:** Review packet or file output and consult vulnerability references to understand potential weaknesses.
4. **Validate carefully:** Distinguish a scan result or demonstration from a verified finding; avoid claiming impact without supporting evidence.
5. **Report:** Record evidence, affected assets where known, limitations, likely impact, and practical remediation advice.

These steps summarize the report's subject areas; they are not a claim that an end-to-end assessment of a live organization was completed.

## Ethical scope and limitations

The document uses Southants Solutions as an organizational scenario and contains screenshots and examples of security tools. It does not include a written authorization, a confirmed asset inventory, or proof that Southants Solutions' production environment was assessed. Treat the techniques as educational demonstrations. Only run scans, credential tests, traffic interception, phishing simulations, or exploitation against systems you own or have explicit authorization to test, within agreed rules of engagement. Do not reuse names, credentials, or sensitive output from screenshots.

## Example observations and findings format

The report shows examples of host discovery, port and service information, a Nessus SSL-related scan display, and other tool output. These are **illustrative observations**, not verified findings about Southants Solutions. A defensible finding should include:

| Field | What to document |
| --- | --- |
| Observation | Exact output or screenshot reference, with sensitive details removed. |
| Scope | Authorized lab asset, date, tool, and relevant configuration. |
| Validation | Steps used to check whether the observation reflects a real weakness. |
| Impact | Evidence-backed consequence; state uncertainty when impact is untested. |
| Recommendation | Specific fix or follow-up verification step. |

For example, an open port observed in a scan would prompt a check of the service's purpose and exposure. **An open port alone is not a vulnerability.** No vulnerability counts, severity ratings, or remediation outcomes are asserted in this README.

## Skills demonstrated

- Selecting and interpreting network discovery and enumeration tools.
- Reading packet, file, and vulnerability scan output.
- Researching weaknesses and published vulnerabilities without equating them with confirmed exposure.
- Communicating security observations, limitations, and potential mitigations in a written report.
- Building a simple client-side portfolio tracker with HTML, CSS, JavaScript, and browser storage.

## View the project tracker locally

Run `python3 -m http.server 8000` in the repository directory, then open <http://localhost:8000>. Project entries remain in that browser's local storage.
