import { APIResponse } from "@playwright/test";
import { BaseApi } from "./baseApi";
import { UserPayload } from '../test-data/api/userPayload'

export class UsersApi extends BaseApi{

    async getUser(id:number): Promise<APIResponse> {
        return this.request.get(`${this.baseUrl}/users/${id}`);
    };

    async createUser(payload: UserPayload): Promise<APIResponse> {
        return this.request.post(`${this.baseUrl}/users`,{ data: payload });
    };

    async patchUser(id:number, payload: Partial<UserPayload>): Promise<APIResponse> {
        return this.request.patch(`${this.baseUrl}/users/${id}`,{ data: payload });
    };

    async updateUser(id:number, payload: UserPayload): Promise<APIResponse> {
        return this.request.put(`${this.baseUrl}/users/${id}`,{ data: payload });
    };

    async deleteUser(id:number): Promise<APIResponse> {
        return this.request.delete(`${this.baseUrl}/users/${id}`);
    };
}
