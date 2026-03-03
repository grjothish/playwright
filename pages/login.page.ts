import { Page, expect } from "@playwright/test";
import { Locator } from "@playwright/test";

export class LoginPage {
  private page: Page;
  private signInLayout: Locator;
  private usernameInput: Locator;
  private userPasswordInput: Locator;
  private loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.signInLayout = page.getByTestId("glasscard-sign-in-to-your-account");
    this.usernameInput = page.getByTestId("email-input");
    this.userPasswordInput = page.getByPlaceholder("Password");
    this.loginButton = page.getByRole("button", {
      name: "Sign in",
      exact: true,
    });
  }

  async verifyLoginPageLoaded() {
    await expect(this.signInLayout).toBeVisible();
  }

  async navigateToLogin() {
    await this.page.goto("https://nivian.us/autoluxe/login");
  }

  async enterUsername(username: string) {
    await this.usernameInput.fill(username);
  }

  async enterPassword(password: string) {
    await this.userPasswordInput.fill(password);
  }

  async submitLogin() {
    await this.loginButton.click();
  }
}
