import { useState, useEffect } from 'react';
import { BibliographySource, PatientProfile, UserStudySettings } from '../types/medical';

const DEFAULT_PATIENT: PatientProfile = {
  ageValue: 3,
  ageUnit: 'years',
  weightKg: '', // Auto-estimación inteligente activa por defecto
  heightCm: 95,
  selectedDiagnosisId: '', // Selección vacía por defecto para consulta general del fármaco
  selectedDrugId: 'amoxicilina',
  isWeightEstimated: true,
};

const DEFAULT_SETTINGS: UserStudySettings = {
  studyMode: 'all',
  autoEstimateWeight: true,
  selectedSpecialtyFilter: 'all',
  activeTab: 'patient',
};

const DEFAULT_BIBLIOGRAPHY: BibliographySource[] = [
  {
    id: 'src-pubmed-1',
    title:
      'PubMed: The Diagnosis and Management of Acute Otitis Media (AAP Clinical Practice Guideline)',
    type: 'link',
    urlOrContent: 'https://pubmed.ncbi.nlm.nih.gov/23439909/',
    addedAt: '2026-10-31',
    tags: ['PubMed', 'Pediatría', 'Guía Oficial', 'Antibióticos'],
    active: true,
    studyPriority: 'high',
  },
  {
    id: 'src-pubmed-2',
    title:
      'PubMed: Clinical Practice Guideline by IDSA for the Treatment of Methicillin-Resistant S. aureus & Beta-lactam Dosing',
    type: 'link',
    urlOrContent: 'https://pubmed.ncbi.nlm.nih.gov/21208910/',
    addedAt: '2026-10-31',
    tags: ['PubMed', 'Infectología', 'IDSA', 'Farmacología'],
    active: true,
    studyPriority: 'high',
  },
  {
    id: 'src-medrxiv-1',
    title:
      'medRxiv: Pediatric Weight Estimation in Emergency Settings: Validation of APLS vs PAWPER Tape',
    type: 'link',
    urlOrContent: 'https://www.medrxiv.org/content/10.1101/2021.04.15.21255555v1',
    addedAt: '2026-10-31',
    tags: ['medRxiv', 'Preprint', 'Urgencias Pediátricas', 'Fórmulas Peso'],
    active: true,
    studyPriority: 'normal',
  },
  {
    id: 'src-arxiv-1',
    title:
      'arXiv: Deep Learning for Clinical Decision Support and Drug Dosage Personalization (cs.AI / q-bio)',
    type: 'link',
    urlOrContent: 'https://arxiv.org/abs/2106.05928',
    addedAt: '2026-10-31',
    tags: ['arXiv', 'Metodología Diagnóstica', 'IA Médica', 'Farmacocinética'],
    active: true,
    studyPriority: 'normal',
  },
  {
    id: 'src-dbsnp-1',
    title:
      'dbSNP (NCBI): rs4244285 (CYP2C19*2) - Polimorfismos en Farmacogenómica de Betalactámicos y Antiagregantes',
    type: 'link',
    urlOrContent: 'https://www.ncbi.nlm.nih.gov/snp/rs4244285',
    addedAt: '2026-10-31',
    tags: ['dbSNP', 'Farmacogenómica', 'Metabolismo Fármacos', 'NCBI'],
    active: true,
    studyPriority: 'normal',
  },
  {
    id: 'src-openalex-1',
    title:
      'OpenAlex: Evidence-based Pediatric Emergency Pharmacotherapy and Dose-Capping Standards',
    type: 'link',
    urlOrContent: 'https://openalex.org/W2104593883',
    addedAt: '2026-10-31',
    tags: ['OpenAlex', 'Open Access', 'Seguridad Clínica', 'Adult Cap'],
    active: true,
    studyPriority: 'high',
  },
  {
    id: 'src-notes-1',
    title: 'Nota Clínica: Regla del Techo de Adulto (Adult Cap) en Obesidad Infantil',
    type: 'note',
    urlOrContent:
      'Regla obligatoria de prescripción: Cuando un niño o adolescente con sobrepeso u obesidad tiene un cálculo en mg/kg que supera la dosis máxima recomendada para un adulto de 70 kg, siempre se debe topar al límite superior de adulto para prevenir toxicidad renal y hepática.',
    addedAt: '2026-10-31',
    tags: ['Seguridad', 'Perla Clínica', 'Dosificación'],
    active: true,
    studyPriority: 'high',
  },
];

export function usePersistentStore() {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
        return true;
      }
      const saved =
        localStorage.getItem('estudi_dark_mode') || localStorage.getItem('medistudy_dark_mode');
      if (saved !== null) {
        return saved === 'true';
      }
      return (
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    } catch {
      return false;
    }
  });

  const [patient, setPatient] = useState<PatientProfile>(() => {
    try {
      const saved =
        localStorage.getItem('estudi_patient') || localStorage.getItem('medistudy_patient');
      return saved ? JSON.parse(saved) : DEFAULT_PATIENT;
    } catch {
      return DEFAULT_PATIENT;
    }
  });

  const [settings, setSettings] = useState<UserStudySettings>(() => {
    try {
      const saved =
        localStorage.getItem('estudi_settings') || localStorage.getItem('medistudy_settings');
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [sources, setSources] = useState<BibliographySource[]>(() => {
    try {
      const saved =
        localStorage.getItem('estudi_bibliography') ||
        localStorage.getItem('medistudy_bibliography');
      return saved ? JSON.parse(saved) : DEFAULT_BIBLIOGRAPHY;
    } catch {
      return DEFAULT_BIBLIOGRAPHY;
    }
  });

  const [studyStats, setStudyStats] = useState(() => {
    try {
      const saved = localStorage.getItem('estudi_stats') || localStorage.getItem('medistudy_stats');
      return saved ? JSON.parse(saved) : { casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 };
    } catch {
      return { casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 };
    }
  });

  // Sincronización del Modo Oscuro con <html> y localStorage
  useEffect(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('estudi_dark_mode', String(isDarkMode));
    } catch (e) {
      console.error('Error sincronizando dark mode', e);
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  useEffect(() => {
    try {
      localStorage.setItem('estudi_patient', JSON.stringify(patient));
    } catch (e) {
      console.error('Error guardando paciente', e);
    }
  }, [patient]);

  useEffect(() => {
    try {
      localStorage.setItem('estudi_settings', JSON.stringify(settings));
    } catch (e) {
      console.error('Error guardando configuración', e);
    }
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('estudi_bibliography', JSON.stringify(sources));
    } catch (e) {
      console.error('Error guardando bibliografía', e);
    }
  }, [sources]);

  useEffect(() => {
    try {
      localStorage.setItem('estudi_stats', JSON.stringify(studyStats));
    } catch (e) {
      console.error('Error guardando estadísticas', e);
    }
  }, [studyStats]);

  const addSource = (source: Omit<BibliographySource, 'id' | 'addedAt'>) => {
    const newSource: BibliographySource = {
      ...source,
      id: 'src_' + Date.now(),
      addedAt: new Date().toISOString().split('T')[0],
    };
    setSources((prev) => [newSource, ...prev]);
  };

  const removeSource = (id: string) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
  };

  const toggleSourceActive = (id: string) => {
    setSources((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  const updatePatient = (partial: Partial<PatientProfile>) => {
    setPatient((prev) => ({ ...prev, ...partial }));
  };

  const recordCaseResult = (isCorrect: boolean) => {
    setStudyStats(
      (prev: { casesAnswered: number; casesCorrect: number; cardsReviewed: number }) => ({
        ...prev,
        casesAnswered: prev.casesAnswered + 1,
        casesCorrect: isCorrect ? prev.casesCorrect + 1 : prev.casesCorrect,
      })
    );
  };

  const incrementCardsReviewed = () => {
    setStudyStats(
      (prev: { casesAnswered: number; casesCorrect: number; cardsReviewed: number }) => ({
        ...prev,
        cardsReviewed: prev.cardsReviewed + 1,
      })
    );
  };

  const resetToDefaults = () => {
    setPatient(DEFAULT_PATIENT);
    setSettings(DEFAULT_SETTINGS);
    setSources(DEFAULT_BIBLIOGRAPHY);
    setStudyStats({ casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 });
    localStorage.removeItem('estudi_patient');
    localStorage.removeItem('estudi_bibliography');
    localStorage.removeItem('estudi_settings');
    localStorage.removeItem('estudi_stats');
    localStorage.removeItem('medistudy_patient');
    localStorage.removeItem('medistudy_bibliography');
    localStorage.removeItem('medistudy_settings');
    localStorage.removeItem('medistudy_stats');
  };

  return {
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
  };
}
