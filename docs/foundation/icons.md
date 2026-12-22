# Icons

Icons support visual recognition. They should reinforce meaning, not replace clear language. Diamond DS uses Lucide as its primary icon family.

## Contents

1. Overview
2. Choosing icons
3. Consistency
4. Icon sizes
5. Usage
6. Accessibility
7. Do and don't
8. Scientific and operational interfaces

## Overview

Diamond DS uses **Lucide** as its primary icon family.

Lucide icons are simple, line-based icons that support dense scientific interfaces without introducing unnecessary visual noise.

Applications should use Lucide icons wherever possible.

When creating bespoke icons, follow the same visual language:

- Line-based rather than filled.
- Consistent stroke weights.
- Rounded line caps and joins.
- Simple and recognisable shapes.
- Minimal detail at small sizes.

Avoid mixing multiple icon families within the same application.

> **Material Icons** and **React Icons** may remain in existing screens during the transition, but the library no longer requires either package. For new components, new patterns, and new application work, use Lucide or the exported Diamond DS icon aliases.

## Choosing icons

Icons should communicate familiar concepts quickly.

Good uses include:

- Navigation
- Actions
- Status indicators
- Object types
- Menus and command lists
- Toolbars

Icons should not be used purely as decoration.

### Prefer labels over icons

Where understanding is important, pair icons with text.

```tsx
<Button startIcon={<SettingsIcon />}>Settings</Button>
```

Avoid relying on icons alone for unfamiliar, complex, or high-risk actions.

## Consistency

Use the same icon for the same concept across products.

| Concept  | Example icon (`lucide-react`) |
| -------- | ----------------------------- |
| Add      | `Plus`                        |
| Search   | `Search`                      |
| Expand   | `ChevronDown`                 |
| Settings | `Settings`                    |
| Delete   | `Trash2`                      |
| Download | `Download`                    |
| Upload   | `Upload`                      |

Changing icon metaphors between applications increases cognitive load and reduces predictability.

> When selecting or creating icons, follow the naming conventions used by the underlying icon library to maintain consistency and discoverability.

## Icon sizes

Diamond DS defines five standard icon sizes.

| Icon size | Size | Stroke weight |
| --------- | ---- | ------------- |
| XS        | 16px | 1.5px         |
| SM        | 20px | 1.75px        |
| MD        | 24px | 2px           |
| LG        | 32px | 2.25px        |
| XL        | 40px | 2.25px        |

Use the smallest icon size that remains recognisable and readable.

## Usage

How to use icons in components and interfaces.

### Using icons

Diamond DS provides a `LucideIcon` component that wraps any Lucide icon and applies consistent sizing, stroke weight and theme colour.

Prefer `LucideIcon`, or the ready-made icons such as `SearchIcon` and `SettingsIcon`, rather than rendering `lucide-react` icons directly.

```tsx
import { LucideIcon, SearchIcon } from "@diamondlightsource/sci-react-ui";
import { Atom } from "lucide-react";

<SearchIcon />
<LucideIcon icon={Atom} />
<LucideIcon icon={Atom} size="lg" />
```

Without `size`, an icon follows the surrounding font size. Set `size` to one of the sizes above (`"xs"`, `"sm"`, `"md"`, `"lg"` or `"xl"`) for an explicit size and matching stroke weight.

The ready-made icons are `AlertTriangleIcon`, `ArrowLeftIcon`, `ArrowRightIcon`, `CheckCircleIcon`, `ChevronDownIcon`, `ChevronLeftIcon`, `ChevronRightIcon`, `ChevronUpIcon`, `CircleXIcon`, `CloseIcon`, `HomeIcon`, `InfoIcon`, `LoginIcon`, `LogoutIcon`, `MenuIcon`, `MoonIcon`, `PlusIcon`, `SearchIcon`, `SettingsIcon`, `SunIcon` and `UserIcon`. They take the same props as `LucideIcon`, without `icon`. The package also exports `iconSizes`, the size and stroke weight for each size.

#### Why use LucideIcon?

- Consistent sizing.
- Consistent stroke weights.
- Theme integration.
- Accessibility support.
- Future flexibility if the underlying implementation changes.

### Icons in buttons

Button components size their start and end icons from the button size, so do not size these icons by hand.

```tsx
<Button startIcon={<SearchIcon />}>Search</Button>
```

#### Leading icons

Use leading icons when the icon reinforces the primary action.

```tsx
<Button startIcon={<PlusIcon />}>Add</Button>
```

#### Trailing icons

Use trailing icons when the icon indicates progression, navigation, or expansion.

```tsx
<Button endIcon={<ChevronRightIcon />}>Continue</Button>
```

### Icon-only buttons

Use icon-only buttons when:

- Space is limited.
- The action is widely understood.
- The icon remains clear without text.

Every icon-only button must provide an accessible name.

```tsx
<IconButton aria-label="Search">
  <SearchIcon />
</IconButton>
```

Common examples include:

- Search
- Settings
- Close
- More actions
- Notifications

### Icons in menus

Icons can improve visual recognition within menus containing multiple actions.

```tsx
<MenuItem>
  <ListItemIcon>
    <SettingsIcon size="sm" />
  </ListItemIcon>

  <ListItemText>Settings</ListItemText>
</MenuItem>
```

Use the `sm` size (20px) in menu items, so the icon sits level with the text.

Use icons consistently throughout a menu.

Avoid mixing icon and non-icon menu items without a clear reason.

### Icons in navigation

Icons may support navigation but should rarely replace labels in desktop scientific applications.

Navigation labels should remain visible wherever space allows.

Icons are most useful for:

- Application launchers
- Navigation rails
- Collapsed side navigation
- Toolbar actions

### Status and feedback

Icons can reinforce status messages but should not be the only indicator.

| Status      | Typical icon (`lucide-react`) |
| ----------- | ----------------------------- |
| Success     | `CircleCheckBig`              |
| Information | `Info`                        |
| Warning     | `TriangleAlert`               |
| Error       | `CircleX`                     |

Always combine icons with text and colour.

### Brand icons

Lucide does not include brand or company logos. When you need one, such as GitHub or Slack, use [Simple Icons](https://simpleicons.org/).

Brand logos remain subject to the brand owner's trademark guidelines.

If you need a brand icon set deployed or added to SciReactUI itself, raise it with the team.

## Accessibility

### Decorative icons

Hide decorative icons from assistive technologies.

```tsx
<InfoIcon aria-hidden="true" />
```

### Interactive icons

Provide a meaningful accessible name.

```tsx
<IconButton aria-label="Open settings">
  <SettingsIcon />
</IconButton>
```

### Status icons

Do not rely on icon shape or colour alone to communicate meaning.

Always provide accompanying text.

## Do and don't

**Do**

- Use Lucide icons consistently.
- Pair icons with text where clarity matters.
- Let components control icon sizing.
- Use icons to improve visual recognition.
- Follow Lucide conventions for bespoke icons.

**Don't**

- Mix multiple icon families.
- Use icons purely as decoration.
- Depend on icons alone for critical actions.
- Resize button icons manually.
- Use different icons for the same concept across products.

## Scientific and operational interfaces

In scientific applications, icons should support task completion rather than branding.

Prefer clear text labels for:

- Instrument controls
- Acquisition actions
- Safety-related actions
- Experimental workflows
- Administrative actions

Icons work best as supporting cues alongside clear terminology.
