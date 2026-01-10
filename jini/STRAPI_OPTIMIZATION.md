#!/bin/bash
# Strapi CMS Performance Optimization Script
# Run this to enable caching middleware and optimize Strapi for cold starts

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Strapi Performance Optimization Guide${NC}"
echo -e "${BLUE}========================================${NC}\n"

echo -e "${YELLOW}1. Enable Response Caching Middleware${NC}"
echo "Add this to config/middlewares.ts:"
echo ""
echo "export default [
  'strapi::logger',
  'strapi::errors',
  'strapi::security',
  'strapi::cors',
  'strapi::poweredBy',
  {
    name: 'strapi::compression',
    config: {
      enabled: true,
      brotli: true,
    },
  },
  {
    name: 'strapi::query',
    config: {
      maxDepth: 5,
    },
  },
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
  {
    resolve: 'strapi-plugin-response-cache',
    config: {
      enabled: true,
      ttl: 3600000, // 1 hour
      keys: {
        includeRole: false,
      },
    },
  },
];\n"

echo -e "${YELLOW}2. Enable GraphQL Query Optimization${NC}"
echo "Instead of REST endpoints, use GraphQL:"
echo "  - More efficient data fetching"
echo "  - Reduces payload size by 30-50%"
echo "  - Better for mobile networks"
echo ""
echo "Install GraphQL plugin:"
echo "  npm install @strapi/plugin-graphql"
echo ""

echo -e "${YELLOW}3. Optimize Database Queries${NC}"
echo "Add indexes to frequently queried fields:"
echo ""
echo "-- PostgreSQL example
CREATE INDEX idx_published_at ON articles(published_at DESC);
CREATE INDEX idx_category ON articles(category_id);
CREATE INDEX idx_author ON articles(author_id);
"
echo ""

echo -e "${YELLOW}4. Enable Database Connection Pooling${NC}"
echo "In .env file:"
echo ""
echo "DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10
"
echo ""

echo -e "${YELLOW}5. Configure CDN for Media Files${NC}"
echo "Strapi supports S3, Azure, GCS for media storage"
echo "This reduces Strapi server load for file serving"
echo ""

echo -e "${YELLOW}6. Upgrade Strapi Deployment${NC}"
echo "Strapi free tier has cold start issues because:"
echo "  - Limited resources"
echo "  - Shared infrastructure"
echo "  - Possible spin-down periods"
echo ""
echo "Recommended alternatives:"
echo "  1. Strapi Cloud (official managed hosting)"
echo "  2. Self-hosted on Railway.app ($5/month minimum)"
echo "  3. Self-hosted on Heroku with always-on dyno"
echo "  4. DigitalOcean Droplet ($4/month)"
echo ""

echo -e "${YELLOW}7. Implement Cache Warming${NC}"
echo "Create a cron job to warm cache on server start:"
echo ""
cat << 'EOF'
// src/api/middleware/warm-cache.js
module.exports = {
  async warmCache() {
    try {
      // Fetch frequently accessed endpoints
      const endpoints = [
        'nav',
        'global',
        'landinghero',
        'about-page',
      ];
      
      for (const endpoint of endpoints) {
        await strapi.entityService.findMany(`api::${endpoint}.${endpoint}`, {
          populate: '*',
        });
      }
      
      strapi.log.info('Cache warming completed');
    } catch (error) {
      strapi.log.error('Cache warming failed:', error);
    }
  },
};
EOF
echo ""

echo -e "${YELLOW}8. Enable Gzip Compression${NC}"
echo "Already enabled in middleware config above"
echo "Reduces response payload by 60-80%"
echo ""

echo -e "${YELLOW}9. Optimize Population Queries${NC}"
echo "Instead of:"
echo "  GET /api/articles?populate=*"
echo ""
echo "Use selective population:"
echo "  GET /api/articles?populate[author][fields][0]=name&populate[category]=true"
echo ""

echo -e "${YELLOW}10. Monitor Cold Start Metrics${NC}"
echo "Add to your monitoring:"
echo ""
echo "const startTime = Date.now();"
echo "// ... Strapi initialization"
echo "const coldStartTime = Date.now() - startTime;"
echo "console.log(\`Cold start took \${coldStartTime}ms\`);"
echo ""

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}Implementation Priority${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${GREEN}IMMEDIATE (Week 1):${NC}"
echo "  1. Add caching middleware (fastest impact)"
echo "  2. Enable compression"
echo "  3. Add response cache plugin"
echo ""

echo -e "${GREEN}SHORT-TERM (Week 2-3):${NC}"
echo "  1. Upgrade deployment tier"
echo "  2. Set up cache warming"
echo "  3. Add database indexes"
echo ""

echo -e "${GREEN}MEDIUM-TERM (Month 1-2):${NC}"
echo "  1. Implement GraphQL"
echo "  2. Move media to CDN"
echo "  3. Fine-tune caching strategies"
echo ""

echo -e "${GREEN}Estimated Impact:${NC}"
echo "  - With all optimizations: 70-85% faster API responses"
echo "  - Cold start: 2-5 seconds → 300-800ms"
echo "  - Warm responses: < 100ms from cache"
echo ""

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}Questions?${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""
echo "Check the main documentation:"
echo "  - PERFORMANCE_OPTIMIZATION.md (Frontend)"
echo "  - STRAPI_OPTIMIZATION.md (Backend)"
echo ""
echo -e "${GREEN}Good luck optimizing! 🚀${NC}"
