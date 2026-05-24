/**
 * OHPG v2 - Dynamic Module Loader
 * Loads ohpg-app.js as a module dynamically.
 * This allows ohpg-app.js to be type="module" while loader.js can be loaded as regular script.
 */

(async () => {
  try {
    const version = document.currentScript?.src?.split('?v=')[1] || '';
    const baseDir = new URL('.', document.currentScript.src).href;
    const ohpgAppUrl = `${baseDir}ohpg-app.js${version ? '?v=' + version : ''}`;
    await import(ohpgAppUrl);
  } catch (error) {
    console.error('Failed to load OHPG application:', error);
  }
})();
