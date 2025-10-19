const path = require('path');

module.exports = function(config) {
  config.set({
    frameworks: ['jasmine'],
    
    files: [
      'src/**/*.test.js',
      'src/**/*.test.jsx'
    ],
    
    preprocessors: {
      'src/**/*.test.js': ['webpack'],
      'src/**/*.test.jsx': ['webpack']
    },
    
    webpack: {
      module: {
        rules: [
          {
            test: /\.(js|jsx)$/,
            exclude: /node_modules/,
            use: {
              loader: 'babel-loader',
              options: {
                presets: ['@babel/preset-env', '@babel/preset-react']
              }
            }
          },
          {
            test: /\.css$/,
            use: ['style-loader', 'css-loader']
          }
        ]
      },
      resolve: {
        extensions: ['.js', '.jsx']
      }
    },
    
    browsers: ['Chrome'],
    
    reporters: ['progress'],
    
    logLevel: config.LOG_INFO,
    
    autoWatch: true,
    
    singleRun: false,
    
    concurrency: Infinity
  });
};