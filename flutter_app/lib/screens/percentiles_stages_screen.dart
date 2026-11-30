import 'dart:math' as math;
import 'package:material_ui/material_ui.dart';
import '../data/clinical_catalog.dart';
import '../models/medical_models.dart';
import '../services/medical_calculator.dart';

class PercentilesStagesScreen extends StatefulWidget {
  final double? ageValue;
  final AgeUnit ageUnit;
  final double? weightKg;

  const PercentilesStagesScreen({
    super.key,
    required this.ageValue,
    required this.ageUnit,
    required this.weightKg,
  });

  @override
  State<PercentilesStagesScreen> createState() =>
      _PercentilesStagesScreenState();
}

class _PercentilesStagesScreenState extends State<PercentilesStagesScreen> {
  String _selectedStageId = ClinicalCatalog.stages.first.id;

  double _resolveAgeMonths() {
    final val = widget.ageValue;
    if (val == null || val < 0) return 12.0;
    return MedicalCalculator.getAgeInMonths(val, widget.ageUnit);
  }

  double _resolveWeightKg() {
    final w = widget.weightKg;
    if (w != null && w > 0) return w;
    final val = widget.ageValue;
    if (val != null && val >= 0) {
      return MedicalCalculator.estimateWeightFromAge(val, widget.ageUnit);
    }
    return 9.6;
  }

  ({double p3, double p50, double p97}) _interpolateWho(double ageMonths) {
    const pts = ClinicalCatalog.whoWeightPoints;
    final clamped = ageMonths.clamp(0.0, 120.0);

    for (var i = 0; i < pts.length - 1; i++) {
      final a = pts[i];
      final b = pts[i + 1];
      if (clamped >= a.ageMonths && clamped <= b.ageMonths) {
        final span = b.ageMonths - a.ageMonths;
        final t = span == 0 ? 0.0 : (clamped - a.ageMonths) / span;
        return (
          p3: a.p3 + (b.p3 - a.p3) * t,
          p50: a.p50 + (b.p50 - a.p50) * t,
          p97: a.p97 + (b.p97 - a.p97) * t,
        );
      }
    }
    final last = pts.last;
    return (p3: last.p3, p50: last.p50, p97: last.p97);
  }

  @override
  Widget build(BuildContext context) {
    final ageMonths = _resolveAgeMonths();
    final weightKg = _resolveWeightKg();
    final isWithinWhoRange = ageMonths <= 120.0;
    final ref = _interpolateWho(ageMonths);

    // Clasificación con Pattern Matching relacional / records de Dart 3
    final (String bandTitle, String bandDetail, Color bandColor) = switch ((
      isWithinWhoRange,
      weightKg < ref.p3,
      weightKg > ref.p97,
      weightKg < ref.p50,
    )) {
      (false, _, _, _) => (
          'Fuera de rango OMS 0-120 meses',
          'Edad actual (${ageMonths.toStringAsFixed(1)} m) supera la referencia pediátrica 0-10 años; usar IMC adulto.',
          Theme.of(context).colorScheme.primary,
        ),
      (true, true, _, _) => (
          'Por debajo del Percentil 3 (Riesgo Desnutrición)',
          'Peso ${weightKg.toStringAsFixed(1)} kg < P3 (${ref.p3.toStringAsFixed(1)} kg). Evaluar talla/peso y descartar desnutrición aguda.',
          const Color(0xFFE11D48),
        ),
      (true, _, true, _) => (
          'Por arriba del Percentil 97 (Sobrepeso / Obesidad)',
          'Peso ${weightKg.toStringAsFixed(1)} kg > P97 (${ref.p97.toStringAsFixed(1)} kg). Revisar P/T, IMC por edad y hábitos nutricionales.',
          Colors.amber.shade700,
        ),
      (true, false, false, true) => (
          'Rango Normal (Entre P3 y P50)',
          'Peso ${weightKg.toStringAsFixed(1)} kg dentro de parámetros esperados (P3: ${ref.p3.toStringAsFixed(1)} kg · P50: ${ref.p50.toStringAsFixed(1)} kg).',
          Colors.teal.shade700,
        ),
      (true, false, false, false) => (
          'Rango Normal (Entre P50 y P97)',
          'Peso ${weightKg.toStringAsFixed(1)} kg dentro de parámetros esperados (P50: ${ref.p50.toStringAsFixed(1)} kg · P97: ${ref.p97.toStringAsFixed(1)} kg).',
          Colors.teal.shade700,
        ),
    };

    final colorScheme = Theme.of(context).colorScheme;
    final isDark = Theme.of(context).brightness == Brightness.dark;
    final activeStage = ClinicalCatalog.stages.firstWhere(
      (s) => s.id == _selectedStageId,
      orElse: () => ClinicalCatalog.stages.first,
    );

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Curva OMS Peso/Edad
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.show_chart_rounded,
                          color: colorScheme.primary),
                      const SizedBox(width: 8),
                      const Expanded(
                        child: Text(
                          'Percentiles OMS Peso / Edad (0 – 120 meses)',
                          style: TextStyle(
                            fontSize: 15.5,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text(
                    'Paciente: ${ageMonths.toStringAsFixed(1)} meses · '
                    '${weightKg.toStringAsFixed(1)} kg '
                    '${widget.weightKg == null ? "(estimado)" : ""}',
                    style: TextStyle(
                      fontSize: 12.5,
                      color: colorScheme.onSurfaceVariant,
                    ),
                  ),
                  const SizedBox(height: 12),
                  // Altura y ancho acotados explícitamente para evitar errores de viewport
                  SizedBox(
                    height: 220,
                    width: double.infinity,
                    child: CustomPaint(
                      painter: _WhoWeightChartPainter(
                        points: ClinicalCatalog.whoWeightPoints,
                        patientAgeMonths:
                            isWithinWhoRange ? ageMonths : null,
                        patientWeightKg: isWithinWhoRange ? weightKg : null,
                        isDark: isDark,
                        primaryColor: colorScheme.primary,
                      ),
                    ),
                  ),
                  const SizedBox(height: 10),
                  const Wrap(
                    spacing: 14,
                    runSpacing: 6,
                    children: [
                      _LegendItem(color: Color(0xFFF59E0B), label: 'P97'),
                      _LegendItem(color: Color(0xFF10B981), label: 'P50 (Mediana)'),
                      _LegendItem(color: Color(0xFFEF4444), label: 'P3'),
                      _LegendItem(color: Color(0xFF0284C7), label: 'Paciente'),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: bandColor.withValues(alpha: isDark ? 0.18 : 0.1),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: bandColor.withValues(alpha: 0.45)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          bandTitle,
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            color: bandColor,
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          bandDetail,
                          style: const TextStyle(fontSize: 12.5),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          // Etapas Pediátricas & Vacunación México
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Icon(Icons.child_care_rounded,
                          color: colorScheme.primary),
                      const SizedBox(width: 8),
                      const Expanded(
                        child: Text(
                          'Etapas Pediátricas & Esquema México (CENAPRECE)',
                          style: TextStyle(
                            fontSize: 15.5,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: ClinicalCatalog.stages.map((stage) {
                      return ChoiceChip(
                        label: Text(stage.name),
                        selected: stage.id == activeStage.id,
                        onSelected: (_) =>
                            setState(() => _selectedStageId = stage.id),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 14),
                  Text(
                    '${activeStage.name} (${activeStage.ageRangeDisplay})',
                    style: const TextStyle(
                      fontSize: 16,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 6),
                  Text(
                    activeStage.overview,
                    style: const TextStyle(fontSize: 13),
                  ),
                  const SizedBox(height: 12),
                  _StageBulletSection(
                    title: 'Hitos Esperados y Cuidados',
                    icon: Icons.verified_outlined,
                    accentColor: Colors.teal.shade700,
                    items: activeStage.milestones,
                  ),
                  const SizedBox(height: 10),
                  _StageBulletSection(
                    title: 'Datos de Alarma',
                    icon: Icons.report_problem_outlined,
                    accentColor: const Color(0xFFE11D48),
                    items: activeStage.warningSigns,
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Vacunas Correspondientes (Cartilla Nacional de Salud)',
                    style: TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.bold,
                    ),
                  ),
                  const SizedBox(height: 8),
                  ...activeStage.vaccines.map((vax) {
                    return Container(
                      margin: const EdgeInsets.only(bottom: 8),
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: colorScheme.surfaceContainerHighest,
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            vax.name,
                            style: TextStyle(
                              fontWeight: FontWeight.bold,
                              color: colorScheme.primary,
                            ),
                          ),
                          const SizedBox(height: 3),
                          Text(
                            'Previene: ${vax.disease} · Vía/Dosis: ${vax.routeAndDose}',
                            style: const TextStyle(fontSize: 12),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Esquema MX: ${vax.scheduleMexico}',
                            style: const TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w600,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            'Ref: ${vax.citation}',
                            style: TextStyle(
                              fontSize: 11,
                              fontStyle: FontStyle.italic,
                              color: colorScheme.onSurfaceVariant,
                            ),
                          ),
                        ],
                      ),
                    );
                  }),
                  const SizedBox(height: 6),
                  Text(
                    'Cita normativa: ${activeStage.citation}',
                    style: TextStyle(
                      fontSize: 11.5,
                      fontStyle: FontStyle.italic,
                      color: colorScheme.onSurfaceVariant,
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _WhoWeightChartPainter extends CustomPainter {
  final List<({double ageMonths, double p3, double p50, double p97})> points;
  final double? patientAgeMonths;
  final double? patientWeightKg;
  final bool isDark;
  final Color primaryColor;

  _WhoWeightChartPainter({
    required this.points,
    required this.patientAgeMonths,
    required this.patientWeightKg,
    required this.isDark,
    required this.primaryColor,
  });

  @override
  void paint(Canvas canvas, Size size) {
    const double padL = 34;
    const double padR = 12;
    const double padT = 12;
    const double padB = 24;
    final double plotW = math.max(10, size.width - padL - padR);
    final double plotH = math.max(10, size.height - padT - padB);

    const double maxAge = 120.0;
    const double maxWeight = 52.0;

    Offset toPixel(double months, double weight) {
      final x = padL + (months.clamp(0.0, maxAge) / maxAge) * plotW;
      final y =
          padT + plotH - (weight.clamp(0.0, maxWeight) / maxWeight) * plotH;
      return Offset(x, y);
    }

    final gridPaint = Paint()
      ..color = isDark ? const Color(0xFF334155) : const Color(0xFFE2E8F0)
      ..strokeWidth = 1;

    final labelStyle = TextStyle(
      fontSize: 10,
      color: isDark ? const Color(0xFF94A3B8) : const Color(0xFF64748B),
    );

    for (final wTick in <double>[0, 10, 20, 30, 40, 50]) {
      final y = toPixel(0, wTick).dy;
      canvas.drawLine(Offset(padL, y), Offset(padL + plotW, y), gridPaint);
      final tp = TextPainter(
        text: TextSpan(text: '${wTick.toInt()}', style: labelStyle),
        textDirection: TextDirection.ltr,
      )..layout();
      tp.paint(canvas, Offset(4, y - tp.height / 2));
    }

    for (final mTick in <double>[0, 24, 60, 84, 120]) {
      final x = toPixel(mTick, 0).dx;
      canvas.drawLine(Offset(x, padT), Offset(x, padT + plotH), gridPaint);
      final tp = TextPainter(
        text: TextSpan(text: '${mTick.toInt()}m', style: labelStyle),
        textDirection: TextDirection.ltr,
      )..layout();
      tp.paint(canvas, Offset(x - tp.width / 2, padT + plotH + 4));
    }

    void drawCurve(double Function(({double ageMonths, double p3, double p50, double p97})) selector, Color color, {bool dashed = false}) {
      final paint = Paint()
        ..color = color
        ..strokeWidth = dashed ? 1.8 : 2.5
        ..style = PaintingStyle.stroke;

      final path = Path();
      for (var i = 0; i < points.length; i++) {
        final pt = toPixel(points[i].ageMonths, selector(points[i]));
        if (i == 0) {
          path.moveTo(pt.dx, pt.dy);
        } else {
          path.lineTo(pt.dx, pt.dy);
        }
      }
      canvas.drawPath(path, paint);
    }

    drawCurve((p) => p.p97, const Color(0xFFF59E0B), dashed: true);
    drawCurve((p) => p.p50, const Color(0xFF10B981));
    drawCurve((p) => p.p3, const Color(0xFFEF4444), dashed: true);

    final m = patientAgeMonths;
    final w = patientWeightKg;
    if (m != null && w != null) {
      final pos = toPixel(m, w);
      canvas.drawCircle(
        pos,
        8,
        Paint()..color = primaryColor.withValues(alpha: 0.25),
      );
      canvas.drawCircle(pos, 5, Paint()..color = primaryColor);
      canvas.drawCircle(
        pos,
        2,
        Paint()..color = Colors.white,
      );
    }
  }

  @override
  bool shouldRepaint(covariant _WhoWeightChartPainter oldDelegate) {
    return oldDelegate.patientAgeMonths != patientAgeMonths ||
        oldDelegate.patientWeightKg != patientWeightKg ||
        oldDelegate.isDark != isDark;
  }
}

class _LegendItem extends StatelessWidget {
  final Color color;
  final String label;

  const _LegendItem({required this.color, required this.label});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 10,
          height: 10,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 5),
        Text(label, style: const TextStyle(fontSize: 11.5)),
      ],
    );
  }
}

class _StageBulletSection extends StatelessWidget {
  final String title;
  final IconData icon;
  final Color accentColor;
  final List<String> items;

  const _StageBulletSection({
    required this.title,
    required this.icon,
    required this.accentColor,
    required this.items,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: accentColor.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: accentColor.withValues(alpha: 0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, size: 17, color: accentColor),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  title,
                  style: TextStyle(
                    fontWeight: FontWeight.bold,
                    fontSize: 13,
                    color: accentColor,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          ...items.map(
            (item) => Padding(
              padding: const EdgeInsets.only(bottom: 4),
              child: Text('• $item', style: const TextStyle(fontSize: 12.5)),
            ),
          ),
        ],
      ),
    );
  }
}
