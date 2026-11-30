import 'package:flutter_test/flutter_test.dart';
import 'package:estudi_clinical_app/data/clinical_catalog.dart';
import 'package:estudi_clinical_app/models/medical_models.dart';
import 'package:estudi_clinical_app/services/medical_calculator.dart';

void main() {
  group('MedicalCalculator — Posología y Seguridad Pediátrica México', () {
    test('Paracetamol aplica Regla de Techo de Adulto (Adult Cap) en paciente de 45 kg', () {
      final paracetamol =
          ClinicalCatalog.drugs.firstWhere((d) => d.id == 'paracetamol');
      final res = MedicalCalculator.calculateDosage(
        drug: paracetamol,
        ageValue: 12,
        ageUnit: AgeUnit.years,
        weightKg: 45,
        heightCm: 150,
        presentation: paracetamol.presentations.last,
      );

      expect(res.isAdultCapped, isTrue);
      expect(res.dosePerAdminMg, equals(650.0));
      expect(res.suitability, isA<SuitableStatus>());
    });

    test('Amoxicilina suspensión 250 mg/5 ml calcula ml y frascos exactos (15 kg, 7 días)', () {
      final amox =
          ClinicalCatalog.drugs.firstWhere((d) => d.id == 'amoxicilina');
      final susp250 = amox.presentations.first;
      final res = MedicalCalculator.calculateDosage(
        drug: amox,
        ageValue: 5,
        ageUnit: AgeUnit.years,
        weightKg: 15,
        heightCm: 110,
        presentation: susp250,
        treatmentDays: 7,
      );

      expect(res.dosePerAdminMg, equals(400.0));
      expect(res.totalDailyDoseMg, equals(1200.0));
      expect(res.volumeAmount, equals(8.0));
      expect(res.volumeUnit, equals('ml'));
      expect(res.packagingLine, contains('2 frascos'));
      expect(res.isAdultCapped, isFalse);
    });

    test('Ceftriaxona resulta ContraindicatedStatus en neonato de 10 días', () {
      final ceftriaxona =
          ClinicalCatalog.drugs.firstWhere((d) => d.id == 'ceftriaxona');
      final ageDays = MedicalCalculator.getAgeInDays(10, AgeUnit.days);
      final ageMonths = MedicalCalculator.getAgeInMonths(10, AgeUnit.days);

      final status = MedicalCalculator.evaluateSuitability(
        ceftriaxona,
        ageMonths,
        ageDays,
      );

      expect(status, isA<ContraindicatedStatus>());
    });

    test('Holliday-Segar 14 kg calcula 1200 ml/día (50.0 ml/h) y desglose 100/50/20', () {
      final hs = MedicalCalculator.calculateHollidaySegar(14.0);

      expect(hs.dailyMl, equals(1200));
      expect(hs.hourlyMl, equals(50.0));
      expect(hs.first10Ml, equals(1000));
      expect(hs.next10Ml, equals(200));
      expect(hs.remainingMl, equals(0));
    });

    test('Tasa de Infusión de Glucosa (TIG) en solución glucosada 10% a 1200 ml/día en 14 kg', () {
      final tig = MedicalCalculator.calculateGlucoseInfusionRate(14.0, 1200, 10.0);

      expect(tig.tig, equals(6.0));
      expect(tig.status, equals('Óptimo (4.0 - 8.0)'));
    });

    test('Fórmula Schwartz Bedside para escolar (110 cm, Cr 0.5 mg/dL, 60 meses)', () {
      final egfr = MedicalCalculator.calculateSchwartzEGFR(110.0, 0.5, 60.0);

      expect(egfr.kFactor, equals(0.413));
      expect(egfr.egfr, equals(90.9));
      expect(egfr.requiresRenalAdjustment, isFalse);
    });

    test('Validación estructural AgeRestriction.fromJson con fail-fast', () {
      final valid = AgeRestriction.fromJson(<String, dynamic>{
        'minAgeMonths': 0,
        'maxAgeMonths': 1,
        'severity': 'contraindicated',
        'reason': 'Riesgo neonatal',
        'citation': 'NOM',
      });
      expect(valid.severity, equals('contraindicated'));

      expect(
        () => AgeRestriction.fromJson(<String, dynamic>{'severity': 'caution'}),
        throwsFormatException,
      );
    });
  });
}
