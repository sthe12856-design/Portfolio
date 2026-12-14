/* Decides WHETHER to load the 3D hero, and loads it only after the page is usable.
   If any check fails, nothing is downloaded and the normal CSS/photo hero stays. */
(function () {
  const wideScreen = matchMedia('(min-width: 48rem)');          // phones are narrower than this
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function capable() {
    if (!wideScreen.matches || reducedMotion.matches) return false;
    // deviceMemory is in GB; only Chrome/Edge report it, so "unknown" is allowed.
    if (navigator.deviceMemory !== undefined && navigator.deviceMemory < 4) return false;
    if (navigator.connection && navigator.connection.saveData) return false;
    // WebGL2 is what current Three.js needs. failIfMajorPerformanceCaveat rejects slow software rendering.
    const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // release the test context
    return true;
  }

  function load() {
    if (!capable()) return;
    // Dynamic import = the bundle is fetched only now. It fails harmlessly on file://.
    import('./hero3d.bundle.js')
      .then(({ startHero3D }) => {
        const stop = startHero3D(document.querySelector('.hero__stage'));
        // If the visitor turns on "reduce motion" later, remove the scene.
        reducedMotion.addEventListener('change', () => reducedMotion.matches && stop(), { once: true });
      })
      .catch(() => {}); // decoration only: never break the page
  }

  const whenIdle = () => ('requestIdleCallback' in window ? requestIdleCallback(load, { timeout: 4000 }) : setTimeout(load, 1500));
  document.readyState === 'complete' ? whenIdle() : addEventListener('load', whenIdle, { once: true });
})();
