import React, { useState } from 'react';
import { PEDIATRIC_STAGES } from '../data/pediatricStagesData.ts';
import { PatientProfile } from '../types/medical.ts';
import { getAgeInMonths } from '../utils/medicalCalculations.ts';
import { Baby, Sparkles, AlertCircle, Syringe, BookOpen, Heart, ChevronRight } from 'lucide-react';

interface PediatricStagesViewProps {
  patient: PatientProfile;
}

export const PediatricStagesView: React.FC<PediatricStagesViewProps> = ({ patient }) => {
  const patientAgeMonths =
    typeof patient.ageValue === 'number' ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;

  // Encontrar la etapa activa del paciente por defecto
  const defaultStage =
    PEDIATRIC_STAGES.find(
      (s) => patientAgeMonths >= s.minMonths && patientAgeMonths <= s.maxMonths
    ) || PEDIATRIC_STAGES[0];

  const [selectedStageId, setSelectedStageId] = useState<string>(defaultStage.id);

  const activeStage = PEDIATRIC_STAGES.find((s) => s.id === selectedStageId) || defaultStage;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28 md:pb-12 font-sans antialiased transition-colors">
      {/* Encabezado Principal */}
      <div className="border-b border-slate-200/80 dark:border-slate-800 pb-5">
        <div className="flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
          <Baby className="w-4 h-4" />
          <span>Etapas del Desarrollo Pediátrico & Cartilla de Vacunación</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
          Guía Integral del Paciente Pediátrico (0 días a 18 años)
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
          Consulta cambios esperados, hitos psicomotores, cuidados preventivos, enfermedades comunes
          y el <strong>Esquema Nacional de Vacunación de México (CENAPRECE / SSA)</strong> con citas
          textuales y bibliografía oficial para cada etapa.
        </p>
      </div>

      {/* Selector de Etapas Pediátricas (Botones / Píldoras interactivas) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PEDIATRIC_STAGES.map((stage) => {
          const isSelected = selectedStageId === stage.id;
          const isPatientCurrentStage =
            patientAgeMonths >= stage.minMonths && patientAgeMonths <= stage.maxMonths;

          return (
            <button
              key={stage.id}
              onClick={() => setSelectedStageId(stage.id)}
              className={`p-3.5 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20'
                  : 'bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100'
              }`}
            >
              {isPatientCurrentStage && (
                <span
                  className={`absolute -top-2 right-2 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs ${
                    isSelected ? 'bg-amber-400 text-slate-950' : 'bg-sky-600 text-white'
                  }`}
                >
                  Paciente Aquí
                </span>
              )}
              <div>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider block ${
                    isSelected ? 'text-sky-100' : 'text-slate-400 dark:text-slate-500'
                  }`}
                >
                  {stage.ageRangeDisplay}
                </span>
                <h3 className="text-xs font-bold mt-0.5 leading-snug">{stage.name}</h3>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-semibold opacity-90">
                <span>{stage.vaccines.length} vacunas</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* CONTENIDO DE LA ETAPA SELECCIONADA */}
      <div className="space-y-6 animate-fadeIn">
        {/* Banner Informativo de la Etapa */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3 transition-colors">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center space-x-2.5">
              <span className="w-3 h-3 rounded-full bg-sky-600"></span>
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                {activeStage.name} ({activeStage.ageRangeDisplay})
              </h2>
            </div>
            <span className="text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800">
              Criterio Oficial CENAPRECE / NOM-031-SSA2
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {activeStage.overview}
          </p>
        </div>

        {/* Dos Columnas: Cambios e Hitos vs Cuidados Indispensables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Tarjeta: Hitos del Desarrollo y Cambios Esperados */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Cambios Esperados e Hitos del Neurodesarrollo</span>
            </h3>

            <div className="space-y-4">
              {activeStage.milestones.map((milestone, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-2"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                    {milestone.title}:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {milestone.items.map((item, i) => (
                      <li key={i} className="flex items-start space-x-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0"></span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Tarjeta: Cuidados Indispensables y Prevención */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>Cuidados Indispensables, Nutrición y Prevención</span>
            </h3>

            <div className="space-y-4">
              {activeStage.dailyCare.map((care, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-2"
                >
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block">
                    {care.category}:
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                    {care.recommendations.map((rec, i) => (
                      <li key={i} className="flex items-start space-x-2 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enfermedades Más Comunes en Esta Etapa */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>Patologías Más Frecuentes y Signos de Alarma</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeStage.commonIllnesses.map((illness, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 space-y-2"
              >
                <span className="text-xs font-bold text-amber-950 dark:text-amber-200 block">
                  {illness.name}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {illness.description}
                </p>
                <div className="pt-2 border-t border-amber-200/60 dark:border-amber-900/60">
                  <span className="text-[11px] font-bold text-amber-900 dark:text-amber-300 block mb-1">
                    Signos de alarma para acudir a urgencias:
                  </span>
                  <ul className="space-y-0.5 text-[11px] text-amber-900/90 dark:text-amber-200/90">
                    {illness.warningSigns.map((sign, sIdx) => (
                      <li key={sIdx} className="flex items-center space-x-1.5">
                        <span className="w-1 h-1 rounded-full bg-amber-600"></span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ESQUEMA DE VACUNACIÓN OFICIAL EN MÉXICO (Cartilla Nacional de Salud) */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Syringe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Vacunas Aplicables en México (Esquema Nacional CENAPRECE / SSA)</span>
            </h3>
            <span className="text-xs text-teal-800 dark:text-teal-300 font-semibold bg-teal-50 dark:bg-teal-950/60 px-2.5 py-0.5 rounded-full border border-teal-200 dark:border-teal-800">
              Cartilla Nacional de Salud Vigente
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {activeStage.vaccines.map((vac, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-teal-50/40 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-900/60 space-y-2.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-teal-950 dark:text-teal-100">
                      {vac.name}
                    </h4>
                    <span className="text-[11px] text-teal-700 dark:text-teal-300 font-medium block">
                      Protege contra: {vac.disease}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-teal-800 dark:text-teal-200 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800">
                    {vac.routeAndDose.split(' ')[0]}
                  </span>
                </div>

                <div className="bg-white dark:bg-slate-800 p-3 rounded-xl border border-teal-100 dark:border-slate-700 text-xs space-y-1.5 text-slate-700 dark:text-slate-200">
                  <div>
                    <strong className="text-teal-900 dark:text-teal-300">Pauta en México:</strong>{' '}
                    {vac.scheduleMexico}
                  </div>
                  <div>
                    <strong className="text-teal-900 dark:text-teal-300">Dosis y Vía:</strong>{' '}
                    {vac.routeAndDose}
                  </div>
                  {vac.contraindications && (
                    <div className="text-amber-900 dark:text-amber-300 text-[11px]">
                      <strong>Contraindicaciones:</strong> {vac.contraindications}
                    </div>
                  )}
                  {vac.notes && (
                    <div className="text-slate-500 dark:text-slate-400 text-[11px] italic">
                      Nota: {vac.notes}
                    </div>
                  )}
                </div>

                <div className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                  <strong>Cita oficial:</strong> {vac.citation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CITAS TEXTUALES Y BIBLIOGRAFÍA OFICIAL DE ESTA ETAPA */}
        <div className="p-5 rounded-3xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-300 transition-colors">
          <div className="flex items-center space-x-2 text-slate-800 dark:text-slate-200 font-bold uppercase tracking-wider text-[11px]">
            <BookOpen className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
            <span>Citas Textuales y Fuentes Oficiales Consultadas:</span>
          </div>
          <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300 pl-1">
            {activeStage.citations.map((cit, i) => (
              <li key={i}>{cit}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
