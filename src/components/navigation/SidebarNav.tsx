import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { useTheme, Theme } from "@mui/material/styles";
import {
  Fragment,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  ListIndentDecrease,
  ListIndentIncrease,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";
import { SubNav, type SubNavProps } from "./SubNav";
import { NAV_WIDTH, type NavItem, type NavItemLinkProps } from "./types";

/** The height of `Navbar`, which sits above SidebarNav in most apps. */
const DEFAULT_TOP_SPACING = 48;

type Navigation = NavItemGroup[];

type NavItemGroup = {
  name?: string;
  navItems: NavItemDefinition[];
};

/**
 * The secondary panel for one sidebar item. Its items, and their children,
 * are the second and third levels of the navigation tree.
 */
type SubNavDefinition = Omit<SubNavProps, "onBack" | "titleEndSlot">;

/**
 * A sidebar item. It has either `linkProps` or a `subNav`, never both: an item
 * with a `subNav` opens its panel, and on desktop also goes to the first page
 * in it. It is selected through the items in its panel.
 */
type NavItemDefinition = Omit<NavItem, "linkProps" | "selected"> & {
  icon: NonNullable<NavItem["icon"]>;
} & (
    | { linkProps: NavItemLinkProps; selected?: boolean; subNav?: never }
    | { subNav: SubNavDefinition; linkProps?: never; selected?: never }
  );

const getPrimaryNavWidth = (open: boolean) =>
  (open ? NAV_WIDTH : NAV_WIDTH / 4) + 1; // +1 pixel for the border

export const drawerTransition = (theme: Theme, opening: boolean) => {
  return theme.transitions.create("width", {
    easing: opening
      ? theme.transitions.easing.easeIn
      : theme.transitions.easing.easeOut,
    duration: opening
      ? theme.transitions.duration.enteringScreen
      : theme.transitions.duration.leavingScreen,
  });
};

type SidebarNavProps = {
  /**
   * The navigation tree. Sidebar items are the first level; an item's
   * `subNav` holds the second level, and its items' `children` the third.
   */
  navigation: Navigation;

  open: boolean;
  setOpen: (open: boolean) => void;

  /**
   * Height above navigation, in pixels or any CSS length. Defaults to 48px,
   * the height of `Navbar`.
   */
  topSpacing?: number | string;
  /** Height below drawer content and pinned footer, in pixels or any CSS length. */
  bottomSpacing?: number | string;

  /** Rendered after the navigation items, inside the scrollable area. */
  afterNavSlot?: ReactNode;
  /** Rendered pinned to the bottom of the drawer, outside the scrollable area. */
  footerSlot?: ReactNode;

  /**
   * Desktop only: show a button at the top of the sidebar that toggles it
   * between full width and icons only. For apps without an app bar menu
   * button; on mobile the app still needs its own button to open the drawer.
   */
  showMenuButton?: boolean;

  /**
   * Desktop only: whether the `subNav` panel is collapsed. Pass
   * `setSubNavCollapsed` too, and render a `SubNavExpandButton` in your
   * content while this is true, so the panel can be opened again.
   */
  subNavCollapsed?: boolean;
  /**
   * Give this to add a collapse button to the panel's header. SidebarNav
   * also calls it with `false` when the active item has no panel, or when
   * an item with a panel is clicked.
   */
  setSubNavCollapsed?: (collapsed: boolean) => void;
};

const EXPAND_BUTTON_ATTRIBUTE = "data-subnav-expand-button";
const ITEM_KEY_ATTRIBUTE = "data-sidebar-nav-item";
const HISTORY_STATE_KEY = "sidebarNavSubNavOpen";

type ItemKey = string;

const itemKey = (groupIndex: number, itemIndex: number): ItemKey =>
  `${groupIndex}-${itemIndex}`;

/** The first link in a panel, in the order the panel lists its items. */
function firstLink(subNav: SubNavDefinition) {
  for (const group of subNav.groups) {
    for (const item of group.items) {
      if (item.linkProps) return item.linkProps;
      const child = item.children?.find((child) => child.linkProps);
      if (child) return child.linkProps;
    }
  }
  return undefined;
}

function hasSelectedDescendant(item: NavItemDefinition) {
  return !!item.subNav?.groups.some((group) =>
    group.items.some(
      (child) =>
        child.selected ||
        child.children?.some((grandchild) => grandchild.selected),
    ),
  );
}

/**
 * The first sidebar item that is selected or holds a selected item, and the
 * position of the selected item itself, so a move between pages under the
 * same sidebar item still counts as a change.
 */
function findSelection(navigation: Navigation) {
  for (const [groupIndex, group] of navigation.entries()) {
    for (const [itemIndex, item] of group.navItems.entries()) {
      const key = itemKey(groupIndex, itemIndex);
      if (item.selected) return { key, path: key };
      for (const [subGroupIndex, subGroup] of (
        item.subNav?.groups ?? []
      ).entries()) {
        for (const [subIndex, subItem] of subGroup.items.entries()) {
          const subPath = `${key}/${subGroupIndex}-${subIndex}`;
          if (subItem.selected) return { key, path: subPath };
          const childIndex =
            subItem.children?.findIndex((child) => child.selected) ?? -1;
          if (childIndex >= 0) return { key, path: `${subPath}/${childIndex}` };
        }
      }
    }
  }
  return { key: undefined, path: undefined };
}

function findItem(navigation: Navigation, key: ItemKey | undefined) {
  if (key === undefined) return undefined;
  const [groupIndex, itemIndex] = key.split("-").map(Number);
  return navigation[groupIndex]?.navItems[itemIndex];
}

/**
 * Primary navigation, with a contextual secondary panel for any sidebar item
 * that has a `subNav`. SidebarNav tracks which sidebar item is active, from
 * the `selected` flags in `navigation` and from clicks, and shows that item's
 * panel. On desktop the panel sits beside the sidebar and can be collapsed.
 * On mobile only one temporary drawer is visible at a time: choosing an item
 * with a `subNav` drills into its panel, and the back arrow or the device
 * back action returns to the sidebar.
 */
function SidebarNav(props: SidebarNavProps) {
  const theme = useTheme();
  const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));
  const collapsible = !!props.setSubNavCollapsed;
  const collapsed = collapsible && !!props.subNavCollapsed;

  // The data wins whenever its selection changes, so a route change or deep
  // link opens the right panel; a click wins until the data next changes.
  const { key: selectedKey, path: selectedPath } = findSelection(
    props.navigation,
  );
  const [activeKey, setActiveKey] = useState(selectedKey);
  const [prevSelectedPath, setPrevSelectedPath] = useState(selectedPath);
  if (selectedPath !== prevSelectedPath) {
    setPrevSelectedPath(selectedPath);
    setActiveKey(selectedKey);
  }

  const subNav = findItem(props.navigation, activeKey)?.subNav;
  const anySubNav = props.navigation.some((group) =>
    group.navItems.some((item) => item.subNav),
  );
  const subNavLabel = subNav?.title
    ? `${subNav.title} navigation`
    : "Secondary navigation";

  const panelOpen = !!subNav && !collapsed;

  // A collapsed flag with no panel to expand would leave the app showing an
  // expand button that does nothing.
  const setCollapsedRef = useRef(props.setSubNavCollapsed);
  setCollapsedRef.current = props.setSubNavCollapsed;
  useEffect(() => {
    if (collapsed && !subNav) {
      setCollapsedRef.current?.(false);
    }
  }, [collapsed, subNav]);

  // Mobile: whether the view has drilled into the panel. Closing the drawers
  // from outside (e.g. an app bar menu button) also drills back out.
  const [drilledIn, setDrilledIn] = useState(false);
  // Mobile: opening the menu while on a page inside a panel goes straight to
  // that panel, so its sibling pages are one tap away. The mount counts as
  // an opening, for an app that starts with the menu open.
  const [prevOpen, setPrevOpen] = useState(false);
  if (props.open !== prevOpen) {
    setPrevOpen(props.open);
    const selectedItem = findItem(props.navigation, selectedKey);
    if (
      props.open &&
      !desktopLayout &&
      selectedItem?.subNav &&
      hasSelectedDescendant(selectedItem)
    ) {
      setActiveKey(selectedKey);
      setDrilledIn(true);
    }
  } else if (drilledIn && (!props.open || !subNav)) {
    setDrilledIn(false);
  }

  // Collapsing or expanding hides the button that was pressed, so focus moves
  // to the button that takes its place instead of dropping to the top of the
  // page. The expand button lives in the app's content, so it is found by
  // its attribute.
  const collapseButtonRef = useRef<HTMLButtonElement>(null);
  const collapsePressed = useRef(false);
  const wasCollapsed = useRef(collapsed);
  useEffect(() => {
    if (collapsed && collapsePressed.current) {
      collapsePressed.current = false;
      document
        .querySelector<HTMLElement>(`[${EXPAND_BUTTON_ATTRIBUTE}]`)
        ?.focus({ preventScroll: true });
    }
    // The expand button unmounts once pressed, leaving focus on the body;
    // any other way of expanding (e.g. clicking a sidebar item) keeps focus.
    if (
      wasCollapsed.current &&
      !collapsed &&
      document.activeElement === document.body
    ) {
      collapseButtonRef.current?.focus({ preventScroll: true });
    }
    wasCollapsed.current = collapsed;
  }, [collapsed]);

  // Mobile: drilling into the panel pushes a history entry, so the
  // device/browser back action steps back to the sidebar (a popstate we
  // handle ourselves) instead of leaving the page entirely. Drilling out any
  // other way takes the entry off again, so it can't leave a dead Back step.
  // After a link click the new page's entry sits on top of it, so it stays;
  // it has the previous page's URL, so Back still lands where expected.
  const drilledInOnMobile = !desktopLayout && drilledIn;
  const historyEntryPushed = useRef(false);
  useEffect(() => {
    if (drilledInOnMobile) {
      if (!historyEntryPushed.current) {
        window.history.pushState(
          { ...window.history.state, [HISTORY_STATE_KEY]: true },
          "",
        );
        historyEntryPushed.current = true;
      }
      const onPopState = () => {
        historyEntryPushed.current = false;
        setDrilledIn(false);
      };
      window.addEventListener("popstate", onPopState);
      return () => window.removeEventListener("popstate", onPopState);
    }

    if (historyEntryPushed.current) {
      historyEntryPushed.current = false;
      if (window.history.state?.[HISTORY_STATE_KEY]) {
        window.history.back();
      }
    }
  }, [drilledInOnMobile]);

  // Mobile: drilling out reopens the sidebar drawer, whose focus trap would
  // otherwise put focus on the drawer itself rather than the item the user
  // drilled in from.
  const wasDrilledIn = useRef(drilledIn);
  useEffect(() => {
    if (wasDrilledIn.current && !drilledIn && props.open && !desktopLayout) {
      document
        .querySelector<HTMLElement>(`[${ITEM_KEY_ATTRIBUTE}="${activeKey}"]`)
        ?.focus();
    }
    wasDrilledIn.current = drilledIn;
  }, [drilledIn, props.open, desktopLayout, activeKey]);

  const onItemClick = (
    key: ItemKey,
    item: NavItemDefinition,
    event: MouseEvent,
  ) => {
    setActiveKey(key);
    if (!item.subNav) return;
    if (collapsed) props.setSubNavCollapsed?.(false);
    if (!desktopLayout) {
      // Keep the sidebar drawer's close-on-select from closing everything.
      event.stopPropagation();
      setDrilledIn(true);
    }
  };

  const collapseButton =
    desktopLayout && collapsible ? (
      <Tooltip title={`Collapse ${subNavLabel}`}>
        <IconButton
          ref={collapseButtonRef}
          size="small"
          edge="end"
          aria-label={`Collapse ${subNavLabel}`}
          onClick={() => {
            collapsePressed.current = true;
            props.setSubNavCollapsed?.(true);
          }}
        >
          <PanelLeftClose size={20} strokeWidth={1.75} aria-hidden />
        </IconButton>
      </Tooltip>
    ) : undefined;

  return (
    <>
      <PrimaryNav
        navigation={props.navigation}
        open={desktopLayout ? props.open : props.open && !drilledIn}
        setOpen={props.setOpen}
        activeKey={activeKey}
        onItemClick={onItemClick}
        topSpacing={props.topSpacing}
        bottomSpacing={props.bottomSpacing}
        afterNavSlot={props.afterNavSlot}
        footerSlot={props.footerSlot}
        showMenuButton={props.showMenuButton}
      />
      {desktopLayout
        ? subNav && (
            <SubNavPanel
              open={panelOpen}
              topSpacing={props.topSpacing}
              bottomSpacing={props.bottomSpacing}
              label={subNavLabel}
            >
              <SubNav
                key={activeKey}
                {...subNav}
                titleEndSlot={collapseButton}
              />
            </SubNavPanel>
          )
        : anySubNav && (
            <Drawer
              variant="temporary"
              open={drilledIn}
              onClose={() => props.setOpen(false)}
              onClick={(event) => {
                // Choosing a destination closes both drawers, dropping all the
                // way to the main content. Other clicks (expanding a row, the
                // back arrow) leave them open.
                if ((event.target as Element).closest("a[href]")) {
                  props.setOpen(false);
                }
              }}
              sx={{
                width: NAV_WIDTH,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: {
                  width: NAV_WIDTH,
                  boxSizing: "border-box",
                  backgroundImage: "none",
                  bgcolor: theme.palette.surface.elevated(1),
                  borderRight: "1px solid",
                  borderColor: "divider",
                },
              }}
            >
              <TopSpacer height={props.topSpacing} />
              {subNav && (
                <Box
                  component="nav"
                  aria-label={subNavLabel}
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    flex: 1,
                    minHeight: 0,
                  }}
                >
                  <SubNav
                    key={activeKey}
                    {...subNav}
                    onBack={() => setDrilledIn(false)}
                  />
                </Box>
              )}
              <BottomSpacer height={props.bottomSpacing} />
            </Drawer>
          )}
    </>
  );
}

/**
 * Desktop layout: a plain flex sibling of the primary drawer, not a Drawer -
 * MUI's Drawer paper is position:fixed, so two side-by-side Drawers would
 * render on top of each other. Transitions width between 0 and full, reusing
 * the primary drawer's width-transition mechanism.
 *
 * The panel stretches to the full height of the layout row, so its background
 * and border run the length of the page, while its content sticks below the
 * top spacing and is one viewport tall. That keeps it full height on a short
 * page and in view on a long one, without the app's layout having to give
 * every ancestor a height.
 */
function SubNavPanel(props: {
  open: boolean;
  topSpacing?: number | string;
  bottomSpacing?: number | string;
  label: string;
  children: ReactNode;
}) {
  const theme = useTheme();
  const width = props.open ? NAV_WIDTH + 1 : 0; // +1 pixel for the border
  const topSpacing = toCssLength(props.topSpacing ?? DEFAULT_TOP_SPACING);

  return (
    <Box
      component="nav"
      aria-label={props.label}
      sx={{
        width,
        display: "flex",
        flexShrink: 0,
        // Clipped, not hidden: "hidden" makes this a scroll container, and
        // the sticky content inside would stick to it instead of the window.
        overflowX: "clip",
        visibility: props.open ? "visible" : "hidden",
        transition: drawerTransition(theme, props.open),
        bgcolor: theme.palette.surface.elevated(1),
      }}
    >
      {/* Keeps its width while the panel narrows, so its text does not re-wrap */}
      <Box
        sx={{
          width: NAV_WIDTH + 1,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          borderRight: "1px solid",
          borderColor: "divider",
        }}
      >
        <TopSpacer height={props.topSpacing} />
        <Box
          sx={{
            position: "sticky",
            top: topSpacing,
            height: `calc(100dvh - ${topSpacing})`,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ width: NAV_WIDTH, flex: 1, minHeight: 0 }}>
            {props.children}
          </Box>
          <BottomSpacer height={props.bottomSpacing} />
        </Box>
      </Box>
    </Box>
  );
}

type PrimaryNavProps = {
  navigation: Navigation;
  open: boolean;
  setOpen: (open: boolean) => void;
  activeKey: ItemKey | undefined;
  onItemClick: (
    key: ItemKey,
    item: NavItemDefinition,
    event: MouseEvent,
  ) => void;
  /**
   * Height above navigation, in pixels or any CSS length. Defaults to 48px,
   * the height of `Navbar`.
   */
  topSpacing?: number | string;
  /** Height below drawer content and pinned footer, in pixels or any CSS length. */
  bottomSpacing?: number | string;
  /** Rendered after the navigation items, inside the scrollable area. */
  afterNavSlot?: ReactNode;
  /** Rendered pinned to the bottom of the drawer, outside the scrollable area. */
  footerSlot?: ReactNode;
  showMenuButton?: boolean;
};

/**
 * The primary drawer alone: a permanent-variant drawer on desktop which
 * toggles between full width and slim (icon-only) states, or a temporary
 * (overlaid) drawer on smaller screens.
 */
function PrimaryNav(props: PrimaryNavProps) {
  const theme = useTheme();
  const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));

  if (desktopLayout) {
    return <PermanentDrawer {...props} />;
  }
  return <TemporaryDrawer {...props} />;
}

function PermanentDrawer(props: PrimaryNavProps) {
  const width = getPrimaryNavWidth(props.open);
  return (
    <Drawer
      variant="permanent"
      sx={(theme: Theme) => ({
        width: width,
        flexShrink: 0,
        transition: (theme: Theme) => drawerTransition(theme, props.open),
        [`& .MuiDrawer-paper`]: {
          width: width,
          boxSizing: "border-box",
          transition: drawerTransition(theme, props.open),
        },
      })}
    >
      <TopSpacer height={props.topSpacing} />
      {props.showMenuButton && (
        <MenuButton open={props.open} setOpen={props.setOpen} />
      )}
      <DrawerContent {...props} />
      <BottomSpacer height={props.bottomSpacing} />
    </Drawer>
  );
}

function MenuButton(props: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
  const label = props.open ? "Collapse sidebar" : "Expand sidebar";
  return (
    // Lines the icon up with the nav item icons below it.
    <Box sx={{ px: 1.5, pt: 1, flexShrink: 0 }}>
      <Tooltip title={label} placement="right">
        <IconButton
          aria-label={label}
          aria-expanded={props.open}
          onClick={() => props.setOpen(!props.open)}
        >
          {props.open ? (
            <ListIndentDecrease size={20} strokeWidth={1.75} aria-hidden />
          ) : (
            <ListIndentIncrease size={20} strokeWidth={1.75} aria-hidden />
          )}
        </IconButton>
      </Tooltip>
    </Box>
  );
}

function TemporaryDrawer(props: PrimaryNavProps) {
  const width = NAV_WIDTH + 1;
  return (
    <Drawer
      variant="temporary"
      open={props.open}
      onClose={() => props.setOpen(false)} // close when clicking off the drawer
      onClick={() => props.setOpen(false)} // close after making a selection
      sx={{
        width: width,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: width,
          boxSizing: "border-box",
          backgroundImage: "none",
          borderRight: "1px solid",
          borderColor: "divider",
        },
      }}
    >
      <TopSpacer height={props.topSpacing} />
      <DrawerContent {...props} />
      <BottomSpacer height={props.bottomSpacing} />
    </Drawer>
  );
}

function toCssLength(value: number | string) {
  // sx reads numbers from 0 to 1 as percentages, so pass pixels explicitly.
  return typeof value === "number" ? `${value}px` : value;
}

function TopSpacer({ height }: { height?: number | string }) {
  return (
    <Box
      aria-hidden="true"
      sx={{
        height: toCssLength(height ?? DEFAULT_TOP_SPACING),
        flexShrink: 0,
      }}
    />
  );
}

function BottomSpacer({ height }: { height?: number | string }) {
  if (height === undefined) return null;
  return (
    <Box
      aria-hidden="true"
      sx={{ height: toCssLength(height), flexShrink: 0 }}
    />
  );
}

function DrawerContent(props: PrimaryNavProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        flex: 1,
      }}
    >
      <NavigationItems {...props} />
      {props.footerSlot && (
        <Box sx={{ flexShrink: 0 }}>
          <SectionDivider />
          <Box sx={{ pb: 1 }}>{props.footerSlot}</Box>
        </Box>
      )}
    </Box>
  );
}

function NavigationItems({
  navigation,
  open,
  afterNavSlot,
  activeKey,
  onItemClick,
}: PrimaryNavProps) {
  // Only one item looks selected. While an item's panel is shown, that item
  // is the one highlighted, even if the current page sits under another
  // item; aria-current still marks the current page.
  const panelItemActive = !!findItem(navigation, activeKey)?.subNav;

  return (
    <Box sx={{ overflow: "auto", flex: 1, minHeight: 0 }}>
      <List
        sx={{
          p: 1,
          flexDirection: "column",
        }}
      >
        {navigation.map((group, groupIndex) => (
          <Fragment key={groupIndex}>
            {groupIndex > 0 && <SectionDivider />}
            {group.navItems.map((item, itemIndex) => {
              const key = itemKey(groupIndex, itemIndex);
              return (
                <PrimaryNavItem
                  key={itemIndex}
                  definition={item}
                  sidebarOpen={open}
                  selected={
                    panelItemActive || item.subNav
                      ? key === activeKey
                      : item.selected
                  }
                  // A router link marks itself `.active` from the route; that
                  // highlight gives way to the item whose panel is shown.
                  ignoreActiveLink={panelItemActive && key !== activeKey}
                  onClick={(event) => onItemClick(key, item, event)}
                  itemKey={key}
                />
              );
            })}
          </Fragment>
        ))}
      </List>
      {afterNavSlot}
    </Box>
  );
}

function SectionDivider() {
  return (
    <Box sx={{ mb: 0.5 }}>
      <Divider />
    </Box>
  );
}

interface PrimaryNavItemProps {
  definition: NavItemDefinition;
  sidebarOpen: boolean;
  selected?: boolean;
  onClick: (event: MouseEvent) => void;
  itemKey: ItemKey;
  ignoreActiveLink?: boolean;
}

function PrimaryNavItem(props: PrimaryNavItemProps) {
  const item = props.definition;
  const open = props.sidebarOpen;
  const theme = useTheme();
  // On mobile the menu covers the page, so an item with a `subNav` only
  // drills into its panel, and the page changes once a page in it is chosen.
  const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));
  const linkProps =
    item.linkProps ?? (desktopLayout ? firstLink(item.subNav) : undefined);
  const ariaCurrent = item.selected
    ? "page"
    : hasSelectedDescendant(item)
      ? "true"
      : undefined;

  // On desktop an item with a `subNav` links to the first page in its panel.
  // A router NavLink sets its own aria-current, only while its route matches,
  // which would hide that the item holds the current page whenever another
  // page in the panel is open. Setting it after each commit keeps this item's
  // value.
  const buttonRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = buttonRef.current;
    if (!item.subNav || !element) return;
    if (ariaCurrent) element.setAttribute("aria-current", ariaCurrent);
    else element.removeAttribute("aria-current");
  });
  const icon = (
    <ListItemIcon
      sx={{
        minWidth: 32,
        width: 32,
        height: 32,
        justifyContent: "center",
        alignItems: "center",
        color: open ? "text.secondary" : "text.primary",
      }}
    >
      {item.icon}
    </ListItemIcon>
  );

  return (
    <ListItem disablePadding sx={{ mb: 0.5 }}>
      <ListItemButton
        {...linkProps}
        onClick={props.onClick}
        ref={buttonRef}
        selected={props.selected}
        aria-current={ariaCurrent}
        {...{ [ITEM_KEY_ATTRIBUTE]: props.itemKey }}
        sx={{
          p: 1,
          borderRadius: 2,
          [props.ignoreActiveLink
            ? "&.Mui-selected"
            : "&.active, &.Mui-selected"]: {
            bgcolor: "action.selected",
            color: "primary.onContainer",
          },
          gap: 1.5,
        }}
        aria-label={item.label}
      >
        {open ? (
          icon
        ) : (
          <Tooltip title={item.label} placement="right">
            {icon}
          </Tooltip>
        )}
        <ListItemText // always render but conditionally hide
          primary={item.label}
          slotProps={{ primary: { noWrap: true } }}
          sx={{
            overflow: "hidden",
            opacity: open ? 1 : 0,
            transition: (theme: Theme) =>
              theme.transitions.create("opacity", {
                duration: theme.transitions.duration.shorter,
              }),
          }}
        />
      </ListItemButton>
    </ListItem>
  );
}

type SubNavExpandButtonProps = {
  onClick: () => void;
  /** Defaults to "Expand navigation". */
  label?: string;
};

/**
 * Opens a collapsed `subNav` panel. Render it in your content, for example
 * beside the page title, while `subNavCollapsed` is true. It renders nothing
 * on mobile, where the panel doesn't collapse.
 */
function SubNavExpandButton(props: SubNavExpandButtonProps) {
  const theme = useTheme();
  const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));
  const label = props.label ?? "Expand navigation";

  if (!desktopLayout) return null;

  return (
    <Tooltip title={label}>
      <IconButton
        size="small"
        aria-label={label}
        onClick={props.onClick}
        {...{ [EXPAND_BUTTON_ATTRIBUTE]: "" }}
      >
        <PanelLeftOpen size={20} strokeWidth={1.75} aria-hidden />
      </IconButton>
    </Tooltip>
  );
}

export type {
  SidebarNavProps,
  Navigation,
  NavItemGroup,
  NavItemDefinition,
  SubNavDefinition,
  SubNavExpandButtonProps,
};
export { SidebarNav, SubNavExpandButton };
