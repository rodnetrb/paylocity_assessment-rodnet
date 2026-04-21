import type { APIRequestContext, APIResponse } from '@playwright/test';
import { env } from '../config/env';
import type { EmployeePayload } from '../types/employee';

export class BenefitsApiClient {
  constructor(private readonly request: APIRequestContext) {}

  private get headers() {
    return {
      Authorization: `Basic ${env.apiAuthToken}`,
      'Content-Type': 'application/json'
    };
  }

  getEmployees(): Promise<APIResponse> {
    return this.request.get(`${env.apiBaseUrl}/api/employees`, { headers: this.headers });
  }

  getEmployeeById(employeeId: string): Promise<APIResponse> {
    return this.request.get(`${env.apiBaseUrl}/api/employees/${employeeId}`, { headers: this.headers });
  }

  createEmployee(payload: EmployeePayload): Promise<APIResponse> {
    return this.request.post(`${env.apiBaseUrl}/api/employees`, {
      headers: this.headers,
      data: payload
    });
  }

  updateEmployee(employeeId: string, payload: EmployeePayload): Promise<APIResponse> {
    return this.request.put(`${env.apiBaseUrl}/api/employees/`, {
      headers: this.headers,
      data: {
        ...payload,
        id: employeeId
      }
    });
  }

  deleteEmployee(employeeId: string): Promise<APIResponse> {
    return this.request.delete(`${env.apiBaseUrl}/api/employees/${employeeId}`, {
      headers: this.headers
    });
  }
}