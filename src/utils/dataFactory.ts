import type { EmployeePayload } from '../types/employee';

export function buildEmployee(overrides?: Partial<EmployeePayload>): EmployeePayload {
  const unique = Date.now();
  return {
    firstName: `Auto-${unique}`,
    lastName: 'E2E',
    dependants: 0,
    ...overrides
  };
}