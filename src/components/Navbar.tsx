import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, HeartPulse, Layers, Menu, Search, X, ArrowRight, BookOpen } from 'lucide-react';
import { SPECIALTY_CATEGORIES } from '../data/categories';
import { releaseCandidateCounts } from '../data/availability';

interface NavbarProps { onOpenSearch: () => void }

const NavLink: React.FC<{ to: string; active: boolean; children: React.ReactNode; onClick?: () => void }> = ({to,active,children,onClick}) => (
  <Link to={to} onClick={onClick} className={`clinical-nav-link ${active?'clinical-nav-active':''}`}>{children}</Link>
);

export const Navbar: React.FC<NavbarProps> = ({onOpenSearch}) => {
  const location = useLocation();
  const [open,setOpen] = useState(false);
  useEffect(()=>setOpen(false),[location.pathname]);
  useEffect(()=>{
    const listener=(event:KeyboardEvent)=>{
      if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){
        event.preventDefault();onOpenSearch();
      }
    };
    document.addEventListener('keydown',listener);
    return ()=>document.removeEventListener('keydown',listener);
  },[onOpenSearch]);
  const nav=[
    {to:'/',label:'Inicio',active:location.pathname==='/'},
    {to:'/#comienzo-herramientas',label:'Calculadoras',active:location.pathname.startsWith('/calculadora')||location.pathname.startsWith('/tool/')},
    {to:'/categorias',label:'Categorías',active:location.pathname.startsWith('/categoria')},
    {to:'/scores',label:'Scores clínicos',active:location.pathname.startsWith('/scores')},
  ];
  const close=()=>setOpen(false);
  return <header className="clinical-header sticky top-0 z-40" id="site-header">
    <div className="clinical-header-inner mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
      <Link to="/" id="nav-brand-logo" className="clinical-brand flex shrink-0 items-center gap-3" aria-label="All Medical Tools, inicio">
        <span className="clinical-brand-mark"><HeartPulse size={27} strokeWidth={2.35} aria-hidden="true"/></span>
        <span className="flex flex-col leading-tight">
          <span className="clinical-brand-name">All Medical Tools</span>
          <span className="clinical-brand-subtitle">ULTIMATE V27 <span className="clinical-beta-label">BETA</span></span>
        </span>
      </Link>
      <nav className="hidden min-w-0 items-center gap-1 lg:flex" aria-label="Navegación principal">
        {nav.map(item=>item.to.includes('#')
          ? <Link key={item.label} to="/#comienzo-herramientas" className="clinical-nav-link">{item.label}</Link>
          : <NavLink key={item.label} to={item.to} active={item.active}>{item.label}</NavLink>)}
      </nav>
      <button id="nav-search-trigger" type="button" className="clinical-header-search hidden items-center gap-3 rounded-2xl px-4 py-3 text-sm md:flex" onClick={onOpenSearch} aria-label="Buscar calculadoras y herramientas">
        <Search size={19} aria-hidden="true"/><span className="truncate">Buscar herramienta...</span><kbd className="ml-auto text-xs">⌘ K</kbd>
      </button>
      <div className="flex items-center gap-2 lg:hidden">
        <button id="nav-mobile-search-btn" type="button" onClick={onOpenSearch} className="clinical-nav-icon" aria-label="Abrir buscador"><Search size={22}/></button>
        <button id="nav-mobile-menu-toggle" type="button" aria-label={open?'Cerrar menú':'Abrir menú'} aria-expanded={open} aria-controls="nav-mobile-drawer" onClick={()=>setOpen(!open)} className="clinical-nav-icon">{open?<X size={23}/>:<Menu size={23}/>}</button>
      </div>
    </div>
    {open&&<div id="nav-mobile-drawer" className="clinical-mobile-menu lg:hidden" aria-label="Menú móvil">
      <div className="grid grid-cols-2 gap-2">
        <Link onClick={close} to="/" className="clinical-mobile-item"><Activity size={18}/>Inicio</Link>
        <Link onClick={close} to="/#comienzo-herramientas" className="clinical-mobile-item"><Search size={18}/>Calculadoras</Link>
        <Link onClick={close} to="/categorias" className="clinical-mobile-item"><Layers size={18}/>Categorías</Link>
        <Link onClick={close} to="/scores" className="clinical-mobile-item"><HeartPulse size={18}/>Scores clínicos</Link>
        <Link onClick={close} to="/estudiantes" className="clinical-mobile-item"><BookOpen size={18}/>Estudiantes</Link>
        <button type="button" onClick={()=>{close();onOpenSearch()}} className="clinical-mobile-item"><Search size={18}/>Buscar</button>
      </div>
      <p className="mt-4 text-xs text-slate-500">{releaseCandidateCounts.candidate} herramientas en beta. No validadas para decisiones clínicas.</p>
      <div className="mt-3 flex flex-wrap gap-2">{SPECIALTY_CATEGORIES.slice(0,5).map(c=><Link key={c.id} to={`/categoria/${c.slug}`} onClick={close} className="clinical-mobile-chip">{c.spanishName}<ArrowRight size={12}/></Link>)}</div>
    </div>}
  </header>;
};
