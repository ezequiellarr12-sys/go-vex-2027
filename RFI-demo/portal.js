/**
 * RFI — Portal Privado de Videos & Panel Admin (Modo Demo Local con localStorage)
 * Simula al 100% el flujo real de autenticación, control de acceso activo/pausado,
 * biblioteca privada filtrable y subida de videos .mp4 con barra de progreso.
 */

document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_USERS_KEY = "rfi_demo_users_v2";
  const STORAGE_VIDEOS_KEY = "rfi_demo_videos_v2";
  const STORAGE_SESSION_KEY = "rfi_demo_session_v2";
  const MAX_STORAGE_MB = 10240; // Límite estricto: 10 GB (10,240 MB)
  const MAX_FILE_MB = 500;      // Límite por video: 500 MB (permite sesiones largas en 720p)

  // Mapa en memoria para archivos .mp4 subidos durante la sesión en vivo
  const sessionObjectUrls = {};

  const DEFAULT_USERS = [
    {
      id: "u-1",
      name: "Carlos Mendoza",
      email: "paciente@rfi.com",
      pass: "1234",
      type: "Paciente RFI",
      role: "patient",
      activo: true
    },
    {
      id: "u-2",
      name: "Andrea Ramírez",
      email: "andrea@gmail.com",
      pass: "rfi2026",
      type: "Suscriptor",
      role: "patient",
      activo: true
    },
    {
      id: "u-3",
      name: "Luis Torres",
      email: "pausado@rfi.com",
      pass: "1234",
      type: "Suscriptor",
      role: "patient",
      activo: false
    }
  ];

  const ADMIN_ACCOUNT = {
    id: "admin-rfi",
    name: "Alberto Campos (RFI)",
    email: "admin@rfi.com",
    pass: "1234",
    type: "Administrador",
    role: "admin",
    activo: true
  };

  const DEFAULT_VIDEOS = [
    {
      id: "v-1",
      title: "Liberación miofascial plantar con pelota",
      category: "Fascitis Plantar",
      duration: "02:15",
      sizeMB: 24,
      description: "Desliza la planta del pie sobre una pelota firme durante 90 segundos por lado para reducir tensión en la fascia plantar.",
      poster: "./assets/video-analisis.jpg",
      fileName: "rutina-fascitis-01.mp4"
    },
    {
      id: "v-2",
      title: "Activación de arco corto (Short Foot)",
      category: "Fascitis Plantar",
      duration: "03:05",
      sizeMB: 31,
      description: "Fortalecimiento intrínseco del pie para mejorar la estabilidad del arco plantar antes de caminar o correr.",
      poster: "./assets/video-plantillas.jpg",
      fileName: "rutina-arco-corto.mp4"
    },
    {
      id: "v-3",
      title: "Control excéntrico de rodilla en escalón",
      category: "Dolor de Rodilla",
      duration: "03:40",
      sizeMB: 38,
      description: "3 series de 10 repeticiones controladas enfocadas en alinear rodilla sobre segundo dedo del pie.",
      poster: "./assets/hero-biomechanics.jpg",
      fileName: "rutina-rodilla-excentrico.mp4"
    },
    {
      id: "v-4",
      title: "Estabilidad lumbopélvica (Bird-Dog clínico)",
      category: "Espalda Baja",
      duration: "02:50",
      sizeMB: 27,
      description: "Activación de core profundo sin sobrecargar zona lumbar. Mantén 5 segundos por extensión.",
      poster: "./assets/video-alianzas.jpg",
      fileName: "rutina-lumbar-estabilidad.mp4"
    },
    {
      id: "v-5",
      title: "Movilidad de tobillo en dorsiflexión",
      category: "Movilidad y Estiramientos",
      duration: "02:30",
      sizeMB: 22,
      description: "Mejora el rango de tobillo para evitar compensaciones ascendentes en rodilla y cadera durante la marcha.",
      poster: "./assets/video-analisis.jpg",
      fileName: "rutina-movilidad-tobillo.mp4"
    }
  ];

  // Cargar / Guardar en localStorage
  const loadUsers = () => {
    try {
      const raw = localStorage.getItem(STORAGE_USERS_KEY);
      return raw ? JSON.parse(raw) : [...DEFAULT_USERS];
    } catch {
      return [...DEFAULT_USERS];
    }
  };

  const saveUsers = (list) => {
    localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(list));
  };

  const loadVideos = () => {
    try {
      const raw = localStorage.getItem(STORAGE_VIDEOS_KEY);
      return raw ? JSON.parse(raw) : [...DEFAULT_VIDEOS];
    } catch {
      return [...DEFAULT_VIDEOS];
    }
  };

  const saveVideos = (list) => {
    localStorage.setItem(STORAGE_VIDEOS_KEY, JSON.stringify(list));
  };

  let users = loadUsers();
  let videos = loadVideos();
  let currentUser = null;
  let activeCategory = "Todas";
  let searchQuery = "";

  // Toast helper
  const toastEl = document.getElementById("portal-toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3000);
  };

  // Vistas y Header
  const views = {
    login: document.getElementById("view-login"),
    library: document.getElementById("view-library"),
    admin: document.getElementById("view-admin")
  };
  const userChip = document.getElementById("user-chip");
  const userChipName = document.getElementById("user-chip-name");
  const userChipRole = document.getElementById("user-chip-role");
  const btnLogout = document.getElementById("btn-logout");
  const btnBackAdmin = document.getElementById("btn-back-admin");

  const showView = (viewName) => {
    Object.entries(views).forEach(([key, el]) => {
      if (el) el.classList.toggle("is-active", key === viewName);
    });
    const isLoggedIn = Boolean(currentUser);
    if (userChip) {
      userChip.style.display = "";
      userChip.classList.toggle("is-logged", isLoggedIn);
    }
    if (btnLogout) btnLogout.style.display = isLoggedIn ? "inline-flex" : "none";
    if (btnBackAdmin) {
      btnBackAdmin.style.display = isLoggedIn && currentUser.role === "admin" && viewName === "library" ? "inline-flex" : "none";
    }
    if (isLoggedIn) {
      if (userChipName) userChipName.textContent = currentUser.name;
      if (userChipRole) userChipRole.textContent = currentUser.role === "admin" ? "Admin" : currentUser.type;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // =========================================================================
  // 1. LOGIN & RECUPERACIÓN DE CONTRASEÑA
  // =========================================================================
  const loginForm = document.getElementById("login-form");
  const loginEmail = document.getElementById("login-email");
  const loginPass = document.getElementById("login-password");
  const loginError = document.getElementById("login-error");
  const loginSuccess = document.getElementById("login-success");

  const clearLoginAlerts = () => {
    loginError.classList.remove("is-visible");
    loginSuccess.classList.remove("is-visible");
  };

  document.querySelectorAll("[data-fill-email]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearLoginAlerts();
      loginEmail.value = btn.getAttribute("data-fill-email") || "";
      loginPass.value = btn.getAttribute("data-fill-pass") || "";
      loginEmail.focus();
    });
  });

  document.getElementById("btn-forgot")?.addEventListener("click", () => {
    clearLoginAlerts();
    const email = (loginEmail.value || "").trim();
    if (!email) {
      loginError.textContent = "Escribe tu correo electrónico arriba para enviarte el enlace de recuperación.";
      loginError.classList.add("is-visible");
      loginEmail.focus();
      return;
    }
    loginSuccess.textContent = `Simulación: Se envió un correo de restablecimiento de contraseña a ${email}.`;
    loginSuccess.classList.add("is-visible");
  });

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    clearLoginAlerts();
    const email = loginEmail.value.trim().toLowerCase();
    const pass = loginPass.value.trim();

    if (email === ADMIN_ACCOUNT.email && pass === ADMIN_ACCOUNT.pass) {
      currentUser = ADMIN_ACCOUNT;
      sessionStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(currentUser));
      renderAdmin();
      showView("admin");
      showToast("Sesión de administrador iniciada");
      return;
    }

    const found = users.find((u) => u.email.toLowerCase() === email && u.pass === pass);
    if (!found) {
      loginError.textContent = "Correo o contraseña incorrectos. Verifica tus datos o usa los accesos de demostración.";
      loginError.classList.add("is-visible");
      return;
    }

    if (!found.activo) {
      loginError.textContent = "Tu acceso se encuentra pausado. Contacta a RFI para reactivarlo.";
      loginError.classList.add("is-visible");
      return;
    }

    currentUser = found;
    sessionStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(currentUser));
    renderLibrary();
    showView("library");
    showToast(`Bienvenido, ${found.name}`);
  });

  btnLogout?.addEventListener("click", () => {
    currentUser = null;
    sessionStorage.removeItem(STORAGE_SESSION_KEY);
    loginForm?.reset();
    clearLoginAlerts();
    showView("login");
    showToast("Sesión cerrada");
  });

  document.getElementById("btn-change-pass")?.addEventListener("click", () => {
    if (!currentUser) return;
    showToast(`Enlace para cambiar contraseña enviado a ${currentUser.email}`);
  });

  // =========================================================================
  // 2. BIBLIOTECA PRIVADA DE VIDEOS (PACIENTE)
  // =========================================================================
  const libraryGrid = document.getElementById("library-grid");
  const librarySearch = document.getElementById("library-search");

  const renderLibrary = () => {
    if (!libraryGrid) return;
    const q = searchQuery.toLowerCase();
    const filtered = videos.filter((v) => {
      const catOk = activeCategory === "Todas" || v.category === activeCategory;
      const textOk =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q);
      return catOk && textOk;
    });

    if (!filtered.length) {
      libraryGrid.innerHTML = `<p style="color: var(--ink-muted); grid-column: 1 / -1;">No se encontraron rutinas para ese filtro.</p>`;
      return;
    }

    libraryGrid.innerHTML = filtered
      .map(
        (v) => `
          <button type="button" class="video-card" data-play-video="${v.id}">
            <div class="video-card__thumb">
              <img src="${v.poster || "./assets/video-analisis.jpg"}" alt="${v.title}" />
              <div class="video-card__scrim"></div>
              <div class="video-card__play" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="8 5 20 12 8 19 8 5"/></svg>
              </div>
              <span class="video-card__dur">${v.duration || "02:30"}</span>
            </div>
            <div class="video-card__body">
              <span class="video-card__cat">${v.category}</span>
              <h3 class="video-card__title">${v.title}</h3>
              <p class="video-card__desc">${v.description}</p>
            </div>
          </button>
        `
      )
      .join("");
  };

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.getAttribute("data-cat") || "Todas";
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.toggle("is-active", p === pill));
      renderLibrary();
    });
  });

  librarySearch?.addEventListener("input", (e) => {
    searchQuery = e.target.value || "";
    renderLibrary();
  });

  // Reproductor Protegido
  const playerModal = document.getElementById("player-modal");
  const playerStage = document.getElementById("player-stage");

  const closePlayer = () => {
    if (!playerModal) return;
    playerModal.classList.remove("is-open");
    playerModal.setAttribute("aria-hidden", "true");
    if (playerStage) playerStage.innerHTML = "";
  };

  document.getElementById("btn-close-player")?.addEventListener("click", closePlayer);
  playerModal?.addEventListener("click", (e) => {
    if (e.target === playerModal) closePlayer();
  });

  document.addEventListener("click", (e) => {
    const card = e.target.closest("[data-play-video]");
    if (!card) return;
    const vid = videos.find((v) => v.id === card.getAttribute("data-play-video"));
    if (!vid || !playerModal || !playerStage) return;

    document.getElementById("pm-cat").textContent = `${vid.category} · ${vid.duration || "02:30"}`;
    document.getElementById("pm-title").textContent = vid.title;
    document.getElementById("pm-desc").textContent = vid.description;

    const realUrl = sessionObjectUrls[vid.id];
    if (realUrl) {
      playerStage.innerHTML = `
        <video controls autoplay controlsList="nodownload" disablePictureInPicture oncontextmenu="return false">
          <source src="${realUrl}" type="video/mp4" />
        </video>
      `;
    } else {
      playerStage.innerHTML = `
        <div class="player-demo-fallback">
          <img src="${vid.poster || "./assets/video-analisis.jpg"}" alt="" />
          <span class="ed-kicker" style="color: #BCE3EC; margin-bottom: 10px;">Reproductor Protegido RFI · Sin descarga</span>
          <h4 style="font-size: 1.2rem; margin-bottom: 8px;">${vid.fileName || "rutina-rfi.mp4"}</h4>
          <p style="font-size: 0.84rem; color: rgba(255,255,255,0.82); max-width: 420px;">
            En producción este video se transmite desde Firebase Storage privado con descarga y clic derecho bloqueados. Si subes un archivo <strong>.mp4</strong> real desde el Panel Admin, se reproducirá aquí en vivo.
          </p>
        </div>
      `;
    }

    playerModal.classList.add("is-open");
    playerModal.setAttribute("aria-hidden", "false");
  });

  // =========================================================================
  // 3. PANEL DE ADMINISTRADOR (USUARIOS + VIDEOS .MP4)
  // =========================================================================
  const usersTbody = document.getElementById("users-tbody");
  const videosTbody = document.getElementById("videos-tbody");

  const getUsedStorageMB = () => {
    return videos.reduce((acc, v) => acc + (typeof v.sizeMB === "number" ? v.sizeMB : 28), 0);
  };

  const renderAdminStats = () => {
    const activeCount = users.filter((u) => u.activo).length;
    const pausedCount = users.length - activeCount;
    const statActive = document.getElementById("stat-active");
    const statPaused = document.getElementById("stat-paused");
    const statVideos = document.getElementById("stat-videos");
    if (statActive) statActive.textContent = String(activeCount);
    if (statPaused) statPaused.textContent = String(pausedCount);
    if (statVideos) statVideos.textContent = String(videos.length);

    // Medidor de 10 GB
    const usedMB = getUsedStorageMB();
    const usedGB = usedMB / 1024;
    const pct = Math.min(100, (usedMB / MAX_STORAGE_MB) * 100);
    const labelEl = document.getElementById("storage-used-label");
    const fillEl = document.getElementById("storage-fill");
    if (labelEl) labelEl.textContent = `${usedGB.toFixed(2)} GB / 10.00 GB (${pct.toFixed(1)}%)`;
    if (fillEl) {
      fillEl.style.width = `${Math.max(pct, 1.2)}%`;
      fillEl.classList.toggle("is-warning", pct >= 80 && pct < 98);
      fillEl.classList.toggle("is-full", pct >= 98);
    }
  };

  const renderAdminUsers = () => {
    if (!usersTbody) return;
    usersTbody.innerHTML = users
      .map(
        (u) => `
          <tr>
            <td>
              <strong style="display:block; color: var(--rfi-petrol);">${u.name}</strong>
              <span style="font-size: 0.76rem; color: var(--ink-muted);">${u.email}</span>
            </td>
            <td>${u.type}</td>
            <td>
              <span class="status-pill ${u.activo ? "status-pill--active" : "status-pill--paused"}">
                ${u.activo ? "Activo" : "Pausado"}
              </span>
            </td>
            <td>
              <div class="row-actions">
                <button type="button" class="mini-btn" data-toggle-user="${u.id}">
                  ${u.activo ? "Pausar" : "Activar"}
                </button>
                <button type="button" class="mini-btn" data-reset-user="${u.email}">
                  Enviar clave
                </button>
              </div>
            </td>
          </tr>
        `
      )
      .join("");
  };

  const renderAdminVideos = () => {
    if (!videosTbody) return;
    videosTbody.innerHTML = videos
      .map(
        (v) => `
          <tr>
            <td>
              <strong style="display:block; color: var(--rfi-petrol);">${v.title}</strong>
              <span style="font-size: 0.74rem; color: var(--ink-muted);">${v.fileName || "rutina.mp4"}</span>
            </td>
            <td>${v.category}</td>
            <td>
              <div class="row-actions">
                <button type="button" class="mini-btn" data-edit-video="${v.id}">Editar</button>
                <button type="button" class="mini-btn mini-btn--danger" data-delete-video="${v.id}">Eliminar</button>
              </div>
            </td>
          </tr>
        `
      )
      .join("");
  };

  const renderAdmin = () => {
    renderAdminStats();
    renderAdminUsers();
    renderAdminVideos();
  };

  // Tabs Admin
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-admin-tab");
      document.querySelectorAll(".admin-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      document.getElementById("pane-users")?.classList.toggle("is-active", target === "users");
      document.getElementById("pane-videos")?.classList.toggle("is-active", target === "videos");
    });
  });

  document.getElementById("btn-preview-library")?.addEventListener("click", () => {
    renderLibrary();
    showView("library");
  });

  btnBackAdmin?.addEventListener("click", () => {
    renderAdmin();
    showView("admin");
  });

  // Crear usuario nuevo (sin cerrar sesión del admin)
  document.getElementById("create-user-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("u-name").value.trim();
    const email = document.getElementById("u-email").value.trim().toLowerCase();
    const pass = document.getElementById("u-pass").value.trim();
    const type = document.getElementById("u-type").value;

    if (users.some((u) => u.email.toLowerCase() === email)) {
      showToast("Ya existe un usuario con ese correo");
      return;
    }

    users.unshift({
      id: `u-${Date.now()}`,
      name,
      email,
      pass,
      type,
      role: "patient",
      activo: true
    });
    saveUsers(users);
    renderAdmin();
    e.target.reset();
    document.getElementById("u-pass").value = "rfi2026";
    showToast(`Usuario ${name} creado con acceso activo`);
  });

  // Acciones de tabla Usuarios y Videos
  document.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-user]");
    if (toggleBtn) {
      const id = toggleBtn.getAttribute("data-toggle-user");
      const target = users.find((u) => u.id === id);
      if (target) {
        target.activo = !target.activo;
        saveUsers(users);
        renderAdmin();
        showToast(`${target.name}: acceso ${target.activo ? "activado" : "pausado"}`);
      }
      return;
    }

    const resetBtn = e.target.closest("[data-reset-user]");
    if (resetBtn) {
      const email = resetBtn.getAttribute("data-reset-user");
      showToast(`Correo de restablecimiento enviado a ${email}`);
      return;
    }

    const delBtn = e.target.closest("[data-delete-video]");
    if (delBtn) {
      const id = delBtn.getAttribute("data-delete-video");
      videos = videos.filter((v) => v.id !== id);
      saveVideos(videos);
      renderAdmin();
      showToast("Video eliminado de la biblioteca");
      return;
    }

    const editBtn = e.target.closest("[data-edit-video]");
    if (editBtn) {
      const id = editBtn.getAttribute("data-edit-video");
      const target = videos.find((v) => v.id === id);
      if (!target) return;
      const newTitle = window.prompt("Editar título del video:", target.title);
      if (newTitle && newTitle.trim()) {
        target.title = newTitle.trim();
        saveVideos(videos);
        renderAdmin();
        showToast("Título actualizado");
      }
    }
  });

  // Dropzone & Subida de Video con barra de progreso simulada
  const fileInput = document.getElementById("v-file");
  const dropzone = document.getElementById("video-dropzone");
  const dropzoneLabel = document.getElementById("dropzone-label");
  const uploadProgress = document.getElementById("upload-progress");
  const uploadFill = document.getElementById("upload-fill");
  const uploadText = document.getElementById("upload-text");
  const uploadSubmitBtn = document.getElementById("btn-upload-submit");
  let selectedFile = null;

  fileInput?.addEventListener("change", () => {
    selectedFile = fileInput.files && fileInput.files[0] ? fileInput.files[0] : null;
    if (dropzoneLabel) {
      dropzoneLabel.textContent = selectedFile
        ? `Archivo listo: ${selectedFile.name}`
        : "Arrastra tu archivo .MP4 aquí o haz clic";
    }
  });

  if (dropzone) {
    ["dragenter", "dragover"].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.add("is-dragover");
      });
    });
    ["dragleave", "drop"].forEach((ev) => {
      dropzone.addEventListener(ev, (e) => {
        e.preventDefault();
        dropzone.classList.remove("is-dragover");
      });
    });
    dropzone.addEventListener("drop", (e) => {
      const f = e.dataTransfer?.files?.[0];
      if (f) {
        selectedFile = f;
        if (dropzoneLabel) dropzoneLabel.textContent = `Archivo listo: ${f.name}`;
      }
    });
  }

  document.getElementById("upload-video-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("v-title").value.trim();
    const category = document.getElementById("v-cat").value;
    const description = document.getElementById("v-desc").value.trim();

    const fileSizeMB = selectedFile ? Number((selectedFile.size / (1024 * 1024)).toFixed(1)) : 28;
    if (fileSizeMB > MAX_FILE_MB) {
      showToast(`Archivo demasiado pesado (${fileSizeMB} MB). Máximo permitido: ${MAX_FILE_MB} MB.`);
      return;
    }

    const usedMB = getUsedStorageMB();
    if (usedMB + fileSizeMB > MAX_STORAGE_MB) {
      showToast("Límite de 10 GB alcanzado. Elimina un video antiguo para subir uno nuevo.");
      return;
    }

    if (uploadSubmitBtn) uploadSubmitBtn.disabled = true;
    uploadProgress?.classList.add("is-active");
    let pct = 0;

    const timer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 22) + 12);
      if (uploadFill) uploadFill.style.width = `${pct}%`;
      if (uploadText) uploadText.textContent = pct < 100 ? `Subiendo video... ${pct}%` : "Procesando y publicando... 100%";

      if (pct >= 100) {
        clearInterval(timer);
        const newId = `v-${Date.now()}`;
        if (selectedFile) {
          sessionObjectUrls[newId] = URL.createObjectURL(selectedFile);
        }

        const posterByCat = {
          "Fascitis Plantar": "./assets/video-analisis.jpg",
          "Dolor de Rodilla": "./assets/hero-biomechanics.jpg",
          "Espalda Baja": "./assets/video-alianzas.jpg",
          "Movilidad y Estiramientos": "./assets/video-plantillas.jpg"
        };

        videos.unshift({
          id: newId,
          title,
          category,
          duration: "02:45",
          sizeMB: fileSizeMB,
          description,
          poster: posterByCat[category] || "./assets/video-analisis.jpg",
          fileName: selectedFile ? selectedFile.name : `${title.toLowerCase().replace(/\s+/g, "-")}.mp4`
        });
        saveVideos(videos);

        setTimeout(() => {
          uploadProgress?.classList.remove("is-active");
          if (uploadFill) uploadFill.style.width = "0%";
          if (uploadSubmitBtn) uploadSubmitBtn.disabled = false;
          selectedFile = null;
          e.target.reset();
          if (dropzoneLabel) dropzoneLabel.textContent = "Arrastra tu archivo .MP4 aquí o haz clic";
          renderAdmin();
          showToast(`"${title}" publicado en la biblioteca privada`);
        }, 320);
      }
    }, 150);
  });

  // Restaurar sesión si ya estaba activa en esta pestaña
  try {
    const saved = sessionStorage.getItem(STORAGE_SESSION_KEY);
    if (saved) {
      currentUser = JSON.parse(saved);
      if (currentUser.role === "admin") {
        renderAdmin();
        showView("admin");
      } else {
        renderLibrary();
        showView("library");
      }
    }
  } catch {
    // Sin sesión previa
  }
});
