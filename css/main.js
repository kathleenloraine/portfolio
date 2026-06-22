/* ============================================
   Kathleen Loraine Fabillo | BS ICT Portfolio
   Vanilla JavaScript - Premium Features & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // --- Cache DOM Elements ---
  const header = document.querySelector('.header');
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTop = document.querySelector('.back-to-top');
  const yearEl = document.getElementById('year');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalClose = modal?.querySelector('.modal-close');
  const contactForm = document.getElementById('contact-form');

  // --- Cursor Spotlight Tracking ---
  const spotlight = document.getElementById('cursor-glow');
  window.addEventListener('mousemove', (e) => {
    if (spotlight) {
      spotlight.style.setProperty('--mouse-x', `${e.clientX}px`);
      spotlight.style.setProperty('--mouse-y', `${e.clientY}px`);
    }
  });

  // --- Project Data for Modal ---
  const projectsData = [
    {
      title: 'ISUFST Campus Enrollment System',
      date: '2024',
      description: 'A comprehensive database-driven student enrollment system mockup designed to streamline registration, course section scheduling, and prerequisites validation. Features multi-user role authentication and transactional concurrency controls to prevent scheduling conflicts.',
      tech: ['PHP', 'MySQL', 'CSS Glassmorphism', 'SQL Server', 'Bootstrap'],
      gradient: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
      link: '#',
      github: '#'
    },
    {
      title: 'Iloilo Eco-Tourism Guide',
      date: '2024',
      description: 'An interactive web portal promoting local eco-tourism destinations, marine sanctuaries, and cultural guides across Iloilo. Utilizes web mapping libraries to show landmarks coordinates, descriptions, and traveling directions.',
      tech: ['JavaScript', 'HTML5', 'CSS3 Grid', 'Maps API', 'Git'],
      gradient: 'linear-gradient(135deg, #b5179e 0%, #7209b7 100%)',
      link: '#',
      github: '#'
    },
    {
      title: 'ICT Lab Inventory Manager',
      date: '2023',
      description: 'A centralized hardware and software inventory system mockup for campus computer laboratories. Allows real-time tracking of hardware specs, device repair cycles, active software license allocations, and IP address mappings.',
      tech: ['Node.js', 'Express', 'MongoDB', 'Vanilla JS', 'Figma'],
      gradient: 'linear-gradient(135deg, #9b51e0 0%, #bd00ff 100%)',
      link: '#',
      github: '#'
    },
    {
      title: 'FishHub Local Marketplace',
      date: '2023',
      description: 'An e-commerce marketplace proposal linking municipal fishers directly with local retail markets in Iloilo, bypassing middlemen and ensuring fair pricing, fresh products log tracking, and SMS order alerts.',
      tech: ['PHP', 'MySQL', 'CSS Flexbox', 'Secure Login', 'Bootstrap'],
      gradient: 'linear-gradient(135deg, #ff007f 0%, #bd00ff 100%)',
      link: '#',
      github: '#'
    },
    {
      title: 'Student Survey Analytics',
      date: '2023',
      description: 'A responsive visual survey dashboard compiling student feedback survey responses. Renders interactive chart structures (bar, pie, radar) for campus directors to gauge teacher performance and course effectiveness.',
      tech: ['JavaScript ES6', 'Chart.js', 'JSON Files', 'LocalStorage'],
      gradient: 'linear-gradient(135deg, #00f2fe 0%, #00e5ff 100%)',
      link: '#',
      github: '#'
    },
    {
      title: 'ISUFST IT Resource Portal',
      date: '2023',
      description: 'A collaborative departmental site template providing BS ICT students with central access to syllabus files, faculty schedules, announcements, laboratory manual downloads, and guides.',
      tech: ['HTML5', 'CSS Variable Theme', 'JSON Database', 'Git'],
      gradient: 'linear-gradient(135deg, #f72585 0%, #7209b7 100%)',
      link: '#',
      github: '#'
    }
  ];

  // --- Visual Edit Mode System ---
  const editToggle = document.getElementById('edit-toggle');
  const editPanel = document.getElementById('edit-panel');
  const editSaveBtn = document.getElementById('edit-save-btn');
  const editDownloadBtn = document.getElementById('edit-download-btn');
  const editDiscardBtn = document.getElementById('edit-discard-btn');
  const editShareBtn = document.getElementById('edit-share-btn');
  const shareModal = document.getElementById('share-modal');
  const shareModalClose = document.getElementById('share-modal-close');

  const avatarContainer = document.getElementById('avatar-container');
  const avatarUpload = document.getElementById('avatar-upload');
  const avatarImg = document.getElementById('about-avatar-img');
  const avatarInitials = document.getElementById('avatar-initials-text');

  // Query all editable page blocks
  function getEditableElements() {
    return document.querySelectorAll([
      '#logo-brand',
      '#hero-hi',
      '#main-name',
      '#title-pref',
      '#main-desc',
      '#about-title',
      '#avatar-initials-text',
      '#stat-lbl-1', '#stat-lbl-2', '#stat-lbl-3', '#stat-lbl-4',
      '#about-p1', '#about-p2', '#about-p3',
      '.tech-badge',
      '#skills-title',
      '#skill-cat-title-1', '#skill-cat-title-2', '#skill-cat-title-3', '#skill-cat-title-4',
      '#s1-name', '#s1-perc', '#s2-name', '#s2-perc', '#s3-name', '#s3-perc', '#s4-name', '#s4-perc',
      '#s5-name', '#s5-perc', '#s6-name', '#s6-perc', '#s7-name', '#s7-perc', '#s8-name', '#s8-perc',
      '#s9-name', '#s9-perc', '#s10-name', '#s10-perc', '#s11-name', '#s11-perc', '#s12-name', '#s12-perc',
      '#s13-name', '#s13-perc', '#s14-name', '#s14-perc', '#s15-name', '#s15-perc', '#s16-name', '#s16-perc',
      '#projects-title',
      '.project-title', '.project-desc', '.project-tags span', '.project-img-label',
      '#experience-title',
      '.timeline-date', '.timeline-role', '.timeline-company', '.timeline-details li',
      '#contact-title',
      '#cinfo-title-1', '#cinfo-val-1', '#cinfo-title-2', '#cinfo-val-2', 
      '#cinfo-title-3', '#cinfo-val-3', '#cinfo-title-4', '#cinfo-val-4',
      '#footer-text-content'
    ].join(','));
  }

  // Generate unique keys for localStorage based on ID or tag + index
  function getElementKey(el) {
    if (el.id) return el.id;
    const tag = el.tagName.toLowerCase();
    const className = el.className.split(' ')[0] || 'noclass';
    const elements = Array.from(document.querySelectorAll(`${tag}.${className}`));
    const index = elements.indexOf(el);
    return `syn_${tag}_${className}_${index}`;
  }

  // Load saved content drafts on load
  function loadSavedPortfolioData() {
    const savedData = localStorage.getItem('klf_portfolio_data');
    if (!savedData) return;
    try {
      const data = JSON.parse(savedData);
      getEditableElements().forEach(el => {
        const key = getElementKey(el);
        if (data[key] !== undefined) {
          el.innerHTML = data[key];
        }
      });
      if (data['avatar_image_src']) {
        if (avatarImg) {
          avatarImg.src = data['avatar_image_src'];
          avatarImg.style.display = 'block';
        }
        if (avatarInitials) {
          avatarInitials.style.display = 'none';
        }
      }
      syncBrandAndInitials();
    } catch (e) {
      console.error('Error loading saved draft data:', e);
    }
  }

  // Sync initials display if brand changes
  function syncBrandAndInitials() {
    const logoBrand = document.getElementById('logo-brand');
    const initials = document.getElementById('avatar-initials-text');
    if (logoBrand && initials && initials.style.display !== 'none') {
      const cleanBrand = logoBrand.textContent.replace('.', '').trim();
      if (cleanBrand.length > 0 && cleanBrand.length <= 4) {
        initials.textContent = cleanBrand.toUpperCase();
      }
    }
  }

  // Toast Notification System
  function showSuccessToast(message) {
    let toast = document.getElementById('editor-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'editor-toast';
      Object.assign(toast.style, {
        position: 'fixed',
        top: '30px',
        right: '30px',
        backgroundColor: 'rgba(11, 11, 24, 0.95)',
        border: '1px solid hsl(180, 100%, 48%)',
        color: 'hsl(240, 10%, 96%)',
        padding: '16px 24px',
        borderRadius: '12px',
        boxShadow: '0 15px 40px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 242, 254, 0.15)',
        backdropFilter: 'blur(12px)',
        webkitBackdropFilter: 'blur(12px)',
        zIndex: '99999',
        fontFamily: 'var(--font-display, Outfit, sans-serif)',
        fontSize: '0.95rem',
        fontWeight: '600',
        transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        transform: 'translateY(-20px) scale(0.95)',
        opacity: '0',
        pointerEvents: 'none',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      });
      document.body.appendChild(toast);
    }

    toast.innerHTML = `<span style="color: hsl(180, 100%, 48%)">✨</span> <span>${message}</span>`;
    
    // Animate In
    setTimeout(() => {
      toast.style.transform = 'translateY(0) scale(1)';
      toast.style.opacity = '1';
    }, 20);

    // Animate Out
    setTimeout(() => {
      toast.style.transform = 'translateY(-20px) scale(0.95)';
      toast.style.opacity = '0';
    }, 4000);
  }

  // Save changes to LocalStorage
  function saveDraft() {
    const data = {};
    getEditableElements().forEach(el => {
      const key = getElementKey(el);
      data[key] = el.innerHTML;
    });
    if (avatarImg && avatarImg.src && avatarImg.style.display === 'block') {
      data['avatar_image_src'] = avatarImg.src;
    }
    localStorage.setItem('klf_portfolio_data', JSON.stringify(data));
    syncBrandAndInitials();
    showSuccessToast('Draft saved successfully to browser storage!');
  }

  // Clear edits
  function discardDraft() {
    if (confirm('Discard all browser drafts and reload original contents?')) {
      localStorage.removeItem('klf_portfolio_data');
      window.location.reload();
    }
  }

  // Toggle editable attribute
  function toggleEditingState(enabled) {
    const elements = getEditableElements();
    elements.forEach(el => {
      if (enabled) {
        el.setAttribute('contenteditable', 'true');
        if (el.tagName === 'A') {
          el.addEventListener('click', preventLinkActivation);
        }
      } else {
        el.removeAttribute('contenteditable');
        if (el.tagName === 'A') {
          el.removeEventListener('click', preventLinkActivation);
        }
      }
    });
  }

  function preventLinkActivation(e) {
    e.preventDefault();
  }

  // Export clean offline HTML structure
  function downloadStaticHTML() {
    // Save draft first
    saveDraft();

    // Clone root
    const clone = document.cloneNode(true);
    
    // Remove Edit Panel components
    const cloneToggle = clone.getElementById('edit-toggle');
    const clonePanel = clone.getElementById('edit-panel');
    const cloneToast = clone.getElementById('editor-toast');
    const cloneShare = clone.getElementById('share-modal');
    if (cloneToggle) cloneToggle.remove();
    if (clonePanel) clonePanel.remove();
    if (cloneToast) cloneToast.remove();
    if (cloneShare) cloneShare.remove();
    
    // Remove classes and contenteditable attributes
    clone.body.classList.remove('edit-mode-active');
    const editables = clone.body.querySelectorAll('[contenteditable]');
    editables.forEach(el => el.removeAttribute('contenteditable'));

    // Remove active styles from canvas resize or overlays
    const canvas = clone.getElementById('hero-canvas');
    if (canvas) {
      canvas.removeAttribute('style');
    }

    const cloneUploadInput = clone.getElementById('avatar-upload');
    if (cloneUploadInput) cloneUploadInput.remove();

    // Sync avatar display styles in download copy
    const cloneAvatarImg = clone.getElementById('about-avatar-img');
    const cloneAvatarInitials = clone.getElementById('avatar-initials-text');
    if (cloneAvatarImg && cloneAvatarImg.src && cloneAvatarImg.src.startsWith('data:image')) {
      cloneAvatarImg.style.display = 'block';
      if (cloneAvatarInitials) cloneAvatarInitials.style.display = 'none';
    }

    const htmlString = '<!DOCTYPE html>\n' + clone.documentElement.outerHTML;
    const blob = new Blob([htmlString], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const dlLink = document.createElement('a');
    dlLink.href = url;
    dlLink.download = 'index.html';
    document.body.appendChild(dlLink);
    dlLink.click();
    document.body.removeChild(dlLink);
    URL.revokeObjectURL(url);

    showSuccessToast('index.html downloaded successfully! Replace your file to save permanent updates.');
  }

  // Bind Edit Panel triggers
  if (editToggle) {
    editToggle.addEventListener('click', () => {
      const active = document.body.classList.toggle('edit-mode-active');
      editPanel.classList.toggle('visible', active);
      toggleEditingState(active);
      
      if (active) {
        editToggle.textContent = '🔒';
        showSuccessToast('Edit Mode Active! Click and edit any text visually.');
      } else {
        editToggle.textContent = '✏️';
        showSuccessToast('Edit Mode Closed.');
      }
    });
  }

  if (editSaveBtn) editSaveBtn.addEventListener('click', saveDraft);
  if (editDiscardBtn) editDiscardBtn.addEventListener('click', discardDraft);
  if (editDownloadBtn) editDownloadBtn.addEventListener('click', downloadStaticHTML);

  // Bind Share Modal triggers
  if (editShareBtn && shareModal) {
    editShareBtn.addEventListener('click', () => {
      shareModal.classList.add('open');
      shareModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      shareModalClose?.focus();
    });
  }

  if (shareModalClose) {
    shareModalClose.addEventListener('click', () => {
      shareModal.classList.remove('open');
      shareModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  shareModal?.addEventListener('click', (e) => {
    if (e.target === shareModal) {
      shareModal.classList.remove('open');
      shareModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });

  // Avatar Upload Events
  if (avatarContainer && avatarUpload) {
    avatarContainer.addEventListener('click', () => {
      avatarUpload.click();
    });

    avatarUpload.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64Src = event.target.result;
          if (avatarImg) {
            avatarImg.src = base64Src;
            avatarImg.style.display = 'block';
          }
          if (avatarInitials) {
            avatarInitials.style.display = 'none';
          }
          showSuccessToast('Avatar photo uploaded! Click "Save Draft" to keep changes.');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // Load saved modifications initially
  loadSavedPortfolioData();



  // --- Canvas Particle Animation ---
  const canvas = document.getElementById('hero-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const mouse = { x: null, y: null, radius: 150 };

    function setSize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    }
    setSize();
    window.addEventListener('resize', setSize);

    // Track mouse pointer
    canvas.parentElement.addEventListener('mousemove', (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    canvas.parentElement.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.7;
        this.vy = (Math.random() - 0.5) * 0.7;
        this.radius = Math.random() * 2 + 1.5;
        this.color = Math.random() > 0.5 ? 'hsl(180, 100%, 48%)' : 'hsl(270, 95%, 65%)';
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Attract particles to mouse
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            this.x += (dx / dist) * force * 0.45;
            this.y += (dy / dist) * force * 0.45;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    let particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 16000));
    function init() {
      particles = [];
      particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 16000));
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    }
    init();

    window.addEventListener('resize', () => {
      const newCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 16000));
      if (Math.abs(particles.length - newCount) > 15) {
        init();
      }
    });

    function drawMesh() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            const alpha = ((110 - dist) / 110) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(drawMesh);
    }
    drawMesh();
  }


  // --- Navigation Toggle (Mobile Drawer) ---
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navList.classList.toggle('open');
      const isOpen = navList.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle?.classList.remove('active');
      navList?.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });


  // --- Header scroll effect ---
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    header?.classList.toggle('scrolled', currentScroll > 50);

    if (backToTop) {
      backToTop.classList.toggle('visible', currentScroll > 400);
    }
  }, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // --- Dynamic Year ---
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  // --- Text Typing Effect ---
  const typedTextEl = document.getElementById('typed-text');
  if (typedTextEl) {
    const words = ['ICT Systems', 'Web Applications', 'Database Designs', 'Network Solutions', 'Digital Experiences'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;

    function typeEffect() {
      const currentWord = words[wordIndex];

      if (isPaused) {
        setTimeout(typeEffect, 1500);
        isPaused = false;
        return;
      }

      if (!isDeleting) {
        typedTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          isPaused = true;
          isDeleting = true;
          setTimeout(typeEffect, 1800);
          return;
        }
        setTimeout(typeEffect, 70 + Math.random() * 50);
      } else {
        typedTextEl.textContent = currentWord.substring(0, charIndex);
        charIndex--;
        if (charIndex < 0) {
          isDeleting = false;
          charIndex = 0;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(typeEffect, 300);
          return;
        }
        setTimeout(typeEffect, 35 + Math.random() * 20);
      }
    }
    setTimeout(typeEffect, 1000);
  }


  // --- Intersection Observer for Scroll Reveals & Skill Fills ---
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Fill skill bars
        const skillFills = entry.target.querySelectorAll('.skill-fill');
        skillFills.forEach(fill => {
          const width = fill.dataset.width || 0;
          fill.style.width = width + '%';
        });

        // Trigger stat counters
        const statNumbers = entry.target.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
          animateCounter(stat);
        });

        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Bind reveal observers
  document.querySelectorAll('.section, .timeline-item').forEach(el => {
    observer.observe(el);
  });


  // --- Counter Increments (Stats) ---
  function animateCounter(el) {
    const target = parseInt(el.dataset.target) || 0;
    const duration = 1600;
    let current = 0;
    const startTime = performance.now();

    // Map suffixes based on element IDs
    let suffix = '';
    if (el.id === 'stat-num-1') suffix = 'rd';
    else if (el.id === 'stat-num-2') suffix = '+';
    else if (el.id === 'stat-num-3') suffix = '%';
    else if (el.id === 'stat-num-4') suffix = '+';

    function updateCounter(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // cubic ease out
      current = Math.floor(eased * target);
      el.textContent = current + suffix;

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(updateCounter);
  }


  // --- Active Link Scroll Highlight ---
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, { threshold: 0.25, rootMargin: '-20% 0px -25% 0px' });

  sections.forEach(section => navObserver.observe(section));


  // --- Project Filter System ---
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          card.offsetHeight; // trigger reflow
          card.style.animation = 'fadeUp 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards';
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });


  // --- Project Details Modal Logic ---
  function openDetailsModal(index) {
    if (!modal) return;
    const project = projectsData[index];
    if (!project) return;

    // Load data fields
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-date').textContent = project.date;
    document.getElementById('modal-description').textContent = project.description;

    const techList = document.getElementById('modal-tech-list');
    techList.innerHTML = '';
    project.tech.forEach(tech => {
      const span = document.createElement('span');
      span.textContent = tech;
      techList.appendChild(span);
    });

    const modalImg = modal.querySelector('.modal-img');
    modalImg.style.setProperty('--gradient', project.gradient);

    const liveLink = document.getElementById('modal-live-link');
    const githubLink = document.getElementById('modal-github-link');
    if (liveLink) liveLink.href = project.link;
    if (githubLink) githubLink.href = project.github;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
    modal.dataset.index = index;
  }

  function closeDetailsModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.project-view-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const index = parseInt(btn.dataset.project);
      openDetailsModal(index);
    });
  });

  modalClose?.addEventListener('click', closeDetailsModal);
  
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeDetailsModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal?.classList.contains('open')) {
        closeDetailsModal();
      }
      if (shareModal?.classList.contains('open')) {
        shareModal.classList.remove('open');
        shareModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      }
    }
  });


  // --- Contact Form Handling & Validation ---
  if (contactForm) {
    const submitBtn = contactForm.querySelector('.btn-submit');
    const btnText = submitBtn?.querySelector('.btn-text');
    const btnLoading = submitBtn?.querySelector('.btn-loading');
    const formSuccess = contactForm.querySelector('.form-success');

    contactForm.querySelectorAll('.form-input').forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
          validateField(input);
        }
      });
    });

    function validateField(input) {
      const errorEl = input.parentElement.querySelector('.form-error');
      if (!errorEl) return true;

      if (input.validity.valueMissing) {
        const label = input.previousElementSibling?.textContent || 'This field';
        errorEl.textContent = `${label} is required`;
        input.classList.add('error');
        return false;
      }

      if (input.validity.typeMismatch && input.type === 'email') {
        errorEl.textContent = 'Please enter a valid email address';
        input.classList.add('error');
        return false;
      }

      if (input.validity.tooShort) {
        errorEl.textContent = `Minimum ${input.minLength} characters required`;
        input.classList.add('error');
        return false;
      }

      errorEl.textContent = '';
      input.classList.remove('error');
      return true;
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      contactForm.querySelectorAll('.form-input').forEach(input => {
        if (!validateField(input)) isValid = false;
      });

      if (!isValid) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        if (btnText) btnText.hidden = true;
        if (btnLoading) btnLoading.hidden = false;
      }

      setTimeout(() => {
        contactForm.reset();
        if (formSuccess) {
          formSuccess.hidden = false;
          formSuccess.classList.add('visible');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          if (btnText) btnText.hidden = false;
          if (btnLoading) btnLoading.hidden = true;
        }
        setTimeout(() => {
          formSuccess?.classList.remove('visible');
          if (formSuccess) formSuccess.hidden = true;
        }, 5000);
      }, 1200);
    });
  }


  // --- Smooth Anchor Scrolling ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.getElementById(href.substring(1));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).scrollPaddingTop) || 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Accessibility Keyboard controls for project tabs ---
  filterBtns.forEach((btn, index) => {
    btn.addEventListener('keydown', (e) => {
      const siblings = Array.from(btn.parentElement.querySelectorAll('.filter-btn'));
      const currentIndex = siblings.indexOf(btn);

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = siblings[(currentIndex + 1) % siblings.length];
        next.focus();
        next.click();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = siblings[(currentIndex - 1 + siblings.length) % siblings.length];
        prev.focus();
        prev.click();
      }
    });
  });

});
