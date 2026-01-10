export default ({ env }) => ({
  "strapi-cache": {
    enabled: true,
    config: {
      provider: "memory",
      max: 10000,
      ttl: 3600, // 1 hour in seconds (not '1h')
    },
  },
});
