const hospitalPrices = {
  None: 0,
  Basic: 90,
  Bronze: 120,
  Silver: 160,
  Gold: 220,
};

const extrasPrices = {
  None: 0,
  Basic: 25,
  Standard: 45,
  Premium: 70,
};

const REQUIRED_LHC_STATEMENT =
  "Lifetime Health Cover loading applies only to hospital cover. It does not apply to extras cover.";

function roundMoney(value) {
  return Number(value.toFixed(2));
}

function calculateApplicantLhc(
  applicantNumber,
  age,
  coverHistory,
  hospitalCover
) {
  if (hospitalCover === "None" || coverHistory === "Yes") {
    return {
      rate: 0,
      warning: null,
    };
  }

  if (coverHistory === "Not sure") {
    return {
      rate: 0,
      warning:
        `Applicant ${applicantNumber}: Cover history is unknown — ` +
        "LHC loading has not been applied. This quote may be inaccurate.",
    };
  }

  if (coverHistory === "No" && Number(age) > 30) {
    return {
      rate: (Number(age) - 30) * 0.02,
      warning: null,
    };
  }

  return {
    rate: 0,
    warning: null,
  };
}

function calculateQuote(quote) {
  const {
    cover_type,
    applicant1_age,
    applicant1_cover_history,
    applicant2_age,
    applicant2_cover_history,
    hospital_cover,
    extras_cover,
    payment_frequency,
    annual_discount = 0,
  } = quote;

  const hospitalBasePrice = hospitalPrices[hospital_cover];
  const extrasBasePrice = extrasPrices[extras_cover];

  if (hospitalBasePrice === undefined) {
    throw new Error("Invalid hospital cover.");
  }

  if (extrasBasePrice === undefined) {
    throw new Error("Invalid extras cover.");
  }

  const adultCount = cover_type === "Single" ? 1 : 2;
  const familyFee = cover_type === "Family" ? 30 : 0;

  const applicant1Lhc = calculateApplicantLhc(
    1,
    applicant1_age,
    applicant1_cover_history,
    hospital_cover
  );

  const applicant2Lhc =
    adultCount === 2
      ? calculateApplicantLhc(
          2,
          applicant2_age,
          applicant2_cover_history,
          hospital_cover
        )
      : { rate: 0, warning: null };

  const applicant1Hospital =
    hospitalBasePrice * (1 + applicant1Lhc.rate);

  const applicant2Hospital =
    adultCount === 2
      ? hospitalBasePrice * (1 + applicant2Lhc.rate)
      : 0;

  const hospitalTotal =
    applicant1Hospital + applicant2Hospital;

  const extrasTotal = extrasBasePrice * adultCount;

  const monthlyPremium =
    hospitalTotal + extrasTotal + familyFee;

  const yearlyBeforeDiscount = monthlyPremium * 12;

  const discountPercent =
    payment_frequency === "Yearly"
      ? Number(annual_discount)
      : 0;

  const discountAmount =
    yearlyBeforeDiscount * (discountPercent / 100);

  const yearlyAfterDiscount =
    yearlyBeforeDiscount - discountAmount;

  const warnings = [
    applicant1Lhc.warning,
    applicant2Lhc.warning,
  ].filter(Boolean);

  const explanation = [
    `Hospital premium: $${roundMoney(hospitalTotal).toFixed(2)} per month.`,
    `Extras premium: $${roundMoney(extrasTotal).toFixed(2)} per month.`,
    `Applicant 1 LHC loading: ${roundMoney(
      applicant1Lhc.rate * 100
    )}%.`,
  ];

  if (adultCount === 2) {
    explanation.push(
      `Applicant 2 LHC loading: ${roundMoney(
        applicant2Lhc.rate * 100
      )}%.`
    );
  }

  if (cover_type === "Family") {
    explanation.push(
      `Family upgrade fee: $${familyFee.toFixed(2)} per month.`
    );
  }

  explanation.push(
    `Monthly premium: $${roundMoney(monthlyPremium).toFixed(2)}.`,
    `Yearly premium before discount: $${roundMoney(
      yearlyBeforeDiscount
    ).toFixed(2)}.`
  );

  if (payment_frequency === "Yearly") {
    explanation.push(
      `Annual-payment discount: ${discountPercent}%.`,
      `Yearly premium after discount: $${roundMoney(
        yearlyAfterDiscount
      ).toFixed(2)}.`
    );
  } else {
    explanation.push(
      "The annual-payment discount is not applied because the payment frequency is Monthly."
    );
  }

  explanation.push(REQUIRED_LHC_STATEMENT);

  return {
    monthlyPremium: roundMoney(monthlyPremium),
    yearlyBeforeDiscount: roundMoney(yearlyBeforeDiscount),
    yearlyAfterDiscount: roundMoney(yearlyAfterDiscount),
    breakdown: {
      adultCount,
      hospitalBasePrice,
      extrasBasePrice,
      applicant1Hospital: roundMoney(applicant1Hospital),
      applicant2Hospital: roundMoney(applicant2Hospital),
      hospitalTotal: roundMoney(hospitalTotal),
      extrasTotal: roundMoney(extrasTotal),
      familyFee: roundMoney(familyFee),
      applicant1LhcPercent: roundMoney(
        applicant1Lhc.rate * 100
      ),
      applicant2LhcPercent: roundMoney(
        applicant2Lhc.rate * 100
      ),
      annualDiscountPercent: discountPercent,
      annualDiscountAmount: roundMoney(discountAmount),
    },
    warnings,
    requiredLhcStatement: REQUIRED_LHC_STATEMENT,
    explanation,
  };
}

module.exports = {
  calculateQuote,
  hospitalPrices,
  extrasPrices,
  REQUIRED_LHC_STATEMENT,
};
