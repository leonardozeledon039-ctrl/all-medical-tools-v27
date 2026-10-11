import React, { useState } from 'react';
import { MEDICAL_FLASHCARDS, EXAM_QUESTIONS, CLINICAL_CASES, Flashcard, ExamQuestion, ClinicalCase } from '../../calculators/students';
import { BookOpen, Sparkles, CheckCircle2, XCircle, ChevronRight, ChevronLeft, HelpCircle, Eye, Activity, RotateCcw } from 'lucide-react';

export const StudentsCenterView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'questions' | 'cases'>('flashcards');

  // Flashcards state
  const [currentFcIndex, setCurrentFcIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Questions state
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Cases state
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});

  const currentFlashcard = MEDICAL_FLASHCARDS[currentFcIndex];
  const currentQuestion = EXAM_QUESTIONS[currentQIndex];
  const currentCase = CLINICAL_CASES[currentCaseIndex];

  const handleNextFc = () => {
    setIsFlipped(false);
    setCurrentFcIndex((prev) => (prev + 1) % MEDICAL_FLASHCARDS.length);
  };

  const handlePrevFc = () => {
    setIsFlipped(false);
    setCurrentFcIndex((prev) => (prev - 1 + MEDICAL_FLASHCARDS.length) % MEDICAL_FLASHCARDS.length);
  };

  const handleSelectOption = (optionId: string) => {
    if (showExplanation) return;
    setSelectedOptionId(optionId);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setSelectedOptionId(null);
    setShowExplanation(false);
    setCurrentQIndex((prev) => (prev + 1) % EXAM_QUESTIONS.length);
  };

  const toggleSolution = (qIdx: number) => {
    setRevealedSolutions((prev) => ({ ...prev, [qIdx]: !prev[qIdx] }));
  };

  return (
    <div id="students-center-view" className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-7 space-y-6">
      <div className="border-b border-slate-800 pb-4">
        <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          CENTRO EDUCATIVO DE RESIDENTES & ESTUDIANTES
        </span>
        <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2 mt-1.5">
          <BookOpen className="w-6 h-6 text-emerald-400" />
          Herramientas de Aprendizaje y Alto Rendimiento (MIR / USMLE)
        </h3>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
          Memorización activa, viñetas clínicas comentadas y simulación de razonamiento diagnóstico.
        </p>

        {/* Tab switcher */}
        <div className="flex gap-2 mt-4">
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'flashcards' 
                ? 'bg-emerald-500 text-slate-950 shadow-md' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Flashcards Clínicas ({MEDICAL_FLASHCARDS.length})
          </button>
          <button
            onClick={() => setActiveTab('questions')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'questions' 
                ? 'bg-emerald-500 text-slate-950 shadow-md' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Banco de Preguntas Tipo Examen
          </button>
          <button
            onClick={() => setActiveTab('cases')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'cases' 
                ? 'bg-emerald-500 text-slate-950 shadow-md' 
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Simulador de Casos Clínicos
          </button>
        </div>
      </div>

      {/* TAB 1: FLASHCARDS */}
      {activeTab === 'flashcards' && (
        <div className="space-y-4 max-w-2xl mx-auto py-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono uppercase tracking-wider text-emerald-400 font-bold">
              {currentFlashcard.category}
            </span>
            <span>Tarjeta {currentFcIndex + 1} de {MEDICAL_FLASHCARDS.length}</span>
          </div>

          {/* Interactive Card */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[260px] bg-slate-950 border border-slate-700/80 hover:border-emerald-500/40 rounded-2xl p-6 sm:p-8 cursor-pointer flex flex-col justify-between shadow-xl transition-all relative select-none"
          >
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {isFlipped ? 'Respuesta & Justificación Clínica:' : 'Pregunta Clínica:'}
              </span>
              <p className="text-base sm:text-lg text-slate-100 font-medium whitespace-pre-line leading-relaxed">
                {isFlipped ? currentFlashcard.answer : currentFlashcard.question}
              </p>
            </div>

            {isFlipped && (
              <div className="mt-4 pt-3 border-t border-slate-800 text-xs text-emerald-300 bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20">
                <strong>Perla de examen:</strong> {currentFlashcard.clinicalPearl}
              </div>
            )}

            <div className="pt-4 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1 text-slate-400">
                <RotateCcw className="w-3.5 h-3.5" /> Haz clic para {isFlipped ? 'ver la pregunta' : 'voltear'}
              </span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={handlePrevFc}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Anterior
            </button>
            <button
              onClick={handleNextFc}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1 shadow"
            >
              Siguiente Tarjeta <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: QUESTIONS */}
      {activeTab === 'questions' && (
        <div className="space-y-5 max-w-3xl mx-auto py-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="font-mono text-emerald-400 font-bold uppercase">{currentQuestion.specialty}</span>
            <span>Pregunta {currentQIndex + 1} de {EXAM_QUESTIONS.length}</span>
          </div>

          {/* Vignette */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-4">
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed font-medium">
              {currentQuestion.vignette}
            </p>

            {/* Options */}
            <div className="space-y-2 pt-2">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                const isCorrect = opt.id === currentQuestion.correctOptionId;

                let btnStyle = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700';
                if (showExplanation) {
                  if (isCorrect) {
                    btnStyle = 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200 font-semibold';
                  } else if (isSelected && !isCorrect) {
                    btnStyle = 'bg-rose-500/20 border-rose-500/50 text-rose-200';
                  } else {
                    btnStyle = 'bg-slate-900/50 border-slate-800 text-slate-500';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    disabled={showExplanation}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all flex items-start gap-3 ${btnStyle}`}
                  >
                    <span className="uppercase font-mono font-bold shrink-0 mt-0.5 px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {opt.id}
                    </span>
                    <span className="flex-1 leading-snug">{opt.text}</span>
                    {showExplanation && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                    {showExplanation && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation card */}
            {showExplanation && (
              <div className="mt-4 pt-4 border-t border-slate-800 space-y-3 bg-slate-900/90 p-4 rounded-xl">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                  <Sparkles className="w-4 h-4" />
                  Explicación Justificada:
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-xs text-emerald-300">
                  <strong>Conclusión clave:</strong> {currentQuestion.keyTakeaway}
                </div>
                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center gap-1"
                  >
                    Siguiente Pregunta <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CLINICAL CASES */}
      {activeTab === 'cases' && (
        <div className="space-y-6 max-w-4xl mx-auto py-2">
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-teal-500/10 text-teal-400 border border-teal-500/30">
                  {currentCase.specialty}
                </span>
                <h4 className="text-lg font-bold text-white mt-1">{currentCase.title}</h4>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                Nivel {currentCase.difficulty}
              </span>
            </div>

            {/* Patient Presentation & Vitals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="font-bold text-slate-300 uppercase tracking-wider text-xs">Historia Clínica</span>
                <p><strong className="text-slate-200">Paciente:</strong> {currentCase.patient.age} años, {currentCase.patient.sex} ({currentCase.patient.occupation})</p>
                <p><strong className="text-slate-200">Motivo de consulta:</strong> {currentCase.patient.chiefComplaint}</p>
                <p className="text-slate-300 leading-relaxed text-xs">{currentCase.patient.hpi}</p>
                <div className="pt-2 border-t border-slate-800">
                  <strong className="text-slate-300 text-xs">Antecedentes:</strong>
                  <ul className="list-disc list-inside text-xs text-slate-400 mt-1 space-y-0.5">
                    {currentCase.patient.pastHistory.map((h, i) => <li key={i}>{h}</li>)}
                  </ul>
                </div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                <span className="font-bold text-slate-300 uppercase tracking-wider text-xs">Constantes Vitales</span>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">PA: <strong className="text-slate-200">{currentCase.patient.vitals.bp}</strong></div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">FC: <strong className="text-slate-200">{currentCase.patient.vitals.hr} lpm</strong></div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">FR: <strong className="text-slate-200">{currentCase.patient.vitals.rr} rpm</strong></div>
                  <div className="bg-slate-950 p-2 rounded-lg border border-slate-800">SpO₂: <strong className="text-rose-400">{currentCase.patient.vitals.spo2}</strong></div>
                </div>

                <span className="font-bold text-slate-300 uppercase tracking-wider text-xs block pt-2">Laboratorio y Estudios</span>
                <div className="space-y-1.5 text-xs">
                  {Object.entries(currentCase.labs).map(([test, result], idx) => (
                    <div key={idx} className="bg-slate-950 p-2 rounded-lg border border-slate-800 flex justify-between">
                      <span className="text-slate-400">{test}:</span>
                      <span className="text-slate-200 font-mono font-medium">{result}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Questions & Step-by-step resolution */}
            <div className="space-y-4 pt-4 border-t border-slate-800">
              <h5 className="font-bold text-slate-200 text-sm">Razonamiento Clínico Guiado:</h5>
              {currentCase.questions.map((q, qIdx) => (
                <div key={qIdx} className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3 text-xs sm:text-sm">
                  <p className="font-semibold text-slate-100">{q.prompt}</p>
                  <p className="text-xs text-slate-400 italic">Pista: {q.hint}</p>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => toggleSolution(qIdx)}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5 text-teal-400" />
                      {revealedSolutions[qIdx] ? 'Ocultar Solución' : 'Revelar Solución'}
                    </button>
                  </div>

                  {revealedSolutions[qIdx] && (
                    <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-xl text-xs sm:text-sm text-teal-200 leading-relaxed">
                      <strong>Respuesta razonada:</strong> {q.solution}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
