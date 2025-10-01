#!/bin/bash

echo "🚀 Starting n8n Chat Demo..."
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first:"
    echo "   https://nodejs.org/"
    exit 1
fi

echo "📡 Starting proxy server..."
echo "🌐 This will automatically handle CORS issues with n8n"
echo "🛑 Press Ctrl+C to stop the server"
echo ""

# Start the Node.js proxy server
node proxy-server.js


