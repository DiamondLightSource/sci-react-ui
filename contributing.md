# Contributing to sci-react-ui

Thanks for your interest in contributing! We’re working together to build high‑quality, accessible, and consistent React components for scientific UIs. We encourage early discussion and aim to keep a high bar for quality, reliability, and accessibility. Wherever possible, we prefer using existing MUI components instead of building custom ones.

**TLDR**
- Start with a GitHub issue.
- Wait for the issue to be accepted by a maintainer before opening a PR.
- Be clear about *what* you are changing and *why*.

---

## Core Principles

- **Discussion before code**: agree on approach early.
- **Quality matters**: accessibility, tests, and docs are expected.
- **Clarity**: explain purpose, behaviour, and interfaces plainly.
- **Stability**: changes should be predictable for consumers.
- **Reuse over reinvention**: prefer MUI components and patterns over custom implementations.

---

## Contribution Flow

1. **Open a GitHub Issue**
   - Ideally, open an issue before writing any code.
   - Describe the change or addition.
   - Explain *why* it is needed.
   - Describe expected behaviour and appearance.

2. **Maintainer Review**
   - A maintainer reviews the issue.
   - If accepted, it will be labeled `accepted`.

3. **Open a Pull Request**
   - Only after the issue is accepted.
   - The PR must address the accepted issue.
   - Include appropriate tests, stories, docs, and a changelog entry where relevant.

4. **Approval and Merge**
   - Once approved and CI passes, the PR can be merged.

---

## Issues

Issues are required for **all contributions**.

We provide GitHub issue templates to help structure discussion:

- [Change Proposal](.github/ISSUE_TEMPLATE/change-proposal.md) for proposing changes, enhancements, or new components
- [Bug Report](.github/ISSUE_TEMPLATE/bug-report.md) for reporting bugs or unexpected behaviour

Using a template is recommended but not required.

### Bug Reports

Include:
- What is broken
- Expected vs actual behaviour
- Steps to reproduce
- Environment details (browser, OS, version if relevant)

### Updating an Existing Component

Include:
- **Why** the change is needed (bug fix, improvement, behaviour change)
- Any **API or interface changes**
- Potential impact on existing usage

### New Components

Include:
- **Purpose**: the problem the component solves
- **Why it belongs in this library**
- A clear description of the **interface**
- Any accessibility considerations

Designs or sketches are welcome if they help with explanation.

### Other Changes (Documentation, Tooling, Chores)

For changes that do **not** affect component behaviour or APIs (for example documentation updates, tooling, or CI improvements):

- Open a GitHub issue describing the change and motivation.
- A maintainer must still accept the issue before a PR is opened.
- Keep PRs small and focused.
- Tests and changelog entries are not required unless behaviour is affected.

---

## Pull Requests

### Requirements

- Reference the accepted issue.
- Clearly describe the change and its motivation, including any API or behaviour differences.
- Add or update tests where behaviour changes.
- Maintain accessibility and keyboard support.

Expected in PRs:
- Unit and accessibility tests
- Storybook stories (states and variants)
- Documentation updates
- Changelog entry
- Screenshots for UI changes

No commented‑out code or TODOs.

### Review & Merging

- CI must pass.
- Maintainer approval is required.
- All review comments must be resolved.

---

## Design & Accessibility

- Use semantic HTML and ARIA where appropriate.
- Follow existing accessibility and interaction patterns.
- Avoid unnecessary complexity or abstraction.
- Support `className` and `style` passthrough.
- Keep modules small and tree‑shakable.
- Use British English

---

## Storybook
Each component should include:
   - `<component-name>.stories.tsx` with example controls
   - Stories covering common states and edge cases (e.g. default, disabled, focus, error, loading). 

---

## Writing the Docs

How to write and maintain the pages in [`docs/`](docs/index.md). They ship inside the npm package, so people and coding assistants in apps that use SciReactUI read them for the version they have installed. Use this section when you add or change a docs page.

- **One topic per file.** Name the file after its topic, like `foundation/icons.md` or `helpers/auth.md`, so a reader can choose the right one from the name alone. Put it in the folder for its kind: `foundation/`, `components/`, `accessibility/`, `helpers/` or `theme/`.
- **Say when to read it.** List every page in [`docs/index.md`](docs/index.md), with one line on when to read it. A reader starts there and opens only the pages the task needs.
- **Keep the index an index.** [`docs/index.md`](docs/index.md) is only the list of pages, because every reader loads it. [`docs/overview.md`](docs/overview.md) is a short introduction: the principles, where to go for each kind of task, and the checklist before you ship. It points to other pages instead of repeating them. Split another page when it covers two topics, not when it gets long.
- **Write rules, not history.** Say what to do and why, in short bullets. Leave out how a rule came about and what was tried first. Changes over time go in `changelog.md`. Saying where things are heading is fine, as long as it says what to do now. For example, [Icons](docs/foundation/icons.md) says Material Icons may remain in existing screens during the transition, and new work should use Lucide.
- **Point to the code, don't copy it.** Name the component, prop or token, such as `SidebarNav`, `topSpacing` or `--ds-on-surface`, instead of pasting its source. Keep code to short usage examples. Import only from `@diamondlightsource/sci-react-ui` and its peer dependencies, such as MUI, `lucide-react` and React, because an app may not have anything else.
- **Don't repeat yourself.** Each rule lives in one page, and other pages link to it. The one exception is the checklist in the overview, where each item restates a rule in a line and links to it. If the two disagree, the topic page is right, so fix the checklist. Several pages also exist as Storybook pages, in `src/storybook/` and, for the button, text field and table guidance, in `src/components/MUI/`. When you change one, change the other in the same pull request, so the two never disagree.
- **Mark what doesn't exist yet.** Write a planned component as "(once available)", the way [Layout patterns](docs/layout-patterns.md) treats `SubNav` and `ContextPanel`, and say what to use until then. Never document it as if it ships: a reader, or an assistant, will try to import it.
- **Check props tables against the source.** Take each prop's type and default from the component's props type, not from memory or the stories.
- **Keep them current.** When a component's props, stories or peer dependencies change, update its page in the same pull request. The "From the stories" notes follow the story descriptions in Storybook.
- **Keep working notes apart.** Drafts, ideas and session notes don't go in `docs/`. Everything in it ships in the package and is read as guidance.
- **Match the existing pages.** Use British spelling, plain words and short sentences.
- **Link between pages with relative paths,** such as `[Icons](foundation/icons.md)`. When Storybook renders a page from `docs/`, these links open the matching Storybook page, or the page on GitHub if there is none. To point them at a new Storybook page, add the page to `PAGE_TITLES` in `.storybook/DocsMarkdown.tsx`.
- **Keep headings stable.** Other pages link to headings by anchor, such as `components/navigation.md#sidebarnav`. When you rename a heading, search `docs/` for its old anchor and update the links.
- **Draw diagrams in `text` code blocks.** When Storybook renders a page from `docs/`, it only gives monospace alignment to blocks fenced as `text`, so an ASCII diagram in any other block breaks there.
- **Format with Prettier.** Lint skips Markdown, so run `pnpm dlx prettier@3 --write docs` yourself. For a snippet that isn't complete code, put `<!-- prettier-ignore -->` above it so Prettier leaves it as written.

---

## API & Breaking Changes

- Prefer additive changes.
- Breaking or user‑visible changes must be clearly stated in:
  - The issue
  - The PR description
- Migration notes are appreciated when relevant.
- For breaking changes:
  - Label `breaking-change`
  - Provide migration notes
  - Update changelog

---

## Versioning & Changelog

- **SemVer**: `MAJOR.MINOR.PATCH`.
- Maintain `CHANGELOG.md` (Keep-a-Changelog style).
- Each PR that changes behavior should add a changelog entry under **Unreleased**:
  - Added / Changed / Deprecated / Removed / Fixed / Security
- Releases promote **Unreleased** to a dated version section.

### Pre-releases

We publish **pre‑release versions** as `x.y.z-rc.n` for testing and to gather feedback before a stable release:

- **Release candidate (`x.y.z-rc.n`)**
  - Early, incomplete, or experimental features
  - APIs and behaviour may change without notice
  - Intended for early adopters and testing
  - Not recommended for production use

Pre‑release versions do not require the same stability guarantees as stable releases, and changes between pre‑releases may be breaking.

---

## Code Style & Tooling

- TypeScript strict mode
- ESLint and Prettier
- Conventional commits (`feat(Button): add aria-expanded`)
- Co‑locate tests and stories
- Do not add unnecessary dependencies
- Branch naming: `initials/short-description`

---

## AI‑Assisted Contributions

AI may assist, but contributors are responsible for correctness.

- Understand every line submitted
- No unverifiable AI-generated content
- Never include prompts

---

## Security

- Never commit secrets or credentials.
- Report vulnerabilities privately to maintainers.

---

## Final Notes

If you are unsure whether a change belongs here, **open an issue and ask**. Early discussion is strongly preferred.

Thanks for contributing