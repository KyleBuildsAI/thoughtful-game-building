// One room. The film and the playable example use the same timing and drawing code.
const Airlock = (() => {
  const clamp = n => Math.max(0, Math.min(1, n));
  const smooth = n => (n = clamp(n), n * n * (3 - 2 * n));
  const orange = '#ff582d', white = '#f7f6ef', green = '#8bf5d1';
  const fresh = (arrival = 3.6) => ({
    arrival, time: 0, held: 0, ending: '', since: 0, started: false
  });

  // The manual lock takes four seconds. Letting go drains it at twice that speed.
  function step(s, dt, hold, cell) {
    if (s.ending) { s.since += dt; return; }
    if (cell) { s.ending = 'battery'; return; }
    if (hold) s.started = true;
    if (!s.started) return;
    const untilOpen = hold ? 4 - s.held : Infinity;
    const untilHit = s.arrival - s.time;
    const advance = Math.min(dt, untilOpen, untilHit);
    s.time += advance;
    s.held = Math.max(0, s.held + advance * (hold ? 1 : -2));
    if (untilOpen <= dt || untilHit <= dt) {
      s.ending = untilOpen <= untilHit + 1e-8 ? 'manual' : 'caught';
      s.since = dt - advance;
    }
  }

  function draw(c, deck, s, t, {first = false, labels = true, compact = false} = {}) {
    const win = s.ending === 'manual' || s.ending === 'battery';
    const spent = s.ending === 'battery';
    const lost = s.ending === 'caught';
    const age = s.since, p = clamp(s.held / 4);
    const open = win ? smooth(age / .38) - smooth((age - .94) / .38) : 0;
    const x = 760 + (win ? 343 * smooth((age - .16) / .93) : 0);
    const enemyX = 110 + 580 * clamp(s.time / s.arrival);
    const labelSize = compact ? 42 : 23;
    function rect(x,y,w,h,color){ c.fillStyle = color; c.fillRect(x,y,w,h); }
    function circle(x,y,r,color,stroke=0) {
      c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
      if (stroke) { c.strokeStyle = color; c.lineWidth = stroke; c.stroke(); }
      else { c.fillStyle = color; c.fill(); }
    }
    function light(x,y,r,color) {
      const g = c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color); g.addColorStop(1,'rgba(0,0,0,0)');
      c.save(); c.globalCompositeOperation='lighter'; rect(x-r,y-r,2*r,2*r,g); c.restore();
    }
    function text(str,x,y,size,color=white,align='left') {
      c.save(); c.textAlign=align; c.font='bold '+size+'px Consolas, monospace';
      c.shadowBlur=6; c.shadowColor='#000'; c.fillStyle=color; c.fillText(str,x,y); c.restore();
    }
    function metal(x,y,w,h,a,b) {
      const g=c.createLinearGradient(x,y,x+w,y);
      for (const [i,col] of [[0,b],[.09,a],[.2,b],[.74,b],[.92,a],[1,b]]) g.addColorStop(i,col);
      rect(x,y,w,h,g);
    }
    c.save();
    c.drawImage(deck,0,0,1280,720);
    rect(0,0,1280,720,'#00081432');
    // A dark service tunnel beyond the lock. It is visible only with the scanner.
    rect(913,0,367,720,spent ? '#020308f7' : '#040709bd');
    light(738,342,258,'#97d7ff31');
    for (let i=0;i<70;i++) {
      const px = (i*357+t*(6+i%21))%1320-20;
      const py = (i*173+Math.sin(i+t*.66)*14)%354+173;
      rect(px,py,1.5,1.5,'#ffeacc50');
    }
    // Retracting blast door. Each leaf slides under its own steel housing.
    rect(853,170,70,383,'#05090b66');
    c.save(); c.beginPath(); c.rect(840,146,98,423); c.clip();
    for (const sign of [-1,1]) {
      c.save(); c.translate(888,360); c.scale(1,sign); c.translate(0,open*145);
      metal(-30,0,60,200,'#79878c','#20272a');
      rect(-21,0,42,200,'#343c3f');
      for (let k=0;k<6;k++) {
        const y=k*32;
        rect(-18,y+2,36,28,'#0e1316'); rect(-17,y+4,34,25,'#424749');
        rect(-16,y+4,32,1,'#b9c1c3'); rect(-16,y+26,32,2,'#1c2427');
        for(const side of [-1,1]) circle(side*13,y+15,2,'#080c0f');
      }
      rect(-7,1,14,180,'#c3461a'); rect(-6,0,2,180,'#ff956c');
      rect(-29,0,58,3,'#0d0f11');
      rect(-28,4,56,3,win ? green : orange);
      c.restore();
    }
    c.restore();
    for(const side of [-1,1]) {
      c.save(); c.translate(888,360); c.scale(1,side);
      rect(-52,129,104,152,'#080910');
      metal(-48,134,96,127,'#61717a','#22282a');
      rect(-35,140,70,101,'#121c1f');
      for(let i=0;i<8;i++) rect(-30,157+i*10,60,4,'#394044');
      rect(-32,143,64,6,win?green:orange); c.restore();
      light(888,360+side*142,65,win?'#69ffb94a':'#ff451849');
    }
    // The threat is a six-legged maintenance machine. Opposite feet alternate.
    if (!first) {
      const ex=enemyX, ey=360+Math.sin(s.time*4)*13;
      light(ex,ey,156,'#ff1a024d');
      c.save(); c.translate(ex,ey); c.rotate(Math.cos(s.time*4)*.08);
      c.shadowColor='#000'; c.shadowBlur=9; c.shadowOffsetY=8;
      for (const side of [-1,1]) for (let i=-1;i<=1;i++) {
        const phase=s.time*15+Math.PI*(i+(side+1)/2);
        const fx=40*i+Math.cos(phase)*10, fy=side*(53+Math.sin(phase)*7);
        for (const [w,col] of [[12,'#100f12'],[6,'#645958'],[2,'#d49c86']]) {
          c.beginPath(); c.moveTo(i*16,side*9); c.lineTo(i*32+11,side*29);
          c.lineTo(fx,fy); c.lineWidth=w; c.strokeStyle=col; c.stroke();
        }
        circle(fx,fy,4,'#100a09');
      }
      circle(0,0,31,'#0c0b0c'); circle(0,0,27,'#613429');
      circle(0,0,24,'#181418'); metal(-21,-12,41,24,'#73534b','#282023');
      rect(13,-12,7,24,'#ff491f'); rect(15,-7,3,14,'#fff0cf');
      rect(-13,-4,15,8,'#ff431c'); c.restore();
      light(ex+20,ey,55,'#ff3d17aa');
      circle(ex,ey,72+22*(t%1),'rgba(255,92,49,'+(.57*(1-t%1))+')',1.5);
      if (labels && !win && !lost) {
        text(Math.max(0,s.arrival-s.time).toFixed(1)+'s',ex,ey-82,labelSize,'#ff936c','center');
      }
    }
    // Lamp and independently moving shoulders, boots, helmet and backpack.
    const walk=win && age>.16 && age<1.09 ? Math.sin(age*24) : 0;
    const py=360+Math.sin(t*3)*1.4;
    if(!spent) light(x+20,py,109,'#a2dafa4a');
    c.save(); c.translate(x,py);
    c.shadowColor='#000'; c.shadowBlur=10; c.shadowOffsetY=5;
    for (const side of [-1,1]) {
      metal(-17+side*walk*13,side*10-6,31,13,'#7a8183','#1a2025');
      circle(-2,side*24,14,'#192123');circle(-1,side*24,11,'#b1babe');
      rect(-3,side*24-10,6,19,'#e55623');
      metal(6-side*walk*8,side*21-6,20,12,'#b7b9b8','#525d61');
    }
    metal(-27,-18,20,36,'#596169','#222c33');
    rect(-26,-11,3,22,spent ? '#767676' : green);
    circle(3,0,21,'#161d22');circle(4,0,18,'#e2e7de');
    circle(8,0,15,'#9ba6aa'); circle(14,0,12,'#172629');
    rect(20,-7,3,14,'#e5ffff'); c.restore();
    if(!win && !lost) {
      circle(x,py,57,'#ffffff42',2);
      c.beginPath();c.arc(x,py,57,-Math.PI/2,2*Math.PI*p-Math.PI/2);
      c.lineWidth=5; c.strokeStyle=white; c.stroke();
      if (labels) text('YOU',x,py+100,compact ? 40 : 20,white,'center');
    }
    if(win && !first && !spent) {
      c.save(); c.beginPath(); c.rect(912,192,368,329); c.clip();
      const r=clamp((age-.57)/1.3)*382;
      light(x,py,Math.max(1,r),'#51ffd352');
      for (let i=0;i<3;i++) circle(x,py,Math.max(.01,r-70*i),green,1.4);
      c.restore();
    }
    if(lost) rect(0,0,1280,720,'rgba(245,45,0,'+(.35*Math.exp(-7*age)+.06)+')');
    const fade=c.createLinearGradient(0,0,0,720);
    for(const [f,col] of [[0,'#030609fe'],[.18,'#030609c2'],[.33,'#03060900'],[.67,'#03060900'],[.82,'#030609dc'],[1,'#030609ff']]) fade.addColorStop(f,col);
    rect(0,0,1280,720,fade);
    c.restore();
  }
  return {fresh,step,draw};
})();
if (typeof module === 'object') module.exports=Airlock;
