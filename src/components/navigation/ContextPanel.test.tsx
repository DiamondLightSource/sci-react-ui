import { renderWithProviders } from "../../__test-utils__/helpers";
import { ContextPanel } from "./ContextPanel/ContextPanel";
import { screen } from "@testing-library/react";
import { ContextPanelSelection } from "./ContextPanel/types";

describe("ContextPanel header", () => {
  function renderContextPanel(
    items: number,
    totalCount: number,
    selectedIds: ContextPanelSelection,
    selectAll: boolean = true,
  ) {
    renderWithProviders(
      <ContextPanel
        title="Title"
        variant="cards"
        items={Array(items)
          .fill(0)
          .map((_, idx) => {
            return {
              id: `${idx}`,
              title: `${idx}`,
            };
          })}
        totalCount={totalCount}
        density="comfortable"
        interaction="select"
        selectedIds={selectedIds}
        onSelectedChange={(_) => {}}
        selectAll={selectAll}
      />,
    );
  }

  test("shows selection & loaded count", () => {
    const itemCount = 5;
    const totalCount = 10;
    const selectedIds = {
      0: true,
      1: true,
      2: false,
      3: false,
      4: true,
    };

    renderContextPanel(itemCount, totalCount, selectedIds);
    const selectedText = screen.getByText("3 selected");
    expect(selectedText).toBeInTheDocument();

    const loadedTotalText = screen.getByText(
      `${itemCount} of ${totalCount} loaded`,
    );
    expect(loadedTotalText).toBeInTheDocument();
  });

  //   test("shows selectAll", () => {
  //     renderContextPanel(5, 5, {}, true);

  //     const checkbox = screen.getByRole("checkbox", {
  //       name: "Select all",
  //     });
  //     expect(checkbox).toBeInTheDocument();
  //     expect(checkbox.getAttribute("checked")).toBe(false);
  //   });
});
