# AI Usage

I used AI as a support tool while building and documenting this project, not as a replacement for understanding the code.

## Tools Used

- Claude was used as a mentor-style assistant to help reason about the implementation, break down methods, and keep the work moving when I wanted guidance.
- GitHub Copilot in VS Code was used for quick codebase checks whenever I missed something or needed fast confirmation about files, props, or exports.

## Where AI Helped

- Spotting the cause of runtime errors faster than manual debugging alone.
- Checking whether component props and utility exports matched the current code.
- Drafting documentation structure and wording.
- Turning formulas and app behavior into clearer written explanations.

## Where AI Was Weak

- It could suggest changes based on older or partial context, which sometimes did not match the current workspace state.
- It could miss renamed exports or recent edits if I did not re-check the live files.
- It was weaker at deciding what was actually finished versus what only looked complete on paper.

## How I Corrected It

- I verified suggestions against the current files before editing.
- I reran the build after changes to catch mismatched imports and runtime assumptions.
- I checked the actual app structure instead of relying only on generated summaries.
- I adjusted the docs to describe the real state of the codebase, including unfinished work.

## Summary

AI was useful for fast feedback and structured thinking, but I treated it as a helper. Final decisions were based on the live code, build results, and manual verification.
