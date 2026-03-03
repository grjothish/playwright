import { APIRequestContext, request, APIResponse } from "@playwright/test";

export class ApiHelper {
  private requestContext!: APIRequestContext;
  private readonly baseURL: string;

  constructor(baseURL: string) {
    this.baseURL = baseURL;
  }

  async init(token?: string) {
    this.requestContext = await request.newContext({
      baseURL: this.baseURL,
      extraHTTPHeaders: token
        ? {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          }
        : {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
    });
  }

  async get(
    endPoint: string,
    params?: Record<string, string | number | boolean>,
  ): Promise<APIResponse> {
    const response = await this.requestContext.get(
      endPoint,
      params ? { params } : undefined,
    );
    await this.validate(response);
    return response;
  }

  async post(endPoint: string, data?: object): Promise<APIResponse> {
    const response = await this.requestContext.post(endPoint, { data });
    await this.validate(response);
    return response;
  }

  async patch(endPoint: string, data?: object): Promise<APIResponse> {
    const response = await this.requestContext.patch(endPoint, { data });
    await this.validate(response);
    return response;
  }

  async put(endPoint: string, data?: object): Promise<APIResponse> {
    const response = await this.requestContext.put(endPoint, { data });
    await this.validate(response);
    return response;
  }

  async delete(endPoint: string, data?: object): Promise<APIResponse> {
    const response = await this.requestContext.delete(endPoint, { data });
    await this.validate(response);
    return response;
  }

  async validate(response: APIResponse) {
    if (!response.ok()) {
      throw new Error(
        `API Response ${response.status()} - ${await response.text()}`,
      );
    }
  }

  async dispose() {
    this.requestContext.dispose();
  }
}
