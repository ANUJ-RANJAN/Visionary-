/**
 * POST /scan
 *
 * Receives a base64 image and question from the frontend.
 * Sends both to Claude's vision API which analyses the image and answers
 * the question. Checks confidence and searches Elasticsearch for product info.
 *
 * Request: JSON
 *   - image: base64 encoded image string (from camera capture)
 *   - question: the user's voice question (transcribed by frontend)
 *
 * Response: JSON
 *   - answer: Claude's text response (read aloud by frontend)
 *   - lowConfidence: true if Claude sounds uncertain about the answer
 *   - product: structured product info from Elastic, null until connected
 */
const express = require('express');
const router = express.Router();
const axios = require('axios');
const { BarcodeDetector } = require('barcode-detector/ponyfill');
const { isLowConfidence } = require('../utils/confidence');
const { searchProduct } = require('../utils/elasticSearch');

function extractProductName(answer) {
  return answer.split('\n')[0].trim();
}

router.post('/', async (req, res) => {
  const { image, question } = req.body;
  console.log('question:', question);
  console.log('image received:', image ? 'yes' : 'no');
  console.log('image length:', image?.length);

  if (!question || !image) {
    return res.status(400).json({ error: 'Image and question are required' });
  }

  try {
    // strip base64 header if present e.g. "data:image/jpeg;base64,..."
    const base64Image = image.includes(',') ? image.split(',')[1] : image;
    const mimeType = image.includes('data:')
      ? image.split(';')[0].split(':')[1]
      : 'image/jpeg';

    // Attempt barcode detection before sending image to Anthropic
    try {
      const imageBuffer = Buffer.from(base64Image, 'base64');
      const blob = new Blob([imageBuffer], { type: mimeType });
      const barcodeDetector = new BarcodeDetector();
      const barcodes = await barcodeDetector.detect(blob);
      if (barcodes.length > 0) {
        console.log('Barcode detected');
      }
    } catch (err) {
      console.error('Barcode detection failed:', err?.message || err);
    }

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

Answer the question, then on a new line respond with exactly:
CONFIDENCE: HIGH or CONFIDENCE: LOW or CONFIDENCE: MEDIUM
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
    const productName = extractProductName(answer);
    const product = await searchProduct(productName);

    res.status(200).json({
      answer,
      lowConfidence,
      product
    });

  } catch (e) {
    console.error('Full error:', e.response?.data || e.message);
    res.status(500).json({ error: 'Failed to get response from AI' });
  }
});

module.exports = router;