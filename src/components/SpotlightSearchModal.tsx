import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  Pill,
  Stethoscope,
  Calculator,
  Baby,
  BookOpen,
  Scale,
  ArrowRight,
} from 'lucide-react';
import { Drug, Diagnosis, ClinicalPearlItem, ActiveTabType } from '../types/medical.ts';
import { CLINICAL_SCALES } from '../data/clinicalScalesData.ts';
import { PEDIATRIC_STAGES } from '../data/pediatricStagesData.ts';

interface SpotlightResult {
  id: string;
  type: 'drug' | 'diagnosis' | 'scale' | 'calculator' | 'stage' | 'pearl';
  title: string;
  subtitle: string;
  badge: string;
  action: () => void;
}

interface SpotlightSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  drugs: Drug[];
  diagnostics: Diagnosis[];
  pearls: ClinicalPearlItem[];
  onSelectDrug: (drugId: string) => void;
  onSelectDiagnosis: (diagId: string) => void;
  onSelectScale: (scaleId: string) => void;
  onNavigateTab: (tab: ActiveTabType) => void;
}

export const SpotlightSearchModal: React.FC<SpotlightSearchModalProps> = ({
  isOpen,
  onClose,
  drugs,
  diagnostics,
  pearls,
  onSelectDrug,
  onSelectDiagnosis,
  onSelectScale,
  onNavigateTab,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const allItems: SpotlightResult[] = useMemo(() => {
    const list: SpotlightResult[] = [];

    drugs.forEach((d) => {
      list.push({
        id: `drug-${d.id}`,
        type: 'drug',
        title: `${d.genericName} (${d.tradeNames})`,
        subtitle: `${d.category} • ${d.indications.slice(0, 2).join(', ')}`,
        badge: 'Fármaco',
        action: () => {
          onSelectDrug(d.id);
          onNavigateTab('patient');
          onClose();
        },
      });
    });

    diagnostics.forEach((diag) => {
      list.push({
        id: `diag-${diag.id}`,
        type: 'diagnosis',
        title: diag.name,
        subtitle: `${diag.specialty} • ${diag.symptoms.slice(0, 2).join(', ')}`,
        badge: 'Diagnóstico',
        action: () => {
          onSelectDiagnosis(diag.id);
          onNavigateTab('patient');
          onClose();
        },
      });
    });

    CLINICAL_SCALES.forEach((s) => {
      list.push({
        id: `scale-${s.id}`,
        type: 'scale',
        title: s.name,
        subtitle: `${s.category} • ${s.description.slice(0, 75)}...`,
        badge: 'Escala',
        action: () => {
          onSelectScale(s.id);
          onNavigateTab('calculators');
          onClose();
        },
      });
    });

    list.push(
      {
        id: 'calc-holliday',
        type: 'calculator',
        title: 'Holliday-Segar (Líquidos Basales), TIG y TFGe Schwartz',
        subtitle: 'Cálculo de hidratación parenteral 100/50/20, dextrosa neonatal y función renal',
        badge: 'Calculadora',
        action: () => {
          onNavigateTab('calculators');
          onClose();
        },
      },
      {
        id: 'calc-percentiles',
        type: 'calculator',
        title: 'Curvas de Percentiles OMS (Peso, Talla, IMC)',
        subtitle: 'Evaluación somatométrica gráfica interactiva',
        badge: 'OMS',
        action: () => {
          onNavigateTab('percentiles');
          onClose();
        },
      }
    );

    PEDIATRIC_STAGES.forEach((st) => {
      const vaccineNames = st.vaccines.map((v) => v.name).join(', ');
      list.push({
        id: `stage-${st.id}`,
        type: 'stage',
        title: `${st.name} (${st.ageRangeDisplay})`,
        subtitle: vaccineNames ? `Vacunas CENAPRECE: ${vaccineNames}` : st.overview.slice(0, 80),
        badge: 'Etapa / Vacuna',
        action: () => {
          onNavigateTab('stages');
          onClose();
        },
      });
    });

    pearls.forEach((p) => {
      list.push({
        id: `pearl-${p.id}`,
        type: 'pearl',
        title: p.title,
        subtitle: `${p.category} • ${p.summary.slice(0, 80)}...`,
        badge: 'Perla Clínica',
        action: () => {
          onNavigateTab('study');
          onClose();
        },
      });
    });

    return list;
  }, [
    drugs,
    diagnostics,
    pearls,
    onSelectDrug,
    onSelectDiagnosis,
    onSelectScale,
    onNavigateTab,
    onClose,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [query, allItems]);

  if (!isOpen) return null;

  const getIcon = (type: SpotlightResult['type']) => {
    switch (type) {
      case 'drug':
        return <Pill className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'diagnosis':
        return <Stethoscope className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
      case 'scale':
      case 'calculator':
        return <Calculator className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'stage':
        return <Baby className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'pearl':
        return <BookOpen className="w-4 h-4 text-teal-600 dark:text-teal-400" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Barra de Búsqueda */}
        <div className="flex items-center px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3">
          <Search className="w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar fármaco, patología, vacuna, Silverman, Holliday-Segar..."
            className="flex-1 min-w-0 bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Cerrar buscador"
            className="p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Lista de Resultados */}
        <div className="overflow-y-auto p-2.5 sm:p-3 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <Scale className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Sin coincidencias para "{query}"
              </p>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Prueba con "Amoxicilina", "Otitis", "Silverman", "APGAR", "Holliday" o "BCG".
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full text-left px-3.5 py-2.5 rounded-2xl hover:bg-sky-50 dark:hover:bg-slate-800/90 transition-colors flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-white dark:group-hover:bg-slate-700">
                    {getIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                    {item.badge}
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-sky-600 dark:group-hover:text-sky-400" />
                </div>
              </button>
            ))
          )}
        </div>

        {/* Footer atajo */}
        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400">
          <span>Buscador Universal Estudi</span>
          <span>Atajo: Ctrl + K / Esc para cerrar</span>
        </div>
      </div>
    </div>
  );
};
