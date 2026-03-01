# AI Skills — GitHub Code Review & Quality

Claude Code skills that bring AI-assisted code review into your development workflow.

## Skills

### `/review-pr`

Performs a structured code review analyzing a diff for bugs, security issues, code quality, and style.

**Usage:**

```bash
# Review your current uncommitted changes
/review-pr

# Review a specific GitHub PR by number
/review-pr 42

# Review changes relative to a branch
/review-pr main
```

**Output sections:**
- **Summary** — overall nature and quality of changes
- **Critical Issues** — must fix before merging (bugs, security)
- **Warnings** — should fix, not blocking
- **Suggestions** — nice-to-have improvements
- **Positives** — what was done well

---

## Demo

The `demo/` directory contains intentional flaws to validate the skill:

| File | Flaws |
|------|-------|
| [demo/auth.js](demo/auth.js) | SQL injection, hardcoded JWT secret, missing null check, no authorization check |
| [demo/utils.js](demo/utils.js) | Off-by-one error, unused variable, vague naming, magic numbers, deep nesting |

### Try it

```bash
# Initialize a git repo and stage the demo files
git init
git add demo/

# Run the review skill against the staged changes
/review-pr
```

The skill should catch all 9 planted issues across both files.

---

## Setup

Skills are automatically available once the `.claude/commands/` directory exists in your project.
No installation required — works with Claude Code out of the box.
