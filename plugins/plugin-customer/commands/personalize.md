# /personalize

## Description
Generates personalized content, messaging, or offers for a specific customer based on their profile, preferences, and current context.

## Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| customer_id | string | Yes | Customer ID |
| content_type | string | Yes | Type of content: email, sms, push, in_store_greeting, offer |
| context | string | No | Additional context: birthday, win_back, post_purchase, abandoned_cart |
| tone | string | No | Communication tone: friendly, professional, urgent, celebratory (default: friendly) |

## Example Usage
```
/personalize customer_id="CUST-98765" content_type="email" context="birthday"
/personalize customer_id="CUST-98765" content_type="offer" context="win_back"
```

## Expected Output
Generated personalized content with: subject line (if email), body text, recommended products to feature, offer details (if applicable), optimal send time based on customer engagement patterns, and A/B variant suggestions.
