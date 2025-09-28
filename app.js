
const game = ["⚀","⚁","⚂","⚃","⚄","⚅"]; 
   
  const die1El = document.getElementById('die1');
    const die2El = document.getElementById('die2');
    const rollBtn = document.getElementById('rollBtn');
    const resetBtn = document.getElementById('resetBtn');
    const resultEl = document.getElementById('result');
    const p1ScoreEl = document.getElementById('p1Score');
    const p2ScoreEl = document.getElementById('p2Score');

    let p1 = 0, p2 = 0;

    function rollDie(){
      // Returns a number 1..6
      return Math.floor(Math.random() * 6) + 1;
    }

    function animateRoll(cb){
      // animation effect
      const start = performance.now();
      const duration = 420; // ms
      const raf = (t) => {
        const elapsed = t - start;
        // during animation
        const a = Math.floor(Math.random()*6)+1;
        const b = Math.floor(Math.random()*6)+1;
        die1El.textContent = game[a-1];
        die2El.textContent = game[b-1];
        if (elapsed < duration) {
          requestAnimationFrame(raf);
        } else {
          cb();
        }
      };
      requestAnimationFrame(raf);
    }

    function roll(){
      rollBtn.disabled = true;
      resultEl.textContent = 'Rolling…';
      animateRoll(() => {
        const a = rollDie();
        const b = rollDie();
        die1El.textContent = game[a-1];
        die2El.textContent = game[b-1];

        if (a > b) {
          resultEl.textContent = `Player 1 wins this round (${a} vs ${b}).`;
          p1++;
        } else if (b > a) {
          resultEl.textContent = `Player 2 wins this round (${b} vs ${a}).`;
          p2++;
        } else {
          resultEl.textContent = `It's a tie (${a} vs ${b}).`;
        }

        p1ScoreEl.textContent = p1;
        p2ScoreEl.textContent = p2;
        rollBtn.disabled = false;
      });
    }

    function reset(){
      p1 = 0; p2 = 0;
      p1ScoreEl.textContent = '0';
      p2ScoreEl.textContent = '0';
      die1El.textContent = game[4]; // 5
      die2El.textContent = game[2]; // 3
      resultEl.textContent = 'Ready.';
    }

    rollBtn.addEventListener('click', roll);
    resetBtn.addEventListener('click', reset);

    // Keyboard: Space to roll, R to reset
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') { e.preventDefault(); roll(); }
      if (e.key.toLowerCase() === 'r') { reset(); }
    });
  