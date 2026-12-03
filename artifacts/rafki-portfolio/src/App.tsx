import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  ArrowDownRight,
  ArrowUp,
  Award,
  BarChart3,
  BrainCircuit,
  Check,
  ChevronRight,
  CircleDot,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Linkedin,
  Mail,
  Menu,
  Monitor,
  MoveUpRight,
  Network,
  Palette,
  Send,
  X,
} from 'lucide-react';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';
import NotFound from '@/pages/not-found';
import profilePhoto from '@assets/WhatsApp_Image_2026-07-23_at_08.19.10_1788186764201.jpeg';
import designPortfolioImage from '@assets/Slide_16_9_-_1_1788193988173.png';

const queryClient = new QueryClient();

type Project = {
  id: string;
  title: string;
  category: string;
  filters: string[];
  description: string;
  technologies: string[];
  detail: string;
  art: string;
  featured?: boolean;
  view?: string;
  outcomes?: string[];
  repository?: string;
  link?: string;
  linkLabel?: string;
};

const experiences = [
  { date: 'June 2025 — July 2026', role: 'Deep Learning Research Member', org: 'ISys Research Group (ISysRG) / AIMed Center of Excellence', points: ['Medical Imaging', 'VSD classification', 'YOLOv8', 'Deep Learning', 'Echocardiography', 'Image preprocessing', 'Data augmentation', 'Model training and evaluation'] },
  { date: 'January 2025 — December 2025', role: 'Machine Learning Enthusiast', org: 'Google Developer Groups On Campus', points: ['AI projects', 'Machine learning collaboration', 'Data Analyst mentoring', 'Microsoft Power BI', 'Google Cloud Roadshow x Build With AI UNSRI 2025', 'Publication & Documentation', 'Multimedia and graphic design'] },
  { date: 'September 2024 — December 2024', role: 'AI Fundamental & Data Analyst', org: 'MSIB Batch 7 — MariBelajar', points: ['Artificial Intelligence', 'Data Analytics', 'NLP', 'Microsoft Fabric', 'Azure AI', 'Practical projects', 'Industry-oriented learning'] },
  { date: 'July 2024 — August 2024', role: 'Internet of Things Enthusiast / Internship', org: 'PT Kereta Api Indonesia Divisi Regional III Palembang', points: ['ESP8266', 'DHT11', 'Arduino IDE', 'AC monitoring', 'Temperature monitoring', 'IR LED', 'Blynk', 'Telegram Bot', 'Real-time notifications', 'Data analysis'] },
  { date: '2024 — Present', role: 'Freelance Graphic Designer', org: 'Independent practice', points: ['Instagram feed design', 'Posters', 'Banners', 'Digital content', 'Visual identity', 'Client communication', 'Revision management', 'Timeline management'] },
  { date: 'January 2024 — December 2024', role: 'Head of Multimedia Division', org: 'BEM KM Fakultas Ilmu Komputer Universitas Sriwijaya', points: ['Team leadership', 'Multimedia strategy', 'Photography', 'Videography', 'Graphic design', 'Cross-division collaboration', 'Content production'] },
  { date: 'February 2023 — December 2023', role: 'Multimedia Division Staff', org: 'BEM KM Fakultas Ilmu Komputer Universitas Sriwijaya', points: ['Head of Publication & Documentation for selected events', 'PIC Visual Design for Technology Euphoria 2023', 'Graphic design for multiple university events'] },
];

const projects: Project[] = [
  {
    id: 'thesis-vsd', title: 'Skripsi — Klasifikasi Ukuran Ventricular Septal Defect (VSD) Menggunakan Deep Learning',
    category: 'Medical AI / Computer Vision / Deep Learning', filters: ['AI / ML', 'Computer Vision', 'Research'],
    description: 'A two-stage segmentation-based framework for classifying VSD size from pediatric echocardiography images and videos.',
    technologies: ['YOLOv8', 'ResNet50', 'EfficientNet-B0', 'DenseNet121', 'CLAHE', 'Image Filtering', 'Laplacian', 'Image Augmentation'],
    detail: 'The featured thesis project explores a two-stage approach: segmenting relevant cardiac structures, then classifying VSD size across echocardiography views. The work covers preprocessing, augmentation, model training, and evaluation.',
    art: 'art-thesis', featured: true, view: '5CH · LA · SA', repository: 'https://repository.unsri.ac.id/205732/',
    outcomes: ['5CH view', 'LA view', 'SA view'],
  },
  {
    id: 'asd-4ch', title: 'Segmentasi Atrial Septal Defect (ASD) View 4CH', category: 'Computer Vision / Medical Imaging',
    filters: ['Computer Vision', 'Research'], description: 'YOLOv8 Instance Segmentation for cardiac structure segmentation from 4CH echocardiography images.',
    technologies: ['YOLOv8', 'Streamlit', 'mAP@0.5', 'IoU', 'F1-Score'], detail: 'The project segments IVS, IAS, and Hole classes from 4CH echocardiography images and includes an interactive Streamlit inference prototype.', art: 'art-purple', repository: 'https://github.com/rafkirafki551-a11y/ASD-4CH-Segmentation.git', outcomes: ['IVS · IAS · Hole', 'mAP@0.5 = 0.803', 'IoU = 0.5483', 'F1-Score', 'Confusion Matrix'],
  },
  {
    id: 'credit-risk', title: 'Prediction Risiko Kredit', category: 'Machine Learning / Data Science',
    filters: ['AI / ML', 'Data Analytics'], description: 'Compared XGBoost and Random Forest for credit risk prediction through machine learning experiments and model evaluation.',
    technologies: ['Python', 'XGBoost', 'Random Forest'], detail: 'A model comparison exercise focused on credit risk prediction, experimental design, and evaluation.', art: 'art-blue', repository: 'https://github.com/rafkirafki551-a11y/PERBANDINGAN-MODEL-MACHINE-LEARNING-DALAM-PREDIKSI-RISIKO-KREDIT',
  },
  {
    id: 'healthcare-dashboard', title: 'Dashboard Analitik Layanan Kesehatan', category: 'DATA ANALYTICS / DATA VISUALIZATION',
    filters: ['Data Analytics'], description: 'A healthcare analytics dashboard project designed to transform hospital operational data into clear and actionable insights.',
    technologies: ['Microsoft Power BI', 'Data Analytics', 'Data Visualization', 'Business Intelligence'], detail: 'A healthcare analytics dashboard project designed to transform hospital operational data into clear and actionable insights. The interactive Power BI dashboard integrates structured hospital data to monitor patient trends, waiting time, patient satisfaction, and operational performance. It is designed to support data-driven decision making, improve resource allocation, and increase hospital service efficiency.', art: 'art-data', link: 'https://app.powerbi.com/reportEmbed?reportId=428d6a62-b52a-4e96-88d9-79cdd917a05f&autoAuth=true&ctid=69999de5-e28b-42a8-ab18-2d9de5d6c020', linkLabel: 'Open Power BI Dashboard',
    outcomes: ['Healthcare Analytics', 'Interactive Dashboard', 'Operational Performance', 'Data-Driven Decision Making'],
  },
  {
    id: 'automotive-dashboard', title: 'Automotive Sales & Pricing Analytics Dashboard', category: 'DATA ANALYTICS / DATA VISUALIZATION',
    filters: ['Data Analytics'], description: 'An interactive Power BI dashboard project developed to analyze automotive sales and pricing data based on vehicle price, sales volume, brand and model, fuel type, transmission, vehicle age, and mileage.',
    technologies: ['Microsoft Power BI', 'Data Analytics', 'Data Visualization', 'Business Intelligence'], detail: 'An interactive Power BI dashboard project developed to analyze automotive sales and pricing data based on vehicle price, sales volume, brand and model, fuel type, transmission, vehicle age, and mileage. The dashboard presents interactive visualizations including price and sales trends, vehicle distribution by category, comparisons of the highest-priced models, and the relationship between vehicle age and mileage. The dashboard is designed to provide a clearer and faster understanding of vehicle pricing patterns, characteristics, and market distribution through interactive data visualization.', art: 'art-data', link: 'https://app.powerbi.com/reportEmbed?reportId=44ec88a5-4e19-4e5e-a30a-008c761820c6&autoAuth=true&ctid=69999de5-e28b-42a8-ab18-2d9de5d6c020&actionBarEnabled=true&reportCopilotInEmbed=true', linkLabel: 'Open Power BI Dashboard',
    outcomes: ['Automotive Sales Analytics', 'Pricing Analysis', 'Market Insights'],
  },
  {
    id: 'ovarian-cancer-hd2', title: 'Ovarian Cancer HD2 Classification', category: 'AI / MACHINE LEARNING / DEEP LEARNING',
    filters: ['AI / ML', 'Research'], description: 'An AI-based tabular learning research project for classifying ovarian cancer using high-dimensional gene expression data.',
    technologies: ['Machine Learning', 'Deep Learning', 'Tabular Learning', 'Genomic Data', 'Feature Selection', 'TLO'], detail: 'An AI-based tabular learning research project for classifying ovarian cancer using high-dimensional gene expression data.', art: 'art-data', repository: 'https://github.com/rafkirafki551-a11y/AI-Based-Tabular-Learning-Models-for-Ovarian-Cancer-HD2-Classification',
  },
  {
    id: 'iot-ac', title: 'IoT AC Control & Server Room Temperature Monitoring', category: 'IoT / Embedded System',
    filters: ['IoT'], description: 'An IoT system for server room temperature monitoring and remote AC control at PT Kereta Api Indonesia Divisi Regional III Palembang.',
    technologies: ['ESP8266', 'DHT11', 'Arduino IDE', 'IR LED', 'Blynk', 'Telegram Bot'], detail: 'The system combines temperature monitoring, remote AC control, and real-time notifications with Blynk and a Telegram Bot.', art: 'art-iot', link: 'https://drive.google.com/file/d/1k7mFpQq7pYkJPOGP4v0k5-mgo9LoRV4t/view?usp=sharing', linkLabel: 'Access Project',
  },
  {
    id: 'wardriving', title: 'Cervical Lesion Classification using HSV & XGBoost', category: 'BIOMEDICAL IMAGE / MACHINE LEARNING',
    filters: ['AI / ML', 'Computer Vision', 'Research'], description: 'A biomedical image classification project for distinguishing pre-cancerous cervical lesions into Milky, Opaque, and Transparent classes.',
    technologies: ['YOLO', 'OpenCV', 'HSV Color Space', 'K-Means', 'XGBoost', 'Scikit-learn'], detail: 'A biomedical image classification project for distinguishing pre-cancerous cervical lesions into Milky, Opaque, and Transparent classes.', art: 'art-poster', repository: 'https://github.com/rafkirafki551-a11y/Cervical-Lesion-Classification-using-HSV-Features-XGBoost', outcomes: ['Pre-cancerous cervical lesion classification', 'Medical Image Processing'],
  },
  {
    id: 'voice-detection', title: 'Implementation of Feature Selection for Optimizing Voice Detection Based on Gender using Random Forest', category: 'Research Publication / Machine Learning',
    filters: ['AI / ML', 'Research'], description: 'A co-authored publication in Computer Engineering and Applications Journal, Volume 14 No. 2 (2025).',
    technologies: ['Feature Selection', 'Random Forest'], detail: 'A research publication focused on feature selection for optimizing voice detection based on gender using Random Forest.', art: 'art-publication', link: 'https://comengapp.unsri.ac.id/index.php/comengapp/article/view/1276', linkLabel: 'Access Publication',
  },
];

const skillGroups = [
  { title: 'AI & Computer Vision', icon: BrainCircuit, description: 'Models, vision pipelines, and image understanding.', skills: ['Python', 'PyTorch', 'YOLOv8', 'ResNet50', 'EfficientNet-B0', 'DenseNet121', 'ViT-B16', 'Image Processing', 'Image Segmentation', 'Image Classification'] },
  { title: 'Data Analytics', icon: BarChart3, description: 'From notebooks and platforms to visual analysis.', skills: ['Python', 'Jupyter Notebook', 'Google Colab', 'Kaggle', 'Microsoft Power BI', 'Microsoft Fabric', 'Data Visualization'] },
  { title: 'Programming & Systems', icon: Code2, description: 'Software foundations, embedded systems, and IoT.', skills: ['Python', 'Java', 'MySQL', 'Arduino', 'ESP8266', 'Linux / Ubuntu', 'Embedded Systems', 'IoT'] },
  { title: 'Design & Multimedia', icon: Palette, description: 'Visual communication with a hands-on production mindset.', skills: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'CapCut', 'Alight Motion', 'Photography', 'Videography', 'Visual Content Production'] },
];

const certifications = [
  { name: 'Microsoft Certified: Azure AI Fundamental', year: '2024', url: 'https://drive.google.com/file/d/1MRBu7g9gI1VctOXBZLwSgwrD69Hpkqyp/view?usp=sharing' },
  { name: 'AI Engineer — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/1VunUsxFXxgD5cuOCe8u_Vm5o63Zs8w3b/view?usp=sharing' },
  { name: 'Data Analysis dengan Python — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/1_sxNj7rjTZDItlZs1Cgin-ZBz5wu0L8E/view?usp=sharing' },
  { name: 'Visualisasi Data dengan Power BI — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/1t5E6rM1-T-kYcurL-pSUa6gKMXbGqQcO/view?usp=sharing' },
  { name: 'Data Fundamental — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/1DgEDn8PXT2gCrccwLhjuaSC1co-ekdZJ/view?usp=sharing' },
  { name: 'Manajemen Proyek dan Teknologi Informasi — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/17rZ1IF6ho9UVbs2ku1CtuT_5UWReRdbk/view?usp=sharing' },
  { name: 'Kreativitas dan Berpikir Kritis — PT. MariBelajar Indonesia Cerdas', year: '2024', url: 'https://drive.google.com/file/d/13We0tIbtTjt5JRuMeEi2kcpj4-q6vRr8/view?usp=sharing' },
  { name: 'Java Programming Class by Dicoding', year: '2022' },
];

const achievements = [
  { name: 'Co-author Publikasi Ilmiah “Implementation of Feature Selection for Optimizing Voice Detection Based on Gender using Random Forest”', year: '2024', url: 'https://comengapp.unsri.ac.id/index.php/comengapp/article/view/1276' },
  { name: 'Terpilih sebagai Tribe MSIB Batch 7 – AI Fundamental & Data Analyst', year: '2025', url: 'https://drive.google.com/file/d/1jrqtrv1XwCK_NQ9NaZ7BabauZkG9ek6T/view?usp=sharing' },
  { name: 'Best Poster “Wardriving” — COMNETS ACM Student Chapter Team', year: '2024', url: 'https://drive.google.com/file/d/1zncJzzcFCmoi7x3RVR0e3paFojd_K0kr/view?usp=sharing' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Nav({ active, menuOpen, setMenuOpen }: { active: string; menuOpen: boolean; setMenuOpen: (value: boolean) => void }) {
  const links = ['about', 'experience', 'projects', 'skills', 'contact'];
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="#home" className="brand" data-testid="link-brand" onClick={() => setMenuOpen(false)}><span className="brand-mark">R</span><span>Rafki Sahasika Riyuda</span></a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#home" className={active === 'home' ? 'active' : ''} data-testid="link-nav-home">Home</a>
          {links.map((link) => <a key={link} href={`#${link}`} className={active === link ? 'active' : ''} data-testid={`link-nav-${link}`}>{link[0].toUpperCase() + link.slice(1)}</a>)}
        </nav>
        <a href="#contact" className="nav-connect" data-testid="link-nav-connect">Let's Connect <MoveUpRight size={14} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} data-testid="button-mobile-menu">{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      </div>
      {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">
        <a href="#home" onClick={() => setMenuOpen(false)} data-testid="link-mobile-home">Home</a>
        {links.map((link) => <a key={link} href={`#${link}`} onClick={() => setMenuOpen(false)} data-testid={`link-mobile-${link}`}>{link[0].toUpperCase() + link.slice(1)}</a>)}
        <a href="#contact" onClick={() => setMenuOpen(false)} data-testid="link-mobile-connect">Let's Connect</a>
      </nav>}
    </header>
  );
}

function ProjectArt({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <div className={`project-art ${project.art}`} aria-label={`${project.title} visual thumbnail`}>
    <span className="art-corner">{featured ? 'FEATURED / THESIS' : project.id.toUpperCase()}</span>
    {(featured || project.art === 'art-purple') && <div className="art-orb" />}
    {featured && <div className="art-code"><b>model =</b> YOLOv8()<br /><b>view =</b> ['5CH', 'LA', 'SA']<br /><b>task =</b> 'VSD classification'</div>}
  </div>;
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return <article className="project-card glass reveal visible" data-testid={`card-project-${project.id}`} onClick={() => onOpen(project)} onKeyDown={(event) => { if (event.key === 'Enter') onOpen(project); }} tabIndex={0}>
    <ProjectArt project={project} />
    <div className="project-content">
      <div><span className="project-kicker">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p></div>
      <div className="project-actions"><button className="button-secondary" onClick={(event) => { event.stopPropagation(); onOpen(project); }} data-testid={`button-view-project-${project.id}`}>View Project <ChevronRight size={14} /></button></div>
    </div>
  </article>;
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="modal glass" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button className="modal-close" onClick={onClose} aria-label="Close project details" data-testid="button-close-project-modal"><X size={16} /></button>
      <span className="project-kicker">{project.category}</span>
      <h2 id="project-modal-title">{project.title}</h2>
      <p>{project.detail}</p>
      {project.view && <p className="muted" style={{ fontFamily: 'var(--app-font-mono)', fontSize: 11 }}>Echocardiography views: {project.view}</p>}
      <div className="modal-meta">
        <div><h4>Technologies / focus</h4><div>{project.technologies.join(' · ')}</div></div>
        {project.outcomes && <div><h4>Details</h4><div>{project.outcomes.join(' · ')}</div></div>}
      </div>
        {project.repository && <div className="project-actions modal-actions"><a className="button-primary" href={project.repository} target="_blank" rel="noreferrer" data-testid={`button-open-${project.id}-repository`}>{project.id === 'thesis-vsd' ? 'Open Thesis Repository' : 'Open GitHub Repository'} <ExternalLink size={14} /></a></div>}
        {project.link && <div className="project-actions modal-actions"><a className="button-primary" href={project.link} target="_blank" rel="noreferrer" data-testid={`button-open-${project.id}-link`}>{project.linkLabel ?? 'Open Link'} <ExternalLink size={14} /></a></div>}
    </div>
  </div>;
}

function Home() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [formSent, setFormSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [scrolled, setScrolled] = useState(false);
  const sections = useMemo(() => ['home', 'about', 'experience', 'projects', 'skills', 'contact'], []);
  const filteredProjects = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.filters.includes(filter)), [filter]);
  const featured = projects[0];
  const selectedProjectClose = () => setSelectedProject(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-28% 0px -64% 0px', threshold: 0 });
    sections.forEach((id) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    const onScroll = () => setScrolled(window.scrollY > 550);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [sections]);

  useEffect(() => {
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .08 });
    document.querySelectorAll('.reveal:not(.visible)').forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, [filter]);

  useEffect(() => {
    const progress = document.querySelector<HTMLElement>('.progress-line');
    const onScroll = () => { if (!progress) return; const max = document.documentElement.scrollHeight - window.innerHeight; progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`; };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const updateForm = (key: 'name' | 'email' | 'message', value: string) => { setForm((current) => ({ ...current, [key]: value })); setErrors((current) => ({ ...current, [key]: '' })); };
  const submitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Please enter a valid email.';
    if (form.message.trim().length < 10) nextErrors.message = 'Please add a little more detail.';
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setFormSent(true);
  };

  return (
    <div className="portfolio-shell">
      <div className="progress-line" aria-hidden="true" />
      <Nav active={active} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <section id="home" className="hero">
          <div className="hero-mesh" aria-hidden="true" /><div className="hero-orb" aria-hidden="true" />
          <div className="container-wide hero-content">
            <div className="hero-main">
              <div className="hero-profile reveal" aria-label="Portrait of Rafki Sahasika Riyuda">
                <div className="hero-profile-frame">
                  <img src={profilePhoto} alt="Rafki Sahasika Riyuda wearing a black suit against a blue background" />
                  <span className="hero-profile-label">RAFKI / PROFILE</span>
                  <span className="hero-profile-status"><span className="pulse-dot" /> Available to connect</span>
                </div>
              </div>
              <div className="hero-copy">
                <div className="hero-kicker reveal"><span className="pulse-dot" /><span className="eyebrow">Computer System · Universitas Sriwijaya</span></div>
                <h1 className="display reveal stagger-1 font-semibold">AI / ML enthusiast<br /><span className="gradient-text">& creative visual designer.</span></h1>
                <p className="hero-sub reveal stagger-2"><strong>Computer Vision</strong> · Deep Learning · Data Analytics · Graphic Design<br />Fresh graduate in Computer System / Sistem Komputer with a strong interest in turning technical ideas into meaningful solutions and visual experiences.</p>
                <div className="hero-actions reveal stagger-3"><button className="button-primary" onClick={() => scrollToSection('projects')} data-testid="button-explore-work">Explore My Work <ArrowDownRight size={15} /></button><button className="button-secondary" onClick={() => scrollToSection('contact')} data-testid="button-contact-me">Contact Me <MoveUpRight size={14} /></button></div>
                <a className="hero-note reveal stagger-3" href="https://drive.google.com/file/d/1g7QcsZBoNl1Js5MNl7XAP5xALxg83pBA/view?usp=sharing" target="_blank" rel="noreferrer" data-testid="button-download-cv"><Download size={14} /> Download CV <span>Open PDF ↗</span></a>
              </div>
            </div>
          </div>
          <div className="container-wide hero-stats reveal">
            <div className="stat" data-testid="stat-gpa"><strong>3.94 / 4.00</strong><span>GPA · Universitas Sriwijaya</span></div>
            <div className="stat" data-testid="stat-education"><strong>2022 — 2026</strong><span>Computer System / Sistem Komputer</span></div>
            <div className="stat" data-testid="stat-focus"><strong>AI + Design</strong><span>Professional focus</span></div>
          </div>
        </section>

        <section id="about" className="section">
          <div className="container-wide about-grid">
            <div className="about-index reveal" aria-hidden="true">01</div>
            <div className="about-copy">
              <div className="section-heading reveal"><span className="eyebrow">About me / 01</span><h2 className="display">Analytical by nature.<br /><span className="gradient-text">Visual by instinct.</span></h2></div>
              <div className="reveal stagger-1"><p>Rafki Sahasika Riyuda is a fresh graduate of Sistem Komputer at Universitas Sriwijaya with a GPA of 3.94/4.00. His interests sit at the intersection of Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Data Analytics, and visual design.</p><p>His experience spans medical image processing and echocardiography research, data analytics, IoT systems, multimedia, graphic design, and team leadership. The common thread is curiosity: understand the signal, then communicate it clearly.</p></div>
              <div className="about-callout reveal stagger-2">Combining analytical thinking with visual creativity to transform technical ideas into meaningful solutions and engaging visual experiences.</div>
              <div className="about-tags reveal stagger-3"><span className="tag">Artificial Intelligence</span><span className="tag">Medical Imaging</span><span className="tag">Data Analytics</span><span className="tag">Multimedia</span><span className="tag">Team Leadership</span></div>
            </div>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="container-wide experience-wrap">
            <div className="experience-intro"><span className="eyebrow">Experience / 02</span><h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', margin: '17px 0 0', lineHeight: .95, letterSpacing: '-.06em' }}>A curious<br />path.</h2><p className="muted" style={{ fontSize: 13, lineHeight: 1.7, marginTop: 23 }}>Research, community, industry, and visual communication — each chapter adds another way to think.</p></div>
            <div className="experience-list">{experiences.map((item, index) => <article className={`experience-item reveal stagger-${(index % 3) + 1}`} key={`${item.org}-${item.role}`} data-testid={`experience-${index}`}><span className="experience-dot" /><span className="experience-date">{item.date}</span><div className="experience-card glass"><h3>{item.role}</h3><p className="org">{item.org}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div>
          </div>
        </section>

        <section id="projects" className="section">
          <div className="container-wide">
            <div className="projects-header"><div className="section-heading reveal"><span className="eyebrow">Selected work / 03</span><h2 className="display">Research that<br /><span className="gradient-text">holds attention.</span></h2><p>Technical work first, with enough visual language to make the thinking legible. Open a project for its full context.</p></div><div className="filter-row reveal stagger-2" role="tablist" aria-label="Project categories">{['All', 'AI / ML', 'Computer Vision', 'Data Analytics', 'IoT', 'Graphic Design', 'Research'].map((option) => <button key={option} className={`filter-button ${filter === option ? 'selected' : ''}`} onClick={() => setFilter(option)} role="tab" aria-selected={filter === option} data-testid={`button-filter-${option.toLowerCase().replaceAll(' ', '-')}`}>{option}</button>)}</div></div>
            <article className="featured-project glass reveal visible" data-testid="card-featured-project">
              <ProjectArt project={featured} featured />
              <div className="project-content"><div><span className="project-kicker">Featured thesis / Medical AI</span><h3>{featured.title}</h3><p>{featured.description}</p><div className="project-tech">{featured.technologies.slice(0, 6).map((technology) => <span className="tech" key={technology}>{technology}</span>)}</div></div><div className="project-actions"><button className="button-primary" onClick={() => setSelectedProject(featured)} data-testid="button-view-featured-project">View Project <ExternalLink size={14} /></button><span className="muted" style={{ alignSelf: 'center', font: '10px var(--app-font-mono)' }}>5CH · LA · SA</span></div></div>
            </article>
            <div className="project-grid">{filteredProjects.filter((project) => !project.featured).map((project) => <ProjectCard key={project.id} project={project} onOpen={setSelectedProject} />)}</div>
            {filteredProjects.filter((project) => !project.featured).length === 0 && <div className="glass" style={{ marginTop: 16, padding: 32, borderRadius: 15, color: 'hsl(var(--muted-foreground))' }} data-testid="empty-projects">No projects in this category yet.</div>}
            <div className="creative-section reveal" style={{ backgroundImage: `url(${designPortfolioImage})` }} aria-label="Graphic design portfolio cover">
              <div className="creative-overlay bg-background opacity-[0.9]">
                <div className="creative-heading"><span className="eyebrow">Creative portfolio / 04</span><h3>Visual communication,<br /><span>with its own language.</span></h3><p>A separate space for graphic design and multimedia work: Instagram feed designs, posters, banners, event branding, photography, videography, and multimedia production.</p></div>
                <a className="button-primary creative-portfolio-button" href="https://drive.google.com/file/d/17FVLb8ggb2UpNShgrU4CCb8TB_WSz6_c/view?usp=sharing" target="_blank" rel="noreferrer" data-testid="button-view-design-portfolio">View Design Portfolio <ExternalLink size={14} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <div className="container-wide skills-layout">
            <div className="skills-intro"><span className="eyebrow">Capabilities / 05</span><h2 className="display" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', margin: '17px 0 0', lineHeight: .95, letterSpacing: '-.06em' }}>A toolkit<br />in four<br /><span className="gradient-text">directions.</span></h2><p className="muted" style={{ fontSize: 13, lineHeight: 1.7, marginTop: 23 }}>No inflated progress bars. Just the methods, platforms, and tools used across research, projects, and creative practice.</p></div>
            <div className="skill-grid">{skillGroups.map((group, index) => { const Icon = group.icon; return <article className={`skill-card glass reveal stagger-${(index % 3) + 1}`} key={group.title}><div className="skill-icon"><Icon size={17} /></div><h3>{group.title}</h3><p>{group.description}</p><div className="skill-chips">{group.skills.map((skill) => <button key={skill} onClick={() => scrollToSection('contact')} data-testid={`button-skill-${skill.toLowerCase().replaceAll(/[^a-z0-9]+/g, '-')}`}>{skill}</button>)}</div></article>; })}</div>
          </div>
        </section>

         <section className="section" style={{ paddingTop: 25 }}>
          <div className="container-wide"><div className="section-heading reveal"><span className="eyebrow">Credentials / 06</span><h2 className="display">Proof of<br /><span className="gradient-text">practice.</span></h2></div><div className="credentials-grid"><div className="credential-panel glass reveal"><h3 className="credential-panel-title"><FileText size={17} className="credential-title-icon" /> <span>Certifications</span></h3><ul className="credential-list">{certifications.map(({ name, year, url }) => <li key={name}><span>{url ? <a className="credential-link" href={url} target="_blank" rel="noreferrer">{name}</a> : name}</span><span>{year}</span></li>)}</ul></div><div className="credential-panel glass reveal stagger-1"><h3 className="credential-panel-title"><Award size={17} className="achievement-title-icon" /> <span>Achievement</span></h3><ul className="credential-list achievement-list">{achievements.map(({ name, year, url }) => <li key={name}><span><CircleDot className="achievement-mark" size={13} style={{ display: 'inline', marginRight: 8 }} /><a className="credential-link" href={url} target="_blank" rel="noreferrer">{name}</a></span><span>{year}</span></li>)}</ul><p className="muted" style={{ marginTop: 24, fontSize: 12, lineHeight: 1.7 }}>A small archive of learning milestones and one poster recognized along the way.</p></div></div></div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="container-wide">
            <div className="contact-hero"><div className="reveal"><span className="eyebrow">Contact / 07</span><h2 className="display">Let's build something <span className="gradient-text">meaningful.</span></h2></div><div className="reveal stagger-2"><p>Interested in AI, Computer Vision, Data Analytics, or creative visual projects? Let's connect and explore opportunities together.</p><div className="contact-links"><a className="contact-link" href="mailto:rafkirafki551@gmail.com" data-testid="link-email"><Mail size={15} /> rafkirafki551@gmail.com</a><a className="contact-link" href="https://www.linkedin.com/in/rafkiSahasikaRiyuda" target="_blank" rel="noreferrer" data-testid="link-linkedin"><Linkedin size={15} /> LinkedIn <ExternalLink size={12} /></a><a className="contact-link" href="https://wa.me/6288224709844" target="_blank" rel="noreferrer" data-testid="link-whatsapp" aria-label="Contact Rafki on WhatsApp"><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.27 4.81L2 22l5.43-1.35a9.9 9.9 0 0 0 4.61 1.16h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.08c-.24.68-1.4 1.31-1.93 1.39-.49.07-1.12.1-1.81-.12-.42-.13-.96-.31-1.65-.61-2.89-1.24-4.78-4.16-4.93-4.35-.14-.19-1.18-1.56-1.18-2.98 0-1.42.74-2.12 1.01-2.4.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.58.83 2.03.9 2.2.08.19.13.4.03.6-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.14.14-.28.29-.12.58.15.29.66 1.09 1.42 1.77.98.87 1.81 1.14 2.1 1.29.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.94.29.14.49.22.56.34.07.12.07.71-.17 1.39z" /></svg> WhatsApp <ExternalLink size={12} /></a><span className="contact-link"><Network size={15} /> Lahat, South Sumatera, Indonesia</span></div></div></div>
            <div className="contact-form-wrap"><div className="contact-form-copy reveal"><span className="eyebrow">Start a conversation</span><h3 className="display">Tell me what<br />you’re thinking.</h3><p className="muted" style={{ fontSize: 12, lineHeight: 1.7, marginTop: 18 }}>The form is ready for a future service connection. For now, it validates your note locally.</p></div>
              <div className="reveal stagger-1">{formSent ? <div className="form-message" role="status" data-testid="status-form-success"><Check size={20} color="hsl(var(--primary))" /><strong>Message prepared.</strong><p>Your note passed validation and is ready to connect to a delivery service. Nothing was sent from this frontend.</p><button className="button-secondary" style={{ marginTop: 17 }} onClick={() => { setFormSent(false); setForm({ name: '', email: '', message: '' }); }} data-testid="button-reset-form">Write another note</button></div> : <form className="contact-form" onSubmit={submitForm} noValidate><div className="field"><label htmlFor="contact-name">Name</label><input id="contact-name" value={form.name} onChange={(event) => updateForm('name', event.target.value)} placeholder="Your name" aria-invalid={Boolean(errors.name)} data-testid="input-contact-name" />{errors.name && <span className="field-error">{errors.name}</span>}</div><div className="field"><label htmlFor="contact-email">Email</label><input id="contact-email" type="email" value={form.email} onChange={(event) => updateForm('email', event.target.value)} placeholder="you@example.com" aria-invalid={Boolean(errors.email)} data-testid="input-contact-email" />{errors.email && <span className="field-error">{errors.email}</span>}</div><div className="field"><label htmlFor="contact-message">Message</label><textarea id="contact-message" value={form.message} onChange={(event) => updateForm('message', event.target.value)} placeholder="A project, a question, or an idea..." aria-invalid={Boolean(errors.message)} data-testid="input-contact-message" />{errors.message && <span className="field-error">{errors.message}</span>}</div><button className="button-primary" type="submit" data-testid="button-send-message">Prepare Message <Send size={14} /></button></form>}</div>
            </div>
          </div>
        </section>
      </main>
      <footer className="container-wide footer"><div><div className="footer-brand">RAFKI SAHASIKA RIYUDA</div><p>AI / ML · COMPUTER VISION · DATA ANALYTICS · GRAPHIC DESIGN</p></div><div className="footer-right"><span>© 2026 Rafki Sahasika Riyuda</span><a href="mailto:rafkirafki551@gmail.com" aria-label="Email Rafki" data-testid="link-footer-email"><Mail size={14} /></a><a href="https://www.linkedin.com/in/rafkiSahasikaRiyuda" target="_blank" rel="noreferrer" aria-label="Rafki on LinkedIn" data-testid="link-footer-linkedin"><Linkedin size={14} /></a><a href="https://wa.me/6288224709844" target="_blank" rel="noreferrer" aria-label="Contact Rafki on WhatsApp" data-testid="link-footer-whatsapp"><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.39 1.27 4.81L2 22l5.43-1.35a9.9 9.9 0 0 0 4.61 1.16h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.77 14.08c-.24.68-1.4 1.31-1.93 1.39-.49.07-1.12.1-1.81-.12-.42-.13-.96-.31-1.65-.61-2.89-1.24-4.78-4.16-4.93-4.35-.14-.19-1.18-1.56-1.18-2.98 0-1.42.74-2.12 1.01-2.4.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.58.83 2.03.9 2.2.08.19.13.4.03.6-.1.2-.15.32-.3.5-.14.17-.3.38-.43.51-.14.14-.28.29-.12.58.15.29.66 1.09 1.42 1.77.98.87 1.81 1.14 2.1 1.29.29.14.46.12.63-.07.17-.2.72-.84.91-1.13.19-.29.38-.24.65-.14.27.1 1.7.8 1.99.94.29.14.49.22.56.34.07.12.07.71-.17 1.39z" /></svg></a></div></footer>
      <button className={`back-top ${scrolled ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" data-testid="button-back-to-top"><ArrowUp size={16} /></button>
      {selectedProject && <ProjectModal project={selectedProject} onClose={selectedProjectClose} />}
    </div>
  );
}

function Router() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return <QueryClientProvider client={queryClient}><TooltipProvider><WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}><RoutedErrorBoundary><Router /></RoutedErrorBoundary></WouterRouter><Toaster /></TooltipProvider></QueryClientProvider>;
}

export default App;