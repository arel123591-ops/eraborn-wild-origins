# Security
- No API keys, tokens or secrets are stored in this repository. The QA workflow scans every push for key patterns and fails if one appears.
- The game sets a strict Content-Security-Policy at startup; scripts load only from the pinned three.js r128 CDN paths, each with a Subresource Integrity hash.
- Save data is local to the device and validated on load.
Report a problem privately to the repository owner.
