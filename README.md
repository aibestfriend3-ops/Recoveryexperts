# Recovery Experts — Blockchain Forensics & Asset Tracing

Production-ready static web application for an independent blockchain forensics, cross-chain asset tracing, and expert witness practice. Built with zero framework bloat (semantic HTML5, Vanilla CSS design system, and Vanilla JavaScript).

## Key Features
- **Interactive Multi-Chain Forensic Workbench**: Explore three anonymized case exhibits (Investment Fraud, Protocol Treasury Exploit, Hidden Assets in Litigation), inspect individual on-chain hops, review subpoena-recoverable records, and preview archival court exhibits.
- **Live Wallet Watchlist & Actionability Matrix**: Interactive movement simulator and custodian attribution table distinguishing regulated exchanges/OTC desks from non-custodial routers.
- **4-Stage Interactive Methodology**: Step-by-step walkthrough from confidential intake and multi-chain demixing to custodian attribution and Rule 26-ready courtroom evidence.
- **Recovery Offer Scam Checker**: Interactive diagnostic tool helping victims identify secondary recovery scams before sending funds or credentials.
- **Guided Confidential Case Intake & Triage**: Dynamic urgency/traceability readout, seed-phrase safety guardrail, and one-click structured intake dossier copy/download (`.txt`).
- **Practice Area Deep-Dive Modals, Client Portal Preview, Live Global Office Clocks, and PGP Domain Verification**.

## Quick Customization
1. Open `app.js` and edit `FIRM_CONFIG` at the top to update firm name, intake email, verified domain, and PGP fingerprint.
2. Update office locations, team bios, or portraits in `index.html` and `assets/`.
3. Deploy directly to **GitHub Pages**, **Vercel**, **Netlify**, or **Cloudflare Pages** (no build step required).

## Local Preview
```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173`.
