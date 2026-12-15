# Using the theme in code

How the Diamond theme reaches your components, which token to use for each job, and the mistakes that are easy to make in `sx`, `styled()` and CSS. Read it before writing styles. For the colour model behind these choices, see [Colour](foundation/colour.md).

## How styling is layered

```text
DiamondDSTokens.css   --ds-* CSS variables   source of truth, one value set per mode
DiamondDSTheme.ts     MUI theme              adapts the tokens to MUI props and overrides
your component        theme / var(--ds-*)    consumes roles, never raw values
```

The two source files are in the [repository](https://github.com/DiamondLightSource/sci-react-ui/tree/main/src) (`src/styles/diamondDS/DiamondDSTokens.css` and `src/themes/DiamondDSTheme.ts`). They are not in the installed package, so [Theme colours](foundation/theme-colours.md) lists every token and value for both modes.

Your components consume roles. A hex value, a hand-picked grey or a one-off shadow in a component is a bug, because it will not follow the mode or the system's updates.

## Choosing a colour token

| You need                                               | Use                 | Token                                                       |
| ------------------------------------------------------ | ------------------- | ----------------------------------------------------------- |
| Page, panel and card structure                         | Neutral surfaces    | `--ds-background`, `--ds-surface`, `--ds-surface-container` |
| Text and icons on those surfaces                       | Neutral foregrounds | `--ds-on-surface`, `--ds-on-surface-variant`                |
| Dividers and outlines                                  | Borders             | `--ds-border-subtle`, `--ds-border-emphasis`                |
| Coloured text or an icon on a neutral surface          | Intent, main        | `--ds-<intent>`                                             |
| A quiet semantic surface (standard alert, status chip) | Intent, container   | `--ds-<intent>-container` with `--ds-on-<intent>-container` |
| A filled, high-emphasis element (contained button)     | Intent, solid       | `--ds-<intent>-solid` with `--ds-on-<intent>-solid`         |

The intents are `primary`, `secondary`, `success`, `warning`, `error`, `info`. `brand` is separate and means Diamond identity only.

Pair a surface with its own foreground: `container` with `on-container`, `solid` with `on-solid`. Mixing pairs is how contrast failures get in.

## Interaction state tokens

The state model, including read-only and which state wins, is in [Colour](foundation/colour.md#6-interaction-states). In code:

- **Focus** looks the same everywhere: a ring using `--ds-focus-ring`, `--ds-focus-ring-width` and `--ds-focus-ring-offset`. It shows keyboard position, never meaning, so it does not change with intent.
- **Hover and selected** layer an overlay on the surface (`--ds-overlay-hover`, `--ds-overlay-selected`) rather than swapping the background colour.

## Things that catch people out

- **`error` is `danger` in the tokens.** MUI props say `color="error"`, but the variables are `--ds-danger-*`. `--ds-error-container` does not exist.
- **`theme.palette.<intent>.main` does not follow the mode.** Inside `sx` or `styled()` it returns the default scheme's colour. Use `theme.vars.palette.primary.main` or `var(--ds-primary)` instead.
- **`alpha()`, `lighten()` and `darken()` throw on `var()` strings.** For transparency use the channel tokens: `rgb(var(--ds-primary-channel) / 0.12)`.
- **`tertiary` and `highlight` are tokens, not MUI colours.** `color="tertiary"` is not valid. Use `var(--ds-tertiary-container)` and friends directly.
- **Spacing and radius have no tokens.** There are no `--ds-space-*` or `--ds-radius-*` variables, so use `theme.spacing()` and the theme's shape. Typography does have tokens (`--ds-font-family-*`, `--ds-font-size-*`, `--ds-font-weight-*`, `--ds-line-height-*` and `--ds-letter-spacing-*`), but prefer the theme's typography variants. See [Typography](foundation/typography.md).
- **Elevation tokens are flat colours, not shadows.** Prefer surface hierarchy, spacing and borders. Keep elevation for floating, temporary content such as menus and dialogs.
- **Only use token names that exist.** An unknown `--ds-*` variable silently resolves to nothing. Check the names in [Theme colours](foundation/theme-colours.md) rather than guessing.
- **Light and dark are set only through `data-mode`.** Components must never choose colours by checking the mode themselves.
