/* =====================================================================
   HAPPY BIRTHDAY SRUSHTI — SCRIPT
   Sections: 1) Photo data  2) Gallery rendering  3) Landing → Scrapbook
   4) Section reveal + progress dots  5) Typing headings  6) Lightbox
   7) Music controls  8) Ambient fx (petals/hearts/sparkles)
   9) Confetti  10) Init
   ===================================================================== */

/* ---------------------------------------------------------------------
   1) PHOTO DATA
   Each photo is tagged with a category: journey | bus | college | funny
   | friends | final. To move a photo to a different section, just cut
   its line and paste it under a different category below — nothing
   else needs to change.
   --------------------------------------------------------------------- */
   const photos = [
    // ---- Our Journey (Section 2) ----
    { file: "1000006005.jpg", category: "journey" },
    { file: "1000006131.jpg", category: "journey" },
    { file: "1000006738.jpg", category: "journey" },
    { file: "1000012606.jpg", category: "journey" },
  
    // ---- Bus Memories (Section 3) ----
    { file: "1000012214.jpg", category: "bus" },
    { file: "1000012228.jpg", category: "bus" },
    { file: "1000012232.jpg", category: "bus" },
    { file: "1000012233.jpg", category: "bus" },
    { file: "1000012235.jpg", category: "bus" },
    { file: "1000012339.jpg", category: "bus" },
  
    // ---- College Memories (Section 4) ----
    { file: "1000006775.jpg", category: "college" },
    { file: "1000006776.jpg", category: "college" },
    { file: "1000012234.jpg", category: "college" },
    { file: "1000014704.jpg", category: "college" },
    { file: "1000031874.jpg", category: "college" },
  
    // ---- Funny Memories (Section 5) ----
    { file: "1000012497.jpg", category: "funny" },
    { file: "1000013726.jpg", category: "funny" },
    { file: "1000013728.jpg", category: "funny" },
    { file: "1000013730.jpg", category: "funny" },
    { file: "1000014617.jpg", category: "funny" },
  
    // ---- Friends (Section 6) ----
    { file: "1000012635.jpg", category: "friends" },
    { file: "1000013321.jpg", category: "friends" },
    { file: "1000032211.jpg", category: "friends" },
    { file: "1000032383.jpg", category: "friends" },
    { file: "1000032417.jpg", category: "friends" },
    { file: "1000032426.jpg", category: "friends" },
    { file: "1000032429.jpg", category: "friends" },
    { file: "1000032432.jpg", category: "friends" },
    { file: "1000033208.jpg", category: "friends" },
    { file: "1000033224.jpg", category: "friends" },
  
    // ---- Final collage (reused favorites) ----
    { file: "1000032417.jpg", category: "final" },
    { file: "1000033224.jpg", category: "final" },
    { file: "1000013321.jpg", category: "final" },
    { file: "1000006775.jpg", category: "final" },
  ];
  
  const PHOTO_PATH = "assets/photos/";
  const PLACEHOLDER_EMOJIS = ["🌸", "💗", "✨", "🌷", "💌", "🦋"];
  
  /* ---------------------------------------------------------------------
     2) GALLERY RENDERING
     Builds Polaroid / Pinterest / Funny-card markup for each container,
     filtered by data-category. If an image fails to load, a soft
     placeholder is shown instead so the layout never looks broken.
     --------------------------------------------------------------------- */
  function buildPlaceholder(el){
    const emoji = PLACEHOLDER_EMOJIS[Math.floor(Math.random() * PLACEHOLDER_EMOJIS.length)];
    el.style.display = "flex";
    el.style.alignItems = "center";
    el.style.justifyContent = "center";
    el.style.fontSize = "2rem";
    el.textContent = emoji;
  }
  
  function makeImg(file, alt){
    const img = document.createElement("img");
    img.src = PHOTO_PATH + file;
    img.alt = alt || "A memory with Srushti";
    img.loading = "lazy";
    img.addEventListener("error", () => buildPlaceholder(img), { once: true });
    return img;
  }
  
  function renderPolaroidGallery(containerId, category){
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = photos.filter(p => p.category === category);
    if (items.length === 0){
      const note = document.createElement("p");
      note.className = "gallery-empty-note";
      note.textContent = "✨ add photos to assets/photos/ and list them in photos[] ✨";
      container.appendChild(note);
      return;
    }
    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "polaroid";
      card.style.setProperty("--rot", `${(Math.random() * 10 - 5).toFixed(1)}deg`);
      card.appendChild(makeImg(item.file, item.caption));
      if (item.caption){
        const cap = document.createElement("p");
        cap.className = "polaroid-caption";
        cap.textContent = item.caption;
        card.appendChild(cap);
      }
      card.addEventListener("click", () => openLightbox(PHOTO_PATH + item.file));
      container.appendChild(card);
    });
  }
  
  function renderPinterestGallery(containerId, category){
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = photos.filter(p => p.category === category);
    if (items.length === 0){
      const note = document.createElement("p");
      note.className = "gallery-empty-note";
      note.textContent = "✨ add photos to assets/photos/ and list them in photos[] ✨";
      container.appendChild(note);
      return;
    }
    items.forEach(item => {
      const pin = document.createElement("div");
      pin.className = "pin-item";
      pin.appendChild(makeImg(item.file, item.caption));
      pin.addEventListener("click", () => openLightbox(PHOTO_PATH + item.file));
      container.appendChild(pin);
    });
  }
  
  function renderFunnyGallery(containerId, category){
    const container = document.getElementById(containerId);
    if (!container) return;
    const items = photos.filter(p => p.category === category);
    if (items.length === 0){
      const note = document.createElement("p");
      note.className = "gallery-empty-note";
      note.textContent = "✨ add photos to assets/photos/ and list them in photos[] ✨";
      container.appendChild(note);
      return;
    }
    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "funny-card";
      card.appendChild(makeImg(item.file, item.caption));
      card.addEventListener("click", () => openLightbox(PHOTO_PATH + item.file));
      container.appendChild(card);
    });
  }
  
  function renderAllGalleries(){
    renderPolaroidGallery("galleryJourney", "journey");
    renderPolaroidGallery("galleryBus", "bus");
    renderPinterestGallery("galleryCollege", "college");
    renderFunnyGallery("galleryFunny", "funny");
    renderPolaroidGallery("galleryFriends", "friends");
    renderPinterestGallery("galleryFinal", "final");
  }
  
  /* ---------------------------------------------------------------------
     3) LANDING → SCRAPBOOK TRANSITION
     --------------------------------------------------------------------- */
  const landing = document.getElementById("landing");
  const scrapbook = document.getElementById("scrapbook");
  const openBtn = document.getElementById("openSurpriseBtn");
  const bgMusic = document.getElementById("bgMusic");
  
  function openSurprise(){
    bgMusic.volume = 0.7;
    bgMusic.play().catch(() => {
      /* Autoplay might be blocked until user gesture — button click counts,
         but if it still fails, music will start on the next interaction. */
    });
  
    landing.classList.add("landing-hidden");
  
    setTimeout(() => {
      landing.style.display = "none";
      scrapbook.style.display = "block";
      document.body.style.overflowY = "auto";
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
      observeSections();
      triggerTyping();
    }, 950);
  }
  
  openBtn.addEventListener("click", openSurprise);
  
  /* ---------------------------------------------------------------------
     4) SECTION REVEAL (IntersectionObserver) + PROGRESS DOTS
     --------------------------------------------------------------------- */
  const pages = Array.from(document.querySelectorAll(".page"));
  const progressNav = document.getElementById("progressNav");
  
  pages.forEach((page, i) => {
    const dot = document.createElement("div");
    dot.className = "progress-dot";
    dot.dataset.index = i;
    dot.addEventListener("click", () => page.scrollIntoView({ behavior: "smooth" }));
    progressNav.appendChild(dot);
  });
  const dots = Array.from(progressNav.children);
  
  let sectionsObserver = null;
  function observeSections(){
    if (sectionsObserver) return;
    sectionsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const idx = pages.indexOf(entry.target);
        if (entry.isIntersecting){
          entry.target.classList.add("in-view");
          dots.forEach(d => d.classList.remove("active"));
          if (dots[idx]) dots[idx].classList.add("active");
          if (entry.target.classList.contains("section-final")){
            launchConfetti();
          }
        }
      });
    }, { threshold: 0.35 });
  
    pages.forEach(page => sectionsObserver.observe(page));
  }
  
  /* ---------------------------------------------------------------------
     5) TYPING EFFECT FOR HEADINGS
     --------------------------------------------------------------------- */
  function triggerTyping(){
    const heading = document.querySelector(".typing-heading");
    if (!heading || heading.dataset.typed) return;
    heading.dataset.typed = "true";
    const fullText = heading.dataset.text;
    heading.textContent = "";
    let i = 0;
    const speed = 55;
    function type(){
      if (i <= fullText.length){
        heading.textContent = fullText.slice(0, i);
        i++;
        setTimeout(type, speed);
      } else {
        heading.classList.add("done");
      }
    }
    type();
  }
  
  /* ---------------------------------------------------------------------
     6) LIGHTBOX
     --------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  
  function openLightbox(src){
    lightboxImg.src = src;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox(){
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  
  /* ---------------------------------------------------------------------
     7) MUSIC CONTROLS
     --------------------------------------------------------------------- */
  const muteBtn = document.getElementById("muteBtn");
  let isMuted = false;
  
  muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    bgMusic.muted = isMuted;
    muteBtn.textContent = isMuted ? "🔇" : "🔊";
    muteBtn.classList.toggle("muted", isMuted);
  });
  
  /* ---------------------------------------------------------------------
     8) AMBIENT FX — floating petals, hearts, sparkles
     --------------------------------------------------------------------- */
  const petalEmojis = ["🌸", "🌷", "💮", "🌺"];
  const heartEmojis = ["💗", "💕", "❤️", "💖"];
  
  function spawnPetal(){
    const container = document.getElementById("petals-container");
    const el = document.createElement("span");
    el.className = "petal";
    el.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (8 + Math.random() * 8) + "s";
    el.style.fontSize = (1 + Math.random() * 1.2) + "rem";
    container.appendChild(el);
    setTimeout(() => el.remove(), 18000);
  }
  
  function spawnHeart(){
    const container = document.getElementById("hearts-container");
    const el = document.createElement("span");
    el.className = "heart-float";
    el.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = (9 + Math.random() * 7) + "s";
    container.appendChild(el);
    setTimeout(() => el.remove(), 18000);
  }
  
  function spawnSparkle(){
    const container = document.getElementById("sparkles-container");
    const el = document.createElement("span");
    el.className = "sparkle";
    el.textContent = "✨";
    el.style.left = Math.random() * 100 + "vw";
    el.style.top = Math.random() * 100 + "vh";
    el.style.animationDuration = (2 + Math.random() * 2) + "s";
    container.appendChild(el);
    setTimeout(() => el.remove(), 4200);
  }
  
  setInterval(spawnPetal, 900);
  setInterval(spawnHeart, 1400);
  setInterval(spawnSparkle, 700);
  
  /* ---------------------------------------------------------------------
     9) CONFETTI (canvas-based, fires once when final page is reached)
     --------------------------------------------------------------------- */
  let confettiFired = false;
  function launchConfetti(){
    if (confettiFired) return;
    confettiFired = true;
  
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    const finalSection = document.querySelector(".section-final");
  
    function resize(){
      canvas.width = finalSection.offsetWidth;
      canvas.height = finalSection.offsetHeight;
    }
    resize();
    window.addEventListener("resize", resize);
  
    const colors = ["#ffd7e6", "#ff9ec2", "#e3d9ff", "#c9a7f0", "#ffffff", "#fff8f0"];
    const pieces = Array.from({ length: 140 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height,
      size: 5 + Math.random() * 6,
      speedY: 1.5 + Math.random() * 3,
      speedX: -1.5 + Math.random() * 3,
      rotation: Math.random() * 360,
      rotationSpeed: -6 + Math.random() * 12,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.5 ? "circle" : "rect",
    }));
  
    let frame = 0;
    const maxFrames = 480; // ~8s at 60fps, then fades out
  
    function draw(){
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;
        if (p.y > canvas.height + 20){
          p.y = -20;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = frame > maxFrames - 90 ? Math.max(0, (maxFrames - frame) / 90) : 1;
        if (p.shape === "circle"){
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        }
        ctx.restore();
      });
  
      if (frame < maxFrames){
        requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    draw();
  }
  
  /* ---------------------------------------------------------------------
     10) REPLAY BUTTON — scroll back to the welcome section
     --------------------------------------------------------------------- */
  const replayBtn = document.getElementById("replayBtn");
  replayBtn.addEventListener("click", () => {
    document.querySelector(".section-welcome").scrollIntoView({ behavior: "smooth" });
  });
  
  /* ---------------------------------------------------------------------
     11) INIT
     --------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderAllGalleries();
  });