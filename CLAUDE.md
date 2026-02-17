Create a lightweight mock REST API project called reports-api that simulates an external NGA intelligence reports system.
  This will be consumed by a separate feedback tool application.

  Setup

  - Express.js on port 3001
  - No database — serve data from a static JSON file (data/reports.json)
  - CORS enabled (allow http://localhost:3000)
  - Morgan for request logging

  Data Model: Report
  ┌────────────────┬─────────────────┬───────────────────────────────────────────────────────────────────┐
  │     Field      │      Type       │                              Example                              │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ id             │ string (UUID)   │ "a1b2c3d4-..."                                                    │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ title          │ string          │ "Maritime Activity Assessment — South China Sea"                  │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ type           │ string          │ "assessment" / "briefing" / "summary" / "alert"                   │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ classification │ string          │ "UNCLASSIFIED" (all mock data should use this)                    │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ published_at   │ ISO date string │ "2026-01-15T08:00:00Z"                                            │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ author_org     │ string          │ "NGA Office of Geospatial Intelligence"                           │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ report_text        │ string          │ 2-3 sentence description                                          │
  ├────────────────┼─────────────────┼───────────────────────────────────────────────────────────────────┤
  │ region         │ string          │ "Indo-Pacific" / "Europe" / "Middle East" / "Africa" / "Americas" │
  └────────────────┴─────────────────┴───────────────────────────────────────────────────────────────────┘
  Seed data/reports.json with 15-20 realistic-sounding NGA intelligence reports across different types and regions. All
  classification markings should be UNCLASSIFIED and content should be clearly fictional/generic.

  Endpoints

  - GET /api/v1/reports — list all reports, with optional query filters: ?type=, ?region=, ?search= (searches title and
  summary)
  - GET /api/v1/reports/:id — single report by ID (404 if not found)
  - GET /health — returns { "status": "ok" }

  Use standard JSON envelope: { "success": true, "data": ... } for consistency with the consuming application.

  Produce an OpenAPI spec, write it to documentation/reports_api_spec.json

  Scripts

  - npm start → node server.js
  - npm run dev → nodemon server.js