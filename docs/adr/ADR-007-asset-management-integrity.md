# ADR-007: Asset Management and Integrity Verification

## Status
Accepted

## Context
The project relies on external assets (images, avatars) that are fetched and stored locally to ensure a reliable demonstration experience on GitHub Pages. We need a way to manage these assets, ensure their integrity, and avoid redundant downloads.

## Decision
Implement a comprehensive asset management system using TypeScript scripts and a manifest-based tracking approach.

1. **Manifest Tracking**: Use `asset-manifest.json` to store metadata for all managed assets, including source URL, local path, and checksums.
2. **Integrity Verification**: Generate and store SHA-256 (primary) and MD5 (fallback/quick check) checksums for every asset.
3. **Resilient Downloading**: Use Axios with retry logic (3 attempts) and configurable timeouts. Use user-agent rotation to avoid being blocked by CDNs.
4. **Health Monitoring**: Create scripts to verify local files against the manifest, checking for missing, corrupted, or orphaned files.
5. **Deduplication**: Use content-based hashing to identify and remove duplicate assets, optimizing storage.

## Consequences
- **Pros**: Improved build reliability, detection of corrupted assets, optimized storage, and clear tracking of external dependencies.
- **Cons**: Slightly more complex build pipeline; requires manual execution of download scripts when data changes.
