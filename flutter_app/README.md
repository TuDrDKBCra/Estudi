# Estudi — Aplicación Clínica y Pediátrica Nativa (Flutter / Dart 3)

Versión móvil/escritorio nativa de **Estudi** construida en **Flutter 3.22+ / Dart 3.4+** con **Material 3**, **soporte de Modo Claro y Oscuro**, y motor de cálculo posológico adaptado al mercado farmacéutico y cartilla de vacunación de **México** (COFEPRIS / CENAPRECE / GPC CENETEC).

## Arquitectura Aplicada

### 1. `dart-use-pattern-matching` (Dart 3 Exhaustivo y Seguro)
- **`sealed class SuitabilityStatus`** (`lib/models/medical_models.dart`): Estados algebraicos `SuitableStatus`, `CautionStatus` y `ContraindicatedStatus` manejados con expresiones `switch` exhaustivas sin ramas fantasma ni `dynamic`.
- **`sealed class DosingRegime`**: `PerKgPerDayRegime`, `PerKgPerDoseRegime` y `FixedAdultRegime` destructurados mediante pattern matching en `MedicalCalculator.calculateDosage`.
- **Validación estructural JSON (`AgeRestriction.fromJson`)**: Pattern matching con Map/JSON fail-fast (`FormatException` inmediata ante estructuras incompletas).
- **Records de retorno tipados**: `calculateDosage`, `calculateHollidaySegar`, `calculateGlucoseInfusionRate` y `calculateSchwartzEGFR` devuelven Records con campos nombrados verificados en compilación.
- **Patrones relacionales y guardas**: Clasificación etaria (`neonate <= 28 días`), conversión de unidades (`days`, `weeks`, `months`, `years`), estimación de peso Nelson/APLS y bandas de percentiles OMS.

### 2. `flutter-fix-layout-issues` (UI Responsiva Sin Desbordamientos)
- **Navegación adaptativa por `LayoutBuilder`**: `NavigationRail` en pantallas `>= 768 px` y `NavigationBar` dentro de `SafeArea` en pantallas `< 768 px`.
- **Sin restricciones infinitas (`unbounded height/width`)**: Todos los `TextField` y textos largos dentro de `Row` se envuelven en `Expanded` o `Flexible`; las curvas OMS (`CustomPaint`) viven dentro de `SizedBox(height: 220, width: double.infinity)`.
- **Áreas táctiles accesibles**: Botones interactivos con altura mínima de `48 px` y modo de densidad *Rápida / Detallada* en dosificación.

## Estructura de Archivos

- `lib/main.dart`: Shell principal `EstudiApp`, toggle Material 3 claro/oscuro y buscador global `_EstudiSearchDelegate`.
- `lib/models/medical_models.dart`: Jerarquías selladas, modelos farmacéuticos mexicanos, escalas, etapas y flashcards.
- `lib/services/medical_calculator.dart`: Motor `MedicalCalculator` (posología con Techo de Adulto, Holliday-Segar `100/50/20`, TIG/GIR, TFG Schwartz Bedside y Superficie Corporal Mosteller/Haycock).
- `lib/data/clinical_catalog.dart`: Catálogo `ClinicalCatalog` con 8 fármacos de México, 4 diagnósticos, escalas (`Silverman`, `APGAR`, `Centor`), esquema de vacunación `CENAPRECE`, flashcards y puntos OMS `0–120` meses.
- `lib/screens/patient_dosing_screen.dart`: Calculadora clínica, chips por categoría, recetas prácticas en `ml`/frascos/cajas y copiado al portapapeles.
- `lib/screens/calculators_scales_screen.dart`: Líquidos basales, TIG, Schwartz + escalas clínicas interactivas.
- `lib/screens/percentiles_stages_screen.dart`: Curva OMS Peso/Edad con indicador del paciente + etapas pediátricas y vacunas México.
- `lib/screens/study_srs_screen.dart`: Repetición espaciada (SRS `Difícil / Regular / Fácil`) y Quiz Express de 5 preguntas posológicas.
- `test/medical_calculator_test.dart`: Suite de pruebas unitarias para `flutter test`.

## Compilación y Verificación (Requiere Flutter SDK >= 3.22)

> **Nota de entorno**: Si ejecutas este proyecto en un equipo sin Flutter SDK en el `PATH`, primero instala [Flutter](https://docs.flutter.dev/get-started/install/windows) y Android Studio / SDK Platform Tools.

```bash
cd flutter_app
flutter pub get
flutter analyze
flutter test
flutter build apk --release
```
