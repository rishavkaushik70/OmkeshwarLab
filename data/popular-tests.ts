export type PopularTestExample = {
  id: string;
  name: string;
  category: string;
  description: string;
  testingMode: string;
  listingStatus: string;
};

export const popularTestExamples: PopularTestExample[] = [
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "Blood tests & pathology",
    description: "Demonstration listing for a common blood pathology test.",
    testingMode: "Testing location to be confirmed",
    listingStatus: "Example listing",
  },
  {
    id: "lft",
    name: "Liver Function Test (LFT)",
    category: "Blood tests & pathology",
    description: "Demonstration listing for a liver function test.",
    testingMode: "Testing location to be confirmed",
    listingStatus: "Example listing",
  },
  {
    id: "kft",
    name: "Kidney Function Test (KFT)",
    category: "Blood tests & pathology",
    description: "Demonstration listing for a kidney function test.",
    testingMode: "Testing location to be confirmed",
    listingStatus: "Example listing",
  },
  {
    id: "thyroid-profile",
    name: "Thyroid Profile",
    category: "Specialized diagnostic tests",
    description: "Demonstration listing for a thyroid testing profile.",
    testingMode: "Testing location to be confirmed",
    listingStatus: "Example listing",
  },
];
