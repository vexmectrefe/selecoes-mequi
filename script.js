(() => {
  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function easeOut(value) {
    return 1 - Math.pow(1 - value, 3);
  }

  /* INTRO PINADA */

  const introPin = document.querySelector("#introPin");
  const introPinLogo = document.querySelector("#introPinLogo");
  const introPinTitle = document.querySelector("#introPinTitle");
  const introPinSubtitle = document.querySelector("#introPinSubtitle");
  const selecoesPoster = document.querySelector("#selecoesPoster");

  function updateIntroPin() {
    if (!introPin || !introPinLogo || !introPinTitle || !introPinSubtitle) return;

    const rect = introPin.getBoundingClientRect();
    const maxScroll = introPin.offsetHeight - window.innerHeight;

    let progress = -rect.top / maxScroll;
    progress = clamp(progress, 0, 1);

    const logoIn = clamp(progress / 0.22, 0, 1);
    const logoUp = clamp((progress - 0.22) / 0.22, 0, 1);
    const titleIn = clamp((progress - 0.34) / 0.20, 0, 1);
    const titleOut = clamp((progress - 0.54) / 0.16, 0, 1);
    const subtitleIn = clamp((progress - 0.42) / 0.16, 0, 1);
    const subtitleOut = clamp((progress - 0.56) / 0.12, 0, 1);
    const posterIn = clamp((progress - 0.62) / 0.25, 0, 1);

    const easeLogo = easeOut(logoIn);
    const easeUp = easeOut(logoUp);
    const easeTitle = easeOut(titleIn);
    const easeTitleOut = easeOut(titleOut);
    const easeSubtitle = easeOut(subtitleIn);
    const easePoster = easeOut(posterIn);

    const logoX = -120 + easeLogo * 120;
    const logoY = -115 * easeUp;
    const logoScale = 0.85 + easeLogo * 0.15 - easeUp * 0.32;

    introPinLogo.style.opacity = Math.max(0, easeLogo * (1 - posterIn * 2));
    introPinLogo.style.transform = `
      translateX(${logoX}vw)
      translateY(${logoY}px)
      scale(${logoScale})
    `;

    introPinTitle.style.opacity = easeTitle * (1 - easeTitleOut);
    introPinTitle.style.transform = `
      translate(-50%, ${70 - easeTitle * 70 - easeTitleOut * 70}px)
      scale(${0.96 + easeTitle * 0.04})
    `;

    introPinSubtitle.style.opacity = easeSubtitle * (1 - subtitleOut);
    introPinSubtitle.style.transform = `
      translateY(${24 - easeSubtitle * 24 + subtitleOut * 20}px)
    `;

    if (selecoesPoster) {
      const rotateX = 85 - easePoster * 85;
      const rotateY = -60 + easePoster * 60;
      const rotateZ = -14 + easePoster * 14;
      const scale = 0.45 + easePoster * 0.55;

      selecoesPoster.style.opacity = easePoster;
      selecoesPoster.style.transform = `
        translate(-50%, -50%)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        rotateZ(${rotateZ}deg)
        scale(${scale})
      `;

      selecoesPoster.style.filter = `
        blur(${16 - easePoster * 16}px)
        drop-shadow(0 0 ${50 + easePoster * 30}px rgba(255, 204, 0, .42))
      `;
    }
  }

  window.addEventListener("scroll", updateIntroPin);
  window.addEventListener("load", updateIntroPin);
  window.addEventListener("resize", updateIntroPin);

  /* MATCHUP */

  const teams = [
    {
      name: "Brasil",
      img: "./assets/burguerbrasil-removebg-preview.png",
      flag: "https://flagcdn.com/w80/br.png",
      ata: 99,
      mei: 98,
      def: 97,
      stars: "★★★★★"
    },
    {
      name: "Alemanha",
      img: "./assets/burgueralemanha-removebg-preview.png",
      flag: "https://flagcdn.com/w80/de.png",
      ata: 97,
      mei: 99,
      def: 94,
      stars: "★★★★☆"
    },
    {
      name: "Argentina",
      img: "./assets/burguerargentina-removebg-preview.png",
      flag: "https://flagcdn.com/w80/ar.png",
      ata: 96,
      mei: 98,
      def: 95,
      stars: "★★★★☆"
    },
    {
      name: "México",
      img: "./assets/burguer_mexico-removebg-preview.png",
      flag: "https://flagcdn.com/w80/mx.png",
      ata: 95,
      mei: 99,
      def: 93,
      stars: "★★★★☆"
    },
    {
      name: "EUA",
      img: "./assets/burguerusa-removebg-preview.png",
      flag: "https://flagcdn.com/w80/us.png",
      ata: 94,
      mei: 96,
      def: 92,
      stars: "★★★☆☆"
    },
    {
      name: "Itália",
      img: "./assets/burgueritalia-removebg-preview.png",
      flag: "https://flagcdn.com/w80/it.png",
      ata: 96,
      mei: 97,
      def: 95,
      stars: "★★★★☆"
    },
    {
      name: "Espanha",
      img: "./assets/burguerespanha-removebg-preview.png",
      flag: "https://flagcdn.com/w80/es.png",
      ata: 95,
      mei: 98,
      def: 94,
      stars: "★★★★☆"
    }
  ];

  let homeIndex = 0;
  let awayIndex = 1;

  function renderTeam(side, index) {
    const team = teams[index];

    const main = document.querySelector(`.${side}-card .team-main`);
    const flag = document.querySelector(`#${side}MiniFlag`);
    const name = document.querySelector(`#${side}Name`);
    const img = document.querySelector(`#${side}Img`);
    const stars = document.querySelector(`#${side}Stars`);
    const ata = document.querySelector(`#${side}Ata`);
    const mei = document.querySelector(`#${side}Mei`);
    const def = document.querySelector(`#${side}Def`);

    if (!main || !flag || !name || !img || !stars || !ata || !mei || !def) return;

    main.classList.add("changing");

    setTimeout(() => {
      flag.style.backgroundImage = `url(${team.flag})`;
      name.textContent = team.name;
      img.src = team.img;
      img.alt = team.name;
      stars.textContent = team.stars;
      ata.textContent = team.ata;
      mei.textContent = team.mei;
      def.textContent = team.def;

      main.classList.remove("changing");
    }, 220);
  }

  function nextIndex(current) {
    return (current + 1) % teams.length;
  }

  function prevIndex(current) {
    return (current - 1 + teams.length) % teams.length;
  }

  renderTeam("home", homeIndex);
  renderTeam("away", awayIndex);

  document.querySelector("#nextHome")?.addEventListener("click", () => {
    homeIndex = nextIndex(homeIndex);
    renderTeam("home", homeIndex);
  });

  document.querySelector("#prevHome")?.addEventListener("click", () => {
    homeIndex = prevIndex(homeIndex);
    renderTeam("home", homeIndex);
  });

  document.querySelector("#nextAway")?.addEventListener("click", () => {
    awayIndex = nextIndex(awayIndex);
    renderTeam("away", awayIndex);
  });

  document.querySelector("#prevAway")?.addEventListener("click", () => {
    awayIndex = prevIndex(awayIndex);
    renderTeam("away", awayIndex);
  });

  /* CHAPA PINADA */

  const grillPin = document.querySelector("#grillPin");
  const grillLines = document.querySelectorAll(".grill-line");
  const grillLayers = document.querySelectorAll(".grill-layer");

  function updateGrillPin() {
    if (!grillPin) return;

    const rect = grillPin.getBoundingClientRect();
    const maxScroll = grillPin.offsetHeight - window.innerHeight;

    let progress = -rect.top / maxScroll;
    progress = clamp(progress, 0, 1);

    const sceneIn = easeOut(clamp(progress / 0.22, 0, 1));

    grillPin.style.setProperty("--scene-o", sceneIn);
    grillPin.style.setProperty("--scene-y", `${80 - sceneIn * 80}px`);
    grillPin.style.setProperty("--scene-s", `${0.94 + sceneIn * 0.06}`);

    grillLines.forEach((line, index) => {
      const start = 0.10 + index * 0.10;
      const end = start + 0.24;

      const raw = clamp((progress - start) / (end - start), 0, 1);
      const p = easeOut(raw);

      line.style.setProperty("--line-o", p);
      line.style.setProperty("--line-y", `${60 - p * 60}px`);
      line.style.setProperty("--line-blur", `${10 - p * 10}px`);
    });

    const descP = easeOut(clamp((progress - 0.56) / 0.20, 0, 1));
    grillPin.style.setProperty("--desc-o", descP);
    grillPin.style.setProperty("--desc-y", `${24 - descP * 24}px`);

    grillLayers.forEach((item, index) => {
      const start = 0.18 + index * 0.065;
      const end = start + 0.32;

      const raw = clamp((progress - start) / (end - start), 0, 1);
      const p = easeOut(raw);

      const finalY = Number(item.dataset.y);
      const startY = -420;

      const y = startY + (finalY - startY) * p;
      const rotate = (index % 2 === 0 ? -8 : 8) * (1 - p);
      const scale = 0.75 + p * 0.25;

      item.style.opacity = p;
      item.style.transform = `
        translate(-50%, ${y}px)
        rotate(${rotate}deg)
        scale(${scale})
      `;
    });
  }

  window.addEventListener("scroll", updateGrillPin);
  window.addEventListener("load", updateGrillPin);
  window.addEventListener("resize", updateGrillPin);

 })()
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector("#penaltyFinal");
  if (!section) return;

  const arena = section.querySelector("#penaltyField");
  const ball = section.querySelector("#penaltyBall");
  const keeper = section.querySelector("#penaltyKeeper");
  const target = section.querySelector("#penaltyTarget");
  const buttons = section.querySelectorAll(".team-option");

  const rewardTeam = section.querySelector("#rewardTeam");
  const rewardBurger = section.querySelector("#rewardBurger");
  const modal = section.querySelector("#goalModal");
  const modalBurger = section.querySelector("#modalBurger");
  const closeModal = section.querySelector("#closeGoalModal");

  if (!arena || !ball || !keeper || !target) {
    console.log("Penalty: algum elemento não foi encontrado");
    return;
  }

  let canShoot = true;
  let keeperX = 50;
  let keeperDir = 1;
  let aimX = arena.offsetWidth / 2;
  let aimY = arena.offsetHeight / 2;

  function moveKeeper() {
    keeperX += keeperDir * 0.45;

    if (keeperX > 68 || keeperX < 32) {
      keeperDir *= -1;
    }

    keeper.style.left = `${keeperX}%`;
    requestAnimationFrame(moveKeeper);
  }

  moveKeeper();

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      buttons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      const teamName = btn.dataset.name;
      const burgerSrc = btn.dataset.burger;
      const ballSrc = btn.dataset.ball;

      if (rewardTeam) rewardTeam.textContent = teamName;
      if (rewardBurger) rewardBurger.src = burgerSrc;
      if (modalBurger) modalBurger.src = burgerSrc;

      if (ballSrc) {
        ball.src = ballSrc;
        ball.alt = `Bola ${teamName}`;
      }

      resetBall();
    });
  });

  arena.addEventListener("mousemove", (e) => {
    const rect = arena.getBoundingClientRect();

    aimX = e.clientX - rect.left;
    aimY = e.clientY - rect.top;

    target.style.left = `${aimX}px`;
    target.style.top = `${aimY}px`;
  });

  arena.addEventListener("click", () => {
    if (!canShoot) return;

    canShoot = false;

    const rect = arena.getBoundingClientRect();

    ball.style.left = `${aimX}px`;
    ball.style.bottom = `${rect.height - aimY}px`;
    ball.style.transform = "translate(-50%, 0) scale(.62) rotate(720deg)";

    const goalLeft = rect.width / 2 - 195;
    const goalRight = rect.width / 2 + 195;
    const goalTop = 42;
    const goalBottom = 192;

    const hitGoal =
      aimX > goalLeft &&
      aimX < goalRight &&
      aimY > goalTop &&
      aimY < goalBottom;

    setTimeout(() => {
      if (hitGoal) {
        modal?.classList.add("active");
      }

      setTimeout(() => {
        resetBall();
        canShoot = true;
      }, 700);
    }, 500);
  });

  closeModal?.addEventListener("click", () => {
    modal?.classList.remove("active");
  });

  function resetBall() {
    ball.style.left = "50%";
    ball.style.bottom = "42px";
    ball.style.transform = "translateX(-50%) scale(1) rotate(0deg)";
  }

  console.log("Penalty final carregado e funcionando");
});