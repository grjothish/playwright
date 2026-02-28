import { Page, Locator, expect } from "@playwright/test";
import { parsePrice, sumMapValues } from "../utils/paymentUtils";

export class AccessoriesPage {
  private readonly page: Page;
  private readonly isMobile: boolean;
  private readonly accessoriesPageTitle: Locator;
  private readonly accessoriesSelectionTitle: Locator;
  private readonly availableAccessoriesTitle: Locator;
  private readonly availableContainer: Locator;
  private readonly availableCard: Locator;
  private readonly firstAvailableAccessoryNameEle: Locator;
  private readonly firstAvailableAccessoryPriceEle: Locator;
  private readonly accessoryDropZone: Locator;
  private readonly selectedContainer: Locator;
  private readonly selectedCard: Locator;
  private readonly firstSelectedAccessoryNameEle: Locator;
  private readonly firstSelectedAccessoryPriceEle: Locator;
  private readonly backToInventoryButton: Locator;
  private readonly proceedtoPaymentButton: Locator;
  private readonly accessoriesMobileAddButton: Locator;
  private readonly accessoriesMobileRemoveButton: Locator;

  constructor(page: Page) {
    this.page = page;
    const width = page.viewportSize()?.width;
    this.isMobile = width !== undefined && width < 1024;
    this.accessoriesPageTitle = this.page.getByRole("heading", {
      name: "Customize Your Vehicle",
      level: 1,
      exact: true,
    });
    this.accessoriesSelectionTitle = this.page.getByRole("heading", {
      name: "Your Selection",
      level: 2,
    });
    this.availableAccessoriesTitle = this.page.getByRole("heading", {
      name: "Available Accessories",
      level: 2,
      exact: true,
    });

    this.availableContainer = this.isMobile
      ? this.page.getByTestId("available-accessories-mobile-list")
      : this.page.getByTestId("available-accessories-desktop-grid");
    this.availableCard = this.isMobile
      ? this.availableContainer.locator(
          '[data-testid^="available-accessory-mobile-row-"]',
        )
      : this.availableContainer.locator(".ui-draggable-card");
    this.firstAvailableAccessoryNameEle = this.getAvailableAccessoryNameLocator(
      0,
    );
    this.firstAvailableAccessoryPriceEle = this.getAvailableAccessoryPriceLocator(
      0,
    );
    this.accessoryDropZone = this.page.locator(".ui-dropzone-selected");

    this.selectedContainer = this.isMobile
      ? this.page.getByTestId("selected-accessories-mobile-list")
      : this.page.getByTestId("selected-accessories-desktop-list");
    this.selectedCard = this.isMobile
      ? this.selectedContainer.locator(
          '[data-testid^="selected-accessory-mobile-row-"]',
        )
      : this.selectedContainer.locator(".ui-selected-row");
    this.firstSelectedAccessoryNameEle = this.getSelectedAccessoryNameLocator(
      0,
    );
    this.firstSelectedAccessoryPriceEle = this.getSelectedAccessoryPriceLocator(
      0,
    );

    this.backToInventoryButton = this.page.getByRole("button", {
      name: "Back to Inventory",
      exact: true,
    });
    this.proceedtoPaymentButton = this.page.getByRole("button", {
      name: "Proceed to Payment",
      exact: true,
    });
    this.accessoriesMobileAddButton = this.page.getByRole("button", {
      name: "Add",
      exact: true,
    });
    this.accessoriesMobileRemoveButton = this.page.getByRole("button", {
      name: "Remove",
      exact: true,
    });
  }

  private getAvailableAccessoryNameLocator(index: number): Locator {
    const availableNthCard = this.availableCard.nth(index);
    if (this.isMobile) {
      return availableNthCard.locator(".ui-title-truncate");
    }
    return availableNthCard.locator(".ui-text-center-medium");
  }

  private getAvailableAccessoryPriceLocator(index: number): Locator {
    const availableNthCard = this.availableCard.nth(index);
    if (this.isMobile) {
      return availableNthCard.locator(".ui-price-primary");
    }
    return availableNthCard.locator(".ui-text-blue-bold");
  }

  private getSelectedAccessoryNameLocator(index: number): Locator {
    const selectedNthCard = this.selectedCard.nth(index);
    if (this.isMobile) {
      return selectedNthCard.locator(".ui-title-truncate");
    }
    return selectedNthCard.locator(".ui-font-medium");
  }

  private getSelectedAccessoryPriceLocator(index: number): Locator {
    const selectedNthCard = this.selectedCard.nth(index);
    if (this.isMobile) {
      return selectedNthCard.locator("ui-price-muted");
    }
    return selectedNthCard.locator("ui-price-inline");
  }

  async dragNDropSelection(index: number): Promise<void> {
    if (this.isMobile) {
      await this.accessoriesMobileAddButton.nth(index).click();
    } else {
      const source = this.availableCard.nth(index);
      const target = this.accessoryDropZone;
      await source.dragTo(target);
    }
  }

  async verifyLandedOnAccessoriesPage(): Promise<void> {
    await expect(this.accessoriesPageTitle).toHaveText(
      "Customize Your Vehicle",
    );
  }

  async selectAccessoryWithName(accessoryName: string): Promise<void> {
    const accessoryCard = this.availableCard.filter({
      has: this.page.getByText(accessoryName, { exact: true }),
    });
    await expect(accessoryCard).toBeVisible();
    if (this.isMobile) {
      await accessoryCard
        .getByRole("button", { name: "Add", exact: true })
        .click();
    } else {
      await accessoryCard.dragTo(this.accessoryDropZone);
    }
    await expect(this.selectedCard).toBeVisible();
    await expect(this.selectedContainer).toContainText(accessoryName);
  }

  async mapAccesoriesAndCalculatePrice(): Promise<Map<string, string>> {
    const selectedAccessories = await this.selectedCard.all();
    let accessoriesMap = new Map<string, string>();
    for (const accessories of selectedAccessories) {
      const price = this.isMobile
        ? await accessories.locator(".ui-price-muted").innerText()
        : await accessories.locator("ui-price-inline").innerText();
      const accessory = this.isMobile
        ? await accessories.locator(".ui-title-truncate").innerText()
        : await accessories.locator(".ui-font-medium").innerText();
      accessoriesMap = accessoriesMap.set(accessory, price);
    }
    const totalPrice = sumMapValues(accessoriesMap);
    expect(
      parsePrice(await this.accessoriesSelectionTitle.innerText()),
    ).toContain(totalPrice);
    return accessoriesMap;
  }

  async navigateToPaymentsPage(): Promise<void> {
    await this.proceedtoPaymentButton.click();
  }
}
