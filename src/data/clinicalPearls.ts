import { ClinicalPearlItem } from '../types/medical';

export const INITIAL_PEARLS: ClinicalPearlItem[] = [
  {
    id: 'pearl-1',
    title: 'Regla de Oro en Dosis Pediátrica: El Techo de Adulto',
    category: 'Farmacología y Seguridad',
    summary:
      'Nunca un paciente pediátrico con sobrepeso u obesidad debe recibir una dosis superior a la máxima de adulto recomendada.',
    diagnosticMethod:
      'Verificación de peso real vs percentil 50 para la talla (peso ideal) en niños con sobrepeso para el cálculo de fármacos hidrofílicos (aminoglucósidos, betalactámicos).',
    treatmentPointers: [
      'Si el cálculo por kg arroja 1200 mg de amoxicilina por toma, se debe topar a 875-1000 mg (dosis estándar máxima de adulto).',
      'Paracetamol no debe superar 1000 mg por toma ni 4 g/día en ningún adolescente, sin importar que pese 80 kg.',
      'Ibuprofeno tope máximo: 400-600 mg por toma o 2400 mg/día.',
    ],
    evidenceLevel: 'Consenso Internacional OMS / AAP',
    source: 'American Academy of Pediatrics (AAP) Pediatric Dosing Guidelines',
  },
  {
    id: 'pearl-2',
    title: 'Diagnóstico Diferencial: Faringitis Viral vs Estreptocócica',
    category: 'Infectología Pediátrica',
    summary:
      'Más del 80% de las faringitis agudas en menores de 3 años y más del 50% en escolares son virales (rinovirus, adenovirus, EBV, enterovirus).',
    diagnosticMethod:
      'Aplicar criterios de Centor/McIsaac. Si hay tos, conjuntivitis, aftas en mucosa bucal (herpangina) o diarrea, el origen es casi invariablemente VIRAL. No solicitar ni tratar con antibióticos.',
    treatmentPointers: [
      'Test rápido de antígeno estreptocócico sólo si McIsaac ≥ 3.',
      'El tratamiento antibiótico tiene como fin principal prevenir la fiebre reumática; un retraso de 48-72h en el inicio no aumenta el riesgo de secuelas.',
      'Amoxicilina oral 50 mg/kg/día en 1 o 2 tomas durante 10 días es el tratamiento de primera línea.',
    ],
    evidenceLevel: 'Guía IDSA / GPC',
    source: 'Infectious Diseases Society of America (IDSA) Pharyngitis Guidelines',
  },
  {
    id: 'pearl-3',
    title: 'Ceftriaxona y Contraindicación Absoluta en el Neonato',
    category: 'Seguridad Farmacológica',
    summary:
      'La ceftriaxona está formalmente contraindicada en neonatos (< 28 días) por dos mecanismos letales.',
    diagnosticMethod:
      'Monitoreo de ictericia neonatal, bilirrubina sérica y antecedentes de administración de soluciones parenterales con calcio.',
    treatmentPointers: [
      '1. Desplazamiento masivo de bilirrubina ligada a albúmina -> hiperbilirrubinemia libre y encefalopatía por Kernícterus.',
      '2. Precipitación irreversible de sales de ceftriaxona-calcio en microvasculatura pulmonar y renal cuando se usa conjuntamente con soluciones con calcio (como Ringer Lactato).',
      'Alternativa segura en neonatología: CEFOTAXIMA (no desplaza la bilirrubina ni interactúa con calcio de forma letal).',
    ],
    evidenceLevel: 'FDA Black Box Warning',
    source: 'FDA Drug Safety Communication / Sanford Guide',
  },
  {
    id: 'pearl-4',
    title: 'Abordaje de la Crisis Asmática con Aerocámara vs Nebulizador',
    category: 'Urgencias Respiratorias',
    summary:
      'La administración de Salbutamol en aerosol presurizado con cámara espaciadora con válvula es superior o igual a la nebulización en todos los niveles de gravedad.',
    diagnosticMethod:
      'Evaluación rápida de saturación de O2, frecuencia respiratoria y uso de musculatura accesoria con la escala Pulmonary Score.',
    treatmentPointers: [
      'Menor depósito de partículas en vía aérea superior y mejor penetración alveolar con aerocámara.',
      'Menos efectos colaterales (taquicardia marcada, temblor y ansiedad) que con el nebulizador.',
      'En crisis severa: 4 a 8 puffs cada 20 minutos durante la primera hora + Dexametasona oral precoz.',
    ],
    evidenceLevel: 'Revisión Cochrane / GINA 2024',
    source: 'Global Initiative for Asthma (GINA) & Cochrane Database',
  },
  {
    id: 'pearl-5',
    title: 'Ondansetrón en Vómitos por Gastroenteritis Aguda',
    category: 'Gastroenterología Pediátrica',
    summary:
      'Una dosis única de ondansetrón bucodispersable oral rescata la tolerancia a la hidratación oral y disminuye la tasa de hospitalizaciones.',
    diagnosticMethod:
      'Evaluación de la deshidratación con la escala CDS (ojos, lágrimas, mucosas orales, aspecto). Descartar abdomen agudo quirúrgico antes de atribuir vómitos a GEA.',
    treatmentPointers: [
      'Dosis pediátrica: 0.15 mg/kg (max 4 mg en 2-4 años; 8 mg en escolares).',
      'Esperar 15 a 30 minutos tras administrarlo antes de ofrecer suero oral en sorbos pequeños (5 ml cada 2-3 minutos).',
      'Evitar metoclopramida por riesgo de reacciones extrapiramidales agudas y distonía cervical en niños.',
    ],
    evidenceLevel: 'Nivel I (Metaanálisis)',
    source: 'ESPGHAN/ESPID Guidelines for Pediatric Acute Gastroenteritis',
  },
];
