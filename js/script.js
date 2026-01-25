/* PROJECT MODAL */
function openProject(title, description, filePath, type) {
  const modal = document.getElementById("projectModal");
  const iframe = document.getElementById("projectFrame");
  const video = document.getElementById("projectVideo");

  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalDescription").innerText = description;

  // Reset
  iframe.style.display = "none";
  video.style.display = "none";
  iframe.src = "";
  video.src = "";

  if (type === "pdf") {
    iframe.src = filePath;
    iframe.style.display = "block";
  }

  if (type === "video") {
    video.src = filePath;
    video.style.display = "block";
    video.load();
    video.play();
  }

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeProject() {
  const modal = document.getElementById("projectModal");
  const iframe = document.getElementById("projectFrame");
  const video = document.getElementById("projectVideo");

  iframe.src = "";
  video.pause();
  video.src = "";

  modal.style.display = "none";
  document.body.style.overflow = "auto";
}


/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.2 }
);

reveals.forEach(section => {
  observer.observe(section);
});

  function setVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', setVH);

   function setVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  setVH();
  window.addEventListener('resize', setVH);
  window.addEventListener('orientationchange', setVH);

  /* MOBILE ORIENTATION CHECK */
function checkOrientation() {
  const overlay = document.getElementById("rotateOverlay");

  if (window.innerWidth < 768) {
    if (window.innerHeight > window.innerWidth) {
      overlay.style.display = "flex";
      document.body.style.overflow = "hidden";
    } else {
      overlay.style.display = "none";
      document.body.style.overflow = "auto";
    }
  } else {
    overlay.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

window.addEventListener("load", checkOrientation);
window.addEventListener("resize", checkOrientation);
window.addEventListener("orientationchange", checkOrientation);

/* NAVBAR ACTIVE ICON */
const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

/* FADE-IN OBSERVER */
const fadeElements = document.querySelectorAll(".fade-in");

const fadeObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  },
  { threshold: 0.2 }
);

fadeElements.forEach(el => fadeObserver.observe(el));
