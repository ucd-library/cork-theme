/**
 * @file The iconsets the docs site's icon API serves, at /icon. Other apps can use the API too (see "Using the docs site's
 * icon API" in cork-icon's README, which lists these iconsets and aliases: update it if they change). The Dockerfile downloads them.
 */
export default [
  {
    name: 'fontawesome-7.0-solid', 
    aliases: ['fas'], 
    preload: [
      'plug-circle-exclamation', 'box-open', 'laptop-code', 'robot', 'layer-group',
      'code', 'toolbox', 'puzzle-piece', 'book'
    ]
  }, 
  {
    name: 'fontawesome-7.0-brands',
    aliases: ['fab'],
    preload: [
      'css', 'facebook', 'instagram', 'bluesky', 'youtube', 'linkedin'
    ]
  },
  { 
    name: 'ucdlib-core', 
    preload: ['ucdlib-logo', 'ucdlib-signature']
  } 
];