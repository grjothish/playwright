import { Page, Locator, expect } from "@playwright/test";
import { getRandomValue } from "../utils/generateDummyData";
import { VehicleDetails } from "../types/vehicleDetails";
import { parsePrice } from "../utils/paymentUtils";

export class PaymentsPage {
  private readonly page: Page;
  private readonly paymentOptionsTitle: Locator;
  private readonly vehicleSummaryTitle: Locator;
  private readonly vehiclePriceValue: Locator;

  private readonly accessoriesLabel: Locator;
  private readonly accessoriesTotalPrice: Locator;
  private readonly accessoriesList: Locator;

  private readonly downpaymentInput: Locator;
  private readonly termSelectDropDown: Locator;
  private readonly paymentAprTooltipIcon: Locator;
  private readonly paymentAprTooltip: Locator;
  private readonly paymentApr: Locator;

  private readonly vehicleYMMT: Locator;
  private readonly vehicleVin: Locator;
  private readonly vehicleMileageColor: Locator;
  private readonly vehicleMSRP: Locator;

  private readonly estMonthlyPayment: Locator;
  private readonly termInMonthlyPayment: Locator;

  private readonly proceedToApplicationButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.paymentOptionsTitle = this.page.getByRole("heading", {
      name: "Payment Options",
      level: 2,
      exact: true,
    });
    this.vehicleSummaryTitle = this.page.getByRole("heading", {
      name: "Vehicle Summary",
      level: 4,
      exact: true,
    });

    this.vehiclePriceValue = this.page
      .getByTestId("payment-price-row")
      .locator("span", { hasText: "$" });

    this.accessoriesLabel = this.page
      .getByRole("button", { name: /Accessories/ })
      .locator("span:first-child");
    this.accessoriesTotalPrice = this.page
      .getByRole("button", { name: /Accessories/ })
      .locator("span", { hasText: "$" });
    this.accessoriesList = this.page.locator(
      '[data-testid^="payment-accessory-row-]',
    );

    this.downpaymentInput = this.page.getByTestId("down-payment-input");
    this.termSelectDropDown = this.page.getByTestId("term-select");
    this.paymentAprTooltipIcon = this.page.getByRole("tooltip", {
      name: "More info",
      exact: true,
    });
    this.paymentAprTooltip = this.page.getByTestId("payment-apr-tooltip");
    this.paymentApr = this.page.getByTestId("apr-display");

    this.vehicleYMMT = this.page
      .getByTestId("glasscard-body")
      .locator("p:first-child");
    this.vehicleVin = this.page.getByTestId("vin-display");
    this.vehicleMileageColor = this.page.getByTestId("mileage-display");
    this.vehicleMSRP = this.page.getByTestId("msrp-display");

    this.estMonthlyPayment = this.page.getByTestId("monthly-payment-display");
    this.termInMonthlyPayment = this.page.getByTestId(
      "ui-payment-monthly-caption",
    );

    this.proceedToApplicationButton = this.page.getByRole("button", {
      name: "Proceed to Credit Application",
      exact: true,
    });
  }

  async verifyLandedOnPaymentsPage(): Promise<void> {
    await expect(this.paymentOptionsTitle).toBeVisible();
    await expect(this.vehicleSummaryTitle).toBeVisible();
  }

  async enterDownPayment(): Promise<number> {
    const downPaymentValue = 1000 + Math.floor(Math.random() * 1000);
    await this.downpaymentInput.fill(String(downPaymentValue));
    return downPaymentValue;
  }

  async selectTermMonths(): Promise<string> {
    const months = ["36 Months", "48 Months", "60 Months", "72 Months"];
    const selectOption = getRandomValue(months);
    await this.termSelectDropDown.selectOption(selectOption);
    return selectOption;
  }

  async navigateToCreditAppPage(): Promise<void> {
    await this.proceedToApplicationButton.click();
  }

  async verifyVehicleDetailsInPaymentPage(
    vehicle: VehicleDetails,
  ): Promise<void> {
    const vehiclePrice = parsePrice(await this.vehiclePriceValue.innerText());
    expect(vehiclePrice, "Vehicle Price is not matching").toEqual(vehicle.msrp);

    const vehicleName = `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim}`;
    await expect(this.vehicleYMMT, "Vehicle Price is not matching").toHaveText(
      vehicleName,
    );

    const VINValue = (await this.vehicleVin.innerText()).match(
      /VIN:\s*(\S+)$/i,
    );
    expect(VINValue).toEqual(vehicle.vin);

    const mileageColorValue = await this.vehicleMileageColor.innerText();
    const match = mileageColorValue.match(
      /Mileage:\s*(\d+)\s*\|\s*Color:(.+)\s*$/,
    );
    expect(match![1]).toEqual(vehicle.mileage);
    expect(match![2]).toEqual(vehicle.color);

    expect(parsePrice(await this.vehicleMSRP.innerText())).toEqual(
      vehicle.msrp,
    );

    const term = await this.termInMonthlyPayment.innerText();
    const termMatch = term.match(/for\s*(.+)\s*$/);
    expect(termMatch).toEqual(vehicle.term);

    await this.paymentAprTooltipIcon.hover();
    await expect(this.paymentAprTooltip).toHaveText(
      "Estimated APR based on credit score",
    );
  }

  async getValuesFromPayments(): Promise<{
    aprInPayments: string;
    monthlyPaymentsInPmtPage: string;
  }> {
    const aprInPayments = await this.paymentApr.innerText();
    const monthlyPaymentsInPmtPage = await this.estMonthlyPayment.innerText();
    return { aprInPayments, monthlyPaymentsInPmtPage };
  }

  async verifyAccessoriesInPaymentPage(vehicle: VehicleDetails) {
    await expect(this.accessoriesList).toBeVisible();
    const accessoryCount = await this.accessoriesList.count();
    const accessoryListInDOM: VehicleDetails["accessories"] = {};
    for (let i = 0; i < accessoryCount; i++) {
      const accessoryRow = this.accessoriesList.nth(i).locator("span");
      const accessortNameInDOM = (await accessoryRow.nth(0).innerText())
        .replace("• ", "")
        .trim();
      const accessortPriceInDOM = (await accessoryRow.nth(1).innerText())
        .replace(/[$,]/g, "")
        .trim();
      accessoryListInDOM[accessortNameInDOM] = Number(accessortPriceInDOM);
    }
    expect(vehicle.accessories, "Accessories in DOM are not matching").toEqual(
      accessoryListInDOM,
    );
  }
}
