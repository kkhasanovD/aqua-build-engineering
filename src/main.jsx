import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Building2,
  ChevronRight,
  CircuitBoard,
  Droplets,
  HardHat,
  Landmark,
  Menu,
  Moon,
  Ruler,
  ShieldCheck,
  Sun,
  Waves,
  X,
} from 'lucide-react';
import {
  Counter,
  CTA,
  LanguageProvider,
  ProjectCard,
  Reveal,
  TestimonialProof,
  WorldMap,
  languages,
  setRoute,
  useContent,
  useI18n,
} from './shared.jsx';
import './styles.css';

const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Technologies = lazy(() => import('./pages/Technologies.jsx'));
const DamSafety = lazy(() => import('./pages/DamSafety.jsx'));
const Sustainability = lazy(() => import('./pages/Sustainability.jsx'));
const News = lazy(() => import('./pages/News.jsx'));
const Careers = lazy(() => import('./pages/Careers.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

const pages = {
  home: null,
  about: About,
  services: Services,
  projects: Projects,
  technologies: Technologies,
  safety: DamSafety,
  sustainability: Sustainability,
  news: News,
  careers: Careers,
  contact: Contact,
};

const nav = ['home', 'about', 'services', 'projects', 'technologies', 'safety', 'sustainability', 'news', 'careers', 'contact'];
const serviceIcons = [Waves, Building2, Landmark, HardHat];

function useRoute() {
  const [route, setCurrent] = useState(() => window.location.hash.replace('#', '') || 'home');
  useEffect(() => {
    const onHash = () => setCurrent(window.location.hash.replace('#', '') || 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return pages[route] === undefined ? 'home' : route;
}

function Shell() {
  const route = useRoute();
  const [dark, setDark] = useState(() => localStorage.getItem('aquabuild-theme') !== 'light');
  const [menu, setMenu] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  const Page = pages[route];

  useEffect(() => {
    document.documentElement.classList.toggle('light', !dark);
    localStorage.setItem('aquabuild-theme', dark ? 'dark' : 'light');
  }, [dark]);

  useEffect(() => {
    document.body.style.overflow = menu ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menu]);

  useEffect(() => {
    let ctx;
    let active = true;
    import('gsap').then(({ gsap }) => {
      if (!active) return;
      ctx = gsap.context(() => {
        gsap.fromTo('.site-header', { y: -18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' });
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const heroVideo = document.querySelector('.hero-video');
          const videoProgress = document.querySelector('.video-progress span');
          if (heroVideo) {
            gsap.to(heroVideo, { scale: 1.035, duration: 20, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          }
          if (videoProgress) {
            gsap.to(videoProgress, { width: '100%', duration: 7, repeat: -1, ease: 'power1.inOut' });
          }
        }
      });
    });
    return () => {
      active = false;
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="grain" />
      <Header dark={dark} setDark={setDark} route={route} menu={menu} setMenu={setMenu} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<LoadingState />}>{Page ? <Page /> : <Home />}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

function Header({ dark, setDark, route, menu, setMenu }) {
  const { lang, setLang, t } = useI18n();
  return (
    <>
      <header className="site-header">
        <button className="brand" onClick={() => setRoute('home')} aria-label={`${t.company} home`}>
          <span className="brand-mark"><Droplets size={20} /></span>
          <span><strong>{t.company}</strong><small>{t.tagline}</small></span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((id) => (
            <button key={id} className={route === id ? 'active' : ''} onClick={() => setRoute(id)}>
              {t.nav[id]}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <div className="language-switcher" aria-label="Language switcher">
            {languages.map(([id, label]) => (
              <button key={id} className={lang === id ? 'active' : ''} onClick={() => setLang(id)}>{label}</button>
            ))}
          </div>
          <button className="icon-button" onClick={() => setDark(!dark)} aria-label="Toggle color mode">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="nav-cta magnetic" onClick={() => setRoute('contact')}>{t.actions.request}</button>
          <button className="icon-button mobile-menu" onClick={() => setMenu(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.div
            className="mobile-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.aside
              className="mobile-panel-card"
              initial={{ y: 22, scale: 0.98, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 16, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile navigation"
            >
              <div className="mobile-panel-top">
                <button className="brand" onClick={() => { setRoute('home'); setMenu(false); }} aria-label={`${t.company} home`}>
                  <span className="brand-mark"><Droplets size={20} /></span>
                  <span><strong>{t.company}</strong><small>{t.tagline}</small></span>
                </button>
                <button className="icon-button close" onClick={() => setMenu(false)} aria-label="Close menu"><X size={20} /></button>
              </div>
              <nav className="mobile-nav" aria-label="Mobile navigation links">
                {nav.map((id) => (
                  <button
                    key={id}
                    className={route === id ? 'active' : ''}
                    onClick={() => { setRoute(id); setMenu(false); }}
                  >
                    <span>{t.nav[id]}</span>
                    <ChevronRight size={18} />
                  </button>
                ))}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function LoadingState() {
  return (
    <section className="page loading-page">
      <div className="skeleton wide" />
      <div className="skeleton row" />
      <div className="skeleton grid" />
    </section>
  );
}

function WaterModel() {
  const mountRef = useRef(null);

  useEffect(() => {
    let frame;
    let renderer;
    let scene;
    let resize;
    let observer;
    let inView = true;
    let lastRender = 0;
    let disposed = false;
    let idleHandle;
    const el = mountRef.current;
    if (!el) return undefined;
    const startThree = () => {
      import('three').then((THREE) => {
      if (disposed || !mountRef.current) return;
      scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 100);
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.35));
      el.appendChild(renderer.domElement);
      const model = new THREE.Group();
      const concrete = new THREE.MeshStandardMaterial({ color: 0xd7e0e4, metalness: 0.2, roughness: 0.42 });
      const darkConcrete = new THREE.MeshStandardMaterial({ color: 0x7b8b94, metalness: 0.12, roughness: 0.58 });
      const shadowConcrete = new THREE.MeshStandardMaterial({ color: 0x4e626e, metalness: 0.1, roughness: 0.68 });
      const blueMetal = new THREE.MeshStandardMaterial({ color: 0x1598da, metalness: 0.26, roughness: 0.28 });
      const gateBlue = new THREE.MeshStandardMaterial({ color: 0x49c9f5, emissive: 0x06435b, emissiveIntensity: 0.25, metalness: 0.08, roughness: 0.2, transparent: true, opacity: 0.82 });

      const waterCanvas = document.createElement('canvas');
      waterCanvas.width = 96;
      waterCanvas.height = 256;
      const ctx = waterCanvas.getContext('2d');
      const gradient = ctx.createLinearGradient(0, 0, 0, 256);
      gradient.addColorStop(0, 'rgba(126, 220, 255, .98)');
      gradient.addColorStop(0.24, 'rgba(0, 172, 238, .98)');
      gradient.addColorStop(0.68, 'rgba(0, 94, 196, .96)');
      gradient.addColorStop(1, 'rgba(37, 184, 245, .84)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 96, 256);
      ctx.strokeStyle = 'rgba(220,248,255,.48)';
      ctx.lineWidth = 3.5;
      [18, 42, 66, 84].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.bezierCurveTo(x + 12, 58, x - 14, 158, x + 7, 256);
        ctx.stroke();
      });
      const waterTexture = new THREE.CanvasTexture(waterCanvas);
      waterTexture.wrapS = THREE.RepeatWrapping;
      waterTexture.wrapT = THREE.RepeatWrapping;
      waterTexture.repeat.set(1, 1.18);
      const waterSheet = new THREE.MeshBasicMaterial({ map: waterTexture, transparent: true, opacity: 0.98, side: THREE.DoubleSide });

      const makeWaterChute = () => {
        const width = 0.56;
        const height = 1.62;
        const geometry = new THREE.PlaneGeometry(width, height, 14, 28);
        const position = geometry.attributes.position;
        for (let i = 0; i < position.count; i += 1) {
          const x = position.getX(i);
          const y = position.getY(i);
          const t = (height / 2 - y) / height;
          const curve = Math.pow(Math.max(t, 0), 1.38);
          position.setX(i, x + Math.sin(t * Math.PI) * 0.025);
          position.setZ(i, 0.06 + curve * 0.8);
        }
        position.needsUpdate = true;
        geometry.computeVertexNormals();
        return geometry;
      };

      const reservoir = new THREE.Mesh(new THREE.BoxGeometry(4.35, 0.38, 0.82), new THREE.MeshBasicMaterial({ color: 0x0aa7dd, transparent: true, opacity: 0.46 }));
      reservoir.position.set(0, 0.48, -0.42);
      model.add(reservoir);

      const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.24, 1.16, 0.32), concrete);
      backWall.position.set(0, 0.16, -0.03);
      model.add(backWall);

      const deck = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.18, 0.72), darkConcrete);
      deck.position.set(0, 0.86, 0.08);
      model.add(deck);

      const railMat = new THREE.MeshStandardMaterial({ color: 0xc8f1ff, metalness: 0.46, roughness: 0.24 });
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(4.62, 0.035, 0.06), railMat);
      topRail.position.set(0, 1.04, 0.44);
      model.add(topRail);
      for (let i = 0; i < 15; i += 1) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.22, 0.035), railMat);
        post.position.set(-2.15 + i * 0.31, 0.94, 0.44);
        model.add(post);
      }

      const flows = [];
      [-1.35, -0.45, 0.45, 1.35].forEach((x, index) => {
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.42, 0.48), shadowConcrete);
        pier.position.set(x + 0.42, 0.02, 0.18);
        model.add(pier);

        const gate = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.43, 0.045), gateBlue);
        gate.position.set(x, 0.42, 0.18);
        model.add(gate);

        const lip = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.055, 0.12), blueMetal);
        lip.position.set(x, 0.17, 0.29);
        model.add(lip);

        const flow = new THREE.Mesh(makeWaterChute(), waterSheet.clone());
        flow.position.set(x, -0.59, 0.31);
        flow.material.opacity = 0.92 + index * 0.01;
        model.add(flow);
        flows.push(flow);

        const foam = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.035, 0.5), new THREE.MeshBasicMaterial({ color: 0x79ddff, transparent: true, opacity: 0.58 }));
        foam.position.set(x, -1.4, 0.98);
        model.add(foam);
      });

      [-2.15, 2.15].forEach((x) => {
        const side = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.78, 0.64), concrete);
        side.position.set(x, -0.28, 0.21);
        model.add(side);

        const stair = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.38, 0.08), shadowConcrete);
        stair.position.set(x * 0.96, -0.34, 0.68);
        model.add(stair);

        for (let i = 0; i < 7; i += 1) {
          const step = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.018, 0.16), darkConcrete);
          step.position.set(x * 0.96, 0.18 - i * 0.17, 0.76 + i * 0.015);
          model.add(step);
        }
      });

      [-1.32, 0, 1.32].forEach((x) => {
        const room = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.27, 0.42), concrete);
        room.position.set(x, 1.17, 0.12);
        const roof = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 0.5), blueMetal);
        roof.position.set(x, 1.37, 0.12);
        model.add(room, roof);
      });

      const basin = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.12, 1.02), new THREE.MeshBasicMaterial({ color: 0x008eea, transparent: true, opacity: 0.58 }));
      basin.position.set(0, -1.47, 0.82);
      model.add(basin);

      model.rotation.x = -0.14;
      model.rotation.y = 0;
      scene.add(model);
      const grid = new THREE.GridHelper(5, 18, 0x5c7f95, 0x27475a);
      grid.position.y = -1.18;
      scene.add(grid);
      scene.add(new THREE.AmbientLight(0xffffff, 1.45));
      const light = new THREE.PointLight(0x88d3f2, 30, 8);
      light.position.set(2.5, 2.2, 2.5);
      scene.add(light);
      const fillLight = new THREE.DirectionalLight(0xffffff, 1.6);
      fillLight.position.set(-2, 2, 4);
      scene.add(fillLight);
      camera.position.set(0, 0.1, 4.75);
      const animate = () => {
        frame = requestAnimationFrame(animate);
        if (!inView) return;
        const now = performance.now();
        if (now - lastRender < 33) return;
        lastRender = now;
        const time = Date.now() * 0.001;
        flows.forEach((flow, index) => {
          flow.material.opacity = 0.94 + Math.sin(time * 2.2 + index) * 0.04;
          flow.position.y = -0.59 + Math.sin(time * 1.8 + index) * 0.014;
        });
        waterTexture.offset.y += 0.008;
        model.rotation.y = Math.sin(time * 0.24) * 0.16;
        renderer.render(scene, camera);
      };
      observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
      }, { threshold: 0.08 });
      observer.observe(el);
      animate();
      resize = () => {
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(el.clientWidth, el.clientHeight);
      };
      window.addEventListener('resize', resize);
    });
    };
    if ('requestIdleCallback' in window) {
      idleHandle = window.requestIdleCallback(startThree, { timeout: 900 });
    } else {
      idleHandle = window.setTimeout(startThree, 220);
    }
    return () => {
      disposed = true;
      if ('cancelIdleCallback' in window && typeof idleHandle === 'number') {
        window.cancelIdleCallback(idleHandle);
      } else if (idleHandle) {
        window.clearTimeout(idleHandle);
      }
      cancelAnimationFrame(frame);
      if (resize) window.removeEventListener('resize', resize);
      if (observer) observer.disconnect();
      if (renderer && scene) {
        scene.traverse((object) => {
          if (object.geometry) object.geometry.dispose();
          if (object.material) {
            const materials = Array.isArray(object.material) ? object.material : [object.material];
            materials.forEach((material) => {
              if (material.map) material.map.dispose();
              material.dispose();
            });
          }
        });
        renderer.dispose();
        if (renderer.domElement && el.contains(renderer.domElement)) el.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="water-model" aria-label="3D infrastructure model" />;
}

function Home() {
  const { t, stats, services, projects } = useContent();
  return (
    <>
      <section className="hero">
        <img
          className="hero-video"
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=80"
          alt=""
          loading="eager"
          aria-hidden="true"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <Reveal className="hero-copy">
            <span className="eyebrow">{t.hero.eyebrow}</span>
            <h1>{t.hero.title}</h1>
            <p>{t.hero.text}</p>
            <div className="hero-actions">
              <button className="primary magnetic" onClick={() => setRoute('projects')}>{t.actions.projects} <ArrowRight size={18} /></button>
              <button className="secondary magnetic" onClick={() => setRoute('services')}>{t.actions.services}</button>
            </div>
          </Reveal>
          <Reveal className="hero-instrument">
            <WaterModel />
            <div className="instrument-caption">
              <Activity size={18} />
              <span>{t.hero.caption}</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="stats-band">
        {stats.map(([value, label]) => <Counter key={label} value={value} label={label} />)}
      </section>

      <section className="section split-achievements">
        <Reveal>
          <span className="eyebrow">{t.company}</span>
          <h2>{t.achievementsTitle}</h2>
          <p>{t.achievementsText}</p>
        </Reveal>
        <Reveal className="achievement-list">
          {t.achievements.map((item) => (
            <motion.button whileHover={{ x: 8 }} key={item} onClick={() => setRoute('services')}>
              <ChevronRight size={18} /><span>{item}</span>
            </motion.button>
          ))}
        </Reveal>
      </section>

      <section className="section map-section">
        <Reveal>
          <span className="eyebrow">{t.globalWork}</span>
          <h2>{t.mapTitle}</h2>
        </Reveal>
        <Reveal><WorldMap /></Reveal>
      </section>

      <section className="section video-story">
        <Reveal className="video-copy">
          <span className="eyebrow">{t.video.eyebrow}</span>
          <h2>{t.video.title}</h2>
          <p>{t.video.text}</p>
          <button className="secondary magnetic" onClick={() => setRoute('contact')}>{t.actions.request}</button>
        </Reveal>
        <Reveal className="cinema-card">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80"
            alt=""
            loading="lazy"
            aria-hidden="true"
          />
          <div className="cinema-overlay">
            <span>{t.video.badge}</span>
            <div className="video-progress"><span /></div>
          </div>
        </Reveal>
      </section>

      <section className="section services-preview">
        <Reveal className="section-heading">
          <span className="eyebrow">{t.servicesTitle}</span>
          <h2>{t.servicesSubtitle}</h2>
        </Reveal>
        <div className="service-grid">
          {services.map(([title, text], index) => {
            const Icon = serviceIcons[index] || Ruler;
            return (
              <Reveal className={`service-card service-${index}`} key={title}>
                <Icon size={26} />
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="section featured-projects">
        <Reveal className="section-heading">
          <span className="eyebrow">{t.featured}</span>
          <h2>{t.featuredTitle}</h2>
        </Reveal>
        <div className="project-strip">
          {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
        </div>
      </section>

      <section className="section partners">
        <span>{t.partners}</span>
        {['UzWater Design', 'Tashkent City Group', 'ArenaBuild Consortium', 'HydroConsult Europe', 'Urban Works Studio'].map((p) => <strong key={p}>{p}</strong>)}
      </section>

      <TestimonialProof />
      <CTA />
    </>
  );
}

function Footer() {
  const { t } = useI18n();
  const groups = [
    [t.footerGroups[0], ['about', 'projects', 'careers']],
    [t.footerGroups[1], ['services', 'technologies', 'safety', 'sustainability']],
    [t.footerGroups[2], ['news', 'contact']],
  ];

  return (
    <footer className="footer">
      <div className="footer-lead">
        <div className="brand footer-brand"><span className="brand-mark"><Droplets size={18} /></span><span><strong>{t.company}</strong><small>{t.tagline}</small></span></div>
        <p>{t.footerText}</p>
        <button className="primary magnetic" onClick={() => setRoute('contact')}>{t.actions.request} <ArrowRight size={17} /></button>
      </div>
      {groups.map(([title, ids]) => (
        <div className="footer-links" key={title}>
          <strong>{title}</strong>
          {ids.map((id) => <button key={id} onClick={() => setRoute(id)}>{t.nav[id]}</button>)}
        </div>
      ))}
      <div className="footer-contact">
        <strong>{t.offices}</strong>
        <a href="mailto:projects@aquabuild.engineering">projects@aquabuild.engineering</a>
        <a href="tel:+998712047733">+998 71 204 77 33</a>
        <span>LinkedIn - YouTube - Instagram</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  );
}

const rootElement = document.getElementById('root');
const root = window.__aquabuildRoot ?? createRoot(rootElement);
window.__aquabuildRoot = root;
root.render(<App />);
