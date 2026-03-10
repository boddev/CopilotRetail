# Product Recommendations

## Description
Knowledge for generating relevant, personalized product recommendations using various recommendation strategies.

## Key Concepts and Rules
- **Recommendation strategies**:
  - Collaborative filtering: "Customers who bought X also bought Y"
  - Content-based: Match product attributes to customer preference profile
  - Trending: Popular items in customer's preferred categories
  - Replenishment: Repeat purchase suggestions based on consumption cycle
  - Complementary: Items that complete a look or use case
- **Ranking factors**: Relevance score (40%), margin contribution (20%), inventory availability (20%), newness (10%), personalization fit (10%)
- **Exclusion rules**: Never recommend items the customer recently purchased (within 30 days for non-consumables), items out of stock, or items outside the customer's size/fit profile.
- **Diversity**: Ensure recommendation sets include variety. No more than 3 items from the same brand or subcategory in a set of 10.
- **Cold start**: For new customers with no history, use demographic-based defaults and trending items in the store/region.
- **Feedback loop**: Track recommendation click-through and conversion rates. Deprioritize recommendation types with < 2% CTR.

## Example Scenarios
1. Customer who always buys athletic wear -> Recommend new arrivals in athletic category, trending fitness accessories, and replenishment of previously purchased basics
2. Customer browsed formal dresses online -> Recommend matching shoes, accessories, and similar dresses in different colors
3. First-time store visitor, no profile -> Show top sellers in the store, trending items, and seasonal highlights
