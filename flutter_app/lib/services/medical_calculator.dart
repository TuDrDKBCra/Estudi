import 'dart:math' as math;
import '../models/medical_models.dart';

/// Motor de cálculo clínico en Dart 3 con Pattern Matching exhaustivo y Records.
class MedicalCalculator {
  static double getAgeInMonths(double value, AgeUnit unit) => switch (unit) {
        AgeUnit.days when value <= 0 => 0.0,
        AgeUnit.days => value / 30.4375,
        AgeUnit.weeks when value <= 0 => 0.0,
        AgeUnit.weeks => (value * 7.0) / 30.4375,
        AgeUnit.months when value <= 0 => 0.0,
        AgeUnit.months => value,
        AgeUnit.years when value <= 0 => 0.0,
        AgeUnit.years => value * 12.0,
      };

  static double getAgeInDays(double value, AgeUnit unit) => switch (unit) {
        AgeUnit.days when value <= 0 => 0.0,
        AgeUnit.days => value,
        AgeUnit.weeks when value <= 0 => 0.0,
        AgeUnit.weeks => value * 7.0,
        AgeUnit.months when value <= 0 => 0.0,
        AgeUnit.months => value * 30.4375,
        AgeUnit.years when value <= 0 => 0.0,
        AgeUnit.years => value * 365.25,
      };

  static AgeGroup classifyAgeGroup(double ageMonths, double ageDays) =>
      switch ((ageDays, ageMonths)) {
        (<= 28.0, _) => AgeGroup.neonate,
        (_, <= 12.0) => AgeGroup.infant,
        (_, < 72.0) => AgeGroup.toddler,
        (_, < 144.0) => AgeGroup.child,
        (_, < 216.0) => AgeGroup.adolescent,
        (_, < 780.0) => AgeGroup.adult,
        _ => AgeGroup.elderly,
      };

  static String ageGroupLabel(AgeGroup group) => switch (group) {
        AgeGroup.neonate => 'NEONATO (0-28 días)',
        AgeGroup.infant => 'LACTANTE MENOR',
        AgeGroup.toddler => 'LACTANTE MAYOR / PREESCOLAR',
        AgeGroup.child => 'ESCOLAR',
        AgeGroup.adolescent => 'ADOLESCENTE',
        AgeGroup.adult => 'ADULTO',
        AgeGroup.elderly => 'ADULTO MAYOR',
      };

  /// Estimación de peso promedio según fórmulas de Nelson / APLS / NOM-031-SSA2.
  static double estimateWeightFromAge(double ageValue, AgeUnit ageUnit) {
    final days = getAgeInDays(ageValue, ageUnit);
    final months = getAgeInMonths(ageValue, ageUnit);
    final years = months / 12.0;

    return switch ((days, months, years)) {
      (<= 7.0, _, _) => 3.2,
      (<= 28.0, _, _) => 3.5,
      (_, <= 12.0, _) => ((months + 9.0) / 2.0 * 10).round() / 10.0,
      (_, _, <= 5.0) => (((years + 4.0) * 2.0) * 10).round() / 10.0,
      (_, _, <= 12.0) => (((years * 3.0) + 7.0) * 10).round() / 10.0,
      (_, _, < 18.0) => 55.0,
      _ => 70.0,
    };
  }

  /// Superficie corporal Mosteller: sqrt((kg * cm) / 3600).
  static double? calculateMostellerBsa(double weightKg, double heightCm) {
    if (weightKg <= 0 || heightCm <= 0) return null;
    final bsa = math.sqrt((weightKg * heightCm) / 3600.0);
    return (bsa * 100).round() / 100.0;
  }

  /// Superficie corporal Haycock (< 15 kg): 0.024265 * kg^0.5378 * cm^0.3964.
  static double? calculateHaycockBsa(double weightKg, double heightCm) {
    if (weightKg <= 0 || heightCm <= 0) return null;
    final bsa =
        0.024265 * math.pow(weightKg, 0.5378) * math.pow(heightCm, 0.3964);
    return (bsa * 100).round() / 100.0;
  }

  static double? calculateBmi(double weightKg, double heightCm) {
    if (weightKg <= 0 || heightCm <= 0) return null;
    final hm = heightCm / 100.0;
    return ((weightKg / (hm * hm)) * 10).round() / 10.0;
  }

  /// Evalúa la idoneidad por edad usando sealed class `SuitabilityStatus`.
  static SuitabilityStatus evaluateSuitability(
    Drug drug,
    double ageMonths,
    double ageDays,
  ) {
    for (final r in drug.ageRestrictions) {
      final isNeonatalWindow = r.minAgeMonths == 0 && r.maxAgeMonths <= 1.0;
      final inRange = isNeonatalWindow
          ? (ageDays <= 28.0 || ageMonths <= 1.0)
          : (ageMonths >= r.minAgeMonths && ageMonths <= r.maxAgeMonths);

      if (inRange) {
        return switch (r.severity) {
          'contraindicated' => ContraindicatedStatus(
              title: 'CONTRAINDICADO EN ESTA EDAD',
              reason: r.reason,
              citation: r.citation,
            ),
          _ => CautionStatus(
              title: 'USO CON PRECAUCIÓN / AJUSTE NECESARIO',
              reason: r.reason,
              citation: r.citation,
            ),
        };
      }
    }

    final years = ageMonths / 12.0;
    return years < 18.0
        ? SuitableStatus(
            title: 'APTO PARA LA EDAD PEDIÁTRICA',
            reason:
                'Dosificación pediátrica verificada conforme a peso y regla de Techo de Adulto.',
            citation: drug.officialCitation,
          )
        : SuitableStatus(
            title: 'APTO PARA ADULTO',
            reason: 'Dosis estándar de adulto aplicable según Cuadro Básico.',
            citation: drug.officialCitation,
          );
  }

  /// Cálculo completo posológico y de receta práctica usando Record return y Pattern Matching.
  static ({
    double effectiveWeightKg,
    bool isWeightEstimated,
    AgeGroup ageGroup,
    double ageMonths,
    double ageDays,
    SuitabilityStatus suitability,
    double dosePerAdminMg,
    double totalDailyDoseMg,
    bool isAdultCapped,
    int frequencyHours,
    String frequencyLabel,
    double volumeAmount,
    String volumeUnit,
    String prescriptionLine,
    String packagingLine,
    double? bsaMosteller,
    double? bmi,
  }) calculateDosage({
    required Drug drug,
    required double? ageValue,
    required AgeUnit ageUnit,
    required double? weightKg,
    required double? heightCm,
    required DrugPresentation presentation,
    int treatmentDays = 7,
  }) {
    final safeDays = treatmentDays.clamp(1, 30);
    final hasAge = ageValue != null && ageValue >= 0;
    final ageMonths = hasAge ? getAgeInMonths(ageValue, ageUnit) : 360.0;
    final ageDays = hasAge ? getAgeInDays(ageValue, ageUnit) : 10950.0;
    final ageGroup = classifyAgeGroup(ageMonths, ageDays);

    final bool isWeightEstimated = weightKg == null || weightKg <= 0;
    final double effectiveWeightKg = isWeightEstimated
        ? (hasAge ? estimateWeightFromAge(ageValue, ageUnit) : 70.0)
        : weightKg;

    final suitability = evaluateSuitability(drug, ageMonths, ageDays);
    final isPediatric = (ageMonths / 12.0) < 15.0;

    double dosePerAdminMg;
    double totalDailyDoseMg;
    bool isAdultCapped = false;
    int frequencyHours;
    String frequencyLabel;

    if (isPediatric) {
      final regime = drug.pediatricRegime;
      frequencyHours = regime.frequencyHours;
      frequencyLabel = regime.frequencyLabel;
      final dosesPerDay = (24 / frequencyHours).round().clamp(1, 12);

      // Pattern matching exhaustivo sobre DosingRegime
      switch (regime) {
        case PerKgPerDoseRegime(:final mgPerKgPerDose):
          final rawAdmin = effectiveWeightKg * mgPerKgPerDose;
          final rawDaily = rawAdmin * dosesPerDay;
          if (rawAdmin > drug.adultRegime.standardDoseMg ||
              rawDaily > drug.adultRegime.maxDailyDoseMg) {
            dosePerAdminMg = math.min(rawAdmin, drug.adultRegime.standardDoseMg);
            totalDailyDoseMg =
                math.min(rawDaily, drug.adultRegime.maxDailyDoseMg);
            isAdultCapped = true;
          } else {
            dosePerAdminMg = rawAdmin;
            totalDailyDoseMg = rawDaily;
          }

        case PerKgPerDayRegime(:final mgPerKgPerDay):
          final rawDaily = effectiveWeightKg * mgPerKgPerDay;
          final rawAdmin = rawDaily / dosesPerDay;
          if (rawDaily > drug.adultRegime.maxDailyDoseMg ||
              rawAdmin > drug.adultRegime.standardDoseMg) {
            totalDailyDoseMg = drug.adultRegime.maxDailyDoseMg;
            dosePerAdminMg = totalDailyDoseMg / dosesPerDay;
            isAdultCapped = true;
          } else {
            totalDailyDoseMg = rawDaily;
            dosePerAdminMg = rawAdmin;
          }

        case FixedAdultRegime(:final standardDoseMg, :final maxDailyDoseMg):
          dosePerAdminMg = standardDoseMg;
          totalDailyDoseMg =
              math.min(standardDoseMg * dosesPerDay, maxDailyDoseMg);
      }
    } else {
      frequencyHours = drug.adultRegime.frequencyHours;
      frequencyLabel = drug.adultRegime.frequencyLabel;
      dosePerAdminMg = drug.adultRegime.standardDoseMg;
      totalDailyDoseMg = math.min(
        drug.adultRegime.standardDoseMg * (24 / frequencyHours),
        drug.adultRegime.maxDailyDoseMg,
      );
    }

    dosePerAdminMg = (dosePerAdminMg * 10).round() / 10.0;
    totalDailyDoseMg = (totalDailyDoseMg * 10).round() / 10.0;
    final dosesPerDay = (24 / math.max(1, frequencyHours)).round().clamp(1, 12);

    // Cálculo volumétrico y receta comercial en México mediante switch expression
    final (:volAmount, :volUnit, :rxLine, :packLine) =
        switch (presentation.type) {
      PresentationType.suspension => () {
          final ml =
              ((dosePerAdminMg * presentation.volumeMl) / presentation.concentrationMg * 10)
                      .round() /
                  10.0;
          final totalMl = (ml * dosesPerDay * safeDays * 10).round() / 10.0;
          final bottles =
              math.max(1, (totalMl / presentation.bottleSizeMl).ceil());
          return (
            volAmount: ml,
            volUnit: 'ml',
            rxLine:
                '${presentation.name}: Administrar $ml ml vía oral cada $frequencyHours h por $safeDays días.',
            packLine:
                'Surtir $bottles ${bottles == 1 ? 'frasco' : 'frascos'} de ${presentation.bottleSizeMl.round()} ml (Total: $totalMl ml).',
          );
        }(),
      PresentationType.drops => () {
          final ml =
              ((dosePerAdminMg * presentation.volumeMl) / presentation.concentrationMg * 10)
                      .round() /
                  10.0;
          final ratio = presentation.dropRatio ?? 20.0;
          final drops = (ml * ratio).round().toDouble();
          final totalMl = (ml * dosesPerDay * safeDays * 10).round() / 10.0;
          final bottles =
              math.max(1, (totalMl / presentation.bottleSizeMl).ceil());
          return (
            volAmount: drops,
            volUnit: 'gotas ($ml ml)',
            rxLine:
                '${presentation.name}: Administrar ${drops.round()} gotas ($ml ml) vía oral cada $frequencyHours h por $safeDays días.',
            packLine:
                'Surtir $bottles ${bottles == 1 ? 'frasco gotero' : 'frascos gotero'} de ${presentation.bottleSizeMl.round()} ml.',
          );
        }(),
      PresentationType.tablet => () {
          final tabs =
              ((dosePerAdminMg / presentation.concentrationMg) * 10).round() /
                  10.0;
          final totalTabs = (tabs * dosesPerDay * safeDays).ceil();
          final boxes =
              math.max(1, (totalTabs / presentation.unitsPerBox).ceil());
          return (
            volAmount: tabs,
            volUnit: tabs == 1.0 ? 'comprimido' : 'comprimidos',
            rxLine:
                '${presentation.name}: Tomar $tabs ${tabs == 1.0 ? 'comprimido' : 'comprimidos'} vía oral cada $frequencyHours h por $safeDays días.',
            packLine:
                'Surtir $boxes ${boxes == 1 ? 'caja' : 'cajas'} (${presentation.unitsPerBox} u/caja • Total: $totalTabs pzas).',
          );
        }(),
      PresentationType.ampoule => () {
          final ml =
              ((dosePerAdminMg * presentation.volumeMl) / presentation.concentrationMg * 10)
                      .round() /
                  10.0;
          final totalVials =
              ((dosePerAdminMg / presentation.concentrationMg) * dosesPerDay * safeDays)
                  .ceil();
          return (
            volAmount: ml,
            volUnit: 'ml IV/IM',
            rxLine:
                '${presentation.name}: Administrar $dosePerAdminMg mg ($ml ml) cada $frequencyHours h por $safeDays días.',
            packLine:
                'Requiere aprox. $totalVials ${totalVials == 1 ? 'ámpula' : 'ámpulas'} para el esquema.',
          );
        }(),
      PresentationType.inhaler => (
          volAmount: dosePerAdminMg,
          volUnit: 'inhalaciones / dosis',
          rxLine:
              '${presentation.name}: Administrar $frequencyLabel (usar aerocámara en niños).',
          packLine: '1 dispositivo inhalador presurizado MDI (200 dosis).',
        ),
    };

    return (
      effectiveWeightKg: (effectiveWeightKg * 10).round() / 10.0,
      isWeightEstimated: isWeightEstimated,
      ageGroup: ageGroup,
      ageMonths: (ageMonths * 10).round() / 10.0,
      ageDays: ageDays.roundToDouble(),
      suitability: suitability,
      dosePerAdminMg: dosePerAdminMg,
      totalDailyDoseMg: totalDailyDoseMg,
      isAdultCapped: isAdultCapped,
      frequencyHours: frequencyHours,
      frequencyLabel: frequencyLabel,
      volumeAmount: volAmount,
      volumeUnit: volUnit,
      prescriptionLine: rxLine,
      packagingLine: packLine,
      bsaMosteller: heightCm != null
          ? calculateMostellerBsa(effectiveWeightKg, heightCm)
          : null,
      bmi: heightCm != null ? calculateBmi(effectiveWeightKg, heightCm) : null,
    );
  }

  /// Calculadora de Líquidos Basales de Holliday-Segar (100 / 50 / 20 ml/kg/día).
  static ({
    int dailyMl,
    double hourlyMl,
    int microdropsMin,
    int first10Ml,
    int next10Ml,
    int remainingMl,
  }) calculateHollidaySegar(double weightKg, {int factorPct = 100}) {
    final safeW = math.max(0.5, weightKg);
    final first10 = math.min(safeW, 10.0) * 100.0;
    final next10 = safeW > 10.0 ? math.min(safeW - 10.0, 10.0) * 50.0 : 0.0;
    final rem = safeW > 20.0 ? (safeW - 20.0) * 20.0 : 0.0;

    final rawBasal = math.min(first10 + next10 + rem, 2400.0);
    final adjustedDaily = ((rawBasal * factorPct) / 100.0).round();
    final hourly = (adjustedDaily / 24.0 * 10).round() / 10.0;

    return (
      dailyMl: adjustedDaily,
      hourlyMl: hourly,
      microdropsMin: hourly.round(),
      first10Ml: first10.round(),
      next10Ml: next10.round(),
      remainingMl: rem.round(),
    );
  }

  /// Tasa de Infusión de Glucosa (TIG) en mg/kg/min.
  static ({double tig, String status, String interpretation})
      calculateGlucoseInfusionRate(
    double weightKg,
    int dailyFluidMl,
    double dextrosePercent,
  ) {
    final safeW = math.max(0.5, weightKg);
    final tigRaw = (dailyFluidMl * dextrosePercent * 10.0) / (safeW * 1440.0);
    final tig = (tigRaw * 10).round() / 10.0;

    return switch (tig) {
      < 4.0 => (
          tig: tig,
          status: 'Bajo (< 4.0)',
          interpretation: 'Riesgo de hipoglucemia en neonatos/lactantes en ayuno.',
        ),
      > 8.0 => (
          tig: tig,
          status: 'Alto (> 8.0)',
          interpretation:
              'Riesgo de hiperglucemia/glucosuria; revisar vía periférica (≤ 12.5%).',
        ),
      _ => (
          tig: tig,
          status: 'Óptimo (4.0 - 8.0)',
          interpretation: 'Aporte basal fisiológico adecuado en neonatos y lactantes.',
        ),
    };
  }

  /// Fórmula Bedside Schwartz para Filtración Glomerular Pediátrica.
  static ({
    double egfr,
    double kFactor,
    bool requiresRenalAdjustment,
    String interpretation,
  }) calculateSchwartzEGFR(
    double heightCm,
    double serumCreatinineMgDl,
    double ageMonths,
  ) {
    final k = ageMonths < 12.0 ? 0.45 : 0.413;
    final egfr =
        ((k * math.max(30.0, heightCm)) / math.max(0.1, serumCreatinineMgDl) * 10)
                .round() /
            10.0;

    return switch (egfr) {
      < 30.0 => (
          egfr: egfr,
          kFactor: k,
          requiresRenalAdjustment: true,
          interpretation:
              'Disminución severa (<30): Ajuste obligatorio y evitar nefrotóxicos.',
        ),
      < 60.0 => (
          egfr: egfr,
          kFactor: k,
          requiresRenalAdjustment: true,
          interpretation:
              'Disminución moderada (30-59): Ajustar fármacos de excreción renal.',
        ),
      < 90.0 => (
          egfr: egfr,
          kFactor: k,
          requiresRenalAdjustment: false,
          interpretation: 'Reducción leve (60-89): Vigilar estado de hidratación.',
        ),
      _ => (
          egfr: egfr,
          kFactor: k,
          requiresRenalAdjustment: false,
          interpretation:
              'Función renal conservada (≥90 ml/min/1.73m²). Sin ajuste renal.',
        ),
    };
  }
}
