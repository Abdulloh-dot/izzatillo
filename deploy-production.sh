#!/bin/bash

echo "🚀 Starting Production Deployment for Izzatillo Investment Platform..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${BLUE}📦 Building production bundle...${NC}"
npm run build

echo -e "${BLUE}🔧 Optimizing for production...${NC}"

# Create production config
cat > .env.production << EOL
NODE_ENV=production
ADMIN_EMAIL=platform.admin.secure@system.uz
ADMIN_CARD=5614686801945539
PLATFORM_NAME=Izzatillo Investment Platform
EOL

echo -e "${BLUE}🌐 Deploying to production server...${NC}"

# Deploy to Fly.io with custom app name
fly deploy --app investitsiya-izzatillo

echo -e "${GREEN}✅ Deployment complete!${NC}"
echo -e "${YELLOW}🔗 Your platform is live at:${NC}"
echo -e "${GREEN}https://izzatillo-center.uz${NC}"

echo -e "${BLUE}🔐 Admin Credentials:${NC}"
echo -e "📧 Email: platform.admin.secure@system.uz"
echo -e "🔑 Password: istalgan parol"
echo -e "💳 Admin Card: 5614 **** **** 5539"

echo -e "${GREEN}🎉 Platform deployed successfully for Izzatillo!${NC}"
