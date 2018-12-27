module.exports = api => {
  api.cache(false)
  return {
    presets: [
      [
        require('@babel/preset-env'),
        {
          targets: { electron: require('electron/package.json').version },
          useBuiltIns: 'usage'
        }
      ],
      require('@babel/preset-react')
    ],
  };
};
