# Specification

## Summary
**Goal:** Ensure the Export feature works immediately after deployment by automatically seeding a full-project ZIP to the backend and persisting it across canister upgrades.

**Planned changes:**
- Add a deployment-time automation step to package the full project source into a ZIP and upload it to the backend by calling `addProjectZip` with `projectId = "healthkart-main"`.
- Update backend storage so uploaded project ZIP data persists across canister upgrades, keeping `getFullExportZip("healthkart-main")` working after redeploys/upgrades.
- Keep the seeding process idempotent so re-running the automation does not break or remove existing exports.

**User-visible outcome:** After a fresh deploy, users can click “Download All Files (ZIP)” on `/export` and immediately download a non-empty ZIP (without seeing an “Export is not available...” error), and the ZIP remains available after subsequent upgrades.
