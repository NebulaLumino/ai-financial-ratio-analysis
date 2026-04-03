"use client";

import { useState } from "react";

export default function FinancialRatioPage() {
  const [industry, setIndustry] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [revenueRange, setRevenueRange] = useState("");
  const [equityRatio, setEquityRatio] = useState("");
  const [operatingMargin, setOperatingMargin] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry.trim()) {
      setError("Please select an industry.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    const prompt = `Industry: ${industry}
Company Size: ${companySize}
Revenue Range: ${revenueRange}
Equity Ratio: ${equityRatio}
Operating Margin: ${operatingMargin}`;
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(150, 70%, 45%)" }}>
            AI Financial Ratio Analysis Report
          </h1>
          <p className="text-gray-400">
            Generate financial ratio analyses with liquidity, profitability, leverage, and efficiency metrics.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Industry *</label>
            <select value={industry} onChange={(e) => setIndustry(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select industry</option>
              <option>Technology / Software</option>
              <option>Healthcare / Biotech</option>
              <option>Financial Services / Banking</option>
              <option>Retail / E-commerce</option>
              <option>Manufacturing / Industrial</option>
              <option>Real Estate / REITs</option>
              <option>Energy / Oil & Gas</option>
              <option>Consumer Goods</option>
              <option>Media / Entertainment</option>
              <option>Professional Services</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Company Size</label>
            <select value={companySize} onChange={(e) => setCompanySize(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-green-500 transition-colors">
              <option value="">Select company size</option>
              <option>Micro (Under $1M revenue)</option>
              <option>Small ($1M - $10M)</option>
              <option>Mid-Market ($10M - $100M)</option>
              <option>Upper Mid-Market ($100M - $1B)</option>
              <option>Large Cap ($1B+)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Revenue Range</label>
            <input value={revenueRange} onChange={(e) => setRevenueRange(e.target.value)} placeholder="e.g. $5M - $10M" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Equity Ratio</label>
            <input value={equityRatio} onChange={(e) => setEquityRatio(e.target.value)} placeholder="e.g. 45% or 0.45" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Operating Margin</label>
            <input value={operatingMargin} onChange={(e) => setOperatingMargin(e.target.value)} placeholder="e.g. 22% or 0.22" className="w-full px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-green-500 transition-colors" />
          </div>
          {error && <p className="text-sm" style={{ color: "hsl(150, 70%, 45%)" }}>{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full py-3 px-6 rounded-lg font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "hsl(150, 70%, 40%)" }}>
            {loading ? "Analyzing Financial Ratios..." : "Generate Financial Ratio Analysis"}
          </button>
        </form>

        {output && (
          <div className="mt-8">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <div className="prose prose-invert prose-sm max-w-none text-gray-200 whitespace-pre-wrap">{output}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
