# 3D hero source

`hero3d.js` is bundled (with only the parts of Three.js it uses) into `js/hero3d.bundle.js`.
The bundle is committed, so hosting needs no build step. Rebuild only after editing the source:

    npm install --no-save three esbuild
    npx esbuild src/hero3d.js --bundle --minify --format=esm --legal-comments=eof --outfile=js/hero3d.bundle.js

Three.js is MIT licensed; the licence text is kept at the end of the bundle.
