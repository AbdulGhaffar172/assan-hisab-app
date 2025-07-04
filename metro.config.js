/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 *
 * @format
 */

module.exports = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },

  // resolver: {
  //   // Add this line to force JSC as the JavaScript engine
  //   resolverMainFields: ['react-native', 'browser', 'main'],
  // },
};
