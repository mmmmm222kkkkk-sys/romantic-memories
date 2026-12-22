document.addEventListener("DOMContentLoaded", () => {
  const PASSWORD = "41226";
  const START_DATE = new Date("2026-12-04T00:00:00");

  const LETTER_TEXT =
    "يمكن الكلام ساعات ميعرفش يوصف اللي جوانا، بس حبيت أسيبلك هنا حاجة تفتكري بيها إن وجودك بيضيف للحياة لون أجمل. أتمنى تفضلي دايمًا مبسوطة، وضحكتك منورة أيامك.";

  /* === خلفية القلوب العائمة === */
  const heartsBg = document.getElementById("hearts-bg");
  const heartSymbols = ["❤️", "💖", "💗", "💓", "✨", "💜"];
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = heartSymbols[i % heartSymbols.length];
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 12 + Math.random() * 16 + "px";
    heart.style.animationDuration = 8 + Math.random() * 10 + "s";
    heart.style.animationDelay = Math.random() * 8 + "s";
    heartsBg.appendChild(heart);
  }

  /* === 1) شاشة التحميل (Preloader) === */
  const preloader = document.getElementById("preloader");
  const preloaderText = document.getElementById("preloader-text");
  const loginScreen = document.getElementById("login-screen");

  setTimeout(() => {
    preloaderText.textContent = "ثواني يا روحي معلش 😂❤️";
  }, 1500);

  setTimeout(() => {
    preloader.classList.add("fade-out");
    loginScreen.classList.remove("hidden");
    setTimeout(() => preloader.classList.add("hidden"), 650);
  }, 3600);

  /* === 2) شاشة الدخول + 6) تشغيل الأغنية === */
  const loginForm = document.getElementById("login-form");
  const passwordInput = document.getElementById("password-input");
  const loginError = document.getElementById("login-error");
  const mainContent = document.getElementById("main-content");
  const audioPlayer = document.getElementById("audio-player");
  const bgMusic = document.getElementById("bg-music");
  const audioToggle = document.getElementById("audio-toggle");
  const audioStatus = document.getElementById("audio-status");
  const audioCover = document.querySelector(".audio-cover");

  let isPlaying = false;

  function updateAudioUI(playing) {
    isPlaying = playing;
    audioToggle.textContent = playing ? "⏸️" : "▶️";
    audioStatus.textContent = playing ? "تشتغل الآن" : "متوقفة مؤقتاً";
    audioCover.classList.toggle("paused", !playing);
  }

  function tryPlayAudio() {
    bgMusic
      .play()
      .then(() => updateAudioUI(true))
      .catch(() => updateAudioUI(false));
  }

  audioToggle.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      updateAudioUI(false);
    } else {
      tryPlayAudio();
    }
  });

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (passwordInput.value.trim() === PASSWORD) {
      loginError.textContent = "";
      loginScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      audioPlayer.classList.remove("hidden");
      tryPlayAudio();
      startCounter();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      loginError.textContent = "الباسورد غلط يا قمر.. جربي تاني 😅";
      passwordInput.value = "";
      passwordInput.focus();
    }
  });

  /* === 5) عدّاد الوقت من 2026-12-04 === */
  function updateCounter() {
    const now = new Date();
    let diffMs = now - START_DATE;
    if (diffMs < 0) diffMs = 0;

    const totalSeconds = Math.floor(diffMs / 1000);
    const seconds = totalSeconds % 60;
    const totalMinutes = Math.floor(totalSeconds / 60);
    const minutes = totalMinutes % 60;
    const totalHours = Math.floor(totalMinutes / 60);
    const hours = totalHours % 24;
    const totalDays = Math.floor(totalHours / 24);

    const years = Math.floor(totalDays / 365);
    const remDaysAfterYears = totalDays % 365;
    const months = Math.floor(remDaysAfterYears / 30);
    const days = remDaysAfterYears % 30;

    document.getElementById("c-years").textContent = years;
    document.getElementById("c-months").textContent = months;
    document.getElementById("c-days").textContent = days;
    document.getElementById("c-hours").textContent = hours;
    document.getElementById("c-minutes").textContent = minutes;
    document.getElementById("c-seconds").textContent = seconds;
  }

  let counterTimer = null;
  function startCounter() {
    updateCounter();
    if (!counterTimer) {
      counterTimer = setInterval(updateCounter, 1000);
    }
  }

  /* === 7) أزرار "اقفي هنا شوية متجريش يا اوزعتي 😂❤️" === */
  const pillFeedback = document.getElementById("pill-feedback");
  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      pillFeedback.textContent = btn.dataset.msg;
    });
  });

  /* === 4) الكروت التفاعلية + مفاجأة الكارت الخامس === */
  const multilangOverlay = document.getElementById("multilang-overlay");
  const multilangStream = document.getElementById("multilang-stream");
  const closeMultilang = document.getElementById("close-multilang");
  const cardFive = document.getElementById("card-five");
  const cardFiveFront = document.getElementById("card-five-front");

  const loveInLanguages = [
    "بحبك", "I love you", "Je t’aime", "Te amo", "Ti amo",
    "Ich liebe dich", "愛してる", "사랑해", "我爱你", "Я тебя люблю",
    "Eu te amo", "Amo-te", "मैं तुमसे प्यार करता हूँ", "ฉันรักคุณ",
    "Mahal kita", "Aku cinta kamu", "Nakupenda", "Seni seviyorum",
    "Я кохаю тебе", "Kocham cię", "Miluji tě", "Ľúbim ťa",
    "Volim te", "Ljubim te", "Te iubesc", "Szeretlek",
    "Σ’ αγαπώ", "אני אוהב אותך", "Ik hou van jou", "Jeg elsker deg",
    "Jag älskar dig", "Rakastan sinua", "愛してるよ", "我喜欢你",
    "আমি তোমাকে ভালোবাসি", "હું તને પ્રેમ કરું છું", "நான் உன்னை காதலிக்கிறேன்",
    "ผมรักคุณ", "ฉันรักเธอ", "Tôi yêu bạn", "Saya cinta padamu"
  ];

  function buildMultilangStream() {
    if (multilangStream.dataset.built === "true") return;
    multilangStream.dataset.built = "true";
    for (let i = 0; i < 58; i++) {
      const span = document.createElement("span");
      span.className = "lang-word down";
      span.textContent = loveInLanguages[i % loveInLanguages.length];
      span.style.left = (Math.random() * 94) + "vw";
      span.style.fontSize = (13 + Math.random() * 13) + "px";
      span.style.animationDuration = (7 + Math.random() * 8) + "s";
      span.style.animationDelay = (-Math.random() * 12) + "s";
      multilangStream.appendChild(span);
    }
  }

  function openMultilang() {
    buildMultilangStream();
    document.body.classList.add("multilang-mode");
    multilangOverlay.classList.remove("hidden");
    multilangOverlay.setAttribute("aria-hidden", "false");
  }

  document.querySelectorAll(".flip-card").forEach((card) => {
    if (card.id === "card-five") return;
    card.addEventListener("click", () => card.classList.toggle("flipped"));
  });

  cardFive.addEventListener("click", openMultilang);

  closeMultilang.addEventListener("click", () => {
    multilangOverlay.classList.add("hidden");
    multilangOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("multilang-mode");
    cardFive.classList.remove("flipped");
    cardFiveFront.innerHTML = "<strong>بحبك بكل لغات العالم 🌍❤️</strong>";
    cardFiveFront.classList.add("card-five-updated");
  });

  /* === 9) نوافذ الفيديو (الأول والثاني) === */
  function setupVideoModal(openId, closeId, modalId, videoId) {
    const openBtn = document.getElementById(openId);
    const closeBtn = document.getElementById(closeId);
    const modal = document.getElementById(modalId);
    const video = document.getElementById(videoId);

    if (!openBtn || !closeBtn || !modal || !video) return;

    openBtn.addEventListener("click", () => {
      modal.classList.remove("hidden");
      if (isPlaying) {
        bgMusic.pause();
        updateAudioUI(false);
      }
      video.play().catch(() => {});
    });

    const closeModal = () => {
      video.pause();
      modal.classList.add("hidden");
    };

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  setupVideoModal("open-video-btn-1", "close-video-btn-1", "video-modal-1", "special-video-1");
  setupVideoModal("open-video-btn-2", "close-video-btn-2", "video-modal-2", "special-video-2");

  /* === 10) نافذة الرسالة النهائية (روما) بتأثير Typewriter === */
  const openLetterBtn = document.getElementById("open-letter-btn");
  const closeLetterBtn = document.getElementById("close-letter-btn");
  const letterModal = document.getElementById("letter-modal");
  const typewriterText = document.getElementById("typewriter-text");
  let typingInterval = null;

  function startTypewriter() {
    clearInterval(typingInterval);
    typewriterText.textContent = "";
    let idx = 0;
    typingInterval = setInterval(() => {
      typewriterText.textContent += LETTER_TEXT.charAt(idx);
      idx++;
      if (idx >= LETTER_TEXT.length) {
        clearInterval(typingInterval);
      }
    }, 38);
  }

  openLetterBtn.addEventListener("click", () => {
    letterModal.classList.remove("hidden");
    startTypewriter();
  });

  closeLetterBtn.addEventListener("click", () => {
    clearInterval(typingInterval);
    letterModal.classList.add("hidden");
  });

  letterModal.addEventListener("click", (e) => {
    if (e.target === letterModal) {
      clearInterval(typingInterval);
      letterModal.classList.add("hidden");
    }
  });
});
