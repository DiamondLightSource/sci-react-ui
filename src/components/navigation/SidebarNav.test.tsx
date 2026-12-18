import { render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import {
  SidebarNav,
  SubNavExpandButton,
  type Navigation,
  type SubNavDefinition,
} from "./SidebarNav";
import {
  createMemoryRouter,
  MemoryRouter,
  NavLink,
  RouterProvider,
  useLocation,
} from "react-router-dom";
import userEvent from "@testing-library/user-event";
import useMediaQuery from "@mui/material/useMediaQuery";
import { addProviders } from "../../__test-utils__/helpers";

vi.mock("@mui/material/useMediaQuery");

const mockedUseMediaQuery = vi.mocked(useMediaQuery);

describe("SidebarNav", () => {
  describe("primary nav only (no subNav)", () => {
    const navigation: Navigation = [
      {
        navItems: [
          {
            label: "Setup",
            icon: <div data-testid="navicon1" />,
            linkProps: { component: NavLink, to: "/setup" },
          },
          {
            label: "Acquisition",
            icon: <div data-testid="navicon2" />,
            linkProps: { component: NavLink, to: "/acq" },
          },
          {
            label: "Analysis",
            icon: <div data-testid="navicon3" />,
            linkProps: { component: NavLink, to: "/analysis" },
          },
        ],
      },
      {
        navItems: [
          {
            label: "Organisation",
            icon: <div data-testid="navicon4" />,
            linkProps: { href: "https://www.example.com" },
          },
        ],
      },
    ];

    function renderSidenav(
      open: boolean,
      setOpen = vi.fn(),
      spacing: {
        topSpacing?: number | string;
        bottomSpacing?: number | string;
      } = {},
    ) {
      const router = createMemoryRouter([
        {
          path: "/",
          element: (
            <SidebarNav
              navigation={navigation}
              open={open}
              setOpen={setOpen}
              {...spacing}
            />
          ),
        },
      ]);
      render(<RouterProvider router={router} />);
    }

    describe("Desktop layout", () => {
      beforeEach(() => {
        mockedUseMediaQuery.mockReturnValue(true);
      });

      it("shows icons and names when open", () => {
        renderSidenav(true);

        const items = navigation[0].navItems;

        items.forEach((item) => {
          const button = screen.getByRole("link", { name: item.label });
          expect(button).toBeVisible();
          const label = screen.getByText(item.label);
          expect(label).toBeVisible();
        });
        ["navicon1", "navicon2", "navicon3", "navicon4"].forEach((id) =>
          expect(screen.getByTestId(id)).toBeVisible(),
        );
      });

      it("shows icons only when closed", () => {
        renderSidenav(false);
        const items = navigation[0].navItems;
        items.forEach((item) => {
          const button = screen.getByRole("link", { name: item.label });
          expect(button).toBeVisible(); // a11y-wise still visible
          const label = screen.getByText(item.label);
          expect(label).toBeInTheDocument(); // label exists but
          expect(label).not.toBeVisible(); // not visible
        });
        ["navicon1", "navicon2", "navicon3", "navicon4"].forEach((id) =>
          expect(screen.getByTestId(id)).toBeVisible(),
        );
      });

      it("shows tooltip on buttons when closed", async () => {
        renderSidenav(false);

        const icon = screen.getByTestId("navicon2");
        const user = userEvent.setup();
        await user.hover(icon);

        // notice we await because the tooltip appears after some time
        const tooltip = await screen.findByRole("tooltip", {
          name: "Acquisition",
        });
        expect(tooltip).toBeVisible();
      });

      it("shows no tooltip on buttons when open", async () => {
        renderSidenav(true);

        const icon = screen.getByTestId("navicon2");
        const user = userEvent.setup();
        await user.hover(icon);

        const tooltip = screen.queryByRole("tooltip", {
          name: "Acquisition",
        });
        expect(tooltip).not.toBeInTheDocument();
      });

      it("creates divider between nav sections", () => {
        renderSidenav(true);
        const divider = screen.queryByRole("separator");
        expect(divider).toBeInTheDocument();
      });

      it("leaves a Navbar-height space above the items when no spacing is supplied", () => {
        renderSidenav(true);

        const topSpacer =
          document.querySelector(".MuiDrawer-paper")?.firstElementChild;
        expect(getComputedStyle(topSpacer!).height).toBe("48px");
      });

      it("applies custom spacing while keeping the footer above the bottom spacer", () => {
        const router = createMemoryRouter([
          {
            path: "/",
            element: (
              <SidebarNav
                navigation={navigation}
                open={true}
                setOpen={vi.fn()}
                topSpacing={72}
                bottomSpacing="24px"
                footerSlot={<div data-testid="footer">User menu</div>}
              />
            ),
          },
        ]);
        render(<RouterProvider router={router} />);

        const paper = document.querySelector(".MuiDrawer-paper");
        const topSpacer = paper?.firstElementChild;
        const bottomSpacer = paper?.lastElementChild;
        const footer = screen.getByTestId("footer");

        expect(getComputedStyle(topSpacer!).height).toBe("72px");
        expect(getComputedStyle(bottomSpacer!).height).toBe("24px");
        expect(footer).toBeVisible();
        expect(
          footer.compareDocumentPosition(bottomSpacer!) &
            Node.DOCUMENT_POSITION_FOLLOWING,
        ).toBeTruthy();
      });

      it("shows a menu button that toggles the sidebar when showMenuButton is set", async () => {
        const user = userEvent.setup();
        const setOpen = vi.fn();
        const router = createMemoryRouter([
          {
            path: "/",
            element: (
              <SidebarNav
                navigation={navigation}
                open={true}
                setOpen={setOpen}
                showMenuButton
              />
            ),
          },
        ]);
        render(<RouterProvider router={router} />);

        const button = screen.getByRole("button", { name: "Collapse sidebar" });
        expect(button).toHaveAttribute("aria-expanded", "true");
        await user.hover(button);
        expect(
          await screen.findByRole("tooltip", { name: "Collapse sidebar" }),
        ).toBeVisible();

        await user.click(button);
        expect(setOpen).toHaveBeenCalledWith(false);
      });

      it("has no menu button by default", () => {
        renderSidenav(true);
        expect(
          screen.queryByRole("button", { name: "Collapse sidebar" }),
        ).not.toBeInTheDocument();
      });

      it("renders afterNavSlot after the navigation items", () => {
        const router = createMemoryRouter([
          {
            path: "/",
            element: (
              <SidebarNav
                navigation={navigation}
                open={true}
                setOpen={vi.fn()}
                afterNavSlot={<div data-testid="after-nav">Extra links</div>}
              />
            ),
          },
        ]);
        render(<RouterProvider router={router} />);

        expect(screen.getByTestId("after-nav")).toBeVisible();
      });

      it("renders footerSlot", () => {
        const router = createMemoryRouter([
          {
            path: "/",
            element: (
              <SidebarNav
                navigation={navigation}
                open={true}
                setOpen={vi.fn()}
                footerSlot={<div data-testid="footer">User menu</div>}
              />
            ),
          },
        ]);
        render(<RouterProvider router={router} />);

        expect(screen.getByTestId("footer")).toBeVisible();
      });

      it("renders internal and external links with correct href", () => {
        // even though specified differently, ultimately both types
        // should have the correct href attribute
        renderSidenav(true);

        const externalLink = screen.getByRole("link", {
          name: "Organisation",
        });
        expect(externalLink).toHaveAttribute("href", "https://www.example.com");

        const internalLink = screen.getByRole("link", { name: "Setup" });
        expect(internalLink).toHaveAttribute("href", "/setup");
      });
    });

    describe("Mobile layout", () => {
      beforeEach(() => {
        mockedUseMediaQuery.mockReturnValue(false);
      });

      it("renders temporary drawer", () => {
        renderSidenav(true);

        // Drawer paper is rendered
        expect(document.querySelector(".MuiDrawer-root")).toBeInTheDocument();

        // nav content is visible
        expect(screen.getByText("Setup")).toBeVisible();
      });

      it("is not visible when the drawer is closed", () => {
        renderSidenav(false);

        expect(screen.queryByText("Setup")).not.toBeInTheDocument();
        expect(
          screen.queryByRole("link", { name: "Setup" }),
        ).not.toBeInTheDocument();
      });

      it("is visible when the drawer is open", () => {
        renderSidenav(true);

        expect(screen.getByText("Setup")).toBeVisible();
        expect(screen.getByTestId("navicon1")).toBeVisible();
      });

      it("applies custom top and bottom spacing", () => {
        renderSidenav(true, vi.fn(), {
          topSpacing: "48px",
          bottomSpacing: 32,
        });

        const paper = document.querySelector(".MuiDrawer-paper");
        const topSpacer = paper?.firstElementChild;
        const bottomSpacer = paper?.lastElementChild;

        expect(getComputedStyle(topSpacer!).height).toBe("48px");
        expect(getComputedStyle(bottomSpacer!).height).toBe("32px");
      });

      it("treats small numeric spacing as pixels, not percentages", () => {
        renderSidenav(true, vi.fn(), { topSpacing: 1, bottomSpacing: 0.5 });

        const paper = document.querySelector(".MuiDrawer-paper");
        expect(getComputedStyle(paper!.firstElementChild!).height).toBe("1px");
        expect(getComputedStyle(paper!.lastElementChild!).height).toBe("0.5px");
      });

      it("closes the drawer when a nav item is clicked", async () => {
        const user = userEvent.setup();
        const setOpen = vi.fn();

        renderSidenav(true, setOpen);

        await user.click(screen.getByRole("link", { name: "Setup" }));

        expect(setOpen).toHaveBeenCalledWith(false);
      });

      it("closes the drawer when the backdrop is clicked", async () => {
        const user = userEvent.setup();
        const setOpen = vi.fn();

        renderSidenav(true, setOpen);

        // backdrop is rendered by MUI in portal
        const backdrop = document.querySelector(".MuiBackdrop-root");
        expect(backdrop).toBeInTheDocument();

        await user.click(backdrop!);

        expect(setOpen).toHaveBeenCalledWith(false);
      });
    });
  });

  describe("with subNav in the navigation tree", () => {
    const setupSubNav: SubNavDefinition = {
      title: "Setup",
      groups: [
        {
          items: [
            {
              label: "General",
              linkProps: { component: NavLink, to: "/setup/general" },
            },
            {
              label: "Devices",
              children: [
                {
                  label: "Detector",
                  linkProps: { component: NavLink, to: "/setup/detector" },
                },
              ],
            },
          ],
        },
      ],
    };

    const analysisSubNav: SubNavDefinition = {
      title: "Analysis",
      groups: [
        {
          items: [
            {
              label: "Runs",
              linkProps: { component: NavLink, to: "/analysis/runs" },
            },
          ],
        },
      ],
    };

    type Selection =
      "general" | "permissions" | "detector" | "acquisition" | "none";

    function buildNavigation(selected: Selection = "none"): Navigation {
      return [
        {
          navItems: [
            {
              label: "Setup",
              icon: <div />,
              subNav: {
                ...setupSubNav,
                groups: [
                  {
                    items: [
                      {
                        label: "General",
                        linkProps: { component: NavLink, to: "/setup/general" },
                        selected: selected === "general",
                      },
                      {
                        label: "Devices",
                        children: [
                          {
                            label: "Detector",
                            linkProps: {
                              component: NavLink,
                              to: "/setup/detector",
                            },
                            selected: selected === "detector",
                          },
                        ],
                      },
                      {
                        label: "Permissions",
                        linkProps: {
                          component: NavLink,
                          to: "/setup/permissions",
                        },
                        selected: selected === "permissions",
                      },
                    ],
                  },
                ],
              },
            },
            {
              label: "Acquisition",
              icon: <div />,
              linkProps: { component: NavLink, to: "/acq" },
              selected: selected === "acquisition",
            },
            {
              label: "Analysis",
              icon: <div />,
              subNav: analysisSubNav,
            },
          ],
        },
      ];
    }

    function Harness({
      selected,
      onSetOpen,
      collapsible = true,
      topSpacing,
      bottomSpacing,
    }: {
      selected?: Selection;
      onSetOpen?: (open: boolean) => void;
      collapsible?: boolean;
      topSpacing?: number;
      bottomSpacing?: number;
    }) {
      const [open, setOpen] = useState(true);
      const [collapsed, setCollapsed] = useState(false);
      return (
        <>
          <SidebarNav
            navigation={buildNavigation(selected)}
            open={open}
            setOpen={(value) => {
              onSetOpen?.(value);
              setOpen(value);
            }}
            topSpacing={topSpacing}
            bottomSpacing={bottomSpacing}
            {...(collapsible && {
              subNavCollapsed: collapsed,
              setSubNavCollapsed: setCollapsed,
            })}
          />
          <main>
            <button onClick={() => setOpen(true)}>Open menu</button>
            {collapsed && (
              <SubNavExpandButton onClick={() => setCollapsed(false)} />
            )}
          </main>
        </>
      );
    }

    function renderHarness(
      props: React.ComponentProps<typeof Harness> = {},
      initialPath = "/",
    ) {
      const wrap = (p: React.ComponentProps<typeof Harness>) =>
        addProviders(
          <MemoryRouter initialEntries={[initialPath]}>
            <Harness {...p} />
          </MemoryRouter>,
        );
      const result = render(wrap(props));
      return {
        ...result,
        rerenderWith: (next: React.ComponentProps<typeof Harness>) =>
          result.rerender(wrap(next)),
      };
    }

    const panelHeading = (name: string) =>
      screen.queryByRole("heading", { name });

    describe("Desktop layout", () => {
      beforeEach(() => {
        mockedUseMediaQuery.mockReturnValue(true);
      });

      it("shows no panel when no item with a subNav is selected", () => {
        renderHarness();

        expect(screen.getByRole("link", { name: "Setup" })).toBeVisible();
        expect(panelHeading("Setup")).not.toBeInTheDocument();
      });

      it("opens the panel of the item that holds the selected item", () => {
        renderHarness({ selected: "general" });

        expect(panelHeading("Setup")).toBeVisible();
        expect(
          screen.getByRole("navigation", { name: "Setup navigation" }),
        ).toBeVisible();
        expect(screen.getByRole("link", { name: "Setup" })).toHaveClass(
          "Mui-selected",
        );
      });

      it("opens an item's panel when the item is clicked", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("link", { name: "Setup" }));

        expect(panelHeading("Setup")).toBeVisible();
        expect(screen.getByRole("link", { name: "General" })).toBeVisible();
      });

      it("switches panels when another item with a subNav is clicked", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(screen.getByRole("link", { name: "Analysis" }));

        expect(panelHeading("Analysis")).toBeVisible();
        expect(panelHeading("Setup")).not.toBeInTheDocument();
      });

      it("closes the panel when an item without a subNav is clicked", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(screen.getByRole("link", { name: "Acquisition" }));

        expect(panelHeading("Setup")).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Setup" })).not.toHaveClass(
          "Mui-selected",
        );
      });

      it("follows a change of selection in the navigation data", () => {
        const { rerenderWith } = renderHarness({ selected: "acquisition" });
        expect(panelHeading("Setup")).not.toBeInTheDocument();

        rerenderWith({ selected: "general" });

        expect(panelHeading("Setup")).toBeVisible();
      });

      it("collapses the panel and moves focus to the expand button", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(
          screen.getByRole("button", { name: "Collapse Setup navigation" }),
        );

        expect(screen.getByText("Setup", { selector: "h2" })).not.toBeVisible();
        const expand = screen.getByRole("button", {
          name: "Expand navigation",
        });
        await waitFor(() => expect(expand).toHaveFocus());
      });

      it("expands the panel again and moves focus to the collapse button", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(
          screen.getByRole("button", { name: "Collapse Setup navigation" }),
        );
        await user.click(
          screen.getByRole("button", { name: "Expand navigation" }),
        );

        expect(panelHeading("Setup")).toBeVisible();
        expect(
          screen.queryByRole("button", { name: "Expand navigation" }),
        ).not.toBeInTheDocument();
        await waitFor(() =>
          expect(
            screen.getByRole("button", { name: "Collapse Setup navigation" }),
          ).toHaveFocus(),
        );
      });

      it("drops the collapsed state when the active item has no panel", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(
          screen.getByRole("button", { name: "Collapse Setup navigation" }),
        );
        await user.click(screen.getByRole("link", { name: "Acquisition" }));

        await waitFor(() =>
          expect(
            screen.queryByRole("button", { name: "Expand navigation" }),
          ).not.toBeInTheDocument(),
        );
      });

      it("expands a collapsed panel when its item is clicked again", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(
          screen.getByRole("button", { name: "Collapse Setup navigation" }),
        );
        await user.click(screen.getByRole("link", { name: "Setup" }));

        expect(panelHeading("Setup")).toBeVisible();
      });

      it("follows a move to another page under the same item after another panel was opened", async () => {
        const user = userEvent.setup();
        const { rerenderWith } = renderHarness({ selected: "general" });

        await user.click(screen.getByRole("link", { name: "Analysis" }));
        expect(panelHeading("Analysis")).toBeVisible();

        rerenderWith({ selected: "permissions" });

        expect(panelHeading("Setup")).toBeVisible();
        expect(panelHeading("Analysis")).not.toBeInTheDocument();
      });

      it("highlights only the item whose panel is shown", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "acquisition" });
        const acquisition = screen.getByRole("link", { name: "Acquisition" });
        expect(acquisition).toHaveClass("Mui-selected");

        await user.click(screen.getByRole("link", { name: "Setup" }));

        expect(screen.getByRole("link", { name: "Setup" })).toHaveClass(
          "Mui-selected",
        );
        expect(acquisition).not.toHaveClass("Mui-selected");
      });

      it("goes to the first page in an item's panel when the item is clicked", async () => {
        const user = userEvent.setup();
        renderHarness({}, "/acq");
        const acquisition = screen.getByRole("link", { name: "Acquisition" });
        expect(acquisition).toHaveClass("active");

        await user.click(screen.getByRole("link", { name: "Setup" }));

        expect(acquisition).not.toHaveClass("active");
        expect(screen.getByRole("link", { name: "General" })).toHaveClass(
          "active",
        );
        expect(panelHeading("Setup")).toBeVisible();
      });

      it("links an item to the first link in its panel", () => {
        renderHarness();

        expect(screen.getByRole("link", { name: "Setup" })).toHaveAttribute(
          "href",
          "/setup/general",
        );
        expect(screen.getByRole("link", { name: "Analysis" })).toHaveAttribute(
          "href",
          "/analysis/runs",
        );
      });

      it("closes the panel when the selection is cleared", () => {
        const { rerenderWith } = renderHarness({ selected: "general" });

        rerenderWith({ selected: "none" });

        expect(panelHeading("Setup")).not.toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Setup" })).not.toHaveClass(
          "Mui-selected",
        );
      });

      it("doesn't carry expanded rows over to another panel", async () => {
        const user = userEvent.setup();
        const navigation: Navigation = [
          {
            navItems: [
              {
                label: "A",
                icon: <div />,
                subNav: {
                  title: "A",
                  groups: [
                    {
                      items: [
                        {
                          label: "A1",
                          children: [{ label: "A1x", selected: true }],
                        },
                      ],
                    },
                  ],
                },
              },
              {
                label: "B",
                icon: <div />,
                subNav: {
                  title: "B",
                  groups: [
                    { items: [{ label: "B1", children: [{ label: "B1x" }] }] },
                  ],
                },
              },
            ],
          },
        ];
        render(
          addProviders(
            <SidebarNav navigation={navigation} open setOpen={vi.fn()} />,
          ),
        );
        expect(
          screen.getByRole("button", { name: "Collapse A1" }),
        ).toBeVisible();

        await user.click(screen.getByRole("button", { name: "B" }));

        expect(screen.getByRole("button", { name: "Expand B1" })).toBeVisible();
        expect(screen.queryByText("B1x")).not.toBeInTheDocument();
      });

      it("marks the items that lead to the current page", () => {
        // Detector is a NavLink, which sets its own aria-current from the
        // route; SubNav's tests cover aria-current="page" on plain links.
        renderHarness({ selected: "detector" });

        expect(screen.getByRole("button", { name: "Devices" })).toHaveAttribute(
          "aria-current",
          "true",
        );
        expect(screen.getByRole("link", { name: "Setup" })).toHaveAttribute(
          "aria-current",
          "true",
        );
        expect(
          screen.getByRole("link", { name: "Acquisition" }),
        ).not.toHaveAttribute("aria-current");
      });

      it("applies topSpacing and bottomSpacing to the panel", () => {
        renderHarness({
          selected: "general",
          topSpacing: 40,
          bottomSpacing: 20,
        });

        const panel = screen.getByRole("navigation", {
          name: "Setup navigation",
        });
        const column = panel.firstElementChild!;
        const sticky = column.lastElementChild!;
        expect(getComputedStyle(column.firstElementChild!).height).toBe("40px");
        expect(getComputedStyle(sticky.lastElementChild!).height).toBe("20px");
        expect(getComputedStyle(sticky).position).toBe("sticky");
        expect(getComputedStyle(sticky).top).toBe("40px");
        expect(getComputedStyle(sticky).height).toBe("calc(100dvh - 40px)");
      });

      it("sticks the panel below a Navbar-height space when topSpacing is unset", () => {
        renderHarness({ selected: "general" });

        const panel = screen.getByRole("navigation", {
          name: "Setup navigation",
        });
        const column = panel.firstElementChild!;
        const sticky = column.lastElementChild!;
        expect(getComputedStyle(column.firstElementChild!).height).toBe("48px");
        expect(getComputedStyle(sticky).top).toBe("48px");
      });

      it("has no collapse button without setSubNavCollapsed", () => {
        renderHarness({ selected: "general", collapsible: false });

        expect(panelHeading("Setup")).toBeVisible();
        expect(
          screen.queryByRole("button", { name: "Collapse Setup navigation" }),
        ).not.toBeInTheDocument();
      });
      it("keeps an item whose panel has no links a button that opens it in place", async () => {
        const user = userEvent.setup();
        const navigation: Navigation = [
          {
            navItems: [
              {
                label: "Acquisition",
                icon: <div />,
                linkProps: { component: NavLink, to: "/acq" },
              },
              {
                label: "Tools",
                icon: <div />,
                subNav: {
                  title: "Tools",
                  groups: [{ items: [{ label: "Calculator" }] }],
                },
              },
            ],
          },
        ];
        render(
          addProviders(
            <MemoryRouter initialEntries={["/acq"]}>
              <SidebarNav navigation={navigation} open setOpen={vi.fn()} />
            </MemoryRouter>,
          ),
        );
        const acquisition = screen.getByRole("link", { name: "Acquisition" });
        const unselected = getComputedStyle(
          screen.getByRole("button", { name: "Tools" }),
        ).backgroundColor;
        expect(getComputedStyle(acquisition).backgroundColor).not.toBe(
          unselected,
        );

        await user.click(screen.getByRole("button", { name: "Tools" }));

        expect(panelHeading("Tools")).toBeVisible();
        expect(acquisition).toHaveClass("active");
        expect(getComputedStyle(acquisition).backgroundColor).toBe(unselected);
        expect(acquisition).toHaveAttribute("aria-current", "page");
      });

      it("keeps marking an item that holds the current page as the route changes", async () => {
        const user = userEvent.setup();
        function RoutedHarness() {
          const { pathname } = useLocation();
          const page = (label: string, to: string) => ({
            label,
            linkProps: { component: NavLink, to },
            selected: pathname === to,
          });
          return (
            <SidebarNav
              navigation={[
                {
                  navItems: [
                    { icon: <div />, ...page("Acquisition", "/acq") },
                    {
                      label: "Setup",
                      icon: <div />,
                      subNav: {
                        title: "Setup",
                        groups: [
                          {
                            items: [
                              page("General", "/setup/general"),
                              page("Permissions", "/setup/permissions"),
                            ],
                          },
                        ],
                      },
                    },
                  ],
                },
              ]}
              open
              setOpen={vi.fn()}
            />
          );
        }
        render(
          addProviders(
            <MemoryRouter initialEntries={["/acq"]}>
              <RoutedHarness />
            </MemoryRouter>,
          ),
        );
        const setup = screen.getByRole("link", { name: "Setup" });
        expect(setup).not.toHaveAttribute("aria-current");

        await user.click(setup);
        expect(screen.getByRole("link", { name: "General" })).toHaveClass(
          "Mui-selected",
        );
        expect(setup).toHaveAttribute("aria-current", "true");

        await user.click(screen.getByRole("link", { name: "Permissions" }));
        expect(setup).not.toHaveClass("active");
        expect(setup).toHaveAttribute("aria-current", "true");
      });
    });

    describe("Mobile layout", () => {
      beforeEach(() => {
        mockedUseMediaQuery.mockReturnValue(false);
        // Tests that end while drilled in leave their entry behind.
        window.history.replaceState(null, "");
      });

      it("opens at the sidebar when the selected item has no panel", () => {
        renderHarness({ selected: "acquisition" });

        expect(screen.getByRole("button", { name: "Setup" })).toBeVisible();
        expect(panelHeading("Setup")).not.toBeInTheDocument();
      });

      it("only drills into a panel when its item is tapped, without changing page", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "acquisition" }, "/acq");

        await user.click(screen.getByRole("button", { name: "Setup" }));

        expect(panelHeading("Setup")).toBeVisible();
        expect(screen.getByRole("link", { name: "General" })).not.toHaveClass(
          "active",
        );
      });

      it("opens straight into the panel when the current page is inside it", async () => {
        renderHarness({ selected: "general" });

        expect(panelHeading("Setup")).toBeVisible();
        expect(screen.getByRole("link", { name: "General" })).toHaveClass(
          "Mui-selected",
        );
        expect(
          screen.queryByRole("button", { name: "Setup" }),
        ).not.toBeInTheDocument();
      });

      it("opens into the panel again after the menu was closed from it", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(document.querySelector(".MuiBackdrop-root")!);
        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );

        await user.click(screen.getByRole("button", { name: "Open menu" }));

        expect(
          await screen.findByRole("heading", { name: "Setup" }),
        ).toBeVisible();
      });

      it("still drills back to the sidebar from a panel it opened into", async () => {
        const user = userEvent.setup();
        renderHarness({ selected: "general" });

        await user.click(screen.getByRole("button", { name: "Back" }));

        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );
        expect(screen.getByRole("button", { name: "Setup" })).toBeVisible();
      });

      it("drills into the panel in place of the sidebar when its item is clicked", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));

        await waitFor(() =>
          expect(
            screen.queryByRole("button", { name: "Setup" }),
          ).not.toBeInTheDocument(),
        );
        expect(panelHeading("Setup")).toBeVisible();
        expect(
          screen.getByRole("navigation", { name: "Setup navigation" }),
        ).toBeVisible();
        expect(
          screen.queryByRole("button", { name: "Collapse Setup navigation" }),
        ).not.toBeInTheDocument();
      });

      it("drills back to the sidebar via the back button", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));
        await user.click(screen.getByRole("button", { name: "Back" }));

        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );
        expect(screen.getByRole("button", { name: "Setup" })).toBeVisible();
      });

      it("drills back to the sidebar on a popstate event", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));
        expect(panelHeading("Setup")).toBeVisible();

        // SidebarNav pushed a history entry when it drilled in, so this is
        // the event a real device/browser back action fires.
        window.dispatchEvent(new PopStateEvent("popstate"));

        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );
        expect(screen.getByRole("button", { name: "Setup" })).toBeVisible();
      });

      it("closes both drawers when a link in the panel is clicked", async () => {
        const user = userEvent.setup();
        const onSetOpen = vi.fn();
        renderHarness({ onSetOpen });

        await user.click(screen.getByRole("button", { name: "Setup" }));
        await user.click(screen.getByRole("link", { name: "General" }));

        expect(onSetOpen).toHaveBeenLastCalledWith(false);
        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );
        expect(screen.queryByText("Acquisition")).not.toBeInTheDocument();
      });

      it("keeps the panel open when a row is only expanded", async () => {
        const user = userEvent.setup();
        const onSetOpen = vi.fn();
        renderHarness({ onSetOpen });

        await user.click(screen.getByRole("button", { name: "Setup" }));
        await user.click(screen.getByRole("button", { name: "Devices" }));

        expect(onSetOpen).not.toHaveBeenCalled();
        expect(screen.getByRole("link", { name: "Detector" })).toBeVisible();
      });

      it("takes its history entry off again when drilling out with the back arrow", async () => {
        const user = userEvent.setup();
        renderHarness();
        const startLength = window.history.length;

        for (let cycle = 0; cycle < 3; cycle++) {
          await user.click(screen.getByRole("button", { name: "Setup" }));
          expect(window.history.state?.sidebarNavSubNavOpen).toBe(true);
          await user.click(screen.getByRole("button", { name: "Back" }));
          await waitFor(() =>
            expect(window.history.state?.sidebarNavSubNavOpen).toBeFalsy(),
          );
          await waitFor(() =>
            expect(panelHeading("Setup")).not.toBeInTheDocument(),
          );
        }

        // Each new entry replaces the one taken off, so the history doesn't grow.
        expect(window.history.length).toBeLessThanOrEqual(startLength + 1);
      });

      it("takes its history entry off when the backdrop closes the panel", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));
        await user.click(document.querySelector(".MuiBackdrop-root")!);

        await waitFor(() =>
          expect(window.history.state?.sidebarNavSubNavOpen).toBeFalsy(),
        );
      });

      it("returns focus to the sidebar item after drilling out", async () => {
        const user = userEvent.setup();
        renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));
        await user.click(screen.getByRole("button", { name: "Back" }));

        await waitFor(() =>
          expect(screen.getByRole("button", { name: "Setup" })).toHaveFocus(),
        );
      });

      it("moves the panel beside the sidebar and drops its history entry when resized to desktop", async () => {
        const user = userEvent.setup();
        const { rerenderWith } = renderHarness();

        await user.click(screen.getByRole("button", { name: "Setup" }));
        mockedUseMediaQuery.mockReturnValue(true);
        rerenderWith({});

        await waitFor(() =>
          expect(window.history.state?.sidebarNavSubNavOpen).toBeFalsy(),
        );
        expect(screen.getByRole("link", { name: "Setup" })).toBeVisible();
        expect(panelHeading("Setup")).toBeVisible();
      });

      it("applies topSpacing and bottomSpacing to the panel drawer", async () => {
        const user = userEvent.setup();
        renderHarness({ topSpacing: 40, bottomSpacing: 20 });

        await user.click(screen.getByRole("button", { name: "Setup" }));

        const paper = screen
          .getByRole("navigation", { name: "Setup navigation" })
          .closest(".MuiDrawer-paper")!;
        expect(getComputedStyle(paper.firstElementChild!).height).toBe("40px");
        expect(getComputedStyle(paper.lastElementChild!).height).toBe("20px");
      });

      it("closes both drawers when the backdrop is clicked", async () => {
        const user = userEvent.setup();
        const onSetOpen = vi.fn();
        renderHarness({ onSetOpen });

        await user.click(screen.getByRole("button", { name: "Setup" }));
        const backdrop = document.querySelector(".MuiBackdrop-root");
        await user.click(backdrop!);

        expect(onSetOpen).toHaveBeenLastCalledWith(false);
        await waitFor(() =>
          expect(panelHeading("Setup")).not.toBeInTheDocument(),
        );
      });
    });
  });
});
