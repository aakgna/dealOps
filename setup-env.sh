#!/bin/bash

# DealOps Outreach AI - Environment Setup Script

echo "🚀 Setting up DealOps Outreach AI environment..."

# Create .env.local file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
# Perplexity API Configuration
PERPLEXITY_API_KEY=your_perplexity_api_key_here
EOF
    echo "✅ Created .env.local file"
    echo "⚠️  Please update PERPLEXITY_API_KEY in .env.local with your actual API key"
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "🔑 To get your Perplexity API key:"
echo "1. Visit https://www.perplexity.ai/settings/api"
echo "2. Sign up or log in to your account"
echo "3. Generate a new API key"
echo "4. Copy the key and replace 'your_perplexity_api_key_here' in .env.local"
echo ""
echo "🚀 Once configured, run 'npm run dev' to start the development server"
