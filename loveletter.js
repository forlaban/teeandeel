$(document).ready(function () {
  var envelope = $("#envelope");
  var btn_open = $("#open");
  var btn_reset = $("#reset");

  btn_open.click(function () { envelope.addClass("open").removeClass("close"); });
  btn_reset.click(function () { envelope.addClass("close").removeClass("open"); });

  // --- Heart Clicker Game Logic ---
  let count = 0;
  const heartBtn = document.getElementById('click-heart');
  const voiceBox = document.getElementById('voice-message');
  const instructions = document.getElementById('game-instructions');

  if (heartBtn) {
    heartBtn.addEventListener('click', function() {
        count++;
        
        // Heart grows bigger with each click
        let newSize = 60 + (count * 20); 
        heartBtn.style.fontSize = newSize + "px";

        if (count >= 5) {
            heartBtn.style.display = 'none'; 
            instructions.style.display = 'none'; 
            
            // This removes the class that hides the box
            voiceBox.classList.remove('force-hide');
            
            createExplosion();
            voiceBox.scrollIntoView({ behavior: 'smooth' });
        }
    });
  }

  function createExplosion() {
      for (let i = 0; i < 30; i++) {
          const h = document.createElement('div');
          h.innerHTML = "❤️";
          h.style.position = "fixed";
          h.style.left = "50%";
          h.style.top = "50%";
          h.style.fontSize = "30px";
          h.style.zIndex = "9999";
          h.style.pointerEvents = "none";
          document.body.appendChild(h);
          const dx = (Math.random() - 0.5) * window.innerWidth;
          const dy = (Math.random() - 0.5) * window.innerHeight;
          h.animate([
              { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
              { transform: `translate(${dx}px, ${dy}px) scale(2)`, opacity: 0 }
          ], { duration: 1500 }).onfinish = () => h.remove();
      }
  }
});