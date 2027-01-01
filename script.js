(() => {
  const photos = window.PHOTOS_DATA || [];

  // Update counts
  const heroCountEl = document.getElementById("heroPhotoCount");
  const totalCountEl = document.getElementById("totalGalleryCount");
  if (heroCountEl) heroCountEl.textContent = photos.length;
  if (totalCountEl) totalCountEl.textContent = photos.length;

  // Era classifier based on file mtime
  function getEra(photo) {
    const dt = new Date(photo.mtime * 1000);
    const y = dt.getFullYear();
    const m = dt.getMonth() + 1; // 1-12
    if (y <= 2025) return "2025";
    if (y === 2026 && m <= 6) return "spring2026";
    if (y === 2026 && (m === 7 || m === 8)) return "adampur";
    if (y === 2026 && m >= 9) return "late2026";
    return "jan2027";
  }

  // Story chapters with matched photo slices
  const chapters = [
    {
      date: "University · First Days",
      title: "From \"Thanks for the Hospitality\" to Realizing Who I Was",
      text: [
        "You didn't like me at first — and honestly, I gave you plenty of reasons! On my very first or second day at university, you and your friends let us sit in class and eat, and while walking out I said, \"Thanks for the hospitality.\" You wondered why anyone would be so formal.",
        "Soon after, I bunked class to watch an ongoing dance event at uni, walked back in, and joked that I went \"to utilize my fees.\" You thought I must be a total playboy. Slowly though, you started seeing the real me — especially when you noticed I didn't even like it when your friends touched me or sat too close."
      ],
      filter: (p) => getEra(p) === "2025"
    },
    {
      date: "Mussoorie Trip & Late-Night Reels",
      title: "Instagram IDs, Leh Ladakh Dreams & Our First Phone Call",
      text: [
        "Then came the Mussoorie trip. We barely talked much there, just got to know each other a little and exchanged Instagram IDs. Once we got back, we started sending each other Leh Ladakh reels — mountains, roads, and sceneries.",
        "That turned into our very first phone conversation: both of us wanting to go to Leh Ladakh, even though your parents wouldn't let you travel that far. Slowly, we started talking every day — and when my own friends treated me badly, you were the one who stood by me."
      ],
      filter: () => false
    },
    {
      date: "February · IIT Roorkee & Haridwar",
      title: "Holding Your Hand in the Crowd & That Train Ride Back",
      text: [
        "In February, 8–9 of us went to IIT Roorkee for a drone workshop. Right at the start, on the crowded railway station at night, I held your hand to guide you through — and from that moment, we stayed together the entire trip.",
        "We climbed a hill together to the temple at the top in Haridwar. When you weren't feeling well, you held my arm as we walked the streets of Roorkee back to the hotel. Six of us lay on the same bed watching a movie, and you fell asleep with your face on my shoulder and your hand on my chest.",
        "On the train ride back, lying on the same seat, I wanted to kiss you so badly — and you later told me you wanted to kiss me too, even though we were still \"just friends.\""
      ],
      filter: (p) => p.orig.includes("5966") || p.orig.includes("5991")
    },
    {
      date: "21 March · Official",
      title: "You Confessed, I Said Yes — And My Life Changed",
      text: [
        "After coming back, you asked my school friend to send you my pictures and told him that you liked me. He told me, and even though I already knew, I acted cool for a whole week until you confessed yourself — and I agreed right away.",
        "On 21 March, we came into a relationship. Everything shifted after that: happiness, peace, blessings, and a new energy came into my life."
      ],
      filter: (p) => p.orig.includes("4472")
    },
    {
      date: "June – 25 July · Internship & Saiyaara",
      title: "The One-Flower Bouquet & Falling in Love Again",
      text: [
        "In June I left for my internship and couldn't give you my full time, so we talked less. I came back on 24 July, and on 25 July we went on a movie date to watch Saiyaara.",
        "I was dumb enough to bring a single-flower bouquet and didn't even get down on my knees to give it to you. You were honest with me and said you didn't feel the same anymore — and told me to make you fall in love with you again. So I tried harder, showed up, and slowly made us stronger than ever."
      ],
      filter: (p) => getEra(p) === "spring2026"
    },
    {
      date: "02 September 2025 · Delhi",
      title: "Technoxian, Three Nights & My Silver Promise Ring",
      text: [
        "For my birthday on 2 September, we went to Delhi for Technoxian 2025 and stayed for three days. You surprised me there, we spent three whole nights together, and you gave me a silver promise ring on my birthday — something I'll treasure forever."
      ],
      filter: (p) => {
        const dt = new Date(p.mtime * 1000);
        return dt.getFullYear() === 2026 && dt.getMonth() + 1 === 9;
      }
    },
    {
      date: "02 January · Your Birthday & Our Wins",
      title: "Your Name Necklace & Winning Competitions Together",
      text: [
        "When your birthday came on 2 January, we celebrated together at uni on the 6th and 7th, and I gave you a name necklace. All through that time, we entered competitions side by side — and won several of them together."
      ],
      filter: (p) => p.orig.includes("Add a subheading") || (getEra(p) === "jan2027" && !p.orig.includes("Sardarji"))
    },
    {
      date: "July – August 2026 · Adampur Airport",
      title: "One Whole Month Living Together at Our Internship",
      text: [
        "In July and August 2026, we spent an entire month together at our internship at Adampur Airport — staying together, working together, and making everyday routines feel like home."
      ],
      filter: (p) => getEra(p) === "adampur"
    },
    {
      date: "December 2026 – 2031",
      title: "Long Distance, Your Chachi's Call & Our 2031 Promise",
      text: [
        "In December, long distance began as you won't be coming to uni anymore because of your 8th semester internship at your parents' factories. Last month, when your Chachi saw our photos on your phone, I spoke to her directly: I told her I love you and want to marry you.",
        "I haven't achieved everything yet, so I'm no one to demand your hand at this stage — but because of you, I take life seriously now. I will become someone worthy, and in 2031 we will keep our promise and get engaged."
      ],
      filter: (p) => {
        const dt = new Date(p.mtime * 1000);
        return dt.getFullYear() === 2026 && dt.getMonth() + 1 >= 10;
      }
    }
  ];

  // Render Timeline
  const timelineEl = document.getElementById("timelineContainer");
  chapters.forEach((ch) => {
    const matched = photos.filter(ch.filter).slice(0, 6);
    const card = document.createElement("article");
    card.className = "chapter-card";

    const photosHtml = matched.length
      ? `<div class="chapter-photos">${matched
          .map((p) => {
            const globalIdx = photos.indexOf(p);
            return `<button type="button" class="chapter-photo-btn" data-index="${globalIdx}" aria-label="View photo from ${p.date_str}">
              <img src="${p.web}" alt="Memory from ${p.date_str}" loading="lazy" />
            </button>`;
          })
          .join("")}</div>`
      : "";

    card.innerHTML = `
      <div class="chapter-dot" aria-hidden="true"></div>
      <span class="chapter-date">${ch.date}</span>
      <h3>${ch.title}</h3>
      ${ch.text.map((t) => `<p>${t}</p>`).join("")}
      ${photosHtml}
    `;
    timelineEl.appendChild(card);
  });

  // Scroll reveal observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".chapter-card").forEach((el) => observer.observe(el));

  // Render Masonry Gallery (all 93 photos)
  const gridEl = document.getElementById("masonryGrid");
  let currentFiltered = [...photos];

  function renderGallery(filterKey) {
    currentFiltered =
      filterKey === "all" ? [...photos] : photos.filter((p) => getEra(p) === filterKey);

    gridEl.innerHTML = "";
    currentFiltered.forEach((p) => {
      const globalIdx = photos.indexOf(p);
      const item = document.createElement("div");
      item.className = "masonry-item";
      item.dataset.index = globalIdx;
      item.innerHTML = `
        <img src="${p.web}" alt="Memory ${p.date_str}" loading="lazy" width="${p.w}" height="${p.h}" />
        <div class="masonry-meta">
          <span>${p.date_str}</span>
          <span>♥</span>
        </div>
      `;
      item.addEventListener("click", () => openLightbox(globalIdx));
      gridEl.appendChild(item);
    });
  }

  renderGallery("all");

  // Filter buttons
  document.getElementById("galleryFilters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });

  // Delegate clicks on chapter photos
  timelineEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".chapter-photo-btn");
    if (!btn) return;
    openLightbox(Number(btn.dataset.index));
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbDate = document.getElementById("lbDate");
  const lbCounter = document.getElementById("lbCounter");
  let activeIndex = 0;

  function openLightbox(idx) {
    activeIndex = idx;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    const p = photos[activeIndex];
    if (!p) return;
    lbImg.src = p.web;
    lbImg.alt = `Memory from ${p.date_str}`;
    lbDate.textContent = p.date_str;
    lbCounter.textContent = `${activeIndex + 1} / ${photos.length}`;
  }

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", () => {
    activeIndex = (activeIndex - 1 + photos.length) % photos.length;
    updateLightbox();
  });
  document.getElementById("lbNext").addEventListener("click", () => {
    activeIndex = (activeIndex + 1) % photos.length;
    updateLightbox();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") {
      activeIndex = (activeIndex - 1 + photos.length) % photos.length;
      updateLightbox();
    }
    if (e.key === "ArrowRight") {
      activeIndex = (activeIndex + 1) % photos.length;
      updateLightbox();
    }
  });

  // Wish Modal & Floating Petals
  const wishBanner = document.getElementById("wishBanner");
  document.getElementById("celebrateBtn").addEventListener("click", () => {
    wishBanner.hidden = false;
  });
  document.getElementById("wishClose").addEventListener("click", () => {
    wishBanner.hidden = true;
  });
  document.getElementById("blowCandlesBtn").addEventListener("click", () => {
    const btn = document.getElementById("blowCandlesBtn");
    btn.textContent = "Wish Made! Happy 22nd, Vinika ❤️";
    spawnPetals(24);
    setTimeout(() => {
      wishBanner.hidden = true;
      btn.textContent = "Blow Out the Candles 🕯️";
    }, 1800);
  });

  function spawnPetals(count = 14) {
    const layer = document.getElementById("petalLayer");
    const symbols = ["🌸", "✨", "❤️", "🌷"];
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "petal";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 100}vw`;
      span.style.animationDuration = `${6 + Math.random() * 7}s`;
      span.style.animationDelay = `${Math.random() * 4}s`;
      layer.appendChild(span);
      setTimeout(() => span.remove(), 14000);
    }
  }
  spawnPetals(12);

  // Background Music Player
  const tracks = [
    {
      title: "Mere Naam Tu",
      src: "ZERO Mere Naam Tu Full Song  Shah Rukh Khan, Anushka Sharma, Katrina Kaif  Ajay-Atul T-Series.mp3"
    },
    { title: "Main (Our Track)", src: "MAin.mp3" },
    { title: "Birthday Note", src: "1.mp3" }
  ];
  let trackIdx = 0;
  const audio = document.getElementById("bgAudio");
  const musicIcon = document.getElementById("musicIcon");
  const musicTitle = document.getElementById("musicTitle");
  const musicSub = document.getElementById("musicSub");

  function loadTrack(idx, autoPlay = false) {
    trackIdx = idx;
    audio.src = encodeURI(tracks[trackIdx].src);
    musicTitle.textContent = tracks[trackIdx].title;
    if (autoPlay) {
      audio.play().then(() => {
        musicIcon.textContent = "❚❚";
        musicSub.textContent = "Playing";
      }).catch(() => {});
    }
  }
  loadTrack(0, false);

  document.getElementById("musicToggle").addEventListener("click", () => {
    if (audio.paused) {
      audio.play().then(() => {
        musicIcon.textContent = "❚❚";
        musicSub.textContent = "Playing";
      }).catch(() => {
        musicSub.textContent = "Audio unavailable";
      });
    } else {
      audio.pause();
      musicIcon.textContent = "▶";
      musicSub.textContent = "Paused";
    }
  });

  document.getElementById("musicNext").addEventListener("click", () => {
    const wasPlaying = !audio.paused;
    loadTrack((trackIdx + 1) % tracks.length, wasPlaying);
  });
})();
