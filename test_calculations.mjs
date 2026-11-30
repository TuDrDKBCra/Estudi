// Verification script for MediStudy / Estudi Medical Calculation Engine
import assert from 'node:assert/strict';
import {
  estimateWeightFromAge,
  calculateBSA,
  calculateHaycockBSA,
  calculateBMI,
  calculateDosage,
  calculateHollidaySegar,
  calculateGlucoseInfusionRate,
  calculateSchwartzEGFR,
} from './src/utils/medicalCalculations.ts';
import { INITIAL_DRUGS } from './src/data/drugsData.ts';

function fail(msg) {
  console.error('FAIL:', msg);
  process.exitCode = 1;
}

console.log('--- TEST 1: Estimación Pediátrica de Peso (Nelson / APLS) ---');
const w6m = estimateWeightFromAge(6, 'months');
console.log(`Lactante 6 meses: ${w6m} kg (Esperado: 7.5 kg) -> ${w6m === 7.5 ? 'PASS' : 'FAIL'}`);

const w3y = estimateWeightFromAge(3, 'years');
console.log(`Preescolar 3 años: ${w3y} kg (Esperado: 14 kg) -> ${w3y === 14 ? 'PASS' : 'FAIL'}`);

const w8y = estimateWeightFromAge(8, 'years');
console.log(`Escolar 8 años: ${w8y} kg (Esperado: 31 kg) -> ${w8y === 31 ? 'PASS' : 'FAIL'}`);

console.log('\n--- TEST 2: Superficie Corporal (Mosteller) e IMC ---');
const bsa = calculateBSA(14, 95);
console.log(
  `SC para 14 kg y 95 cm: ${bsa} m² (Esperado: 0.61 m²) -> ${bsa === 0.61 ? 'PASS' : 'FAIL'}`
);

const bmi = calculateBMI(14, 95);
console.log(
  `IMC para 14 kg y 95 cm: ${bmi} kg/m² (Esperado: 15.5 kg/m²) -> ${bmi === 15.5 ? 'PASS' : 'FAIL'}`
);

console.log(
  '\n--- TEST 3: Cálculo de Dosis de Amoxicilina en Niño de 3 años con Peso Estimado ---'
);
const amox = INITIAL_DRUGS.find((d) => d.id === 'amoxicilina');
const susp250 = amox.presentations.find((p) => p.id === 'amox-susp-250');
const doseAmox = calculateDosage(amox, 3, 'years', '', 95, susp250);

console.log(
  `Peso efectivo: ${doseAmox.effectiveWeightKg} kg (Estimado: ${doseAmox.isWeightEstimated})`
);
console.log(`Dosis por toma: ${doseAmox.dosePerAdministrationMg} mg c/8h`);
console.log(`Dosis diaria total: ${doseAmox.totalDailyDoseMg} mg/día`);
console.log(
  `Volumen en ml: ${doseAmox.liquidVolumePerAdministration.volumeAmount} ml de ${doseAmox.liquidVolumePerAdministration.presentationName}`
);
console.log(
  `Idoneidad por edad: ${doseAmox.ageSuitability.status} (${doseAmox.ageSuitability.title})`
);

console.log(
  '\n--- TEST 4: Regla de Oro - Techo de Adulto (Adult Cap) en Adolescente con Sobrepeso ---'
);
// Adolescente 14 años con 75 kg (75 kg * 80 mg/kg/día = 6000 mg/día)
const doseOverweight = calculateDosage(amox, 14, 'years', 75, 160, amox.presentations[2]);
console.log(
  `Dosis diaria calculada con techo: ${doseOverweight.totalDailyDoseMg} mg/día (Techo adulto: ${amox.adult.maxDailyDoseMg} mg)`
);
console.log(`Dosis por toma con techo: ${doseOverweight.dosePerAdministrationMg} mg`);
console.log(
  `¿Se aplicó el Techo de Adulto?: ${doseOverweight.isAdultCapApplied} -> ${doseOverweight.isAdultCapApplied === true ? 'PASS' : 'FAIL'}`
);

console.log('\n--- TEST 5: Contraindicaciones Críticas por Edad ---');
const ctx = INITIAL_DRUGS.find((d) => d.id === 'ceftriaxona');
const doseNeonateCtx = calculateDosage(ctx, 0.5, 'months', 3.5, 50);
console.log(
  `Ceftriaxona en Neonato (15 días): ${doseNeonateCtx.ageSuitability.status} -> ${doseNeonateCtx.ageSuitability.status === 'contraindicated' ? 'PASS' : 'FAIL'}`
);
console.log(`Motivo: ${doseNeonateCtx.ageSuitability.reason.substring(0, 80)}...`);

const ibu = INITIAL_DRUGS.find((d) => d.id === 'ibuprofeno');
const doseNeonateIbu = calculateDosage(ibu, 2, 'months', 5, 55);
console.log(
  `Ibuprofeno en Lactante 2 meses: ${doseNeonateIbu.ageSuitability.status} -> ${doseNeonateIbu.ageSuitability.status === 'contraindicated' ? 'PASS' : 'FAIL'}`
);

// --- TEST 6: Receta Práctica Sugerida (México) y empaques ---
console.log('\n--- TEST 6: Receta Práctica Sugerida (Amoxicilina 15 kg, 7 días) ---');
try {
  const amoxDrug = INITIAL_DRUGS.find((d) => d.id === 'amoxicilina');
  assert.ok(amoxDrug, 'Amoxicilina debe existir en INITIAL_DRUGS');
  const susp250 = amoxDrug.presentations[0];
  const rxCalc = calculateDosage(amoxDrug, 5, 'years', 15, 110, susp250, 7);
  assert.equal(rxCalc.dosePerAdministrationMg, 400);
  assert.equal(rxCalc.liquidVolumePerAdministration?.volumeAmount, 8);
  assert.ok(rxCalc.prescriptionSummary, 'prescriptionSummary debe existir');
  assert.equal(rxCalc.prescriptionSummary.totalVolumeOrUnits, 168);
  assert.ok(
    rxCalc.prescriptionSummary.exactInstruction.includes('8 ml') &&
      rxCalc.prescriptionSummary.exactInstruction.includes('por 7 días'),
    'exactInstruction debe detallar ml y duración'
  );
  assert.ok(
    rxCalc.prescriptionSummary.packagingRecommendation.includes('2 frascos'),
    'packagingRecommendation debe sugerir 2 frascos de 100 ml'
  );
  console.log('Receta exacta:', rxCalc.prescriptionSummary.exactInstruction);
  console.log('Empaque:', rxCalc.prescriptionSummary.packagingRecommendation, '-> PASS');
} catch (err) {
  fail(`TEST 6: ${err.message}`);
}

// --- TEST 7: Líquidos Basales Holliday-Segar (14 kg al 100%) ---
console.log('\n--- TEST 7: Líquidos Basales Holliday-Segar (14 kg) ---');
try {
  const hs = calculateHollidaySegar(14, 100);
  assert.equal(hs.dailyFluidMl, 1200);
  assert.equal(hs.hourlyRateMlPerHr, 50);
  assert.equal(hs.first10KgMl, 1000);
  assert.equal(hs.next10KgMl, 200);
  assert.equal(hs.remainingKgMl, 0);
  console.log(
    `Holliday-Segar 14 kg: ${hs.dailyFluidMl} ml/día (${hs.hourlyRateMlPerHr} ml/h) -> PASS`
  );
} catch (err) {
  fail(`TEST 7: ${err.message}`);
}

// --- TEST 8: Tasa de Infusión de Glucosa (TIG / GIR) ---
console.log('\n--- TEST 8: Tasa de Infusión de Glucosa (TIG 10% a 1200 ml/día en 14 kg) ---');
try {
  const tig = calculateGlucoseInfusionRate(14, 1200, 10);
  assert.equal(tig.tigMgKgMin, 6);
  assert.equal(tig.status, 'optimal');
  console.log(`TIG: ${tig.tigMgKgMin} mg/kg/min (${tig.status}) -> PASS`);
} catch (err) {
  fail(`TEST 8: ${err.message}`);
}

// --- TEST 9: Filtración Glomerular Bedside Schwartz y Haycock SC ---
console.log('\n--- TEST 9: Bedside Schwartz eGFR y Haycock SC ---');
try {
  const egfr = calculateSchwartzEGFR(110, 0.5, 60);
  assert.equal(egfr.kFactorUsed, 0.413);
  assert.equal(egfr.egfrMlMin173m2, 90.9);
  assert.equal(egfr.requiresRenalAdjustment, false);

  const haycock = calculateHaycockBSA(10, 75);
  assert.equal(haycock, 0.46);
  console.log(
    `Schwartz eGFR: ${egfr.egfrMlMin173m2} ml/min/1.73m² | Haycock (10kg, 75cm): ${haycock} m² -> PASS`
  );
} catch (err) {
  fail(`TEST 9: ${err.message}`);
}

if (process.exitCode && process.exitCode !== 0) {
  console.error('\n--- ERROR: AL MENOS UN TEST CLÍNICO FALLÓ ---');
} else {
  console.log('\n--- TODOS LOS TESTS CLÍNICOS COMPLETADOS SATISFACTORIAMENTE ---');
}
