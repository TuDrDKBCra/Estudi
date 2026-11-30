import React from 'react';
import {
  UserCheck,
  BookOpen,
  Settings,
  Stethoscope,
  Scale,
  Baby,
  Sun,
  Moon,
  Calculator,
  Search,
} from 'lucide-react';
import { PatientProfile, ActiveTabType } from '../types/medical.ts';

interface NavigationProps {
  activeTab: ActiveTabType;
  setActiveTab: (tab: ActiveTabType) => void;
  patient: PatientProfile;
  effectiveWeightKg: number;
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
  onOpenSpotlight?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  patient,
  effectiveWeightKg,
  isDarkMode,
  toggleDarkMode,
  onOpenSpotlight,
}) => {
  let ageDisplay = 'Adulto';
  if (patient.ageValue !== '') {
    if (patient.ageUnit === 'days') {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? 'día' : 'días'}`;
    } else if (patient.ageUnit === 'weeks') {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? 'semana' : 'semanas'}`;
    } else if (patient.ageUnit === 'months') {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? 'mes' : 'meses'}`;
    } else {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? 'año' : 'años'}`;
    }
  }

  return (
    <>
      {/* Barra Superior para PC y Tablets */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200/90 dark:border-slate-800 shadow-xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => setActiveTab('patient')}
            >
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-700 to-teal-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                    Estudi<span className="text-sky-500">.</span>
                  </span>
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider">
                    México & Global
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 dark:text-slate-400 hidden sm:block">
                  Dosificación clínica, percentiles OMS y cartilla de vacunación
                </p>
              </div>
            </div>

            {/* Píldora de Paciente Activo (Desktop) */}
            <div className="hidden lg:flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-slate-500 dark:text-slate-400 font-medium">Paciente:</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">{ageDisplay}</span>
              <span className="text-slate-300 dark:text-slate-600">•</span>
              <span className="font-bold text-slate-800 dark:text-slate-100">
                {effectiveWeightKg} kg
              </span>
              {patient.isWeightEstimated && (
                <span className="text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold border border-amber-200 dark:border-amber-800">
                  Estimado
                </span>
              )}
            </div>

            {/* Navegación y Acciones */}
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {/* Botón Buscador Global Spotlight */}
              {onOpenSpotlight && (
                <button
                  onClick={onOpenSpotlight}
                  title="Buscador rápido (Ctrl + K)"
                  aria-label="Abrir buscador rápido"
                  className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs cursor-pointer"
                >
                  <Search className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <span className="hidden xl:inline text-[11px] font-semibold">Buscar</span>
                  <span className="hidden xl:inline text-[9px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400">
                    Ctrl+K
                  </span>
                </button>
              )}

              {/* Navegación de Escritorio */}
              <nav className="hidden md:flex items-center space-x-1">
                <button
                  onClick={() => setActiveTab('patient')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'patient'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Dosis</span>
                </button>

                <button
                  onClick={() => setActiveTab('calculators')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'calculators'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Calculator className="w-4 h-4" />
                  <span>Escalas & Líquidos</span>
                </button>

                <button
                  onClick={() => setActiveTab('percentiles')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'percentiles'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Scale className="w-4 h-4" />
                  <span>Percentiles</span>
                </button>

                <button
                  onClick={() => setActiveTab('stages')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'stages'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Baby className="w-4 h-4" />
                  <span>Etapas</span>
                </button>

                <button
                  onClick={() => setActiveTab('study')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'study'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>Repaso</span>
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeTab === 'settings'
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Fuentes</span>
                </button>
              </nav>

              {/* Botón Toggle Modo Oscuro (accesible en PC y Móvil) */}
              {toggleDarkMode && (
                <button
                  onClick={toggleDarkMode}
                  title={isDarkMode ? 'Cambiar a Modo Claro' : 'Cambiar a Modo Oscuro'}
                  aria-label="Alternar modo oscuro"
                  className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 shadow-2xs cursor-pointer"
                >
                  {isDarkMode ? (
                    <>
                      <Sun className="w-4 h-4 text-amber-400 fill-amber-400/20" />
                      <span className="hidden xl:inline text-[11px] font-semibold text-slate-200">
                        Claro
                      </span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-slate-600" />
                      <span className="hidden xl:inline text-[11px] font-semibold text-slate-700">
                        Oscuro
                      </span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Barra Inferior Móvil (6 pestañas táctiles ergonómicas con safe-area) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 px-1 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] shadow-lg transition-colors duration-200">
        <div className="grid grid-cols-6 gap-0.5">
          <button
            onClick={() => setActiveTab('patient')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'patient'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <UserCheck
              className={`w-4 h-4 mb-0.5 ${activeTab === 'patient' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Dosis</span>
          </button>

          <button
            onClick={() => setActiveTab('calculators')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'calculators'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <Calculator
              className={`w-4 h-4 mb-0.5 ${activeTab === 'calculators' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Cálculos</span>
          </button>

          <button
            onClick={() => setActiveTab('percentiles')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'percentiles'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <Scale
              className={`w-4 h-4 mb-0.5 ${activeTab === 'percentiles' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Percentil</span>
          </button>

          <button
            onClick={() => setActiveTab('stages')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'stages'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <Baby
              className={`w-4 h-4 mb-0.5 ${activeTab === 'stages' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Etapas</span>
          </button>

          <button
            onClick={() => setActiveTab('study')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'study'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <BookOpen
              className={`w-4 h-4 mb-0.5 ${activeTab === 'study' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Repaso</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${
              activeTab === 'settings'
                ? 'text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60'
                : 'text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            }`}
            style={{ minHeight: '50px' }}
          >
            <Settings
              className={`w-4 h-4 mb-0.5 ${activeTab === 'settings' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`}
            />
            <span className="text-[10px] leading-tight truncate max-w-full">Fuentes</span>
          </button>
        </div>
      </nav>
    </>
  );
};
