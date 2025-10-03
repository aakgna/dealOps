import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	try {
		const { companyInput } = await request.json();

		if (!companyInput) {
			return NextResponse.json(
				{ error: "Company input is required" },
				{ status: 400 }
			);
		}

		const perplexityApiKey = process.env.PERPLEXITY_API_KEY;

		if (!perplexityApiKey) {
			return NextResponse.json(
				{ error: "Perplexity API key not configured" },
				{ status: 500 }
			);
		}

		const prompt = `Research ${companyInput}. You are a B2B SaaS sales expert analyzing prospects for DealOps, a deal pricing platform that helps Finance and RevOps teams manage complex pricing models (usage-based, hybrid, outcome-based pricing).

IMPORTANT: Also try to find key decision makers and their contact information. Look for:
- CFO, VP of Finance, Head of Finance
- VP of Revenue Operations, Head of RevOps, Revenue Operations Manager
- Chief Revenue Officer (CRO), VP of Sales
- Pricing Manager, Pricing Analyst
- Any other relevant contacts who would be involved in pricing decisions

For each contact, try to find:
1. Email addresses (if available)
2. LinkedIn profile URLs (if available)
3. If neither email nor LinkedIn is found, note "Not found" for both

Prioritize finding at least one contact method (email or LinkedIn) for each person.

Provide a detailed analysis in this exact JSON format:
{
  "company_intelligence": {
    "name": "company name",
    "industry": "their industry", 
    "size": "company size/stage",
    "pricing_model": "their current pricing approach",
    "recent_news": "any relevant recent developments"
  },
  "pricing_analysis": {
    "complexity_overview": "why their pricing is operationally complex",
    "pain_points": ["pain point 1", "pain point 2", "pain point 3"],
    "dealops_fit": "why DealOps would help them specifically"
  },
  "contacts": [
    {
      "name": "Full Name",
      "title": "Job Title",
      "email": "email@company.com or 'Not found'",
      "linkedin": "https://linkedin.com/in/username or 'Not found'",
      "relevance": "Why this person is relevant for DealOps outreach"
    }
  ],
  "emails": [
    {
      "type": "Problem-Focused",
      "subject": "subject line",
      "body": "full email text addressing their pain points"
    },
    {
      "type": "Insight-Led", 
      "subject": "subject line",
      "body": "full email text with industry insight"
    },
    {
      "type": "Direct Value",
      "subject": "subject line", 
      "body": "full email text focused on ROI/outcomes"
    }
  ],
  "recommendation": {
    "best_email": "1, 2, or 3",
    "reasoning": "why this approach will work best for this prospect",
    "recommended_contacts": ["List of contact names to prioritize for outreach"]
  }
}

Make emails personalized, specific to their company, and compelling. Keep each email under 150 words. Reference their specific pricing model and challenges.`;

		const response = await fetch("https://api.perplexity.ai/chat/completions", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${perplexityApiKey}`,
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				model: "sonar",
				messages: [
					{
						role: "user",
						content: prompt,
					},
				],
				max_tokens: 2000,
				temperature: 0.7,
			}),
		});

		if (!response.ok) {
			const errorData = await response.text();
			console.error("Perplexity API error response:", errorData);
			throw new Error(
				`Perplexity API error: ${response.status} - ${errorData}`
			);
		}

		const data = await response.json();
		const content = data.choices[0]?.message?.content;

		if (!content) {
			throw new Error("No content received from Perplexity API");
		}

		// Try to parse the JSON response
		let analysisResult;
		try {
			// Extract JSON from the response (in case there's extra text)
			const jsonMatch = content.match(/\{[\s\S]*\}/);
			const jsonString = jsonMatch ? jsonMatch[0] : content;
			analysisResult = JSON.parse(jsonString);
		} catch (parseError) {
			console.error("Failed to parse JSON response:", content);
			console.error("Parse error:", parseError);
			throw new Error("Failed to parse AI response");
		}

		return NextResponse.json(analysisResult);
	} catch (error) {
		console.error("Analysis error:", error);
		return NextResponse.json(
			{
				error:
					"Unable to analyze. Please check the company name/URL and try again.",
			},
			{ status: 500 }
		);
	}
}
