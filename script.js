/* =============================================
   ORION — script.js
   Features:
   - i18n (EN / FR / ES)
   - Auth (login / signup) — localStorage
   - Service request modal
   - Contact message form
   - Scroll effects
   - Mobile menu
   ============================================= */

/* ─── TRANSLATIONS ─────────────────────────── */
const i18n = {
  en: {
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.login": "Login",
    "nav.signup": "Sign Up",

    "hero.badge": "Digital Studio",
    "hero.title1": "Ideas into",
    "hero.title2": "Digital Experiences",
    "hero.sub": "We build fast, elegant websites designed to convert. Every project crafted with precision — minimalist design meets modern technology.",
    "hero.cta1": "Start a Project",
    "hero.cta2": "Our Services",

    "stats.projects": "Projects Delivered",
    "stats.custom": "Custom Design",
    "stats.delivery": "Fast Delivery",
    "stats.support": "Support",

    "services.tag": "What We Do",
    "services.title": "Our Services",
    "services.sub": "Precision-crafted digital solutions for forward-thinking brands.",
    "services.s1.title": "Web Design",
    "services.s1.desc": "Pixel-perfect interfaces that captivate and convert. Minimalist aesthetics with maximum impact.",
    "services.s2.title": "Development",
    "services.s2.desc": "Fast, scalable, modern code. We build with the latest technologies for performance-first results.",
    "services.s3.title": "Brand Identity",
    "services.s3.desc": "From logo to full visual system. We shape identities that leave a lasting impression.",
    "services.s4.title": "E-Commerce",
    "services.s4.desc": "Stores that sell. Optimized flows, smooth UX and conversion-driven design to grow your revenue.",
    "services.request": "Request Service",

    "about.tag": "Our Story",
    "about.title": "Crafted with Precision",
    "about.p1": "Orion turns your ideas into unique digital experiences. We believe every brand deserves a presence that is as powerful as it is beautiful.",
    "about.p2": "We combine minimalist design with modern technologies to deliver websites that don't just look good — they perform. Fast load times, clean code, and elegant interfaces that convert visitors into clients.",
    "about.cta": "Work With Us",

    "contact.tag": "Get In Touch",
    "contact.title": "Send a Message",
    "contact.sub": "Have a project in mind? Drop us a message and we'll get back to you.",
    "contact.name": "Your Name",
    "contact.email": "Email",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.note": "Your message will be sent privately to the Orion team.",
    "contact.orreach": "Or reach us directly:",

    "footer.tagline": "Digital Experiences, Refined.",
    "footer.copy": "© 2025 Orion. All rights reserved.",

    "modal.request.title": "Start Your Project",
    "modal.request.sub": "Choose how you'd like to reach us:",
    "modal.request.ig": "Message on Instagram",
    "modal.request.tt": "Message on TikTok",

    "modal.login.title": "Welcome Back",
    "modal.login.email": "Email",
    "modal.login.password": "Password",
    "modal.login.btn": "Log In",
    "modal.login.noAccount": "No account?",
    "modal.login.createOne": "Create one",

    "modal.signup.title": "Create Account",
    "modal.signup.name": "Full Name",
    "modal.signup.email": "Email",
    "modal.signup.password": "Password",
    "modal.signup.btn": "Create Account",
    "modal.signup.haveAccount": "Already have an account?",
    "modal.signup.signIn": "Sign in",

    "toast.msgSent": "Message sent! We'll get back to you soon.",
    "toast.loggedIn": "Welcome back!",
    "toast.accountCreated": "Account created! Welcome to Orion.",
    "toast.fillFields": "Please fill in all fields.",
    "toast.invalidEmail": "Please enter a valid email.",
    "toast.wrongPass": "Incorrect email or password.",
    "toast.emailExists": "This email is already registered.",
  },

  fr: {
    "nav.home": "Accueil",
    "nav.services": "Services",
    "nav.about": "À Propos",
    "nav.contact": "Contact",
    "nav.login": "Connexion",
    "nav.signup": "S'inscrire",

    "hero.badge": "Studio Digital",
    "hero.title1": "Des idées en",
    "hero.title2": "Expériences Digitales",
    "hero.sub": "Nous créons des sites rapides et élégants, conçus pour convertir. Chaque projet est réalisé avec précision — design minimaliste et technologie moderne.",
    "hero.cta1": "Démarrer un Projet",
    "hero.cta2": "Nos Services",

    "stats.projects": "Projets Livrés",
    "stats.custom": "Design Sur Mesure",
    "stats.delivery": "Livraison Rapide",
    "stats.support": "Assistance",

    "services.tag": "Ce Que Nous Faisons",
    "services.title": "Nos Services",
    "services.sub": "Des solutions digitales de précision pour des marques visionnaires.",
    "services.s1.title": "Design Web",
    "services.s1.desc": "Des interfaces parfaites qui captivent et convertissent. Esthétique minimaliste, impact maximal.",
    "services.s2.title": "Développement",
    "services.s2.desc": "Un code rapide, évolutif et moderne. Nous construisons avec les dernières technologies pour des résultats optimaux.",
    "services.s3.title": "Identité de Marque",
    "services.s3.desc": "Du logo au système visuel complet. Nous créons des identités qui marquent les esprits.",
    "services.s4.title": "E-Commerce",
    "services.s4.desc": "Des boutiques qui vendent. Parcours optimisés, UX fluide et design orienté conversion.",
    "services.request": "Demander ce Service",

    "about.tag": "Notre Histoire",
    "about.title": "Créé avec Précision",
    "about.p1": "Orion transforme vos idées en expériences digitales uniques. Nous croyons que chaque marque mérite une présence aussi puissante que belle.",
    "about.p2": "Nous associons design minimaliste et technologies modernes pour livrer des sites qui ne sont pas que beaux — ils performent. Temps de chargement rapide, code propre et interfaces élégantes.",
    "about.cta": "Travailler Avec Nous",

    "contact.tag": "Nous Contacter",
    "contact.title": "Envoyer un Message",
    "contact.sub": "Un projet en tête ? Écrivez-nous et nous vous répondrons rapidement.",
    "contact.name": "Votre Nom",
    "contact.email": "E-mail",
    "contact.subject": "Objet",
    "contact.message": "Message",
    "contact.send": "Envoyer",
    "contact.note": "Votre message sera envoyé en privé à l'équipe Orion.",
    "contact.orreach": "Ou contactez-nous directement :",

    "footer.tagline": "Expériences Digitales, Raffinées.",
    "footer.copy": "© 2025 Orion. Tous droits réservés.",

    "modal.request.title": "Démarrer Votre Projet",
    "modal.request.sub": "Choisissez comment nous contacter :",
    "modal.request.ig": "Message sur Instagram",
    "modal.request.tt": "Message sur TikTok",

    "modal.login.title": "Bon Retour",
    "modal.login.email": "E-mail",
    "modal.login.password": "Mot de passe",
    "modal.login.btn": "Se Connecter",
    "modal.login.noAccount": "Pas de compte ?",
    "modal.login.createOne": "En créer un",

    "modal.signup.title": "Créer un Compte",
    "modal.signup.name": "Nom Complet",
    "modal.signup.email": "E-mail",
    "modal.signup.password": "Mot de passe",
    "modal.signup.btn": "Créer le Compte",
    "modal.signup.haveAccount": "Déjà un compte ?",
    "modal.signup.signIn": "Se connecter",

    "toast.msgSent": "Message envoyé ! Nous vous répondrons bientôt.",
    "toast.loggedIn": "Bon retour !",
    "toast.accountCreated": "Compte créé ! Bienvenue chez Orion.",
    "toast.fillFields": "Veuillez remplir tous les champs.",
    "toast.invalidEmail": "Veuillez entrer un e-mail valide.",
    "toast.wrongPass": "E-mail ou mot de passe incorrect.",
    "toast.emailExists": "Cet e-mail est déjà enregistré.",
  },

  es: {
    "nav.home": "Inicio",
    "nav.services": "Servicios",
    "nav.about": "Nosotros",
    "nav.contact": "Contacto",
    "nav.login": "Iniciar Sesión",
    "nav.signup": "Registrarse",

    "hero.badge": "Estudio Digital",
    "hero.title1": "Ideas en",
    "hero.title2": "Experiencias Digitales",
    "hero.sub": "Creamos sitios web rápidos y elegantes diseñados para convertir. Cada proyecto elaborado con precisión — diseño minimalista con tecnología moderna.",
    "hero.cta1": "Iniciar Proyecto",
    "hero.cta2": "Nuestros Servicios",

    "stats.projects": "Proyectos Entregados",
    "stats.custom": "Diseño Personalizado",
    "stats.delivery": "Entrega Rápida",
    "stats.support": "Soporte",

    "services.tag": "Lo Que Hacemos",
    "services.title": "Nuestros Servicios",
    "services.sub": "Soluciones digitales de precisión para marcas visionarias.",
    "services.s1.title": "Diseño Web",
    "services.s1.desc": "Interfaces perfectas que cautivan y convierten. Estética minimalista con impacto máximo.",
    "services.s2.title": "Desarrollo",
    "services.s2.desc": "Código rápido, escalable y moderno. Construimos con las últimas tecnologías para resultados óptimos.",
    "services.s3.title": "Identidad de Marca",
    "services.s3.desc": "Del logo al sistema visual completo. Creamos identidades que dejan una impresión duradera.",
    "services.s4.title": "E-Commerce",
    "services.s4.desc": "Tiendas que venden. Flujos optimizados, UX fluida y diseño orientado a la conversión.",
    "services.request": "Solicitar Servicio",

    "about.tag": "Nuestra Historia",
    "about.title": "Creado con Precisión",
    "about.p1": "Orion convierte tus ideas en experiencias digitales únicas. Creemos que cada marca merece una presencia tan poderosa como hermosa.",
    "about.p2": "Combinamos diseño minimalista con tecnologías modernas para entregar sitios que no solo se ven bien — también funcionan. Tiempos de carga rápidos, código limpio e interfaces elegantes.",
    "about.cta": "Trabajar Con Nosotros",

    "contact.tag": "Contáctanos",
    "contact.title": "Enviar un Mensaje",
    "contact.sub": "¿Tienes un proyecto en mente? Escríbenos y te responderemos pronto.",
    "contact.name": "Tu Nombre",
    "contact.email": "Correo",
    "contact.subject": "Asunto",
    "contact.message": "Mensaje",
    "contact.send": "Enviar Mensaje",
    "contact.note": "Tu mensaje se enviará de forma privada al equipo de Orion.",
    "contact.orreach": "O contáctanos directamente:",

    "footer.tagline": "Experiencias Digitales, Refinadas.",
    "footer.copy": "© 2025 Orion. Todos los derechos reservados.",

    "modal.request.title": "Iniciar tu Proyecto",
    "modal.request.sub": "Elige cómo contactarnos:",
    "modal.request.ig": "Mensaje en Instagram",
    "modal.request.tt": "Mensaje en TikTok",

    "modal.login.title": "Bienvenido de Nuevo",
    "modal.login.email": "Correo",
    "modal.login.password": "Contraseña",
    "modal.login.btn": "Iniciar Sesión",
    "modal.login.noAccount": "¿Sin cuenta?",
    "modal.login.createOne": "Créala aquí",

    "modal.signup.title": "Crear Cuenta",
    "modal.signup.name": "Nombre Completo",
    "modal.signup.email": "Correo",
    "modal.signup.password": "Contraseña",
    "modal.signup.btn": "Crear Cuenta",
    "modal.signup.haveAccount": "¿Ya tienes cuenta?",
    "modal.signup.signIn": "Inicia sesión",

    "toast.msgSent": "¡Mensaje enviado! Te responderemos pronto.",
    "toast.loggedIn": "¡Bienvenido de nuevo!",
    "toast.accountCreated": "¡Cuenta creada! Bienvenido a Orion.",
    "toast.fillFields": "Por favor, rellena todos los campos.",
    "toast.invalidEmail": "Por favor, introduce un correo válido.",
    "toast.wrongPass": "Correo o contraseña incorrectos.",
    "toast.emailExists": "Este correo ya está registrado.",
  }
};

/* ─── STATE ─────────────────────────────────── */
let currentLang = localStorage.getItem('orion_lang') || 'en';

/* ─── HELPERS ───────────────────────────────── */
function t(key) {
  return i18n[currentLang][key] || i18n.en[key] || key;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
}

function showToast(msgKey) {
  const toast = document.getElementById('toast');
  toast.textContent = typeof msgKey === 'string' && msgKey.includes('.') ? t(msgKey) : msgKey;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ─── AUTH (localStorage) ───────────────────── */
function getUsers() {
  return JSON.parse(localStorage.getItem('orion_users') || '[]');
}
function saveUsers(users) {
  localStorage.setItem('orion_users', JSON.stringify(users));
}

function handleLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPass').value;
  if (!email || !pass) { showToast('toast.fillFields'); return; }
  if (!isValidEmail(email)) { showToast('toast.invalidEmail'); return; }
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === pass);
  if (!user) { showToast('toast.wrongPass'); return; }
  localStorage.setItem('orion_session', JSON.stringify(user));
  closeModal('loginModal');
  showToast('toast.loggedIn');
}

function handleSignup() {
  const name  = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const pass  = document.getElementById('signupPass').value;
  if (!name || !email || !pass) { showToast('toast.fillFields'); return; }
  if (!isValidEmail(email)) { showToast('toast.invalidEmail'); return; }
  const users = getUsers();
  if (users.find(u => u.email === email)) { showToast('toast.emailExists'); return; }
  users.push({ name, email, password: pass });
  saveUsers(users);
  localStorage.setItem('orion_session', JSON.stringify({ name, email }));
  closeModal('signupModal');
  showToast('toast.accountCreated');
}

/* ─── CONTACT FORM ──────────────────────────── */
function handleSendMsg() {
  const name    = document.getElementById('msgName').value.trim();
  const email   = document.getElementById('msgEmail').value.trim();
  const subject = document.getElementById('msgSubject').value.trim();
  const body    = document.getElementById('msgBody').value.trim();
  if (!name || !email || !subject || !body) { showToast('toast.fillFields'); return; }
  if (!isValidEmail(email)) { showToast('toast.invalidEmail'); return; }

  // Store message locally & open Instagram DM
  const msgs = JSON.parse(localStorage.getItem('orion_messages') || '[]');
  msgs.push({ name, email, subject, body, date: new Date().toISOString() });
  localStorage.setItem('orion_messages', JSON.stringify(msgs));

  // Clear form
  ['msgName','msgEmail','msgSubject','msgBody'].forEach(id => {
    document.getElementById(id).value = '';
  });

  showToast('toast.msgSent');
  // Redirect to Instagram for direct contact
  setTimeout(() => {
    window.open('https://www.instagram.com/orio_nstyle/', '_blank');
  }, 1200);
}

/* ─── LANG SWITCHER ─────────────────────────── */
function setupLangSwitcher() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentLang = btn.getAttribute('data-lang');
      localStorage.setItem('orion_lang', currentLang);
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll(`.lang-btn[data-lang="${currentLang}"]`).forEach(b => b.classList.add('active'));
      applyTranslations();
    });
  });
  // Set active state on load
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll(`.lang-btn[data-lang="${currentLang}"]`).forEach(b => b.classList.add('active'));
}

/* ─── NAVBAR SCROLL ─────────────────────────── */
function setupNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(10,10,10,0.97)';
    } else {
      nav.style.background = 'rgba(10,10,10,0.85)';
    }
  });
}

/* ─── MOBILE MENU ───────────────────────────── */
function setupMobileMenu() {
  const menu = document.getElementById('mobileMenu');
  document.getElementById('hamburger').addEventListener('click', () => {
    menu.style.display = 'flex';
    setTimeout(() => menu.classList.add('open'), 10);
  });
  document.getElementById('closeMenu').addEventListener('click', () => {
    menu.classList.remove('open');
    setTimeout(() => menu.style.display = 'none', 300);
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      setTimeout(() => menu.style.display = 'none', 300);
    });
  });
}

/* ─── SERVICE CARD ANIMATIONS ───────────────── */
function setupCardAnimations() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach((card, i) => {
    card.style.setProperty('--delay', i);
  });

  // Intersection Observer for scroll reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.service-card, .stat, .about-inner').forEach(el => {
    observer.observe(el);
  });
}

/* ─── INIT ──────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations();
  setupLangSwitcher();
  setupNavScroll();
  setupMobileMenu();
  setupCardAnimations();

  // Modals — open
  document.getElementById('openLogin').addEventListener('click',  () => openModal('loginModal'));
  document.getElementById('openSignup').addEventListener('click', () => openModal('signupModal'));
  document.getElementById('mobileLogin')?.addEventListener('click',  () => { closeModal('mobileMenu'); openModal('loginModal'); });
  document.getElementById('mobileSignup')?.addEventListener('click', () => { closeModal('mobileMenu'); openModal('signupModal'); });

  // Service request triggers
  ['heroRequest','reqDesign','reqDev','reqBrand','reqEcom','aboutCta'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', () => openModal('serviceModal'));
  });

  // Modals — close
  document.getElementById('closeServiceModal').addEventListener('click', () => closeModal('serviceModal'));
  document.getElementById('closeLoginModal').addEventListener('click',   () => closeModal('loginModal'));
  document.getElementById('closeSignupModal').addEventListener('click',  () => closeModal('signupModal'));

  // Close on overlay click
  ['serviceModal','loginModal','signupModal'].forEach(id => {
    document.getElementById(id).addEventListener('click', (e) => {
      if (e.target === document.getElementById(id)) closeModal(id);
    });
  });

  // Switch modals
  document.getElementById('switchToSignup').addEventListener('click', () => { closeModal('loginModal'); openModal('signupModal'); });
  document.getElementById('switchToLogin').addEventListener('click',  () => { closeModal('signupModal'); openModal('loginModal'); });

  // Auth actions
  document.getElementById('doLogin').addEventListener('click',  handleLogin);
  document.getElementById('doSignup').addEventListener('click', handleSignup);

  // Contact form
  document.getElementById('sendMsg').addEventListener('click', handleSendMsg);

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });
});