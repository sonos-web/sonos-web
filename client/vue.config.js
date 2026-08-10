const path = require('path'); // eslint-disable-line import/no-extraneous-dependencies

function resolveSrc(_path) {
  return path.join(__dirname, _path);
}

// Where the dev server forwards API and Socket.IO traffic. Override in
// client/.env.local to develop against a server running on another host.
const devServerTarget = process.env.DEV_SERVER_TARGET || 'http://localhost:5051';

module.exports = {
  devServer: {
    port: process.env.PORT,
    host: process.env.HOST,
    proxy: {
      '/api': {
        target: devServerTarget,
      },
      '/socket.io': {
        target: devServerTarget,
        ws: true,
      },
    },
  },
  configureWebpack: {
    devtool: 'source-map',
    // Set up all the aliases we use in our app.
    resolve: {
      alias: {
        '@': resolveSrc('src'),
      },
    },
  },
};
