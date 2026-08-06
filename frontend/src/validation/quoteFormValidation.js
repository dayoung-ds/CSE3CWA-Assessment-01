const VALID_COVER_TYPES = ["Single", "Couple", "Family"];
const VALID_COVER_HISTORY = ["Yes", "No", "Not sure"];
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
const VALID_PAYMENT_FREQUENCIES = [
  "Monthly",
  "Yearly",
];

function isValidAge(value) {
  const age = Number(value);

  return (
    Number.isInteger(age) &&
    age >= 18 &&
    age <= 100
  );
}

export function validateQuoteForm(form) {
  const errors = [];

  if (!form.customer_name.trim()) {
    errors.push("Customer name is required.");
  }

  if (!VALID_COVER_TYPES.includes(form.cover_type)) {
    errors.push("Cover type must be Single, Couple, or Family.");
  }

  if (!isValidAge(form.applicant1_age)) {
    errors.push(
      "Applicant 1 age must be a whole number between 18 and 100."
    );
  }

  if (
    !VALID_COVER_HISTORY.includes(
      form.applicant1_cover_history
    )
  ) {
    errors.push(
      "Applicant 1 hospital cover history is required."
    );
  }

  const requiresApplicant2 =
    form.cover_type === "Couple" ||
    form.cover_type === "Family";

  if (requiresApplicant2) {
    if (!isValidAge(form.applicant2_age)) {
      errors.push(
        "Applicant 2 age must be a whole number between 18 and 100."
      );
    }

    if (
      !VALID_COVER_HISTORY.includes(
        form.applicant2_cover_history
      )
    ) {
      errors.push(
        "Applicant 2 hospital cover history is required."
      );
    }
  }

  if (
    !VALID_HOSPITAL_COVERS.includes(
      form.hospital_cover
    )
  ) {
    errors.push("Hospital cover is required.");
  }

  if (
    !VALID_EXTRAS_COVERS.includes(
      form.extras_cover
    )
  ) {
    errors.push("Extras cover is required.");
  }

  if (
    !VALID_PAYMENT_FREQUENCIES.includes(
      form.payment_frequency
    )
  ) {
    errors.push("Payment frequency is required.");
  }

  if (form.payment_frequency === "Yearly") {
    const discount = Number(form.annual_discount);

    if (
      !Number.isFinite(discount) ||
      discount < 0 ||
      discount > 10
    ) {
      errors.push(
        "Annual-payment discount must be between 0 and 10."
      );
    }
  }

  return errors;
}

export function prepareQuotePayload(form) {
  const requiresApplicant2 =
    form.cover_type === "Couple" ||
    form.cover_type === "Family";

  return {
    ...form,
    customer_name: form.customer_name.trim(),
    applicant1_age: Number(form.applicant1_age),
    applicant2_age: requiresApplicant2
      ? Number(form.applicant2_age)
      : null,
    applicant2_cover_history: requiresApplicant2
      ? form.applicant2_cover_history
      : null,
    annual_discount:
      form.payment_frequency === "Yearly"
        ? Number(form.annual_discount)
        : 0,
    notes: form.notes.trim(),
  };
}
