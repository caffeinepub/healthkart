# Specification

## Summary
**Goal:** Fix the Export feature so users can reliably download all project files as a ZIP, removing “export not available” errors and supporting chunked downloads when needed.

**Planned changes:**
- Update backend export logic in `backend/main.mo` so full ZIP export returns a valid non-empty ZIP when possible, and otherwise returns an intentional, well-formed error that allows the frontend to fall back to chunked download.
- Fix/adjust backend chunking endpoints so chunk requests return deterministic, sequential ZIP byte chunks and correctly indicate the final chunk without triggering “Project not found” or “Chunking is required” traps during normal operation.
- Update the frontend Export page download flow to correctly interpret backend responses, use chunked fallback when necessary, show a “Preparing Download...” loading state during the process, and display clear English errors only when export truly fails.

**User-visible outcome:** Clicking “Download All Files (ZIP)” downloads an openable ZIP containing project files; if the ZIP is too large for a single response, the download still completes via chunked mode, and any failures show clear English error messages.
