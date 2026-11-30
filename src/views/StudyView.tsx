import React, { useState, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCw,
  Sparkles,
  BookOpen,
  Award,
  ArrowRight,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Layers,
  Brain,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { MiniCase, Flashcard, ClinicalPearlItem, BibliographySource } from '../types/medical.ts';

type SrsLevel = 'hard' | 'medium' | 'easy';

interface DosingQuizQuestion {
  id: string;
  scenario: string;
  question: string;
  options: { id: string; text: string; isCorrect: boolean }[];
  mathBreakdown: string;
  citation: string;
}

const DOSING_QUIZ_QUESTIONS: DosingQuizQuestion[] = [
  {
    id: 'qz-1',
    scenario:
      'Lactante de 8 meses con peso de 8 kg y Otitis Media Aguda (OMA). Indicas Amoxicilina dosis alta (80 mg/kg/día) cada 8 horas.',
    question:
      'Usando suspensión de 250 mg / 5 ml, ¿cuántos mililitros (ml) le corresponden en CADA TOMA?',
    options: [
      { id: 'a', text: '2.5 ml cada 8 horas', isCorrect: false },
      { id: 'b', text: '4.3 ml cada 8 horas', isCorrect: true },
      { id: 'c', text: '8.5 ml cada 8 horas', isCorrect: false },
      { id: 'd', text: '12.8 ml cada 8 horas', isCorrect: false },
    ],
    mathBreakdown:
      'Cálculo: 8 kg × 80 mg/kg/día = 640 mg/día. Dividido en 3 tomas (c/8h) = 213.3 mg/toma. Regla de 3 con 250 mg/5 ml: (213.3 × 5) / 250 = 4.26 ml ≈ 4.3 ml.',
    citation: 'GPC CENETEC OMA México / AAP AOM Guideline',
  },
  {
    id: 'qz-2',
    scenario:
      'Escolar de 10 años con sobrepeso que pesa 50 kg y cursa con faringoamigdalitis aguda. Prescribes Amoxicilina calculada a 80 mg/kg/día cada 8 horas.',
    question: '¿Cuál es la conducta posológica CORRECTA según la Regla del Techo de Adulto?',
    options: [
      {
        id: 'a',
        text: 'Dar 4000 mg/día (1333 mg por toma) porque es estrictamente por peso',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Topar la dosis máxima a pauta de adulto (500 mg cada 8h o máx 3000 mg/día)',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Reducir la dosis a la mitad de la pauta pediátrica estándar',
        isCorrect: false,
      },
      { id: 'd', text: 'Está contraindicada la amoxicilina arriba de 40 kg', isCorrect: false },
    ],
    mathBreakdown:
      'Cálculo por peso: 50 kg × 80 = 4000 mg/día, lo cual rebasa el techo máximo de adulto (3000 mg/día y 500-1000 mg/toma). Nunca exceder la dosis máxima de adulto.',
    citation: 'AAP Pediatric Dosing Safety Standards (Adult Cap Rule)',
  },
  {
    id: 'qz-3',
    scenario:
      'Recién nacido de 12 días de vida (3.3 kg) ingresa con sospecha de sepsis neonatal e ictericia fisiológica en descenso.',
    question:
      '¿Qué antibiótico está ESTRICTAMENTE CONTRAINDICADO por riesgo de kernicterus y precipitación cálcica?',
    options: [
      { id: 'a', text: 'Ampicilina IV', isCorrect: false },
      { id: 'b', text: 'Cefotaxima IV', isCorrect: false },
      { id: 'c', text: 'Ceftriaxona IV', isCorrect: true },
      { id: 'd', text: 'Amikacina IV con monitoreo', isCorrect: false },
    ],
    mathBreakdown:
      'La Ceftriaxona desplaza a la bilirrubina de su unión a la albúmina sérica (riesgo de encefalopatía por hiperbilirrubinemia) y forma precipitados insolubles ceftriaxona-calcio en pulmones y riñones neonatales.',
    citation: 'FDA Black Box Warning / COFEPRIS / Red Book AAP',
  },
  {
    id: 'qz-4',
    scenario:
      'Lactante de 4 meses (6 kg) acude con fiebre de 38.6 °C post-vacunación. Su madre pregunta si puede darle Ibuprofeno en suspensión que tiene en casa.',
    question: '¿Qué indicas respecto al antipirético adecuado para esta edad?',
    options: [
      {
        id: 'a',
        text: 'Usar Paracetamol gotas 15 mg/kg/dosis; evitar Ibuprofeno en menores de 6 meses',
        isCorrect: true,
      },
      { id: 'b', text: 'Alternar Ibuprofeno y Paracetamol cada 3 horas', isCorrect: false },
      { id: 'c', text: 'Dar Ácido Acetilsalicílico infantil 10 mg/kg', isCorrect: false },
      { id: 'd', text: 'Ibuprofeno a 20 mg/kg dosis única', isCorrect: false },
    ],
    mathBreakdown:
      'El Ibuprofeno no se recomienda de rutina en lactantes < 6 meses por mayor riesgo de lesión renal aguda y sangrado digestivo. Paracetamol a 15 mg/kg/toma (90 mg ≈ 0.9 ml de Tempra gotas 100mg/ml) es la 1ª elección.',
    citation: 'AAP Fever & Antipyretic Use in Children / CENETEC México',
  },
  {
    id: 'qz-5',
    scenario:
      'Preescolar de 14 kg requiere líquidos intravenosos basales de mantenimiento por ayuno preoperatorio.',
    question:
      'Según la fórmula de Holliday-Segar (100/50/20), ¿cuál es su volumen total para 24 horas y velocidad de bomba?',
    options: [
      { id: 'a', text: '1400 ml/día (58.3 ml/h)', isCorrect: false },
      { id: 'b', text: '1200 ml/día (50 ml/h)', isCorrect: true },
      { id: 'c', text: '1000 ml/día (41.7 ml/h)', isCorrect: false },
      { id: 'd', text: '1700 ml/día (70.8 ml/h)', isCorrect: false },
    ],
    mathBreakdown:
      'Primeros 10 kg × 100 ml = 1000 ml. Siguientes 4 kg × 50 ml = 200 ml. Total = 1200 ml/día. Dividido entre 24 h = 50 ml/hora (4-2-1: 4×10 + 2×4 = 48-50 ml/h).',
    citation: 'Holliday MA, Segar WE / AAP Maintenance IV Fluids Guideline',
  },
];

interface StudyViewProps {
  cases: MiniCase[];
  flashcards: Flashcard[];
  pearls: ClinicalPearlItem[];
  customSources: BibliographySource[];
  studyMode: 'all' | 'custom_only';
  studyStats: { casesAnswered: number; casesCorrect: number; cardsReviewed: number };
  onRecordCaseResult: (isCorrect: boolean) => void;
  onIncrementCardsReviewed: () => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  cases,
  flashcards,
  pearls,
  customSources: _customSources,
  studyMode: _studyMode,
  studyStats,
  onRecordCaseResult,
  onIncrementCardsReviewed,
}) => {
  const [subTab, setSubTab] = useState<'cases' | 'flashcards' | 'quiz_dosis' | 'pearls'>('cases');

  // Estado para Mini-Casos
  const [currentCaseIndex, setCurrentCaseIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);

  // Estado para Flashcards con Repetición Espaciada (SRS)
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [srsFilter, setSrsFilter] = useState<'all' | 'pending' | 'mastered'>('all');
  const [srsMap, setSrsMap] = useState<Record<string, SrsLevel>>(() => {
    try {
      const saved = localStorage.getItem('estudi_srs_map');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('estudi_srs_map', JSON.stringify(srsMap));
    } catch {
      // Ignorar errores de almacenamiento privado
    }
  }, [srsMap]);

  // Estado para Quiz Express de Dosificación
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizSelectedOpt, setQuizSelectedOpt] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Estado para Perlas Clínicas
  const [pearlSearch, setPearlSearch] = useState('');
  const [selectedPearlCategory, setSelectedPearlCategory] = useState<string>('all');
  const [expandedPearlId, setExpandedPearlId] = useState<string | null>(null);

  // Mini-caso activo
  const activeCase = cases[currentCaseIndex % cases.length];

  // Flashcards filtradas por SRS
  const filteredCards = useMemo(() => {
    if (srsFilter === 'pending') {
      const pending = flashcards.filter((c) => srsMap[c.id] !== 'easy');
      return pending.length > 0 ? pending : flashcards;
    }
    if (srsFilter === 'mastered') {
      const mastered = flashcards.filter((c) => srsMap[c.id] === 'easy');
      return mastered.length > 0 ? mastered : flashcards;
    }
    return flashcards;
  }, [flashcards, srsFilter, srsMap]);

  const activeCard = filteredCards[currentCardIndex % filteredCards.length];
  const masteredCount = flashcards.filter((c) => srsMap[c.id] === 'easy').length;
  const hardCount = flashcards.filter((c) => srsMap[c.id] === 'hard').length;

  // Manejador de selección de opción en mini-caso
  const handleSelectCaseOption = (optionId: string) => {
    if (isAnswerRevealed) return;
    setSelectedOptionId(optionId);
    setIsAnswerRevealed(true);
    const option = activeCase.options.find((o) => o.id === optionId);
    if (option) {
      onRecordCaseResult(option.isCorrect);
    }
  };

  const handleNextCase = () => {
    setSelectedOptionId(null);
    setIsAnswerRevealed(false);
    setCurrentCaseIndex((prev) => (prev + 1) % cases.length);
  };

  // Manejador de flashcards con calificación SRS
  const handleRateCard = (level: SrsLevel) => {
    setSrsMap((prev) => ({
      ...prev,
      [activeCard.id]: level,
    }));
    onIncrementCardsReviewed();
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handleNextCard = () => {
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
    onIncrementCardsReviewed();
  };

  const handlePrevCard = () => {
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  // Quiz Express handlers
  const activeQuiz = DOSING_QUIZ_QUESTIONS[quizIdx];
  const handleSelectQuizOpt = (optId: string) => {
    if (quizSelectedOpt) return;
    setQuizSelectedOpt(optId);
    const opt = activeQuiz.options.find((o) => o.id === optId);
    if (opt?.isCorrect) {
      setQuizCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx + 1 >= DOSING_QUIZ_QUESTIONS.length) {
      setQuizCompleted(true);
    } else {
      setQuizIdx((i) => i + 1);
      setQuizSelectedOpt(null);
    }
  };

  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setQuizSelectedOpt(null);
    setQuizCorrectCount(0);
    setQuizCompleted(false);
  };

  // Filtrado de perlas
  const filteredPearls = pearls.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(pearlSearch.toLowerCase()) ||
      p.summary.toLowerCase().includes(pearlSearch.toLowerCase()) ||
      p.diagnosticMethod.toLowerCase().includes(pearlSearch.toLowerCase());
    const matchesCategory = selectedPearlCategory === 'all' || p.category === selectedPearlCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(pearls.map((p) => p.category)))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24 md:pb-8 font-sans antialiased transition-colors">
      {/* Selector Superior de Modalidad de Estudio */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between flex-wrap gap-2 transition-colors">
        <div className="flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-800 p-1 w-full lg:w-auto gap-1">
          <button
            onClick={() => setSubTab('cases')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${
              subTab === 'cases'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Brain className="w-4 h-4" />
            <span>Mini-Casos</span>
          </button>

          <button
            onClick={() => setSubTab('flashcards')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${
              subTab === 'flashcards'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Flashcards SRS</span>
          </button>

          <button
            onClick={() => setSubTab('quiz_dosis')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${
              subTab === 'quiz_dosis'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>Quiz Express Dosis</span>
          </button>

          <button
            onClick={() => setSubTab('pearls')}
            className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${
              subTab === 'pearls'
                ? 'bg-sky-600 text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Perlas & Diagnóstico</span>
          </button>
        </div>

        {/* Indicador de Marcador / Progreso */}
        <div className="flex items-center space-x-3 text-xs px-3 py-1 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-300">
            <Award className="w-4 h-4 text-amber-500" />
            <span>Aciertos en casos:</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {studyStats.casesCorrect} / {studyStats.casesAnswered}
            </span>
          </div>
          <span className="text-slate-300 dark:text-slate-600">•</span>
          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-300">
            <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Tarjetas revisadas:</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {studyStats.cardsReviewed}
            </span>
          </div>
        </div>
      </div>

      {/* SUB-VISTA 1: MINI-CASOS CLÍNICOS INTERACTIVOS */}
      {subTab === 'cases' && (
        <div className="max-w-4xl mx-auto space-y-5">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden transition-colors">
            {/* Encabezado del Caso */}
            <div className="bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 p-5 text-white">
              <div className="flex items-center justify-between text-xs text-sky-100 mb-2">
                <span className="font-semibold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur">
                  Caso {currentCaseIndex + 1} de {cases.length}
                </span>
                <span>Fuente: {activeCase.sourceRef}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                {activeCase.title}
              </h2>
              <div className="flex items-center space-x-3 mt-2 text-xs text-sky-100">
                <span>
                  Edad: <strong className="text-white">{activeCase.ageDisplay}</strong>
                </span>
                {activeCase.weightKg && (
                  <>
                    <span>•</span>
                    <span>
                      Peso: <strong className="text-white">{activeCase.weightKg} kg</strong>
                    </span>
                  </>
                )}
                <span>•</span>
                <span>
                  Sospecha: <strong className="text-white">{activeCase.diagnosis}</strong>
                </span>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Cuadro Clínico del Paciente */}
              <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                  Presentación Clínica:
                </span>
                <p>{activeCase.patientDescription}</p>
              </div>

              {/* Pregunta */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-start space-x-2">
                  <HelpCircle className="w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" />
                  <span>{activeCase.question}</span>
                </h3>

                {/* Opciones */}
                <div className="space-y-2.5">
                  {activeCase.options.map((option) => {
                    const isSelected = selectedOptionId === option.id;
                    let optionStyle =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200';

                    if (isAnswerRevealed) {
                      if (option.isCorrect) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold ring-2 ring-emerald-500/20';
                      } else if (isSelected && !option.isCorrect) {
                        optionStyle =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500/20';
                      } else {
                        optionStyle =
                          'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={option.id}
                        disabled={isAnswerRevealed}
                        onClick={() => handleSelectCaseOption(option.id)}
                        className={`w-full text-left p-4 rounded-2xl border-2 transition-all text-xs sm:text-sm flex items-start space-x-3 cursor-pointer ${optionStyle}`}
                      >
                        <div className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">
                          {isAnswerRevealed && option.isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                          )}
                          {isAnswerRevealed && isSelected && !option.isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400" />
                          )}
                          {!isAnswerRevealed && (
                            <span className="text-slate-500 dark:text-slate-400">
                              {option.id.toUpperCase().replace('OPT-', '')}
                            </span>
                          )}
                        </div>
                        <span className="flex-1 leading-relaxed">{option.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Retroalimentación Inmediata tras Responder */}
              {isAnswerRevealed && (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
                  {/* Explicación de la Opción */}
                  {selectedOptionId && (
                    <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-900/60 text-xs text-sky-950 dark:text-sky-200 space-y-1">
                      <span className="font-bold block text-sm text-sky-900 dark:text-sky-300">
                        Explicación Clínica Detallada:
                      </span>
                      <p className="leading-relaxed">
                        {activeCase.options.find((o) => o.id === selectedOptionId)?.explanation}
                      </p>
                    </div>
                  )}

                  {/* Perla del Caso */}
                  <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3">
                    <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-amber-900 dark:text-amber-300 mb-0.5">
                        Perla del Caso:
                      </span>
                      <p className="leading-relaxed">{activeCase.clinicalPearl}</p>
                    </div>
                  </div>

                  {/* Botón Siguiente Caso */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={handleNextCase}
                      className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md shadow-sky-600/30 transition-all cursor-pointer"
                    >
                      <span>Siguiente Caso Clínico</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SUB-VISTA 2: FLASHCARDS INTERACTIVAS CON REPETICIÓN ESPACIADA */}
      {subTab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Barra de Progreso y Filtros SRS */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-800 dark:text-slate-100">
                  Dominio: {masteredCount} / {flashcards.length}
                </span>
                {hardCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold text-[10px]">
                    {hardCount} difícil{hardCount > 1 ? 'es' : ''}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-1">
                {(
                  [
                    { id: 'all', label: 'Todas' },
                    { id: 'pending', label: 'Por Repasar' },
                    { id: 'mastered', label: 'Dominadas' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setSrsFilter(tab.id);
                      setCurrentCardIndex(0);
                      setIsCardFlipped(false);
                    }}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${
                      srsFilter === tab.id
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300"
                style={{
                  width: `${Math.round((masteredCount / Math.max(1, flashcards.length)) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Tarjeta {(currentCardIndex % filteredCards.length) + 1} de {filteredCards.length}
            </span>
            <div className="flex items-center space-x-2">
              {srsMap[activeCard.id] && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    srsMap[activeCard.id] === 'easy'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                      : srsMap[activeCard.id] === 'medium'
                        ? 'bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300'
                        : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {srsMap[activeCard.id] === 'easy'
                    ? 'Dominada'
                    : srsMap[activeCard.id] === 'medium'
                      ? 'En repaso'
                      : 'Difícil'}
                </span>
              )}
              <span className="font-medium bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {activeCard.category}
              </span>
            </div>
          </div>

          {/* Tarjeta con Doble Cara (Flip) */}
          <div
            onClick={() => setIsCardFlipped(!isCardFlipped)}
            className="cursor-pointer min-h-[340px] bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 flex flex-col justify-between hover:border-sky-400 dark:hover:border-sky-500 transition-all duration-200"
          >
            {!isCardFlipped ? (
              // ANVERSO (Frente)
              <div className="flex-1 flex flex-col justify-between space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-lg border border-sky-100 dark:border-sky-900/50">
                    Pregunta / Desafío Clínico
                  </span>
                  <RotateCw className="w-4 h-4 text-slate-400" />
                </div>

                <div className="py-8">
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-center leading-relaxed">
                    {activeCard.front}
                  </h3>
                </div>

                <div className="text-center text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center space-x-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Toca la tarjeta para voltear y ver la respuesta</span>
                </div>
              </div>
            ) : (
              // REVERSO (Respuesta y Perlas)
              <div className="flex-1 flex flex-col justify-between space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                    Respuesta & Dosificación
                  </span>
                  <RotateCw className="w-4 h-4 text-slate-400" />
                </div>

                <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {activeCard.back.title}
                  </h4>

                  <div className="bg-sky-50 dark:bg-sky-950/50 p-2.5 rounded-xl border border-sky-100 dark:border-sky-900/60">
                    <span className="font-bold text-sky-900 dark:text-sky-300 block mb-0.5">
                      Dosis Pediátrica:
                    </span>
                    <p>{activeCard.back.pediatricDose}</p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="font-bold text-slate-900 dark:text-slate-100 block mb-0.5">
                      Dosis Adulto:
                    </span>
                    <p>{activeCard.back.adultDose}</p>
                  </div>

                  <div className="space-y-1">
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">
                      Puntos Clave:
                    </span>
                    <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400">
                      {activeCard.back.keyPoints.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200">
                    <span className="font-bold block text-amber-900 dark:text-amber-300">
                      Perla Médica:
                    </span>
                    <p>{activeCard.back.pearl}</p>
                  </div>
                </div>

                <div className="text-center text-xs text-slate-400 dark:text-slate-500 pt-2">
                  <span>Toca para volver a voltear</span>
                </div>
              </div>
            )}
          </div>

          {/* Botones de Repetición Espaciada cuando la tarjeta está volteada */}
          {isCardFlipped ? (
            <div className="space-y-2 animate-fadeIn">
              <span className="block text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                ¿Qué tan fácil recordaste esta dosis? (Repetición Espaciada)
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  onClick={() => handleRateCard('hard')}
                  className="py-3 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 font-bold text-xs transition-all cursor-pointer min-h-[46px]"
                >
                  Difícil · Repetir
                </button>
                <button
                  onClick={() => handleRateCard('medium')}
                  className="py-3 px-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/60 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 font-bold text-xs transition-all cursor-pointer min-h-[46px]"
                >
                  Regular · Hoy
                </button>
                <button
                  onClick={() => handleRateCard('easy')}
                  className="py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer min-h-[46px]"
                >
                  Fácil · Dominada
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <button
                onClick={handlePrevCard}
                className="flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs shadow-2xs transition-colors cursor-pointer min-h-[46px]"
              >
                Anterior
              </button>
              <button
                onClick={() => setIsCardFlipped(!isCardFlipped)}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 min-h-[46px]"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Voltear</span>
              </button>
              <button
                onClick={handleNextCard}
                className="flex-1 py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/30 transition-colors cursor-pointer min-h-[46px]"
              >
                Siguiente
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUB-VISTA 3: QUIZ EXPRESS DE DOSIFICACIÓN */}
      {subTab === 'quiz_dosis' && (
        <div className="max-w-3xl mx-auto space-y-5">
          {!quizCompleted ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden transition-colors">
              <div className="bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-600 p-5 text-white flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-amber-300" />
                  <h2 className="text-base sm:text-lg font-extrabold">
                    Quiz Express de Dosificación y Seguridad
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
                  Pregunta {quizIdx + 1} / {DOSING_QUIZ_QUESTIONS.length}
                </span>
              </div>

              <div className="p-6 space-y-5">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeQuiz.scenario}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {activeQuiz.question}
                </h3>

                <div className="space-y-2.5">
                  {activeQuiz.options.map((opt) => {
                    const isSelected = quizSelectedOpt === opt.id;
                    let cls =
                      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200';
                    if (quizSelectedOpt) {
                      if (opt.isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-bold';
                      } else if (isSelected) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100';
                      } else {
                        cls =
                          'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-400 opacity-60';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={!!quizSelectedOpt}
                        onClick={() => handleSelectQuizOpt(opt.id)}
                        className={`w-full text-left p-4 rounded-2xl border-2 text-xs sm:text-sm flex items-center justify-between gap-3 transition-all cursor-pointer min-h-[48px] ${cls}`}
                      >
                        <span>{opt.text}</span>
                        {quizSelectedOpt && opt.isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                        )}
                        {quizSelectedOpt && isSelected && !opt.isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSelectedOpt && (
                  <div className="space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
                    <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/70 text-xs sm:text-sm text-sky-950 dark:text-sky-100 space-y-1.5">
                      <span className="font-extrabold block text-sky-800 dark:text-sky-300">
                        Desglose Matemático y Razonamiento Clínico:
                      </span>
                      <p className="leading-relaxed">{activeQuiz.mathBreakdown}</p>
                      <p className="text-[11px] opacity-75 italic pt-1">
                        Fuente: {activeQuiz.citation}
                      </p>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={handleNextQuiz}
                        className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md cursor-pointer"
                      >
                        <span>
                          {quizIdx + 1 >= DOSING_QUIZ_QUESTIONS.length
                            ? 'Ver Resultado Final'
                            : 'Siguiente Pregunta'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-5 shadow-md animate-fadeIn">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center">
                <Award className="w-9 h-9" />
              </div>
              <div className="space-y-1">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  ¡Quiz Express Completado!
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Obtuviste{' '}
                  <strong className="text-sky-600 dark:text-sky-400">
                    {quizCorrectCount} de {DOSING_QUIZ_QUESTIONS.length}
                  </strong>{' '}
                  aciertos ({Math.round((quizCorrectCount / DOSING_QUIZ_QUESTIONS.length) * 100)}%).
                </p>
              </div>
              <button
                onClick={handleRestartQuiz}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Repetir Quiz Express</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUB-VISTA 3: PERLAS CLÍNICAS Y METODOLOGÍAS DIAGNÓSTICAS */}
      {subTab === 'pearls' && (
        <div className="space-y-4">
          {/* Barra de Filtro y Búsqueda */}
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-3 transition-colors">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={pearlSearch}
                onChange={(e) => setPearlSearch(e.target.value)}
                placeholder="Buscar por fármaco, síntoma, metodología diagnóstica..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0">
              <Filter className="w-4 h-4 text-slate-400 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedPearlCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    selectedPearlCategory === cat
                      ? 'bg-sky-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat === 'all' ? 'Todas' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Perlas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPearls.map((pearl) => {
              const isExpanded = expandedPearlId === pearl.id;
              return (
                <div
                  key={pearl.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3 hover:border-sky-300 dark:hover:border-sky-500 transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded border border-sky-100 dark:border-sky-900/50">
                        {pearl.category}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1 leading-snug">
                        {pearl.title}
                      </h4>
                    </div>
                    {pearl.evidenceLevel && (
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-medium border border-slate-200 dark:border-slate-700">
                        {pearl.evidenceLevel}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {pearl.summary}
                  </p>

                  {/* Metodología Diagnóstica Resumida */}
                  <div className="bg-sky-50/60 dark:bg-sky-950/40 p-3 rounded-xl border border-sky-100 dark:border-sky-900/60 text-xs text-sky-950 dark:text-sky-200">
                    <span className="font-bold block text-sky-900 dark:text-sky-300 mb-0.5">
                      Metodología Diagnóstica & Criterios:
                    </span>
                    <p className="leading-relaxed">{pearl.diagnosticMethod}</p>
                  </div>

                  {/* Puntos de Tratamiento Expandibles */}
                  {isExpanded && (
                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs animate-fadeIn">
                      <span className="font-bold text-slate-800 dark:text-slate-200 block">
                        Recomendaciones Terapéuticas:
                      </span>
                      <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                        {pearl.treatmentPointers.map((ptr, i) => (
                          <li key={i}>{ptr}</li>
                        ))}
                      </ul>
                      <div className="pt-1 text-[11px] text-slate-400 dark:text-slate-500">
                        Fuente: {pearl.source}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => setExpandedPearlId(isExpanded ? null : pearl.id)}
                    className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 flex items-center space-x-1 pt-1 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Ver menos' : 'Ver pautas terapéuticas y fuentes'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
