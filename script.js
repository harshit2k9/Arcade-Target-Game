(() => {
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const frame = document.getElementById('gameFrame');
  const $ = id => document.getElementById(id);
  const ui = {
    score: $('scoreValue'), best: $('bestValue'), hits: $('hitsValue'), missed: $('missedValue'),
    overlay: $('gameOverlay'), final: $('finalScore'), hint: $('canvasHint'),
    pause: $('pauseButton')
  };
  const ravenImage = new Image();
  ravenImage.src = 'https://frankslaboratory.co.uk/downloads/raven.png';
  const boomImage = new Image();
  boomImage.src = 'https://frankslaboratory.co.uk/downloads/boom.png';
  let audioEnabled = true;
  let audioContext = null;
  let width = 0, height = 0, dpr = 1;
  let score = 0, hits = 0, missed = 0, best = Number(localStorage.getItem('shoot-enemy-best') || 0);
  let targets = [], particles = [], bursts = [];
  let elapsed = 0, spawnClock = 0, lastTime = 0;
  let running = true, gameOver = false, hasPlayed = false;
  const rand = (min, max) => Math.random() * (max - min) + min;
  const pad = n => String(n).padStart(3, '0');

  function resize() {
    const rect = frame.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    targets.forEach(t => { t.y = Math.min(t.y, Math.max(8, height - t.h - 8)); });
  }
  new ResizeObserver(resize).observe(frame);
  window.addEventListener('orientationchange', () => setTimeout(resize, 120));

  function updateHud() {
    ui.score.textContent = pad(score); ui.best.textContent = pad(best);
    ui.hits.textContent = pad(hits); ui.missed.textContent = String(missed).padStart(2, '0');
  }
  function playPop() {
    if (!audioEnabled) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      if (audioContext.state === 'suspended') audioContext.resume();
      const osc = audioContext.createOscillator(), gain = audioContext.createGain();
      osc.type = 'sine'; osc.frequency.setValueAtTime(620, audioContext.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, audioContext.currentTime + .11);
      gain.gain.setValueAtTime(.09, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .12);
      osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime + .13);
    } catch (_) {}
  }
  class Target {
    constructor() {
      this.scale = rand(.42, .78);
      this.w = 271 * this.scale; this.h = 194 * this.scale;
      this.x = width + this.w; this.y = rand(12, Math.max(13, height - this.h - 12));
      this.speed = rand(2.2, 4.1) * (1 + Math.min(score, 35) * .018);
      this.vy = rand(-1.3, 1.3); this.frame = 0; this.flap = 0;
      this.color = `hsl(${Math.floor(rand(0,360))} 75% 65%)`;
      this.alive = true;
    }
    update(dt) {
      this.x -= this.speed * dt * .06; this.y += this.vy * dt * .06;
      if (this.y < 6 || this.y + this.h > height - 6) this.vy *= -1;
      this.flap += dt; if (this.flap > 95) { this.frame = (this.frame + 1) % 5; this.flap = 0; }
      if (this.x + this.w < 0) { this.alive = false; missed++; endGame(); updateHud(); }
    }
    draw() {
      if (ravenImage.complete && ravenImage.naturalWidth) {
        ctx.drawImage(ravenImage, this.frame * 271, 0, 271, 194, this.x, this.y, this.w, this.h);
      } else {
        ctx.fillStyle = this.color; ctx.beginPath(); ctx.ellipse(this.x+this.w/2,this.y+this.h/2,this.w*.42,this.h*.3,0,0,Math.PI*2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(this.x+this.w*.68,this.y+this.h*.39,3,0,Math.PI*2); ctx.fill();
      }
    }
  }
  function makeBurst(x,y,size) {
    bursts.push({x,y,size,life:0});
    for(let i=0;i<13;i++) particles.push({x,y,vx:rand(-3,3),vy:rand(-3,3),life:rand(250,520),max:520,size:rand(2,5)});
  }
  function drawBurst(b) {
    const alpha = Math.max(0, 1 - b.life / 420);
    ctx.save(); ctx.globalAlpha = alpha;
    if (boomImage.complete && boomImage.naturalWidth) {
      const f = Math.min(5, Math.floor(b.life / 70));
      ctx.drawImage(boomImage, f*200, 0, 200, 179, b.x-b.size*.3, b.y-b.size*.3, b.size*1.2, b.size*1.2);
    } else {
      ctx.strokeStyle = '#b8f36b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(b.x,b.y,12+b.life*.09,0,Math.PI*2); ctx.stroke();
    }
    ctx.restore();
  }
  function shoot(e) {
    if (!running || gameOver) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    for (let i=targets.length-1;i>=0;i--) {
      const t=targets[i];
      const padHit = Math.max(7, t.w*.07);
      if (x>=t.x-padHit && x<=t.x+t.w+padHit && y>=t.y-padHit && y<=t.y+t.h+padHit) {
        t.alive=false; score++; hits++; best=Math.max(best,score);
        localStorage.setItem('shoot-enemy-best',String(best));
        makeBurst(x,y,Math.max(t.w,t.h)*.65); playPop(); updateHud();
        if (!hasPlayed) { hasPlayed=true; ui.hint.style.opacity='0'; }
        return;
      }
    }
  }
  canvas.addEventListener('pointerdown', e => { e.preventDefault(); shoot(e); });
  function pauseGame() {
    if (gameOver) return;
    running=!running; ui.pause.textContent=running?'Ⅱ':'▶';
    ui.pause.setAttribute('aria-label',running?'Pause game':'Resume game');
    if (running) { lastTime=performance.now(); requestAnimationFrame(loop); }
    else {
      ctx.save(); ctx.fillStyle='#07101b99'; ctx.fillRect(0,0,width,height);
      ctx.fillStyle='#f1f5fb'; ctx.textAlign='center'; ctx.font='600 28px Space Grotesk, sans-serif'; ctx.fillText('PAUSED',width/2,height/2);
      ctx.font='12px DM Mono, monospace'; ctx.fillStyle='#a9b8cc'; ctx.fillText('PRESS P OR PLAY TO RESUME',width/2,height/2+27); ctx.restore();
    }
  }
  function endGame() {
    if (gameOver) return;
    gameOver=true; running=false;
    ui.final.textContent=pad(score); ui.overlay.hidden=false;
    $('overlayTitle').textContent='Game over';
    $('overlayMessage').textContent=missed>1?'Targets slipped past your defence. Ready to try again?':'A target got away. Ready for another run?';
    $('overlayKicker').textContent='SESSION ENDED';
    ui.pause.textContent='Ⅱ'; updateHud();
  }
  function startGame() {
    score=0; hits=0; missed=0; targets=[]; particles=[]; bursts=[];
    elapsed=0; spawnClock=0; gameOver=false; running=true; hasPlayed=false;
    ui.overlay.hidden=true; ui.hint.style.opacity='1'; ui.pause.textContent='Ⅱ';
    ui.pause.setAttribute('aria-label','Pause game'); updateHud();
    lastTime=performance.now(); requestAnimationFrame(loop);
  }
  $('playAgainButton').addEventListener('click',startGame);
  $('restartButton').addEventListener('click',startGame);
  ui.pause.addEventListener('click',pauseGame);
  window.addEventListener('keydown',e=>{
    if (e.code==='Space' || e.key.toLowerCase()==='p') { e.preventDefault(); pauseGame(); }
    if (e.key.toLowerCase()==='r') startGame();
  });
  function loop(now) {
    if (!running || gameOver) return;
    const dt=Math.min(40,Math.max(0,now-lastTime)); lastTime=now; elapsed+=dt; spawnClock+=dt;
    ctx.clearRect(0,0,width,height);
    const spawnEvery=Math.max(360,760-score*7);
    if (spawnClock>spawnEvery) { targets.push(new Target()); spawnClock=0; }
    targets.forEach(t=>t.update(dt)); targets=targets.filter(t=>t.alive);
    targets.forEach(t=>t.draw());
    particles.forEach(p=>{p.x+=p.vx*dt*.06;p.y+=p.vy*dt*.06;p.life-=dt;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='#b8f36b';ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fill();});
    ctx.globalAlpha=1; particles=particles.filter(p=>p.life>0);
    bursts.forEach(b=>{b.life+=dt;drawBurst(b);}); bursts=bursts.filter(b=>b.life<420);
    if (running && !gameOver) requestAnimationFrame(loop);
  }
  resize(); updateHud(); lastTime=performance.now(); requestAnimationFrame(loop);
})();