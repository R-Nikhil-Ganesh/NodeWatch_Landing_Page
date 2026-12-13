# Product

## What it is
NodeWatch is a digital-evidence and chain-of-custody platform for Indian Police, Forensic Science Labs (FSL) and Courts, built around Section 63 of the Bharatiya Sakshya Adhiniyam (BSA) 2023. (Internal codename in the app repo: Kaaval.)

Source of truth: `D:\Projects\SIH\app` (read-only for this work; do not modify).

## Real, built capabilities (safe to claim)
- Offline-first mobile field app: SHA-256 computed on-device at capture, encrypted local SQLite, background sync queue.
- Backend: streaming ingestion with server-side re-hash, private MinIO vault, 15-minute pre-signed previews, PostgreSQL 16, transactional outbox with exponential-backoff retries.
- Hyperledger Fabric 2.5 chaincode, 3-org consortium (PoliceMSP, FSLMSP, CourtMSP), append-only custody-event ledger.
- Web portal with four roles (Admin, Police, Forensics, Legal): evidence vault, two-step custody transfer, forensic verification (match -> VERIFIED, mismatch -> COMPROMISED + integrity alert), Section 63 certificate generation, custody timeline, audit trail.
- Court portal with local-model AI document intelligence (OCR, semantic search, cited Q&A); AI never touches evidence, hashes or custody.

## Honest status (do not overclaim)
Working product in a development environment. The live multi-org Fabric network, pilots, security audit and production packaging are NEXT, not done. No customers, revenue or user numbers exist: never invent them.

## Audience and goal (Persuade)
Primary: investors and sponsors. Secondary: police / FSL / court agencies for pilots. A visitor should understand the product in seconds and be able to fund, sponsor or pilot it.

## Brand
Navy / saffron / ashoka-green / paper palette (unchanged). Tone: sober, institutional, confident. Not hype, not cyber-neon.
