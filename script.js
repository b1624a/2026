document.addEventListener("DOMContentLoaded", () => {
  const SENDER_NAME = "玲珠";
  const btnSolstice = document.getElementById("btn-solstice");
  const btnYearend = document.getElementById("btn-yearend");
  const cardSolstice = document.getElementById("card-solstice");
  const cardYearend = document.getElementById("card-yearend");

  // 切換賀卡函式
  function switchCard(target) {
    const isSolstice = target === "solstice";

    btnSolstice.classList.toggle("active", isSolstice);
    btnYearend.classList.toggle("active", !isSolstice);

    cardSolstice.classList.toggle("active", isSolstice);
    cardYearend.classList.toggle("active", !isSolstice);
  }

  btnSolstice.addEventListener("click", () => switchCard("solstice"));
  btnYearend.addEventListener("click", () => switchCard("yearend"));

  // 冬至迎福圓互動祝福語
  const bowl = document.getElementById("bowl-interactive");
  const hint = document.getElementById("solstice-hint");
  const blessings = [
    `迎到白福圓：${SENDER_NAME} 祝您歲歲平安，心想事成！`,
    `迎到紅福圓：${SENDER_NAME} 祝您良緣美滿，鴻運當頭！`,
    `迎到金福圓：${SENDER_NAME} 祝您財源廣進，富貴盈門！`,
    `福圓暖心：${SENDER_NAME} 願您冬日無寒，事事圓滿！`,
  ];
  let blessingIndex = 0;

  bowl.addEventListener("click", () => {
    hint.textContent = blessings[blessingIndex];
    blessingIndex = (blessingIndex + 1) % blessings.length;
  });

  // 背景飄落金粉與梅花微粒動畫（依螢幕尺寸調整密度以利手機省電）
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = window.innerWidth < 480 ? 22 : 36;
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.4 + 1.2,
      speedY: Math.random() * 0.4 + 0.16,
      speedX: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.5 + 0.2,
      color: Math.random() > 0.35 ? "229, 198, 135" : "255, 220, 210",
    }));
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y += p.speedY;
      p.x += p.speedX;
      if (p.y > canvas.height + 10) {
        p.y = -10;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.x < -10) p.x = canvas.width + 10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }

  resizeCanvas();
  createParticles();
  animate();
  window.addEventListener("resize", () => {
    resizeCanvas();
    createParticles();
  });
});