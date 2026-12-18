# SciReactUI Changelog

## [Unreleased] - TBD

### Added

- `JsonFormsControls.layoutRenderers`: a JsonForms vertical layout with consistent spacing between fields.
- `DiamondDSIntegrations.mrtLoadingState(loading, data)` returns MRT's `showSkeletons`/`showProgressBars` (skeletons on first load, progress bar on refetch).
- `DiamondDSIntegrations.mrtRowIntent(intent)` returns row `sx` that tints an MRT row with the intent's subtle container colour.
- `DiamondDSIntegrations.skipWhileSkeleton(callback)` wraps an MRT row/cell/checkbox props callback so it is skipped while skeleton rows show.
- _SidebarNav_ `topSpacing` and `bottomSpacing` props set the space above the navigation and below the pinned footer. Without them, the default Toolbar-height spacer stays.
- _SubNav_: a secondary navigation panel with a title, grouped or expandable items, and `beforeNavSlot`, `afterNavSlot`, `footerSlot` and `titleEndSlot`. Exported from the main and `navigation` entry points. Selected items set `aria-current`, in _SubNav_ and _SidebarNav_.
- _SidebarNav_ items take a `subNav`, so `navigation` describes up to three levels. _SidebarNav_ shows the panel of the selected item: beside the sidebar on desktop, or as a drill-down with a back button on mobile, where the menu opens straight into the panel when the current page is inside it. With `subNavCollapsed`/`setSubNavCollapsed` the desktop panel gets a collapse button, and the new `SubNavExpandButton` goes in your content to open it again.
- _SidebarNav_ `showMenuButton` adds a show/hide button at the top of the sidebar on desktop, for apps without an app bar.
- Exported Lucide-based icons (`HomeIcon`, `SettingsIcon` and others), `LucideIcon` and the `iconSizes` scale. Icons remain tree-shakeable.
- React 19 support: the `react` peer range is now `^18.3.1 || ^19.0.0`.

### Changed

- **Breaking** Full-width _Navbar_ (`containerWidth={false}`) now uses a 12px side gutter instead of 24px (16px on small screens), so a default-size menu `IconButton` at its left edge lines up with _SidebarNav_'s item icons. Centred Navbars keep the 24px gutter.
- **Breaking** _User_ no longer renders a `flexGrow` spacer before itself, which added an extra gap next to sibling controls in a `Navbar` slot. If you placed `User` directly in a flex container and relied on it pushing itself to the right, add your own spacer.
- `ImageWithZoom`: click or drag to move the lens. The lens and zoom view borders now use theme-based colours.
- `DiamondDSIntegrations.mrtOptions({ onRowReorder })` adds row reordering: drag with a drop line between rows, plus Move to top/up/down/bottom in the row menu, announced to screen readers. `isRowMovable` locks rows.
- `useRowReorder` adds a toggleable reorder mode to MRT tables.
- _LinearProgress_ and _CircularProgress_ now default to `color="info"`. Set `color="primary"` to keep the previous look.
- New `--ds-on-surface-disabled-opacity` token. Disabled Lucide icons and the read-only `Select` icon use it instead of a translucent colour, so strokes no longer darken where they overlap.
- `MenuItem`: the icon box is 28px wide instead of 36px, so the gap after a 20px icon is 8px.
- **Breaking** Library icons now use Lucide. `lucide-react` is a new peer dependency (`^1.35.0`). `@mui/icons-material` and `react-icons` are no longer required unless used elsewhere in your app. JsonForms users still need `@mui/icons-material` for `@jsonforms/material-renderers`.
- `Alert`, `Select`, `NativeSelect`, `Autocomplete`, `Chip`, `Breadcrumbs`, `Pagination`, `TablePagination`, `TableSortLabel` and `Tabs` now use Lucide icons by default through `DiamondDSTheme`.
- `Chip`: icons are smaller (18px, 16px on small chips) and disabled chips use disabled tokens instead of MUI's fade.
- `ScrollableImages`, `Breadcrumbs`, `NavMenu`, `NumberInput` and `User` now use Lucide icons, so some glyphs look slightly different.
- **Breaking** `ColourSchemeButton` test ids are now `SunIcon` and `MoonIcon` instead of `LightModeIcon` and `BedtimeIcon`.

### Fixed

- `SidebarNav` is now exported from the `navigation` entry point.

## [v0.8.0] - 2026-11-02

### Added

- New _DataCard_ and _DataGroup_ components.
- Typography docs now cover font weight, line height and letter spacing scales, with improved Storybook examples.
- `JsonFormsControls.layoutRenderers`: a JsonForms vertical layout with consistent spacing between fields.

### Changed

- Outlined inputs (TextField, Select, Autocomplete) now have a `surface` background, so they stay distinct on container or elevated surfaces.
- _Dialog_ now defaults to elevation 16 (`surface.strong`'s tone) instead of MUI's 24, and temporary _Drawer_ to elevation 4 instead of 16, so floating surfaces order Drawer < Menu < Dialog and dialog text keeps more contrast.
- **Breaking** _Dialog_'s deprecated `PaperProps` is now ignored. Move it to `slotProps.paper`, e.g. with `npx @mui/codemod@latest deprecations/dialog-props <path>`. If you use MRT, also check `muiEditRowDialogProps` and `muiCreateRowModalProps` by hand, as the codemod won't reach them.

### Fixed

- Skipped `logos` in MUI CSS variable generation, removing a console error.
- Read-only inputs (TextField, Select, Autocomplete) are now visually distinct from editable and disabled ones, across outlined, filled and standard variants. Dark-mode `--ds-border-subtle` and disabled tokens are retuned, and disabled and read-only backgrounds are subtler. Per MUI, read-only is set with `slotProps.input` on TextField but the top-level `readOnly` on Select.
- `DiamondDSIntegrations.mrtOptions()` now suppresses Material React Table's hardcoded bottom toolbar shadow, matching the shadow suppression already applied to the table's Paper.
- Fixed _ImageColourSchemeSwitch_ (and so _Logo_) showing the light image when the OS is dark and no mode has been picked, by reading the resolved `colorScheme` instead of `mode`.

## [v0.7.2] - 2026-10-06

### Fixed

- Fixed a Vitest syntax error on import, caused by UTIF's code being bundled into the same chunk as VisitInput.
- Fixed elevation tint painting over consumer `sx` backgrounds on `Card`, `Accordion` and other elevated `Paper`-derived components, by switching the tonal tint from an opaque `background-image` to `background-color`.

## [v0.7.1] - 2026-09-15

### Changed

- **Breaking** `@mui/icons-material` and `react-icons` are now peer dependencies instead of bundled dependencies; install them alongside `@diamondlightsource/sci-react-ui` if you use icon-based components.
- Bumped dependency versions.

### Fixed

- _SidebarNav_ and its types (`Navigation`, `NavItemGroup`, `NavItemDefinition`) are now exported from the package.
- Fixed font loading under SSR by extracting font styles into a real `dist/font-styles.css` file instead of injecting them via JavaScript. Import it explicitly via `@diamondlightsource/sci-react-ui/font-styles.css`.

## [v0.7.0] - 2026-09-02

### Added

- New _SidebarNav_ component, with `afterNavSlot` and `footerSlot` to inject content after the nav items or pinned to the bottom of the drawer.
- Added typography fonts and tokens for default, display, mono typography into the theme (Inter, Outfit, IBM Plex Mono).
- Added `DiamondDSIntegrations` for global Material React Table (MRT) theme overrides.
- Added Typography and Icons pages to the documentation's Foundation section.

### Changed

- Widened the `--ds-elevation-*` token scale to a 25-step gradient and switched Paper's tonal elevation to use it consistently in light and dark modes; `--Paper-shadow` is now off by default and reinstated only on Dialog, Popover-based dropdowns (Menu/Select), Autocomplete's listbox, temporary Drawers and SnackbarContent.
- Reworked Navbar surface options: default surface remains `brand`, with `brand-fixed`/`brand-fixedDim` documented as alternatives for a persistent Diamond identity colour; neutral surfaces now get a bottom border to separate them from the content below.
- Increased contrast of the danger, warning and success intent colours in light mode.
- Updated the tertiary and highlight (secondary brand) colour tokens for light and dark modes.
- Corrected mislabeled MUI palette roles and reorganised the colour documentation, splitting functional intent colours from core brand colours (brand, tertiary, highlight) and adding contrastText rows.
- Bumped pnpm override versions to address vulnerabilities flagged by the OSV scanner.

### Fixed

- Fixed Navbar logo tone matching: the light-on-dark logo is now only forced for surfaces that stay saturated in both modes, instead of being hardcoded for every non-brand surface.
- Fixed the permanent _SidebarNav_ drawer not reliably filling the full viewport height.
- Fixed _MuiCard_ `raised` and _MuiAutocomplete_'s listbox not matching their documented elevation band.

## [v0.6.2] - 2026-07-21

### Added

- Comprehensive tests for `DiamondDSTheme` to improve coverage and ensure theme consistency.
- Added overrides for MuiButtonGroup for improved styling consistency.

### Changed

- Refactored the theme architecture to improve maintainability and compatibility with Material React Table (MRT).
- Updated border and alpha colour tokens to align with the design system theme and improve visual consistency.
- Updated Avatar and MuiToggleButton theme overrides for improved styling consistency.
- Updated the project's Node.js version.

### Fixed

- Updated the theme implementation to satisfy the new test suite and improve reliability.
- Fixed initial theme flash by updating `ColourSchemeButton` and the development index.
- Fixed colour scheme transition animation flicker when switching between light and dark modes.
- Fixed minor compatibility issues
- Fixed the Storybook installation link.

## [v0.6.1] - 2026-06-25

### Added

- Diamond DS Theme: a new design system theme based on semantic roles and tokens.
- Design system documentation, including overview, component standards, and usage guidance.
- Component guidance for _Button_, _TextField_, and _MaterialReactTable_.
- Inter, Outfit and IBM Plex Mono fonts.
- New _Image_ and _ImageWithZoom_ components with loading indicators and zoom support.

### Changed

- **Breaking** MUI v7 is now required.
- **Breaking** Replaced previous theming approach with Diamond DS Theme.
- **Breaking** Updated all components to use the new Diamond DS Theme and support light and dark modes.
- Updated _Logo_ and _ImageColourSchemeSwitch_ to use tone (default/inverse) and fixedTone to adapt to surface colour. Deprecated use of interchange prop.
- Improved accessibility and colour contrast.
- _Navbar_ uses short logo (if available) on small screen sizes.

### Removed

- **Breaking** Removed legacy Diamond and Generic themes.
- Removed legacy colour documentation.

### Fixed

- Fixed _DataCell_ and _DataBox_ in JsonForms to prevent dash appearing when zero should be displayed.

## [v0.5.0] - 2026-06-03

### Added

- New _NumberInput_ component which validates various number types, high limits, and low limits.

### Changed

- **Breaking** `keycloak-js` has been moved from a direct dependency to a peer and optional dependency, so must now be installed by the consuming application.
- Added submitOnBlur boolean prop to VisitInput which defaults to false.

### Fixed

- Icon imports were causing issues downstream when components are unit tested.

## [v0.4.1] - 2026-02-24

### Fixed

- _Progress_ and _ProgressDelayed_ were not exported
- Fix _User_ login button having wrong colour

### Changed

- The _NavMenu_ will now close if something is selected.
- Updated styles of _User_ (style now similar to _NavMenu_)

## [v0.4.0] - 2026-02-10

### Added

- New _Progress_ component based on Diamond Light added.
- New _ProgressDelayed_ component so that the progress isn't shown at all when it's a small wait.
- _NavMenu_ component added for creating dropdown menus in the Navbar
  - _NavMenuLink_ component extends NavLink to work in the NavMenu
- _AuthProvider_ added for authentication to Keycloak.
  - An _auth_ parameter was added to _User_ to simplify when _AuthProvider_ is used.
- _ScrollableImages_ can now display in a wide view, with multiple images.

### Fixed

- Hovering over a slot caused a popup with the slot title in. This has been removed.
- Stopped Bar-based components (e.g. Navbar, Footer) from expanding when a parent component has a set height
- The base _Bar_ component was not being exported.
- Various fixes to improve accessibility
- _ScrollableImages_ could attempt accessing images outside of array.

### Changed

- _BaseTheme_/_DiamondTheme_ secondary colour of dark theme has been much darkened. (You can select _DiamondOldTheme_ if you prefer the older one!)
- Remove first-child css selector as it causes problems with server-side rendering.

## [v0.3.0] - 2025-09-04

### Added

- _Logo_ component, to easily add the theme logo to anywhere
- _ImageColourSchemeSwitch_ takes a parameter _interchange_ to swap image based on the opposite
  of the colour scheme switch - for use with alternative background colours.
- _BaseBar_ component is the base for all the bars used in SciReactUI. Can also be used itself.
- _AppBar_ is a bar to show the main title of your App.
- JsonForms renderers have been added for use with readonly mode in JsonForms.
- Support for TIFFs in ScrollableImages component

### Fixed

- Themes were not inheriting all details from their parents.
- Fixed alt text on logos.
- Fixed Footer was not adhering to Container width. (Can be turned off with containerWidth setting)
- Fixed bug in Footer Links where alignment was out on first link.
- Ordering of StoryBook now more intuitive.

### Changed

- Breaking change: The use of _color_ has been replaced with _colour_ throughout.
  - _ImageColorSchemeSwitch_, _ImageColorSchemeSwitchType_ and _ImageColorSchemeSwitchProps_
    renamed to _ImageColourSchemeSwitch_, ImageColourSchemeSwitchType and ImageColourSchemeSwitchProps respectively
  - _User_ component color prop renamed to colour.
- RootProps on _Breadcrumbs_ has been removed. There props can be passed in directly.
  e.g. `<Breadcrumbs sx={{color:"red"}} />` instead of `<Breadcrumbs rootProps={{sx: { color: "red" } }}/>`

## [v0.2.0] - 2025-06-11

### Fixed

- Styles added to Navbar and Footer incorrectly remove built in styles.
- Logo not appearing when no dark src set in dark mode.

### Changed

- Breadcrumbs component takes optional linkComponent prop for page routing.
- Navbar, NavLink and FooterLink will use routing library for links if provided with linkComponent and to props.
- Navbar uses slots for positioning elements. Breaking change: elements must now use rightSlot for positioning to the far right.
- User can take additional menu items through the menuItems prop.
- Footer uses slots for positioning elements. Breaking change: elements must now use rightSlot for positioning to the far right.

### Added

- ScrollableImages component to scroll through multiple images.

## [v0.1.0] - 2025-04-10

### Added

- Breadcrumbs take object array (CustomLink) for total control over names and links.

### Fixed

- Stopped flicker between colour modes when starting an app in dark mode.
- Footer links stopped from moving on hover when only showing links.
- Footer links now correctly center horizontally, if needed.
- NavBar positions items correctly in multiple screen widths.
- User hides id and name when on very small screens

### Changed

- Footer links now align with copyright when there is no logo.

## [v0.0.3] - 2025-01-27

### Fixed

- Moved unnecessary build dependencies to devDependencies

### Changed

- Return key now submits VisitInput (but that can be turned off).

## [v0.0.2] - 2025-01-20

### Fixed

- Not importing correctly in some external projects.

## [v0.0.1] - 2024-12-19

### Added

- Components added:
  - Breadcrumbs - Highlight position of page in hierarchy
  - ColourSchemeButton - Switch between light and dark schemes.
  - Footer - A footer, with logo, menu and copyright
    - FooterLinks - A group of links for Footer
    - FooterLink - A link for FooterLinks
  - ImageColorSchemeSwitch - Allow images to be determined by colour scheme
  - Navbar - A header with a menu, and login
    - NavbarLinks - a group of menu items for Navbar
    - NavbarLink - a menuitem
  - ThemeProvider - A provider of a theme
  - User - User control, for login, logoff.
  - VisitInput - A Input for Diamonds visits/sessions
- Themes added:
  - Diamond
  - Generic

## [v0.0.0-alpha.1] - 2026-??-??

### Added

-

### Fixed

-

### Changed

-
