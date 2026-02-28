import { Page, Locator } from "@playwright/test";

export class DashboardPage {
  private readonly page: Page;
  private readonly dashboardHeading: Locator;
  private readonly addCustInfoButton: Locator;
  private readonly browseInventoryButton: Locator;

  private readonly searchNameInput: Locator;
  private readonly statusesFilter: Locator;
  private readonly minAPRInput: Locator;
  private readonly maxAPRInput: Locator;

  private readonly table: Locator;
  private readonly tableRows: Locator;

  private readonly paginationInput: Locator;
  private readonly paginationTotal: Locator;
  private readonly paginationNextButton: Locator;
  private readonly paginationPreviousButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardHeading = this.page.getByRole("heading", {
      name: "Find Your Dream Car",
      exact: true,
    });
    this.addCustInfoButton = this.page.getByRole("button", {
      name: "Add Customer Info",
      exact: true,
    });
    this.browseInventoryButton = this.page.getByRole("button", {
      name: "Browse Inventory",
      exact: true,
    });

    this.searchNameInput = this.page.getByPlaceholder("Search by name...");
    this.statusesFilter = this.page.locator(".input-inline");
    this.minAPRInput = this.page.getByRole("spinbutton", {
      name: "min APR",
      exact: true,
    });
    this.maxAPRInput = this.page.getByRole("spinbutton", {
      name: "max APR",
      exact: true,
    });

    this.table = this.page.getByTestId("applications-table");
    this.tableRows = this.table
      .getByRole("row")
      .filter({ hasNot: this.page.getByRole("columnheader") });

    this.paginationInput = this.page.getByTestId("pagination-input");
    this.paginationTotal = this.page.getByTestId("pagination-total");
    this.paginationNextButton = this.page.getByRole("button", {
      name: "Next",
      exact: true,
    });
    this.paginationPreviousButton = this.page.getByRole("button", {
      name: "Previous",
      exact: true,
    });
  }
}
