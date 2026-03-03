import { test as base } from "@playwright/test";
import { ApiHelper } from "../api/apiHelper";
import { SERVICES } from "../api/service.config";
import { VehicleApi } from "../api/vehicle.api";
import { IdentityApi } from "../api/identity.api";
import { LoginPage } from "../pages/login.page";

type Fixtures = {
  token: string;
  vehicleApi: VehicleApi;
  identityApi: IdentityApi;
  login: LoginPage;
};

export const test = base.extend<Fixtures>({
  identityApi: async (_, use) => {
    const apiHelper = new ApiHelper(SERVICES.identity!);
    await apiHelper.init();
    const identityApi = new IdentityApi(apiHelper);
    await use(identityApi);
    await apiHelper.dispose();
  },

  token: async ({ identityApi }, use) => {
    const token = await identityApi.getAuthToken();
    await use(token);
  },

  vehicleApi: async ({ token }, use) => {
    const apiHelper = new ApiHelper(SERVICES.vehicle!);
    await apiHelper.init(token);
    const vehicleApi = new VehicleApi(apiHelper);
    await use(vehicleApi);
    await apiHelper.dispose();
  },

  login: async ({ page }, use) => {
    const username = process.env.NON_ADMIN_USERNAME;
    const password = process.env.NON_ADMIN_PASS;
    if (!username || !password) {
      throw new Error("Missing NON_ADMIN_USERNAME / NON_ADMIN_PASS env vars");
    }
    const login = new LoginPage(page);
    await login.navigateToLogin();
    await login.verifyLoginPageLoaded();
    await login.enterUsername(username);
    await login.enterPassword(password);
    await login.submitLogin();
    await use(login);
  },
});
