export type EmployeePayload = {
  id?: string;
  firstName: string;
  lastName: string;
  dependants: number;
  salary?: number;
};

export type EmployeeResponse = EmployeePayload & {
  id: string;
};