# Working on Fan Connect

This guidance applies to human and automated contributions.

- Keep each pull request focused. Read the affected code before changing it, and preserve unrelated behavior.
- Use repository-relative paths in docs. Do not add personal details, private locations, credentials, local machine paths, or customer data.
- Prefer a small, reproducible issue report. For UI changes, name the screen and device or browser, and include public-safe before/after screenshots where useful.
- Check relative links and commands when editing docs. For app changes, run `npm run build:web` and check the affected screen when practical. In the PR, list what you actually checked and what you did not run.
- Use sample data or a test environment. Do not make live purchases, deploy, edit live catalogs, or change accounts, billing, or production settings as part of routine contribution checks.
- Ask in an issue before changing checkout, database schema, authentication, or deployment behavior. Do not add legal or licensing claims on behalf of the maintainer.
