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
} from "@mui/material";
import { Theme } from "@mui/material/styles";
import { Logo } from "../controls/Logo";
import { ColourSchemeButton } from "../controls/ColourSchemeButton";
import { User } from "../controls/User";
import { Navbar } from "./Navbar";
import { NavLink, MemoryRouter } from "react-router-dom";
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
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  tags: ["autodocs"],
  parameters: {
    docs: {
      disable: true,
      pages: {},
      description: {
        component: `
A collapsing/expanding sidebar for your app's primary navigation.

For normal screen sizes, the implementation uses MUI's permanent drawer toggling between two widths showing either icon and text or just icon.
For smaller screens, we use the temporary variant instead.`,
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
      <Box sx={{ display: "flex" }}>
        <SidebarNav navigation={standardLinks} open={open} setOpen={setOpen} />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
          <Typography>
            When using standard links, the caller must handle the selected state
            and set it to the correct item.
          </Typography>
        </Box>
      </Box>
    );
  },
  args: {
    navigation: standardLinks,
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
      <Box sx={{ display: "flex" }}>
        <SidebarNav
          navigation={reactRouterNavigation}
          open={open}
          setOpen={setOpen}
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
          <Typography>
            React Router <em>NavLinks</em> will handle selected state
            internally.
          </Typography>
        </Box>
      </Box>
    );
  },
  args: {
    navigation: reactRouterNavigation,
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
      <Box sx={{ display: "flex" }}>
        <SidebarNav
          navigation={groupedNavigation}
          open={open}
          setOpen={setOpen}
        />
        <Box sx={{ p: 2 }}>
          <IconButton onClick={() => setOpen(!open)}>
            <MenuIcon />
          </IconButton>
          <Typography>Sections are grouped with dividers.</Typography>
        </Box>
      </Box>
    );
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
      <Box sx={{ display: "flex" }}>
        <SidebarNav
          navigation={groupedNavigation}
          open={open}
          setOpen={setOpen}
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
          <Typography>
            Adds slots to the navbar, boxes are only there to highlight what
            each slot renders, they aren&apos;t part of the component.{" "}
            <em>afterNavSlot</em> renders inside the scrollable area, right
            after the navigation items. <em>footerSlot</em> is pinned to the
            bottom of the drawer, outside the scroll area.
          </Typography>
        </Box>
      </Box>
    );
  },
};

export const WithAppBar: Story = {
  render: (_args) => {
    const [open, setOpen] = React.useState(true);
    return (
      <Box sx={{ display: "flex" }}>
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
        <Box>
          <Toolbar />
          <Typography>
            MUI wants to draw a Drawer above everything, so in this example the
            Navbar&apos;s zIndex is increased.
          </Typography>
        </Box>
      </Box>
    );
  },
  parameters: {
    // SidebarNav's permanent Drawer is position:fixed on desktop - the story
    // canvas's default padding wrapper would otherwise misalign it against
    // the normal-flow main content beside it.
    fullBleed: true,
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
