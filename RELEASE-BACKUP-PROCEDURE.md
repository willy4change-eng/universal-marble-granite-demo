# Release and backup procedure

This project uses a backup-first release process. Never deploy a change directly from an unverified working tree.

## Before every upgrade

1. Confirm the current Render deployment is healthy and note its deploy ID and Git commit.
2. Run `npm run backup:release -- pre` from the project root.
3. Confirm the backup folder contains a Git bundle, source archive, checksum manifest and local JSON data snapshot.
4. Verify the backup with:
   ```sh
   find backups/releases -name SHA256SUMS -print
   # Run from the project root, substituting the newest backup's manifest:
   shasum -a 256 -c backups/releases/pre-<timestamp>/SHA256SUMS
   git bundle verify backups/releases/pre-<timestamp>/repository-history.bundle
   tar -tzf backups/releases/pre-<timestamp>/source-working-tree.tar.gz >/dev/null
   ```
5. Make the upgrade on a feature branch and open a pull request. Do not modify the last known-good release in place.

## Verification and deployment

- Require dependency audit, API tests, production build, and desktop/mobile/operations browser regression tests to pass.
- Merge only after review and passing checks. Render auto-deploys commits on `main`.
- Check Render's deployment state and health endpoint. Confirm the deployed commit matches the merged commit.
- Smoke-test the public website on desktop and mobile, including the showroom and key inquiry/booking flows.
- If a deploy fails or the live smoke test fails, stop further changes and roll back to the last known-good Render deployment/commit.

## After every successful upgrade

1. Run `npm run backup:release -- post` from the project root.
2. Verify its checksum manifest and Git bundle as above.
3. The GitHub verification workflow also creates an immutable `backup/verified-source-<commit-sha>` tag after all CI checks pass on pushes to `main`. This protects the verified source revision; it does not prove Render has finished deploying.
4. Record the Render deploy ID, deployed commit, smoke-test result and backup folder in the release log.

## What these backups do and do not cover

- The local release script backs up the working source tree, all local Git refs/history, uncommitted tracked changes, untracked-file names, and JSON files in the configured local `DATA_DIR` (or the project's `data/` directory). It excludes credentials, `.env*` files, `node_modules`, generated bundles and prior backups. Keep the backup folder private because local JSON records may contain personal information.
- GitHub's immutable backup tag protects a verified source commit. It does not contain secrets, Render environment variables, uploaded runtime files or database contents.
- **The current Render demo service is on the Free plan and its `DATA_DIR` is configured as `/tmp/universal-marble-granite-demo-data`. The service has no persistent disk attached. Data written there can disappear when the instance is replaced or restarted, and the local backup script cannot retrieve it. Do not use this demo service as durable storage for real customer records.**
- The separate production blueprint in `render.yaml` describes a paid service with a persistent disk mounted at `/var/data`; it is not the current free demo service. Moving to that paid plan or a managed database, and arranging encrypted off-host scheduled backups with tested restores, requires the owner's explicit billing/account approval. Do not silently upgrade or add paid services.
- Before accepting real customer inquiries, appointments or business records as production data, provision durable storage and an off-host backup destination, set a retention policy, and test a restore. A disk on the same hosting provider is not a substitute for an independent backup.

## Recovery

- Source: restore the Git bundle into a clean directory with `git clone <bundle> restored-project`, or check out the immutable backup tag from GitHub.
- Local JSON data: restore only the intended JSON files from the private backup's `data/` folder after reviewing the target environment and preserving its current state.
- Render data: there is no supported backup in the current Free demo configuration. Do not imply that local backups include it.
