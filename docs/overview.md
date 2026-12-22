# Overview

SciReactUI at a glance: the principles behind it, and where to go for each kind of task. Read it before any UI work. For the full list of pages, see the [index](index.md).

## Principles

- **Clarity over decoration.** Interfaces for experiments and data need to be read quickly and correctly.
- **Predictability over novelty.** Similar things look and behave alike across tools and beamlines.
- **Semantic structure over one-off styling.** Choose a colour for what it means, not for how it looks.
- **Accessibility and operational confidence.** Users should always know the state of the system and what they can do next.
- **Reuse before building.** Use an existing MUI or SciReactUI component before writing a new one.

## Where to go

- **Setting up an app:** [Installation](installation.md).
- **Writing styles in `sx`, `styled()` or CSS:** [Using the theme in code](theme-in-code.md), then [Practical guidance](practical-guidance.md) for surfaces, elevation and borders.
- **Choosing a colour:** [Colour](foundation/colour.md), and [Theme colours](foundation/theme-colours.md) for every token.
- **Laying out a page:** [Layout patterns](layout-patterns.md).
- **Picking a component:** [Components](components.md). Read [Working with components](working-with-components.md) before extending one or creating a new one.
- **Text and values:** [Typography](foundation/typography.md).
- **Icons:** [Icons](foundation/icons.md).
- **Status, progress and errors:** [Feedback and errors](feedback-and-errors.md).
- **Instrument-facing or data-heavy tools:** [Designing for scientific work](scientific-work.md).
- **Accessibility:** [Accessibility](accessibility/overview.md), [Colour contrast and vision](accessibility/colour-contrast.md) and [Cognitive accessibility](accessibility/cognitive.md).

## Before you ship

- [ ] No raw colours, and every `--ds-*` name exists. See [Using the theme in code](theme-in-code.md).
- [ ] Each surface is paired with its own foreground. See [Using the theme in code](theme-in-code.md#choosing-a-colour-token).
- [ ] It works in light and dark, with the mode set only through `data-mode`. See [Installation](installation.md).
- [ ] Focus, disabled, read-only, loading, empty and error states are handled. See [Colour](foundation/colour.md#6-interaction-states) and [Working with components](working-with-components.md).
- [ ] Keyboard use works end to end, and meaning is never colour alone. See [Accessibility](accessibility/overview.md).
- [ ] One main action per decision area, and destructive actions are separated and confirmed. See [Buttons](components/buttons.md) and [Feedback and errors](feedback-and-errors.md).
- [ ] Numbers carry units, and long values can be read in full. See [Typography](foundation/typography.md).
- [ ] Existing components and layout patterns were used before anything new. See [Components](components.md) and [Layout patterns](layout-patterns.md).
