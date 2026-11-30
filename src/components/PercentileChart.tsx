import React, { useState } from 'react';
import {
  WHO_WEIGHT_FOR_AGE,
  WHO_HEIGHT_FOR_AGE,
  WHO_BMI_FOR_AGE,
  evaluatePercentile,
  getAgeInMonths,
  getAgeInDays,
} from '../utils/medicalCalculations.ts';
import { PatientProfile } from '../types/medical.ts';
import { Scale, Ruler, Activity, BookOpen, Sparkles, CheckCircle2 } from 'lucide-react';

interface PercentileChartProps {
  patient: PatientProfile;
  effectiveWeightKg: number;
}

export const PercentileChart: React.FC<PercentileChartProps> = ({ patient, effectiveWeightKg }) => {
  const [selectedMetric, setSelectedMetric] = useState<'weight' | 'height' | 'bmi'>('weight');

  const ageMonths =
    typeof patient.ageValue === 'number' ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;
  const ageDays =
    typeof patient.ageValue === 'number' ? getAgeInDays(patient.ageValue, patient.ageUnit) : 1095;

  const currentHeight =
    typeof patient.heightCm === 'number' && patient.heightCm > 0
      ? patient.heightCm
      : selectedMetric === 'height'
        ? 95
        : 95;

  const currentBmi =
    currentHeight > 0 && effectiveWeightKg > 0
      ? Math.round((effectiveWeightKg / (currentHeight / 100) ** 2) * 10) / 10
      : 16.0;

  // Seleccionar tabla y valor
  let table = WHO_WEIGHT_FOR_AGE;
  let patientValue = effectiveWeightKg;
  let yAxisLabel = 'Peso (kg)';
  let minVal = 0;
  let maxVal = 55;

  if (selectedMetric === 'height') {
    table = WHO_HEIGHT_FOR_AGE;
    patientValue = currentHeight;
    yAxisLabel = 'Talla (cm)';
    minVal = 40;
    maxVal = 160;
  } else if (selectedMetric === 'bmi') {
    table = WHO_BMI_FOR_AGE;
    patientValue = currentBmi;
    yAxisLabel = 'IMC (kg/m²)';
    minVal = 12;
    maxVal = 26;
  }

  // Evaluación clínica
  const evalResult = evaluatePercentile(selectedMetric, patientValue, ageMonths);

  // Dimensiones del gráfico SVG
  const width = 640;
  const height = 340;
  const padding = { top: 30, right: 35, bottom: 45, left: 55 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;

  const minAge = table[0].ageMonths;
  const maxAge = table[table.length - 1].ageMonths;

  // Funciones de mapeo a coordenadas SVG
  const getX = (m: number) => padding.left + ((m - minAge) / (maxAge - minAge)) * graphWidth;
  const getY = (v: number) =>
    padding.top + graphHeight - ((v - minVal) / (maxVal - minVal)) * graphHeight;

  // Generar paths SVG para cada percentil
  const generatePath = (key: 'p3' | 'p15' | 'p50' | 'p85' | 'p97') => {
    return table
      .map(
        (pt, i) =>
          `${i === 0 ? 'M' : 'L'} ${getX(pt.ageMonths).toFixed(1)} ${getY(pt[key]).toFixed(1)}`
      )
      .join(' ');
  };

  // Coordenadas del punto del paciente
  const clampedPatientAge = Math.max(minAge, Math.min(ageMonths, maxAge));
  const patientX = getX(clampedPatientAge);
  const patientY = getY(Math.max(minVal, Math.min(patientValue, maxVal)));

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-md space-y-6 transition-colors">
      {/* Encabezado y Selector de Métrica */}
      <div className="flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
        <div>
          <div className="flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Curvas de Crecimiento OMS / México</span>
          </div>
          <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            Percentilación Antropométrica Pediátrica
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Posición percentilar exacta del paciente sobre los Patrones Oficiales de la OMS y
            NOM-008-SSA3
          </p>
        </div>

        {/* Selector de Curva: Peso / Talla / IMC */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setSelectedMetric('weight')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
              selectedMetric === 'weight'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Peso / Edad</span>
          </button>

          <button
            onClick={() => setSelectedMetric('height')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
              selectedMetric === 'height'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Ruler className="w-3.5 h-3.5" />
            <span>Talla / Edad</span>
          </button>

          <button
            onClick={() => setSelectedMetric('bmi')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
              selectedMetric === 'bmi'
                ? 'bg-sky-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>IMC / Edad</span>
          </button>
        </div>
      </div>

      {/* Tarjeta de Diagnóstico Percentilar del Paciente */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Percentil y Rango */}
        <div className="bg-sky-50/70 dark:bg-sky-950/40 p-4 rounded-2xl border border-sky-100 dark:border-sky-900/60 flex flex-col justify-between">
          <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 block">
            Percentil Calculado del Paciente:
          </span>
          <div className="flex items-baseline space-x-2 my-1">
            <span className="text-3xl font-black text-sky-950 dark:text-sky-100">
              P{evalResult.percentile}
            </span>
            <span className="text-xs font-bold text-sky-700 dark:text-sky-300 bg-white/80 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800">
              {evalResult.bracketLabel}
            </span>
          </div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400">
            Edad:{' '}
            {ageDays <= 28
              ? `${ageDays} días`
              : ageMonths < 24
                ? `${Math.round(ageMonths)} meses`
                : `${(ageMonths / 12).toFixed(1)} años`}{' '}
            • Valor: {patientValue}{' '}
            {selectedMetric === 'height' ? 'cm' : selectedMetric === 'weight' ? 'kg' : 'kg/m²'}
          </span>
        </div>

        {/* Interpretación Clínica */}
        <div className="bg-emerald-50/70 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/60 flex flex-col justify-between md:col-span-2">
          <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Diagnóstico Antropométrico según Guía:</span>
          </div>
          <p className="text-sm font-extrabold text-emerald-950 dark:text-emerald-100 my-1">
            {evalResult.interpretation}
          </p>
          <div className="flex items-center space-x-1 text-[11px] text-emerald-800/80 dark:text-emerald-300/80">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Rango óptimo para desarrollo neuropsicomotor saludable: P15 a P85.</span>
          </div>
        </div>
      </div>

      {/* Gráfico SVG Responsivo Interactivo */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[550px]">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto bg-slate-50/50 dark:bg-slate-950/80 rounded-2xl border border-slate-200 dark:border-slate-800"
          >
            {/* Cuadrícula horizontal y etiquetas de Y */}
            {[0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
              const val = minVal + pct * (maxVal - minVal);
              const y = getY(val);
              return (
                <g key={i}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={width - padding.right}
                    y2={y}
                    stroke="currentColor"
                    className="text-slate-200 dark:text-slate-800"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padding.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="text-[10px] fill-slate-400 dark:fill-slate-500 font-medium"
                  >
                    {Math.round(val)}
                  </text>
                </g>
              );
            })}

            {/* Cuadrícula vertical y etiquetas de X (Edad en meses / años) */}
            {table
              .filter((_, idx) => idx % 2 === 0)
              .map((pt, i) => {
                const x = getX(pt.ageMonths);
                const label = pt.ageMonths < 24 ? `${pt.ageMonths}m` : `${pt.ageMonths / 12}a`;
                return (
                  <g key={i}>
                    <line
                      x1={x}
                      y1={padding.top}
                      x2={x}
                      y2={height - padding.bottom}
                      stroke="currentColor"
                      className="text-slate-200 dark:text-slate-800"
                      strokeDasharray="3 3"
                    />
                    <text
                      x={x}
                      y={height - padding.bottom + 18}
                      textAnchor="middle"
                      className="text-[10px] fill-slate-500 dark:fill-slate-400 font-semibold"
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

            {/* Banda normal P15 - P85 sombreada */}
            <path
              d={`${generatePath('p15')} ${table
                .slice()
                .reverse()
                .map((pt) => `L ${getX(pt.ageMonths).toFixed(1)} ${getY(pt.p85).toFixed(1)}`)
                .join(' ')} Z`}
              className="fill-sky-100 dark:fill-sky-900/30"
              opacity="0.4"
            />

            {/* Curvas de percentiles */}
            <path
              d={generatePath('p97')}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.8"
            />
            <path d={generatePath('p85')} fill="none" stroke="#f59e0b" strokeWidth="1.8" />
            <path d={generatePath('p50')} fill="none" stroke="#0284c7" strokeWidth="2.5" />
            <path d={generatePath('p15')} fill="none" stroke="#f59e0b" strokeWidth="1.8" />
            <path
              d={generatePath('p3')}
              fill="none"
              stroke="#f43f5e"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              opacity="0.8"
            />

            {/* Etiquetas de las curvas en el extremo derecho */}
            <text
              x={width - padding.right + 4}
              y={getY(table[table.length - 1].p97) + 3}
              className="text-[9px] fill-rose-600 dark:fill-rose-400 font-bold"
            >
              P97
            </text>
            <text
              x={width - padding.right + 4}
              y={getY(table[table.length - 1].p85) + 3}
              className="text-[9px] fill-amber-600 dark:fill-amber-400 font-bold"
            >
              P85
            </text>
            <text
              x={width - padding.right + 4}
              y={getY(table[table.length - 1].p50) + 3}
              className="text-[9px] fill-sky-700 dark:fill-sky-400 font-extrabold"
            >
              P50
            </text>
            <text
              x={width - padding.right + 4}
              y={getY(table[table.length - 1].p15) + 3}
              className="text-[9px] fill-amber-600 dark:fill-amber-400 font-bold"
            >
              P15
            </text>
            <text
              x={width - padding.right + 4}
              y={getY(table[table.length - 1].p3) + 3}
              className="text-[9px] fill-rose-600 dark:fill-rose-400 font-bold"
            >
              P3
            </text>

            {/* PUNTO DEL PACIENTE ACTUAL (Coordenada x, y) */}
            <g className="transition-all duration-300">
              {/* Círculo pulsante exterior */}
              <circle
                cx={patientX}
                cy={patientY}
                r="10"
                fill="#0284c7"
                opacity="0.25"
                className="animate-pulse"
              />
              {/* Punto central */}
              <circle
                cx={patientX}
                cy={patientY}
                r="5"
                fill="#0284c7"
                stroke="#ffffff"
                strokeWidth="2"
              />
              {/* Etiqueta del punto */}
              <rect
                x={patientX - 35}
                y={patientY - 26}
                width="70"
                height="18"
                rx="6"
                className="fill-slate-900 dark:fill-slate-800"
                opacity="0.95"
              />
              <text
                x={patientX}
                y={patientY - 14}
                textAnchor="middle"
                className="text-[10px] fill-white font-bold"
              >
                Paciente P{evalResult.percentile}
              </text>
            </g>

            {/* Título de eje Y */}
            <text
              x={padding.left - 10}
              y={padding.top - 12}
              textAnchor="start"
              className="text-[10px] fill-slate-500 dark:fill-slate-400 font-bold uppercase tracking-wider"
            >
              {yAxisLabel}
            </text>

            {/* Título de eje X */}
            <text
              x={width / 2}
              y={height - 8}
              textAnchor="middle"
              className="text-[10px] fill-slate-500 dark:fill-slate-400 font-semibold"
            >
              Edad (meses / años)
            </text>
          </svg>
        </div>
      </div>

      {/* Leyenda y Cita Textual de la Fuente */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center space-x-3 text-slate-600 dark:text-slate-300 flex-wrap gap-y-1">
          <span className="font-semibold text-slate-700 dark:text-slate-200">Leyenda:</span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span>
            <span>P50 (Mediana)</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
            <span>P15 - P85 (Normal)</span>
          </span>
          <span className="flex items-center space-x-1">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span>
            <span>P3 / P97 (Extremos)</span>
          </span>
        </div>

        <div className="flex items-start space-x-2 text-[11px] text-slate-500 dark:text-slate-400 italic max-w-md">
          <BookOpen className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Cita Textual:</strong> {evalResult.citation}
          </span>
        </div>
      </div>
    </div>
  );
};
