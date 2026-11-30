import 'package:material_ui/material_ui.dart';
import 'data/clinical_catalog.dart';
import 'models/medical_models.dart';
import 'screens/calculators_scales_screen.dart';
import 'screens/patient_dosing_screen.dart';
import 'screens/percentiles_stages_screen.dart';
import 'screens/study_srs_screen.dart';

void main() {
  runApp(const EstudiApp());
}

class EstudiApp extends StatefulWidget {
  const EstudiApp({super.key});

  @override
  State<EstudiApp> createState() => _EstudiAppState();
}

class _EstudiAppState extends State<EstudiApp> {
  ThemeMode _themeMode = ThemeMode.system;

  void _toggleTheme() {
    setState(() {
      _themeMode = _themeMode == ThemeMode.dark
          ? ThemeMode.light
          : ThemeMode.dark;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Estudi — Pediatría y Posología México',
      debugShowCheckedModeBanner: false,
      themeMode: _themeMode,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0284C7),
          brightness: Brightness.light,
        ),
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
      ),
      darkTheme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF0284C7),
          brightness: Brightness.dark,
        ),
        scaffoldBackgroundColor: const Color(0xFF0B1120),
      ),
      home: _EstudiShell(
        isDarkMode: _themeMode == ThemeMode.dark,
        onToggleTheme: _toggleTheme,
      ),
    );
  }
}

class _EstudiShell extends StatefulWidget {
  final bool isDarkMode;
  final VoidCallback onToggleTheme;

  const _EstudiShell({
    required this.isDarkMode,
    required this.onToggleTheme,
  });

  @override
  State<_EstudiShell> createState() => _EstudiShellState();
}

class _EstudiShellState extends State<_EstudiShell> {
  int _selectedIndex = 0;
  double? _ageValue = 5.0;
  AgeUnit _ageUnit = AgeUnit.years;
  double? _weightKg = 14.0;
  double? _heightCm = 110.0;
  String _selectedDrugId = ClinicalCatalog.drugs.first.id;
  String _selectedDiagnosisId = '';
  String? _focusScaleId;

  Future<void> _openSpotlightSearch() async {
    final result = await showSearch<_SearchEntry?>(
      context: context,
      delegate: _EstudiSearchDelegate(),
    );
    if (result == null || !mounted) return;

    setState(() {
      switch (result.kind) {
        case _SearchKind.drug:
          _selectedDrugId = result.id;
          _selectedIndex = 0;
        case _SearchKind.diagnosis:
          _selectedDiagnosisId = result.id;
          final diag = ClinicalCatalog.diagnoses.firstWhere(
            (d) => d.id == result.id,
            orElse: () => ClinicalCatalog.diagnoses.first,
          );
          if (diag.firstLineDrugIds.isNotEmpty) {
            _selectedDrugId = diag.firstLineDrugIds.first;
          }
          _selectedIndex = 0;
        case _SearchKind.scale:
          _focusScaleId = result.id;
          _selectedIndex = 1;
        case _SearchKind.stage:
          _selectedIndex = 2;
      }
    });
  }

  Widget _buildActiveScreen() {
    return switch (_selectedIndex) {
      0 => PatientDosingScreen(
          ageValue: _ageValue,
          ageUnit: _ageUnit,
          weightKg: _weightKg,
          heightCm: _heightCm,
          selectedDrugId: _selectedDrugId,
          selectedDiagnosisId: _selectedDiagnosisId,
          onPatientChanged: (data) {
            setState(() {
              _ageValue = data.age;
              _ageUnit = data.unit;
              _weightKg = data.weight;
              _heightCm = data.height;
            });
          },
          onDrugChanged: (id) => setState(() => _selectedDrugId = id),
          onDiagnosisChanged: (id) => setState(() => _selectedDiagnosisId = id),
        ),
      1 => CalculatorsScalesScreen(
          weightKg: _weightKg,
          heightCm: _heightCm,
          ageValue: _ageValue,
          ageUnit: _ageUnit,
          initialScaleId: _focusScaleId,
        ),
      2 => PercentilesStagesScreen(
          ageValue: _ageValue,
          ageUnit: _ageUnit,
          weightKg: _weightKg,
        ),
      _ => const StudySrsScreen(),
    };
  }

  @override
  Widget build(BuildContext context) {
    final bool isDark = Theme.of(context).brightness == Brightness.dark;

    return LayoutBuilder(
      builder: (context, constraints) {
        final bool isWide = constraints.maxWidth >= 768;

        return Scaffold(
          appBar: AppBar(
            titleSpacing: 16,
            title: const Row(
              children: [
                Icon(Icons.medical_services_rounded, size: 22),
                SizedBox(width: 8),
                Flexible(
                  child: Text(
                    'Estudi',
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(fontWeight: FontWeight.bold),
                  ),
                ),
              ],
            ),
            actions: [
              IconButton(
                tooltip: 'Buscar fármaco, diagnóstico, escala o vacuna',
                onPressed: _openSpotlightSearch,
                icon: const Icon(Icons.search_rounded),
              ),
              IconButton(
                tooltip: isDark ? 'Modo claro' : 'Modo oscuro',
                onPressed: widget.onToggleTheme,
                icon: Icon(
                  isDark ? Icons.light_mode_rounded : Icons.dark_mode_rounded,
                ),
              ),
              const SizedBox(width: 4),
            ],
          ),
          body: isWide
              ? Row(
                  children: [
                    NavigationRail(
                      selectedIndex: _selectedIndex,
                      labelType: NavigationRailLabelType.all,
                      onDestinationSelected: (idx) {
                        setState(() {
                          _selectedIndex = idx;
                          if (idx != 1) _focusScaleId = null;
                        });
                      },
                      destinations: const <NavigationRailDestination>[
                        NavigationRailDestination(
                          icon: Icon(Icons.medication_outlined),
                          selectedIcon: Icon(Icons.medication_rounded),
                          label: Text('Dosis'),
                        ),
                        NavigationRailDestination(
                          icon: Icon(Icons.calculate_outlined),
                          selectedIcon: Icon(Icons.calculate_rounded),
                          label: Text('Escalas'),
                        ),
                        NavigationRailDestination(
                          icon: Icon(Icons.show_chart_outlined),
                          selectedIcon: Icon(Icons.show_chart_rounded),
                          label: Text('OMS/Etapas'),
                        ),
                        NavigationRailDestination(
                          icon: Icon(Icons.school_outlined),
                          selectedIcon: Icon(Icons.school_rounded),
                          label: Text('Estudio'),
                        ),
                      ],
                    ),
                    const VerticalDivider(width: 1),
                    Expanded(
                      child: SafeArea(
                        left: false,
                        child: _buildActiveScreen(),
                      ),
                    ),
                  ],
                )
              : SafeArea(
                  bottom: false,
                  child: _buildActiveScreen(),
                ),
          bottomNavigationBar: isWide
              ? null
              : SafeArea(
                  top: false,
                  child: NavigationBar(
                    selectedIndex: _selectedIndex,
                    onDestinationSelected: (idx) {
                      setState(() {
                        _selectedIndex = idx;
                        if (idx != 1) _focusScaleId = null;
                      });
                    },
                    destinations: const <NavigationDestination>[
                      NavigationDestination(
                        icon: Icon(Icons.medication_outlined),
                        selectedIcon: Icon(Icons.medication_rounded),
                        label: 'Dosis',
                      ),
                      NavigationDestination(
                        icon: Icon(Icons.calculate_outlined),
                        selectedIcon: Icon(Icons.calculate_rounded),
                        label: 'Escalas',
                      ),
                      NavigationDestination(
                        icon: Icon(Icons.show_chart_outlined),
                        selectedIcon: Icon(Icons.show_chart_rounded),
                        label: 'OMS',
                      ),
                      NavigationDestination(
                        icon: Icon(Icons.school_outlined),
                        selectedIcon: Icon(Icons.school_rounded),
                        label: 'Estudio',
                      ),
                    ],
                  ),
                ),
        );
      },
    );
  }
}

enum _SearchKind { drug, diagnosis, scale, stage }

class _SearchEntry {
  final _SearchKind kind;
  final String id;
  final String title;
  final String subtitle;
  final String searchBlob;

  const _SearchEntry({
    required this.kind,
    required this.id,
    required this.title,
    required this.subtitle,
    required this.searchBlob,
  });
}

class _EstudiSearchDelegate extends SearchDelegate<_SearchEntry?> {
  _EstudiSearchDelegate()
      : super(searchFieldLabel: 'Buscar fármaco, diagnóstico, escala o vacuna...');

  List<_SearchEntry> _buildCatalog() {
    return <_SearchEntry>[
      ...ClinicalCatalog.drugs.map(
        (d) => _SearchEntry(
          kind: _SearchKind.drug,
          id: d.id,
          title: d.genericName,
          subtitle: '${d.category} · ${d.tradeNames}',
          searchBlob:
              '${d.genericName} ${d.tradeNames} ${d.category} ${d.description}'
                  .toLowerCase(),
        ),
      ),
      ...ClinicalCatalog.diagnoses.map(
        (diag) => _SearchEntry(
          kind: _SearchKind.diagnosis,
          id: diag.id,
          title: diag.name,
          subtitle: 'Diagnóstico · ${diag.specialty}',
          searchBlob:
              '${diag.name} ${diag.specialty} ${diag.diagnosticMethodology}'
                  .toLowerCase(),
        ),
      ),
      ...ClinicalCatalog.scales.map(
        (s) => _SearchEntry(
          kind: _SearchKind.scale,
          id: s.id,
          title: s.name,
          subtitle: 'Escala clínica · ${s.category}',
          searchBlob: '${s.name} ${s.shortName} ${s.category} ${s.description}'
              .toLowerCase(),
        ),
      ),
      ...ClinicalCatalog.stages.map(
        (st) => _SearchEntry(
          kind: _SearchKind.stage,
          id: st.id,
          title: '${st.name} (${st.ageRangeDisplay})',
          subtitle:
              'Vacunas MX: ${st.vaccines.map((v) => v.name).join(", ")}',
          searchBlob:
              '${st.name} ${st.ageRangeDisplay} ${st.overview} ${st.vaccines.map((v) => '${v.name} ${v.disease}').join(' ')}'
                  .toLowerCase(),
        ),
      ),
    ];
  }

  @override
  List<Widget>? buildActions(BuildContext context) {
    return [
      if (query.isNotEmpty)
        IconButton(
          onPressed: () => query = '',
          icon: const Icon(Icons.clear_rounded),
        ),
    ];
  }

  @override
  Widget? buildLeading(BuildContext context) {
    return IconButton(
      onPressed: () => close(context, null),
      icon: const Icon(Icons.arrow_back_rounded),
    );
  }

  @override
  Widget buildResults(BuildContext context) => _buildList(context);

  @override
  Widget buildSuggestions(BuildContext context) => _buildList(context);

  Widget _buildList(BuildContext context) {
    final q = query.trim().toLowerCase();
    final entries = _buildCatalog();
    final matches = q.isEmpty
        ? entries
        : entries.where((e) => e.searchBlob.contains(q)).toList();

    if (matches.isEmpty) {
      return const Center(
        child: Padding(
          padding: EdgeInsets.all(24),
          child: Text('Sin coincidencias en Estudi.'),
        ),
      );
    }

    return ListView.separated(
      itemCount: matches.length,
      separatorBuilder: (_, __) => const Divider(height: 1),
      itemBuilder: (context, index) {
        final item = matches[index];
        final IconData icon = switch (item.kind) {
          _SearchKind.drug => Icons.medication_rounded,
          _SearchKind.diagnosis => Icons.medical_information_outlined,
          _SearchKind.scale => Icons.checklist_rounded,
          _SearchKind.stage => Icons.vaccines_rounded,
        };
        return ListTile(
          leading: Icon(icon),
          title: Text(item.title),
          subtitle: Text(
            item.subtitle,
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
          onTap: () => close(context, item),
        );
      },
    );
  }
}
