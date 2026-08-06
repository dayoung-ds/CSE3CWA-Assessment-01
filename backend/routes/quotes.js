const express = require("express");
const db = require("../db/db");
const {
  calculateQuote,
} = require("../services/quoteCalculator");
const {
  validateQuote,
} = require("../validation/quoteValidation");

const router = express.Router();

/*
GET /api/quotes
Get all quotes
*/
router.get("/", (req, res) => {
  try {
    const quotes = db
      .prepare(
        "SELECT * FROM quotes ORDER BY created_at DESC, id DESC"
      )
      .all();

    res.json(quotes);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to retrieve quotes.",
    });
  }
});

/*
GET /api/quotes/:id
Get quote details and calculation result
*/
router.get("/:id", (req, res) => {
  try {
    const quote = db
      .prepare("SELECT * FROM quotes WHERE id = ?")
      .get(req.params.id);

    if (!quote) {
      return res.status(404).json({
        error: "Quote not found.",
      });
    }

    const calculation = calculateQuote(quote);

    res.json({
      quote,
      calculation,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to retrieve the quote.",
    });
  }
});

/*
POST /api/quotes
Create a new quote
*/
router.post("/", (req, res) => {
  try {
    const validation = validateQuote(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        error: validation.errors[0],
        errors: validation.errors,
      });
    }

    const quote = validation.value;

    const statement = db.prepare(`
      INSERT INTO quotes (
        customer_name,
        cover_type,
        applicant1_age,
        applicant1_cover_history,
        applicant2_age,
        applicant2_cover_history,
        hospital_cover,
        extras_cover,
        payment_frequency,
        annual_discount,
        notes
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = statement.run(
      quote.customer_name,
      quote.cover_type,
      quote.applicant1_age,
      quote.applicant1_cover_history,
      quote.applicant2_age,
      quote.applicant2_cover_history,
      quote.hospital_cover,
      quote.extras_cover,
      quote.payment_frequency,
      quote.annual_discount,
      quote.notes
    );

    const createdQuote = db
      .prepare("SELECT * FROM quotes WHERE id = ?")
      .get(result.lastInsertRowid);

    res.status(201).json({
      quote: createdQuote,
      calculation: calculateQuote(createdQuote),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to create the quote.",
    });
  }
});

/*
PUT /api/quotes/:id
Update an existing quote
*/
router.put("/:id", (req, res) => {
  try {
    const existingQuote = db
      .prepare("SELECT * FROM quotes WHERE id = ?")
      .get(req.params.id);

    if (!existingQuote) {
      return res.status(404).json({
        error: "Quote not found.",
      });
    }

    const validation = validateQuote(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        error: validation.errors[0],
        errors: validation.errors,
      });
    }

    const quote = validation.value;

    db.prepare(`
      UPDATE quotes
      SET
        customer_name = ?,
        cover_type = ?,
        applicant1_age = ?,
        applicant1_cover_history = ?,
        applicant2_age = ?,
        applicant2_cover_history = ?,
        hospital_cover = ?,
        extras_cover = ?,
        payment_frequency = ?,
        annual_discount = ?,
        notes = ?
      WHERE id = ?
    `).run(
      quote.customer_name,
      quote.cover_type,
      quote.applicant1_age,
      quote.applicant1_cover_history,
      quote.applicant2_age,
      quote.applicant2_cover_history,
      quote.hospital_cover,
      quote.extras_cover,
      quote.payment_frequency,
      quote.annual_discount,
      quote.notes,
      req.params.id
    );

    const updatedQuote = db
      .prepare("SELECT * FROM quotes WHERE id = ?")
      .get(req.params.id);

    res.json({
      quote: updatedQuote,
      calculation: calculateQuote(updatedQuote),
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to update the quote.",
    });
  }
});

/*
DELETE /api/quotes/:id
Delete a quote
*/
router.delete("/:id", (req, res) => {
  try {
    const result = db
      .prepare("DELETE FROM quotes WHERE id = ?")
      .run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({
        error: "Quote not found.",
      });
    }

    res.json({
      message: "Quote deleted successfully.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed to delete the quote.",
    });
  }
});

module.exports = router;
