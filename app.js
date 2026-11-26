/* ==========================================================================
   RECOVERY EXPERTS — Interactive Forensic Workbench & Application Logic
   Zero external dependencies. Easily customizable via FIRM_CONFIG below.
   ========================================================================== */

(() => {
  "use strict";

  // Easy brand & contact customization point
  const FIRM_CONFIG = {
    name: "Recovery Experts",
    email: "intake@recoveryexperts.io",
    domain: "@recoveryexperts.io",
    pgpFingerprint: "9F4A 21C8 E7B0 6D31 440C  A819 3F2E 7C10 5B91 E402"
  };

  /* ========================================================================
     1. HERO INTERACTIVE MULTI-CHAIN FORENSIC WORKBENCH
     ======================================================================== */
  const FORENSIC_CASES = {
    fraud: {
      docket: "EXHIBIT B · RX-2026-041",
      status: "Subpoena Ready",
      chains: "BTC · ETH · TRON",
      summary: "Long-con investment fraud ('pig butchering') traced across 14 peel-chain hops and a cross-chain bridge to a Tier-1 centralized exchange deposit cluster.",
      hops: [
        {
          step: "01",
          entity: "Victim Origin Wallet",
          role: "Client Self-Custody",
          tagClass: "",
          address: "bc1q9x7v2m4e8a0k5p3l6t8w2r9c4n7f3k",
          amount: "4.8200 BTC",
          chain: "Bitcoin",
          txHash: "8c1e74f29a8d3c01e6b4f902d7a3c18e9b04d2f7a3",
          timestamp: "2026-08-11 14:22:09 UTC",
          leverage: "Verified client ownership via signed message & exchange withdrawal receipt",
          notes: "Initial transfer sent to fraudulent trading platform deposit address."
        },
        {
          step: "02",
          entity: "Automated Peel Chain (14 Hops)",
          role: "Obfuscation Layer",
          tagClass: "trace-hop__tag--risk",
          address: "bc1q4n8m7d3v9p1c6x2z0s5j8k4h2w9e7q",
          amount: "4.7964 BTC",
          chain: "Bitcoin",
          txHash: "3f9a1c84d20e7b56a94c118f0e2d6b47c5a1892e3b",
          timestamp: "2026-08-11 15:09:41 UTC",
          leverage: "Common-input ownership & change-output heuristics confirmed",
          notes: "Funds peeled into sub-1 BTC tranches before reconsolidating at hop 14."
        },
        {
          step: "03",
          entity: "Cross-Chain Bridge Router",
          role: "BTC → ERC-20",
          tagClass: "",
          address: "0x5c1e98b24f0c7a31d82e4410a9f6b2c0a09d",
          amount: "308,420 USDT",
          chain: "Ethereum",
          txHash: "0x91d4f28e7c0a3b51e4290c8f7d6a5b4e3c2d1f0a",
          timestamp: "2026-08-11 16:41:18 UTC",
          leverage: "On-chain lock/mint event pairing (99.9% timing + exact value match)",
          notes: "Bridged from Bitcoin to Ethereum USDT minus 0.18% protocol fee."
        },
        {
          step: "04",
          entity: "No-KYC Instant Swap Desk",
          role: "Chain Pivot",
          tagClass: "trace-hop__tag--risk",
          address: "0xa7b3c41e9d8f204b6a15e7c9d2f4a80141ce",
          amount: "306,890 USDT",
          chain: "Tron (TRC-20)",
          txHash: "74e9a2c10b8d6f53a4219c8e7b6a5d4c3f2e1a90",
          timestamp: "2026-08-11 17:04:55 UTC",
          leverage: "Order ID & liquidity-pool correlation traced into Tron settlement wallet",
          notes: "Aggregator holds minimal KYC, requiring upstream liquidity tracing."
        },
        {
          step: "05",
          entity: "Tier-1 Centralized Exchange Deposit",
          role: "Records Holder · Subpoena",
          tagClass: "trace-hop__tag--subpoena",
          actionable: true,
          address: "0x9f2a6d81c0e4b739f12a58c6d4e9b012e21b",
          amount: "306,890 USDT",
          chain: "Tron → Omnibus Hot Wallet",
          txHash: "c2a8f49d1e7b6305a94c28f1d7e6b5a4c3d2e1f8",
          timestamp: "2026-08-11 17:19:03 UTC",
          leverage: "Regulated VASP · Subpoena / Emergency Preservation Eligible",
          notes: "User-specific deposit address swept into verified exchange omnibus wallet within 4 minutes."
        }
      ],
      subpoena: {
        entity: "Regulated Tier-1 Digital Asset Exchange (Global Compliance Desk)",
        depositAddress: "0x9f2a6d81c0e4b739f12a58c6d4e9b012e21b",
        jurisdiction: "US FinCEN / EU MiCA / Singapore MAS Compliant Portal",
        preservationWindow: "Immediate 90-day preservation request dispatched via counsel",
        records: [
          "Verified Account Holder & Government KYC File",
          "Complete Deposit, Trade & Withdrawal Ledgers",
          "Login IP Addresses, Device Fingerprints & 2FA Logs",
          "Linked Fiat Bank Accounts & Wire Beneficiaries",
          "Internal Off-Chain UID Transfers & Counterparties",
          "Current Frozen Balance & Sub-Account Holdings"
        ]
      },
      report: {
        filing: "LAW ENFORCEMENT REFERRAL & CIVIL FREEZE DECLARATION",
        standard: "FRE 702 / DAUBERT READY",
        title: "Forensic Tracing of Misappropriated Digital Assets — Victim Matter RX-2026-041",
        excerpt: "Establishes an unbroken, cryptographically verifiable chain of custody from the complainant's self-custodied Bitcoin wallet across 14 peel hops, one cross-chain bridge, and an instant swap router into a user-assigned centralized exchange deposit address holding KYC records.",
        exhibits: ["Ex. A · Hash Table", "Ex. B · Visual Flow", "Ex. C · Bridge Pairing", "Ex. D · VASP Attribution", "Ex. E · Preservation Draft"]
      }
    },

    exploit: {
      docket: "EXHIBIT A · RX-2026-089",
      status: "Freeze Confirmed",
      chains: "ETH · ARB · SOL",
      summary: "Corporate treasury private-key compromise tracked in real time; emergency compliance freeze secured at an institutional OTC liquidity desk in 19 minutes.",
      hops: [
        {
          step: "01",
          entity: "Compromised Treasury Multisig",
          role: "Unauthorized Signer",
          tagClass: "trace-hop__tag--risk",
          address: "0x71c4a9e2b8f0d315c64a89e2f1b7d4c08a11",
          amount: "312.40 ETH",
          chain: "Ethereum",
          txHash: "0x44b8e2c91a7f6d53c20e19a8b7c6d5e4f3a2b1c0",
          timestamp: "2026-09-03 01:42:11 UTC",
          leverage: "Malicious delegatecall approval revoked; exploit vector isolated",
          notes: "Attacker drained hot treasury vault via compromised DevOps signing key."
        },
        {
          step: "02",
          entity: "DEX Aggregator Split",
          role: "ETH → USDC Swap",
          tagClass: "",
          address: "0x1111111254fb6c44bac0bed2854e76f90643097d",
          amount: "814,250 USDC",
          chain: "Ethereum",
          txHash: "0x8e3a1d7c5b9f204e6a8c1d3b5f7a9c0e2d4f6a8b",
          timestamp: "2026-09-03 01:44:02 UTC",
          leverage: "Issuer blacklist alert window evaluated immediately",
          notes: "Converted ETH to native USDC across 3 liquidity pools to reduce slippage."
        },
        {
          step: "03",
          entity: "L2 Bridge (Arbitrum)",
          role: "Rapid Hop",
          tagClass: "",
          address: "0x4dbd4fc535ac27206064b68ffcf827b0a60bab3f",
          amount: "814,110 USDC",
          chain: "Arbitrum One",
          txHash: "0x2b7e9d4c1a8f305e6c9b2d4a7f1e8c3b5a9d0f2e",
          timestamp: "2026-09-03 01:49:38 UTC",
          leverage: "Deterministic bridge message hash linked across L1 → L2",
          notes: "Attempted to outpace automated monitoring by bridging to Layer-2."
        },
        {
          step: "04",
          entity: "Institutional OTC Settlement Desk",
          role: "Records Holder · Frozen",
          tagClass: "trace-hop__tag--subpoena",
          actionable: true,
          address: "0x3a9d8c71e2b4f605a91c8d7e6f5a4b3c2d1e",
          amount: "814,110 USDC",
          chain: "Arbitrum → OTC Vault",
          txHash: "0x6d1f8a3c9e5b2047a1c8d9e3f5b7a2c4d6e8f0a1",
          timestamp: "2026-09-03 01:55:19 UTC",
          leverage: "24/7 Incident Desk intervened; $814K immobilized at 02:01 UTC",
          notes: "Direct compliance escalation froze settlement prior to fiat wire release."
        }
      ],
      subpoena: {
        entity: "Regulated Institutional OTC Liquidity Provider (EMEA / APAC)",
        depositAddress: "0x3a9d8c71e2b4f605a91c8d7e6f5a4b3c2d1e",
        jurisdiction: "UK FCA / Swiss FINMA Regulated Counterparty",
        preservationWindow: "Assets immobilized under emergency AML hold pending court order",
        records: [
          "Corporate KYB / Beneficial Ownership Registry",
          "OTC Trade Desk Chat Logs & Quote Tickets",
          "Designated Fiat Settlement IBAN & Beneficiary Bank",
          "Signatory Passport & Video Verification Audit",
          "Counterparty Prior Settlement History",
          "Frozen Asset Escrow Confirmation Letter"
        ]
      },
      report: {
        filing: "EMERGENCY EX-PARTE ASSET FREEZE AFFIDAVIT",
        standard: "HIGH COURT & FEDERAL ADMISSIBLE",
        title: "Incident Response & Rapid Containment Report — Protocol Treasury Compromise",
        excerpt: "Documents minute-by-minute fund flow from unauthorized treasury signing through DEX conversion and Arbitrum bridging into an identified OTC settlement wallet, supporting immediate interim proprietary injunction.",
        exhibits: ["Ex. A · Exploit Vector", "Ex. B · Live Timeline", "Ex. C · L1-L2 Proof", "Ex. D · OTC Freeze Notice"]
      }
    },

    litigation: {
      docket: "EXHIBIT C · RX-2026-114",
      status: "Filed in Court",
      chains: "BTC · ETH · SOL",
      summary: "Undisclosed digital assets uncovered during high-net-worth marital dissolution via exchange discovery reconciliation and cold-vault clustering.",
      hops: [
        {
          step: "01",
          entity: "Disclosed Domestic Exchange",
          role: "Subpoenaed Baseline",
          tagClass: "",
          address: "0x8a4c2e19f7b5d301e6a8c9f2d4b7a1e3c5f9",
          amount: "1,140,000 USDT",
          chain: "Ethereum",
          txHash: "0x1a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d",
          timestamp: "2025-11-18 19:03:44 UTC",
          leverage: "Reconciled against Respondent's bank wire & CSV export",
          notes: "Respondent claimed assets were lost in 'decentralized trading'; chain data proved otherwise."
        },
        {
          step: "02",
          entity: "Self-Custodied Cold Vault",
          role: "Undisclosed Hardware Wallet",
          tagClass: "trace-hop__tag--risk",
          address: "0xc9f1e8b3a7d50426c8e1f3a5b7d9e2c4a6f8",
          amount: "1,140,000 USDT",
          chain: "Ethereum",
          txHash: "0x5f6e7d8c9b0a1f2e3d4c5b6a7980817263544536",
          timestamp: "2025-11-18 19:14:20 UTC",
          leverage: "Gas-funding link tied directly to Respondent's ENS domain wallet",
          notes: "Dormant for 5 months after divorce petition filing date."
        },
        {
          step: "03",
          entity: "Offshore Regulated Exchange",
          role: "Records Holder · Discovery",
          tagClass: "trace-hop__tag--subpoena",
          actionable: true,
          address: "0x4e7b9a1c3d5f8026e4a9c1b3d5f7e9a2c4b6",
          amount: "420,000 USDT",
          chain: "Ethereum → Offshore Account",
          txHash: "0x9c8b7a6f5e4d3c2b1a0f9e8d7c6b5a4f3e2d1c0b",
          timestamp: "2026-04-22 09:47:12 UTC",
          leverage: "Subpoena & Letters Rogatory drafted for Petitioner's counsel",
          notes: "Partial liquidation moved off-ramp while $720K remained in cold storage."
        }
      ],
      subpoena: {
        entity: "Offshore Exchange & Hardware Custodian Discovery Package",
        depositAddress: "0x4e7b9a1c3d5f8026e4a9c1b3d5f7e9a2c4b6",
        jurisdiction: "Superior Court Family Division · Mutual Discovery Order",
        preservationWindow: "Court-ordered asset restraint & accounting directive active",
        records: [
          "Full Historical Exchange Statements & Tax Lots",
          "Gas-Funding Wallet Ownership & ENS Attribution",
          "Beneficial Account Opening Documentation",
          "Date-of-Separation Fair Market Valuation Schedule",
          "Lowest Intermediate Balance (LIBR) Co-Mingling Proof",
          "Sworn Expert Witness Declaration & Testimony"
        ]
      },
      report: {
        filing: "IN RE: DISSOLUTION OF MARRIAGE — EXPERT REPORT",
        standard: "COURT-APPOINTED / RETAINED EXPERT",
        title: "Identification, Tracing & Valuation of Undisclosed Digital Assets Held by Respondent",
        excerpt: "Reconciles domestic bank wires, subpoenaed exchange records, and on-chain gas-fee clustering to prove Respondent retained sole control of $1.14M in stablecoins omitted from sworn financial disclosures.",
        exhibits: ["Ex. A · Discovery Map", "Ex. B · Cold Vault Link", "Ex. C · ENS Proof", "Ex. D · Valuation Table", "Ex. E · Testimony CV"]
      }
    }
  };

  let wbState = {
    caseId: "fraud",
    view: "trace",
    selectedHopIndex: 4
  };

  const wbBody = document.getElementById("wb-body");
  const wbDocket = document.getElementById("wb-docket");
  const wbStatus = document.getElementById("wb-status");
  const wbChains = document.getElementById("wb-chains");

  function renderWorkbench() {
    const data = FORENSIC_CASES[wbState.caseId];
    if (!data || !wbBody) return;

    wbDocket.textContent = data.docket;
    wbStatus.textContent = data.status;
    wbChains.textContent = data.chains;

    // Ensure selected hop is within bounds
    if (wbState.selectedHopIndex >= data.hops.length) {
      wbState.selectedHopIndex = data.hops.length - 1;
    }

    if (wbState.view === "trace") {
      const selectedHop = data.hops[wbState.selectedHopIndex];
      const hopsHtml = data.hops
        .map((hop, idx) => {
          const isSelected = idx === wbState.selectedHopIndex;
          return `
            <button
              type="button"
              class="trace-hop ${isSelected ? "is-selected" : ""} ${hop.actionable ? "trace-hop--actionable" : ""}"
              data-hop-index="${idx}"
              aria-pressed="${isSelected}"
            >
              <span class="trace-hop__step">${hop.step}</span>
              <span class="trace-hop__main">
                <span class="trace-hop__row1">
                  <span class="trace-hop__entity">${hop.entity}</span>
                  <span class="trace-hop__tag ${hop.tagClass}">${hop.role}</span>
                </span>
                <span class="trace-hop__addr">${hop.address}</span>
              </span>
              <span class="trace-hop__amount">
                ${hop.amount}
                <span class="trace-hop__chain">${hop.chain}</span>
              </span>
            </button>
          `;
        })
        .join("");

      wbBody.innerHTML = `
        <div class="trace-hint">
          <span>CLICK ANY HOP TO INSPECT FORENSIC METADATA</span>
          <span>${data.hops.length} VERIFIED NODES</span>
        </div>
        <div class="trace-chain">${hopsHtml}</div>
        <div class="hop-inspector">
          <div class="hop-inspector__header">
            <span class="hop-inspector__title">Hop ${selectedHop.step} · ${selectedHop.entity}</span>
            <span class="mono" style="font-size: 0.7rem; color: var(--ink-muted);">${selectedHop.timestamp}</span>
          </div>
          <div class="hop-inspector__grid">
            <div>
              <span class="inspector-kv__k">Transaction Hash</span>
              <span class="inspector-kv__v inspector-kv__v--mono">${selectedHop.txHash}</span>
            </div>
            <div>
              <span class="inspector-kv__k">Evidentiary Leverage</span>
              <span class="inspector-kv__v">${selectedHop.leverage}</span>
            </div>
            <div style="grid-column: 1 / -1;">
              <span class="inspector-kv__k">Investigator Note</span>
              <span class="inspector-kv__v" style="color: var(--ink-secondary);">${selectedHop.notes}</span>
            </div>
          </div>
        </div>
      `;

      wbBody.querySelectorAll("[data-hop-index]").forEach((btn) => {
        btn.addEventListener("click", () => {
          wbState.selectedHopIndex = Number(btn.dataset.hopIndex);
          renderWorkbench();
        });
      });
    } else if (wbState.view === "subpoena") {
      const sub = data.subpoena;
      wbBody.innerHTML = `
        <div class="subpoena-sheet">
          <div class="subpoena-sheet__head">
            <div>
              <span class="inspector-kv__k">Records Holder Identified</span>
              <div style="font-family: var(--font-serif); font-size: 1.45rem; color: var(--ink-primary); margin-top: 0.15rem;">
                ${sub.entity}
              </div>
              <div class="mono" style="font-size: 0.73rem; color: var(--brass); margin-top: 0.25rem;">
                Deposit Target: ${sub.depositAddress}
              </div>
            </div>
            <span class="workbench__status">Actionable</span>
          </div>

          <div class="hop-inspector__grid" style="margin-bottom: 1rem;">
            <div>
              <span class="inspector-kv__k">Compliance Jurisdiction</span>
              <span class="inspector-kv__v">${sub.jurisdiction}</span>
            </div>
            <div>
              <span class="inspector-kv__k">Preservation Posture</span>
              <span class="inspector-kv__v">${sub.preservationWindow}</span>
            </div>
          </div>

          <span class="inspector-kv__k">Records Recoverable via Subpoena / Legal Process</span>
          <ul class="subpoena-list">
            ${sub.records.map((r) => `<li>${r}</li>`).join("")}
          </ul>
        </div>
      `;
    } else if (wbState.view === "report") {
      const rep = data.report;
      wbBody.innerHTML = `
        <div class="paper-exhibit">
          <div class="paper-exhibit__meta">
            <span>${rep.filing}</span>
            <span>${rep.standard}</span>
          </div>
          <h3 class="paper-exhibit__title">${rep.title}</h3>
          <p class="paper-exhibit__excerpt">${rep.excerpt}</p>
          <p class="paper-exhibit__excerpt" style="margin-bottom: 1.15rem; font-size: 0.8rem; color: var(--ink-dark-muted);">
            <strong>Methodology Verification:</strong> Every hop is independently reproduced against archival full-node RPC state and documented with exact block heights, transaction hashes, and UTC timestamps so opposing counsel or law enforcement can verify every conclusion independently.
          </p>
          <div class="paper-exhibit__tabs">
            ${rep.exhibits.map((ex) => `<span class="exhibit-pill">${ex}</span>`).join("")}
          </div>
        </div>
      `;
    }
  }

  document.querySelectorAll("[data-case-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-case-id]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      wbState.caseId = btn.dataset.caseId;
      wbState.selectedHopIndex = FORENSIC_CASES[wbState.caseId].hops.length - 1;
      renderWorkbench();
    });
  });

  document.querySelectorAll("[data-wb-view]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-wb-view]").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      wbState.view = tab.dataset.wbView;
      renderWorkbench();
    });
  });

  renderWorkbench();

  /* ========================================================================
     2. LIVE WALLET WATCHLIST MOVEMENT SIMULATOR
     ======================================================================== */
  const SIMULATED_EVENTS = [
    {
      time: "02:34 UTC",
      msg: "Dormant peel wallet split into 3 Tron sub-addresses",
      val: "114,500 USDT",
      alert: false
    },
    {
      time: "02:36 UTC",
      msg: "Bridge exit matched to verified Singapore VASP hot cluster",
      val: "114,220 USDT",
      alert: false
    },
    {
      time: "02:41 UTC",
      msg: "Compliance escalation ticket #FRZ-9914 acknowledged",
      val: "HOLD ACTIVE",
      alert: true
    }
  ];

  let simIndex = 0;
  const simBtn = document.getElementById("simulate-alert-btn");
  const monitorFeed = document.getElementById("monitor-feed");

  if (simBtn && monitorFeed) {
    simBtn.addEventListener("click", () => {
      const evt = SIMULATED_EVENTS[simIndex % SIMULATED_EVENTS.length];
      simIndex += 1;

      const row = document.createElement("div");
      row.className = `event-row ${evt.alert ? "event-row--alert" : ""}`;
      row.innerHTML = `
        <span class="event-row__time">${evt.time}</span>
        <span class="event-row__msg">${evt.msg}</span>
        <span class="event-row__val">${evt.val}</span>
      `;
      monitorFeed.prepend(row);
      while (monitorFeed.children.length > 4) {
        monitorFeed.removeChild(monitorFeed.lastElementChild);
      }
    });
  }

  /* ========================================================================
     3. INTERACTIVE 4-STAGE METHOD VIEWER ("How a Case Runs")
     ======================================================================== */
  const METHOD_STAGES = [
    {
      tag: "STAGE 01 · INTAKE DOSSIER",
      badge: "Reply < 1 Business Day",
      html: `
        <div class="matter-meta-grid">
          <div>
            <span class="inspector-kv__k">Initial Hash Submitted</span>
            <span class="inspector-kv__v inspector-kv__v--mono">8c1e74f2·····9b04d2f7a3</span>
          </div>
          <div>
            <span class="inspector-kv__k">Ledger &amp; Exposure</span>
            <span class="inspector-kv__v inspector-kv__v--mono">Bitcoin · 4.8200 BTC</span>
          </div>
          <div>
            <span class="inspector-kv__k">Viability Assessment</span>
            <span class="inspector-kv__v" style="color: var(--emerald);">High · Regulated Off-Ramp Reachable</span>
          </div>
          <div>
            <span class="inspector-kv__k">Proposed Fee Structure</span>
            <span class="inspector-kv__v">Fixed Scope Cap · Zero Hidden Contingencies</span>
          </div>
        </div>
        <p style="font-size: 0.88rem; color: var(--ink-secondary); line-height: 1.65; margin: 0 0 1.25rem;">
          Before you spend a dollar, an investigator inspects your sample hashes on-chain and tells you candidly whether funds are still traceable, whether a custodian is reachable, and whether forensic work makes economic sense.
        </p>
        <div class="triage-preview" style="margin-top: 0;">
          <div>
            <div class="triage-score__label">Conflict &amp; NDA Clearance</div>
            <div class="triage-score__val">Completed Prior to Full Data Transfer</div>
          </div>
          <a href="#open-case" class="btn btn--brass btn--sm">Start Intake &rarr;</a>
        </div>
      `
    },
    {
      tag: "STAGE 02 · MULTI-CHAIN TRACING",
      badge: "45+ Chains & Bridges",
      html: `
        <div class="trace-hint">
          <span>HEURISTIC &amp; ACCOUNTING VERIFICATION</span>
          <span>LIBR / FIFO COMPLIANT</span>
        </div>
        <div class="event-feed" style="margin-bottom: 1.15rem;">
          <div class="event-row">
            <span class="event-row__time">UTXO</span>
            <span class="event-row__msg">Peel chain &amp; change-output clustering across 14 hops</span>
            <span class="event-row__val">VERIFIED</span>
          </div>
          <div class="event-row">
            <span class="event-row__time">BRIDGE</span>
            <span class="event-row__msg">Cross-chain mint/burn amount &amp; block-window pairing</span>
            <span class="event-row__val">99.9% MATCH</span>
          </div>
          <div class="event-row event-row--alert">
            <span class="event-row__time">DEFI</span>
            <span class="event-row__msg">Router swap &amp; co-mingled pool isolation via LIBR</span>
            <span class="event-row__val">REPRODUCIBLE</span>
          </div>
        </div>
        <p style="font-size: 0.87rem; color: var(--ink-secondary); line-height: 1.6; margin: 0;">
          We never rely blindly on a single analytics vendor's proprietary label. Every attribution link is verified against raw blockchain data and documented for independent replication.
        </p>
      `
    },
    {
      tag: "STAGE 03 · CUSTODIAN ATTRIBUTION",
      badge: "Subpoena & Freeze",
      html: `
        <table class="data-table" style="margin-bottom: 1.15rem;">
          <thead>
            <tr>
              <th>Endpoint</th>
              <th>Records Held</th>
              <th>Action Path</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Tier-1 Exchange</td>
              <td><span class="badge-record">KYC · IP · Bank</span></td>
              <td class="mono">Freeze + Subpoena</td>
            </tr>
            <tr>
              <td>OTC Broker</td>
              <td><span class="badge-record">KYB · Wire File</span></td>
              <td class="mono">Civil Discovery</td>
            </tr>
            <tr>
              <td>Stablecoin Issuer</td>
              <td><span class="badge-record">Contract Freeze</span></td>
              <td class="mono">Law Enforcement</td>
            </tr>
          </tbody>
        </table>
        <p style="font-size: 0.87rem; color: var(--ink-secondary); line-height: 1.6; margin: 0;">
          We identify the exact corporate entity, legal service address, and specific deposit timestamps so subpoenas and emergency preservation letters land without procedural rejection.
        </p>
      `
    },
    {
      tag: "STAGE 04 · ADMISSIBLE EVIDENCE",
      badge: "Courtroom Ready",
      html: `
        <div class="paper-exhibit">
          <div class="paper-exhibit__meta">
            <span>FORENSIC REPORT &amp; EXPERT DECLARATION</span>
            <span>CHAIN OF CUSTODY SEALED</span>
          </div>
          <h3 class="paper-exhibit__title">Built to survive hostile cross-examination.</h3>
          <p class="paper-exhibit__excerpt">
            Judges, juries, and prosecutors do not speak hex strings. Our reports translate intricate cross-chain mechanics into clear, verifiable narrative exhibits backed by complete cryptographic appendices.
          </p>
          <div class="paper-exhibit__tabs">
            <span class="exhibit-pill">Executive Summary</span>
            <span class="exhibit-pill">Visual Flow Diagrams</span>
            <span class="exhibit-pill">Full TX Hash Ledger</span>
            <span class="exhibit-pill">Expert CV &amp; Testimony</span>
          </div>
        </div>
      `
    }
  ];

  const methodStage = document.getElementById("method-stage");
  const methodBtns = document.querySelectorAll("[data-method-step]");

  function renderMethodStage(index) {
    const stage = METHOD_STAGES[index];
    if (!stage || !methodStage) return;

    methodStage.innerHTML = `
      <div class="dossier-panel__head">
        <span class="dossier-panel__label">${stage.tag}</span>
        <span class="workbench__status">${stage.badge}</span>
      </div>
      <div class="dossier-panel__body">${stage.html}</div>
    `;
  }

  methodBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.methodStep);
      methodBtns.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderMethodStage(idx);
    });
  });

  renderMethodStage(0);

  /* ========================================================================
     4. INTERACTIVE "CHECK A RECOVERY OFFER" SCAM DETECTOR
     ======================================================================== */
  const scamFlagsContainer = document.getElementById("scam-flags");
  const verdictFill = document.getElementById("verdict-fill");
  const verdictTitle = document.getElementById("verdict-title");
  const verdictCopy = document.getElementById("verdict-copy");
  const resetScamBtn = document.getElementById("reset-scam-check");

  function updateScamVerdict() {
    if (!scamFlagsContainer) return;
    const boxes = Array.from(scamFlagsContainer.querySelectorAll('input[type="checkbox"]'));
    let score = 0;
    let checkedCount = 0;

    boxes.forEach((box) => {
      const label = box.closest(".flag-item");
      if (box.checked) {
        score += Number(box.value);
        checkedCount += 1;
        label.classList.add("is-checked");
      } else {
        label.classList.remove("is-checked");
      }
    });

    const capped = Math.min(score, 100);
    verdictFill.style.width = `${capped}%`;

    if (checkedCount === 0) {
      verdictFill.style.background = "var(--emerald)";
      verdictTitle.textContent = "Select any warning signs";
      verdictTitle.style.color = "var(--ink-primary)";
      verdictCopy.textContent =
        "Check the items on the left that match messages, emails, or contracts you have received. We will evaluate the fraud likelihood and tell you what to do next.";
    } else if (capped < 40) {
      verdictFill.style.background = "var(--amber)";
      verdictTitle.textContent = "Elevated Risk — Verify Before Engaging";
      verdictTitle.style.color = "var(--amber)";
      verdictCopy.textContent =
        "At least one major red flag is present. Do not send funds, documents, or crypto until you verify the firm's legal registration, corporate email domain, and independent court record.";
    } else {
      verdictFill.style.background = "var(--crimson)";
      verdictTitle.textContent = "High Probability of Secondary Recovery Scam";
      verdictTitle.style.color = "var(--crimson)";
      verdictCopy.textContent =
        "Stop all contact immediately. Do not pay any 'gas', 'tax', or 'unlock' fee, and never grant remote desktop access or share recovery phrases. Preserve all chat logs and wallet addresses for law enforcement.";
    }
  }

  if (scamFlagsContainer) {
    scamFlagsContainer.addEventListener("change", updateScamVerdict);
  }
  if (resetScamBtn) {
    resetScamBtn.addEventListener("click", () => {
      scamFlagsContainer.querySelectorAll('input[type="checkbox"]').forEach((b) => {
        b.checked = false;
      });
      updateScamVerdict();
    });
  }

  /* ========================================================================
     5. GUIDED CONFIDENTIAL CASE INTAKE & TRACEABILITY TRIAGE
     ======================================================================== */
  const intakeForm = document.getElementById("case-intake-form");
  const intakeConfirmation = document.getElementById("intake-confirmation");
  const triageLabel = document.getElementById("triage-label");
  const triageNote = document.getElementById("triage-note");
  let selectedIntakeType = "individual";

  document.querySelectorAll("[data-intake-type]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-intake-type]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      selectedIntakeType = btn.dataset.intakeType;
      updateTriage();
    });
  });

  // Preset buttons elsewhere on page
  document.querySelectorAll("[data-preset-type]").forEach((link) => {
    link.addEventListener("click", () => {
      const preset = link.dataset.presetType;
      const targetBtn = document.querySelector(`[data-intake-type="${preset}"]`);
      if (targetBtn) targetBtn.click();
    });
  });

  function updateTriage() {
    if (!intakeForm || !triageLabel || !triageNote) return;
    const timing = document.getElementById("intake-timing").value;
    const amount = document.getElementById("intake-amount").value;
    const hashVal = document.getElementById("intake-hash").value.trim();

    // Seed-phrase safety guardrail
    const wordCount = hashVal.split(/\s+/).filter(Boolean).length;
    if (wordCount >= 11) {
      triageLabel.textContent = "Security Warning: Never enter a seed phrase";
      triageLabel.style.color = "var(--crimson)";
      triageNote.textContent = "Clear the field and enter only a public TX hash or wallet address.";
      return;
    }

    if (timing === "live") {
      triageLabel.textContent = "Urgent Escalation · Rapid Incident Desk";
      triageLabel.style.color = "var(--brass)";
      triageNote.textContent = "Active movement (<48h) prioritized for immediate exchange freeze triage";
    } else if (selectedIntakeType === "counsel" || selectedIntakeType === "agency") {
      triageLabel.textContent = "Priority Institutional Intake · Same-Day Review";
      triageLabel.style.color = "var(--emerald)";
      triageNote.textContent = "Direct assignment to Principal Expert Witness / Liaison Lead";
    } else if (amount === "over-2m" || amount === "500k-2m") {
      triageLabel.textContent = "High-Value Complex Matter · Principal Review";
      triageLabel.style.color = "var(--emerald)";
      triageNote.textContent = hashVal ? "Sample hash ready for pre-call on-chain screening" : "Add a sample TX hash for faster viability review";
    } else {
      triageLabel.textContent = "Standard Forensic Review · Within 1 Business Day";
      triageLabel.style.color = "var(--emerald)";
      triageNote.textContent = hashVal ? "Sample hash included for preliminary screening" : "Public ledger tracing + proportionate scoping";
    }
  }

  if (intakeForm) {
    ["change", "input"].forEach((ev) => intakeForm.addEventListener(ev, updateTriage));
    updateTriage();

    intakeForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("intake-name").value.trim();
      const email = document.getElementById("intake-email").value.trim();
      const summary = document.getElementById("intake-summary").value.trim();

      if (!name || !email || !summary) {
        alert("Please complete your name, direct email, and brief matter summary before generating the intake dossier.");
        return;
      }

      const chain = document.getElementById("intake-chain").value;
      const amount = document.getElementById("intake-amount").selectedOptions[0].textContent;
      const timing = document.getElementById("intake-timing").selectedOptions[0].textContent;
      const jurisdiction = document.getElementById("intake-jurisdiction").value.trim() || "Not specified";
      const hash = document.getElementById("intake-hash").value.trim() || "Pending submission";
      const refNum = `RX-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const briefText = [
        `CONFIDENTIAL FORENSIC INTAKE DOSSIER — ${FIRM_CONFIG.name.toUpperCase()}`,
        `====================================================================`,
        `Docket Reference : ${refNum}`,
        `Timestamp (UTC)  : ${new Date().toISOString()}`,
        `Client Category  : ${selectedIntakeType.toUpperCase()}`,
        `Contact Name     : ${name}`,
        `Direct Email     : ${email}`,
        `Jurisdiction     : ${jurisdiction}`,
        `Primary Ledger   : ${chain}`,
        `Value at Stake   : ${amount}`,
        `Incident Window  : ${timing}`,
        `Sample Hash/Addr : ${hash}`,
        `--------------------------------------------------------------------`,
        `MATTER SUMMARY:`,
        summary,
        `--------------------------------------------------------------------`,
        `Dispatch Target  : ${FIRM_CONFIG.email}`,
        `Notice           : Do not include private keys or recovery seed phrases.`
      ].join("\n");

      document.getElementById("conf-ref").textContent = refNum;
      document.getElementById("conf-brief").textContent = briefText;
      intakeForm.style.display = "none";
      intakeConfirmation.classList.add("is-visible");

      // Bind copy & download actions
      const copyBtn = document.getElementById("copy-brief-btn");
      copyBtn.onclick = async () => {
        try {
          await navigator.clipboard.writeText(briefText);
          copyBtn.textContent = "Copied to Clipboard";
          setTimeout(() => (copyBtn.textContent = "Copy Dossier"), 2200);
        } catch {
          copyBtn.textContent = "Select & Copy Above";
        }
      };

      const dlBtn = document.getElementById("download-brief-btn");
      dlBtn.onclick = () => {
        const blob = new Blob([briefText], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${refNum}-intake-dossier.txt`;
        a.click();
        URL.revokeObjectURL(url);
      };
    });
  }

  const newIntakeBtn = document.getElementById("new-intake-btn");
  if (newIntakeBtn) {
    newIntakeBtn.addEventListener("click", () => {
      intakeConfirmation.classList.remove("is-visible");
      intakeForm.style.display = "block";
    });
  }

  /* ========================================================================
     6. UNIVERSAL MODAL SYSTEM (Practice Dossiers, Client Portal, PGP Key)
     ======================================================================== */
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  const PRACTICE_DOSSIERS = {
    investigations: {
      eyebrow: "Practice · Individuals & Victims",
      title: "Cryptocurrency Fraud & Theft Investigations",
      preset: "individual",
      lead: "Measured, honest blockchain forensics for victims of investment fraud, wallet drains, SIM swaps, business email compromise, and inheritance disputes.",
      deliverables: [
        "Preliminary on-chain viability & traceability assessment before paid work",
        "Complete multi-chain tracing report with visual flow exhibits",
        "Identification of regulated exchanges, OTC desks, and preservation targets",
        "Law-enforcement referral package formatted for FBI IC3, local police, or overseas units",
        "Ongoing automated watchlist monitoring for dormant perpetrator addresses"
      ],
      note: "We size every investigation proportionately to the loss and tell you clearly when tracing is unlikely to reach an actionable custodian."
    },
    "expert-witness": {
      eyebrow: "Practice · Law Firms & Litigants",
      title: "Expert Witness & Litigation Forensics",
      preset: "counsel",
      lead: "End-to-end digital-asset evidentiary support across civil fraud, high-net-worth divorce, insolvency/bankruptcy, estate tracing, and white-collar defense.",
      deliverables: [
        "Targeted discovery requests, subpoena schedules, and interrogatory drafting",
        "Exchange ledger & bank wire reconciliation using FIFO / LIBR accounting",
        "Rule 26(a)(2)(B) and international court-compliant expert reports",
        "Rebuttal audits of opposing experts' flawed or black-box tracing reports",
        "Deposition, arbitration, and trial testimony by experienced testifying principals"
      ],
      note: "Available for counsel-privileged retention under strict NDA across US, UK, EU, Cayman, BVI, and Singapore jurisdictions."
    },
    business: {
      eyebrow: "Practice · Exchanges, Funds & Protocols",
      title: "Corporate Incident Response & Diligence",
      preset: "enterprise",
      lead: "Rapid containment and institutional diligence for digital-asset companies, DeFi protocols, family offices, and private banks.",
      deliverables: [
        "24/7 war-room tracing during active exploits, ransomware, or insider theft",
        "Direct exchange compliance liaison and emergency asset freeze coordination",
        "Independent Source of Funds (SoF) and Source of Wealth (SoW) provenance audits",
        "Pre-transaction AML/sanctions exposure reviews for M&A and OTC desks",
        "Post-incident root-cause reconstruction for insurers and regulators"
      ],
      note: "Retainer agreements available for protocols and custodians requiring guaranteed sub-30-minute incident activation."
    },
    "public-sector": {
      eyebrow: "Practice · Law Enforcement & Regulators",
      title: "Public Sector Case Support & Training",
      preset: "agency",
      lead: "Specialized cross-chain tracing surge capacity and practical investigator training taught by former federal agents and intelligence analysts.",
      deliverables: [
        "Complex DeFi, bridge, and mixer tracing support for active criminal dockets",
        "Affidavit-ready attribution exhibits and seizure preparation workflows",
        "Custom agency workshops on multi-chain investigations and courtroom defense",
        "Vendor-neutral verification across multiple blockchain intelligence platforms"
      ],
      note: "Dedicated agency intake channel with PGP-encrypted evidence exchange."
    }
  };

  function openModal({ eyebrow, title, html }) {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) closeModal();
  });

  // Practice triggers
  document.querySelectorAll("[data-open-practice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.openPractice;
      const p = PRACTICE_DOSSIERS[key];
      if (!p) return;

      openModal({
        eyebrow: p.eyebrow,
        title: p.title,
        html: `
          <p class="lead" style="font-size: 0.98rem; margin-bottom: 1.5rem;">${p.lead}</p>
          <span class="inspector-kv__k" style="margin-bottom: 0.65rem;">Core Deliverables &amp; Standards</span>
          <ul class="subpoena-list" style="grid-template-columns: 1fr; margin-bottom: 1.5rem;">
            ${p.deliverables.map((d) => `<li>${d}</li>`).join("")}
          </ul>
          <div class="honesty-callout" style="margin: 0 0 1.5rem;">${p.note}</div>
          <div style="display: flex; gap: 0.75rem; flex-wrap: wrap;">
            <a href="#open-case" class="btn btn--brass" id="modal-start-case">Open a Case in This Practice</a>
            <button type="button" class="btn btn--ghost" id="modal-dismiss-btn">Close</button>
          </div>
        `
      });

      document.getElementById("modal-start-case").addEventListener("click", () => {
        const targetBtn = document.querySelector(`[data-intake-type="${p.preset}"]`);
        if (targetBtn) targetBtn.click();
        closeModal();
      });
      document.getElementById("modal-dismiss-btn").addEventListener("click", closeModal);
    });
  });

  // Client Portal Preview Modal
  function openPortalModal() {
    openModal({
      eyebrow: "Encrypted Matter Workspace",
      title: "Client & Counsel Portal",
      html: `
        <p style="font-size: 0.92rem; color: var(--ink-secondary); margin: 0 0 1.25rem; line-height: 1.6;">
          Retained clients, outside counsel, and agency liaisons receive encrypted portal credentials for live trace updates, exchange preservation receipts, and signed court exhibit downloads.
        </p>

        <div class="matter-meta-grid" style="margin-bottom: 1.25rem;">
          <div>
            <span class="inspector-kv__k">Illustrative Active Matter</span>
            <span class="inspector-kv__v inspector-kv__v--mono">RX-2026-0194 · Active Discovery</span>
          </div>
          <div>
            <span class="inspector-kv__k">Chain-of-Custody Seal</span>
            <span class="inspector-kv__v" style="color: var(--emerald);">SHA-256 Verified · 14 Exhibits</span>
          </div>
        </div>

        <form id="portal-login-form" style="display: grid; gap: 0.9rem;">
          <div class="form-field">
            <label for="portal-docket">Matter Docket ID</label>
            <input type="text" id="portal-docket" class="mono" placeholder="e.g., RX-2026-0194" required />
          </div>
          <div class="form-field">
            <label for="portal-email">Authorized Counsel / Client Email</label>
            <input type="email" id="portal-email" placeholder="counsel@lawfirm.com" required />
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; flex-wrap: wrap; margin-top: 0.35rem;">
            <span class="mono" style="font-size: 0.72rem; color: var(--ink-muted);">Hardware key / 2FA required upon access</span>
            <button type="submit" class="btn btn--brass">Request One-Time Login Link</button>
          </div>
          <div id="portal-feedback" style="font-size: 0.85rem; color: var(--emerald); display: none;"></div>
        </form>
      `
    });

    const form = document.getElementById("portal-login-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fb = document.getElementById("portal-feedback");
      fb.style.display = "block";
      fb.textContent =
        "If that docket ID and authorized email match an active engagement, an encrypted single-use login link has been dispatched.";
    });
  }

  ["open-portal-btn", "mobile-portal-btn", "footer-portal-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openPortalModal);
  });

  // PGP Verification Modal
  function openPgpModal() {
    openModal({
      eyebrow: "Cryptographic Verification",
      title: "Verified Domains & PGP Key",
      html: `
        <p style="font-size: 0.92rem; color: var(--ink-secondary); margin: 0 0 1.15rem; line-height: 1.6;">
          To protect victims and counsel from impersonation scams, verify that all correspondence originates strictly from <strong>${FIRM_CONFIG.domain}</strong>. For sensitive law-enforcement referrals or whistleblowers, encrypt attachments using our intake PGP key below.
        </p>
        <div class="hop-inspector" style="margin-top: 0; margin-bottom: 1.25rem;">
          <span class="inspector-kv__k">Official Intake Key Fingerprint</span>
          <div class="mono" style="font-size: 0.82rem; color: var(--brass); margin-top: 0.35rem; word-break: break-all;">
            ${FIRM_CONFIG.pgpFingerprint}
          </div>
          <div class="mono" style="font-size: 0.72rem; color: var(--ink-muted); margin-top: 0.5rem;">
            UID: Recovery Experts Intake Desk &lt;${FIRM_CONFIG.email}&gt; · RSA-4096
          </div>
        </div>
        <button type="button" class="btn btn--secondary btn--sm" id="copy-pgp-fp">Copy Fingerprint</button>
      `
    });

    const copyFp = document.getElementById("copy-pgp-fp");
    copyFp.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(FIRM_CONFIG.pgpFingerprint);
        copyFp.textContent = "Fingerprint Copied";
      } catch {
        copyFp.textContent = "Copied";
      }
    });
  }

  ["open-pgp-top", "footer-pgp-btn", "footer-verify-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", openPgpModal);
  });

  /* ========================================================================
     7. MOBILE NAVIGATION & SCROLL REVEAL
     ======================================================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const open = mobileNav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    mobileNav.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Live Global Command Desk Clocks
  function updateGlobalClocks() {
    const now = new Date();
    const utcEl = document.getElementById("utc-clock");
    if (utcEl) {
      utcEl.textContent = `UTC ${now.toISOString().slice(11, 16)}`;
    }
    document.querySelectorAll(".desk-card[data-tz]").forEach((card) => {
      const tz = card.dataset.tz;
      const timeEl = card.querySelector(".desk-card__time");
      if (!timeEl) return;
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false
        }).format(now);
        const hour = Number(formatted.split(":")[0]);
        const active = hour >= 8 && hour < 19;
        timeEl.textContent = `${formatted} · ${active ? "DESK OPEN" : "24/7 ON-CALL"}`;
      } catch {
        timeEl.textContent = "24/7 ACTIVE";
      }
    });
  }
  updateGlobalClocks();
  setInterval(updateGlobalClocks, 30000);
})();
