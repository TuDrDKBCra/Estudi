import { describe, it, expect } from 'vitest';
import {
  estimateWeightFromAge,
  calculateBSA,
  calculateHaycockBSA,
  calculateBMI,
  calculateDosage,
  calculateHollidaySegar,
  calculateGlucoseInfusionRate,
  calculateSchwartzEGFR,
} from '../src/utils/medicalCalculations';
import { INITIAL_DRUGS } from '../src/data/drugsData';

describe('MediStudy / Estudi Medical Calculations', () => {
  describe('Test 1: Estimación Pediátrica de Peso (Nelson / APLS)', () => {
    it('calcula peso estimado en lactante de 6 meses', () => {
      expect(estimateWeightFromAge(6, 'months')).toBe(7.5);
    });

    it('calcula peso estimado en preescolar de 3 años', () => {
      expect(estimateWeightFromAge(3, 'years')).toBe(14);
    });

    it('calcula peso estimado en escolar de 8 años', () => {
      expect(estimateWeightFromAge(8, 'years')).toBe(31);
    });
  });

  describe('Test 2: Superficie Corporal (Mosteller) e IMC', () => {
    it('calcula Superficie Corporal (SC)', () => {
      expect(calculateBSA(14, 95)).toBe(0.61);
    });

    it('calcula Índice de Masa Corporal (IMC)', () => {
      expect(calculateBMI(14, 95)).toBe(15.5);
    });
  });

  describe('Test 3: Cálculo de Dosis con Peso Estimado (Amoxicilina)', () => {
    it('dosifica amoxicilina pediátrica con peso estimado por edad', () => {
      const amox = INITIAL_DRUGS.find((d) => d.id === 'amoxicilina');
      expect(amox).toBeDefined();
      const susp250 = amox!.presentations.find((p) => p.id === 'amox-susp-250');
      const doseAmox = calculateDosage(amox!, 3, 'years', '', 95, susp250);

      expect(doseAmox.effectiveWeightKg).toBe(14);
      expect(doseAmox.isWeightEstimated).toBe(true);
      expect(doseAmox.totalDailyDoseMg).toBe(1120);
      expect(doseAmox.liquidVolumePerAdministration?.volumeAmount).toBe(7.5);
      expect(doseAmox.ageSuitability.status).toBe('suitable');
    });
  });

  describe('Test 4: Regla de Oro - Techo de Adulto (Adult Cap) en Sobrepeso', () => {
    it('aplica adult cap en adolescente de 14 años con 75 kg', () => {
      const amox = INITIAL_DRUGS.find((d) => d.id === 'amoxicilina');
      const doseOverweight = calculateDosage(amox!, 14, 'years', 75, 160, amox!.presentations[2]);

      expect(doseOverweight.totalDailyDoseMg).toBe(amox!.adult.maxDailyDoseMg);
      expect(doseOverweight.isAdultCapApplied).toBe(true);
    });
  });

  describe('Test 5: Contraindicaciones Críticas por Edad', () => {
    it('alerta contraindicación absoluta de ceftriaxona en neonatos', () => {
      const ctx = INITIAL_DRUGS.find((d) => d.id === 'ceftriaxona');
      const doseNeonateCtx = calculateDosage(ctx!, 0.5, 'months', 3.5, 50);
      expect(doseNeonateCtx.ageSuitability.status).toBe('contraindicated');
    });

    it('alerta contraindicación de ibuprofeno en lactante menor a 3 meses', () => {
      const ibu = INITIAL_DRUGS.find((d) => d.id === 'ibuprofeno');
      const doseNeonateIbu = calculateDosage(ibu!, 2, 'months', 5, 55);
      expect(doseNeonateIbu.ageSuitability.status).toBe('contraindicated');
    });
  });

  describe('Test 6: Receta Práctica Sugerida (Amoxicilina 15 kg, 7 días)', () => {
    it('genera indicación de volumen exacto y sugerencia de empaques', () => {
      const amoxDrug = INITIAL_DRUGS.find((d) => d.id === 'amoxicilina');
      const susp250 = amoxDrug!.presentations[0];
      const rxCalc = calculateDosage(amoxDrug!, 5, 'years', 15, 110, susp250, 7);

      expect(rxCalc.dosePerAdministrationMg).toBe(400);
      expect(rxCalc.liquidVolumePerAdministration?.volumeAmount).toBe(8);
      expect(rxCalc.prescriptionSummary).toBeDefined();
      expect(rxCalc.prescriptionSummary?.totalVolumeOrUnits).toBe(168);
      expect(rxCalc.prescriptionSummary?.exactInstruction).toContain('8 ml');
      expect(rxCalc.prescriptionSummary?.exactInstruction).toContain('por 7 días');
      expect(rxCalc.prescriptionSummary?.packagingRecommendation).toContain('2 frascos');
    });
  });

  describe('Test 7: Líquidos Basales Holliday-Segar', () => {
    it('calcula líquidos de mantenimiento para 14 kg al 100%', () => {
      const hs = calculateHollidaySegar(14, 100);
      expect(hs.dailyFluidMl).toBe(1200);
      expect(hs.hourlyRateMlPerHr).toBe(50);
      expect(hs.first10KgMl).toBe(1000);
      expect(hs.next10KgMl).toBe(200);
      expect(hs.remainingKgMl).toBe(0);
    });
  });

  describe('Test 8: Tasa de Infusión de Glucosa (TIG / GIR)', () => {
    it('calcula TIG óptimo para 14 kg a 1200 ml/día al 10%', () => {
      const tig = calculateGlucoseInfusionRate(14, 1200, 10);
      expect(tig.tigMgKgMin).toBe(6);
      expect(tig.status).toBe('optimal');
    });
  });

  describe('Test 9: Filtración Glomerular Bedside Schwartz y Haycock SC', () => {
    it('calcula Schwartz eGFR y Haycock BSA correctamente', () => {
      const egfr = calculateSchwartzEGFR(110, 0.5, 60);
      expect(egfr.kFactorUsed).toBe(0.413);
      expect(egfr.egfrMlMin173m2).toBe(90.9);
      expect(egfr.requiresRenalAdjustment).toBe(false);

      const haycock = calculateHaycockBSA(10, 75);
      expect(haycock).toBe(0.46);
    });
  });
});
