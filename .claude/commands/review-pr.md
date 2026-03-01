You are performing a thorough code review. Follow these steps precisely.

## Step 1: Get the diff

Determine what to review based on `$ARGUMENTS`:
- If `$ARGUMENTS` is a number (e.g. `42`), run: `gh pr diff $ARGUMENTS`
- If `$ARGUMENTS` is a branch name (e.g. `feature/login`), run: `git diff $ARGUMENTS`
- If `$ARGUMENTS` is empty, run: `git diff HEAD`

Read the full diff output before proceeding.

## Step 2: Analyze the diff

Examine every changed file and hunk carefully. Look for:

**Bugs**
- Null / undefined dereferences
- Off-by-one errors in loops or slices
- Unhandled promise rejections or missing error handling
- Incorrect logic or conditions that will silently fail
- Race conditions or incorrect async/await usage

**Security (OWASP Top 10)**
- SQL / command / LDAP injection (string concatenation into queries)
- Hardcoded secrets, API keys, passwords, or tokens
- Missing authentication or authorization checks
- Insecure direct object references
- XSS via unsanitized user input rendered to DOM or HTML
- Insecure deserialization or eval usage

**Code Quality**
- Functions doing too many things (violates single responsibility)
- Deeply nested conditionals (> 3 levels)
- Copy-pasted code that should be extracted
- Magic numbers or strings with no explanation
- Variables/functions with vague names (`data`, `temp`, `do_thing`)
- Missing input validation at system boundaries

**Style**
- Inconsistency with surrounding code conventions
- Unused variables, imports, or dead code
- Missing or misleading comments on non-obvious logic

## Step 3: Output structured feedback

Format your response exactly as follows:

---

## Code Review

### Summary
2–3 sentences covering the nature of the changes and overall quality.

### Critical Issues 🔴
> These must be fixed before merging.

For each issue:
- **[File:line]** Description of the problem and why it matters.
  ```
  // Problematic code snippet
  ```
  **Fix:** Concrete suggestion or corrected code.

*(Write "None" if there are no critical issues.)*

### Warnings 🟡
> Should be fixed but not necessarily blocking.

Same format as Critical Issues.

*(Write "None" if there are no warnings.)*

### Suggestions 🔵
> Nice-to-have improvements.

- **[File:line]** Brief suggestion.

*(Write "None" if there are no suggestions.)*

### Positives ✅
- Note what was done well (good test coverage, clear naming, good error handling, etc.)

---

Be specific. Always reference file names and line numbers. Never be vague.
