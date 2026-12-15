/**
 * @file The URL an ES module bundle (cork-suite) was loaded from, for setup.js. The cork-suite builds keep import.meta.url as is,
 * rather than webpack's build-time file path, so it's the bundle's URL at runtime. Aliased as 'cork-bundle-own-url' in the
 * cork-suite builds (see ../bundles.js).
 */
export default import.meta.url;
