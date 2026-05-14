# Contributing to Open Arsenal

We welcome contributions to help improve this resource for the defense community.

## Source of Truth
The **[GitLab repository](https://gitlab.com/open-arsenal)** is the authoritative source of truth for this project. While the project may be mirrored on GitHub, all development, issue tracking, and merge requests occur on [GitLab](https://gitlab.com/open-arsenal). We may not respond to GitHub pull requests or issues in a timely fashion.

## How to Contribute
1. **Fork the repository** on [GitLab](https://gitlab.com/open-arsenal).
2. **Create a feature branch** for your changes.
3. **Submit a Merge Request (MR)** to the main branch.

## Architectural Guidelines
When contributing, please respect the separation between the **Data Layer** and the **Content Layer**:

- **Data Layer (`src/data/`)**: Use this for structured information that repeats or requires specific formatting (e.g., navigation, timelines, news entries).
- **Content Layer (`src/content/`)**: Use this for long-form prose and architectural descriptions using `.mdx`.
- **UI Components (`src/components/`)**: Keep components modular and theme-aware (supporting both Dark and Light modes).

Thank you for helping build agile, interoperable mission systems.
