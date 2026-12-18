# Agent Guide

Start with [README.md](README.md).

## Spec-Driven Development

Read the [requirements](spec/requirements.md) before changing code. Document project-specific decisions, constraints and trade-offs before implementing them. Omit details a competent agent can reliably infer from the context or standard practice.

Keep only `requirements.md` in `spec/`. Limit it to core requirements and behaviours, avoid unnecessary changes and ensure thorough human review.

## Website workflow

Keep specifications short and free of personal facts. For content updates, read `cv_path` at `cv_ref` in `cv_repo` from the root `config.yaml`. Content-only changes do not require spec edits. Keep the config and private CV source out of the website repository.

## Values

Apply these principles to every change in this repository.

- **Minimalism.** Use only as much code and text as the task requires.
- **Simplicity.** Choose the simplest design that fits our setup.
- **Practicality.** Keep code and documentation concise without sacrificing quality or readability.
- **README readability.** Start every bullet point in `README.md` with the subject in bold.
- **Spec readability.** Use short bullets throughout `spec/`. Start each with a bold subject followed by an em dash, as in `- **Subject** — Short statement.`
- **Comments.** Explain what the code alone cannot convey, such as the reason for a decision, a constraint, or the meaning of a complex regular expression. If a specification already states a rule, link to it instead of repeating it in a comment.
- **Precision.** Use exact names and numbers, and make precise claims. Avoid vague wording.
- **Security.** We value software security and correct access control.
- **Rigour.** Test and verify your work before declaring it complete.
