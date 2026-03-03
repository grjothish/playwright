import { ApiHelper } from "./apiHelper";

export class IdentityApi {
  constructor(private api: ApiHelper) {}

  async getAuthToken(): Promise<string> {
    const response = await this.api.post("/auth/login", {
      username: process.env.NON_ADMIN_USERNAME,
      password: process.env.NON_ADMIN_PASS,
    });

    const body = await response.json();
    const token = body.token;
    if (!token)
      throw new Error(
        `Token not found in login response: ${JSON.stringify(body)}`,
      );
    return token;
  }
}
