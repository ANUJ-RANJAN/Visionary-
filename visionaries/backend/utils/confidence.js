/**
 * confidence.js
 *
 * Determines whether Claude's response indicates low confidence.
 * 
 * Claude is prompted to append a confidence rating (HIGH, MEDIUM, LOW)
 * to every answer based on how clearly it can see the image and read
 * any text. This file parses that rating from the response.
 *
 * If Claude doesn't follow the format (which can happen), it falls back
 * to scanning the response for natural hedging phrases like "i'm not sure".
 *
 * Returns true if confidence is low or medium, false if high.
 * Used by ask.js to set the lowConfidence flag in the response,
 * which tells the frontend whether to offer the volunteer fallback.
 */


function isLowConfidence(text) {
  if (text.includes('CONFIDENCE: LOW')) return true;
  if (text.includes('CONFIDENCE: MEDIUM')) return true;
  if (text.includes('CONFIDENCE: HIGH')) return false;
  
  // fallback to phrase scanning if Claude didn't follow the format
  const LOW_CONFIDENCE_PHRASES = [
    "i'm not sure",
    "i cannot tell",
    "it's unclear",
    "i can't determine",
    "not certain",
    "hard to tell"
  ];
  const lower = text.toLowerCase();
  return LOW_CONFIDENCE_PHRASES.some(phrase => lower.includes(phrase));
}

module.exports = { isLowConfidence };