const VALID_COVER_TYPES = ["Single", "Couple", "Family"];
const VALID_HISTORIES = ["Yes", "No", "Not sure"];
const VALID_HOSPITAL_COVERS = [
  "None",
  "Basic",
  "Bronze",
  "Silver",
  "Gold",
];
const VALID_EXTRAS_COVERS = [
  "None",
  "Basic",
  "Standard",
  "Premium",
];
const VALID_PAYMENT_FREQUENCIES = ["Monthly", "Yearly"];

function isValidAge(value) {
  const age = Number(value);

  return (
    Number.isInteger(age) &&
    age >= 18 &&
    age <= 100
  );
}

function validateQuote(input) {
  const errors = [];

  const customerName =
    typeof input.customer_name === "string"
      ? input.customer_name.trim()
      : "";

  if (!customerName) {
    errors.push("Customer name is required.");
  }

  if (!VALID_COVER_TYPES.includes(input.cover_type)) {
    errors.push(
      "Cover type must be Single, Couple, or Family."
    );
  }

  if (!isValidAge(input.applicant1_age)) {
    errors.push(
      "Applicant 1 age must be a whole number between 18 and 100."
    );
  }

  if (
    !VALID_HISTORIES.includes(
      input.applicant1_cover_history
    )
  ) {
    errors.push(
      "Applicant 1 hospital cover history must be Yes, No, or Not sure."
    );
  }

  const requiresApplicant2 =
    input.cover_type === "Couple" ||
    input.cover_type === "Family";

  if (requiresApplicant2) {
    if (
      input.applicant2_age === undefined ||
      input.applicant2_age === null ||
      input.applicant2_age === ""
    ) {
      errors.push(
        "Applicant 2 age is required for Couple or Family cover."
      );
    } else if (!isValidAge(input.applicant2_age)) {
      errors.push(
        "Applicant 2 age must be a whole number between 18 and 100."
      );
    }

    if (
      !VALID_HISTORIES.includes(
        input.applicant2_cover_history
      )
    ) {
      errors.push(
        "Applicant 2 hospital cover history is required and must be Yes, No, or Not sure for Couple or Family cover."
      );
    }
  }

  if (
    !VALID_HOSPITAL_COVERS.includes(
      input.hospital_cover
    )
  ) {
    errors.push(
      "Hospital cover must be None, Basic, Bronze, Silver, or Gold."
    );
  }

  if (
    !VALID_EXTRAS_COVERS.includes(input.extras_cover)
  ) {
    errors.push(
      "Extras cover must be None, Basic, Standard, or Premium."
    );
  }

  if (
    !VALID_PAYMENT_FREQUENCIES.includes(
      input.payment_frequency
    )
  ) {
    errors.push(
      "Payment frequency must be Monthly or Yearly."
    );
  }

  const discount =
    input.annual_discount === undefined ||
    input.annual_discount === null ||
    input.annual_discount === ""
      ? 0
      : Number(input.annual_discount);

  if (
    !Number.isFinite(discount) ||
    discount < 0 ||
    discount > 10
  ) {
    errors.push(
      "Annual-payment discount must be between 0 and 10."
    );
  }

  const normalizedQuote = {
    customer_name: customerName,
    cover_type: input.cover_type,
    applicant1_age: Number(input.applicant1_age),
    applicant1_cover_history:
      input.applicant1_cover_history,
    applicant2_age: requiresApplicant2
      ? Number(input.applicant2_age)
      : null,
    applicant2_cover_history: requiresApplicant2
      ? input.applicant2_cover_history
      : null,
    hospital_cover: input.hospital_cover,
    extras_cover: input.extras_cover,
    payment_frequency: input.payment_frequency,
    annual_discount:
      input.payment_frequency === "Yearly"
        ? discount
        : 0,
    notes:
      typeof input.notes === "string" &&
      input.notes.trim() !== ""
        ? input.notes.trim()
        : null,
  };

  return {
    isValid: errors.length === 0,
    errors,
    value: normalizedQuote,
  };
}

module.exports = {
  validateQuote,
};
