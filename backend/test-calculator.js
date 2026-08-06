const {
  calculateQuote,
  REQUIRED_LHC_STATEMENT,
} = require("./services/quoteCalculator");

const workedExample = {
  cover_type: "Family",
  applicant1_age: 40,
  applicant1_cover_history: "No",
  applicant2_age: 35,
  applicant2_cover_history: "Yes",
  hospital_cover: "Silver",
  extras_cover: "Standard",
  payment_frequency: "Yearly",
  annual_discount: 5,
};

const result = calculateQuote(workedExample);

console.log("===== Assignment worked example =====");
console.log(JSON.stringify(result, null, 2));

console.log("\n===== Required checks =====");

console.log(
  "Applicant 1 LHC 20%:",
  result.breakdown.applicant1LhcPercent === 20 ? "PASS" : "FAIL"
);

console.log(
  "Applicant 2 LHC 0%:",
  result.breakdown.applicant2LhcPercent === 0 ? "PASS" : "FAIL"
);

console.log(
  "Hospital total $352:",
  result.breakdown.hospitalTotal === 352 ? "PASS" : "FAIL"
);

console.log(
  "Extras total $90:",
  result.breakdown.extrasTotal === 90 ? "PASS" : "FAIL"
);

console.log(
  "Family fee $30:",
  result.breakdown.familyFee === 30 ? "PASS" : "FAIL"
);

console.log(
  "Monthly $472:",
  result.monthlyPremium === 472 ? "PASS" : "FAIL"
);

console.log(
  "Yearly before discount $5664:",
  result.yearlyBeforeDiscount === 5664 ? "PASS" : "FAIL"
);

console.log(
  "Yearly after discount $5380.80:",
  result.yearlyAfterDiscount === 5380.8 ? "PASS" : "FAIL"
);

console.log(
  "Required LHC statement:",
  result.requiredLhcStatement === REQUIRED_LHC_STATEMENT
    ? "PASS"
    : "FAIL"
);
