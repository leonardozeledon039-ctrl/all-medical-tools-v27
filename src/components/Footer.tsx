import React from 'react';
import { AlertTriangle, ArrowRight, HeartPulse, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { releaseCandidateCounts } from '../data/availability';

export const MedicalDisclaimerBanner:React.FC = ()=>
  <div id="medical-disclaimer-banner" className="clinical-disclaimer my-8 flex items-start gap-3 rounded-2xl px-5 py-4 text-xs leading-relaxed sm:text-sm">
    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"/>
    <div><strong className="block font-extrabold text-[#855b1d]">Aviso de uso médico responsable</strong><p className="mt-1">Esta beta está destinada a evaluación y estudio; las fórmulas aún no cuentan con validación clínica individual. No sustituye el juicio profesional, la revisión de fuentes oficiales ni las guías vigentes. No introduzca datos que identifiquen pacientes.</p></div>
  </div>;

export const Footer:React.FC = ()=>
  <footer id="app-footer" className="clinical-footer mt-auto text-sm">
    <div className="mx-auto max-w-[1380px] px-5 py-11 sm:px-9 lg:px-12">
      <div className="grid grid-cols-1 gap-9 md:grid-cols-4">
        <div className="md:col-span-2"><Link to="/" className="flex items-center gap-3"><span className="clinical-brand-mark !h-10 !w-10"><HeartPulse size={22}/></span><span className="text-lg font-extrabold tracking-tight text-[#17325a]">All Medical Tools <span className="text-[#1475dd]">Ultimate</span></span></Link><p className="mt-4 max-w-sm text-xs leading-relaxed">Biblioteca digital de herramientas médicas en español. {releaseCandidateCounts.candidate} calculadoras y recursos en evaluación, sin aprobación clínica independiente.</p><span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#2569bd]"><ShieldAlert size={15}/> Versión beta · No validada para uso asistencial</span></div>
        <div><h5 className="mb-4 font-extrabold">Explorar</h5><div className="flex flex-col gap-3 text-xs"><Link to="/">Inicio</Link><Link to="/categorias">Especialidades</Link><Link to="/scores">Scores clínicos</Link><Link to="/estudiantes">Centro de estudiantes</Link></div></div>
        <div><h5 className="mb-4 font-extrabold">Áreas médicas</h5><div className="flex flex-col gap-3 text-xs"><Link to="/categoria/cardiologia">Cardiología <ArrowRight size={12} className="inline"/></Link><Link to="/categoria/nefrologia">Nefrología</Link><Link to="/categoria/pediatria">Pediatría</Link><Link to="/categoria/urgencias">Urgencias</Link></div></div>
      </div>
      <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[#d9e5f7] pt-5 text-xs text-[#8091aa] sm:flex-row"><span>© {new Date().getFullYear()} All Medical Tools. Todos los derechos reservados.</span><span>Diseño clínico claro · Vista previa V27 · {releaseCandidateCounts.candidate} herramientas en beta</span></div>
    </div>
  </footer>;
