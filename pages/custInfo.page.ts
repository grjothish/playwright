import { Page, Locator } from "@playwright/test";

export class CustInfoPage {
  private readonly page: Page;
  private readonly custInfoTitle: Locator;
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailIdInput: Locator;
  private readonly phoneNumber: Locator;
  private readonly nextButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.custInfoTitle = this.page.getByRole("heading", {
      name: "Customer Information",
      exact: true,
    });
    this.firstNameInput = this.page.getByRole("textbox", {
      name: "firstName",
      exact: true,
    });
    this.lastNameInput = this.page.getByRole("textbox", {
      name: "lastName",
      exact: true,
    });
    this.emailIdInput = this.page.getByRole("textbox", {
      name: "email",
      exact: true,
    });
    this.phoneNumber = this.page.getByRole("textbox", {
      name: "phone",
      exact: true,
    });
    this.nextButton = this.page.getByRole("button", {
      name: "Next: Select Vehicle",
      exact: true,
    });
  }
}
