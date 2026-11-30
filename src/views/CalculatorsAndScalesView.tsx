import React, { useState, useEffect } from 'react';
import {
  Droplets,
  Activity,
  Calculator,
  HeartPulse,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  BookOpen,
  Sparkles,
  FlaskConical,
  Scale,
} from 'lucide-react';
import { PatientProfile } from '../types/medical.ts';
import { CLINICAL_SCALES } from '../data/clinicalScalesData.ts';
import {
  calculateHollidaySegar,
  calculateGlucoseInfusionRate,
  calculateSchwartzEGFR,
  calculateBSA,
  calculateHaycockBSA,
  getAgeInMonths,
} from '../utils/medicalCalculations.ts';

interface CalculatorsAndScalesViewProps {
  patient: PatientProfile;
  effectiveWeightKg: number;
  initialFocusScaleId?: string;
}

export const CalculatorsAndScalesView: React.FC<CalculatorsAndScalesViewProps> = ({
  patient,
  effectiveWeightKg,
  initialFocusScaleId,
}) => {
  const [subMode, setSubMode] = useState<'fluids' | 'scales'>('fluids');

  // Parámetros locales ajustables en tiempo real (inicializados con el perfil del paciente)
  const [weightInput, setWeightInput] = useState<number>(effectiveWeightKg);
  const [heightInput, setHeightInput] = useState<number>(
    typeof patient.heightCm === 'number' && patient.heightCm > 0 ? patient.heightCm : 95
  );
  const [fluidFactorPct, setFluidFactorPct] = useState<number>(100);
  const [dextrosePct, setDextrosePct] = useState<number>(10);
  const [creatinineInput, setCreatinineInput] = useState<number>(0.4);

  // Estado de Escalas Clínicas
  const [activeScaleId, setActiveScaleId] = useState<string>(
    initialFocusScaleId || CLINICAL_SCALES[0].id
  );
  const [scaleScores, setScaleScores] = useState<Record<string, Record<string, number>>>({});

  // Sincronizar cuando cambia el paciente activo
  useEffect(() => {
    setWeightInput(effectiveWeightKg);
    if (typeof patient.heightCm === 'number' && patient.heightCm > 0) {
      setHeightInput(patient.heightCm);
    }
  }, [effectiveWeightKg, patient.heightCm]);

  useEffect(() => {
    if (initialFocusScaleId && CLINICAL_SCALES.some((s) => s.id === initialFocusScaleId)) {
      setActiveScaleId(initialFocusScaleId);
      setSubMode('scales');
    }
  }, [initialFocusScaleId]);

  const ageMonths =
    typeof patient.ageValue === 'number' ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;

  // Cálculos en tiempo real
  const holliday = calculateHollidaySegar(weightInput);
  const adjustedDailyFluidMl = Math.round((holliday.dailyFluidMl * fluidFactorPct) / 100);
  const adjustedHourlyMl = Math.round((adjustedDailyFluidMl / 24) * 10) / 10;
  const tig = calculateGlucoseInfusionRate(weightInput, adjustedDailyFluidMl, dextrosePct);
  const schwartz = calculateSchwartzEGFR(heightInput, creatinineInput, ageMonths);
  const bsaMosteller = calculateBSA(weightInput, heightInput);
  const bsaHaycock = calculateHaycockBSA(weightInput, heightInput);

  // Datos de la escala activa
  const activeScale = CLINICAL_SCALES.find((s) => s.id === activeScaleId) || CLINICAL_SCALES[0];
  const currentSelections = scaleScores[activeScale.id] || {};
  const totalScore = activeScale.parameters.reduce((acc, param) => {
    const val = currentSelections[param.id] ?? param.options[0].score;
    return acc + val;
  }, 0);

  const activeInterpretation =
    activeScale.interpretations.find((i) => totalScore >= i.minScore && totalScore <= i.maxScore) ||
    activeScale.interpretations[0];

  const handleSelectOption = (paramId: string, score: number) => {
    setScaleScores((prev) => ({
      ...prev,
      [activeScale.id]: {
        ...(prev[activeScale.id] || {}),
        [paramId]: score,
      },
    }));
  };

  const resetActiveScale = () => {
    setScaleScores((prev) => {
      const next = { ...prev };
      delete next[activeScale.id];
      return next;
    });
  };

  const getLevelStyle = (level: 'optimal' | 'mild' | 'moderate' | 'severe') => {
    switch (level) {
      case 'optimal':
        return {
          container:
            'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100',
          badge: 'bg-emerald-600 text-white',
          icon: (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          ),
        };
      case 'mild':
        return {
          container:
            'bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100',
          badge: 'bg-sky-600 text-white',
          icon: <Activity className="w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0" />,
        };
      case 'moderate':
        return {
          container:
            'bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100',
          badge: 'bg-amber-600 text-white',
          icon: (
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          ),
        };
      case 'severe':
        return {
          container:
            'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100',
          badge: 'bg-rose-600 text-white',
          icon: <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" />,
        };
    }
  };

  const interpStyle = getLevelStyle(activeInterpretation.level);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 pb-28 md:pb-12 animate-fadeIn">
      {/* Encabezado y Selector de Sub-módulo */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <Calculator className="w-5 h-5 text-sky-600 dark:text-sky-400" />
            <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
              Calculadoras de Urgencias & Escalas Clínicas
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Holliday-Segar, Tasa de Infusión de Glucosa (TIG), TFGe Schwartz y escalas interactivas
            con interpretación inmediata.
          </p>
        </div>

        <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 self-start sm:self-auto">
          <button
            onClick={() => setSubMode('fluids')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              subMode === 'fluids'
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Droplets className="w-4 h-4" />
            <span>Líquidos, TIG & Renal</span>
          </button>

          <button
            onClick={() => setSubMode('scales')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${
              subMode === 'scales'
                ? 'bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <HeartPulse className="w-4 h-4" />
            <span>Escalas Clínicas ({CLINICAL_SCALES.length})</span>
          </button>
        </div>
      </div>

      {/* MÓDULO 1: LÍQUIDOS, TIG, FUNCIÓN RENAL Y SC */}
      {subMode === 'fluids' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Panel de Variables Clínicas */}
          <div className="lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Scale className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Parámetros del Cálculo
                </h2>
              </div>
              <button
                onClick={() => {
                  setWeightInput(effectiveWeightKg);
                  setHeightInput(
                    typeof patient.heightCm === 'number' && patient.heightCm > 0
                      ? patient.heightCm
                      : 95
                  );
                  setFluidFactorPct(100);
                  setDextrosePct(10);
                  setCreatinineInput(0.4);
                }}
                className="text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center space-x-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Sincronizar Paciente</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Peso (kg)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.5"
                  value={weightInput}
                  onChange={(e) => setWeightInput(Math.max(0.5, Number(e.target.value) || 0.5))}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                  Talla (cm)
                </label>
                <input
                  type="number"
                  step="1"
                  min="30"
                  value={heightInput}
                  onChange={(e) => setHeightInput(Math.max(30, Number(e.target.value) || 30))}
                  className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Factor de Hidratación (% Basal)
                </label>
                <span className="text-xs font-extrabold text-sky-600 dark:text-sky-400">
                  {fluidFactorPct}% ({Math.round(adjustedDailyFluidMl / Math.max(0.5, weightInput))}{' '}
                  ml/kg/día)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[75, 100, 120, 150].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setFluidFactorPct(pct)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      fluidFactorPct === pct
                        ? 'bg-sky-600 text-white border-sky-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  Concentración de Dextrosa (para TIG)
                </label>
                <span className="text-xs font-extrabold text-teal-600 dark:text-teal-400">
                  Glucosa al {dextrosePct}%
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {[5, 10, 12.5, 15].map((pct) => (
                  <button
                    key={pct}
                    onClick={() => setDextrosePct(pct)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      dextrosePct === pct
                        ? 'bg-teal-600 text-white border-teal-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                Creatinina Sérica (mg/dL) — Fórmula de Schwartz
              </label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                max="15"
                value={creatinineInput}
                onChange={(e) => setCreatinineInput(Math.max(0.1, Number(e.target.value) || 0.1))}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            {/* Antropometría SC comparativa */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Superficie Corporal (SC)
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">Mosteller</span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {bsaMosteller ?? '--'} m²
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 block">
                    Haycock (&lt;15 kg)
                  </span>
                  <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {bsaHaycock ?? '--'} m²
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Resultados en Tarjetas Claras */}
          <div className="lg:col-span-8 space-y-5">
            {/* Tarjeta 1: Holliday-Segar */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                    <Droplets className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      Líquidos de Mantenimiento (Holliday-Segar)
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Regla 100 / 50 / 20 ml/kg/día (Ajustado al {fluidFactorPct}%)
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-extrabold">
                  Basal 100%: {holliday.dailyFluidMl} ml/24h
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60">
                  <span className="text-[11px] font-bold text-sky-700 dark:text-sky-400 uppercase block">
                    Volumen Total 24 h
                  </span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    {adjustedDailyFluidMl} <span className="text-sm font-bold">ml</span>
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                    Bomba de Infusión
                  </span>
                  <span className="text-2xl font-black text-slate-900 dark:text-white">
                    {adjustedHourlyMl} <span className="text-sm font-bold">ml/h</span>
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                  <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase block">
                    Goteo (Normo / Micro)
                  </span>
                  <span className="text-lg font-black text-slate-900 dark:text-white block mt-0.5">
                    {Math.round((adjustedHourlyMl / 3) * 10) / 10} normogotas/min
                  </span>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    ({Math.round(adjustedHourlyMl)} microgotas/min)
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                <p>
                  <strong>Desglose basal:</strong> Primeros 10 kg ({holliday.first10KgMl} ml) +
                  11-20 kg ({holliday.next10KgMl} ml) + &gt;20 kg ({holliday.remainingKgMl} ml).
                </p>
                <p>
                  <strong>Solución sugerida:</strong> {holliday.electrolyteRecommendation}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 flex items-center space-x-1">
                  <BookOpen className="w-3 h-3 flex-shrink-0" />
                  <span>{holliday.citation}</span>
                </p>
              </div>
            </div>

            {/* Tarjeta 2: TIG & TFGe en grid de 2 columnas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* TIG */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      Tasa de Infusión de Glucosa (TIG)
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                      tig.status === 'optimal'
                        ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                        : tig.status === 'low'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300'
                          : 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {tig.status === 'optimal' ? 'Óptimo' : tig.status === 'low' ? 'Bajo' : 'Alto'}
                  </span>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {tig.tigMgKgMin}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    mg / kg / min
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tig.interpretation}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                  {tig.citation}
                </p>
              </div>

              {/* Función Renal Schwartz */}
              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FlaskConical className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      TFGe Schwartz Pediátrica
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${
                      schwartz.requiresRenalAdjustment
                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                    }`}
                  >
                    k = {schwartz.kFactorUsed}
                  </span>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">
                    {schwartz.egfrMlMin173m2}
                  </span>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                    ml / min / 1.73m²
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {schwartz.interpretation}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                  {schwartz.citation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MÓDULO 2: ATLAS DE ESCALAS CLÍNICAS INTERACTIVAS */}
      {subMode === 'scales' && (
        <div className="space-y-6">
          {/* Selector de Escala */}
          <div className="flex flex-wrap gap-2">
            {CLINICAL_SCALES.map((scale) => (
              <button
                key={scale.id}
                onClick={() => setActiveScaleId(scale.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all min-h-[44px] flex items-center space-x-2 ${
                  activeScale.id === scale.id
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <span>{scale.shortName}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full ${
                    activeScale.id === scale.id
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {scale.category}
                </span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Preguntas / Criterios Interactivos */}
            <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs">
              <div className="flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {activeScale.name}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {activeScale.description}
                  </p>
                </div>
                <button
                  onClick={resetActiveScale}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex-shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar</span>
                </button>
              </div>

              <div className="space-y-4">
                {activeScale.parameters.map((param) => {
                  const selectedVal = currentSelections[param.id] ?? param.options[0].score;
                  return (
                    <div key={param.id} className="space-y-2">
                      <label className="block text-xs font-bold text-slate-800 dark:text-slate-200">
                        {param.label}
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {param.options.map((opt) => {
                          const isSelected = selectedVal === opt.score;
                          return (
                            <button
                              key={`${param.id}-${opt.text}`}
                              onClick={() => handleSelectOption(param.id, opt.score)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all min-h-[44px] flex items-center justify-between gap-2 ${
                                isSelected
                                  ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-100 font-bold ring-1 ring-sky-500'
                                  : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                              }`}
                            >
                              <span className="leading-snug">{opt.text}</span>
                              <span
                                className={`px-2 py-0.5 rounded-lg text-[10px] font-black flex-shrink-0 ${
                                  isSelected
                                    ? 'bg-sky-600 text-white'
                                    : 'bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                                }`}
                              >
                                {opt.score >= 0 ? `+${opt.score}` : opt.score}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Resultado e Interpretación en Tiempo Real */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <div
                className={`rounded-3xl border p-6 space-y-4 shadow-xs transition-colors ${interpStyle.container}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                    Puntuación Total
                  </span>
                  <span
                    className={`px-4 py-1.5 rounded-2xl text-xl font-black shadow-xs ${interpStyle.badge}`}
                  >
                    {totalScore} pts
                  </span>
                </div>

                <div className="flex items-start space-x-3 pt-2 border-t border-black/10 dark:border-white/10">
                  {interpStyle.icon}
                  <div className="space-y-1.5">
                    <h3 className="text-base font-extrabold leading-snug">
                      {activeInterpretation.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed opacity-90">
                      <strong>Conducta recomendada:</strong> {activeInterpretation.action}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-2 shadow-xs">
                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-200">
                  <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span className="text-xs font-bold">Referencia y Validación Clínica</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {activeScale.citation}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
