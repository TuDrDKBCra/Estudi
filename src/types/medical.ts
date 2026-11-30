export type AgeUnit = 'days' | 'weeks' | 'months' | 'years';

export interface PatientProfile {
  ageValue: number | '';
  ageUnit: AgeUnit;
  weightKg: number | '';
  heightCm: number | '';
  selectedDiagnosisId: string;
  selectedDrugId: string;
  isWeightEstimated?: boolean;
  treatmentDays?: number;
  serumCreatinineMgDl?: number | '';
}

export type AgeGroup =
  'neonate' | 'infant' | 'toddler' | 'child' | 'adolescent' | 'adult' | 'elderly';

export interface DrugPresentation {
  id: string;
  name: string; // ej. "Tempra Gotas 100 mg / ml" o "Amobay Suspensión 250 mg / 5 ml"
  type: 'suspension' | 'drops' | 'tablet' | 'ampoule' | 'inhaler';
  concentrationMg: number;
  volumeMl?: number;
  unitLabel?: string;
  dropRatio?: number;
  bottleSizeMl?: number;
  unitsPerBox?: number;
  mexicoTradeInfo?: string; // Información comercial en México (COFEPRIS / PLM)
}

export interface AgeRestriction {
  minAgeMonths?: number;
  maxAgeMonths?: number;
  status: 'suitable' | 'caution' | 'contraindicated';
  reason: string;
  citation?: string;
}

export interface Drug {
  id: string;
  genericName: string;
  tradeNames: string; // Marcas comunes en México y globales (Tempra, Motrin, Amoxil, Rocephin, etc.)
  category:
    | 'Antibiótico'
    | 'Analgésico / Antipirético'
    | 'Antiinflamatorio'
    | 'Respiratorio'
    | 'Antiemético / Gastro'
    | 'Antihistamínico'
    | 'Corticosteroide'
    | 'Urgencias';
  description: string;
  indications: string[];

  pediatric: {
    recommendedMgPerKgPerDay?: number;
    minMgPerKgPerDay?: number;
    maxMgPerKgPerDay?: number;
    recommendedMgPerKgPerDose?: number;
    frequencyHours: number;
    frequencyLabel: string;
    maxDailyDoseMg: number;
    notes?: string;
    citation: string; // Cita textual o bibliografía
  };

  adult: {
    standardDoseMg: number;
    frequencyHours: number;
    frequencyLabel: string;
    maxDailyDoseMg: number;
    notes?: string;
    citation: string;
  };

  presentations: DrugPresentation[];
  ageRestrictions: AgeRestriction[];
  blackBoxWarning?: string;
  clinicalPearls: string[];
  officialCitation: string;
}

export interface Diagnosis {
  id: string;
  name: string;
  specialty: 'Pediatría' | 'Medicina Interna' | 'Urgencias' | 'Neumología' | 'Infectología';
  symptoms: string[];
  firstLineDrugs: string[];
  alternativeDrugs: string[];
  diagnosticCriteria: string[];
  diagnosticMethodology: string;
  pearls: string[];
  citation: string;
}

export interface DosageCalculationResult {
  ageGroup: AgeGroup;
  ageInMonths: number;
  ageInDays: number;
  effectiveWeightKg: number;
  isWeightEstimated: boolean;
  bsaM2: number | null;
  bmi: number | null;
  dosePerAdministrationMg: number;
  totalDailyDoseMg: number;
  isAdultCapApplied: boolean;
  frequencyLabel: string;
  frequencyHours: number;
  ageSuitability: {
    status: 'suitable' | 'caution' | 'contraindicated';
    title: string;
    reason: string;
    citation?: string;
  };
  liquidVolumePerAdministration?: {
    presentationName: string;
    volumeAmount: number;
    unit: string;
  };
  prescriptionSummary?: {
    exactInstruction: string;
    durationDays: number;
    dosesPerDay: number;
    totalVolumeOrUnits: number;
    unit: string;
    packagingRecommendation: string;
    practicalMeasureTip: string;
  };
  percentiles?: {
    weightPercentile: number;
    weightBracket: string;
    heightPercentile?: number;
    heightBracket?: string;
    bmiPercentile?: number;
    bmiBracket?: string;
    citation: string;
  };
}

export interface HollidaySegarResult {
  dailyFluidMl: number;
  hourlyRateMlPerHr: number;
  microdropsPerMin: number;
  normodropsPerMin: number;
  first10KgMl: number;
  next10KgMl: number;
  remainingKgMl: number;
  electrolyteRecommendation: string;
  citation: string;
}

export interface GlucoseInfusionResult {
  tigMgKgMin: number;
  status: 'low' | 'optimal' | 'high';
  interpretation: string;
  citation: string;
}

export interface SchwartzEGFRResult {
  egfrMlMin173m2: number;
  kFactorUsed: number;
  stage: 'normal' | 'mild' | 'moderate' | 'severe';
  interpretation: string;
  requiresRenalAdjustment: boolean;
  citation: string;
}

export interface ClinicalScaleParameter {
  id: string;
  label: string;
  options: { score: number; text: string }[];
}

export interface ClinicalScale {
  id: string;
  name: string;
  shortName: string;
  category: 'Neonatología' | 'Urgencias Pediátricas' | 'Infectología';
  description: string;
  parameters: ClinicalScaleParameter[];
  interpretations: {
    minScore: number;
    maxScore: number;
    level: 'optimal' | 'mild' | 'moderate' | 'severe';
    title: string;
    action: string;
  }[];
  citation: string;
}

export interface MiniCase {
  id: string;
  title: string;
  patientDescription: string;
  ageDisplay: string;
  weightKg?: number;
  ageYears: number;
  diagnosis: string;
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  clinicalPearl: string;
  diagnosticTips: string;
  sourceRef: string;
}

export interface Flashcard {
  id: string;
  category: string;
  front: string;
  back: {
    title: string;
    pediatricDose: string;
    adultDose: string;
    keyPoints: string[];
    ageRestrictions: string;
    pearl: string;
    citation?: string;
  };
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface ClinicalPearlItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  diagnosticMethod: string;
  treatmentPointers: string[];
  evidenceLevel?: string;
  source: string;
}

export interface BibliographySource {
  id: string;
  title: string;
  type: 'link' | 'note' | 'file';
  urlOrContent: string;
  addedAt: string;
  tags: string[];
  active: boolean;
  studyPriority?: 'high' | 'normal';
}

export interface VaccineInfo {
  name: string;
  disease: string;
  routeAndDose: string;
  scheduleMexico: string; // Esquema Cartilla Nacional de Salud México (CENAPRECE / SSA)
  contraindications: string;
  notes: string;
  citation: string;
}

export interface PediatricStage {
  id: string;
  name: string;
  ageRangeDisplay: string;
  minMonths: number;
  maxMonths: number;
  badgeColor: string;
  overview: string;
  milestones: {
    title: string;
    items: string[];
  }[];
  dailyCare: {
    category: string;
    recommendations: string[];
  }[];
  commonIllnesses: {
    name: string;
    description: string;
    warningSigns: string[];
  }[];
  vaccines: VaccineInfo[];
  citations: string[];
}

export type ActiveTabType =
  'patient' | 'calculators' | 'percentiles' | 'stages' | 'study' | 'settings';

export interface UserStudySettings {
  studyMode: 'all' | 'custom_only';
  autoEstimateWeight: boolean;
  selectedSpecialtyFilter: string;
  activeTab: ActiveTabType;
  darkMode?: boolean;
  viewDensity?: 'compact' | 'detailed';
}
