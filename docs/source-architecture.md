# POLIS source architecture

Edit the ordered source fragments in src/, not dist/game.js. The build preserves the original module's shared lexical scope; these are not independently imported ES modules yet. Run `node scripts/build.cjs` then `node tests/regression.cjs` and commit source and generated bundle together. No npm dependencies or server build are required. GitHub Pages loads index.html, styles/game.css and dist/game.js. Existing local save keys and schemas are unchanged.

- src/00-imports.js
- src/01-icons.js
- src/02-world.js
- src/03-save-storage.js
- src/04-population.js
- src/05-economy.js
- src/06-construction.js
- src/07-save-write.js
- src/08-military.js
- src/09-maritime.js
- src/10-diplomacy.js
- src/11-disasters.js
- src/12-simulation.js
- src/13-render-world.js
- src/14-render-actors.js
- src/15-render-camera.js
- src/16-interface.js
- src/17-save-interface.js
- src/18-bootstrap.js

For local browser testing, serve the repository over HTTP (e.g. python3 -m http.server 8000). The browser still requires the Three.js CDN. The regression suite tests simulation, not WebGL or real DOM interactions.
