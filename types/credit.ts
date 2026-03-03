export interface CreateCreditAppRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  yearsAtAddress: number;
  monthsAtAddress: number;
  employer: string;
  yearsAtCompany: number;
  monthsAtCompany: number;
  annualIncome: number;
  ssn: string; // keep as string
  dob: string; // yyyy-mm-dd
}
