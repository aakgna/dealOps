"use client";

import { useState } from "react";
import axios from "axios";

interface CompanyIntelligence {
	name: string;
	industry: string;
	size: string;
	pricing_model: string;
	recent_news: string;
}

interface PricingAnalysis {
	complexity_overview: string;
	pain_points: string[];
	dealops_fit: string;
}

interface Contact {
	name: string;
	title: string;
	email: string;
	linkedin: string;
	relevance: string;
}

interface Email {
	type: string;
	subject: string;
	body: string;
}

interface Recommendation {
	best_email: string;
	reasoning: string;
	recommended_contacts: string[];
}

interface AnalysisResult {
	company_intelligence: CompanyIntelligence;
	pricing_analysis: PricingAnalysis;
	contacts: Contact[];
	emails: Email[];
	recommendation: Recommendation;
}

export default function Home() {
	const [companyInput, setCompanyInput] = useState("");
	const [emailInput, setEmailInput] = useState("");
	const [isLoading, setIsLoading] = useState(false);
	const [result, setResult] = useState<AnalysisResult | null>(null);
	const [error, setError] = useState("");

	const handleAnalyze = async () => {
		if (!companyInput.trim()) {
			setError("Please enter a company name or LinkedIn URL");
			return;
		}

		setIsLoading(true);
		setError("");
		setResult(null);

		try {
			const response = await axios.post("/api/analyze", {
				companyInput: companyInput.trim(),
			});

			setResult(response.data);
		} catch (err) {
			setError(
				"Unable to analyze. Please check the company name/URL and try again."
			);
		} finally {
			setIsLoading(false);
		}
	};

	const copyToClipboard = (text: string) => {
		navigator.clipboard.writeText(text);
	};

	const openInGmail = (email: Email, contactEmail?: string) => {
		const recipientEmail = contactEmail || emailInput;
		if (!recipientEmail.trim()) {
			alert("Please enter recipient email address first");
			return;
		}

		const subject = encodeURIComponent(email.subject);
		const body = encodeURIComponent(email.body);
		const mailtoLink = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
		window.open(mailtoLink);
	};

	const copyContactEmail = (email: string) => {
		navigator.clipboard.writeText(email);
	};

	const copyLinkedInUrl = (linkedin: string) => {
		navigator.clipboard.writeText(linkedin);
	};

	const openLinkedIn = (linkedin: string) => {
		window.open(linkedin, "_blank");
	};

	return (
		<div className="min-h-screen bg-[#f5f3f0] text-[#1a1a1a]">
			<div className="container mx-auto px-4 py-8 max-w-4xl">
				{/* Header */}
				<div className="text-center mb-12">
					<h1 className="text-4xl font-bold mb-4">DealOps Outreach AI</h1>
					<p className="text-xl text-gray-600">
						AI-Powered Lead Enrichment & Personalized Outreach Generator
					</p>
				</div>

				{/* Input Form */}
				<div className="bg-white rounded-lg shadow-sm p-8 mb-8">
					<div className="space-y-6">
						<div>
							<label
								htmlFor="company"
								className="block text-sm font-medium mb-2"
							>
								Enter LinkedIn URL or Company Name *
							</label>
							<input
								type="text"
								id="company"
								value={companyInput}
								onChange={(e) => setCompanyInput(e.target.value)}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								placeholder="e.g., https://linkedin.com/company/acme-corp or Acme Corporation"
							/>
						</div>

						<div>
							<label htmlFor="email" className="block text-sm font-medium mb-2">
								Recipient Email Address
							</label>
							<input
								type="email"
								id="email"
								value={emailInput}
								onChange={(e) => setEmailInput(e.target.value)}
								className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								placeholder="their.email@company.com"
							/>
						</div>

						<button
							onClick={handleAnalyze}
							disabled={isLoading}
							className="w-full bg-[#1a1a1a] text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
						>
							{isLoading ? "AI is analyzing..." : "Analyze & Generate Outreach"}
						</button>
					</div>
				</div>

				{/* Error Message */}
				{error && (
					<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-8">
						{error}
					</div>
				)}

				{/* Results */}
				{result && (
					<div className="space-y-8">
						{/* Company Intelligence */}
						<div className="bg-white rounded-lg shadow-sm p-8">
							<h2 className="text-2xl font-bold mb-6">Company Intelligence</h2>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Company Name
									</h3>
									<p className="text-lg">{result.company_intelligence.name}</p>
								</div>
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">Industry</h3>
									<p className="text-lg">
										{result.company_intelligence.industry}
									</p>
								</div>
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Company Size
									</h3>
									<p className="text-lg">{result.company_intelligence.size}</p>
								</div>
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Pricing Model
									</h3>
									<p className="text-lg">
										{result.company_intelligence.pricing_model}
									</p>
								</div>
							</div>
							<div className="mt-6">
								<h3 className="font-semibold text-gray-700 mb-2">
									Recent News
								</h3>
								<p className="text-gray-600">
									{result.company_intelligence.recent_news}
								</p>
							</div>
						</div>

						{/* Pricing Complexity Analysis */}
						<div className="bg-white rounded-lg shadow-sm p-8">
							<h2 className="text-2xl font-bold mb-6">
								Pricing Complexity Analysis
							</h2>
							<div className="space-y-6">
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Why DealOps Would Help
									</h3>
									<p className="text-gray-600">
										{result.pricing_analysis.complexity_overview}
									</p>
								</div>
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Operational Challenges
									</h3>
									<ul className="list-disc list-inside space-y-2">
										{result.pricing_analysis.pain_points.map((point, index) => (
											<li key={index} className="text-gray-600">
												{point}
											</li>
										))}
									</ul>
								</div>
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										DealOps Fit
									</h3>
									<p className="text-gray-600">
										{result.pricing_analysis.dealops_fit}
									</p>
								</div>
							</div>
						</div>

						{/* Key Contacts */}
						{result.contacts && result.contacts.length > 0 && (
							<div className="bg-white rounded-lg shadow-sm p-8">
								<h2 className="text-2xl font-bold mb-6">Key Contacts</h2>
								<div className="space-y-4">
									{result.contacts.map((contact, index) => (
										<div
											key={index}
											className="border border-gray-200 rounded-lg p-6"
										>
											<div className="flex justify-between items-start mb-4">
												<div>
													<h3 className="text-lg font-semibold text-gray-900">
														{contact.name}
													</h3>
													<p className="text-gray-600">{contact.title}</p>
												</div>
												<div className="flex space-x-2">
													{contact.email && contact.email !== "Not found" && (
														<button
															onClick={() => copyContactEmail(contact.email)}
															className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm hover:bg-gray-200 transition-colors"
														>
															Copy Email
														</button>
													)}
													{contact.linkedin &&
														contact.linkedin !== "Not found" && (
															<button
																onClick={() => openLinkedIn(contact.linkedin)}
																className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition-colors"
															>
																View LinkedIn
															</button>
														)}
												</div>
											</div>
											<div className="space-y-3">
												<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
													{contact.email && contact.email !== "Not found" ? (
														<div className="flex items-center space-x-2">
															<span className="text-sm font-medium text-gray-700">
																Email:
															</span>
															<span className="text-sm text-blue-600 font-mono">
																{contact.email}
															</span>
														</div>
													) : (
														<div className="text-sm text-gray-500 italic">
															Email not found
														</div>
													)}
													{contact.linkedin &&
													contact.linkedin !== "Not found" ? (
														<div className="flex items-center space-x-2">
															<span className="text-sm font-medium text-gray-700">
																LinkedIn:
															</span>
															<button
																onClick={() =>
																	copyLinkedInUrl(contact.linkedin)
																}
																className="text-sm text-blue-600 hover:text-blue-800 underline"
															>
																Copy Link
															</button>
														</div>
													) : (
														<div className="text-sm text-gray-500 italic">
															LinkedIn not found
														</div>
													)}
												</div>
												<div>
													<span className="text-sm font-medium text-gray-700">
														Relevance:
													</span>
													<p className="text-sm text-gray-600 mt-1">
														{contact.relevance}
													</p>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						)}

						{/* Personalized Email Variations */}
						<div className="bg-white rounded-lg shadow-sm p-8">
							<h2 className="text-2xl font-bold mb-6">
								Personalized Message Variations
							</h2>
							<div className="space-y-6">
								{result.emails.map((email, index) => (
									<div
										key={index}
										className="border border-gray-200 rounded-lg p-6"
									>
										<h3 className="text-lg font-semibold mb-4">
											Message #{index + 1}: {email.type}
										</h3>
										<div className="space-y-4">
											<div>
												<h4 className="font-medium text-gray-700 mb-1">
													Subject Line
												</h4>
												<p className="text-gray-600">{email.subject}</p>
											</div>
											<div>
												<h4 className="font-medium text-gray-700 mb-1">
													Message Body
												</h4>
												<div className="bg-gray-50 p-4 rounded-lg">
													<p className="text-gray-600 whitespace-pre-wrap">
														{email.body}
													</p>
												</div>
											</div>
											<div className="flex flex-wrap gap-2">
												<button
													onClick={() => copyToClipboard(email.body)}
													className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
												>
													Copy Message
												</button>
												<button
													onClick={() => openInGmail(email)}
													className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
												>
													Open in Gmail
												</button>
												{result.contacts && result.contacts.length > 0 && (
													<div className="flex flex-wrap gap-2">
														{result.contacts
															.filter(
																(contact) =>
																	contact.email && contact.email !== "Not found"
															)
															.map((contact, contactIndex) => (
																<button
																	key={`email-${contactIndex}`}
																	onClick={() =>
																		openInGmail(email, contact.email)
																	}
																	className="bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
																	title={`Send email to ${contact.name}`}
																>
																	📧 {contact.name.split(" ")[0]}
																</button>
															))}
														{result.contacts
															.filter(
																(contact) =>
																	contact.linkedin &&
																	contact.linkedin !== "Not found"
															)
															.map((contact, contactIndex) => (
																<button
																	key={`linkedin-${contactIndex}`}
																	onClick={() => openLinkedIn(contact.linkedin)}
																	className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
																	title={`View ${contact.name} on LinkedIn`}
																>
																	💼 {contact.name.split(" ")[0]}
																</button>
															))}
													</div>
												)}
											</div>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Recommended Approach */}
						<div className="bg-white rounded-lg shadow-sm p-8">
							<h2 className="text-2xl font-bold mb-6">Recommended Approach</h2>
							<div className="space-y-6">
								<div>
									<h3 className="font-semibold text-gray-700 mb-2">
										Best Email: #{result.recommendation.best_email}
									</h3>
									<p className="text-gray-600">
										{result.recommendation.reasoning}
									</p>
								</div>
								{result.recommendation.recommended_contacts &&
									result.recommendation.recommended_contacts.length > 0 && (
										<div>
											<h3 className="font-semibold text-gray-700 mb-2">
												Recommended Contacts to Reach Out To:
											</h3>
											<div className="flex flex-wrap gap-2">
												{result.recommendation.recommended_contacts.map(
													(contactName, index) => (
														<span
															key={index}
															className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
														>
															{contactName}
														</span>
													)
												)}
											</div>
										</div>
									)}
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
}
