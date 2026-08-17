/* ================================================================
   Feliz Cumpleaños, Valentina Yamilet — script.js
   - Partículas tipo estrellas (generadas; el parpadeo es CSS)
   - Confeti de bienvenida (canvas, se dispara al abrir el regalo)
   - Reproductor de "Daechwita" (Agust D) en MP3 local
     Archivo: daechwita.mp3 (coloque aquí su copia legal del tema)
   - Overlay de entrada + botón pausa/play del audio
   ================================================================ */

(function () {
  "use strict";

  /* ==============================================================
     Sección 1 — Partículas tipo estrellas (30-35, posiciones
     aleatorias). Solo se crean los nodos; animar lo hace el CSS.
     ============================================================== */
  var starsBox = document.getElementById("stars");
  var cols = ["#a78bc9", "#8fd3c7", "#efe9e0"];
  var count = 30 + Math.floor(Math.random() * 6); // 30-35

  function makeStars() {
    for (var i = 0; i < count; i++) {
      var s = document.createElement("span");
      s.className = "star";
      var size = 2 + Math.random() * 3;
      s.style.left = (Math.random() * 100) + "%";
      s.style.top = (Math.random() * 100) + "%";
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.background = cols[Math.floor(Math.random() * cols.length)];
      /* Duración y delay negativos → cada estrella parpadea en fase distinta */
      s.style.animationDuration = (2.5 + Math.random() * 3.5) + "s";
      s.style.animationDelay = (-Math.random() * 6) + "s";
      starsBox.appendChild(s);
    }
  }
  if (starsBox) {
    makeStars();
  }

  /* ==============================================================
     Sección 2 — Confeti de bienvenida (canvas). Exponemos fireConfetti()
     para llamarlo al abrir el regalo (gesto de interacción).
     ============================================================== */
  var confetti = document.getElementById("confetti");
  var cctx = confetti && confetti.getContext ? confetti.getContext("2d") : null;

  function fireConfetti() {
    if (!cctx) return;
    var conf = [];
    var colors = ["#a78bc9", "#8fd3c7", "#efe9e0", "#d6c9e8", "#ffffff"];
    confetti.width = window.innerWidth;
    confetti.height = window.innerHeight;
    for (var i = 0; i < 90; i++) {
      conf.push({
        x: Math.random() * confetti.width,
        y: -20 - Math.random() * confetti.height * 0.6,
        w: 5 + Math.random() * 5,
        h: 7 + Math.random() * 7,
        v: 1.5 + Math.random() * 2.5,
        r: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.12,
        c: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    function draw() {
      cctx.clearRect(0, 0, confetti.width, confetti.height);
      var alive = false;
      for (var i = 0; i < conf.length; i++) {
        var p = conf[i];
        p.y += p.v;
        p.x += Math.sin(p.y * 0.012 + i) * 0.6;
        p.r += p.vr;
        if (p.y < confetti.height + 20) {
          alive = true;
          cctx.save();
          cctx.translate(p.x, p.y);
          cctx.rotate(p.r);
          cctx.fillStyle = p.c;
          cctx.globalAlpha = 0.85;
          cctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          cctx.restore();
        }
      }
      if (alive) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", function () {
    if (confetti) {
      confetti.width = window.innerWidth;
      confetti.height = window.innerHeight;
    }
  });

  /* ==============================================================
     Sección 3 — Reproductor MP3. El clic del usuario en el overlay
     es el gesto que desbloquea el audio (sin autoplay forzado).
     ============================================================== */
  var audio = document.getElementById("audio");
  var audioToggle = document.getElementById("audioToggle");
  var audioStatus = document.getElementById("audioStatus");
  var overlay = document.getElementById("overlay");
  var openBtn = document.getElementById("openGift");

  /* Refleja el estado del audio en el botón y su puntito pulsante */
  function setAudioUI(running, message) {
    audioToggle.setAttribute("aria-pressed", running ? "true" : "false");
    audioStatus.textContent = message || (running ? "Sonando" : "En pausa");
  }

  /* Intenta reproducir; si el MP3 falta, avisa con claridad */
  function playAudio() {
    audio.play().catch(function () {
      setAudioUI(false, "MP3 no encontrado");
    });
  }

  /* Sincroniza la UI con los eventos reales del elemento de audio */
  if (audio) {
    audio.addEventListener("play", function () { setAudioUI(true); });
    audio.addEventListener("pause", function () { setAudioUI(false); });
  }

  /* ---- Overlay "Abrir mi regalo" → inicia audio + confeti ---- */
  if (overlay && openBtn) {
    openBtn.addEventListener("click", function () {
      overlay.classList.add("is-hidden");
      playAudio();               // gesto de interacción → sin bloqueo
      setAudioUI(true, "Sonando");
      fireConfetti();
      setTimeout(fireConfetti, 700);
    });
  }

  /* ---- Botón pausa/play dentro de la tarjeta ---- */
  if (audioToggle) {
    audioToggle.addEventListener("click", function () {
      if (!overlay.classList.contains("is-hidden")) {
        return; // no iniciar antes de abrir el regalo
      }
      if (audio.paused) {
        playAudio();
      } else {
        audio.pause();
      }
    });
  }
})();