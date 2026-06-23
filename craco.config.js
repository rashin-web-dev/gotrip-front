module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      const sourceMapRule = webpackConfig.module.rules.find(
        (rule) => rule.use && rule.use.some((u) => typeof u === 'string' && u.includes('source-map-loader'))
      );

      if (sourceMapRule) {
        const enforceRule = webpackConfig.module.rules.find(
          (rule) => rule.enforce === 'pre' && rule.use && rule.use.some((u) => typeof u === 'string' && u.includes('source-map-loader'))
        );

        if (enforceRule) {
          const existingExclude = enforceRule.exclude || [];
          const excludeArray = Array.isArray(existingExclude) ? existingExclude : [existingExclude];
          enforceRule.exclude = [...excludeArray, /react-animated-heart/];
        }
      }

      return webpackConfig;
    },
  },
};
