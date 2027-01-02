
(()=>{
'use strict';
/* Security: the artifact host places our markup inside <body>, where a static <meta> CSP is ignored, so the
   policy is inserted into <head> at startup; it governs every resource loaded after this point (the CDN
   scripts, models, textures, fonts). Local file:// test pages are exempt. */
(function installCSP(){try{if(location.protocol==='file:'||document.querySelector('meta[http-equiv="Content-Security-Policy"]'))return;
 const own=/^https?:$/.test(location.protocol)?location.protocol+'//'+location.host:'',self="'self'"+(own?' '+own:'');
 const policy=["default-src "+self+" https:",
  "script-src "+self+" 'wasm-unsafe-eval' https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/ https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/",
  "style-src "+self+" 'unsafe-inline' https:","font-src "+self+" https: data:",
  "img-src "+self+" https: data: blob:","connect-src "+self+" https: data: blob:","media-src "+self+" https: data: blob:",
  "worker-src 'none'","object-src 'none'","frame-src 'self'","base-uri 'none'","form-action 'none'","manifest-src 'none'"].join('; ');
 const m=document.createElement('meta');m.httpEquiv='Content-Security-Policy';m.content=policy;document.head.appendChild(m);
 addEventListener('securitypolicyviolation',e=>{console.warn('CSP blocked',e.violatedDirective,e.blockedURI)})}catch(e){}})();
/* app icon (user artwork) for browser tabs and phone home screens; added to <head> like the CSP above */
(function addIcons(){try{const h=document.head;if(!h||document.querySelector('link[rel="apple-touch-icon"]'))return;
 for(const[r,sz,f]of[['icon','32x32','favicon-32.png'],['icon','192x192','icon-192.png'],['icon','512x512','icon-512.png'],['apple-touch-icon','180x180','apple-touch-icon.png']]){const l=document.createElement('link');l.rel=r;l.sizes=sz;l.type='image/png';l.href='assets/icons/'+f;h.appendChild(l)}
 const t=document.createElement('meta');t.name='apple-mobile-web-app-title';t.content='ERABORN';h.appendChild(t)}catch(e){}})();
/* @include sections/01-utilities.js */
/* @include sections/02-data.js */
/* @include sections/03-world-campaign-continents-history.js */
/* @include sections/04-v71-economy-one-table-for-every-price-and-payout.js */
/* @include sections/52-retention.js */
/* @include sections/05-save.js */
/* @include sections/06-audio.js */
/* @include sections/07-canvas.js */
/* @include sections/08-level-generation.js */
/* @include sections/09-v45-enterable-landmarks-carved-interiors.js */
/* @include sections/10-game-state.js */
/* @include sections/11-combat-helpers.js */
/* @include sections/12-player.js */
/* @include sections/13-enemies.js */
/* @include sections/14-main-update.js */
/* @include sections/15-drawing.js */
/* @include sections/16-land-world.js */
/* @include sections/17-world-art-biomes.js */
/* @include sections/18-landmarks.js */
/* @include sections/19-sniper-ops.js */
/* @include sections/20-hunting-grounds.js */
/* @include sections/21-power-ups-combo-medals-arena.js */
/* @include sections/22-story-mode.js */
/* @include sections/23-land-missions.js */
/* @include sections/24-hud.js */
/* @include sections/25-screens.js */
/* @include sections/26-world-map-ui.js */
/* @include sections/27-v51-cinematic-title-scene-2d-canvas-painted-once-into-layers-anim.js */
/* @include sections/28-v52-photo-real-title-scene.js */
/* @include sections/29-v76-home-screen-cinematic-key-art.js */
/* @include sections/47-assets.js */
/* @include sections/30-3d-view-first-person-third-person.js */
/* @include sections/31-v71-gunfire.js */
/* @include sections/32-v75-screen-space-ambient-occlusion.js */
/* @include sections/33-v73-urban-warfare-enterable-city-blocks.js */
/* @include sections/34-v73-shootdodge-dive-slow-motion-sideways-leap-auto-targets-up-to-.js */
/* @include sections/35-v72-headshot-kill-cam.js */
/* @include sections/36-v68-living-water-and-the-amazon-riverbank.js */
/* @include sections/37-v54-regional-uniforms-history-pieces-realistic-cages-mazes-with-c.js */
/* @include sections/38-v57-pharaoh-s-guards-the-great-sphinx-christ-the-redeemer-over-co.js */
/* @include sections/39-input.js */
/* @include sections/40-menu-scene.js */
/* @include sections/46-diagnostics.js */
/* @include sections/41-loop.js */
/* @include sections/42-v74-operation-midnight-rescue-a-five-mission-campaign-in-present-.js */
/* @include sections/43-v75-scanned-characters-for-operation-midnight-rescue-asia.js */
/* @include sections/44-v80-time-fracture-system.js */

/* @include sections/45-native-lifecycle.js */

/* @include sections/48-beta.js */

/* @include sections/49-combat.js */

/* @include sections/50-world.js */

/* @include sections/51-world-detail.js */

/* @include sections/53-living-world.js */

/* @include sections/54-time-revolution.js */

/* @include sections/55-cinematic.js */

/* @include sections/56-intelligence.js */

/* @include sections/57-visual-realism.js */

/* @include sections/58-physics-destruction.js */

/* @include sections/59-story-operations.js */

/* @include sections/60-character-motion.js */

/* @include sections/61-weapon-presentation.js */

/* @include sections/62-audio-director.js */

/* @include sections/63-engine70.js */
/* @include sections/64-archive70.js */
/* @include sections/65-landscape71.js */
/* @include sections/66-presentation77.js */
/* @include sections/67-visual-lab80.js */
/* @include sections/68-world90.js */
/* @include sections/69-integration100.js */
/* @include sections/70-guidance101.js */
/* @include sections/71-expedition110.js */
/* @include sections/73-voice135.js */
/* @include sections/72-crossroads140.js */
/* @include sections/74-interiors190.js */
/* @include sections/75-weather220.js */
/* @include sections/76-combat250.js */
/* @include sections/77-direction260.js */
/* @include sections/78-footwork270.js */
/* @include sections/80-gallery380.js */
/* @include sections/81-motion390-data.js */
/* @include sections/82-motion390.js */
/* @include sections/83-props400.js */
/* @include sections/84-temporal-fx.js */
/* @include sections/85-sniper-recon.js */
/* @include sections/86-gamepad.js */
/* @include sections/87-instancing680.js */
/* @include sections/88-openworld680.js */
/* @include sections/89-pbr690.js */
/* @include sections/90-urban700.js */
/* @include sections/91-urban-build700.js */
/* @include sections/92-urban-fx700.js */
/* @include sections/93-cities690.js */
/* @include sections/94-effects700.js */
/* @include sections/95-libs720.js */
/* @include sections/96-horizon730.js */
/* @include sections/97-settlements740.js */
/* @include sections/98-labescape151.js */
/* @include sections/99-cars1520.js */
/* @include sections/100-pathlight1520.js */
/* @include sections/101-motion1530.js */
/* @include sections/102-surface1540.js */
/* @include sections/103-cityride1550.js */
/* @include sections/104-solidcars1560.js */
/* @include sections/105-streetsound1590.js */
/* @include sections/106-lean1580.js */
/* @include sections/107-drive1700.js */
/* @include sections/108-pursuit1800.js */
/* @include sections/109-blend1810.js */
/* @include sections/110-speed1820.js */
/* @include sections/111-street1900.js */
/* @include sections/112-tools2000.js */
/* @include sections/113-operation2000.js */
/* @include sections/114-field2100.js */
/* @include sections/115-arsenal2200.js */
/* @include sections/116-camp2300.js */
/* @include sections/117-frontline2400.js */
/* @include sections/118-figures2400.js */
/* @include sections/119-alliance2500.js */
/* @include sections/120-skyline2410.js */
/* @include sections/121-frontier2600.js */
/* @include sections/122-rivals2700.js */
/* @include sections/123-road2800.js */
/* All modules must share this private engine scope. */
goTitle();requestAnimationFrame(frame);
})();
