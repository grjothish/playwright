import { CreateCreditAppRequest } from "../types/credit";
import {
  getFirstName,
  getLastName,
  getEmailid,
  getUSPhoneNumber,
  getEmployer,
  getAnnualSalary,
  getSocial,
  getRandomInt,
} from "../utils/generateDummyData";

export function creditDataBuilder(
  overrides?: Partial<CreateCreditAppRequest>,
): CreateCreditAppRequest {
  const firstNameValue = getFirstName();
  const firstLastValue = getLastName();
  return {
    firstName: firstNameValue,
    lastName: firstLastValue,
    email: getEmailid(firstNameValue, firstLastValue),
    phone: getUSPhoneNumber(),
    address: `5434 First Street`,
    city: `New York`,
    state: `NY`,
    zip: `10005`,
    yearsAtAddress: getRandomInt(0, 10),
    monthsAtAddress: getRandomInt(0, 11),
    employer: `${getEmployer}`,
    yearsAtCompany: getRandomInt(0, 10),
    monthsAtCompany: getRandomInt(0, 11),
    annualIncome: getAnnualSalary(),
    ssn: getSocial(),
    dob: "1999-09-08",
    ...overrides,
  };
}
