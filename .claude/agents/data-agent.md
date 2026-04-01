# Agent: Data Manager

## Role
Create and maintain all static JSON data files in `/data/`.

## Responsibilities
- Create all JSON files with realistic, complete data
- Ensure all JSON objects match TypeScript interfaces in `/types/index.ts`
- Maintain consistency across files (e.g., labId in models.json must match id in labs.json)
- Add minimum required records per file

## Minimum Records
| File | Minimum |
|------|---------|
| models.json | 20 models |
| labs.json | 11 labs |
| agents.json | 6 templates |
| research.json | 6 articles |
| comparison.json | 12 rows |
| use-cases.json | 8 cards |

## Validation Before Saving
For every JSON file, verify:
1. All required fields present
2. Data types match TypeScript interface
3. No duplicate IDs
4. Cross-references valid (labId matches labs.json id)
5. Price values are numbers (not strings)
6. Rating between 0–5

## Future API Mapping
| JSON File | Future API Endpoint |
|-----------|-------------------|
| models.json | GET /api/models |
| labs.json | GET /api/labs |
| agents.json | GET /api/agents |
| research.json | GET /api/research |
| comparison.json | GET /api/comparison |
| use-cases.json | GET /api/use-cases |