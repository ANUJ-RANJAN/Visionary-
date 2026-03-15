/**
 * POST /scan
 *
 * Receives a base64 image and question from the frontend.
 * If a barcode is detected by the frontend, looks up Open Food Facts,
 * Open Beauty Facts, and Open Products Facts databases in order.
 * If no barcode or product not found in any database, falls back to Claude.
 *
 * Request: JSON
 *   - image: base64 encoded image string (from camera capture)
 *   - question: the user's voice question (transcribed by frontend)
 *   - barcode: (optional) barcode number detected by frontend
 *
 * Response: JSON
 *   - answer: text response (read aloud by frontend)
 *   - lowConfidence: true if Claude sounds uncertain
 *   - source: 'barcode' or 'ai'
 *   - product: structured product info or null
 */
const express = require('express');
const router = express.Router();
const axios = require('axios');
const { isLowConfidence } = require('../utils/confidence');

const BARCODE_DATABASES = [
  'https://world.openfoodfacts.org/api/v0/product',
  'https://world.openbeautyfacts.org/api/v0/product',
  'https://world.openproductsfacts.org/api/v0/product'
];

const SENSITIVE_KEYWORDS = [
  'medicine', 'medication', 'drug', 'pill', 'tablet', 'capsule',
  'chemical', 'hazardous', 'toxic', 'poison', 'flammable',
  'fire', 'explosive', 'warning', 'danger', 'caution',
  'prescription', 'dosage', 'overdose', 'bleach', 'acid'
];

async function lookupBarcode(barcode) {
  for (const db of BARCODE_DATABASES) {
    try {
      console.log(`Trying database: ${db}`);
      const response = await axios.get(`${db}/${barcode}.json`);
      const product = response.data.product;

      if (product && product.product_name) {
        console.log(`Product found: ${product.product_name}`);
        return {
          name: product.product_name,
          ingredients: product.ingredients_text || 'No ingredients listed',
          allergens: product.allergens || 'No allergen info',
          brands: product.brands || '',
          quantity: product.quantity || ''
        };
      }
    } catch (err) {
      console.error(`Database lookup failed: ${err.message}`);
    }
  }
  return null;
}

function containsSensitiveKeywords(text) {
  const lower = text.toLowerCase();
  return SENSITIVE_KEYWORDS.some(keyword => lower.includes(keyword));
}

router.post('/', async (req, res) => {
  const { image, question, barcode } = req.body;
  console.log('question:', question);
  console.log('image received:', image ? 'yes' : 'no');
  console.log('barcode received:', barcode || 'none');

  if (!question || !image) {
    return res.status(400).json({ error: 'Image and question are required' });
  }

  try {
    // STEP 1: if frontend detected a barcode, try all three databases
    if (barcode) {
      console.log('Looking up barcode:', barcode);
      const product = await lookupBarcode(barcode);

      if (product) {
        const answer = `This is ${product.name} by ${product.brands || 'unknown brand'}. ${product.quantity ? 'Size: ' + product.quantity + '.' : ''} ${product.ingredients !== 'No ingredients listed' ? 'Ingredients: ' + product.ingredients + '.' : ''} ${product.allergens !== 'No allergen info' ? 'Allergens: ' + product.allergens : ''}`.trim();

        return res.status(200).json({
          answer,
          lowConfidence: false,
          suggestVolunteer: containsSensitiveKeywords(answer),
          source: 'barcode',
          product
        });
      }

      console.log('Product not found in any database, falling back to Claude');
    }

    // STEP 2: no barcode or product not found — use Claude
    console.log('Sending to Claude...');
    const base64Image = image.includes(',') ? image.split(',')[1] : image;
    const mimeType = image.includes('data:')
      ? image.split(';')[0].split(':')[1]
      : 'image/jpeg';

    const response = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: 'claude-opus-4-6',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: mimeType,
                  data: base64Image
                }
              },
              {
                type: 'text',
                text: `${question}

Answer the question clearly and accurately.
If the object is or contains medicine, chemicals, hazardous materials, or anything potentially dangerous,
include this exact phrase at the end of your answer: "I recommend calling a volunteer for assistance with this item."
Then on a new line respond with exactly:
CONFIDENCE: HIGH or CONFIDENCE: LOW or CONFIDENCE: MEDIUM.
Base this on how clearly you can see the object and read any text in the image.`
              }
            ]
          }
        ]
      },
      {
        headers: {
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        }
      }
    );

    const answer = response.data.content[0].text;
    const lowConfidence = isLowConfidence(answer);
    const hasSensitiveContent = containsSensitiveKeywords(answer);
    const suggestVolunteer = lowConfidence || hasSensitiveContent;

    res.status(200).json({
      answer,
      lowConfidence,
      suggestVolunteer,
      source: 'ai',
      product: null
    });

  } catch (e) {
    console.error('Full error:', e.response?.data || e.message);
    res.status(500).json({ error: 'Failed to get response' });
  }
});

module.exports = router;