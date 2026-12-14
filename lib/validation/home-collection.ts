export type HomeCollectionRequest = {
  fullName: string;
  mobileNumber: string;
  area: string;
};

export type HomeCollectionField = keyof HomeCollectionRequest;
export type HomeCollectionErrors = Partial<Record<HomeCollectionField, string>>;

export function validateHomeCollectionRequest(values: HomeCollectionRequest): HomeCollectionErrors {
  const errors: HomeCollectionErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Enter your full name.";
  }

  if (!values.mobileNumber.trim()) {
    errors.mobileNumber = "Enter your mobile number.";
  } else if (!/^[6-9]\d{9}$/.test(values.mobileNumber)) {
    errors.mobileNumber = "Enter a valid 10-digit Indian mobile number.";
  }

  return errors;
}
