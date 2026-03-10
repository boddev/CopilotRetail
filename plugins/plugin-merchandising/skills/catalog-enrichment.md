# Catalog Enrichment

## Description
Knowledge for improving product catalog data quality, completeness, and discoverability across all channels.

## Key Concepts and Rules
- **Required attributes**: Every product must have: title, description, category, brand, size/color (if applicable), price, images (min 3), material/composition, care instructions
- **Description quality**: Descriptions should be 50-150 words, highlight key features, use natural language, and include relevant search terms without keyword stuffing
- **Attribute consistency**: Use controlled vocabularies for colors (no "midnight blue" vs "dark navy" inconsistency), sizes (standardize XS-XXL or numeric), and materials
- **SEO optimization**: Product titles should follow the pattern: Brand + Product Type + Key Feature + Size/Color. Keep under 80 characters.
- **Image requirements**: Minimum 3 images: front, back, lifestyle/context. White background for primary. Resolution minimum 1200x1200px.
- **Data completeness score**: Calculate as percentage of required fields populated with quality data. Target: > 95% across catalog.

## Example Scenarios
1. Product missing material composition -> Flag for compliance (required for textiles in many jurisdictions) and suggest sourcing from vendor data feed
2. 200 products in "Tops" have inconsistent color naming -> Generate mapping table to standardize to master color list
3. New vendor bulk upload with minimal data -> Identify gaps and generate enrichment task list prioritized by sales potential
