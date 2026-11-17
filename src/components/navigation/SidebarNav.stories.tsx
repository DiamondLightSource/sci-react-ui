import { MenuIcon, SettingsIcon } from "../datadisplay/Icons";
import { SidebarNav } from "./SidebarNav";
import { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import {
  Box,
  Divider,
  IconButton,
  Toolbar,
  Typography,
} from "../MUI/MuiWrapped";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from "@mui/material";
import { Theme, useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Logo } from "../controls/Logo";
import { ColourSchemeButton } from "../controls/ColourSchemeButton";
import { User } from "../controls/User";
import { Navbar } from "./Navbar";
import { NavLink, MemoryRouter, type NavLinkProps } from "react-router-dom";
import { LucideIcon } from "../datadisplay/Icons";
import {
  Briefcase,
  ChartLine,
  Folder,
  History,
  PanelLeftClose,
  PanelLeftOpen,
  ScanQrCode,
  SlidersHorizontal,
} from "lucide-react";

const meta: Meta<typeof SidebarNav> = {
  title: "Components/Navigation/SidebarNav",
  component: SidebarNav,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  tags: ["autodocs"],
  parameters: {
    // SidebarNav's permanent Drawer is position:fixed on desktop - the story
    // canvas's default padding wrapper would otherwise misalign it against
    // the normal-flow content beside it.
    fullBleed: true,
    docs: {
      description: {
        component: `A collapsing/expanding sidebar for your app's primary navigation, with an optional contextual secondary panel alongside it.

- **\`topSpacing\`/\`bottomSpacing\`**: the space above and below the drawers/panels. \`topSpacing\` defaults to the MUI Toolbar height, to leave room for a fixed app bar; set \`topSpacing={0}\` if there's no app bar, or content is pushed down by an empty gap.
- **Without \`subNav\`**: renders the primary drawer alone. For normal screen sizes, the implementation uses MUI's permanent drawer toggling between two widths, showing either icon and text or just icon. For smaller screens, we use the temporary variant instead.
- **With \`subNav\`**: SidebarNav also owns the responsive coordination between the primary drawer and a secondary panel. On mobile only one drawer is visible at a time: opening the secondary panel drills in and hides the primary sidebar, with a back affordance to drill back out. On desktop both panels are shown side by side. Which primary item a secondary panel belongs to (e.g. "Setup" having its own sub-navigation) is entirely up to the consumer — SidebarNav only owns the responsive mechanics, not when the panel opens.

**Using an AppBar**
- Render your \`AppBar\` as a sibling of SidebarNav, with \`position="fixed"\` and a \`zIndex\` above \`theme.zIndex.drawer\` — MUI wants to draw a Drawer above everything else otherwise.
- Leave \`topSpacing\` unset so SidebarNav's drawers/panels line up below a Toolbar-height app bar, or set it to your app bar's height if it differs.
- Wire the AppBar's own menu button to toggle \`open\`, as shown in \`WithAppBar\`.

**Using SubNav**
- Only pass \`subNav\` for the primary items that actually have their own sub-navigation. Most items can have none.
- Drive \`subNavOpen\`/\`setSubNavOpen\` from whichever primary item is currently selected (see \`WithAppBarAndSubNav\`), not from SidebarNav itself. It only owns the responsive mechanics, not when the panel opens.
- Use \`SubNav\`'s own \`beforeNavSlot\`/\`afterNavSlot\`/\`footerSlot\` for content like search or quick actions inside the secondary panel, rather than reaching into its internals.`,
      },
      story: {
        height: "600px",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const standardLinks = [
  {
    navItems: [
      {
        label: "Setup",
        icon: <LucideIcon icon={SlidersHorizontal} />,
        linkProps: { href: "" },
      },
      {
        label: "Acquisition",
        icon: <LucideIcon icon={ScanQrCode} />,
        linkProps: { href: "" },
        selected: true,
      },
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        linkProps: { href: "" },
      },
    ],
  },
];

export const NormalLinks: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={standardLinks}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  args: {
    navigation: standardLinks,
  },
  parameters: {
    docs: {
      description: {
        story:
          "When using standard links, the caller must handle the selected state and set it to the correct item.",
      },
    },
  },
};

const reactRouterNavigation = [
  {
    navItems: [
      {
        label: "Setup",
        icon: <LucideIcon icon={SlidersHorizontal} />,
        linkProps: { to: "/1", component: NavLink },
      },
      {
        label: "Acquisition",
        icon: <LucideIcon icon={ScanQrCode} />,
        linkProps: { to: "/2", component: NavLink },
      },
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        linkProps: { to: "/3", component: NavLink },
      },
    ],
  },
  {
    navItems: [
      {
        label: "Organisation",
        icon: <LucideIcon icon={Briefcase} />,
        linkProps: { to: "/4", component: NavLink },
      },
    ],
  },
];

export const RouterLinks: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(false);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={reactRouterNavigation}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  args: {
    navigation: reactRouterNavigation,
  },
  parameters: {
    docs: {
      description: {
        story: "React Router NavLinks will handle selected state internally.",
      },
    },
  },
};

const groupedNavigation = [
  {
    navItems: [
      {
        label: "Setup",
        icon: <LucideIcon icon={SlidersHorizontal} />,
        linkProps: { to: "/1", component: NavLink },
      },
      {
        label: "Acquisition",
        icon: <LucideIcon icon={ScanQrCode} />,
        linkProps: { to: "/2", component: NavLink },
      },
    ],
  },
  {
    navItems: [
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        linkProps: { to: "/3", component: NavLink },
      },
      {
        label: "Data Browse",
        icon: <LucideIcon icon={Folder} />,
        linkProps: { to: "/4", component: NavLink },
      },
    ],
  },
  {
    navItems: [
      {
        label: "Log",
        icon: <LucideIcon icon={History} />,
        linkProps: { to: "/5", component: NavLink },
      },
    ],
  },
];

export const GroupedNavigation: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={groupedNavigation}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "Sections are grouped with dividers.",
      },
    },
  },
};

/** A dashed, tinted wrapper so it's obvious in the story which content is coming from a slot vs. the `navigation` prop. */
const SlotOutline = ({
  label,
  open,
  children,
}: {
  label: string;
  open: boolean;
  children: React.ReactNode;
}) => (
  <Box
    sx={{
      m: 1,
      mt: 0,
      border: "1px dashed",
      borderColor: "divider",
      borderRadius: 2,
      bgcolor: "action.hover",
      overflow: "hidden",
    }}
  >
    {open && (
      <Typography
        variant="overline"
        color="text.secondary"
        sx={{ display: "block", px: 1.5, pt: 0.5 }}
      >
        {label}
      </Typography>
    )}
    {children}
  </Box>
);

export const WithSlots: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={groupedNavigation}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
          afterNavSlot={
            <SlotOutline label="afterNavSlot" open={open}>
              <List sx={{ p: 0.5, pt: 0 }}>
                <ListItem disablePadding>
                  <ListItemButton
                    href="https://www.example.com/docs"
                    sx={{ p: 1, borderRadius: 2, gap: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <LucideIcon icon={Folder} />
                    </ListItemIcon>
                    <ListItemText
                      primary="Documentation"
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            </SlotOutline>
          }
          footerSlot={
            <SlotOutline label="footerSlot" open={open}>
              <List sx={{ p: 0.5, pt: 0 }}>
                <ListItem disablePadding>
                  <ListItemButton
                    href="#settings"
                    sx={{ p: 1, borderRadius: 2, gap: 1.5 }}
                  >
                    <ListItemIcon sx={{ minWidth: 32 }}>
                      <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary="Settings"
                      sx={{ opacity: open ? 1 : 0 }}
                    />
                  </ListItemButton>
                </ListItem>
              </List>
            </SlotOutline>
          }
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "The dashed boxes are only there to highlight what each slot renders - they aren't part of the component. afterNavSlot renders inside the scrollable area, right after the navigation items. footerSlot is pinned to the bottom of the drawer, outside the scroll area.",
      },
    },
  },
};

export const WithAppBar: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <Navbar
          surface="surface"
          variant="base"
          containerWidth={false}
          leftSlot={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <IconButton
                aria-label="menu"
                sx={{ color: "inherit" }}
                onClick={() => setOpen(!open)}
              >
                <MenuIcon />
              </IconButton>
              <Logo />
              <Divider orientation="vertical" flexItem sx={{ my: 1 }} />
              <Typography
                variant="h2Display"
                noWrap
                component="div"
                sx={{ fontSize: "var(--ds-type-h5-size)" }}
              >
                My App
              </Typography>
            </Box>
          }
          rightSlot={
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <ColourSchemeButton />
              <User
                onLogin={() => {}}
                onLogout={() => {}}
                user={{ name: "Name", fedid: "FedID" }}
              />
            </Box>
          }
          sx={(theme: Theme) => ({
            ...theme.mixins.toolbar,
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: theme.zIndex.drawer + 1,
          })}
        />

        <SidebarNav
          navigation={reactRouterNavigation}
          open={open}
          setOpen={setOpen}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Toolbar /> {/* spacer equal to the AppBar's height */}
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "MUI wants to draw a Drawer above everything, so in this example the Navbar's zIndex is increased. Clicking the menu icon toggles the sidebar open and closed. By default the drawer leaves a Toolbar-height space at the top for the app bar; set `topSpacing` to change it, or `topSpacing={0}` when there's no app bar.",
      },
    },
  },
};

const setupGroups = [
  {
    items: [
      {
        label: "General",
        linkProps: { to: "/setup/general", component: NavLink },
      },
      {
        label: "Devices",
        linkProps: { to: "/setup/devices", component: NavLink },
      },
      {
        label: "Permissions",
        linkProps: { to: "/setup/permissions", component: NavLink },
      },
    ],
  },
];

export const WithAppBarAndSubNav: Story = {
  render: () => {
    const theme = useTheme();
    const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));

    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [subNavOpen, setSubNavOpen] = React.useState(false);
    const [selectedItem, setSelectedItem] = React.useState<
      "setup" | "acquisition" | "analysis"
    >("acquisition");

    // Only "Setup" has an associated secondary panel, so its link opens it
    // and every other top-level link closes it.
    const makeNavLink = React.useCallback(
      (id: "setup" | "acquisition" | "analysis", opensSubNav: boolean) => {
        const Component = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
          (props, ref) => (
            <NavLink
              ref={ref}
              {...props}
              onClick={(e) => {
                props.onClick?.(e);
                setSubNavOpen(opensSubNav);
                setSelectedItem(id);
              }}
            />
          ),
        );
        Component.displayName = `${id}Link`;
        return Component;
      },
      [],
    );
    const SetupLink = React.useMemo(
      () => makeNavLink("setup", true),
      [makeNavLink],
    );
    const AcquisitionLink = React.useMemo(
      () => makeNavLink("acquisition", false),
      [makeNavLink],
    );
    const AnalysisLink = React.useMemo(
      () => makeNavLink("analysis", false),
      [makeNavLink],
    );

    // On desktop the secondary panel is persistent chrome for the active
    // section, so it should always match `selectedItem` - even if it was
    // closed while drilling into it on mobile (selecting "General" closes
    // the mobile overlay without changing `selectedItem`).
    React.useEffect(() => {
      if (desktopLayout) {
        setSubNavOpen(selectedItem === "setup");
      }
    }, [desktopLayout, selectedItem]);

    // Selecting a destination inside the secondary panel closes both panels
    // on mobile, dropping all the way to main content. No-op on desktop,
    // where the panel stays open side by side.
    const ChildLink = React.useMemo(() => {
      const Component = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
        (props, ref) => (
          <NavLink
            ref={ref}
            {...props}
            onClick={(e) => {
              props.onClick?.(e);
              if (!desktopLayout) {
                setSubNavOpen(false);
                setSidebarOpen(false);
              }
            }}
          />
        ),
      );
      Component.displayName = "ChildLink";
      return Component;
    }, [desktopLayout]);

    const setupGroupsWithChildLinks = React.useMemo(
      () => [
        {
          items: [
            {
              label: "General",
              linkProps: { to: "/setup/general", component: ChildLink },
            },
            {
              label: "Devices",
              linkProps: { to: "/setup/devices", component: ChildLink },
            },
            {
              label: "Permissions",
              linkProps: { to: "/setup/permissions", component: ChildLink },
            },
          ],
        },
      ],
      [ChildLink],
    );

    const navigation = [
      {
        navItems: [
          {
            label: "Setup",
            icon: <LucideIcon icon={SlidersHorizontal} />,
            linkProps: { to: "/1", component: SetupLink },
            selected: selectedItem === "setup",
          },
          {
            label: "Acquisition",
            icon: <LucideIcon icon={ScanQrCode} />,
            linkProps: { to: "/2", component: AcquisitionLink },
            selected: selectedItem === "acquisition",
          },
          {
            label: "Analysis",
            icon: <LucideIcon icon={ChartLine} />,
            linkProps: { to: "/3", component: AnalysisLink },
            selected: selectedItem === "analysis",
          },
        ],
      },
    ];

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <Navbar
          surface="surface"
          variant="base"
          containerWidth={false}
          leftSlot={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <IconButton
                aria-label="menu"
                sx={{ color: "inherit" }}
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <MenuIcon />
              </IconButton>
              <Logo />
              <Divider orientation="vertical" flexItem sx={{ my: 1 }} />
              <Typography
                variant="h2Display"
                noWrap
                component="div"
                sx={{ fontSize: "var(--ds-type-h5-size)" }}
              >
                My App
              </Typography>
            </Box>
          }
          rightSlot={
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <ColourSchemeButton />
              <User
                onLogin={() => {}}
                onLogout={() => {}}
                user={{ name: "Name", fedid: "FedID" }}
              />
            </Box>
          }
          sx={(theme: Theme) => ({
            ...theme.mixins.toolbar,
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: theme.zIndex.drawer + 1,
          })}
        />

        <SidebarNav
          navigation={navigation}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
          subNav={{ title: "Setup", groups: setupGroupsWithChildLinks }}
          subNavOpen={subNavOpen}
          setSubNavOpen={setSubNavOpen}
        />

        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Toolbar /> {/* spacer equal to the AppBar's height */}
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Clicking "Setup" opens its secondary panel; clicking any other top-level item closes it. On a mobile viewport this drills in and replaces the sidebar, with a back arrow in the panel\'s header to drill back out. On a desktop viewport the panel appears side by side with the sidebar.',
      },
    },
  },
};

const desktopSideBySideNavigation = [
  {
    navItems: [
      {
        label: "Setup",
        icon: <LucideIcon icon={SlidersHorizontal} />,
        linkProps: { to: "/1", component: NavLink },
        selected: true,
      },
      {
        label: "Acquisition",
        icon: <LucideIcon icon={ScanQrCode} />,
        linkProps: { to: "/2", component: NavLink },
      },
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        linkProps: { to: "/3", component: NavLink },
      },
    ],
  },
];

export const DesktopSideBySide: Story = {
  // Real state so the drawers stay closeable if autodocs' real browser
  // viewport narrows this below desktop width.
  render: () => {
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [subNavOpen, setSubNavOpen] = React.useState(true);

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={desktopSideBySideNavigation}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
          topSpacing={0}
          subNav={{ title: "Setup", groups: setupGroups }}
          subNavOpen={subNavOpen}
          setSubNavOpen={setSubNavOpen}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ p: 3 }}>
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
};

export const DesktopCollapsible: Story = {
  render: () => {
    const theme = useTheme();
    const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));

    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [subNavOpen, setSubNavOpen] = React.useState(true);

    // Pressing either button hides it, which would drop focus to the top of
    // the document, so carry it to the button that takes its place. Not on
    // first load, nor when the change comes from resizing the window.
    const moveFocus = React.useRef(false);
    const toggle = (open: boolean) => {
      moveFocus.current = true;
      setSubNavOpen(open);
    };
    React.useEffect(() => {
      if (!moveFocus.current) return;
      moveFocus.current = false;
      const target = subNavOpen
        ? document.querySelector<HTMLElement>("#hide-sub-nav")
        : document.getElementById("show-sub-nav");
      target?.focus({ preventScroll: true });
    }, [subNavOpen]);

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={desktopSideBySideNavigation}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
          topSpacing={0}
          subNav={{
            title: "Setup",
            groups: setupGroups,
            // On mobile the back arrow already closes the panel
            titleEndSlot: desktopLayout ? (
              <Tooltip title="Collapse sidebar">
                <IconButton
                  size="small"
                  id="hide-sub-nav"
                  aria-label="Collapse sidebar"
                  edge="end"
                  onClick={() => toggle(false)}
                >
                  <PanelLeftClose size={20} strokeWidth={1.75} aria-hidden />
                </IconButton>
              </Tooltip>
            ) : undefined,
          }}
          subNavOpen={subNavOpen}
          setSubNavOpen={setSubNavOpen}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0, p: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {desktopLayout && !subNavOpen && (
              <Tooltip title="Expand sidebar">
                <IconButton
                  id="show-sub-nav"
                  size="small"
                  aria-label="Expand sidebar"
                  onClick={() => toggle(true)}
                >
                  <PanelLeftOpen size={20} strokeWidth={1.75} aria-hidden />
                </IconButton>
              </Tooltip>
            )}
            <Typography variant="h5">Main content here</Typography>
          </Box>
        </Box>
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "On desktop, `titleEndSlot` carries a collapse button and the page title has the matching expand button beside it. Each press hides the button that was pressed, so the story moves focus to its counterpart rather than letting it fall to the top of the page. The collapse button is left out on mobile, where the back arrow already closes the panel.",
      },
    },
  },
};

export const CustomSpacing: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex" }}>
        <SidebarNav
          navigation={reactRouterNavigation}
          open={open}
          setOpen={setOpen}
          topSpacing={48}
          bottomSpacing={32}
          footerSlot={
            <Typography variant="body2" sx={{ p: 1 }}>
              Footer above reserved bottom space
            </Typography>
          }
        />
        <Box sx={{ p: 2 }}>
          <IconButton
            aria-label="Toggle navigation"
            onClick={() => setOpen(!open)}
          >
            <MenuIcon />
          </IconButton>
          <Typography>
            Set topSpacing and bottomSpacing in pixels to match a custom header
            and reserve space below the pinned footer.
          </Typography>
        </Box>
      </Box>
    );
  },
  args: {
    navigation: reactRouterNavigation,
  },
};
