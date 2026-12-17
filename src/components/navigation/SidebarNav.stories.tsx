import { MenuIcon, SettingsIcon } from "../datadisplay/Icons";
import { SidebarNav, SubNavExpandButton, type Navigation } from "./SidebarNav";
import { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import { Box, Divider, IconButton, Typography } from "../MUI/MuiWrapped";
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
import {
  NavLink,
  MemoryRouter,
  useLocation,
  type NavLinkProps,
} from "react-router-dom";
import { LucideIcon } from "../datadisplay/Icons";
import {
  Briefcase,
  ChartLine,
  Folder,
  History,
  ScanQrCode,
  SlidersHorizontal,
} from "lucide-react";

const meta: Meta<typeof SidebarNav> = {
  title: "Components/Navigation/SidebarNav",
  component: SidebarNav,
  decorators: [
    (Story, context) => (
      <MemoryRouter initialEntries={[context.parameters.initialPath ?? "/"]}>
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
        component: `Primary navigation for your app, with an optional secondary panel beside it. Your layout should fill the viewport: the drawers are as tall as the screen.

- **\`navigation\`**: the tree, up to three levels deep: sidebar items, each item's \`subNav\` panel, and \`children\` under the panel's items.
- **\`topSpacing\`**: defaults to 48px, the height of \`Navbar\`. Set it to \`0\` with no app bar.
- **\`showMenuButton\`**: a show/hide button for apps without an app bar. On mobile the app still needs its own.

**With an AppBar**
- Give it \`position="fixed"\` and a \`zIndex\` above \`theme.zIndex.drawer\`, or the drawer is drawn over it.
- Set \`topSpacing\` only if it isn't 48px high.
- Wire its menu button to toggle \`open\`, as in \`WithAppBar\`.

**With SubNav**
- An item has \`linkProps\` or a \`subNav\`, not both. Clicking a \`subNav\` item opens its panel, and on desktop goes to its first page, such as an "Overview".
- Set \`selected\` from the current route, so the right panel opens.
- \`setSubNavCollapsed\` adds a collapse button; show a \`SubNavExpandButton\` while collapsed.`,
      },
      // In an iframe, not inline: the drawer and panel are as tall as the
      // viewport, and inline that is the whole browser window, not 600px.
      story: {
        inline: false,
        height: "600px",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The app's own show/hide button for the sidebar. In stories without an app
 * bar, SidebarNav's `showMenuButton` covers desktop, so this shows on mobile
 * only, where the closed drawer can't hold its own button.
 */
const MenuToggle = ({
  open,
  onClick,
  mobileOnly,
}: {
  open: boolean;
  onClick: () => void;
  mobileOnly?: boolean;
}) => {
  const theme = useTheme();
  const desktopLayout = useMediaQuery(theme.breakpoints.up("sm"));
  if (mobileOnly && desktopLayout) return null;

  const label = open ? "Hide navigation" : "Show navigation";
  return (
    <Tooltip title={label}>
      <IconButton
        aria-label={label}
        sx={{ color: "inherit" }}
        onClick={onClick}
      >
        <MenuIcon />
      </IconButton>
    </Tooltip>
  );
};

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
          showMenuButton
        />
        <Box sx={{ p: 2 }}>
          <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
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
          showMenuButton
        />
        <Box sx={{ p: 2 }}>
          <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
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
          showMenuButton
        />
        <Box sx={{ p: 2 }}>
          <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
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
          showMenuButton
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
          <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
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

const DemoAppBar = ({
  open,
  onMenuClick,
}: {
  open: boolean;
  onMenuClick: () => void;
}) => (
  <Navbar
    surface="surface"
    variant="base"
    containerWidth={false}
    leftSlot={
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
        <MenuToggle open={open} onClick={onMenuClick} />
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
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: theme.zIndex.drawer + 1,
    })}
  />
);

export const WithAppBar: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <DemoAppBar open={open} onMenuClick={() => setOpen(!open)} />

        <SidebarNav
          navigation={reactRouterNavigation}
          open={open}
          setOpen={setOpen}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ height: 48 }} />{" "}
          {/* spacer equal to the Navbar's height */}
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
          "The `Navbar`'s `zIndex` is raised above the drawer, and its menu button toggles the sidebar.",
      },
    },
  },
};

// A plain NavLink is also active on every page below its path, which would
// highlight "Overview" alongside the run that is open.
const ExactNavLink = React.forwardRef<HTMLAnchorElement, NavLinkProps>(
  (props, ref) => <NavLink ref={ref} end {...props} />,
);
ExactNavLink.displayName = "ExactNavLink";

/**
 * A three-level navigation tree. `selected` comes from the current route, the
 * way an app using React Router would set it, so the matching panel opens on
 * load and follows navigation.
 */
function useSubNavNavigation(): Navigation {
  const { pathname } = useLocation();
  const link = (to: string) => ({ to, component: NavLink });
  const at = (to: string) => pathname === to;

  return [
    {
      navItems: [
        {
          label: "Setup",
          icon: <LucideIcon icon={SlidersHorizontal} />,
          subNav: {
            title: "Setup",
            groups: [
              {
                items: [
                  {
                    label: "General",
                    linkProps: link("/setup/general"),
                    selected: at("/setup/general"),
                  },
                  {
                    label: "Devices",
                    children: [
                      {
                        label: "Detector",
                        linkProps: link("/setup/devices/detector"),
                        selected: at("/setup/devices/detector"),
                      },
                      {
                        label: "Motors",
                        linkProps: link("/setup/devices/motors"),
                        selected: at("/setup/devices/motors"),
                      },
                    ],
                  },
                  {
                    label: "Permissions",
                    linkProps: link("/setup/permissions"),
                    selected: at("/setup/permissions"),
                  },
                ],
              },
            ],
          },
        },
        {
          label: "Acquisition",
          icon: <LucideIcon icon={ScanQrCode} />,
          linkProps: link("/acquisition"),
          selected: at("/acquisition"),
        },
        {
          label: "Analysis",
          icon: <LucideIcon icon={ChartLine} />,
          subNav: {
            title: "Analysis",
            groups: [
              {
                items: [
                  {
                    label: "Overview",
                    linkProps: { to: "/analysis", component: ExactNavLink },
                    selected: at("/analysis"),
                  },
                ],
              },
              {
                subheader: "Recent",
                items: [
                  {
                    label: "Run 42",
                    linkProps: link("/analysis/42"),
                    selected: at("/analysis/42"),
                  },
                  {
                    label: "Run 41",
                    linkProps: link("/analysis/41"),
                    selected: at("/analysis/41"),
                  },
                ],
              },
              {
                subheader: "Archive",
                items: [
                  {
                    label: "2025 runs",
                    linkProps: link("/analysis/2025"),
                    selected: at("/analysis/2025"),
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      navItems: [
        {
          label: "Organisation",
          icon: <LucideIcon icon={Briefcase} />,
          linkProps: link("/organisation"),
          selected: at("/organisation"),
        },
      ],
    },
  ];
}

const CurrentPage = ({ titleStart }: { titleStart?: React.ReactNode }) => {
  const { pathname } = useLocation();
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {titleStart}
        <Typography variant="h5">Main content here</Typography>
      </Box>
      <Typography color="text.secondary">Current route: {pathname}</Typography>
    </Box>
  );
};

export const WithSubNav: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    const [subNavCollapsed, setSubNavCollapsed] = React.useState(false);
    const navigation = useSubNavNavigation();

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={navigation}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
          showMenuButton
          subNavCollapsed={subNavCollapsed}
          setSubNavCollapsed={setSubNavCollapsed}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ px: 2, pt: 2 }}>
            <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
          </Box>
          <CurrentPage
            titleStart={
              subNavCollapsed && (
                <SubNavExpandButton onClick={() => setSubNavCollapsed(false)} />
              )
            }
          />
        </Box>
      </Box>
    );
  },
  parameters: {
    initialPath: "/setup/general",
    docs: {
      description: {
        story:
          '"Setup" and "Analysis" have a `subNav`; "Acquisition" and "Organisation" don\'t. The story starts on "General", so the Setup panel is open. Collapse the panel with the button beside its title, and open it again with the `SubNavExpandButton` beside the page title. At a phone width, the menu opens straight into the Setup panel.',
      },
    },
  },
};

export const WithAppBarAndSubNav: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    const [subNavCollapsed, setSubNavCollapsed] = React.useState(false);
    const navigation = useSubNavNavigation();

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <DemoAppBar open={open} onMenuClick={() => setOpen(!open)} />
        <SidebarNav
          navigation={navigation}
          open={open}
          setOpen={setOpen}
          subNavCollapsed={subNavCollapsed}
          setSubNavCollapsed={setSubNavCollapsed}
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ height: 48 }} />{" "}
          {/* spacer equal to the Navbar's height */}
          <CurrentPage
            titleStart={
              subNavCollapsed && (
                <SubNavExpandButton onClick={() => setSubNavCollapsed(false)} />
              )
            }
          />
        </Box>
      </Box>
    );
  },
  parameters: {
    initialPath: "/analysis/42",
    docs: {
      description: {
        story:
          "The same navigation tree under an app bar, starting on Run 42 so the Analysis panel is open. The menu button toggles the sidebar; on mobile it also closes an open panel.",
      },
    },
  },
};

export const SubNavAlwaysOpen: Story = {
  render: () => {
    const [open, setOpen] = React.useState(true);
    const navigation = useSubNavNavigation();

    return (
      <Box sx={{ display: "flex", minHeight: "100%" }}>
        <SidebarNav
          navigation={navigation}
          open={open}
          setOpen={setOpen}
          topSpacing={0}
          showMenuButton
        />
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ px: 2, pt: 2 }}>
            <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
          </Box>
          <CurrentPage />
        </Box>
      </Box>
    );
  },
  parameters: {
    initialPath: "/setup/devices/detector",
    docs: {
      description: {
        story:
          "Without `setSubNavCollapsed` the panel has no collapse button and stays open while its sidebar item is active. The story starts on Detector, a third-level item, so Setup's panel opens with Devices expanded.",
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
          showMenuButton
          bottomSpacing={32}
          footerSlot={
            <Typography variant="body2" sx={{ p: 1 }}>
              Footer above reserved bottom space
            </Typography>
          }
        />
        <Box sx={{ p: 2 }}>
          <MenuToggle open={open} onClick={() => setOpen(!open)} mobileOnly />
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
