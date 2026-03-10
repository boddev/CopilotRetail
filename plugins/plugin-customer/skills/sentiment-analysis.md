# Sentiment Analysis

## Description
Knowledge for analyzing customer sentiment from text interactions, reviews, surveys, and social media to gauge satisfaction and identify issues.

## Key Concepts and Rules
- **Sentiment categories**: Positive, Neutral, Negative, Mixed. Score on a -1.0 to +1.0 scale.
- **Signal sources**: Customer service chat/email, product reviews, NPS survey comments, social media mentions, in-store feedback kiosks.
- **Topic extraction**: Identify the subject of sentiment (product quality, service experience, price, shipping, store environment) to route feedback appropriately.
- **Urgency detection**: Negative sentiment combined with keywords like "never again", "report", "lawyer", "media" should trigger high-priority escalation.
- **Trend monitoring**: Track sentiment trends by store, category, and time period. Sudden drops indicate emerging issues requiring investigation.
- **Response recommendations**: Negative sentiment -> empathetic acknowledgment, offer resolution. Positive sentiment -> thank, encourage review/referral. Mixed -> address concerns first, then reinforce positives.

## Example Scenarios
1. Customer message: "I love your new collection but the checkout line was ridiculous" -> Mixed sentiment. Positive: product. Negative: checkout experience. Route feedback to store ops.
2. Spike in negative reviews mentioning "stitching quality" in a specific product line -> Alert merchandising team for quality investigation
3. NPS detractor comment: "Used to love this store but prices keep going up" -> Negative sentiment on pricing. Flag for pricing team review.
