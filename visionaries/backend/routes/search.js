/**
 * POST /search
 *
 * Takes a product name identified by Claude and searches
 * Elasticsearch for detailed product information.
 * Called internally after /ask identifies the product.
 *
 * Request: JSON
 *   - productName: string extracted from Claude's response
 *
 * Response: JSON
 *   - product: structured product info from Elastic index
 */
const express = require('express');
const router = express.Router();

router.post('/', async (req, res) => {
  const { productName } = req.body;

  if (!productName) {
    return res.status(400).json({ error: 'Product name is required' });
  }

  try {
    // TODO: teammate plugs Elasticsearch client in here
    // const result = await elasticClient.search(...)
    res.status(200).json({ product: null, message: 'Elastic not connected yet' });
  } catch (e) {
    console.error(e.message);
    res.status(500).json({ error: 'Search failed' });
  }
});

module.exports = router;