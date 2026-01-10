export default ({ env }) => ({
  "strapi-cache": {
    enabled: true,
    config: {
      provider: "memory", // or 'redis'
      max: 10000,
      ttl: "1h",
      cacheableRoutes: ["/api"], // optional
    },
  },
});
