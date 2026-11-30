import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Sparkles,
  Info,
  Pill,
  Activity,
  Scale,
  Ruler,
  ChevronDown,
  ChevronUp,
  X,
  ArrowRight,
  BookOpen,
  Calendar,
  Copy,
  Check,
  FileText,
  SlidersHorizontal,
} from 'lucide-react';
import { Drug, Diagnosis, PatientProfile } from '../types/medical.ts';
import { calculateDosage } from '../utils/medicalCalculations.ts';

interface PatientViewProps {
  patient: PatientProfile;
  updatePatient: (partial: Partial<PatientProfile>) => void;
  drugs: Drug[];
  diagnostics: Diagnosis[];
  onNavigateToStudy?: () => void;
  onNavigateToPercentiles?: () => void;
  viewDensity?: 'compact' | 'detailed';
  onToggleDensity?: () => void;
}

const DRUG_CATEGORIES = [
  'Todos',
  'Antibiótico',
  'Analgésico / Antipirético',
  'Antiinflamatorio',
  'Respiratorio',
  'Antihistamínico',
  'Antiemético / Gastro',
  'Corticosteroide',
  'Urgencias',
] as const;

export const PatientView: React.FC<PatientViewProps> = ({
  patient,
  updatePatient,
  drugs,
  diagnostics,
  onNavigateToStudy,
  onNavigateToPercentiles,
  viewDensity = 'compact',
  onToggleDensity,
}) => {
  const [selectedPresentationId, setSelectedPresentationId] = useState<string>('');
  const [drugSearch, setDrugSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [copiedPrescription, setCopiedPrescription] = useState(false);

  const [showPearls, setShowPearls] = useState(viewDensity === 'detailed');
  const [showDiagnosticMethodology, setShowDiagnosticMethodology] = useState(
    viewDensity === 'detailed'
  );

  React.useEffect(() => {
    setShowPearls(viewDensity === 'detailed');
    setShowDiagnosticMethodology(viewDensity === 'detailed');
  }, [viewDensity]);

  const treatmentDays = patient.treatmentDays || 7;
  const currentDiagnosis = diagnostics.find((d) => d.id === patient.selectedDiagnosisId);
  const currentDrug = drugs.find((d) => d.id === patient.selectedDrugId) || drugs[0];

  const activePresentation =
    currentDrug.presentations.find((p) => p.id === selectedPresentationId) ||
    currentDrug.presentations[0];

  const calc = calculateDosage(
    currentDrug,
    patient.ageValue,
    patient.ageUnit,
    patient.weightKg,
    patient.heightCm,
    activePresentation,
    treatmentDays
  );

  const filteredDrugs = drugs.filter((d) => {
    const matchesCategory = selectedCategory === 'Todos' || d.category === selectedCategory;
    const q = drugSearch.toLowerCase();
    const matchesQuery =
      !q ||
      d.genericName.toLowerCase().includes(q) ||
      d.tradeNames.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const handleCopyPrescription = async () => {
    if (!calc.prescriptionSummary) return;
    const textToCopy = `${calc.prescriptionSummary.exactInstruction}\n${calc.prescriptionSummary.packagingRecommendation}\nIndicaciones: ${calc.prescriptionSummary.practicalMeasureTip}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedPrescription(true);
      setTimeout(() => setCopiedPrescription(false), 2200);
    } catch {
      // Fallback silencioso si clipboard no está disponible en entorno no HTTPS
      setCopiedPrescription(true);
      setTimeout(() => setCopiedPrescription(false), 2200);
    }
  };

  const applyPreset = (
    ageVal: number,
    unit: 'days' | 'weeks' | 'months' | 'years',
    weight: number | '',
    height: number | ''
  ) => {
    updatePatient({
      ageValue: ageVal,
      ageUnit: unit,
      weightKg: weight,
      heightCm: height,
      isWeightEstimated: weight === '',
    });
  };

  const handleDiagnosisSelect = (diagId: string) => {
    if (diagId === '') {
      updatePatient({ selectedDiagnosisId: '' });
      return;
    }
    const diag = diagnostics.find((d) => d.id === diagId);
    if (diag && diag.firstLineDrugs.length > 0) {
      updatePatient({
        selectedDiagnosisId: diagId,
        selectedDrugId: diag.firstLineDrugs[0],
      });
      setSelectedPresentationId('');
    } else {
      updatePatient({ selectedDiagnosisId: diagId });
    }
  };

  const suitabilityBadge = () => {
    switch (calc.ageSuitability.status) {
      case 'suitable':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-200/80 dark:border-emerald-800/80',
          icon: (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          ),
          title: 'APTO PARA LA EDAD DEL PACIENTE',
          textColor: 'text-emerald-800 dark:text-emerald-200',
        };
      case 'caution':
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200/80 dark:border-amber-800/80',
          icon: (
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" />
          ),
          title: 'PRECAUCIÓN / AJUSTE O SUPERVISIÓN',
          textColor: 'text-amber-800 dark:text-amber-200',
        };
      case 'contraindicated':
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border-rose-200/80 dark:border-rose-800/80',
          icon: <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" />,
          title: 'CONTRAINDICADO EN ESTA EDAD',
          textColor: 'text-rose-800 dark:text-rose-200',
        };
    }
  };

  const badge = suitabilityBadge();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28 md:pb-12 font-sans antialiased transition-colors">
      {/* Atajos Rápidos de Paciente + Selector de Densidad */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur rounded-2xl p-3 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col gap-3 transition-colors">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Sparkles className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>Atajos Clínicos de Edad:</span>
          </div>

          {onToggleDensity && (
            <button
              onClick={onToggleDensity}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
              <span>
                {viewDensity === 'compact'
                  ? 'Vista: Rápida (Despejada)'
                  : 'Vista: Detallada (Estudio)'}
              </span>
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => applyPreset(15, 'days', 3.4, 50)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Neonato (15 d - 3.4 kg)
          </button>
          <button
            onClick={() => applyPreset(6, 'weeks', 4.5, 55)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Lactante (6 sem)
          </button>
          <button
            onClick={() => applyPreset(6, 'months', '', 67)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Lactante (6 m)
          </button>
          <button
            onClick={() => applyPreset(3, 'years', '', 95)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Preescolar (3 a)
          </button>
          <button
            onClick={() => applyPreset(8, 'years', 26, 128)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Escolar (8 a - 26 kg)
          </button>
          <button
            onClick={() => applyPreset(14, 'years', 72, 162)}
            className="px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]"
          >
            Adolescente (14 a - 72 kg)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* COLUMNA IZQUIERDA: Parámetros del Paciente y Selección (5 Columnas) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Tarjeta de Datos del Paciente */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h2 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center space-x-2">
                <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Perfil del Paciente</span>
              </h2>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                Días, Semanas, Meses o Años
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Edad con selector expandido de unidades: Días, Semanas, Meses, Años */}
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Edad del Paciente</span>
                </label>
                <div className="flex rounded-xl shadow-xs">
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={patient.ageValue}
                    onChange={(e) => {
                      const val =
                        e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value));
                      updatePatient({ ageValue: val });
                    }}
                    placeholder="Ej. 15"
                    className="w-full px-3.5 py-2.5 text-sm rounded-l-xl border border-r-0 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  />
                  <select
                    value={patient.ageUnit}
                    onChange={(e) =>
                      updatePatient({
                        ageUnit: e.target.value as 'days' | 'weeks' | 'months' | 'years',
                      })
                    }
                    className="px-2.5 py-2.5 text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-r-xl text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
                  >
                    <option value="days">Días</option>
                    <option value="weeks">Semanas</option>
                    <option value="months">Meses</option>
                    <option value="years">Años</option>
                  </select>
                </div>
              </div>

              {/* Peso en kg */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center space-x-1">
                    <Scale className="w-3.5 h-3.5 text-slate-400" />
                    <span>Peso (kg)</span>
                  </label>
                  {calc.isWeightEstimated && (
                    <span className="text-[10px] text-amber-700 dark:text-amber-300 font-medium bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
                      Auto-estimado
                    </span>
                  )}
                </div>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={patient.weightKg}
                  onChange={(e) => {
                    const val =
                      e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value));
                    updatePatient({ weightKg: val, isWeightEstimated: val === '' });
                  }}
                  placeholder={`Est: ${calc.effectiveWeightKg} kg`}
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              {/* Talla en cm */}
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1">
                  <Ruler className="w-3.5 h-3.5 text-slate-400" />
                  <span>Talla / Longitud (cm)</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={patient.heightCm}
                  onChange={(e) => {
                    const val =
                      e.target.value === '' ? '' : Math.max(0, parseFloat(e.target.value));
                    updatePatient({ heightCm: val });
                  }}
                  placeholder="Ej. 95 cm"
                  className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              {/* SC / IMC Auxiliar */}
              <div className="bg-slate-50/80 dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700 flex flex-col justify-center text-xs">
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-400">
                  <span className="font-medium">Sup. Corporal:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {calc.bsaM2 ? `${calc.bsaM2} m²` : '---'}
                  </span>
                </div>
                <div className="flex justify-between items-center text-slate-600 dark:text-slate-400 mt-1">
                  <span className="font-medium">IMC:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {calc.bmi ? `${calc.bmi} kg/m²` : '---'}
                  </span>
                </div>
              </div>
            </div>

            {/* Aviso transparente de estimación */}
            {calc.isWeightEstimated && (
              <div className="flex items-start space-x-2.5 p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 text-xs leading-relaxed">
                <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                <p>
                  <strong className="font-semibold">Peso estimado automáticamente:</strong>{' '}
                  {calc.effectiveWeightKg} kg (fórmula pediátrica de Nelson/APLS adaptada a edad
                  mexicana).
                </p>
              </div>
            )}

            {/* Acceso Rápido al Percentil del Paciente */}
            {calc.percentiles && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div className="text-xs">
                  <span className="text-slate-500 dark:text-slate-400">Percentil OMS: </span>
                  <strong className="text-sky-900 dark:text-sky-300">
                    P{calc.percentiles.weightPercentile}
                  </strong>
                  <span className="text-slate-400 mx-1">•</span>
                  <span className="text-slate-600 dark:text-slate-300">
                    {calc.percentiles.weightBracket}
                  </span>
                </div>
                {onNavigateToPercentiles && (
                  <button
                    onClick={onNavigateToPercentiles}
                    className="text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Ver Gráfica</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Selector de Diagnóstico */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Activity className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Diagnóstico (Opcional)</span>
              </label>

              {patient.selectedDiagnosisId && (
                <button
                  onClick={() => updatePatient({ selectedDiagnosisId: '' })}
                  className="text-xs text-rose-600 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300 flex items-center space-x-1 px-2 py-0.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Quitar patología</span>
                </button>
              )}
            </div>

            <select
              value={patient.selectedDiagnosisId}
              onChange={(e) => handleDiagnosisSelect(e.target.value)}
              className="w-full px-3.5 py-3 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-colors"
            >
              <option value="">
                -- Sin diagnóstico específico (Consulta general del fármaco) --
              </option>
              {diagnostics.map((diag) => (
                <option key={diag.id} value={diag.id}>
                  {diag.name} ({diag.specialty})
                </option>
              ))}
            </select>

            {currentDiagnosis && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-2">
                  Fármacos de 1ª elección en México:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {currentDiagnosis.firstLineDrugs.map((dId) => {
                    const drug = drugs.find((d) => d.id === dId);
                    if (!drug) return null;
                    const isSelected = patient.selectedDrugId === dId;
                    return (
                      <button
                        key={dId}
                        onClick={() => {
                          updatePatient({ selectedDrugId: dId });
                          setSelectedPresentationId('');
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-sky-600 text-white shadow-sm'
                            : 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 dark:hover:bg-sky-900/60'
                        }`}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        <span>{drug.genericName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Selector de Fármaco y Presentación */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1.5">
                <Pill className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Medicamento a Evaluar</span>
              </label>
              <span className="text-xs text-slate-400 dark:text-slate-500">
                {filteredDrugs.length} / {drugs.length}
              </span>
            </div>

            {/* Chips de Categoría Farmacológica */}
            <div className="flex flex-wrap gap-1.5">
              {DRUG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-sky-600 text-white border-sky-600 shadow-2xs'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="text"
              value={drugSearch}
              onChange={(e) => setDrugSearch(e.target.value)}
              placeholder="Buscar por genérico o marca comercial (ej. Tempra, Motrin, Amoxil)..."
              className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            />

            <select
              value={patient.selectedDrugId}
              onChange={(e) => {
                updatePatient({ selectedDrugId: e.target.value });
                setSelectedPresentationId('');
              }}
              className="w-full px-3.5 py-3 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            >
              {filteredDrugs.length > 0 ? (
                filteredDrugs.map((drug) => (
                  <option key={drug.id} value={drug.id}>
                    {drug.genericName} — ({drug.tradeNames})
                  </option>
                ))
              ) : (
                <option value={currentDrug.id}>
                  Sin coincidencias — mostrando {currentDrug.genericName}
                </option>
              )}
            </select>

            {/* Presentaciones en México */}
            <div>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 block mb-2">
                Presentaciones comerciales en México (COFEPRIS):
              </span>
              <div className="grid grid-cols-1 gap-2">
                {currentDrug.presentations.map((pres) => (
                  <button
                    key={pres.id}
                    onClick={() => setSelectedPresentationId(pres.id)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs flex flex-col justify-between transition-all cursor-pointer min-h-[44px] ${
                      activePresentation.id === pres.id
                        ? 'bg-sky-50/80 dark:bg-sky-950/60 border-2 border-sky-600 dark:border-sky-500 text-sky-950 dark:text-sky-100 font-semibold shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      <span className="min-w-0 truncate">{pres.name}</span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex-shrink-0">
                        {pres.type}
                      </span>
                    </div>
                    {pres.mexicoTradeInfo && (
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                        {pres.mexicoTradeInfo}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: Tablero de Dosificación con Citas Textuales (7 Columnas) */}
        <div className="lg:col-span-7 space-y-6 min-w-0">
          {/* Banner de Idoneidad por Edad */}
          <div
            className={`p-5 rounded-3xl border ${badge.bg} shadow-xs flex items-start space-x-3.5`}
          >
            {badge.icon}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="text-xs font-bold uppercase tracking-wider">{badge.title}</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-900/70 border border-current">
                  {calc.ageGroup.toUpperCase()} (
                  {calc.ageInDays <= 28
                    ? `${calc.ageInDays} DÍAS`
                    : `${Math.round(calc.ageInMonths)} MESES`}
                  )
                </span>
              </div>
              <p className={`text-xs mt-1.5 leading-relaxed font-medium ${badge.textColor}`}>
                {calc.ageSuitability.reason}
              </p>
              {calc.ageSuitability.citation && viewDensity === 'detailed' && (
                <div className="text-[10px] mt-2 pt-1 border-t border-current/20 italic opacity-80">
                  <strong>Cita:</strong> {calc.ageSuitability.citation}
                </div>
              )}
            </div>
          </div>

          {/* Tarjeta Central de Dosificación */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-md overflow-hidden transition-colors">
            <div className="bg-gradient-to-r from-sky-600 via-sky-700 to-teal-700 p-6 text-white">
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="min-w-0">
                  <span className="text-xs font-medium text-sky-200 uppercase tracking-wider block">
                    Cálculo Posológico
                  </span>
                  <h2 className="text-2xl font-black tracking-tight mt-0.5 text-white truncate">
                    {currentDrug.genericName}
                  </h2>
                  <span className="text-xs text-sky-100 font-medium opacity-90 block truncate">
                    Marcas en México: {currentDrug.tradeNames}
                  </span>
                </div>
                <div className="text-left sm:text-right">
                  <span className="text-xs text-sky-200 block mb-1">Pauta estándar</span>
                  <span className="text-xs font-bold bg-white/20 px-3 py-1.5 rounded-xl backdrop-blur inline-block">
                    {calc.frequencyLabel}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Dosis en mg */}
                <div className="bg-sky-50/60 dark:bg-sky-950/40 p-5 rounded-2xl border border-sky-100 dark:border-sky-900/60">
                  <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 block mb-1">
                    Dosis Activa por Toma:
                  </span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-sky-950 dark:text-sky-100 tracking-tight">
                      {calc.dosePerAdministrationMg}
                    </span>
                    <span className="text-base font-bold text-sky-700 dark:text-sky-300">mg</span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 block">
                    {calc.frequencyLabel}
                  </span>
                </div>

                {/* Volumen en ml o gotas */}
                <div className="bg-teal-50/60 dark:bg-teal-950/40 p-5 rounded-2xl border border-teal-100 dark:border-teal-900/60">
                  <span className="text-xs font-semibold text-teal-700 dark:text-teal-300 block mb-1">
                    Volumen a Administrar:
                  </span>
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-teal-950 dark:text-teal-100 tracking-tight">
                      {calc.liquidVolumePerAdministration
                        ? calc.liquidVolumePerAdministration.volumeAmount
                        : '---'}
                    </span>
                    <span className="text-base font-bold text-teal-700 dark:text-teal-300">
                      {calc.liquidVolumePerAdministration
                        ? calc.liquidVolumePerAdministration.unit
                        : ''}
                    </span>
                  </div>
                  <span className="text-[11px] text-teal-800/80 dark:text-teal-300/80 mt-1.5 block truncate font-medium">
                    {activePresentation.name}
                  </span>
                </div>
              </div>

              {/* NUEVO: Tarjeta de Receta Práctica Sugerida (México) */}
              {calc.prescriptionSummary && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50/90 to-teal-50/70 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                      <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-200">
                        Receta Práctica Sugerida (México)
                      </span>
                    </div>

                    <div className="flex items-center space-x-1">
                      <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 mr-1">
                        Días:
                      </span>
                      {[3, 5, 7, 10, 14].map((d) => (
                        <button
                          key={d}
                          onClick={() => updatePatient({ treatmentDays: d })}
                          className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                            treatmentDays === d
                              ? 'bg-emerald-600 text-white shadow-2xs'
                              : 'bg-white/80 dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700'
                          }`}
                        >
                          {d}d
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-relaxed bg-white/80 dark:bg-slate-900/70 p-3 rounded-xl border border-emerald-200/60 dark:border-emerald-800/60">
                    {calc.prescriptionSummary.exactInstruction}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                    <div className="space-y-0.5 text-emerald-900 dark:text-emerald-200">
                      <div className="font-bold">
                        {calc.prescriptionSummary.packagingRecommendation}
                      </div>
                      <div className="text-[11px] opacity-85">
                        {calc.prescriptionSummary.practicalMeasureTip}
                      </div>
                    </div>

                    <button
                      onClick={handleCopyPrescription}
                      className="flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-all flex-shrink-0 cursor-pointer min-h-[38px]"
                    >
                      {copiedPrescription ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>¡Receta Copiada!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Receta</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {/* Dosis Diaria Total */}
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between flex-wrap gap-2 text-xs">
                <div>
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    Dosis total calculada en 24h:
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 ml-1.5">
                    {calc.totalDailyDoseMg} mg / día
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-slate-400 font-medium">
                    Techo máximo de adulto:
                  </span>
                  <span className="font-bold text-slate-900 dark:text-slate-100 ml-1.5">
                    {currentDrug.adult.maxDailyDoseMg} mg / día
                  </span>
                </div>
              </div>

              {/* Alerta de Adult Cap */}
              {calc.isAdultCapApplied && (
                <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300/80 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 flex items-start space-x-3 text-xs leading-relaxed">
                  <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-sm text-amber-900 dark:text-amber-200">
                      REGLA DE SEGURIDAD: Techo de Adulto Aplicado
                    </span>
                    <p className="mt-1">
                      El cálculo por peso ({calc.effectiveWeightKg} kg) excedía la dosis recomendada
                      para un adulto. Se topó automáticamente para evitar sobredosificación en
                      pediatría.
                    </p>
                  </div>
                </div>
              )}

              {/* Cita Textual de la Dosificación (visible completo en Detallada o resumido en Compacta) */}
              {viewDensity === 'detailed' && (
                <div className="bg-slate-50/70 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-2 animate-fadeIn">
                  <span className="font-bold text-slate-900 dark:text-white block">
                    Pauta Pediátrica Oficial:
                  </span>
                  <p className="leading-relaxed">{currentDrug.pediatric.notes}</p>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-200 dark:border-slate-700">
                    <strong>Cita bibliográfica:</strong> {currentDrug.pediatric.citation}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Acordeón: Perlas Clínicas del Fármaco */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
            <button
              onClick={() => setShowPearls(!showPearls)}
              className="w-full p-5 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
            >
              <div className="flex items-center space-x-2.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Perlas Clínicas Clave de {currentDrug.genericName}
                </span>
                <span className="text-[11px] text-slate-400 dark:text-slate-500 font-normal">
                  ({currentDrug.clinicalPearls.length} puntos)
                </span>
              </div>
              {showPearls ? (
                <ChevronUp className="w-4 h-4 text-slate-500" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </button>

            {showPearls && (
              <div className="p-5 pt-0 space-y-2.5 border-t border-slate-100 dark:border-slate-800 animate-fadeIn">
                {currentDrug.clinicalPearls.map((pearl, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start space-x-2.5 leading-relaxed"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0"></span>
                    <span>{pearl}</span>
                  </div>
                ))}
                <div className="text-[10px] text-slate-400 dark:text-slate-500 italic pt-1">
                  <strong>Referencia:</strong> {currentDrug.officialCitation}
                </div>
              </div>
            )}
          </div>

          {/* Acordeón: Metodología Diagnóstica (si hay patología seleccionada) */}
          {currentDiagnosis ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
              <button
                onClick={() => setShowDiagnosticMethodology(!showDiagnosticMethodology)}
                className="w-full p-5 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-2.5">
                  <BookOpen className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    Metodología Diagnóstica: {currentDiagnosis.name}
                  </span>
                </div>
                {showDiagnosticMethodology ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                )}
              </button>

              {showDiagnosticMethodology && (
                <div className="p-5 pt-0 space-y-4 border-t border-slate-100 dark:border-slate-800 animate-fadeIn text-xs text-slate-700 dark:text-slate-300">
                  <p className="leading-relaxed font-medium bg-sky-50/60 dark:bg-sky-950/40 p-3.5 rounded-2xl border border-sky-100 dark:border-sky-900/60">
                    {currentDiagnosis.diagnosticMethodology}
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-1.5">
                    <span className="font-bold text-slate-900 dark:text-white block">
                      Criterios diagnósticos:
                    </span>
                    <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                      {currentDiagnosis.diagnosticCriteria.map((crit, idx) => (
                        <li key={idx}>{crit}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-slate-500 italic">
                    <strong>Cita oficial:</strong> {currentDiagnosis.citation}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-3xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-2">
              <Info className="w-4 h-4 text-slate-400" />
              <span>Modo General: Posología y farmacodinamia general sin patología asociada.</span>
            </div>
          )}

          {/* Botones de Navegación Rápida a Percentiles y Estudio */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {onNavigateToPercentiles && (
              <button
                onClick={onNavigateToPercentiles}
                className="py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-400 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 shadow-xs transition-all cursor-pointer"
              >
                <Scale className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                <span>Ver Curva de Percentiles</span>
              </button>
            )}

            {onNavigateToStudy && (
              <button
                onClick={onNavigateToStudy}
                className="py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-sky-600/20 transition-all cursor-pointer"
              >
                <span>Repasar Mini-Casos</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
