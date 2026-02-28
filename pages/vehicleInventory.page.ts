import { Page, Locator } from "@playwright/test";

export class VehicleInventoryPage {
  private readonly page: Page;

  private readonly availableCarsTitle: Locator;
  private readonly nextButton: Locator;

  private readonly yearDropdownButton: Locator;
  private readonly makeDropdownButton: Locator;
  private readonly modelDropdownButton: Locator;
  private readonly trimDropdownButton: Locator;
  private readonly vinInput: Locator;
  private readonly mileageSlider: Locator;
  private readonly conditionDropdown: Locator;

  private readonly carCard: Locator;
  private readonly firstCarCard: Locator;
  private readonly carCardBody: Locator;
  private readonly carYMMT: Locator;
  private readonly carMeta: Locator;
  private readonly carVIN: Locator;
  private readonly carMSRP: Locator;
  private readonly carViewDetailsButton: Locator;

  private readonly carDetailsModal: Locator;
  private readonly carDetailsModalYMMT: Locator;
  private readonly carDetailsModalPrice: Locator;
  private readonly carDetailsModalVIN: Locator;
  private readonly carDetailsModalColor: Locator;
  private readonly carDetailsModalCondition: Locator;
  private readonly carDetailsModalMileage: Locator;
  private readonly carDetailsModalCloseButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.availableCarsTitle = this.page.getByRole("heading", {
      name: "Available Vehicles",
    });
    this.nextButton = this.page.getByRole("button", {
      name: "Next: Add Accessories",
      exact: true,
    });

    this.yearDropdownButton = this.page.getByRole("button", {
      name: "Year",
      exact: true,
    });
    this.makeDropdownButton = this.page.getByRole("button", {
      name: "Make",
      exact: true,
    });
    this.modelDropdownButton = this.page.getByRole("button", {
      name: "Model",
      exact: true,
    });
    this.trimDropdownButton = this.page.getByRole("button", {
      name: "Trim",
      exact: true,
    });
    this.vinInput = this.page.getByTestId("vin-search");
    this.mileageSlider = this.page.getByTestId("mileage-filter");
    this.conditionDropdown = this.page.getByTestId("condition-filter");

    this.carCard = this.page.locator('[data-testid^="vehicle-card-"]'); //Check for the partial match of data-testid

    this.firstCarCard = this.carCard.first();
    this.carCardBody = this.firstCarCard.getByTestId("glasscard-body");
    this.carYMMT = this.carCardBody.locator(".ui-inventory-card-title");
    this.carMeta = this.carCardBody.locator(".ui-inventory-card-meta");
    this.carVIN = this.carCardBody.locator(".ui-inventory-card-vin");
    this.carMSRP = this.carCardBody.locator(".ui-inventory-card-price");
    this.carViewDetailsButton = this.firstCarCard.getByRole("button", {
      name: "View Details",
      exact: true,
    });

    this.carDetailsModal = this.page.getByTestId("car-details-modal-panel");
    this.carDetailsModalYMMT = this.carDetailsModal.getByRole("heading", {
      level: 2,
    }); //Level 2 for <h2>
    this.carDetailsModalPrice = this.carDetailsModal
      .getByTestId("car-details-modal-price")
      .locator(".ui-modal-price-value");
    this.carDetailsModalVIN = this.getCarDetailsInModal("VIN");
    this.carDetailsModalColor = this.getCarDetailsInModal("Color");
    this.carDetailsModalCondition = this.getCarDetailsInModal("Condition");
    this.carDetailsModalMileage = this.getCarDetailsInModal("Mileage");
    this.carDetailsModalCloseButton = this.page.getByTestId(
      "car-details-modal-close",
    );
  }
  private getCarDetailsInModal(label: string): Locator {
    const specGrid = this.page.getByTestId("car-details-modal-spec-grid");
    return specGrid
      .locator("div")
      .filter({ has: specGrid.getByText(label, { exact: true }) })
      .locator(".ui-modal-spec-value");
  }
}
