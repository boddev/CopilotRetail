# Churn Prediction

## Description
Knowledge for identifying customers at risk of churning and recommending retention interventions.

## Key Concepts and Rules
- **Churn signals**: Declining purchase frequency, decreasing basket size, reduced email engagement, negative service interactions, increased return rate, loyalty points not being redeemed.
- **Risk scoring**: Combine behavioral signals into a churn risk score (0-100). High risk: 70+. Medium risk: 40-69. Low risk: 0-39.
- **Lookback window**: Compare current 90-day behavior to the customer's personal baseline (prior 12 months), not to population averages.
- **Category-specific purchase cycles**: Understand expected purchase frequency by category. A customer buying basics every 3 months is not churning; one who bought monthly and stopped is.
- **Intervention timing**: Best intervention window is when risk score first crosses into medium range. By the time the score is high, recovery probability drops significantly.
- **Retention playbook**: Low risk -> standard engagement. Medium risk -> personalized offer or outreach. High risk -> high-value incentive (20%+ off, bonus points, exclusive access).
- **Win-back vs. retention**: Retention targets active-but-declining customers. Win-back targets already-lapsed customers. Different strategies and success rates for each.

## Example Scenarios
1. Gold member's purchase frequency dropped from monthly to quarterly -> Medium risk. Send personalized "we miss you" email with early access to new arrivals.
2. Customer had a negative service interaction and has not purchased since -> High risk. Personal outreach with apology and recovery offer.
3. Seasonal customer (only shops holidays) shows no activity in May -> Not churning, just seasonal pattern. Do not trigger retention intervention.
