#!/bin/bash

# Izzatillo Center Deployment Script
# URL: https://izzatillo-center.uz

echo "🚀 Deploying Izzatillo Center Platform..."

# Build the project
echo "📦 Building project..."
npm run build

# Deploy to production
echo "🌐 Deploying to izzatillo-center.uz..."

# Create fly.toml for custom domain
cat > fly-izzatillo-center.toml << EOF
app = "izzatillo-center"
primary_region = "ams"

[build]
  builder = "paketobuildpacks/builder:base"

[env]
  NODE_ENV = "production"
  PORT = "8080"

[http_service]
  internal_port = 8080
  force_https = true
  auto_stop_machines = true
  auto_start_machines = true
  min_machines_running = 0

[[http_service.domains]]
  name = "izzatillo-center.uz"

[http_service.concurrency]
  type = "connections"
  hard_limit = 25
  soft_limit = 20

[[vm]]
  cpu_kind = "shared"
  cpus = 1
  memory_mb = 512
EOF

echo "✅ Deployment configuration ready"
echo "🔗 Your platform will be live at: https://izzatillo-center.uz"
echo "📱 Izzatillo page: https://izzatillo-center.uz/izzatillo"
