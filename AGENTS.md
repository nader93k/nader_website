# Agent Guide

Start with [README.md](README.md).

## Spec-Driven Development

Read the [specifications](spec/) before changing code. Document project-specific decisions, constraints and trade-offs before implementing them. Omit details a competent agent can reliably infer from the context or standard practice.

The repository uses the following types of specifications.

- [**Requirements**](spec/requirements.md) define what the system must deliver. Limit them to core requirements and behaviours. Keep them concise, avoid unnecessary changes, and ensure thorough human review.
- [**Design**](spec/design.md) describes how the system will meet those requirements and explains the reasoning behind design decisions. Design specifications also require human review, but the review can be less extensive than for requirements.
- [**Tests**](spec/tests.md) describe how to test each feature. You can include sample inputs and expected outputs to support test-driven development. Test specifications need only guide the agent in writing tests, so they can be less rigorous than traditional tests.
- [**Edge cases**](spec/edge_cases.md) (optional) describe how the system should behave in unusual situations or at a boundary. Include them when the expected behaviour is unclear from the requirements.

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
