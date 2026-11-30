/// Unidades de edad soportadas en el perfil clínico.
enum AgeUnit { days, weeks, months, years }

/// Grupos etarios pediátricos y adultos conforme a guías mexicanas y OMS.
enum AgeGroup { neonate, infant, toddler, child, adolescent, adult, elderly }

/// Formas farmacéuticas disponibles en México (COFEPRIS / PLM).
enum PresentationType { suspension, drops, tablet, ampoule, inhaler }

/// Jerarquía sellada para el estado de idoneidad del fármaco según edad.
sealed class SuitabilityStatus {
  final String title;
  final String reason;
  final String citation;

  const SuitabilityStatus({
    required this.title,
    required this.reason,
    required this.citation,
  });
}

final class SuitableStatus extends SuitabilityStatus {
  const SuitableStatus({
    required super.title,
    required super.reason,
    required super.citation,
  });
}

final class CautionStatus extends SuitabilityStatus {
  const CautionStatus({
    required super.title,
    required super.reason,
    required super.citation,
  });
}

final class ContraindicatedStatus extends SuitabilityStatus {
  const ContraindicatedStatus({
    required super.title,
    required super.reason,
    required super.citation,
  });
}

/// Regímenes posológicos algebraicos para garantizar exhaustividad en el motor de cálculo.
sealed class DosingRegime {
  final int frequencyHours;
  final String frequencyLabel;
  final double maxDailyDoseMg;
  final String citation;

  const DosingRegime({
    required this.frequencyHours,
    required this.frequencyLabel,
    required this.maxDailyDoseMg,
    required this.citation,
  });
}

final class PerKgPerDayRegime extends DosingRegime {
  final double mgPerKgPerDay;

  const PerKgPerDayRegime({
    required this.mgPerKgPerDay,
    required super.frequencyHours,
    required super.frequencyLabel,
    required super.maxDailyDoseMg,
    required super.citation,
  });
}

final class PerKgPerDoseRegime extends DosingRegime {
  final double mgPerKgPerDose;

  const PerKgPerDoseRegime({
    required this.mgPerKgPerDose,
    required super.frequencyHours,
    required super.frequencyLabel,
    required super.maxDailyDoseMg,
    required super.citation,
  });
}

final class FixedAdultRegime extends DosingRegime {
  final double standardDoseMg;

  const FixedAdultRegime({
    required this.standardDoseMg,
    required super.frequencyHours,
    required super.frequencyLabel,
    required super.maxDailyDoseMg,
    required super.citation,
  });
}

class AgeRestriction {
  final double minAgeMonths;
  final double maxAgeMonths;
  final String severity; // 'caution' | 'contraindicated'
  final String reason;
  final String citation;

  const AgeRestriction({
    required this.minAgeMonths,
    required this.maxAgeMonths,
    required this.severity,
    required this.reason,
    required this.citation,
  });

  factory AgeRestriction.fromJson(Map<String, dynamic> json) {
    if (json
        case {
          'severity': final String severity,
          'reason': final String reason,
          'citation': final String citation,
        }) {
      return AgeRestriction(
        minAgeMonths: (json['minAgeMonths'] as num?)?.toDouble() ?? 0.0,
        maxAgeMonths: (json['maxAgeMonths'] as num?)?.toDouble() ?? 9999.0,
        severity: severity,
        reason: reason,
        citation: citation,
      );
    }
    throw FormatException('AgeRestriction JSON inválido: $json');
  }
}

class DrugPresentation {
  final String id;
  final String name;
  final PresentationType type;
  final double concentrationMg;
  final double volumeMl;
  final String unitLabel;
  final double? dropRatio;
  final double bottleSizeMl;
  final int unitsPerBox;
  final String mexicoTradeInfo;

  const DrugPresentation({
    required this.id,
    required this.name,
    required this.type,
    required this.concentrationMg,
    this.volumeMl = 5.0,
    this.unitLabel = 'ml',
    this.dropRatio,
    this.bottleSizeMl = 100.0,
    this.unitsPerBox = 10,
    required this.mexicoTradeInfo,
  });
}

class Drug {
  final String id;
  final String genericName;
  final String tradeNames;
  final String category;
  final String description;
  final DosingRegime pediatricRegime;
  final FixedAdultRegime adultRegime;
  final List<DrugPresentation> presentations;
  final List<AgeRestriction> ageRestrictions;
  final List<String> clinicalPearls;
  final String officialCitation;

  const Drug({
    required this.id,
    required this.genericName,
    required this.tradeNames,
    required this.category,
    required this.description,
    required this.pediatricRegime,
    required this.adultRegime,
    required this.presentations,
    required this.ageRestrictions,
    required this.clinicalPearls,
    required this.officialCitation,
  });
}

class Diagnosis {
  final String id;
  final String name;
  final String specialty;
  final List<String> firstLineDrugIds;
  final String diagnosticMethodology;
  final List<String> diagnosticCriteria;
  final String citation;

  const Diagnosis({
    required this.id,
    required this.name,
    required this.specialty,
    required this.firstLineDrugIds,
    required this.diagnosticMethodology,
    required this.diagnosticCriteria,
    required this.citation,
  });
}

class ScaleOption {
  final int score;
  final String text;

  const ScaleOption({required this.score, required this.text});
}

class ScaleParameter {
  final String id;
  final String label;
  final List<ScaleOption> options;

  const ScaleParameter({
    required this.id,
    required this.label,
    required this.options,
  });
}

class ScaleInterpretation {
  final int minScore;
  final int maxScore;
  final String level; // 'optimal' | 'mild' | 'moderate' | 'severe'
  final String title;
  final String action;

  const ScaleInterpretation({
    required this.minScore,
    required this.maxScore,
    required this.level,
    required this.title,
    required this.action,
  });
}

class ClinicalScale {
  final String id;
  final String name;
  final String shortName;
  final String category;
  final String description;
  final List<ScaleParameter> parameters;
  final List<ScaleInterpretation> interpretations;
  final String citation;

  const ClinicalScale({
    required this.id,
    required this.name,
    required this.shortName,
    required this.category,
    required this.description,
    required this.parameters,
    required this.interpretations,
    required this.citation,
  });
}

class VaccineInfo {
  final String name;
  final String disease;
  final String routeAndDose;
  final String scheduleMexico;
  final String citation;

  const VaccineInfo({
    required this.name,
    required this.disease,
    required this.routeAndDose,
    required this.scheduleMexico,
    required this.citation,
  });
}

class PediatricStage {
  final String id;
  final String name;
  final String ageRangeDisplay;
  final String overview;
  final List<String> milestones;
  final List<String> warningSigns;
  final List<VaccineInfo> vaccines;
  final String citation;

  const PediatricStage({
    required this.id,
    required this.name,
    required this.ageRangeDisplay,
    required this.overview,
    required this.milestones,
    required this.warningSigns,
    required this.vaccines,
    required this.citation,
  });
}

class FlashcardItem {
  final String id;
  final String category;
  final String front;
  final String title;
  final String pediatricDose;
  final String adultDose;
  final String pearl;

  const FlashcardItem({
    required this.id,
    required this.category,
    required this.front,
    required this.title,
    required this.pediatricDose,
    required this.adultDose,
    required this.pearl,
  });
}
