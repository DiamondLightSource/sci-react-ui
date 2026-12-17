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
        component: `A collapsing/expanding sidebar for your app's primary navigation, with an optional contextual secondary panel alongside it.

- **\`topSpacing\`/\`bottomSpacing\`**: the space above and below the drawers/panels. \`topSpacing\` defaults to 48px, the height of \`Navbar\`, to leave room for a fixed app bar; set \`topSpacing={0}\` if there's no app bar, or content is pushed down by an empty gap.
- **Layout**: SidebarNav expects your layout to fill the viewport. Its drawer and panel are as tall as the screen, not as the element around them.
- **\`navigation\`** describes the navigation tree, up to three levels deep: sidebar items, then each item's \`subNav\` panel, then one level of \`children\` under the panel's items.
- **Without any \`subNav\`**: renders the primary drawer alone. For normal screen sizes, the implementation uses MUI's permanent drawer toggling between two widths, showing either icon and text or just icon. For smaller screens, we use the temporary variant instead.
- **With \`subNav\`**: SidebarNav shows the panel of the active sidebar item. On desktop the panel sits beside the sidebar. Pass \`subNavCollapsed\`/\`setSubNavCollapsed\` to give it a collapse button, and render a \`SubNavExpandButton\` in your content (for example beside the page title) while it's collapsed; without them the panel stays open. On mobile only one drawer is visible at a time: choosing an item with a \`subNav\` drills into its panel, and the back arrow or the device back action returns to the sidebar. Opening the menu while on a page inside a panel goes straight to that panel.

- **\`showMenuButton\`**: adds a show/hide button at the top of the sidebar, for apps without an app bar. On mobile the closed drawer can't hold it, so the app still needs its own button there (these stories show one on mobile only).

**Using an AppBar**
- Render your \`AppBar\` as a sibling of SidebarNav, with \`position="fixed"\` and a \`zIndex\` above \`theme.zIndex.drawer\` — MUI wants to draw a Drawer above everything else otherwise.
- Leave \`topSpacing\` unset so SidebarNav's drawers/panels line up below a \`Navbar\`, or set it to your app bar's height if it differs.
- Wire the AppBar's own menu button to toggle \`open\`, as shown in \`WithAppBar\`.

**Using SubNav**
- Give \`subNav\` only to the sidebar items that have their own sub-navigation. Most items can have none.
- A sidebar item has either \`linkProps\` or a \`subNav\`, never both: clicking an item with a \`subNav\` opens its panel and, on desktop, goes to the first page in it. On mobile it only drills into the panel, because the menu covers the page. Make that first link a page inside the app: a plain \`href\` to another site would take the user out of it. If the section needs a landing page of its own, make it the first item in the panel, for example "Overview", as Analysis does in these stories.
- The active sidebar item is the one that is \`selected\`, or that holds a \`selected\` item, so a deep link opens the right panel. A click switches panels straight away. With React Router, set \`selected\` from the current location, as these stories do. Only one sidebar item is highlighted: while a panel is shown, its item is, and the current page keeps \`aria-current\` for screen readers.
- Use the panel's own \`beforeNavSlot\`/\`afterNavSlot\`/\`footerSlot\` for content like search or quick actions, rather than reaching into its internals.`,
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
          "MUI wants to draw a Drawer above everything, so in this example the Navbar's zIndex is increased. Clicking the menu icon toggles the sidebar open and closed. By default the drawer leaves a 48px space at the top for the Navbar; set `topSpacing` to change it, or `topSpacing={0}` when there's no app bar.",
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
          '"Setup" and "Analysis" have a `subNav`; "Acquisition" and "Organisation" don\'t. The story starts on "General", so the Setup panel is open. Clicking "Setup" or "Analysis" opens its panel and goes to the first page in it; clicking an item without a panel closes the panel. Collapse the panel with the button beside its title; the app then shows a `SubNavExpandButton` beside the page title to open it again, and focus moves between the two buttons. On a mobile viewport, choosing "Setup" only drills into its panel, with a back arrow to return; because the story starts on "General", the menu opens straight into the Setup panel.',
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
