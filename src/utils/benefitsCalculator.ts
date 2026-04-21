import type { EmployeePayload } from '../types/employee';

const PAYCHECKS_PER_YEAR = 26;
const EMPLOYEE_ANNUAL_BENEFIT_COST = 1000;
const DEPENDANT_ANNUAL_BENEFIT_COST = 500;
const GROSS_PAYCHECK = 2000;

export function calculateAnnualBenefitsCost(employee: EmployeePayload): number {
  return EMPLOYEE_ANNUAL_BENEFIT_COST + employee.dependants * DEPENDANT_ANNUAL_BENEFIT_COST;
}

export function calculateExpectedDeductionPerPaycheck(employee: EmployeePayload): number {
  return Number((calculateAnnualBenefitsCost(employee) / PAYCHECKS_PER_YEAR).toFixed(2));
}

export function calculateExpectedNetPayPerPaycheck(employee: EmployeePayload): number {
  return Number((GROSS_PAYCHECK - calculateExpectedDeductionPerPaycheck(employee)).toFixed(2));
}

export function calculateExpectedSalary(employee: EmployeePayload): number {
  return Number((GROSS_PAYCHECK * PAYCHECKS_PER_YEAR).toFixed(2));
}