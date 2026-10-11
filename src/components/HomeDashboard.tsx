import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SPECIALTY_CATEGORIES } from '../data/categories';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { isReleaseCandidate, releaseCandidateCounts } from '../data/availability';
import {
  Activity, ArrowRight, Baby, BookOpen, Brain, Calculator, ChevronRight,
  ClipboardList, Clock3, Droplet, FlaskConical, HeartPulse, Layers, Pill,
  Scale, Search, ShieldAlert, SlidersHorizontal, Stethoscope, Wind
} from 'lucide-react';

interface HomeDashboardProps { onOpenSearch: () => void }

const categoryIcons: Record<string, React.ReactNode> = {
  Heart:<HeartPulse/>, Activity:<Activity/>,Wind:<Wind/>,Brain:<Brain/>,Baby:<Baby/>,
  Scale:<Scale/>,Pill:<Pill/>,Droplet:<Droplet/>,ShieldAlert:<ShieldAlert/>,
  BookOpen:<BookOpen/>,Table:<ClipboardList/>,Scissors:<Stethoscope/>
};
const featuredCategories = ['cardiologia','neumologia','neurologia','gastroenterologia','nefrologia','traumatologia']
  .map(slug=>SPECIALTY_CATEGORIES.find(c=>c.slug===slug))
  .filter((c): c is (typeof SPECIALTY_CATEGORIES)[number]=>Boolean(c));
const iconColors = ['rose','sky','violet','emerald','indigo','amber','pink','cyan'];
const popular = [
  {slug:'cha2ds2-vasc',short:'CHA₂DS₂-VASc',desc:'Riesgo de ictus en fibrilación auricular.',tone:'rose',icon:<HeartPulse/>},
  {slug:'has-bled',short:'HAS-BLED',desc:'Evaluación de factores de sangrado.',tone:'rose',icon:<Droplet/>},
  {slug:'imc',short:'Índice de masa corporal',desc:'Relación entre peso y estatura.',tone:'sky',icon:<Scale/>},
  {slug:'tfg-ckd-epi',short:'eGFR (CKD-EPI)',desc:'Estimación de función renal.',tone:'emerald',icon:<Activity/>},
  {slug:'curb-65',short:'CURB-65',desc:'Puntuación para neumonía.',tone:'violet',icon:<Wind/>},
  {slug:'gasometria-arterial',short:'Gasometría arterial',desc:'Análisis de datos ácido-base.',tone:'sky',icon:<FlaskConical/>},
];

export const HomeDashboard:React.FC<HomeDashboardProps> = ({onOpenSearch}) => {
  const navigate = useNavigate();
  const [selected,setSelected] = useState('all');
  const [query,setQuery] = useState('');
  const [limit,setLimit] = useState(24);
  const visibleTools = useMemo(()=>TOOLS_REGISTRY.filter(t=>isReleaseCandidate(t.slug)),[]);
  const categoryCount=(id:string)=>visibleTools.filter(t=>t.category===id||t.specialties.includes(id as never)).length;
  const filtered = useMemo(()=>visibleTools.filter(t=>{
    if(selected!=='all'&&t.category!==selected&&!t.specialties.includes(selected as never))return false;
    const needle=query.trim().toLocaleLowerCase('es');
    return !needle||[t.name,t.shortName,t.description,t.acronym??'',...t.keywords].join(' ').toLocaleLowerCase('es').includes(needle);
  }),[visibleTools,selected,query]);
  useEffect(()=>{ if(window.location.hash==='#comienzo-herramientas'||window.location.pathname==='/categorias'){
    requestAnimationFrame(()=>document.getElementById(window.location.pathname==='/categorias'?'especialidades':'comienzo-herramientas')?.scrollIntoView({behavior:'smooth',block:'start'}));
  }},[]);
  const pick=(id:string)=>{setSelected(id);setLimit(24);document.getElementById('comienzo-herramientas')?.scrollIntoView({behavior:'smooth'});};
  return <div className="clinical-home">
    <section className="clinical-hero relative overflow-hidden" aria-labelledby="hero-heading">
      <div className="clinical-hero-art" aria-hidden="true"><img src="/assets/clinical-hero-doctor.webp" alt="" /></div>
      <div className="clinical-hero-inner relative z-10 mx-auto max-w-[1380px] px-5 py-14 sm:px-9 sm:py-16 lg:px-12 lg:py-[68px]">
        <div className="clinical-hero-copy max-w-[780px]">
          <div className="clinical-eyebrow"><span className="clinical-eyebrow-dot"/> PLATAFORMA DE RECURSOS MÉDICOS · BETA</div>
          <h1 id="hero-heading" className="clinical-hero-heading"><span>{releaseCandidateCounts.candidate}</span> Calculadoras y<br className="hidden sm:block"/> Herramientas Médicas</h1>
          <p className="clinical-hero-description">Escalas, fórmulas y recursos clínicos organizados por especialidad, con acceso rápido para profesionales y estudiantes de salud.</p>
          <button type="button" onClick={onOpenSearch} className="clinical-hero-search" aria-label="Buscar entre herramientas de All Medical Tools">
            <Search className="clinical-hero-search-icon" size={23} aria-hidden="true"/>
            <span className="truncate">Ej.: CHA₂DS₂-VASc, APGAR, IMC...</span>
            <span className="clinical-search-cta"><Search size={23} aria-hidden="true"/></span>
          </button>
          <div className="clinical-hero-stats" aria-label="Estado del catálogo">
            <div className="clinical-stat"><span className="clinical-stat-icon"><Calculator size={24}/></span><span><strong>{releaseCandidateCounts.candidate}</strong><small>En beta</small></span></div>
            <div className="clinical-stat"><span className="clinical-stat-icon"><Clock3 size={24}/></span><span><strong>{releaseCandidateCounts.suspended}</strong><small>Suspendidas</small></span></div>
            <div className="clinical-stat"><span className="clinical-stat-icon"><ClipboardList size={24}/></span><span><strong>{releaseCandidateCounts.postponed}</strong><small>En desarrollo</small></span></div>
          </div>
        </div>
      </div>
    </section>
    <div className="clinical-page-sections mx-auto max-w-[1380px] space-y-11 px-4 pb-12 pt-10 sm:px-7 lg:px-10">
      <div className="clinical-review-note"><ShieldAlert size={18} className="shrink-0"/><p><strong>Versión de evaluación.</strong> Las herramientas están en proceso de validación clínica independiente y no deben utilizarse como única base para decisiones diagnósticas o terapéuticas.</p></div>
      <section id="especialidades" aria-labelledby="specialties-title" className="space-y-4">
        <div className="clinical-section-heading"><div><h2 id="specialties-title">Explorar por especialidad</h2><p>Encuentra rápidamente herramientas de tu área médica.</p></div><Link to="/categorias" className="clinical-section-link">Ver todas las categorías <ArrowRight size={17}/></Link></div>
        <div className="clinical-specialties-grid">
          {featuredCategories.map((category,i)=><Link key={category.id} to={`/categoria/${category.slug}`} className="clinical-specialty-card">
            <span className={`clinical-specialty-icon tone-${iconColors[i%iconColors.length]}`}>{categoryIcons[category.iconName]??<Stethoscope/>}</span>
            <strong>{category.spanishName}</strong><small>{categoryCount(category.id)} herramientas</small>
          </Link>)}
          <button type="button" onClick={()=>document.getElementById('comienzo-herramientas')?.scrollIntoView({behavior:'smooth'})} className="clinical-specialty-card clinical-all-specialties">
            <span className="clinical-specialty-icon tone-blue"><Layers/></span><strong>Ver todas</strong><small>{SPECIALTY_CATEGORIES.length} especialidades</small>
          </button>
        </div>
      </section>
      <section aria-labelledby="popular-title" className="space-y-4">
        <div className="clinical-section-heading"><div><h2 id="popular-title">Calculadoras destacadas</h2><p>Acceso directo a recursos de consulta frecuente.</p></div><a href="#comienzo-herramientas" className="clinical-section-link">Explorar catálogo <ArrowRight size={17}/></a></div>
        <div className="clinical-popular-grid">{popular.filter(t=>isReleaseCandidate(t.slug)).slice(0,4).map(t=><button type="button" key={t.slug} onClick={()=>navigate(`/tool/${t.slug}`)} className="clinical-popular-card">
          <span className={`clinical-popular-icon tone-${t.tone}`}>{t.icon}</span><span className="flex min-w-0 flex-1 flex-col items-start gap-1 text-left"><strong>{t.short}</strong><small>{t.desc}</small><span className="clinical-preview-pill">En revisión clínica</span></span><ChevronRight className="clinical-card-chevron" size={17}/>
        </button>)}</div>
      </section>
      <section id="comienzo-herramientas" aria-labelledby="catalog-heading" className="clinical-catalog-section space-y-5 scroll-mt-24">
        <div className="clinical-section-heading"><div><h2 id="catalog-heading">Catálogo de herramientas médicas</h2><p>Explora las {releaseCandidateCounts.candidate} herramientas incluidas en esta versión beta.</p></div><span className="clinical-catalog-total">{filtered.length} resultados</span></div>
        <div className="clinical-catalog-panel">
          <div className="clinical-catalog-toolbar"><label className="clinical-filter-search"><Search size={19}/><input type="search" value={query} onChange={e=>{setQuery(e.target.value);setLimit(24)}} placeholder="Buscar por nombre, fórmula o palabra clave..." aria-label="Buscar en el catálogo"/></label><span className="clinical-filter-indicator"><SlidersHorizontal size={16}/> Filtrar por especialidad</span></div>
          <div className="clinical-filter-pills"><button type="button" className={`clinical-filter-pill ${selected==='all'?'active':''}`} onClick={()=>pick('all')}>Todas ({releaseCandidateCounts.candidate})</button>{SPECIALTY_CATEGORIES.map(c=><button key={c.id} type="button" className={`clinical-filter-pill ${selected===c.id?'active':''}`} onClick={()=>pick(c.id)}>{c.spanishName} ({categoryCount(c.id)})</button>)}</div>
          {filtered.length>0?<div className="clinical-tool-grid">{filtered.slice(0,limit).map(tool=><Link key={tool.id} to={`/tool/${tool.slug}`} className="clinical-tool-card"><span className="clinical-tool-card-top"><span className="clinical-tool-card-tag">{SPECIALTY_CATEGORIES.find(c=>c.id===tool.category)?.spanishName??'Medicina'}</span><span className="clinical-tool-card-number">#{tool.catalogNumber}</span></span><h3>{tool.shortName||tool.name}</h3><p>{tool.description}</p><span className="clinical-tool-card-bottom"><span><span className="clinical-tool-dot"/> En revisión</span><span>Ver herramienta <ArrowRight size={15}/></span></span></Link>)}</div>:<div className="clinical-empty"><Search size={28}/><h3>Sin resultados</h3><p>Prueba otro nombre o selecciona una especialidad diferente.</p><button type="button" onClick={()=>{setQuery('');setSelected('all')}}>Limpiar filtros</button></div>}
          {filtered.length>limit&&<div className="clinical-load-more"><button type="button" onClick={()=>setLimit(n=>n+24)}>Mostrar más herramientas ({filtered.length-limit} restantes) <ArrowRight size={16}/></button></div>}
        </div>
      </section>
    </div>
  </div>;
};
