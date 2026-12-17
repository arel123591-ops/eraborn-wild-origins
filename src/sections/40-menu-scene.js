/* ================= menu scene ================= */
function makeScene(){const ni=Math.min(Math.max(0,nextIdx()),M.length-1);const m=M.slice(ni).find(q=>q.w)||M.find(q=>q.w);const s=newWorld(Object.assign({},m,{kind:'Mission'}),true);s.P.x=s.L.w/2;s.P.y=s.L.h/2;s.cam.x=s.P.x;s.cam.y=s.P.y;return s}
function updateMenu(dt){const s=scene;s.t+=dt;const P=s.P;const tx=s.L.w/2+Math.cos(s.t*.18)*s.L.w*.3,ty=s.L.h/2+Math.sin(s.t*.29)*s.L.h*.25;const dx=tx-P.x,dy=ty-P.y,l=hyp(dx,dy)||1;P.vx=lerp(P.vx,dx/l*120,dt);P.vy=lerp(P.vy,dy/l*120,dt);P.x+=P.vx*dt;P.y+=P.vy*dt;pushOut(s.L,P,40);P.ang+=angDiff(P.ang,Math.atan2(P.vy,P.vx))*Math.min(1,dt*3);P.swim=.4;
 s.cam.x=lerp(s.cam.x,P.x+(W>760?-W*.18/VS:0),dt*2);s.cam.y=lerp(s.cam.y,P.y+(W>760?0:-H*.12/VS),dt*2);clampCam(s);
 if(Math.random()<dt*3)bubbles(s,P.x,P.y,1,10);
 const g0=G;G=s;updParts(dt);updAmbient(s,dt);G=g0}

