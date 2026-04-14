# OCI Sales Pitch Generator

## What is your app?

**App name**: PitchOCI

**Describe it in one sentence**: An AI-powered app that generates personalized OCI product sales pitches based on a customer's industry, pain points, and business needs.

**Who will use it?**: Oracle sales representatives and presales consultants who need to quickly generate compelling OCI product pitches tailored to specific customers.

---

## What can users do?

1. Fill in a customer profile form (industry, company size, pain points, budget)
2. Generate an AI-powered OCI sales pitch tailored to that customer instantly
3. Save generated pitches to a pitch library for future reuse
4. Browse and search saved pitches by industry or OCI product
5. View a dashboard showing most recommended OCI products and common pain points

---

## What pages does the app have?

- **Home / Pitch Generator Page**: A form where user selects industry, company size, main pain point, and optional budget range. A big "Generate Pitch" button triggers the AI. The generated pitch appears below with recommended OCI products, a tailored sales pitch paragraph, and key selling points.

- **Pitch Library Page**: A searchable list of all previously saved pitches stored in Oracle DB. Each card shows industry, pain point, recommended products, and the pitch summary. User can click to view full pitch or copy it.

- **Dashboard Page**: Simple stats showing most recommended OCI products (bar chart), most common customer pain points (pie chart), and total pitches generated. Data pulled live from Oracle DB.

---

## How should it look?

- Style: Clean, professional, and modern — suitable for a sales tool
- Colors: Oracle Red and White theme (`#C74634` red, white background, dark grey text)
- Inspiration: Similar to a clean SaaS dashboard like HubSpot or Salesforce — professional but easy to use
- Layout: Sidebar navigation with Home, Library, and Dashboard links

---

## Does the app need to save data?

Yes, use Oracle Autonomous Database. See ~/CLAUDE.md for connection details.

- **pitches** table: stores generated pitches with fields — id, industry, company_size, pain_point, budget, recommended_products, pitch_text, key_points, created_at, rating
- **pain_points** reference: Banking, Retail, Healthcare, Manufacturing, Telco, Government, Education
- **oci_products** reference: OCI Compute, Autonomous DB, OCI Security/Vault, OCI AI Services, OCI Kubernetes, Object Storage, Exadata, Data Safe, OCI Functions, OCI Data Science

---

## Tech Stack

- **Frontend**: React.js with Tailwind CSS (single page app)
- **Backend**: Node.js with Express.js REST API
- **Database**: Oracle Autonomous Database 26ai (use connection details from ~/CLAUDE.md)
- **AI**: Call Anthropic Claude API or use local LLM prompt to generate pitch content
- **Port**: Frontend on 3000, Backend on 3001 (open firewall ports)

---

## Oracle DB Connection

Use the connection details from ~/CLAUDE.md:
- Schema User: HKTR1G3
- Connection Name: hktr1g3
- Wallet: /home/opc/wallet/Wallet_HKT202602.zip

---

## Demo Scenario

How to demo this app in 2 minutes:

1. Open the app — see the clean Oracle-themed home page with the pitch generator form
2. Select: Industry = "Banking", Company Size = "Enterprise", Pain Point = "Data Security & Compliance", Budget = "Large"
3. Click "Generate Pitch" — AI generates a tailored pitch in 3-5 seconds
4. Read out the pitch — it recommends OCI Data Safe, OCI Vault, OCI IAM with a compelling paragraph
5. Click "Save to Library" — pitch is saved to Oracle DB
6. Navigate to Pitch Library — show the saved pitch card
7. Navigate to Dashboard — show the chart with "Security" as top pain point
8. Generate one more pitch for "Retail / Cost Optimization" to show variety
