#!/bin/bash

echo "🚀 Starting Railway Deployment for Investment Platform..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo -e "${YELLOW}Railway CLI not found. Installing...${NC}"
    npm install -g @railway/cli
fi

# Login to Railway
echo -e "${BLUE}Please login to Railway...${NC}"
railway login

# Create new project
echo -e "${BLUE}Creating new Railway project...${NC}"
railway init

# Add environment variables
echo -e "${YELLOW}Setting up environment variables...${NC}"
echo "Please set these environment variables in Railway dashboard:"
echo "1. ADMIN_EMAIL=your-admin@email.com"
echo "2. ADMIN_PASSWORD=your-secure-password"
echo "3. JWT_SECRET=your-random-jwt-secret"
echo "4. NODE_ENV=production"

# Deploy to Railway
echo -e "${GREEN}Deploying to Railway...${NC}"
railway up

echo -e "${GREEN}✅ Deployment initiated!${NC}"
echo -e "${BLUE}Check your Railway dashboard for deployment status.${NC}"
echo -e "${YELLOW}After deployment, visit Railway dashboard to set environment variables.${NC}"

# Get deployment URL
echo -e "${GREEN}Getting deployment URL...${NC}"
railway status

echo -e "${GREEN}🎉 Deployment complete!${NC}"
echo -e "${BLUE}Your platform will be available at the URL shown above.${NC}"
echo -e "${RED}⚠️  IMPORTANT: Set your environment variables in Railway dashboard!${NC}"
