# SciReactUI docs

SciReactUI is the React implementation of the Diamond Design System. It is a theme, a set of design tokens and a small library of components, built on [MUI](https://mui.com/material-ui/) v7, for scientific applications. It works with React 18 and React 19.

This folder ships inside the installed package, so it always matches the version you are using. The same guidance is also in [Storybook](https://diamondlightsource.github.io/sci-react-ui/), alongside live examples.

Start with the [Overview](overview.md). Then open only the pages your task needs.

## Start here

- [Overview](overview.md): the principles, where to go for each kind of task, and a checklist before you ship. Read before any UI work.
- [Installation](installation.md): read when adding SciReactUI to an app, using your own palette, or avoiding dark mode flicker on load.

## Building screens

- [Using the theme in code](theme-in-code.md): read before writing styles in `sx`, `styled()` or CSS. Which token to use, state tokens and common mistakes.
- [Practical guidance](practical-guidance.md): read when choosing surfaces, elevation, borders or colour roles for a screen.
- [Layout patterns](layout-patterns.md): read when laying out a page. Regions and nine page patterns.
- [Feedback and errors](feedback-and-errors.md): read when showing status, progress, success or errors, or helping users recover.
- [Working with components](working-with-components.md): read before extending a component or creating a new one.
- [Designing for scientific work](scientific-work.md): read when building instrument-facing or data-heavy tools.

## Foundations

- [Colour](foundation/colour.md): read when choosing colour for structure, meaning or state.
- [Theme colours](foundation/theme-colours.md): read when you need a token's name or its value in light and dark mode.
- [Typography](foundation/typography.md): read when choosing a type variant, or formatting technical values, numbers and units.
- [Icons](foundation/icons.md): read when adding icons, with `LucideIcon` and the ready-made icons.

## Components

- [Components](components.md): read first when looking for a SciReactUI component. It says which one fits and links to its page.
- [Page shell and identity](components/page-shell.md): `AppTitlebar`, `Bar`, `ColourSchemeButton`, `Logo`, `ImageColourSchemeSwitch` and `User`.
- [Navigation](components/navigation.md): `Navbar`, `NavMenu`, `Footer`, `SidebarNav` and `Breadcrumbs`.
- [Inputs, progress and data](components/inputs-and-data.md): `NumberInput`, `VisitInput`, `Progress`, `ProgressDelayed`, `ScrollableImages`, `DataCard` and `DataGroup`.
- [MUI components](components/mui.md): read when using a standard MUI component, to see what the theme changes.
- [Buttons](components/buttons.md): read when choosing a button's variant, colour or place in a workflow.
- [Text fields](components/text-field.md): read when building inputs and forms.
- [Tables](components/table.md): read when showing data in rows and columns.
- [Material React Table](components/material-react-table.md): read when a table needs a toolbar, filtering, column visibility or manual row ordering.

## Accessibility

- [Overview](accessibility/overview.md): read before shipping any screen. Standards, keyboard navigation, icon-only actions, forms and content.
- [Colour contrast and vision](accessibility/colour-contrast.md): read when adding a new foreground and background pairing.
- [Cognitive accessibility](accessibility/cognitive.md): read when designing long or high-stakes workflows.

## Helpers and theme

- [Authentication](helpers/auth.md): read when adding Keycloak login with `AuthProvider` and `useAuth`.
- [JsonForms](helpers/jsonforms.md): read when generating forms from a JSON schema.
- [Logos](theme/logos.md): read when setting your app's logo in the theme.
