const artists = {
  artist1: {
    side: "left",
    name: "Anastasis Vergis",
    discipline: "mrsmugle",
    image: "assets/anast2.png",
    featuredImage: "assets/anast2.png",
    location: "Athens",
    about:
      "Anastasis Vergis presents a focused 2026 portfolio of visual work across effects and animations, graphics montage, print catalogues, print samples, posters, digital print media, and typography.",
    videos: [
      { src: "assets/1art1.mp4", poster: "assets/artist-1-photo-1.svg" },
      { src: "assets/1art2.mp4", poster: "assets/artist-1-photo-2.svg" },
      { src: "assets/1art3.mp4", poster: "assets/artist-1-photo-3.svg" },
      { src: "assets/1art4.mp4", poster: "assets/artist-1-photo-4.svg" }
    ],
    portfolio: "https://drive.google.com/file/d/1ix5EUU1ekQ0WivaBB32GnyAmpAJiiido/view?usp=sharing"
  },
  artist2: {
    side: "right",
    name: "Nikolaos Antonatos",
    discipline: "Don",
    image: "assets/artist-2.svg",
    featuredImage: "assets/artist-2-featured.svg",
    location: "Athens / Available worldwide",
    about:
      "Nikolaos Antonatos creates image-led projects shaped by composition, movement, and atmosphere. His work sits between fine art and visual direction, with a strong focus on mood, detail, and visual rhythm.",
    videos: [
      { src: "assets/2art1.mp4", poster: "assets/artist-2-photo-1.svg" },
      { src: "assets/2art2.mp4", poster: "assets/artist-2-photo-2.svg" },
      { src: "assets/2art3.mp4", poster: "assets/artist-2-photo-3.svg" },
      { src: "assets/2art4.mp4", poster: "assets/artist-2-photo-4.svg" }
    ],
    portfolio: "https://drive.google.com/file/d/10KJjBOEhVA2l9wuLNJXt2J7AGleNtOLj/view?usp=drivesdk&usp=embed_facebook"
  }
};

const siteShell = document.getElementById("siteShell");
const wipe = document.getElementById("wipe");
const artistView = document.getElementById("artistView");
const closeView = document.getElementById("closeView");

const featuredPhoto = document.getElementById("featuredPhoto");
const artistName = document.getElementById("artistName");
const artistDiscipline = document.getElementById("artistDiscipline");
const artistAbout = document.getElementById("artistAbout");
const artistLocation = document.getElementById("artistLocation");
const portfolioLink = document.getElementById("portfolioLink");
const previewGrid = document.getElementById("previewGrid");

function setArtistContent(artist) {
  featuredPhoto.src = artist.featuredImage || artist.image;
  featuredPhoto.alt = `${artist.name} portrait`;
  artistName.textContent = artist.name;
  artistDiscipline.textContent = artist.discipline;
  artistAbout.textContent = artist.about;
  artistLocation.textContent = artist.location;
  portfolioLink.href = artist.portfolio;

  previewGrid.innerHTML = "";

  artist.videos.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = "video-thumb";
    button.type = "button";
    button.setAttribute("aria-label", `Play ${artist.name} video ${index + 1}`);

    const video = document.createElement("video");
    video.src = item.src;
    video.poster = item.poster;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";

    const label = document.createElement("span");
    label.textContent = `Play ${index + 1}`;

    button.appendChild(video);
    button.appendChild(label);
    button.addEventListener("click", () => openLargeVideo(item.src));

    previewGrid.appendChild(button);
  });
}

function openArtist(key) {
  const artist = artists[key];
  const isLeft = artist.side === "left";

  siteShell.classList.remove("detail-ready", "show-left", "show-right");
  artistView.classList.remove("side-left", "side-right");
  wipe.className = "wipe";

  wipe.classList.add(isLeft ? "from-left" : "from-right");

  window.setTimeout(() => {
    setArtistContent(artist);
    artistView.classList.add(isLeft ? "side-left" : "side-right");
    siteShell.classList.add("detail-open", isLeft ? "show-left" : "show-right");
    artistView.setAttribute("aria-hidden", "false");
  }, 420);

  window.setTimeout(() => {
    siteShell.classList.add("detail-ready");
  }, 640);

  window.setTimeout(() => {
    wipe.className = "wipe";
  }, 1000);
}

function closeArtist() {
  if (!siteShell || !artistView) return;

  siteShell.classList.remove("detail-ready");

  window.setTimeout(() => {
    siteShell.classList.remove("detail-open", "show-left", "show-right");
    artistView.classList.remove("side-left", "side-right");
    artistView.setAttribute("aria-hidden", "true");
  }, 240);
}

document.querySelectorAll(".artist-card").forEach((card) => {
  card.addEventListener("click", () => openArtist(card.dataset.artist));
});

if (closeView) {
  closeView.addEventListener("click", closeArtist);
}


const videoModal = document.getElementById("videoModal");
const largeVideo = document.getElementById("largeVideo");
const closeVideo = document.getElementById("closeVideo");

function openLargeVideo(src) {
  if (!videoModal || !largeVideo) return;

  largeVideo.src = src;
  videoModal.classList.add("is-open");
  videoModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  largeVideo.play().catch(() => {
    // Browser may wait for a user action or the video file may not be added yet.
  });
}

function closeLargeVideo() {
  if (!videoModal || !largeVideo) return;

  largeVideo.pause();
  largeVideo.removeAttribute("src");
  largeVideo.load();
  videoModal.classList.remove("is-open");
  videoModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (closeVideo) {
  closeVideo.addEventListener("click", closeLargeVideo);
}

if (videoModal) {
  videoModal.addEventListener("click", (event) => {
    if (event.target === videoModal) {
      closeLargeVideo();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (videoModal && videoModal.classList.contains("is-open")) {
      closeLargeVideo();
      return;
    }

    closeArtist();
  }
});



/* Mobile navigation */
document.querySelectorAll(".mobile-menu-button").forEach((button) => {
  button.addEventListener("click", () => {
    const header = button.closest(".site-header");
    const isOpen = header.classList.toggle("menu-open");

    button.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("mobile-menu-open", isOpen);
  });
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const header = link.closest(".site-header");
    const button = header ? header.querySelector(".mobile-menu-button") : null;

    if (header) header.classList.remove("menu-open");
    if (button) button.setAttribute("aria-expanded", "false");
    document.body.classList.remove("mobile-menu-open");
  });
});
