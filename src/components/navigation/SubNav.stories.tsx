import { ChartLine, Folder, ScanQrCode, SlidersHorizontal } from "lucide-react";
import { LucideIcon, SearchIcon, SettingsIcon } from "../datadisplay/Icons";
import {
  Box,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { PanelLeftClose } from "lucide-react";
import { SubNav } from "./SubNav";
import { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import { NavLink, MemoryRouter } from "react-router-dom";
import * as SidebarNavStories from "./SidebarNav.stories";

const meta: Meta<typeof SubNav> = {
  title: "Components/Navigation/SubNav",
  component: SubNav,
  decorators: [
    (Story, context) => (
      <MemoryRouter initialEntries={[context.parameters.initialPath ?? "/"]}>
        <Story />
      </MemoryRouter>
    ),
  ],
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `The content of a contextual secondary navigation panel: a header (\`title\`/back) plus a grouped, optionally-expandable list. Presentation-agnostic — it renders no Drawer or panel of its own. To use it as a panel beside the sidebar, give a SidebarNav item a \`subNav\` (see \`InSidebarNav\` below): SidebarNav then handles showing the panel, its collapse button and the mobile drill-down.

**Accessibility**: SidebarNav wraps this in a labelled \`<nav>\` landmark. When using it standalone, wrap it in a \`<nav>\` with an \`aria-label\` yourself, unless it already sits inside a navigation landmark.

- **\`beforeNavSlot\` / \`afterNavSlot\`**: rendered inside the scrollable area, before/after the item list.
- **\`footerSlot\`**: pinned to the bottom of the panel, outside the scrollable area.
- **\`titleEndSlot\`**: rendered at the end of the header row, beside the title.

**Using slots**
- There's no dedicated search prop. Put a search field in \`beforeNavSlot\` (see \`WithSlots\`) and filter \`groups\` yourself in response to its value.
- Reach for \`footerSlot\` for persistent actions (like settings or account links) that should stay visible regardless of scroll position; use \`afterNavSlot\` for content that's part of the same scrollable list.`,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const basicGroups = [
  {
    items: [
      {
        label: "Setup",
        linkProps: { to: "/1", component: NavLink },
      },
      {
        label: "Acquisition",
        linkProps: { to: "/2", component: NavLink },
      },
      {
        label: "Analysis",
        linkProps: { to: "/3", component: NavLink },
      },
    ],
  },
];

export const Basic: Story = {
  args: {
    groups: basicGroups,
  },
  parameters: {
    docs: {
      description: {
        story: "`dense` defaults to `true` - rows are compact by default.",
      },
    },
  },
};

export const Comfortable: Story = {
  args: {
    groups: basicGroups,
    dense: false,
  },
  parameters: {
    docs: {
      description: {
        story: "Set `dense={false}` for taller, more touch-friendly rows.",
      },
    },
  },
};

export const WithTitle: Story = {
  args: {
    title: "Experiments",
    groups: basicGroups,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows the header's `title`, with no back button or slots.",
      },
    },
  },
};

/** A dashed, tinted wrapper so it's obvious in the story which content is coming from a slot vs. the `groups` prop. */
const SlotOutline = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <Box
    sx={{
      m: 1,
      border: "1px dashed",
      borderColor: "divider",
      borderRadius: 2,
      bgcolor: "action.hover",
      overflow: "hidden",
    }}
  >
    <Typography
      variant="overline"
      color="text.secondary"
      sx={{ display: "block", px: 1.5, pt: 0.5 }}
    >
      {label}
    </Typography>
    {children}
  </Box>
);

const slotListItem = (icon: React.ReactNode, label: string, href: string) => (
  <List sx={{ p: 0.5, pt: 0 }}>
    <ListItem disablePadding>
      <ListItemButton href={href} sx={{ p: 1, borderRadius: 2, gap: 1.5 }}>
        <ListItemIcon sx={{ minWidth: 32 }}>{icon}</ListItemIcon>
        <ListItemText primary={label} />
      </ListItemButton>
    </ListItem>
  </List>
);

export const WithSlots: Story = {
  render: () => {
    const [value, setValue] = React.useState("");
    return (
      <SubNav
        title="Experiments"
        groups={basicGroups}
        titleEndSlot={
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{
              px: 1,
              border: "1px dashed",
              borderColor: "divider",
              borderRadius: 1,
              bgcolor: "action.hover",
            }}
          >
            titleEndSlot
          </Typography>
        }
        beforeNavSlot={
          <SlotOutline label="beforeNavSlot">
            <TextField
              fullWidth
              size="small"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Search items"
              sx={{ p: 1 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </SlotOutline>
        }
        afterNavSlot={
          <SlotOutline label="afterNavSlot">
            {slotListItem(
              <LucideIcon icon={Folder} fontSize="small" />,
              "Documentation",
              "https://www.example.com/docs",
            )}
          </SlotOutline>
        }
        footerSlot={
          <SlotOutline label="footerSlot">
            {slotListItem(
              <SettingsIcon fontSize="small" />,
              "Settings",
              "#settings",
            )}
          </SlotOutline>
        }
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "The dashed boxes are only there to highlight what each slot renders - they aren't part of the component. `titleEndSlot` renders at the end of the header row. `beforeNavSlot` (here, a search field) and `afterNavSlot` render inside the scrollable area, right before and after the item list; `SubNav` has no search logic of its own, so filtering `groups` in response to the value is entirely up to the consumer. `footerSlot` is pinned to the bottom of the panel, outside the scroll area.",
      },
    },
  },
};

const groupedGroups = [
  {
    subheader: "Recent",
    items: [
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
    subheader: "All experiments",
    items: [
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        linkProps: { to: "/3", component: NavLink },
      },
    ],
  },
];

export const GroupedWithSubheaders: Story = {
  args: {
    groups: groupedGroups,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Set `subheader` on a group in `groups` to label it - a divider is added between groups automatically.",
      },
    },
  },
};

const expandableGroups = [
  {
    items: [
      {
        label: "Analysis",
        icon: <LucideIcon icon={ChartLine} />,
        defaultExpanded: true,
        children: [{ label: "Run A" }, { label: "Run B" }],
      },
      {
        label: "Acquisition",
        icon: <LucideIcon icon={ScanQrCode} />,
        linkProps: { to: "/2", component: NavLink },
        children: [{ label: "Session 1" }],
      },
    ],
  },
];

export const WithExpandableItems: Story = {
  args: {
    groups: expandableGroups,
  },
  parameters: {
    docs: {
      description: {
        story:
          "One level of expand/collapse only, via each item's `children`. A row with both `linkProps` and `children` navigates and expands together on label click, or can be expanded on its own via the chevron. A selected item (or one with a selected child) auto-expands; set `defaultExpanded` to start a row open.",
      },
    },
  },
};

export const WithBackButton: Story = {
  args: {
    title: "Experiments",
    groups: basicGroups,
    onBack: () => {},
  },
  parameters: {
    docs: {
      description: {
        story:
          "`onBack` is normally supplied by SidebarNav on mobile to drill back to the primary sidebar, shown here in isolation.",
      },
    },
  },
};

export const WithTitleButton: Story = {
  args: {
    title: "Experiments",
    groups: basicGroups,
    titleEndSlot: (
      <Tooltip title="Collapse sidebar">
        <IconButton size="small" aria-label="Collapse sidebar" edge="end">
          <PanelLeftClose size={20} strokeWidth={1.75} aria-hidden />
        </IconButton>
      </Tooltip>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          "`titleEndSlot` sits at the end of the header row, typically holding the button that collapses the panel. Inside SidebarNav you don't need this: pass `subNavCollapsed`/`setSubNavCollapsed` and it adds its own collapse button, paired with a `SubNavExpandButton` in your content (see `InSidebarNav`).",
      },
    },
  },
};

export const InSidebarNav: Story = {
  render: SidebarNavStories.WithSubNav.render as unknown as Story["render"],
  parameters: {
    ...SidebarNavStories.WithSubNav.parameters,
    fullBleed: true,
    docs: {
      story: { inline: false, height: "600px" },
      description: {
        story:
          "The same story as [SidebarNav › With Sub Nav](?path=/story/components-navigation-sidebarnav--with-sub-nav), shown here for reference. Each SidebarNav item's `subNav` takes the same props as SubNav, except `onBack` and `titleEndSlot`, which SidebarNav supplies.",
      },
    },
  },
};
