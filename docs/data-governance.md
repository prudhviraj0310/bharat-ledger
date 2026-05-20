# Data Governance

## Fuel Price Comparison Method

For comparisons such as India vs Nepal petrol prices:

1. Use the same date and time window.
2. Use city or depot-level price, not vague national averages.
3. Normalize currency conversion.
4. Separate base fuel cost, freight, dealer commission, central tax, state tax, subsidy, and retail margin.
5. Add crude basket price and exchange-rate context.
6. Show confidence and missing fields.

## Claim Labels

- Verified: evidence strongly supports the claim.
- Misleading: wording creates a wrong impression despite partial truth.
- Disputed: credible sources disagree.
- Context Missing: claim may be true or false depending on omitted context.
- False: evidence contradicts the claim.

## Public Sentiment Rules

Reddit, LinkedIn, YouTube, and similar platforms can show public concerns and narratives. They are not proof for historical or economic claims unless independently verified.

## RAG Requirements

The production RAG pipeline should store:

- raw document URL
- retrieval timestamp
- source publisher
- source tier
- extracted text
- chunk ID
- embedding ID
- quote span
- confidence score
- contradiction notes
