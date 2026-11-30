import 'package:material_ui/material_ui.dart';
import '../data/clinical_catalog.dart';
import '../models/medical_models.dart';

class _QuizQuestion {
  final String id;
  final String prompt;
  final List<String> options;
  final int correctIndex;
  final String explanation;

  const _QuizQuestion({
    required this.id,
    required this.prompt,
    required this.options,
    required this.correctIndex,
    required this.explanation,
  });
}

class StudySrsScreen extends StatefulWidget {
  const StudySrsScreen({super.key});

  @override
  State<StudySrsScreen> createState() => _StudySrsScreenState();
}

class _StudySrsScreenState extends State<StudySrsScreen> {
  String _mode = 'flashcards';
  String _filter = 'all';
  int _cardIndex = 0;
  bool _isFlipped = false;
  final Map<String, String> _srsStatus = <String, String>{};

  int _quizIndex = 0;
  int? _selectedOption;
  int _quizCorrectCount = 0;
  bool _quizFinished = false;

  static const List<_QuizQuestion> _quizQuestions = <_QuizQuestion>[
    _QuizQuestion(
      id: 'q1',
      prompt:
          'Niño de 15 kg con Otitis Media Aguda (OMA). Amoxicilina dosis alta (80 mg/kg/día c/8h) con suspensión de 250 mg/5 ml. ¿Cuántos ml por toma le corresponden?',
      options: <String>[
        '4 ml cada 8 horas',
        '8 ml cada 8 horas',
        '12 ml cada 8 horas',
        '5 ml cada 12 horas',
      ],
      correctIndex: 1,
      explanation:
          '15 kg × 80 mg/kg/día = 1200 mg/día ÷ 3 tomas = 400 mg por toma. '
          'En suspensión 250 mg / 5 ml (50 mg/ml): 400 mg ÷ 50 mg/ml = 8 ml cada 8 horas.',
    ),
    _QuizQuestion(
      id: 'q2',
      prompt:
          'Lactante/preescolar de 14 kg sin deshidratación clínica. ¿Cuál es su requerimiento hídrico basal por Holliday-Segar (100%) en 24 horas y velocidad de bomba?',
      options: <String>[
        '1000 ml/día (41.7 ml/h)',
        '1200 ml/día (50.0 ml/h)',
        '1400 ml/día (58.3 ml/h)',
        '1100 ml/día (45.8 ml/h)',
      ],
      correctIndex: 1,
      explanation:
          'Primeros 10 kg × 100 ml = 1000 ml + siguientes 4 kg × 50 ml = 200 ml. '
          'Total = 1200 ml/24h ÷ 24 h = 50.0 ml/h.',
    ),
    _QuizQuestion(
      id: 'q3',
      prompt:
          'Adolescente de 12 años y 65 kg con fiebre. Paracetamol se calcula a 15 mg/kg/dosis (65 × 15 = 975 mg). ¿Qué dosis debes prescribir aplicando la Regla de Techo de Adulto?',
      options: <String>[
        '1000 mg cada 6 horas',
        '975 mg cada 6 horas',
        '500 mg (o 650 mg máx) cada 6 horas',
        '1500 mg dosis única',
      ],
      correctIndex: 2,
      explanation:
          'Nunca superar la dosis estándar/máxima del adulto por kilo calculado. '
          'Al exceder 500 mg por toma (techo adulto estándar México), se topa a 500 mg (máx 4 g/día).',
    ),
    _QuizQuestion(
      id: 'q4',
      prompt:
          'Recién nacido de 10 días de vida con sospecha de infección bacteriana. ¿Por qué está CONTRAINDICADA la Ceftriaxona en este grupo etario?',
      options: <String>[
        'Produce oto-nefrotoxicidad inmediata',
        'Desplaza bilirrubina de albúmina (riesgo de kernícterus) y precipita con calcio IV',
        'Causa aplasia medular reversible en menores de 1 mes',
        'No cruza la barrera hematoencefálica en neonatos',
      ],
      correctIndex: 1,
      explanation:
          'En neonatos ≤ 28 días (especialmente hiperbilirrubinémicos o con soluciones cálcicas), '
          'la ceftriaxona es sustituida por Cefotaxima + Ampicilina (NOM/AAP).',
    ),
    _QuizQuestion(
      id: 'q5',
      prompt:
          'Escolar de 5 años con talla de 110 cm y creatinina sérica de 0.5 mg/dL. Usando Schwartz Bedside (k = 0.413), ¿cuál es su TFG estimada?',
      options: <String>[
        '65.4 ml/min/1.73m²',
        '90.9 ml/min/1.73m²',
        '110.0 ml/min/1.73m²',
        '45.5 ml/min/1.73m²',
      ],
      correctIndex: 1,
      explanation:
          'TFG = (0.413 × 110 cm) / 0.5 mg/dL = 45.43 / 0.5 = 90.86 ≈ 90.9 ml/min/1.73m² (función renal conservada).',
    ),
  ];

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
                value: 'flashcards',
                label: Text('Flashcards SRS'),
                icon: Icon(Icons.style_outlined),
              ),
              ButtonSegment<String>(
                value: 'quiz',
                label: Text('Quiz Express Dosis'),
                icon: Icon(Icons.quiz_outlined),
              ),
            ],
            selected: <String>{_mode},
            onSelectionChanged: (sel) => setState(() => _mode = sel.first),
          ),
          const SizedBox(height: 16),
          if (_mode == 'flashcards')
            _buildFlashcardsSection(context)
          else
            _buildQuizSection(context),
        ],
      ),
    );
  }

  Widget _buildFlashcardsSection(BuildContext context) {
    const allCards = ClinicalCatalog.flashcards;
    final masteredCount =
        allCards.where((c) => _srsStatus[c.id] == 'easy').length;
    final progress =
        allCards.isEmpty ? 0.0 : masteredCount / allCards.length;

    final List<FlashcardItem> filtered = switch (_filter) {
      'review' => allCards.where((c) => _srsStatus[c.id] != 'easy').toList(),
      'mastered' => allCards.where((c) => _srsStatus[c.id] == 'easy').toList(),
      _ => allCards,
    };

    final colorScheme = Theme.of(context).colorScheme;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.psychology_alt_rounded,
                        color: colorScheme.primary),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        'Dominio SRS: $masteredCount / ${allCards.length} tarjetas dominadas',
                        style: const TextStyle(
                          fontWeight: FontWeight.bold,
                          fontSize: 13.5,
                        ),
                      ),
                    ),
                    Text(
                      '${(progress * 100).round()}%',
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        color: colorScheme.primary,
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 8),
                ClipRRect(
                  borderRadius: BorderRadius.circular(8),
                  child: LinearProgressIndicator(
                    value: progress,
                    minHeight: 8,
                  ),
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  children: <({String id, String label})>[
                    (id: 'all', label: 'Todas (${allCards.length})'),
                    (
                      id: 'review',
                      label:
                          'Por Repasar (${allCards.length - masteredCount})'
                    ),
                    (id: 'mastered', label: 'Dominadas ($masteredCount)'),
                  ].map((f) {
                    return ChoiceChip(
                      label: Text(f.label),
                      selected: _filter == f.id,
                      onSelected: (_) {
                        setState(() {
                          _filter = f.id;
                          _cardIndex = 0;
                          _isFlipped = false;
                        });
                      },
                    );
                  }).toList(),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        if (filtered.isEmpty)
          Card(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                children: [
                  Icon(Icons.emoji_events_rounded,
                      size: 42, color: Colors.amber.shade600),
                  const SizedBox(height: 8),
                  const Text(
                    '¡Sin tarjetas en este filtro!',
                    style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15),
                  ),
                  const SizedBox(height: 4),
                  Text(
                    _filter == 'review'
                        ? 'Ya dominaste todas las tarjetas disponibles.'
                        : 'Marca tarjetas como "Fácil" para verlas en Dominadas.',
                    textAlign: TextAlign.center,
                  ),
                ],
              ),
            ),
          )
        else
          Builder(
            builder: (context) {
              final safeIndex = _cardIndex % filtered.length;
              final card = filtered[safeIndex];
              final status = _srsStatus[card.id];

              return Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  InkWell(
                    borderRadius: BorderRadius.circular(16),
                    onTap: () => setState(() => _isFlipped = !_isFlipped),
                    child: Card(
                      color: _isFlipped
                          ? (isDark
                              ? const Color(0xFF0F172A)
                              : colorScheme.primaryContainer
                                  .withValues(alpha: 0.35))
                          : null,
                      child: ConstrainedBox(
                        constraints: const BoxConstraints(minHeight: 220),
                        child: Padding(
                          padding: const EdgeInsets.all(20),
                          child: Column(
                            mainAxisAlignment: MainAxisAlignment.center,
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Row(
                                children: [
                                  Chip(
                                    label: Text(
                                      card.category,
                                      style: const TextStyle(fontSize: 11),
                                    ),
                                    visualDensity: VisualDensity.compact,
                                  ),
                                  const Spacer(),
                                  if (status != null)
                                    Chip(
                                      label: Text(
                                        switch (status) {
                                          'easy' => 'Fácil ✓',
                                          'good' => 'Regular',
                                          _ => 'Difícil',
                                        },
                                        style: const TextStyle(fontSize: 11),
                                      ),
                                      visualDensity: VisualDensity.compact,
                                    ),
                                  const SizedBox(width: 6),
                                  Text(
                                    '${safeIndex + 1} / ${filtered.length}',
                                    style: TextStyle(
                                      fontSize: 12,
                                      color: colorScheme.onSurfaceVariant,
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 16),
                              if (!_isFlipped) ...[
                                Text(
                                  card.front,
                                  style: const TextStyle(
                                    fontSize: 17,
                                    fontWeight: FontWeight.bold,
                                    height: 1.35,
                                  ),
                                ),
                                const SizedBox(height: 20),
                                Row(
                                  mainAxisAlignment: MainAxisAlignment.center,
                                  children: [
                                    Icon(Icons.touch_app_outlined,
                                        size: 16,
                                        color: colorScheme.onSurfaceVariant),
                                    const SizedBox(width: 6),
                                    Text(
                                      'Toca la tarjeta para ver respuesta',
                                      style: TextStyle(
                                        fontSize: 12,
                                        color: colorScheme.onSurfaceVariant,
                                      ),
                                    ),
                                  ],
                                ),
                              ] else ...[
                                Text(
                                  card.title,
                                  style: TextStyle(
                                    fontSize: 16,
                                    fontWeight: FontWeight.bold,
                                    color: colorScheme.primary,
                                  ),
                                ),
                                const SizedBox(height: 10),
                                Text(
                                  'Pediatría: ${card.pediatricDose}',
                                  style: const TextStyle(
                                    fontSize: 13.5,
                                    fontWeight: FontWeight.w600,
                                  ),
                                ),
                                const SizedBox(height: 4),
                                Text(
                                  'Adulto: ${card.adultDose}',
                                  style: const TextStyle(fontSize: 13),
                                ),
                                const Divider(height: 18),
                                Text(
                                  'Perla: ${card.pearl}',
                                  style: const TextStyle(fontSize: 12.5),
                                ),
                              ],
                            ],
                          ),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(height: 12),
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton(
                          style: OutlinedButton.styleFrom(
                            minimumSize: const Size.fromHeight(48),
                            foregroundColor: const Color(0xFFE11D48),
                          ),
                          onPressed: () {
                            setState(() {
                              _srsStatus[card.id] = 'hard';
                              _isFlipped = false;
                              _cardIndex = (_cardIndex + 1) % filtered.length;
                            });
                          },
                          child: const Text('Difícil'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: OutlinedButton(
                          style: OutlinedButton.styleFrom(
                            minimumSize: const Size.fromHeight(48),
                            foregroundColor: Colors.amber.shade700,
                          ),
                          onPressed: () {
                            setState(() {
                              _srsStatus[card.id] = 'good';
                              _isFlipped = false;
                              _cardIndex = (_cardIndex + 1) % filtered.length;
                            });
                          },
                          child: const Text('Regular'),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Expanded(
                        child: FilledButton(
                          style: FilledButton.styleFrom(
                            minimumSize: const Size.fromHeight(48),
                          ),
                          onPressed: () {
                            setState(() {
                              _srsStatus[card.id] = 'easy';
                              _isFlipped = false;
                              _cardIndex = (_cardIndex + 1) % filtered.length;
                            });
                          },
                          child: const Text('Fácil'),
                        ),
                      ),
                    ],
                  ),
                ],
              );
            },
          ),
      ],
    );
  }

  Widget _buildQuizSection(BuildContext context) {
    final colorScheme = Theme.of(context).colorScheme;
    final isDark = Theme.of(context).brightness == Brightness.dark;

    if (_quizFinished) {
      return Card(
        child: Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            children: [
              Icon(
                _quizCorrectCount >= 4
                    ? Icons.workspace_premium_rounded
                    : Icons.school_rounded,
                size: 52,
                color: colorScheme.primary,
              ),
              const SizedBox(height: 12),
              Text(
                'Resultado: $_quizCorrectCount / ${_quizQuestions.length}',
                style: const TextStyle(
                  fontSize: 20,
                  fontWeight: FontWeight.bold,
                ),
              ),
              const SizedBox(height: 6),
              Text(
                _quizCorrectCount >= 4
                    ? '¡Excelente dominio de posología, líquidos basales y seguridad neonatal!'
                    : 'Revisa el desglose paso a paso y repite el quiz para consolidar tus cálculos.',
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 18),
              FilledButton.icon(
                style: FilledButton.styleFrom(
                  minimumSize: const Size(200, 48),
                ),
                onPressed: () {
                  setState(() {
                    _quizIndex = 0;
                    _selectedOption = null;
                    _quizCorrectCount = 0;
                    _quizFinished = false;
                  });
                },
                icon: const Icon(Icons.refresh_rounded),
                label: const Text('Reiniciar Quiz Express'),
              ),
            ],
          ),
        ),
      );
    }

    final q = _quizQuestions[_quizIndex];
    final hasAnswered = _selectedOption != null;
    final isCorrect = _selectedOption == q.correctIndex;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Text(
                      'Pregunta ${_quizIndex + 1} de ${_quizQuestions.length}',
                      style: TextStyle(
                        fontWeight: FontWeight.bold,
                        color: colorScheme.primary,
                      ),
                    ),
                    const Spacer(),
                    Text(
                      'Aciertos: $_quizCorrectCount',
                      style: const TextStyle(fontWeight: FontWeight.w600),
                    ),
                  ],
                ),
                const SizedBox(height: 10),
                Text(
                  q.prompt,
                  style: const TextStyle(
                    fontSize: 15,
                    fontWeight: FontWeight.w600,
                    height: 1.35,
                  ),
                ),
                const SizedBox(height: 14),
                ...List<Widget>.generate(q.options.length, (idx) {
                  final selected = _selectedOption == idx;
                  final correctOption = idx == q.correctIndex;
                  Color? bg;
                  Color? border;
                  if (hasAnswered) {
                    if (correctOption) {
                      bg = isDark
                          ? const Color(0xFF064E3B)
                          : const Color(0xFFECFDF5);
                      border = Colors.teal.shade600;
                    } else if (selected && !correctOption) {
                      bg = isDark
                          ? const Color(0xFF4C0519)
                          : const Color(0xFFFFF1F2);
                      border = const Color(0xFFE11D48);
                    }
                  }

                  return Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: OutlinedButton(
                      style: OutlinedButton.styleFrom(
                        minimumSize: const Size.fromHeight(48),
                        alignment: Alignment.centerLeft,
                        padding: const EdgeInsets.symmetric(
                          horizontal: 14,
                          vertical: 12,
                        ),
                        backgroundColor: bg,
                        side: border != null ? BorderSide(color: border) : null,
                      ),
                      onPressed: () {
                        if (hasAnswered) return;
                        setState(() {
                          _selectedOption = idx;
                          if (idx == q.correctIndex) {
                            _quizCorrectCount += 1;
                          }
                        });
                      },
                      child: Text(
                        q.options[idx],
                        style: const TextStyle(fontSize: 13.5),
                      ),
                    ),
                  );
                }),
                if (hasAnswered) ...[
                  const SizedBox(height: 10),
                  Container(
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: isCorrect
                          ? (isDark
                              ? const Color(0xFF064E3B)
                              : const Color(0xFFECFDF5))
                          : (isDark
                              ? const Color(0xFF4C0519)
                              : const Color(0xFFFFF1F2)),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          isCorrect ? 'Correcto' : 'Respuesta incorrecta',
                          style: TextStyle(
                            fontWeight: FontWeight.bold,
                            color: isCorrect
                                ? Colors.teal.shade700
                                : const Color(0xFFE11D48),
                          ),
                        ),
                        const SizedBox(height: 4),
                        Text(
                          q.explanation,
                          style: const TextStyle(fontSize: 12.5),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 12),
                  FilledButton(
                    style: FilledButton.styleFrom(
                      minimumSize: const Size.fromHeight(48),
                    ),
                    onPressed: () {
                      setState(() {
                        if (_quizIndex + 1 >= _quizQuestions.length) {
                          _quizFinished = true;
                        } else {
                          _quizIndex += 1;
                          _selectedOption = null;
                        }
                      });
                    },
                    child: Text(
                      _quizIndex + 1 >= _quizQuestions.length
                          ? 'Ver Resultado Final'
                          : 'Siguiente Pregunta',
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ],
    );
  }
}
