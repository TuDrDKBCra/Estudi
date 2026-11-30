import 'package:material_ui/material_ui.dart';
import '../data/clinical_catalog.dart';
import '../models/medical_models.dart';
import '../services/medical_calculator.dart';

class CalculatorsScalesScreen extends StatefulWidget {
  final double? weightKg;
  final double? heightCm;
  final double? ageValue;
  final AgeUnit ageUnit;
  final String? initialScaleId;

  const CalculatorsScalesScreen({
    super.key,
    required this.weightKg,
    required this.heightCm,
    required this.ageValue,
    required this.ageUnit,
    this.initialScaleId,
  });

  @override
  State<CalculatorsScalesScreen> createState() =>
      _CalculatorsScalesScreenState();
}

class _CalculatorsScalesScreenState extends State<CalculatorsScalesScreen> {
  String _mode = 'fluids';
  int _hollidayFactor = 100;
  double _dextrosePct = 10.0;
  late String _selectedScaleId;
  late final TextEditingController _crCtrl;
  double _serumCreatinine = 0.5;
  final Map<String, Map<String, int>> _scaleScores =
      <String, Map<String, int>>{};

  @override
  void initState() {
    super.initState();
    _crCtrl = TextEditingController(text: '0.5');
    _selectedScaleId = widget.initialScaleId != null &&
            ClinicalCatalog.scales.any((s) => s.id == widget.initialScaleId)
        ? widget.initialScaleId!
        : ClinicalCatalog.scales.first.id;
    if (widget.initialScaleId != null) {
      _mode = 'scales';
    }
  }

  @override
  void didUpdateWidget(covariant CalculatorsScalesScreen oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.initialScaleId != null &&
        widget.initialScaleId != oldWidget.initialScaleId &&
        ClinicalCatalog.scales.any((s) => s.id == widget.initialScaleId)) {
      _selectedScaleId = widget.initialScaleId!;
      _mode = 'scales';
    }
  }

  @override
  void dispose() {
    _crCtrl.dispose();
    super.dispose();
  }

  double _resolveEffectiveWeight() {
    final w = widget.weightKg;
    if (w != null && w > 0) return w;
    final ageVal = widget.ageValue;
    if (ageVal != null && ageVal >= 0) {
      return MedicalCalculator.estimateWeightFromAge(ageVal, widget.ageUnit);
    }
    return 14.0;
  }

  double _resolveEffectiveAgeMonths() {
    final ageVal = widget.ageValue;
    if (ageVal != null && ageVal >= 0) {
      return MedicalCalculator.getAgeInMonths(ageVal, widget.ageUnit);
    }
    return 60.0;
  }

  double _resolveEffectiveHeightCm(double ageMonths) {
    final h = widget.heightCm;
    if (h != null && h > 0) return h;
    if (ageMonths <= 12) return 50.0 + ageMonths * 2.0;
    final years = ageMonths / 12.0;
    if (years <= 12) return years * 6.0 + 77.0;
    return 165.0;
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SegmentedButton<String>(
            segments: const <ButtonSegment<String>>[
              ButtonSegment<String>(
                value: 'fluids',
                label: Text('Líquidos / TIG / Renal'),
                icon: Icon(Icons.water_drop_outlined),
              ),
              ButtonSegment<String>(
                value: 'scales',
                label: Text('Escalas Clínicas'),
                icon: Icon(Icons.checklist_rounded),
              ),
            ],
            selected: <String>{_mode},
            onSelectionChanged: (sel) {
              setState(() => _mode = sel.first);
            },
          ),
          const SizedBox(height: 16),
          if (_mode == 'fluids')
            _buildFluidsSection(context)
          else
            _buildScalesSection(context),
        ],
      ),
    );
  }

  Widget _buildFluidsSection(BuildContext context) {
    final weight = _resolveEffectiveWeight();
    final ageMonths = _resolveEffectiveAgeMonths();
    final heightCm = _resolveEffectiveHeightCm(ageMonths);

    final hs = MedicalCalculator.calculateHollidaySegar(
      weight,
      factorPct: _hollidayFactor,
    );
    final tig = MedicalCalculator.calculateGlucoseInfusionRate(
      weight,
      hs.dailyMl,
      _dextrosePct,
    );
    final egfr = MedicalCalculator.calculateSchwartzEGFR(
      heightCm,
      _serumCreatinine,
      ageMonths,
    );
    final mosteller = MedicalCalculator.calculateMostellerBsa(weight, heightCm);
    final haycock = MedicalCalculator.calculateHaycockBsa(weight, heightCm);

    final colorScheme = Theme.of(context).colorScheme;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Row(
              children: [
                Icon(Icons.monitor_weight_outlined, color: colorScheme.primary),
                const SizedBox(width: 10),
                Expanded(
                  child: Text(
                    'Base de cálculo activa: ${weight.toStringAsFixed(1)} kg · '
                    '${heightCm.toStringAsFixed(0)} cm '
                    '${widget.weightKg == null ? "(peso estimado por edad)" : "(peso capturado)"}',
                    style: const TextStyle(
                      fontSize: 13,
                      fontWeight: FontWeight.w600,
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        // Holliday-Segar
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.water_drop_rounded, color: colorScheme.primary),
                    const SizedBox(width: 8),
                    const Expanded(
                      child: Text(
                        'Líquidos Basales (Holliday-Segar 100/50/20)',
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: <int>[80, 100, 120].map((factor) {
                    return ChoiceChip(
                      label: Text('Factor $factor%'),
                      selected: _hollidayFactor == factor,
                      onSelected: (_) =>
                          setState(() => _hollidayFactor = factor),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'Volumen / 24h',
                        value: '${hs.dailyMl} ml',
                        highlight: true,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'Bomba Infusión',
                        value: '${hs.hourlyMl.toStringAsFixed(1)} ml/h',
                        highlight: false,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'Microgotero',
                        value: '${hs.microdropsMin} mcg/min',
                        highlight: false,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  'Desglose 100%: 1os 10 kg (${hs.first10Ml} ml) · '
                  '2os 10 kg (${hs.next10Ml} ml) · '
                  'Resto (${hs.remainingMl} ml)',
                  style: TextStyle(
                    fontSize: 12,
                    color: colorScheme.onSurfaceVariant,
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        // TIG
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.bolt_rounded, color: colorScheme.secondary),
                    const SizedBox(width: 8),
                    const Expanded(
                      child: Text(
                        'Tasa de Infusión de Glucosa (TIG / GIR)',
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: <double>[5.0, 7.5, 10.0, 12.5].map((pct) {
                    return ChoiceChip(
                      label: Text('Glucosa ${pct.toStringAsFixed(pct % 1 == 0 ? 0 : 1)}%'),
                      selected: _dextrosePct == pct,
                      onSelected: (_) => setState(() => _dextrosePct = pct),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'TIG Calculada',
                        value: '${tig.tig.toStringAsFixed(2)} mg/kg/min',
                        highlight: true,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      flex: 2,
                      child: Container(
                        padding: const EdgeInsets.all(10),
                        decoration: BoxDecoration(
                          color: isDark
                              ? const Color(0xFF1E293B)
                              : colorScheme.surfaceContainerHighest,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              tig.status,
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.bold,
                                color: colorScheme.primary,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              tig.interpretation,
                              style: const TextStyle(fontSize: 11.5),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        // Bedside Schwartz & BSA
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.biotech_rounded, color: colorScheme.tertiary),
                    const SizedBox(width: 8),
                    const Expanded(
                      child: Text(
                        'Función Renal (Schwartz) y Superficie Corporal',
                        style: TextStyle(
                          fontSize: 15,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Row(
                  children: [
                    Expanded(
                      flex: 2,
                      child: TextField(
                        controller: _crCtrl,
                        keyboardType: const TextInputType.numberWithOptions(
                          decimal: true,
                        ),
                        decoration: const InputDecoration(
                          labelText: 'Creatinina Sérica (mg/dL)',
                          border: OutlineInputBorder(),
                          isDense: true,
                        ),
                        onChanged: (txt) {
                          final parsed =
                              double.tryParse(txt.replaceAll(',', '.'));
                          if (parsed != null && parsed > 0) {
                            setState(() => _serumCreatinine = parsed);
                          }
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 3,
                      child: _CalcMetricTile(
                        label: 'TFG Schwartz (k=${egfr.kFactor})',
                        value:
                            '${egfr.egfr.toStringAsFixed(1)} ml/min/1.73m²',
                        highlight: !egfr.requiresRenalAdjustment,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: egfr.requiresRenalAdjustment
                        ? (isDark
                            ? const Color(0xFF4C0519)
                            : const Color(0xFFFFF1F2))
                        : (isDark
                            ? const Color(0xFF064E3B)
                            : const Color(0xFFECFDF5)),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    egfr.interpretation,
                    style: TextStyle(
                      fontSize: 12,
                      fontWeight: FontWeight.w600,
                      color: egfr.requiresRenalAdjustment
                          ? const Color(0xFFE11D48)
                          : Colors.teal.shade700,
                    ),
                  ),
                ),
                const Divider(height: 22),
                Row(
                  children: [
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'SC Mosteller',
                        value: mosteller != null
                            ? '${mosteller.toStringAsFixed(2)} m²'
                            : 'N/D',
                        highlight: false,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: _CalcMetricTile(
                        label: 'SC Haycock (<15 kg)',
                        value: haycock != null
                            ? '${haycock.toStringAsFixed(2)} m²'
                            : 'N/D',
                        highlight: false,
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildScalesSection(BuildContext context) {
    final scale = ClinicalCatalog.scales.firstWhere(
      (s) => s.id == _selectedScaleId,
      orElse: () => ClinicalCatalog.scales.first,
    );
    final selectedForScale =
        _scaleScores.putIfAbsent(scale.id, () => <String, int>{});
    for (final param in scale.parameters) {
      selectedForScale.putIfAbsent(param.id, () => param.options.first.score);
    }

    final totalScore =
        selectedForScale.values.fold<int>(0, (sum, val) => sum + val);
    final interp = scale.interpretations.firstWhere(
      (i) => totalScore >= i.minScore && totalScore <= i.maxScore,
      orElse: () => scale.interpretations.last,
    );

    final isDark = Theme.of(context).brightness == Brightness.dark;
    // Pattern matching exhaustivo / switch expression sobre el nivel de severidad
    final (Color bannerBg, Color bannerFg, IconData bannerIcon) =
        switch (interp.level) {
      'optimal' => (
          isDark ? const Color(0xFF064E3B) : const Color(0xFFECFDF5),
          Colors.teal.shade700,
          Icons.check_circle_rounded,
        ),
      'mild' => (
          isDark ? const Color(0xFF0C4A6E) : const Color(0xFFE0F2FE),
          Colors.lightBlue.shade700,
          Icons.info_rounded,
        ),
      'moderate' => (
          isDark ? const Color(0xFF422006) : const Color(0xFFFFFBEB),
          Colors.amber.shade700,
          Icons.warning_amber_rounded,
        ),
      'severe' => (
          isDark ? const Color(0xFF4C0519) : const Color(0xFFFFF1F2),
          const Color(0xFFE11D48),
          Icons.emergency_rounded,
        ),
      _ => (
          isDark ? const Color(0xFF1E293B) : const Color(0xFFF1F5F9),
          Theme.of(context).colorScheme.primary,
          Icons.analytics_outlined,
        ),
    };

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: ClinicalCatalog.scales.map((s) {
            return ChoiceChip(
              label: Text(s.shortName),
              selected: s.id == scale.id,
              onSelected: (_) => setState(() => _selectedScaleId = s.id),
            );
          }).toList(),
        ),
        const SizedBox(height: 12),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            scale.name,
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            '${scale.category} · ${scale.description}',
                            style: TextStyle(
                              fontSize: 12.5,
                              color: Theme.of(context)
                                  .colorScheme
                                  .onSurfaceVariant,
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 10),
                    Container(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 12,
                        vertical: 8,
                      ),
                      decoration: BoxDecoration(
                        color: bannerBg,
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(
                            color: bannerFg.withValues(alpha: 0.45)),
                      ),
                      child: Column(
                        children: [
                          Text(
                            '$totalScore pts',
                            style: TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.bold,
                              color: bannerFg,
                            ),
                          ),
                          const Text(
                            'Total',
                            style: TextStyle(fontSize: 10),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: bannerBg,
                    borderRadius: BorderRadius.circular(12),
                    border:
                        Border.all(color: bannerFg.withValues(alpha: 0.4)),
                  ),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Icon(bannerIcon, color: bannerFg, size: 22),
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              interp.title,
                              style: TextStyle(
                                fontWeight: FontWeight.bold,
                                color: bannerFg,
                              ),
                            ),
                            const SizedBox(height: 2),
                            Text(
                              interp.action,
                              style: const TextStyle(fontSize: 12.5),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 10),
        ...scale.parameters.map((param) {
          final currentVal = selectedForScale[param.id] ?? 0;
          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    param.label,
                    style: const TextStyle(
                      fontSize: 14,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: param.options.map((opt) {
                      final isSelected = opt.score == currentVal;
                      return ChoiceChip(
                        label: Text('${opt.score} pt · ${opt.text}'),
                        selected: isSelected,
                        onSelected: (_) {
                          setState(() {
                            selectedForScale[param.id] = opt.score;
                          });
                        },
                      );
                    }).toList(),
                  ),
                ],
              ),
            ),
          );
        }),
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 6),
          child: Text(
            'Fuente: ${scale.citation}',
            style: TextStyle(
              fontSize: 11.5,
              fontStyle: FontStyle.italic,
              color: Theme.of(context).colorScheme.onSurfaceVariant,
            ),
          ),
        ),
      ],
    );
  }
}

class _CalcMetricTile extends StatelessWidget {
  final String label;
  final String value;
  final bool highlight;

  const _CalcMetricTile({
    required this.label,
    required this.value,
    required this.highlight,
  });

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Container(
      padding: const EdgeInsets.all(10),
      decoration: BoxDecoration(
        color: highlight
            ? scheme.primaryContainer
            : scheme.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(10),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: TextStyle(
              fontSize: 11,
              color: highlight
                  ? scheme.onPrimaryContainer
                  : scheme.onSurfaceVariant,
            ),
          ),
          const SizedBox(height: 3),
          Text(
            value,
            style: TextStyle(
              fontSize: 14.5,
              fontWeight: FontWeight.bold,
              color: highlight ? scheme.onPrimaryContainer : scheme.onSurface,
            ),
          ),
        ],
      ),
    );
  }
}
