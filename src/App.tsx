import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation.tsx';
import { PatientView } from './views/PatientView.tsx';
import { CalculatorsAndScalesView } from './views/CalculatorsAndScalesView.tsx';
import { StudyView } from './views/StudyView.tsx';
import { SettingsView } from './views/SettingsView.tsx';
import { PediatricStagesView } from './views/PediatricStagesView.tsx';
import { PercentileChart } from './components/PercentileChart.tsx';
import { SpotlightSearchModal } from './components/SpotlightSearchModal.tsx';
import { usePersistentStore } from './hooks/usePersistentStore.ts';
import { INITIAL_DRUGS } from './data/drugsData.ts';
import { INITIAL_DIAGNOSTICS } from './data/diagnosticsData.ts';
import { INITIAL_PEARLS } from './data/clinicalPearls.ts';
import { INITIAL_STUDY_CASES } from './data/studyCases.ts';
import { INITIAL_FLASHCARDS } from './data/flashcardsData.ts';
import { estimateWeightFromAge } from './utils/medicalCalculations.ts';

export const App: React.FC = () => {
  const {
    isDarkMode,
    toggleDarkMode,
    patient,
    updatePatient,
    settings,
    setSettings,
    sources,
    addSource,
    removeSource,
    toggleSourceActive,
    studyStats,
    recordCaseResult,
    incrementCardsReviewed,
    resetToDefaults,
  } = usePersistentStore();

  const [isSpotlightOpen, setIsSpotlightOpen] = useState(false);
  const [focusScaleId, setFocusScaleId] = useState<string | undefined>(undefined);

  // Atajo de teclado Ctrl+K / Cmd+K para abrir Spotlight y Esc para cerrarlo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSpotlightOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSpotlightOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const effectiveWeightKg =
    typeof patient.weightKg === 'number' && patient.weightKg > 0
      ? patient.weightKg
      : estimateWeightFromAge(
          typeof patient.ageValue === 'number' ? patient.ageValue : 3,
          patient.ageUnit
        );

  const toggleDensity = () => {
    setSettings((s) => ({
      ...s,
      viewDensity: s.viewDensity === 'detailed' ? 'compact' : 'detailed',
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased selection:bg-sky-100 dark:selection:bg-sky-900 selection:text-sky-800 dark:selection:text-sky-200 transition-colors duration-200 overflow-x-hidden">
      {/* Barra de Navegación Adaptativa */}
      <Navigation
        activeTab={settings.activeTab}
        setActiveTab={(tab) => setSettings((s) => ({ ...s, activeTab: tab }))}
        patient={patient}
        effectiveWeightKg={effectiveWeightKg}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
        onOpenSpotlight={() => setIsSpotlightOpen(true)}
      />

      {/* Contenido Principal según Pestaña Activa */}
      <main className="flex-1">
        {settings.activeTab === 'patient' && (
          <PatientView
            patient={patient}
            updatePatient={updatePatient}
            drugs={INITIAL_DRUGS}
            diagnostics={INITIAL_DIAGNOSTICS}
            onNavigateToStudy={() => setSettings((s) => ({ ...s, activeTab: 'study' }))}
            onNavigateToPercentiles={() => setSettings((s) => ({ ...s, activeTab: 'percentiles' }))}
            viewDensity={settings.viewDensity || 'compact'}
            onToggleDensity={toggleDensity}
          />
        )}

        {settings.activeTab === 'calculators' && (
          <CalculatorsAndScalesView
            patient={patient}
            effectiveWeightKg={effectiveWeightKg}
            initialFocusScaleId={focusScaleId}
          />
        )}

        {settings.activeTab === 'percentiles' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-28 md:pb-12 animate-fadeIn">
            <PercentileChart patient={patient} effectiveWeightKg={effectiveWeightKg} />
          </div>
        )}

        {settings.activeTab === 'stages' && <PediatricStagesView patient={patient} />}

        {settings.activeTab === 'study' && (
          <StudyView
            cases={INITIAL_STUDY_CASES}
            flashcards={INITIAL_FLASHCARDS}
            pearls={INITIAL_PEARLS}
            customSources={sources}
            studyMode={settings.studyMode}
            studyStats={studyStats}
            onRecordCaseResult={recordCaseResult}
            onIncrementCardsReviewed={incrementCardsReviewed}
          />
        )}

        {settings.activeTab === 'settings' && (
          <SettingsView
            settings={settings}
            setSettings={setSettings}
            sources={sources}
            onAddSource={addSource}
            onRemoveSource={removeSource}
            onToggleSourceActive={toggleSourceActive}
            onResetToDefaults={resetToDefaults}
            isDarkMode={isDarkMode}
            toggleDarkMode={toggleDarkMode}
          />
        )}
      </main>

      {/* Modal Spotlight Search */}
      <SpotlightSearchModal
        isOpen={isSpotlightOpen}
        onClose={() => setIsSpotlightOpen(false)}
        drugs={INITIAL_DRUGS}
        diagnostics={INITIAL_DIAGNOSTICS}
        pearls={INITIAL_PEARLS}
        onSelectDrug={(drugId) => updatePatient({ selectedDrugId: drugId })}
        onSelectDiagnosis={(diagId) => {
          const diag = INITIAL_DIAGNOSTICS.find((d) => d.id === diagId);
          updatePatient({
            selectedDiagnosisId: diagId,
            ...(diag?.firstLineDrugs[0] ? { selectedDrugId: diag.firstLineDrugs[0] } : {}),
          });
        }}
        onSelectScale={(scaleId) => setFocusScaleId(scaleId)}
        onNavigateTab={(tab) => setSettings((s) => ({ ...s, activeTab: tab }))}
      />
    </div>
  );
};

export default App;
