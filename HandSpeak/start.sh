#!/bin/bash
echo "🤟 HandSpeak AI — Starting Setup"
echo "================================="

cd "$(dirname "$0")/backend"

echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "🚀 Starting HandSpeak AI server..."
echo "   Visit: http://localhost:5000"
echo ""
npm start
