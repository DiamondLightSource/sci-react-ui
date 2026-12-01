import { Meta, StoryObj } from "@storybook/react-webpack5";
import { ContextPanel } from "./ContextPanel/ContextPanel";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { ContextPanelSelection } from "./ContextPanel/types";

const meta: Meta = {
  title: "Components/Navigation/ContextPanel",
  component: ContextPanel,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `Description of ContextPanel here...

  The \`ContextPanel\` supports different types of interactions, set by the \`interaction\` prop.
* \`view\`: click a card to show it in the workspace. One card at a time. No checkboxes.
* \`view-and-select\`: click a card to show it. Tick its checkbox to select it for actions (compare, delete, export). The two are separate: clicking a card does not change the ticks, and ticking a card does not change what is shown.
* \`select\`: clicking the card and ticking the checkbox do the same thing. Many cards can be selected, and the app decides what to do with them, for example show them all. Checkboxes are optional here.`,
      },
    },
  },
} satisfies Meta<typeof ContextPanel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ViewAndSelect: Story = {
  args: {
    title: "View and Select",
    selectAll: true,
    totalCount: 3,
  },
  render: (args) => {
    const [selected, setSelected] = useState<ContextPanelSelection>({});
    const [shown, setShown] = useState<string | null>(null);

    // To satisfy the type checker
    const argsTyped = args as {
      title: string;
      selectAll: boolean;
      totalCount: number;
    };
    return (
      <Box maxWidth={360}>
        <ContextPanel
          {...argsTyped}
          variant="cards"
          items={[
            {
              title: "012401 Fermat map - sA",
              id: "012401",
              metadata: [
                {
                  key: "data_type",
                  value: (
                    <Typography variant="meta" noWrap color="text.secondary">
                      Raw
                    </Typography>
                  ),
                },
                {
                  key: "scan_type",
                  value: (
                    <Typography variant="meta" noWrap color="text.secondary">
                      Fly
                    </Typography>
                  ),
                },
                {
                  key: "energy",
                  value: (
                    <Typography variant="meta" noWrap color="text.secondary">
                      707 eV
                    </Typography>
                  ),
                },
                {
                  key: "size",
                  value: (
                    <Typography variant="meta" noWrap color="text.secondary">
                      34 x 26 um
                    </Typography>
                  ),
                },
                {
                  key: "point_count",
                  value: (
                    <Typography variant="meta" noWrap color="text.secondary">
                      1,200 pts
                    </Typography>
                  ),
                },
              ],
              status: {
                label: "Running",
                intent: "info",
              },
              footer: {
                start: (
                  <Typography variant="meta" color="text.secondary">
                    R. Chen
                  </Typography>
                ),
                end: (
                  <Typography variant="meta" color="text.secondary">
                    09:14 · 00:12:54
                  </Typography>
                ),
              },
            },
            {
              title: "Title2",
              id: "id2",
              subtitle: "subtitle2",
            },
            {
              title: "Title3",
              id: "id3",
              subtitle: "subtitle3",
              status: {
                label: "Complete",
                intent: "success",
              },
              metadata: [
                {
                  key: "metadata1",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata here...
                    </Typography>
                  ),
                  label: "Metadata here...",
                },
                {
                  key: "metadata2",
                  value: (
                    <Typography variant="meta" noWrap>
                      More things...
                    </Typography>
                  ),
                  label: "label2",
                },
                {
                  key: "metadata3",
                  value: (
                    <Typography variant="meta" noWrap>
                      Even more things...
                    </Typography>
                  ),
                  label: "label3",
                },
                {
                  key: "metadata4",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata4 here...
                    </Typography>
                  ),
                  label: "label4",
                },
              ],
              actions: [
                {
                  key: "action1",
                  label: "action1",
                  onClick: () => {},
                },
                {
                  key: "action2",
                  label: "action2",
                  onClick: () => {},
                },
              ],
              tags: ["tag1", "tag2", "tag3", "tag4"],
              footer: {
                start: <Typography variant="meta">Footer start</Typography>,
                end: <Typography variant="meta">Footer end</Typography>,
              },
            },
          ]}
          density="comfortable"
          interaction="view-and-select"
          shownId={shown}
          onShownChange={setShown}
          selectedIds={selected}
          onSelectedChange={setSelected}
        />
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "ContextPanel things...",
      },
    },
  },
};

export const Select: Story = {
  args: {
    title: "Select",
    selectAll: true,
    totalCount: 3,
    checkboxes: true,
  },

  render: (args) => {
    const [selected, setSelected] = useState<ContextPanelSelection>({});
    const argsTyped = args as {
      title: string;
      selectAll: boolean;
      totalCount: number;
      checkboxes: boolean;
    };
    return (
      <Box maxWidth={360}>
        <ContextPanel
          {...argsTyped}
          variant="cards"
          items={[
            {
              title: "Title1",
              id: "id1",
              subtitle: "subtitle1",
            },
            {
              title: "Title2",
              id: "id2",
              subtitle: "subtitle2",
            },
            {
              title: "Title3",
              id: "id3",
              subtitle: "subtitle3",
              status: {
                label: "Complete",
                intent: "success",
              },
              metadata: [
                {
                  key: "metadata1",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata here...
                    </Typography>
                  ),
                  label: "Metadata here...",
                },
                {
                  key: "metadata2",
                  value: (
                    <Typography variant="meta" noWrap>
                      More things...
                    </Typography>
                  ),
                  label: "label2",
                },
                {
                  key: "metadata3",
                  value: (
                    <Typography variant="meta" noWrap>
                      Even more things...
                    </Typography>
                  ),
                  label: "label3",
                },
                {
                  key: "metadata4",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata4 here...
                    </Typography>
                  ),
                  label: "label4",
                },
              ],
              actions: [
                {
                  key: "action1",
                  label: "action1",
                  onClick: () => {},
                },
                {
                  key: "action2",
                  label: "action2",
                  onClick: () => {},
                },
              ],
              tags: ["tag1", "tag2", "tag3", "tag4"],
              footer: {
                start: <Typography variant="meta">Footer start</Typography>,
                end: <Typography variant="meta">Footer end</Typography>,
              },
            },
          ]}
          density="comfortable"
          interaction="select"
          selectedIds={selected}
          onSelectedChange={setSelected}
        />
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "ContextPanel things...",
      },
    },
  },
};

export const View: Story = {
  render: (_args) => {
    // const [selected, setSelected] = useState<ContextPanelSelection>({});
    const [shown, setShown] = useState<string | null>(null);
    return (
      <Box maxWidth={360}>
        <ContextPanel
          title="Scans"
          variant="cards"
          items={[
            {
              title: "Title1",
              id: "id1",
              subtitle: "subtitle1",
            },
            {
              title: "Title2",
              id: "id2",
              subtitle: "subtitle2",
            },
            {
              title: "Title3",
              id: "id3",
              subtitle: "subtitle3",
              status: {
                label: "Complete",
                intent: "success",
              },
              metadata: [
                {
                  key: "metadata1",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata here
                    </Typography>
                  ),
                  label: "Metadata here",
                },
                {
                  key: "metadata2",
                  value: (
                    <Typography variant="meta" noWrap>
                      More things
                    </Typography>
                  ),
                  label: "label2",
                },
                {
                  key: "metadata3",
                  value: (
                    <Typography variant="meta" noWrap>
                      Even more things
                    </Typography>
                  ),
                  label: "label3",
                },
                {
                  key: "metadata4",
                  value: (
                    <Typography variant="meta" noWrap>
                      Metadata4 here
                    </Typography>
                  ),
                  label: "label4",
                },
              ],
              actions: [
                {
                  key: "action1",
                  label: "action1",
                  onClick: () => {},
                },
                {
                  key: "action2",
                  label: "action2",
                  onClick: () => {},
                },
              ],
              tags: ["tag1", "tag2", "tag3", "tag4"],
              footer: {
                start: <Typography variant="meta">Footer start</Typography>,
                end: <Typography variant="meta">Footer end</Typography>,
              },
            },
          ]}
          totalCount={3}
          density="comfortable"
          interaction="view"
          shownId={shown}
          onShownChange={setShown}
        />
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story: "ContextPanel things...",
      },
    },
  },
};

export const EmptyList: Story = {
  args: {
    title: "Empty list",
    totalCountLeft: 0,
    totalCountRight: 1,
    emptyMessage: "No scans yet. (totalCount = 0)",
    noResultsMessage: "No scans match. (totalCount > 0)",
  },
  render: (args) => {
    const argsTyped = args as {
      title: string;
      totalCountLeft: number;
      totalCountRight: number;
      emptyMessage: string | undefined;
      noResultsMessage: string | undefined;
    };
    return (
      <Stack direction="row" spacing={2}>
        <ContextPanel
          title={argsTyped.title}
          variant="cards"
          items={[]}
          density="comfortable"
          interaction="view"
          shownId={null}
          onShownChange={() => {}}
          totalCount={argsTyped.totalCountLeft}
          emptyMessage={argsTyped.emptyMessage}
          noResultsMessage={argsTyped.noResultsMessage}
          noResultsAction={
            <Button variant="outlined" color="inherit">
              Clear filters
            </Button>
          }
        />
        <ContextPanel
          title={argsTyped.title}
          variant="cards"
          items={[]}
          density="comfortable"
          interaction="view"
          shownId={null}
          onShownChange={() => {}}
          totalCount={argsTyped.totalCountRight}
          emptyMessage={argsTyped.emptyMessage}
          noResultsMessage={argsTyped.noResultsMessage}
          noResultsAction={
            <Button variant="outlined" color="inherit">
              Clear filters
            </Button>
          }
        />
      </Stack>
    );
  },
  parameters: {
    docs: {
      description: {
        story: `The \`ContextPanel\` can be set to display:
* an \`emptyMessage\` when \`items.length = 0\` \`totalCount = 0\`.
* a \`noResultsMessage\` and \`noResultsAction\` when \`items.length = 0\` but \`totalCount > 0\`.`,
      },
    },
  },
};

export const WithControlsAndFooter: Story = {
  render: (_args) => {
    const [selected, setSelected] = useState<ContextPanelSelection>({});
    const [shown, setShown] = useState<string | null>(null);
    return (
      <Box
        maxWidth={360}
        maxHeight={600}
        display="flex"
        flexDirection="column"
        sx={{
          border: 1,
          borderColor: "divider",
        }}
      >
        <ContextPanel
          title="Scans"
          variant="cards"
          items={Array(20)
            .fill(0)
            .map((_, idx) => {
              return {
                title: "012401 Fermat map - sA",
                id: `${idx}`,
                metadata: [
                  {
                    key: "data_type",
                    value: (
                      <Typography variant="meta" noWrap color="text.secondary">
                        Raw
                      </Typography>
                    ),
                  },
                  {
                    key: "scan_type",
                    value: (
                      <Typography variant="meta" noWrap color="text.secondary">
                        Fly
                      </Typography>
                    ),
                  },
                  {
                    key: "energy",
                    value: (
                      <Typography variant="meta" noWrap color="text.secondary">
                        707 eV
                      </Typography>
                    ),
                  },
                  {
                    key: "size",
                    value: (
                      <Typography variant="meta" noWrap color="text.secondary">
                        34 x 26 um
                      </Typography>
                    ),
                  },
                  {
                    key: "point_count",
                    value: (
                      <Typography variant="meta" noWrap color="text.secondary">
                        1,200 pts
                      </Typography>
                    ),
                  },
                ],
                status: {
                  label: "Running",
                  intent: "info",
                },
                footer: {
                  start: (
                    <Typography variant="meta" color="text.secondary">
                      R. Chen
                    </Typography>
                  ),
                  end: (
                    <Typography variant="meta" color="text.secondary">
                      09:14 · 00:12:54
                    </Typography>
                  ),
                },
              };
            })}
          totalCount={20}
          density="comfortable"
          interaction="view-and-select"
          shownId={shown}
          onShownChange={setShown}
          selectedIds={selected}
          onSelectedChange={setSelected}
          selectAll
          controls={
            <>
              <Stack
                spacing={1}
                direction="row"
                sx={{ px: 1, paddingTop: 1, paddingBottom: 0.5, flexShrink: 0 }}
              >
                <TextField
                  size="small"
                  type="search"
                  placeholder="Scan number"
                  fullWidth
                />
                <Button
                  color="inherit"
                  variant="outlined"
                  sx={{ flexShrink: 0 }}
                >
                  Search
                </Button>
              </Stack>
            </>
          }
          footer={
            <Typography
              variant="meta"
              p={1}
              sx={{
                borderTop: 1,
                borderColor: "divider",
              }}
            >
              ContextPanel footer
            </Typography>
          }
        />
      </Box>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          "The `ContextPanel` can be supplied with optional `controls` and `footer` props.",
      },
    },
  },
};
