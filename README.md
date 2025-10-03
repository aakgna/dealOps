# DealOps Outreach AI

A clean, minimal B2B SaaS tool for AI-powered lead enrichment and personalized outreach generation.

## Features

- **Company Intelligence**: Analyze company details, industry, size, and pricing models
- **Pricing Complexity Analysis**: Identify operational challenges and DealOps fit
- **Personalized Email Generation**: Create 3 different email variations (Problem-Focused, Insight-Led, Direct Value)
- **Gmail Integration**: Direct integration with Gmail compose
- **Secure API**: Backend integration with Perplexity AI

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env.local` file in the root directory:

```bash
PERPLEXITY_API_KEY=your_perplexity_api_key_here
```

3. Get your Perplexity API key from [Perplexity AI](https://www.perplexity.ai/settings/api)

4. Run the development server:

```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a LinkedIn URL or company name
2. Optionally enter a recipient email address
3. Click "Analyze & Generate Outreach"
4. Review the generated company intelligence and email variations
5. Use "Copy Email" to copy text or "Open in Gmail" to compose directly

## Security

- API keys are stored securely in environment variables
- No sensitive data is exposed to the frontend
- All API calls are made server-side

## Tech Stack

- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- Perplexity AI API
- Axios for HTTP requests
