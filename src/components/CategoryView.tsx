import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SPECIALTY_CATEGORIES } from '../data/categories';
import { TOOLS_REGISTRY } from '../data/toolsRegistry';
import { isReleaseCandidate } from '../data/availability';
import { ArrowLeft, ArrowRight, HeartPulse, Layers, Search, Stethoscope } from 'lucide-react';

interface CategoryViewProps {overrideSlug?:string}
export const CategoryView:React.FC<CategoryViewProps> = ({overrideSlug}) => {
  const {slug:routeSlug}=useParams<{slug:string}>();
  const slug=overrideSlug||routeSlug;
  const category=SPECIALTY_CATEGORIES.find(c=>c.slug===slug)||SPECIALTY_CATEGORIES[0];
  const [search,setSearch]=useState('');
  const [visibleCount,setVisibleCount]=useState(24);
  const tools=useMemo(()=>TOOLS_REGISTRY.filter(t=>isReleaseCandidate(t.slug)&&(t.category===category.id||t.specialties.includes(category.id as never))),[category.id]);
  const filtered=tools.filter(t=>!search.trim()||[t.name,t.shortName,t.description,...t.keywords].join(' ').toLowerCase().includes(search.toLowerCase().trim()));
  return <div id="comienzo-herramientas" className="space-y-8 py-2">
    <div className="clinical-category-banner relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-[#edf6ff] to-[#d9edff] px-6 py-8 sm:px-10 sm:py-11">
      <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-[#1766c5] hover:underline"><ArrowLeft size={15}/> Volver a inicio</Link>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"><div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-100 bg-white/90 text-[#1376ed] shadow-sm"><Stethoscope size={33}/></div><div><div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#1874d8]"><Layers size={14}/> Biblioteca por especialidad</div><h1 className="text-3xl font-black tracking-tight text-[#132b52] sm:text-4xl">{category.spanishName}</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#537298]">{category.description}</p></div></div>
      <span className="mt-6 inline-flex rounded-full border border-blue-200 bg-white/90 px-3 py-1.5 text-xs font-bold text-[#1768c4]">{tools.length} herramientas en revisión clínica</span>
    </div>
    <div className="space-y-5"><div className="clinical-section-heading"><div><h2>Herramientas de {category.spanishName}</h2><p>Consulta el catálogo y encuentra una fórmula, escala o recurso.</p></div><Link to="/" className="clinical-section-link">Todas las especialidades <ArrowRight size={16}/></Link></div>
      <label className="clinical-filter-search max-w-xl"><Search size={18}/><input type="search" placeholder={`Buscar en ${category.spanishName}...`} value={search} onChange={e=>{setSearch(e.target.value);setVisibleCount(24)}} aria-label="Filtrar herramientas de la especialidad"/></label>
      {filtered.length?<div className="clinical-tool-grid">{filtered.slice(0,visibleCount).map(tool=><Link key={tool.id} to={`/tool/${tool.slug}`} className="clinical-tool-card"><span className="clinical-tool-card-top"><span className="clinical-tool-card-tag">{category.spanishName}</span><span className="clinical-tool-card-number">#{tool.catalogNumber}</span></span><h3>{tool.shortName||tool.name}</h3><p>{tool.description}</p><span className="clinical-tool-card-bottom"><span><span className="clinical-tool-dot"/> En revisión</span><span>Ver herramienta <ArrowRight size={15}/></span></span></Link>)}</div>:<div className="clinical-empty rounded-2xl bg-white"><HeartPulse/><h3>No hay herramientas que coincidan</h3><p>Prueba otra búsqueda.</p><button onClick={()=>setSearch('')}>Limpiar búsqueda</button></div>}
      {filtered.length>visibleCount&&<div className="clinical-load-more"><button onClick={()=>setVisibleCount(n=>n+24)}>Cargar más ({filtered.length-visibleCount} restantes) <ArrowRight size={16}/></button></div>}
    </div>
  </div>;
};
