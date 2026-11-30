import 'package:material_ui/material_ui.dart';
import 'package:flutter/services.dart';
import '../data/clinical_catalog.dart';
import '../models/medical_models.dart';
import '../services/medical_calculator.dart';

class PatientDosingScreen extends StatefulWidget {
  final double? ageValue;
  final AgeUnit ageUnit;
  final double? weightKg;
  final double? heightCm;
  final String selectedDrugId;
  final String selectedDiagnosisId;
  final ValueChanged<({double? age, AgeUnit unit, double? weight, double? height})>
      onPatientChanged;
  final ValueChanged<String> onDrugChanged;
  final ValueChanged<String> onDiagnosisChanged;

  const PatientDosingScreen({
    super.key,
    required this.ageValue,
    required this.ageUnit,
    required this.weightKg,
    required this.heightCm,
    required this.selectedDrugId,
    required this.selectedDiagnosisId,
    required this.onPatientChanged,
    required this.onDrugChanged,
    required this.onDiagnosisChanged,
  });

  @override
  State<PatientDosingScreen> createState() => _PatientDosingScreenState();
}

class _PatientDosingScreenState extends State<PatientDosingScreen> {
  late final TextEditingController _ageCtrl;
  late final TextEditingController _weightCtrl;
  late final TextEditingController _heightCtrl;

  String _selectedCategory = 'Todos';
  String _selectedPresentationId = '';
  int _treatmentDays = 7;
  bool _isDetailedView = false;

  static const List<String> _categories = [
    'Todos',
    'Antibiótico',
    'Analgésico / Antipirético',
    'Antiinflamatorio',
    'Corticosteroide',
    'Antiemético / Gastro',
  ];

  @override
  void initState() {
    super.initState();
    _ageCtrl = TextEditingController(
      text: widget.ageValue?.toString() ?? '3',
    );
    _weightCtrl = TextEditingController(
      text: widget.weightKg?.toString() ?? '',
    );
    _heightCtrl = TextEditingController(
      text: widget.heightCm?.toString() ?? '95',
    );
  }

  @override
  void dispose() {
    _ageCtrl.dispose();
    _weightCtrl.dispose();
    _heightCtrl.dispose();
    super.dispose();
  }

  void _applyPreset(double age, AgeUnit unit, double? weight, double height) {
    _ageCtrl.text = age.toString();
    _weightCtrl.text = weight?.toString() ?? '';
    _heightCtrl.text = height.toString();
    widget.onPatientChanged((
      age: age,
      unit: unit,
      weight: weight,
      height: height,
    ));
  }

  @override
  Widget build(BuildContext context) {
    final drugsFiltered = ClinicalCatalog.drugs
        .where((d) => _selectedCategory == 'Todos' || d.category == _selectedCategory)
        .toList();

    final currentDrug = ClinicalCatalog.drugs.firstWhere(
      (d) => d.id == widget.selectedDrugId,
      orElse: () => ClinicalCatalog.drugs.first,
    );

    final activePresentation = currentDrug.presentations.firstWhere(
      (p) => p.id == _selectedPresentationId,
      orElse: () => currentDrug.presentations.first,
    );

    final calc = MedicalCalculator.calculateDosage(
      drug: currentDrug,
      ageValue: widget.ageValue,
      ageUnit: widget.ageUnit,
      weightKg: widget.weightKg,
      heightCm: widget.heightCm,
      presentation: activePresentation,
      treatmentDays: _treatmentDays,
    );

    final suitability = calc.suitability;
    // Pattern matching exhaustivo sobre sealed class SuitabilityStatus
    final (bannerBg, bannerFg, bannerIcon) = switch (suitability) {
      SuitableStatus() => (
          _ClinicalColors.emeraldBg(context),
          Colors.teal.shade700,
          Icons.check_circle_rounded,
        ),
      CautionStatus() => (
          Theme.of(context).brightness == Brightness.dark
              ? const Color(0xFF422006)
              : const Color(0xFFFFFBEB),
          Colors.amber.shade700,
          Icons.warning_amber_rounded,
        ),
      ContraindicatedStatus() => (
          Theme.of(context).brightness == Brightness.dark
              ? const Color(0xFF4C0519)
              : const Color(0xFFFFF1F2),
          const Color(0xFFE11D48),
          Icons.cancel_rounded,
        ),
    };

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 16, 16, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Encabezado con Density Toggle y Atajos de Edad
          Card(
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      const Icon(Icons.auto_awesome, size: 18, color: Color(0xFF0284C7)),
                      const SizedBox(width: 8),
                      const Expanded(
                        child: Text(
                          'Atajos de Edad & Densidad Visual',
                          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                      ),
                      FilledButton.tonalIcon(
                        onPressed: () => setState(() => _isDetailedView = !_isDetailedView),
                        icon: Icon(
                          _isDetailedView ? Icons.view_agenda : Icons.bolt,
                          size: 16,
                        ),
                        label: Text(
                          _isDetailedView ? 'Detallada' : 'Rápida',
                          style: const TextStyle(fontSize: 12),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 6,
                    children: [
                      ActionChip(
                        label: const Text('Neonato 15d (3.4kg)'),
                        onPressed: () => _applyPreset(15, AgeUnit.days, 3.4, 50),
                      ),
                      ActionChip(
                        label: const Text('Lactante 6m'),
                        onPressed: () => _applyPreset(6, AgeUnit.months, null, 67),
                      ),
                      ActionChip(
                        label: const Text('Preescolar 3a'),
                        onPressed: () => _applyPreset(3, AgeUnit.years, null, 95),
                      ),
                      ActionChip(
                        label: const Text('Adolescente 14a (72kg)'),
                        onPressed: () => _applyPreset(14, AgeUnit.years, 72, 162),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),

          const SizedBox(height: 14),

          // Perfil del Paciente (inputs dentro de Row SIEMPRE con Expanded -> anti unbounded width)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Text(
                    'Perfil del Paciente',
                    style: TextStyle(fontSize: 15, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        flex: 3,
                        child: TextField(
                          controller: _ageCtrl,
                          keyboardType: const TextInputType.numberWithOptions(decimal: true),
                          decoration: const InputDecoration(
                            labelText: 'Edad',
                            border: OutlineInputBorder(),
                            isDense: true,
                          ),
                          onChanged: (v) {
                            widget.onPatientChanged((
                              age: double.tryParse(v),
                              unit: widget.ageUnit,
                              weight: widget.weightKg,
                              height: widget.heightCm,
                            ));
                          },
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        flex: 2,
                        child: DropdownButtonFormField<AgeUnit>(
                          key: ValueKey<AgeUnit>(widget.ageUnit),
                          initialValue: widget.ageUnit,
                          decoration: const InputDecoration(
                            labelText: 'Unidad',
                            border: OutlineInputBorder(),
                            isDense: true,
                          ),
                          items: const [
                            DropdownMenuItem(value: AgeUnit.days, child: Text('Días')),
                            DropdownMenuItem(value: AgeUnit.weeks, child: Text('Sem')),
                            DropdownMenuItem(value: AgeUnit.months, child: Text('Meses')),
                            DropdownMenuItem(value: AgeUnit.years, child: Text('Años')),
                          ],
                          onChanged: (u) {
                            if (u != null) {
                              widget.onPatientChanged((
                                age: widget.ageValue,
                                unit: u,
                                weight: widget.weightKg,
                                height: widget.heightCm,
                              ));
                            }
                          },
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: TextField(
                          controller: _weightCtrl,
                          keyboardType: const TextInputType.numberWithOptions(decimal: true),
                          decoration: InputDecoration(
                            labelText: 'Peso (kg)',
                            hintText: 'Est: ${calc.effectiveWeightKg}',
                            border: const OutlineInputBorder(),
                            isDense: true,
                          ),
                          onChanged: (v) {
                            widget.onPatientChanged((
                              age: widget.ageValue,
                              unit: widget.ageUnit,
                              weight: v.trim().isEmpty ? null : double.tryParse(v),
                              height: widget.heightCm,
                            ));
                          },
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: TextField(
                          controller: _heightCtrl,
                          keyboardType: const TextInputType.numberWithOptions(decimal: true),
                          decoration: const InputDecoration(
                            labelText: 'Talla (cm)',
                            border: OutlineInputBorder(),
                            isDense: true,
                          ),
                          onChanged: (v) {
                            widget.onPatientChanged((
                              age: widget.ageValue,
                              unit: widget.ageUnit,
                              weight: widget.weightKg,
                              height: double.tryParse(v),
                            ));
                          },
                        ),
                      ),
                    ],
                  ),
                  if (calc.isWeightEstimated) ...[
                    const SizedBox(height: 10),
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: Colors.amber.withValues(alpha: 0.12),
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Row(
                        children: [
                          const Icon(Icons.info_outline, size: 18, color: Colors.amber),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              'Peso auto-estimado (Nelson/APLS): ${calc.effectiveWeightKg} kg',
                              style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ],
              ),
            ),
          ),

          const SizedBox(height: 14),

          // Diagnóstico opcional y Selector de Medicamento por Categoría
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  DropdownButtonFormField<String>(
                    key: ValueKey<String>(widget.selectedDiagnosisId),
                    initialValue: widget.selectedDiagnosisId,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      labelText: 'Diagnóstico Clínico (Opcional)',
                      border: OutlineInputBorder(),
                      isDense: true,
                    ),
                    items: [
                      const DropdownMenuItem(
                        value: '',
                        child: Text('Consulta general del fármaco (sin diagnóstico)'),
                      ),
                      ...ClinicalCatalog.diagnoses.map(
                        (diag) => DropdownMenuItem(
                          value: diag.id,
                          child: Text(
                            '${diag.name} (${diag.specialty})',
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ),
                    ],
                    onChanged: (val) {
                      if (val != null) {
                        widget.onDiagnosisChanged(val);
                      }
                    },
                  ),
                  const SizedBox(height: 14),
                  Wrap(
                    spacing: 6,
                    runSpacing: 6,
                    children: _categories.map((cat) {
                      return ChoiceChip(
                        label: Text(cat, style: const TextStyle(fontSize: 11)),
                        selected: _selectedCategory == cat,
                        onSelected: (_) => setState(() => _selectedCategory = cat),
                      );
                    }).toList(),
                  ),
                  const SizedBox(height: 12),
                  DropdownButtonFormField<String>(
                    key: ValueKey<String>('${currentDrug.id}_$_selectedCategory'),
                    initialValue: drugsFiltered.any((d) => d.id == currentDrug.id)
                        ? currentDrug.id
                        : drugsFiltered.first.id,
                    isExpanded: true,
                    decoration: const InputDecoration(
                      labelText: 'Medicamento',
                      border: OutlineInputBorder(),
                      isDense: true,
                    ),
                    items: drugsFiltered
                        .map(
                          (d) => DropdownMenuItem(
                            value: d.id,
                            child: Text(
                              '${d.genericName} (${d.tradeNames})',
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        )
                        .toList(),
                    onChanged: (id) {
                      if (id != null) {
                        setState(() => _selectedPresentationId = '');
                        widget.onDrugChanged(id);
                      }
                    },
                  ),
                  const SizedBox(height: 12),
                  const Text(
                    'Presentación en México (COFEPRIS):',
                    style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                  ),
                  const SizedBox(height: 8),
                  RadioGroup<String>(
                    groupValue: activePresentation.id,
                    onChanged: (v) {
                      if (v != null) setState(() => _selectedPresentationId = v);
                    },
                    child: Column(
                      children: currentDrug.presentations
                          .map(
                            (pres) => RadioListTile<String>(
                              dense: true,
                              contentPadding: EdgeInsets.zero,
                              title: Text(pres.name, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                              subtitle: Text(pres.mexicoTradeInfo, style: const TextStyle(fontSize: 11)),
                              value: pres.id,
                            ),
                          )
                          .toList(),
                    ),
                  ),
                ],
              ),
            ),
          ),

          const SizedBox(height: 14),

          // Banner de Idoneidad (Pattern Matched)
          Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(
              color: bannerBg,
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: bannerFg.withValues(alpha: 0.45)),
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
                        '${suitability.title} • ${MedicalCalculator.ageGroupLabel(calc.ageGroup)}',
                        style: TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 12,
                          color: bannerFg,
                        ),
                      ),
                      const SizedBox(height: 4),
                      Text(suitability.reason, style: const TextStyle(fontSize: 12)),
                    ],
                  ),
                ),
              ],
            ),
          ),

          const SizedBox(height: 14),

          // Tablero de Dosificación y Receta Práctica
          Card(
            elevation: 2,
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          currentDrug.genericName,
                          style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w900),
                        ),
                      ),
                      Chip(label: Text(calc.frequencyLabel)),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: _DoseMetricBox(
                          label: 'Dosis por toma',
                          value: '${calc.dosePerAdminMg} mg',
                          color: const Color(0xFF0284C7),
                        ),
                      ),
                      const SizedBox(width: 10),
                      Expanded(
                        child: _DoseMetricBox(
                          label: 'Volumen / Unidad',
                          value: '${calc.volumeAmount} ${calc.volumeUnit}',
                          color: const Color(0xFF0D9488),
                        ),
                      ),
                    ],
                  ),
                  if (calc.isAdultCapped) ...[
                    const SizedBox(height: 12),
                    Container(
                      padding: const EdgeInsets.all(10),
                      decoration: BoxDecoration(
                        color: Colors.amber.withValues(alpha: 0.15),
                        borderRadius: BorderRadius.circular(12),
                        border: Border.all(color: Colors.amber),
                      ),
                      child: const Row(
                        children: [
                          Icon(Icons.shield_outlined, color: Colors.amber, size: 20),
                          SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              'TECHO DE ADULTO APLICADO: Se topó automáticamente al máximo de adulto para evitar sobredosificación.',
                              style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                  const SizedBox(height: 14),
                  // Receta Práctica México
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: const Color(0xFF10B981).withValues(alpha: 0.1),
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: const Color(0xFF10B981).withValues(alpha: 0.35)),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            const Expanded(
                              child: Text(
                                'Receta Práctica (México)',
                                style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                              ),
                            ),
                            DropdownButton<int>(
                              value: _treatmentDays,
                              underline: const SizedBox.shrink(),
                              items: const [3, 5, 7, 10, 14]
                                  .map((d) => DropdownMenuItem(value: d, child: Text('$d días')))
                                  .toList(),
                              onChanged: (d) {
                                if (d != null) setState(() => _treatmentDays = d);
                              },
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        Text(
                          calc.prescriptionLine,
                          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                        ),
                        const SizedBox(height: 4),
                        Text(calc.packagingLine, style: const TextStyle(fontSize: 12)),
                        const SizedBox(height: 10),
                        Align(
                          alignment: Alignment.centerRight,
                          child: FilledButton.icon(
                            onPressed: () {
                              Clipboard.setData(
                                ClipboardData(
                                  text: '${calc.prescriptionLine}\n${calc.packagingLine}',
                                ),
                              );
                              ScaffoldMessenger.of(context).showSnackBar(
                                const SnackBar(content: Text('Receta copiada al portapapeles')),
                              );
                            },
                            icon: const Icon(Icons.copy, size: 16),
                            label: const Text('Copiar Receta'),
                          ),
                        ),
                      ],
                    ),
                  ),
                  if (_isDetailedView) ...[
                    const SizedBox(height: 14),
                    const Divider(),
                    const Text(
                      'Perlas Clínicas y Cita Oficial:',
                      style: TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                    ),
                    const SizedBox(height: 6),
                    ...currentDrug.clinicalPearls.map(
                      (p) => Padding(
                        padding: const EdgeInsets.only(bottom: 4),
                        child: Text('• $p', style: const TextStyle(fontSize: 12)),
                      ),
                    ),
                    const SizedBox(height: 6),
                    Text(
                      'Cita: ${currentDrug.officialCitation}',
                      style: const TextStyle(fontSize: 11, fontStyle: FontStyle.italic),
                    ),
                  ],
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}

class _ClinicalColors {
  static Color emeraldBg(BuildContext context) =>
      Theme.of(context).brightness == Brightness.dark
          ? const Color(0xFF064E3B)
          : const Color(0xFFECFDF5);
}

class _DoseMetricBox extends StatelessWidget {
  final String label;
  final String value;
  final Color color;

  const _DoseMetricBox({
    required this.label,
    required this.value,
    required this.color,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: color.withValues(alpha: 0.1),
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: color.withValues(alpha: 0.3)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: color)),
          const SizedBox(height: 4),
          FittedBox(
            fit: BoxFit.scaleDown,
            alignment: Alignment.centerLeft,
            child: Text(
              value,
              style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w900),
            ),
          ),
        ],
      ),
    );
  }
}
