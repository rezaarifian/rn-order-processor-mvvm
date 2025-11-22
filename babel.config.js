module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@models': './src/models',
          '@views': './src/views',
          '@viewmodels': './src/viewmodels',
          '@components': './src/components',
          '@services': './src/services',
          '@config': './src/config',
          '@utils': './src/utils',
          '@themes': './src/themes',
        },
      },
    ],
  ],
};
