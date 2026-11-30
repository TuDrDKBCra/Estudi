import type {
  Drug,
  DrugPresentation,
  DosageCalculationResult,
  AgeGroup,
  AgeUnit,
  HollidaySegarResult,
  GlucoseInfusionResult,
  SchwartzEGFRResult,
} from '../types/medical.ts';

/**
 * Convierte cualquier unidad de edad (días, semanas, meses, años) a meses de forma precisa
 */
export function getAgeInMonths(ageValue: number, ageUnit: AgeUnit): number {
  if (ageValue <= 0) return 0;
  switch (ageUnit) {
    case 'days':
      return Math.max(0, ageValue / 30.4375);
    case 'weeks':
      return Math.max(0, (ageValue * 7) / 30.4375);
    case 'months':
      return Math.max(0, ageValue);
    case 'years':
      return Math.max(0, ageValue * 12);
  }
}

/**
 * Obtiene la edad exacta en días
 */
export function getAgeInDays(ageValue: number, ageUnit: AgeUnit): number {
  if (ageValue <= 0) return 0;
  switch (ageUnit) {
    case 'days':
      return Math.max(0, ageValue);
    case 'weeks':
      return Math.max(0, ageValue * 7);
    case 'months':
      return Math.max(0, ageValue * 30.4375);
    case 'years':
      return Math.max(0, ageValue * 365.25);
  }
}

/**
 * Clasifica la categoría etaria del paciente según guías pediátricas internacionales y mexicanas
 */
export function classifyAgeGroup(ageMonths: number, ageDays?: number): AgeGroup {
  const days = ageDays ?? ageMonths * 30.4375;
  if (days <= 28) return 'neonate'; // Neonato: 0 a 28 días de vida
  if (ageMonths <= 12) return 'infant'; // Lactante Menor: 29 días a 12 meses
  if (ageMonths < 72) return 'toddler'; // Lactante Mayor y Preescolar: 1 a 5 años
  if (ageMonths < 144) return 'child'; // Escolar: 6 a 11 años
  if (ageMonths < 216) return 'adolescent'; // Adolescente: 12 a 17 años
  if (ageMonths < 780) return 'adult'; // Adulto: 18 a 64 años
  return 'elderly'; // Adulto Mayor: 65+ años
}

/**
 * Estima el peso promedio a partir de la edad usando fórmulas clínicas estándar (APLS / Nelson / NOM-031-SSA2)
 */
export function estimateWeightFromAge(ageValue: number, ageUnit: AgeUnit): number {
  const ageDays = getAgeInDays(ageValue, ageUnit);
  const ageMonths = getAgeInMonths(ageValue, ageUnit);
  const ageYears = ageMonths / 12;

  // Neonato (0 a 28 días)
  if (ageDays <= 28) {
    // Neonato a término normal en México: 3.1 a 3.4 kg
    if (ageDays <= 7) return 3.2; // Pérdida fisiológica inicial del 5-10%
    return 3.5;
  }
  // Lactante menor (1 a 12 meses): (Meses + 9) / 2
  if (ageMonths <= 12) {
    return Math.round(((ageMonths + 9) / 2) * 10) / 10;
  }
  // Niños 1 a 5 años: (Años + 4) * 2
  if (ageYears <= 5) {
    return Math.round((ageYears + 4) * 2 * 10) / 10;
  }
  // Niños 6 a 12 años: (Años * 3) + 7
  if (ageYears <= 12) {
    return Math.round((ageYears * 3 + 7) * 10) / 10;
  }
  // Adolescentes y adultos
  if (ageYears < 18) {
    return 55.0;
  }
  return 70.0;
}

/**
 * Cálculo de Superficie Corporal (SC) por fórmula de Mosteller: sqrt((peso_kg * talla_cm) / 3600)
 */
export function calculateBSA(weightKg: number, heightCm: number): number | null {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const bsa = Math.sqrt((weightKg * heightCm) / 3600);
  return Math.round(bsa * 100) / 100;
}

/**
 * Cálculo de Índice de Masa Corporal (IMC): peso_kg / (talla_m ^ 2)
 */
export function calculateBMI(weightKg: number, heightCm: number): number | null {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

/**
 * Superficie Corporal fórmula de Haycock (preferida en neonatos y lactantes < 15 kg):
 * SC = 0.024265 * Peso(kg)^0.5378 * Talla(cm)^0.3964
 */
export function calculateHaycockBSA(weightKg: number, heightCm: number): number | null {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const bsa = 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);
  return Math.round(bsa * 100) / 100;
}

/**
 * Requerimientos basales de líquidos por Método de Holliday-Segar (Regla 100-50-20 / 4-2-1)
 */
export function calculateHollidaySegar(weightKg: number): HollidaySegarResult {
  const safeWeight = Math.max(0.5, weightKg);
  const first10KgMl = Math.min(safeWeight, 10) * 100;
  const next10KgMl = safeWeight > 10 ? Math.min(safeWeight - 10, 10) * 50 : 0;
  const remainingKgMl = safeWeight > 20 ? (safeWeight - 20) * 20 : 0;

  const rawDailyMl = first10KgMl + next10KgMl + remainingKgMl;
  const dailyFluidMl = Math.round(Math.min(rawDailyMl, 2400)); // Tope basal estándar adulto 2400 ml/día
  const hourlyRateMlPerHr = Math.round((dailyFluidMl / 24) * 10) / 10;
  const microdropsPerMin = Math.round(hourlyRateMlPerHr);
  const normodropsPerMin = Math.round((hourlyRateMlPerHr / 3) * 10) / 10;

  return {
    dailyFluidMl,
    hourlyRateMlPerHr,
    microdropsPerMin,
    normodropsPerMin,
    first10KgMl: Math.round(first10KgMl),
    next10KgMl: Math.round(next10KgMl),
    remainingKgMl: Math.round(remainingKgMl),
    electrolyteRecommendation:
      safeWeight < 10
        ? 'Solución Mixta / Glucosada 5% + NaCl 3 mEq/kg/día + KCl 2 mEq/kg/día (tras verificar uresis).'
        : 'Solución isotónica balanceada (NaCl 0.9% + Glucosa 5%) + KCl 20 mEq/L según uresis y electrolitos (AAP Maintenance Fluid Guideline).',
    citation:
      'Holliday MA, Segar WE. Pediatrics 1957; AAP Clinical Practice Guideline: Maintenance Intravenous Fluids in Children (Pediatrics 2018).',
  };
}

/**
 * Tasa de Infusión de Glucosa (TIG) en mg/kg/min:
 * TIG = (Volumen total en 24h [ml] * %Dextrosa * 10) / (Peso [kg] * 1440)
 */
export function calculateGlucoseInfusionRate(
  weightKg: number,
  dailyFluidMl: number,
  dextrosePercent: number = 10
): GlucoseInfusionResult {
  const safeWeight = Math.max(0.5, weightKg);
  const safeFluid = Math.max(1, dailyFluidMl);
  const safeDextrose = Math.max(0, dextrosePercent);

  const tigRaw = (safeFluid * safeDextrose * 10) / (safeWeight * 1440);
  const tigMgKgMin = Math.round(tigRaw * 10) / 10;

  let status: GlucoseInfusionResult['status'] = 'optimal';
  let interpretation =
    'Rango basal fisiológico óptimo en neonatos y lactantes (4.0 a 6.0 mg/kg/min hasta 8.0 mg/kg/min).';

  if (tigMgKgMin < 4.0) {
    status = 'low';
    interpretation =
      'Aporte subóptimo (< 4 mg/kg/min): Riesgo de hipoglucemia en recién nacidos o lactantes en ayuno.';
  } else if (tigMgKgMin > 8.0) {
    status = 'high';
    interpretation =
      'Aporte elevado (> 8 mg/kg/min): Vigilar hiperglucemia, glucosuria y diuresis osmótica; evaluar concentración máxima periférica (≤ 12.5%).';
  }

  return {
    tigMgKgMin,
    status,
    interpretation,
    citation: 'GPC CENETEC SSA-442-11 / Manual de Neonatología Cloherty y Eichenwald.',
  };
}

/**
 * Tasa de Filtración Glomerular Estimada (TFGe) en pediatría mediante Fórmula de Schwartz Modificada (Bedside):
 * TFGe = (k * Talla [cm]) / Creatinina Sérica [mg/dL]
 */
export function calculateSchwartzEGFR(
  heightCm: number,
  serumCreatinineMgDl: number,
  ageMonths: number
): SchwartzEGFRResult {
  const safeHeight = Math.max(30, heightCm);
  const safeCr = Math.max(0.1, serumCreatinineMgDl);
  const kFactorUsed = ageMonths < 12 ? 0.45 : 0.413;
  const egfr = Math.round(((kFactorUsed * safeHeight) / safeCr) * 10) / 10;

  let stage: SchwartzEGFRResult['stage'] = 'normal';
  let interpretation =
    'Función renal conservada (TFGe ≥ 90 ml/min/1.73m²). No requiere ajuste por filtración glomerular.';
  let requiresRenalAdjustment = false;

  if (egfr < 30) {
    stage = 'severe';
    interpretation =
      'Disminución severa (< 30 ml/min/1.73m²): Ajuste obligatorio de intervalo o dosis y evitar nefrotóxicos (AINEs, aminoglucósidos sin niveles).';
    requiresRenalAdjustment = true;
  } else if (egfr < 60) {
    stage = 'moderate';
    interpretation =
      'Disminución moderada (30–59 ml/min/1.73m²): Ajustar fármacos de eliminación renal (betalactámicos, vancomicina, aciclovir).';
    requiresRenalAdjustment = true;
  } else if (egfr < 90) {
    stage = 'mild';
    interpretation =
      'Reducción leve (60–89 ml/min/1.73m²): Correlacionar con hidratación clínica y masa muscular.';
    requiresRenalAdjustment = false;
  }

  return {
    egfrMlMin173m2: egfr,
    kFactorUsed,
    stage,
    interpretation,
    requiresRenalAdjustment,
    citation: 'Schwartz GJ et al. J Am Soc Nephrol 2009; KDIGO Pediatric CKD Evaluation Guideline.',
  };
}

/**
 * DATOS DE PERCENTILES DE LA ORGANIZACIÓN MUNDIAL DE LA SALUD (OMS / WHO Child Growth Standards)
 * Curvas de referencia Peso/Edad (0 a 10 años / 120 meses)
 */
export interface GrowthCurvePoint {
  ageMonths: number;
  p3: number;
  p15: number;
  p50: number; // Mediana
  p85: number;
  p97: number;
}

export const WHO_WEIGHT_FOR_AGE: GrowthCurvePoint[] = [
  { ageMonths: 0, p3: 2.5, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.4 },
  { ageMonths: 1, p3: 3.4, p15: 3.9, p50: 4.5, p85: 5.1, p97: 5.8 },
  { ageMonths: 2, p3: 4.3, p15: 4.9, p50: 5.6, p85: 6.3, p97: 7.1 },
  { ageMonths: 3, p3: 5.0, p15: 5.7, p50: 6.4, p85: 7.2, p97: 8.0 },
  { ageMonths: 6, p3: 6.4, p15: 7.1, p50: 7.9, p85: 8.8, p97: 9.8 },
  { ageMonths: 9, p3: 7.2, p15: 8.0, p50: 8.9, p85: 9.9, p97: 11.0 },
  { ageMonths: 12, p3: 7.8, p15: 8.6, p50: 9.6, p85: 10.8, p97: 12.0 },
  { ageMonths: 18, p3: 8.8, p15: 9.8, p50: 10.9, p85: 12.2, p97: 13.7 },
  { ageMonths: 24, p3: 9.7, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.3 },
  { ageMonths: 36, p3: 11.3, p15: 12.7, p50: 14.3, p85: 16.2, p97: 18.3 },
  { ageMonths: 48, p3: 12.7, p15: 14.4, p50: 16.3, p85: 18.6, p97: 21.2 },
  { ageMonths: 60, p3: 14.1, p15: 16.1, p50: 18.3, p85: 21.0, p97: 24.2 },
  { ageMonths: 72, p3: 15.9, p15: 18.0, p50: 20.5, p85: 23.8, p97: 27.8 },
  { ageMonths: 84, p3: 17.7, p15: 20.2, p50: 23.1, p85: 27.1, p97: 32.1 },
  { ageMonths: 96, p3: 19.5, p15: 22.4, p50: 25.6, p85: 30.7, p97: 37.0 },
  { ageMonths: 108, p3: 21.6, p15: 25.0, p50: 28.6, p85: 34.9, p97: 42.6 },
  { ageMonths: 120, p3: 23.8, p15: 27.8, p50: 32.0, p85: 39.5, p97: 48.8 },
];

export const WHO_HEIGHT_FOR_AGE: GrowthCurvePoint[] = [
  { ageMonths: 0, p3: 46.1, p15: 48.0, p50: 49.9, p85: 51.8, p97: 53.7 },
  { ageMonths: 3, p3: 57.3, p15: 59.3, p50: 61.4, p85: 63.5, p97: 65.5 },
  { ageMonths: 6, p3: 63.3, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.9 },
  { ageMonths: 12, p3: 71.0, p15: 73.4, p50: 75.7, p85: 78.1, p97: 80.5 },
  { ageMonths: 24, p3: 81.7, p15: 84.8, p50: 87.8, p85: 90.9, p97: 93.9 },
  { ageMonths: 36, p3: 89.9, p15: 93.2, p50: 96.1, p85: 99.5, p97: 103.1 },
  { ageMonths: 48, p3: 96.7, p15: 100.3, p50: 103.3, p85: 107.0, p97: 111.3 },
  { ageMonths: 60, p3: 103.1, p15: 106.7, p50: 110.0, p85: 114.2, p97: 118.9 },
  { ageMonths: 72, p3: 108.9, p15: 112.8, p50: 116.0, p85: 120.7, p97: 125.8 },
  { ageMonths: 84, p3: 114.3, p15: 118.6, p50: 122.0, p85: 127.1, p97: 132.6 },
  { ageMonths: 96, p3: 119.4, p15: 124.0, p50: 128.0, p85: 133.3, p97: 139.1 },
  { ageMonths: 108, p3: 124.3, p15: 129.2, p50: 133.5, p85: 139.2, p97: 145.4 },
  { ageMonths: 120, p3: 129.0, p15: 134.2, p50: 138.5, p85: 144.8, p97: 151.4 },
];

export const WHO_BMI_FOR_AGE: GrowthCurvePoint[] = [
  { ageMonths: 24, p3: 14.1, p15: 14.8, p50: 16.0, p85: 17.4, p97: 18.8 },
  { ageMonths: 36, p3: 13.7, p15: 14.4, p50: 15.6, p85: 16.9, p97: 18.3 },
  { ageMonths: 48, p3: 13.5, p15: 14.2, p50: 15.3, p85: 16.7, p97: 18.1 },
  { ageMonths: 60, p3: 13.4, p15: 14.1, p50: 15.2, p85: 16.8, p97: 18.3 },
  { ageMonths: 72, p3: 13.3, p15: 14.2, p50: 15.3, p85: 17.3, p97: 19.2 },
  { ageMonths: 84, p3: 13.4, p15: 14.3, p50: 15.5, p85: 18.0, p97: 20.3 },
  { ageMonths: 96, p3: 13.5, p15: 14.5, p50: 15.8, p85: 18.8, p97: 21.6 },
  { ageMonths: 108, p3: 13.7, p15: 14.8, p50: 16.2, p85: 19.6, p97: 22.9 },
  { ageMonths: 120, p3: 14.0, p15: 15.1, p50: 16.6, p85: 20.5, p97: 24.2 },
];

/**
 * Evalúa el percentil de un valor (peso, talla o IMC) interpolando en las tablas OMS
 */
export function evaluatePercentile(
  metric: 'weight' | 'height' | 'bmi',
  value: number,
  ageMonths: number
): { percentile: number; bracketLabel: string; interpretation: string; citation: string } {
  let table: GrowthCurvePoint[];
  if (metric === 'weight') table = WHO_WEIGHT_FOR_AGE;
  else if (metric === 'height') table = WHO_HEIGHT_FOR_AGE;
  else table = WHO_BMI_FOR_AGE;

  // Encontrar el punto más cercano o interpolar
  const clampedAge = Math.max(
    table[0].ageMonths,
    Math.min(ageMonths, table[table.length - 1].ageMonths)
  );

  // Buscar intervalo
  let pt = table[0];
  for (let i = 0; i < table.length - 1; i++) {
    if (clampedAge >= table[i].ageMonths && clampedAge <= table[i + 1].ageMonths) {
      const factor =
        (clampedAge - table[i].ageMonths) / (table[i + 1].ageMonths - table[i].ageMonths);
      pt = {
        ageMonths: clampedAge,
        p3: table[i].p3 + factor * (table[i + 1].p3 - table[i].p3),
        p15: table[i].p15 + factor * (table[i + 1].p15 - table[i].p15),
        p50: table[i].p50 + factor * (table[i + 1].p50 - table[i].p50),
        p85: table[i].p85 + factor * (table[i + 1].p85 - table[i].p85),
        p97: table[i].p97 + factor * (table[i + 1].p97 - table[i].p97),
      };
      break;
    }
  }

  let percentile: number;
  let bracketLabel: string;
  let interpretation: string;

  if (value < pt.p3) {
    percentile = 2;
    bracketLabel = '< P3 (Muy bajo)';
    interpretation =
      metric === 'weight'
        ? 'Bajo peso severo / Riesgo de desnutrición'
        : metric === 'height'
          ? 'Talla baja patológica'
          : 'Bajo peso severo';
  } else if (value < pt.p15) {
    percentile = 8;
    bracketLabel = 'P3 - P15 (Bajo)';
    interpretation =
      metric === 'weight'
        ? 'Riesgo de bajo peso / desnutrición leve'
        : 'Talla en rango límite bajo';
  } else if (value <= pt.p85) {
    // Interpolar entre P15 y P85
    percentile = Math.round(15 + ((value - pt.p15) / (pt.p85 - pt.p15)) * 70);
    bracketLabel = 'P15 - P85 (Normal / Eutrófico)';
    interpretation = 'Parámetro óptimo dentro de la normalidad esperada.';
  } else if (value <= pt.p97) {
    percentile = Math.round(85 + ((value - pt.p85) / (pt.p97 - pt.p85)) * 12);
    bracketLabel = 'P85 - P97 (Elevado / Sobrepeso)';
    interpretation =
      metric === 'weight'
        ? 'Sobrepeso / Peso elevado para la edad'
        : metric === 'bmi'
          ? 'Sobrepeso infantil'
          : 'Talla alta';
  } else {
    percentile = 98;
    bracketLabel = '> P97 (Muy elevado / Obesidad)';
    interpretation =
      metric === 'weight'
        ? 'Obesidad infantil / Peso muy elevado'
        : metric === 'bmi'
          ? 'Obesidad franca'
          : 'Talla muy alta';
  }

  const citation =
    'OMS: Patrones de Crecimiento Infantil (WHO Child Growth Standards) / NOM-008-SSA3-2017: Tratamiento integral del sobrepeso y obesidad en pediatría.';

  return {
    percentile,
    bracketLabel,
    interpretation,
    citation,
  };
}

/**
 * Evalúa la idoneidad y seguridad de un fármaco según la edad del paciente
 */
export function evaluateAgeSuitability(
  drug: Drug,
  ageMonths: number,
  ageDays: number
): {
  status: 'suitable' | 'caution' | 'contraindicated';
  title: string;
  reason: string;
  citation?: string;
} {
  const ageYears = Math.round((ageMonths / 12) * 10) / 10;

  for (const restriction of drug.ageRestrictions) {
    const minM = restriction.minAgeMonths ?? 0;
    const maxM = restriction.maxAgeMonths ?? 9999;

    // Si la restricción es de periodo neonatal estricto (0 a 1 mes / 28 días)
    const isInRange =
      minM === 0 && maxM <= 1
        ? ageDays <= 28 || ageMonths <= 1
        : ageMonths >= minM && ageMonths <= maxM;

    if (isInRange) {
      if (restriction.status === 'contraindicated') {
        return {
          status: 'contraindicated',
          title: 'Contraindicado para esta edad',
          reason: restriction.reason,
          citation: restriction.citation || drug.officialCitation,
        };
      }
      if (restriction.status === 'caution') {
        return {
          status: 'caution',
          title: 'Uso con precaución / Ajuste necesario',
          reason: restriction.reason,
          citation: restriction.citation || drug.officialCitation,
        };
      }
    }
  }

  if (ageYears < 18) {
    return {
      status: 'suitable',
      title: 'Apto en pediatría según indicación y peso',
      reason: `Dosificación pediátrica calculada para ${ageDays <= 28 ? `${ageDays} días` : ageYears >= 1 ? `${ageYears} años` : `${Math.round(ageMonths)} meses`}.`,
      citation: drug.officialCitation,
    };
  }

  return {
    status: 'suitable',
    title: 'Apto para adulto',
    reason: 'Dosis estándar de adulto aplicable según cuadro básico de medicamentos.',
    citation: drug.officialCitation,
  };
}

/**
 * Motor central de cálculo de dosis con tolerancia a datos parciales y regla de Techo de Adulto
 */
export function calculateDosage(
  drug: Drug,
  ageValue: number | '',
  ageUnit: AgeUnit,
  weightKg: number | '',
  heightCm: number | '',
  selectedPresentation?: DrugPresentation,
  treatmentDays: number = 7
): DosageCalculationResult {
  const safeDays = Math.max(1, Math.min(30, treatmentDays || 7));
  const hasAge = typeof ageValue === 'number' && ageValue >= 0;
  const hasWeight = typeof weightKg === 'number' && weightKg > 0;
  const hasHeight = typeof heightCm === 'number' && heightCm > 0;

  const ageMonths = hasAge ? getAgeInMonths(ageValue, ageUnit) : 360;
  const ageDays = hasAge ? getAgeInDays(ageValue, ageUnit) : 10950;
  const ageYears = ageMonths / 12;
  const ageGroup = classifyAgeGroup(ageMonths, ageDays);

  let effectiveWeight: number;
  let isWeightEstimated = false;

  if (hasWeight) {
    effectiveWeight = weightKg;
  } else if (hasAge) {
    effectiveWeight = estimateWeightFromAge(ageValue, ageUnit);
    isWeightEstimated = true;
  } else {
    effectiveWeight = 70;
    isWeightEstimated = true;
  }

  const bsaM2 = hasHeight ? calculateBSA(effectiveWeight, heightCm) : null;
  const bmi = hasHeight ? calculateBMI(effectiveWeight, heightCm) : null;
  const ageSuitability = evaluateAgeSuitability(drug, ageMonths, ageDays);

  let dosePerAdminMg = 0;
  let totalDailyDoseMg = 0;
  let isAdultCapApplied = false;
  let frequencyHours: number;
  let frequencyLabel: string;

  const isPediatric = ageYears < 15;

  if (isPediatric && drug.pediatric) {
    frequencyHours = drug.pediatric.frequencyHours;
    frequencyLabel = drug.pediatric.frequencyLabel;
    const dosesPerDay = Math.max(1, Math.round(24 / frequencyHours));

    if (drug.pediatric.recommendedMgPerKgPerDose) {
      const rawDosePerAdmin = effectiveWeight * drug.pediatric.recommendedMgPerKgPerDose;
      const rawDailyDose = rawDosePerAdmin * dosesPerDay;

      const maxAdminAdult = drug.adult.standardDoseMg;
      const maxDailyAdult = drug.adult.maxDailyDoseMg;

      if (rawDosePerAdmin > maxAdminAdult || rawDailyDose > maxDailyAdult) {
        dosePerAdminMg = Math.min(rawDosePerAdmin, maxAdminAdult);
        totalDailyDoseMg = Math.min(rawDailyDose, maxDailyAdult);
        isAdultCapApplied = true;
      } else {
        dosePerAdminMg = rawDosePerAdmin;
        totalDailyDoseMg = rawDailyDose;
      }
    } else if (drug.pediatric.recommendedMgPerKgPerDay) {
      const rawDailyDose = effectiveWeight * drug.pediatric.recommendedMgPerKgPerDay;
      const rawDosePerAdmin = rawDailyDose / dosesPerDay;

      const maxDailyAdult = drug.adult.maxDailyDoseMg;
      const maxAdminAdult = drug.adult.standardDoseMg;

      if (rawDailyDose > maxDailyAdult || rawDosePerAdmin > maxAdminAdult) {
        totalDailyDoseMg = maxDailyAdult;
        dosePerAdminMg = Math.round((maxDailyAdult / dosesPerDay) * 10) / 10;
        isAdultCapApplied = true;
      } else {
        totalDailyDoseMg = rawDailyDose;
        dosePerAdminMg = rawDosePerAdmin;
      }
    }
  } else {
    frequencyHours = drug.adult.frequencyHours;
    frequencyLabel = drug.adult.frequencyLabel;
    dosePerAdminMg = drug.adult.standardDoseMg;
    totalDailyDoseMg = Math.min(
      drug.adult.standardDoseMg * (24 / frequencyHours),
      drug.adult.maxDailyDoseMg
    );
  }

  dosePerAdminMg = Math.round(dosePerAdminMg * 10) / 10;
  totalDailyDoseMg = Math.round(totalDailyDoseMg * 10) / 10;

  let liquidVolumePerAdministration: DosageCalculationResult['liquidVolumePerAdministration'] =
    undefined;
  let prescriptionSummary: DosageCalculationResult['prescriptionSummary'] = undefined;

  const dosesPerDay = Math.max(1, Math.round(24 / Math.max(1, frequencyHours)));
  const freqShort = `cada ${frequencyHours} h`;

  const presentationToUse = selectedPresentation || drug.presentations[0];
  if (presentationToUse) {
    if (presentationToUse.type === 'suspension' || presentationToUse.type === 'drops') {
      const volMl = presentationToUse.volumeMl || 5;
      const mgConcentration = presentationToUse.concentrationMg;
      const calculatedMl = (dosePerAdminMg * volMl) / mgConcentration;
      const roundedMl = Math.round(calculatedMl * 10) / 10;

      if (presentationToUse.type === 'drops' && presentationToUse.dropRatio) {
        const totalDrops = Math.round(calculatedMl * presentationToUse.dropRatio);
        liquidVolumePerAdministration = {
          presentationName: presentationToUse.name,
          volumeAmount: totalDrops,
          unit: 'gotas',
        };

        const totalMlForCourse = Math.round(roundedMl * dosesPerDay * safeDays * 10) / 10;
        const bottleSize = presentationToUse.bottleSizeMl || 30;
        const bottlesNeeded = Math.max(1, Math.ceil(totalMlForCourse / bottleSize));
        prescriptionSummary = {
          exactInstruction: `${presentationToUse.name}: Administrar ${totalDrops} gotas (${roundedMl} ml) vía oral ${freqShort} por ${safeDays} ${safeDays === 1 ? 'día' : 'días'}.`,
          durationDays: safeDays,
          dosesPerDay,
          totalVolumeOrUnits: totalMlForCourse,
          unit: 'ml totales',
          packagingRecommendation: `Surtir ${bottlesNeeded} ${bottlesNeeded === 1 ? 'frasco gotero' : 'frascos gotero'} de ${bottleSize} ml.`,
          practicalMeasureTip: `Equivalente a ${roundedMl} ml por toma usando la pipeta o gotero calibrado incluido.`,
        };
      } else {
        liquidVolumePerAdministration = {
          presentationName: presentationToUse.name,
          volumeAmount: roundedMl,
          unit: 'ml',
        };

        const totalMlForCourse = Math.round(roundedMl * dosesPerDay * safeDays * 10) / 10;
        const bottleSize =
          presentationToUse.bottleSizeMl ||
          (totalMlForCourse <= 60 ? 60 : totalMlForCourse <= 75 ? 75 : 100);
        const bottlesNeeded = Math.max(1, Math.ceil(totalMlForCourse / bottleSize));
        prescriptionSummary = {
          exactInstruction: `${presentationToUse.name}: Administrar ${roundedMl} ml vía oral ${freqShort} por ${safeDays} ${safeDays === 1 ? 'día' : 'días'}.`,
          durationDays: safeDays,
          dosesPerDay,
          totalVolumeOrUnits: totalMlForCourse,
          unit: 'ml totales',
          packagingRecommendation: `Surtir ${bottlesNeeded} ${bottlesNeeded === 1 ? 'frasco' : 'frascos'} de ${bottleSize} ml (${totalMlForCourse} ml requeridos).`,
          practicalMeasureTip:
            roundedMl === 5
              ? 'Medida exacta de 5 ml (usar jeringa dosificadora oral; evitar cucharas caseras).'
              : 'Medir con jeringa dosificadora graduada en ml para evitar subdosificación o sobredosis.',
        };
      }
    } else if (presentationToUse.type === 'tablet') {
      const tablets = Math.round((dosePerAdminMg / presentationToUse.concentrationMg) * 10) / 10;
      const unitWord = tablets === 1 ? 'comprimido' : 'comprimidos';
      liquidVolumePerAdministration = {
        presentationName: presentationToUse.name,
        volumeAmount: tablets,
        unit: unitWord,
      };

      const totalUnits = Math.ceil(tablets * dosesPerDay * safeDays);
      const boxSize = presentationToUse.unitsPerBox || 10;
      const boxesNeeded = Math.max(1, Math.ceil(totalUnits / boxSize));
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Tomar ${tablets} ${unitWord} vía oral ${freqShort} por ${safeDays} ${safeDays === 1 ? 'día' : 'días'}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: totalUnits,
        unit: unitWord,
        packagingRecommendation: `Surtir ${boxesNeeded} ${boxesNeeded === 1 ? 'caja' : 'cajas'} de ${boxSize} unidades (${totalUnits} piezas requeridas).`,
        practicalMeasureTip:
          tablets < 1
            ? 'Fracción de tableta difícil de partir con exactitud; considerar suspensión oral pediátrica si está disponible.'
            : 'Administrar con un vaso lleno de agua.',
      };
    } else if (presentationToUse.type === 'ampoule') {
      const ampCount = Math.round((dosePerAdminMg / presentationToUse.concentrationMg) * 10) / 10;
      const volMl = presentationToUse.volumeMl
        ? Math.round(
            ((dosePerAdminMg * presentationToUse.volumeMl) / presentationToUse.concentrationMg) * 10
          ) / 10
        : undefined;
      liquidVolumePerAdministration = {
        presentationName: presentationToUse.name,
        volumeAmount: volMl ?? ampCount,
        unit: volMl ? 'ml (IV/IM)' : 'ámpula(s)',
      };
      const totalVials = Math.ceil(ampCount * dosesPerDay * safeDays);
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Administrar ${dosePerAdminMg} mg${volMl ? ` (${volMl} ml)` : ''} IV/IM ${freqShort} por ${safeDays} ${safeDays === 1 ? 'día' : 'días'}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: totalVials,
        unit: 'ámpulas/frascos',
        packagingRecommendation: `Requiere aprox. ${totalVials} ${totalVials === 1 ? 'ámpula' : 'ámpulas'} para el esquema completo.`,
        practicalMeasureTip:
          'Verificar dilución máxima permitida y tiempo de infusión según vía periférica o central.',
      };
    } else if (presentationToUse.type === 'inhaler') {
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Administrar según dosis inhalada calculada ${freqShort}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: 1,
        unit: 'inhalador',
        packagingRecommendation:
          '1 dispositivo inhalador (usar con espaciador / aerocámara en pediatría).',
        practicalMeasureTip:
          'Agitar antes de usar; en niños menores de 6 años usar aerocámara con mascarilla facial.',
      };
    }
  }

  // Evaluación de percentiles
  let percentiles: DosageCalculationResult['percentiles'] = undefined;
  if (ageYears <= 10) {
    const wEval = evaluatePercentile('weight', effectiveWeight, ageMonths);
    const hEval = hasHeight ? evaluatePercentile('height', heightCm, ageMonths) : undefined;
    const bmiEval = bmi ? evaluatePercentile('bmi', bmi, ageMonths) : undefined;

    percentiles = {
      weightPercentile: wEval.percentile,
      weightBracket: wEval.bracketLabel,
      heightPercentile: hEval?.percentile,
      heightBracket: hEval?.bracketLabel,
      bmiPercentile: bmiEval?.percentile,
      bmiBracket: bmiEval?.bracketLabel,
      citation: wEval.citation,
    };
  }

  return {
    ageGroup,
    ageInMonths: Math.round(ageMonths * 10) / 10,
    ageInDays: Math.round(ageDays),
    effectiveWeightKg: Math.round(effectiveWeight * 10) / 10,
    isWeightEstimated,
    bsaM2,
    bmi,
    dosePerAdministrationMg: dosePerAdminMg,
    totalDailyDoseMg,
    isAdultCapApplied,
    frequencyHours,
    frequencyLabel,
    ageSuitability,
    liquidVolumePerAdministration,
    prescriptionSummary,
    percentiles,
  };
}
