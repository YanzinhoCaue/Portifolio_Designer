// ===============================
// Mini CMS local de projetos
// Para adicionar projeto: inclua um novo objeto no array `projects`.
// ===============================
const getPreviewImage = (url, width = 1400) => `https://image.thum.io/get/width/${width}/noanimate/${encodeURIComponent(url)}`;

const projects = [
  {
    title: "Krin Tech Home",
    description: "Página institucional com foco em posicionamento digital, visual tecnológico e apresentação de soluções.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://krin.tech/home.html", 1200),
    images: [
      getPreviewImage("https://krin.tech/home.html", 1400),
      getPreviewImage("https://krin.tech/home.html", 1800)
    ],
    link: "https://krin.tech/home.html",
    featured: true
  },
  {
    title: "Dream Experience",
    description: "Experiência web com estética moderna e narrativa visual para marca pessoal.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://dream.yancaue.me/", 1200),
    images: [
      getPreviewImage("https://dream.yancaue.me/", 1400),
      getPreviewImage("https://dream.yancaue.me/", 1800)
    ],
    link: "https://dream.yancaue.me/",
    featured: true
  },
  {
    title: "iMenuFlow Login",
    description: "Interface de autenticação com abordagem limpa e estrutura orientada a produto digital.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://imenuflow.krin.tech/login", 1200),
    images: [
      getPreviewImage("https://imenuflow.krin.tech/login", 1400),
      getPreviewImage("https://imenuflow.krin.tech/login", 1800)
    ],
    link: "https://imenuflow.krin.tech/login",
    featured: false
  },
  {
    title: "Eazy Scraper Landing Page",
    description: "Landing page de produto com foco em conversão, proposta clara e visual futurista.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1200),
    images: [
      getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1400),
      getPreviewImage("https://yancaue.me/eazy_scraper_landpage/", 1800)
    ],
    link: "https://yancaue.me/eazy_scraper_landpage/",
    featured: true
  },
  {
    title: "Eazy Mail Landing Page",
    description: "Página comercial para solução de e-mail com estrutura de oferta e identidade visual consistente.",
    category: "Web Designer",
    thumbnail: getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1200),
    images: [
      getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1400),
      getPreviewImage("https://yancaue.me/eazy_mail_landpage/", 1800)
    ],
    link: "https://yancaue.me/eazy_mail_landpage/",
    featured: true
  },
  {
    title: "Próximo Projeto",
    description: "Novo case em produção com foco em UI premium e performance. Em breve.",
    category: "Web Designer",
    thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=80"
    ],
    link: "about:blank",
    featured: false,
    comingSoon: true
  }
];

const featuredCarouselItems = [
  {
    title: "Comparação 01",
    sketchImage: "https://i.ibb.co/BHxtRs43/image-6.jpg",
    digitalImage: "https://i.ibb.co/JRQWfkxy/f3a3f7aafa6c394424c918b61f9129cc.jpg"
  },
  {
    title: "Comparação 02",
    sketchImage: "https://i.ibb.co/TMJ2386c/52993f5f17f268c4472af1aa3d4be405.jpg",
    digitalImage: "https://i.ibb.co/twGjDRXR/image-2.jpg"
  },
  {
    title: "Comparação 03",
    sketchImage: "https://i.ibb.co/5Wg3n8Zz/image-8.jpg",
    digitalImage: "https://i.ibb.co/RpRGZxkp/bdc9d3ff4b77650419d7c54698171030.jpg"
  },
  {
    title: "Comparação 04",
    sketchImage: "https://i.ibb.co/Zzht7nTg/image-3.jpg",
    digitalImage: "https://i.ibb.co/cc0wSt5j/aab941526a76081bcd26315a1ef9a4ea.jpg"
  },
  {
    title: "Comparação 05",
    sketchImage: "https://i.ibb.co/yBN0nCbQ/2cb93c030385f57392fb941f40b5f985.jpg",
    digitalImage: "https://i.ibb.co/zH7MJDn9/image-4.jpg"
  },
  {
    title: "Comparação 06",
    sketchImage: "https://i.ibb.co/pvg10vFj/image-10.jpg",
    digitalImage: "https://i.ibb.co/kPFwSSy/900259849e0fe344407797c170506f4c.jpg"
  },
  {
    title: "Comparação 07",
    sketchImage: "https://i.ibb.co/nsMM6j5p/0d871997d3c4017873cabf7c38276997.jpg",
    digitalImage: "https://i.ibb.co/mr7X4Tqj/image-7.jpg"
  },
  {
    title: "Comparação 08",
    sketchImage: "https://i.ibb.co/Dgjtdbm5/25864eadd1c33a27f470a71e5b6e031a.jpg",
    digitalImage: "https://i.ibb.co/q39C5dQt/image-9.jpg"
  },
  {
    title: "Comparação 09",
    sketchImage: "https://i.ibb.co/BHDfPWn9/image-5.jpg",
    digitalImage: "https://i.ibb.co/zTfqFp1F/270a2bfd7fb0b3be8f8bd73faee79a09.jpg"
  }
];

const photographyGalleryItems = [
  {
    title: "Retrato Urbano",
    image: "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Luz Neon",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Arquitetura Moderna",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Cidade à Noite",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Texturas e Sombra",
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Cena Minimalista",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Atmosfera Noturna",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Foco em Detalhes",
    image: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1400&q=80"
  }
];

const fashionDesignGalleryItems = [
  {
    title: "Editorial Futurista",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Coleção Neon",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Streetwear Premium",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Silhueta Minimal",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Passarela Urbana",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Moodboard de Luxo",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=80"
  }
];

const printsGalleryItems = [
  {
    title: "Estampa Geométrica",
    image: "https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Textura Floral",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Padrão Abstrato",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Composição Orgânica",
    image: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Grafismo Vibrante",
    image: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Estilo Têxtil",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1400&q=80"
  }
];

const brandIdentityGalleryItems = [
  {
    title: "Sistema de Marca Premium",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Manual de Identidade",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Direção de Arte",
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Aplicações de Logotipo",
    image: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Paleta e Tipografia",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=80"
  },
  {
    title: "Brand Kit Criativo",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=1400&q=80"
  }
];

const projectsContainer = document.getElementById("projects-container");
const featuredCarousel = document.getElementById("featured-carousel");
const galleryGrid = document.getElementById("gallery-grid");
const photographyGrid = document.getElementById("photography-grid");
const fashionGrid = document.getElementById("fashion-grid");
const printsGrid = document.getElementById("prints-grid");
const brandIdentityGrid = document.getElementById("brand-identity-grid");
const year = document.getElementById("year");
const profileAvatar = document.getElementById("profile-avatar");
const homePortrait = document.getElementById("home-portrait");
const aboutTitle = document.getElementById("about-title");
const aboutBio = document.getElementById("about-bio");
const githubStats = document.getElementById("github-stats");
const contactPrimary = document.getElementById("contact-primary");
const linkGithub = document.getElementById("link-github");
const linkSite = document.getElementById("link-site");
const linkCompany = document.getElementById("link-company");
const linkWhatsapp = document.getElementById("link-whatsapp");
const linkCv = document.getElementById("link-cv");
const ctaContact = document.getElementById("cta-contact");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");
const compareModal = document.getElementById("compare-modal");
const compareModalClose = document.getElementById("compare-modal-close");
const compareStage = document.getElementById("compare-stage");
const compareStageHandle = document.getElementById("compare-stage-handle");
const compareBaseImage = document.getElementById("compare-base-image");
const compareOverlayImage = document.getElementById("compare-overlay-image");
const compareModalCaption = document.getElementById("compare-modal-caption");
const menuToggle = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const galleryNav = document.getElementById("gallery-nav");
const galleryToggle = document.getElementById("gallery-toggle");
const particleCanvas = document.getElementById("particle-bg");
const themeToggle = document.getElementById("theme-toggle");
const scrollProgress = document.getElementById("scroll-progress");
const briefForm = document.getElementById("brief-form");

const THEME_STORAGE_KEY = "portfolio-theme";

const compareState = {
  split: 50,
  active: false
};

const githubProfileData = {
  name: "Yan Cauê",
  role: "Desenvolvedor Front-End",
  profileUrl: "https://github.com/YanzinhoCaue",
  avatarUrl: "https://avatars.githubusercontent.com/u/127339610?v=4",
  company: "krin.tech",
  companyUrl: "https://krin.tech",
  website: "https://yancaue.me",
  location: "Eloi Mendes - MG - Brasil",
  bio: "Desenvolvedor Front-End | Next.js, React, TypeScript | Styled Components, Tailwind, Jest | Ciência da Computação | Ex-gestor de TI (+250 usuários)",
  publicRepos: 40,
  followers: 33,
  following: 113
};

function populateGitHubData() {
  if (aboutTitle) {
    aboutTitle.textContent = `${githubProfileData.role} com mentalidade de produto`;
  }

  if (aboutBio) {
    aboutBio.textContent = githubProfileData.bio;
  }

  if (githubStats) {
    githubStats.textContent = `GitHub: ${githubProfileData.publicRepos} repositórios públicos • ${githubProfileData.followers} seguidores • ${githubProfileData.following} seguindo`;
  }

  if (contactPrimary) {
    contactPrimary.textContent = `${githubProfileData.location} • Disponível para freelas e projetos`;
  }

  if (profileAvatar) {
    profileAvatar.style.backgroundImage = `url(${githubProfileData.avatarUrl})`;
    profileAvatar.style.backgroundSize = "cover";
    profileAvatar.style.backgroundPosition = "center";
  }

  if (homePortrait) {
    homePortrait.style.backgroundImage = `url(${githubProfileData.avatarUrl})`;
  }

  if (linkGithub) linkGithub.href = githubProfileData.profileUrl;
  if (linkSite) linkSite.href = githubProfileData.website;
  if (linkCompany) {
    linkCompany.href = githubProfileData.companyUrl;
    linkCompany.textContent = githubProfileData.company;
  }
  if (linkWhatsapp) linkWhatsapp.href = "https://wa.me/5535997209703";
  if (linkCv) linkCv.href = "https://drive.google.com/uc?export=download&id=1pkhhmR7PhOkhNB4Z_cEJ18qMFdUmTJjf";
  if (ctaContact) ctaContact.href = githubProfileData.profileUrl;
}

function renderProjects() {
  projectsContainer.innerHTML = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    const buttonLabel = project.comingSoon ? "Em breve" : "Ver projeto";
    const buttonClass = project.comingSoon ? "btn btn-primary btn-disabled" : "btn btn-primary";
    const buttonAttributes = project.comingSoon
      ? 'aria-disabled="true" tabindex="-1"'
      : 'target="_blank" rel="noopener noreferrer"';

    card.innerHTML = `
      <div class="project-preview">
        <iframe
          src="${project.link}"
          title="Pré-visualização de ${project.title}"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div class="project-content">
        <p class="project-meta">${project.category}</p>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <p class="preview-note">Se a prévia não aparecer, abra no botão abaixo.</p>
        <a class="${buttonClass}" href="${project.link}" ${buttonAttributes}>${buttonLabel}</a>
      </div>
    `;

    projectsContainer.appendChild(card);
  });
}

function renderFeaturedCarousel() {
  featuredCarousel.innerHTML = "";

  featuredCarouselItems.forEach((itemData) => {
    const item = document.createElement("article");
    item.className = "featured-item";

    const itemTitle = itemData.title || "Comparação";

    item.addEventListener("click", () => {
      openCompareModal(itemData);
    });

    item.innerHTML = `
      <div class="before-after-preview" style="--split:50%;" aria-hidden="true">
        <img src="${itemData.sketchImage}" alt="${itemTitle} - desenho" loading="lazy" decoding="async" />
        <div class="before-after-overlay">
          <img src="${itemData.digitalImage}" alt="${itemTitle} - digitalizado" loading="lazy" decoding="async" />
        </div>
        <div class="before-after-handle">
          <span class="compare-arrow compare-arrow-left">‹</span>
          <span class="compare-arrow compare-arrow-right">›</span>
        </div>
      </div>
      <div class="body">
        <p class="project-meta">Desenho x Digital</p>
        <h3>${itemTitle}</h3>
        <p>Clique para abrir em tela cheia e arrastar a linha de comparação.</p>
      </div>
    `;

    featuredCarousel.appendChild(item);
  });
}

function renderGallery() {
  galleryGrid.innerHTML = "";

  projects.forEach((project) => {
    project.images.forEach((image, index) => {
      const figure = document.createElement("figure");
      figure.className = "gallery-item reveal";
      figure.innerHTML = `
        <img src="${image}" alt="${project.title} - imagem ${index + 1}" loading="lazy" decoding="async" />
      `;

      figure.addEventListener("click", () => openLightbox(image, `${project.title} - imagem ${index + 1}`));
      galleryGrid.appendChild(figure);
    });
  });
}

function renderPhotographyGallery() {
  if (!photographyGrid) return;

  photographyGrid.innerHTML = "";

  photographyGalleryItems.forEach((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";
    figure.innerHTML = `
      <img src="${item.image}" alt="${item.title} - fotografia ${index + 1}" loading="lazy" decoding="async" />
    `;

    figure.addEventListener("click", () => openLightbox(item.image, `${item.title} - fotografia ${index + 1}`));
    photographyGrid.appendChild(figure);
  });
}

function renderFashionGallery() {
  if (!fashionGrid) return;

  fashionGrid.innerHTML = "";

  fashionDesignGalleryItems.forEach((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";
    figure.innerHTML = `
      <img src="${item.image}" alt="${item.title} - moda ${index + 1}" loading="lazy" decoding="async" />
    `;

    figure.addEventListener("click", () => openLightbox(item.image, `${item.title} - moda ${index + 1}`));
    fashionGrid.appendChild(figure);
  });
}

function renderPrintsGallery() {
  if (!printsGrid) return;

  printsGrid.innerHTML = "";

  printsGalleryItems.forEach((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";
    figure.innerHTML = `
      <img src="${item.image}" alt="${item.title} - estampa ${index + 1}" loading="lazy" decoding="async" />
    `;

    figure.addEventListener("click", () => openLightbox(item.image, `${item.title} - estampa ${index + 1}`));
    printsGrid.appendChild(figure);
  });
}

function renderBrandIdentityGallery() {
  if (!brandIdentityGrid) return;

  brandIdentityGrid.innerHTML = "";

  brandIdentityGalleryItems.forEach((item, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item reveal";
    figure.innerHTML = `
      <img src="${item.image}" alt="${item.title} - branding ${index + 1}" loading="lazy" decoding="async" />
    `;

    figure.addEventListener("click", () => openLightbox(item.image, `${item.title} - branding ${index + 1}`));
    brandIdentityGrid.appendChild(figure);
  });
}

function openLightbox(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function setCompareSplit(percent) {
  const normalized = clamp(percent, 0, 100);
  compareState.split = normalized;

  if (compareStage) {
    compareStage.style.setProperty("--split", `${normalized}%`);
  }
}

function updateCompareSplitFromPointer(clientX) {
  if (!compareStage) return;
  const rect = compareStage.getBoundingClientRect();
  if (!rect.width) return;

  const percent = ((clientX - rect.left) / rect.width) * 100;
  setCompareSplit(percent);
}

function updateCompareStageRatio(width, height) {
  if (!compareStage || !width || !height) return;

  const ratio = width / height;
  compareStage.style.setProperty("--compare-ratio", `${width} / ${height}`);
  compareStage.style.setProperty("--compare-ratio-value", String(ratio));
}

function syncCompareStageWithImageSize() {
  if (compareBaseImage?.naturalWidth && compareBaseImage?.naturalHeight) {
    updateCompareStageRatio(compareBaseImage.naturalWidth, compareBaseImage.naturalHeight);
    return;
  }

  if (compareOverlayImage?.naturalWidth && compareOverlayImage?.naturalHeight) {
    updateCompareStageRatio(compareOverlayImage.naturalWidth, compareOverlayImage.naturalHeight);
  }
}

function openCompareModal(itemData) {
  if (!compareModal || !compareBaseImage || !compareOverlayImage) return;

  compareStage?.style.setProperty("--compare-ratio", "9 / 16");
  compareStage?.style.setProperty("--compare-ratio-value", "0.5625");

  compareBaseImage.src = itemData.sketchImage;
  compareOverlayImage.src = itemData.digitalImage;
  compareBaseImage.alt = `${itemData.title} - versão desenhada`;
  compareOverlayImage.alt = `${itemData.title} - versão digitalizada`;

  if (compareBaseImage.complete || compareOverlayImage.complete) {
    syncCompareStageWithImageSize();
  }

  compareBaseImage.addEventListener("load", syncCompareStageWithImageSize, { once: true });
  compareOverlayImage.addEventListener("load", syncCompareStageWithImageSize, { once: true });

  if (compareModalCaption) {
    compareModalCaption.textContent = `${itemData.title} • arraste a linha para comparar as versões`;
  }

  setCompareSplit(50);
  compareModal.classList.add("active");
  compareModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCompareModal() {
  if (!compareModal) return;
  compareModal.classList.remove("active");
  compareModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  compareState.active = false;
}

function setupCarouselControls() {
  const nextBtn = document.getElementById("carousel-next");
  const prevBtn = document.getElementById("carousel-prev");

  const getStep = () => Math.max(featuredCarousel.clientWidth * 0.8, 260);

  nextBtn.addEventListener("click", () => {
    featuredCarousel.scrollBy({ left: getStep(), behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    featuredCarousel.scrollBy({ left: -getStep(), behavior: "smooth" });
  });

  // Swipe mobile
  let startX = 0;
  featuredCarousel.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].clientX;
  }, { passive: true });

  featuredCarousel.addEventListener("touchend", (e) => {
    const delta = e.changedTouches[0].clientX - startX;
    if (delta < -40) featuredCarousel.scrollBy({ left: getStep(), behavior: "smooth" });
    if (delta > 40) featuredCarousel.scrollBy({ left: -getStep(), behavior: "smooth" });
  }, { passive: true });
}

function setupGallerySliders() {
  const sliderButtons = document.querySelectorAll(".gallery-nav-btn[data-gallery-target]");

  sliderButtons.forEach((button) => {
    const targetId = button.getAttribute("data-gallery-target");
    const direction = button.getAttribute("data-direction");
    const target = document.getElementById(targetId);
    if (!target) return;

    button.addEventListener("click", () => {
      const step = Math.max(target.clientWidth * 0.82, 220);
      const left = direction === "prev" ? -step : step;
      target.scrollBy({ left, behavior: "smooth" });
    });

    button.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      button.click();
    });
  });
}

function setupMenu() {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open");
  });

  if (galleryNav && galleryToggle) {
    galleryToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = galleryNav.classList.toggle("open");
      galleryToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!galleryNav.contains(event.target)) {
        galleryNav.classList.remove("open");
        galleryToggle.setAttribute("aria-expanded", "false");
      }
    });

    galleryToggle.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        galleryNav.classList.add("open");
        galleryToggle.setAttribute("aria-expanded", "true");
        const firstItem = galleryNav.querySelector(".nav-dropdown-menu a");
        if (firstItem) firstItem.focus();
      }
    });

    galleryNav.querySelectorAll(".nav-dropdown-menu a").forEach((submenuLink) => {
      submenuLink.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          galleryNav.classList.remove("open");
          galleryToggle.setAttribute("aria-expanded", "false");
          galleryToggle.focus();
        }
      });
    });
  }

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");

      if (galleryNav && galleryToggle) {
        galleryNav.classList.remove("open");
        galleryToggle.setAttribute("aria-expanded", "false");
      }
    });
  });
}

function setupScrollProgress() {
  if (!scrollProgress) return;

  const updateProgress = () => {
    const total = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(window.scrollY / total, 0), 1);
    scrollProgress.style.width = `${progress * 100}%`;
  };

  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
}

function setupImagePreload() {
  const preloadUrls = [
    ...projects.slice(0, 2).flatMap((item) => item.images.slice(0, 1)),
    ...photographyGalleryItems.slice(0, 2).map((item) => item.image)
  ];

  preloadUrls.forEach((url) => {
    const img = new Image();
    img.decoding = "async";
    img.src = url;
  });
}

function setupBriefForm() {
  if (!briefForm) return;

  briefForm.addEventListener("submit", () => {
    const submitButton = briefForm.querySelector("button[type='submit']");
    if (!submitButton) return;
    submitButton.textContent = "Enviando...";
    submitButton.setAttribute("disabled", "true");
  });
}

function setupSmoothAnchorNavigation() {
  const header = document.querySelector(".site-header");
  const anchorLinks = document.querySelectorAll("a[href^='#']");

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      link.classList.remove("click-feedback");
      void link.offsetWidth;
      link.classList.add("click-feedback");

      const href = link.getAttribute("href");
      if (!href || href === "#") return;

      const targetId = href.replace("#", "");
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;

      event.preventDefault();

      if (targetId === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const headerOffset = header ? header.offsetHeight + 10 : 0;
      const targetTop = targetElement.getBoundingClientRect().top + window.scrollY - headerOffset;

      window.scrollTo({ top: Math.max(targetTop, 0), behavior: "smooth" });
    });

    link.addEventListener("animationend", () => {
      link.classList.remove("click-feedback");
    });
  });
}

function setupRevealAnimation() {
  document.querySelectorAll("section").forEach((section) => {
    section.querySelectorAll(".reveal").forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 360)}ms`);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

function setupActiveNavSection() {
  const navLinks = Array.from(mainNav.querySelectorAll("a[href^='#']"));
  const gallerySectionIds = ["gallery", "photography", "fashion-design", "prints", "brand-identity"];
  const sectionIds = navLinks
    .map((link) => link.getAttribute("href"))
    .filter(Boolean)
    .map((href) => href.replace("#", ""));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  const setActiveLink = (activeId) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("active", isActive);
    });

    if (galleryToggle) {
      galleryToggle.classList.toggle("active", gallerySectionIds.includes(activeId));
    }
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    if (window.scrollY <= 120) {
      setActiveLink("home");
      return;
    }

    const visibleEntries = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

    if (visibleEntries.length) {
      setActiveLink(visibleEntries[0].target.id);
    }
  }, {
    threshold: [0.2, 0.45, 0.7],
    rootMargin: "-20% 0px -45% 0px"
  });

  sections.forEach((section) => sectionObserver.observe(section));

  setActiveLink("home");

  window.addEventListener("scroll", () => {
    if (window.scrollY <= 120) {
      setActiveLink("home");
    }
  }, { passive: true });
}

function setupLightbox() {
  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeCompareModal();
    }
  });
}

function setupCompareModal() {
  if (!compareModal || !compareModalClose || !compareStage || !compareStageHandle) return;

  compareModalClose.addEventListener("click", closeCompareModal);

  compareModal.addEventListener("click", (event) => {
    if (event.target === compareModal) {
      closeCompareModal();
    }
  });

  const beginDrag = (clientX) => {
    compareState.active = true;
    updateCompareSplitFromPointer(clientX);
  };

  const dragMove = (clientX) => {
    if (!compareState.active) return;
    updateCompareSplitFromPointer(clientX);
  };

  const endDrag = () => {
    compareState.active = false;
  };

  compareStage.addEventListener("mousedown", (event) => {
    event.preventDefault();
    beginDrag(event.clientX);
  });

  window.addEventListener("mousemove", (event) => {
    dragMove(event.clientX);
  });

  window.addEventListener("mouseup", endDrag);

  compareStage.addEventListener("touchstart", (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    beginDrag(touch.clientX);
  }, { passive: true });

  window.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (!touch) return;
    dragMove(touch.clientX);
  }, { passive: true });

  window.addEventListener("touchend", endDrag, { passive: true });
}

function applyTheme(themeName) {
  const normalizedTheme = themeName === "light" ? "light" : "dark";
  document.body.classList.toggle("light-theme", normalizedTheme === "light");

  if (themeToggle) {
    const nextMode = normalizedTheme === "light" ? "escuro" : "claro";
    themeToggle.setAttribute("aria-label", `Ativar tema ${nextMode}`);
    themeToggle.setAttribute("title", `Ativar tema ${nextMode}`);
  }

  window.dispatchEvent(new Event("themechange"));
}

function setupThemeToggle() {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const initialTheme = savedTheme || (prefersLight ? "light" : "dark");

  applyTheme(initialTheme);

  if (!themeToggle) return;

  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  });
}

function setupParticleBackground() {
  if (!particleCanvas) return;

  const ctx = particleCanvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -9999, y: -9999, active: false };
  const trail = [];
  const particles = [];
  const screenArea = window.innerWidth * window.innerHeight;
  const adaptiveCount = Math.round(Math.min(340, Math.max(150, screenArea / 6800)));
  const particleCount = prefersReducedMotion ? 110 : adaptiveCount;
  const interactionRadius = 130;
  const palette = {
    background: "#000000",
    mainGlowStart: "rgba(255, 196, 54, 0.34)",
    mainGlowMid: "rgba(214, 154, 31, 0.20)",
    sideGlowStart: "rgba(212, 150, 28, 0.16)",
    dotRgb: "255, 205, 92",
    trailRgb: "255, 208, 104"
  };

  let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  let width = 0;
  let height = 0;
  let animationFrameId = 0;
  let isPaused = false;
  let lastFrameTime = 0;
  const targetFrameDelta = 1000 / (prefersReducedMotion ? 30 : 60);

  const rand = (min, max) => Math.random() * (max - min) + min;

  function updateParticlePalette() {
    const styles = getComputedStyle(document.body);
    palette.background = styles.getPropertyValue("--particle-bg-fill").trim() || palette.background;
    palette.mainGlowStart = styles.getPropertyValue("--particle-glow-main-0").trim() || palette.mainGlowStart;
    palette.mainGlowMid = styles.getPropertyValue("--particle-glow-main-1").trim() || palette.mainGlowMid;
    palette.sideGlowStart = styles.getPropertyValue("--particle-glow-side-0").trim() || palette.sideGlowStart;
    palette.dotRgb = styles.getPropertyValue("--particle-dot-rgb").trim() || palette.dotRgb;
    palette.trailRgb = styles.getPropertyValue("--particle-trail-rgb").trim() || palette.trailRgb;
  }

  function resizeCanvas() {
    dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    width = window.innerWidth;
    height = window.innerHeight;

    particleCanvas.width = Math.floor(width * dpr);
    particleCanvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!particles.length) {
      for (let i = 0; i < particleCount; i += 1) {
        // Concentra mais partículas na base e no canto direito, como na referência.
        const biasX = Math.pow(Math.random(), 0.55);
        const biasY = Math.pow(Math.random(), 2.3);
        const homeX = width * (0.05 + biasX * 0.95);
        const homeY = height * (0.45 + (1 - biasY) * 0.55);

        particles.push({
          x: homeX,
          y: homeY,
          homeX,
          homeY,
          vx: 0,
          vy: 0,
          size: rand(0.7, 3.6),
          alpha: rand(0.28, 1),
          twinkle: rand(0.005, 0.018),
          phase: rand(0, Math.PI * 2),
          drift: rand(0.18, 0.55)
        });
      }
    } else {
      particles.forEach((p) => {
        p.homeX = Math.min(Math.max((p.homeX / Math.max(width, 1)) * width, 0), width);
        p.homeY = Math.min(Math.max((p.homeY / Math.max(height, 1)) * height, 0), height);
      });
    }
  }

  function drawBackgroundGlow() {
    ctx.fillStyle = palette.background;
    ctx.fillRect(0, 0, width, height);

    const glowMain = ctx.createRadialGradient(width * 0.86, height * 0.9, 0, width * 0.86, height * 0.9, width * 0.48);
    glowMain.addColorStop(0, palette.mainGlowStart);
    glowMain.addColorStop(0.35, palette.mainGlowMid);
    glowMain.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glowMain;
    ctx.fillRect(0, 0, width, height);

    const glowSide = ctx.createRadialGradient(width * 0.12, height * 0.98, 0, width * 0.12, height * 0.98, width * 0.32);
    glowSide.addColorStop(0, palette.sideGlowStart);
    glowSide.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = glowSide;
    ctx.fillRect(0, 0, width, height);
  }

  function updateAndDrawParticles() {
    const t = performance.now() * 0.001;

    particles.forEach((p) => {
      const dxHome = p.homeX - p.x;
      const dyHome = p.homeY - p.y;

      p.vx += dxHome * 0.0042;
      p.vy += dyHome * 0.0042;

      // Mantém as partículas sempre vivas com um movimento orgânico contínuo.
      p.vx += Math.cos(t * 1.1 + p.phase) * 0.008 * p.drift;
      p.vy += Math.sin(t * 0.9 + p.phase) * 0.008 * p.drift;

      if (mouse.active) {
        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const dist = Math.hypot(dxMouse, dyMouse) || 1;

        if (dist < interactionRadius) {
          const force = (1 - dist / interactionRadius) * 0.55;
          p.vx += (dxMouse / dist) * force;
          p.vy += (dyMouse / dist) * force;
        }
      }

      p.vx *= 0.945;
      p.vy *= 0.945;
      p.x += p.vx;
      p.y += p.vy;

      const pulse = 0.78 + Math.sin((p.x + p.y) * p.twinkle) * 0.22;
      ctx.beginPath();
      ctx.fillStyle = `rgba(${palette.dotRgb}, ${p.alpha * pulse})`;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function updateAndDrawTrail() {
    if (!prefersReducedMotion) {
      trail.forEach((point, index) => {
        const lifeRatio = point.life / point.maxLife;
        const radius = 11 * lifeRatio;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${palette.trailRgb}, ${0.24 * lifeRatio})`;
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();

        point.life -= 1;
        if (point.life <= 0) {
          trail.splice(index, 1);
        }
      });
    }
  }

  function animate(now = 0) {
    if (isPaused) return;
    if (now - lastFrameTime < targetFrameDelta) {
      animationFrameId = requestAnimationFrame(animate);
      return;
    }
    lastFrameTime = now;

    drawBackgroundGlow();
    updateAndDrawTrail();
    updateAndDrawParticles();
    animationFrameId = requestAnimationFrame(animate);
  }

  window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    mouse.active = true;

    if (!prefersReducedMotion) {
      trail.push({ x: mouse.x, y: mouse.y, life: 20, maxLife: 20 });
      if (trail.length > 28) trail.shift();
    }
  });

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isPaused = true;
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    } else {
      isPaused = false;
      animationFrameId = requestAnimationFrame(animate);
    }
  });

  window.addEventListener("themechange", updateParticlePalette);
  window.addEventListener("resize", resizeCanvas);

  updateParticlePalette();
  resizeCanvas();
  animationFrameId = requestAnimationFrame(animate);
}

function init() {
  year.textContent = new Date().getFullYear();
  populateGitHubData();

  renderProjects();
  renderFeaturedCarousel();
  renderGallery();
  renderPhotographyGallery();
  renderFashionGallery();
  renderPrintsGallery();
  renderBrandIdentityGallery();

  setupCarouselControls();
  setupGallerySliders();
  setupMenu();
  setupThemeToggle();
  setupScrollProgress();
  setupImagePreload();
  setupBriefForm();
  setupSmoothAnchorNavigation();
  setupLightbox();
  setupCompareModal();
  setupRevealAnimation();
  setupActiveNavSection();
  setupParticleBackground();
}

init();
