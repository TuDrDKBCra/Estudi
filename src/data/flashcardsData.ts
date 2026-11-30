import { Flashcard } from '../types/medical';

export const INITIAL_FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    category: 'Pediatría / Dosificación',
    front: '¿Cuál es la dosis pediátrica de Paracetamol (Acetaminofén) por toma y su frecuencia?',
    back: {
      title: 'Paracetamol Pediátrico',
      pediatricDose:
        '10 a 15 mg/kg/dosis cada 4 a 6 horas (máx 4-5 tomas al día). Dosis máxima diaria: 60 mg/kg/día o hasta 1000 mg por toma.',
      adultDose:
        '500 a 1000 mg cada 6-8 horas (máximo 4000 mg/día; 2000-3000 mg en ancianos o riesgo hepático).',
      keyPoints: [
        'Solución gotas (100 mg/ml): 0.15 ml por kg de peso.',
        'Antídoto en sobredosis: N-Acetilcisteína (NAC) IV/oral.',
        'No produce agresión sobre la mucosa gástrica ni altera plaquetas.',
      ],
      ageRestrictions:
        'Apto desde el periodo neonatal (en neonatos < 28 días distanciar a cada 8 horas).',
      pearl:
        'En gotas al 10% (100 mg/ml), dar 0.15 ml/kg es exactamente equivalente a 15 mg/kg/dosis.',
    },
  },
  {
    id: 'fc-2',
    category: 'Pediatría / Dosificación',
    front: '¿Cuál es la regla de oro para calcular Ibuprofeno al 2% (100 mg/5 ml) en segundos?',
    back: {
      title: 'Ibuprofeno Suspensión 2%',
      pediatricDose: 'Dosis estándar: 10 mg/kg/dosis cada 8 horas.',
      adultDose: '400 a 600 mg cada 8 horas con alimentos (máximo 2400 mg/día).',
      keyPoints: [
        'Fórmula rápida: Peso en kg dividido entre 3 = ml por toma cada 8 horas (ej. niño de 12 kg -> 12 / 3 = 4 ml).',
        'Si es suspensión al 4% (Forte, 200 mg/5ml): Peso en kg dividido entre 6 = ml por toma.',
      ],
      ageRestrictions:
        'Contraindicado en menores de 3 meses (o < 5 kg). Usar con cautela entre 3 y 6 meses.',
      pearl:
        'NUNCA administrar en pacientes con Varicela activa debido al riesgo incrementado de fascitis necrotizante e infección estreptocócica invasiva.',
    },
  },
  {
    id: 'fc-3',
    category: 'Antibióticos / Urgencias',
    front: '¿Por qué la Ceftriaxona está formalmente contraindicada en neonatos (< 28 días)?',
    back: {
      title: 'Contraindicación Neonatal de Ceftriaxona',
      pediatricDose: '50 a 100 mg/kg/día cada 12-24h (en > 28 días de vida).',
      adultDose: '1 a 2 g cada 24 horas IV/IM (en meningitis: 2 g cada 12 horas).',
      keyPoints: [
        '1. Desplaza con alta afinidad la bilirrubina no conjugada de la albúmina sérica, precipitando Kernícterus (encefalopatía bilirrubínica).',
        '2. Forma precipitados insolubles de sales de ceftriaxona-calcio en pulmón y riñón cuando coexiste con soluciones intravenosas de calcio.',
      ],
      ageRestrictions: 'Contraindicada en neonatos < 28 días. En su lugar utilizar CEFOTAXIMA.',
      pearl: 'Cefotaxima no desplaza la bilirrubina y no precipita con el calcio en neonatología.',
    },
  },
  {
    id: 'fc-4',
    category: 'Infectología / OMA',
    front:
      '¿Por qué se usa dosis ALTA de Amoxicilina (80-90 mg/kg/día) en Otitis Media Aguda en lugar de 40-50 mg/kg/día?',
    back: {
      title: 'Amoxicilina a dosis alta en OMA',
      pediatricDose:
        '80 a 90 mg/kg/día dividido cada 8 horas (o cada 12h en formulaciones específicas).',
      adultDose: '500 mg c/8h o 875-1000 mg c/12h.',
      keyPoints: [
        'El oído medio es un santuario con difusión antibiótica limitada.',
        'Streptococcus pneumoniae presenta cepas con mutación en proteínas fijadoras de penicilina (PBP) que elevan la Concentración Inhibitoria Mínima (CIM).',
        'La dosis de 80-90 mg/kg/día garantiza que la concentración sérica y en fluido del oído medio supere la CIM durante más del 40-50% del intervalo (T > CIM).',
      ],
      ageRestrictions: 'Apta en todas las edades. En neonatos distanciar intervalo.',
      pearl:
        'Si hay conjuntivitis purulenta concurrente (Sx Otitis-Conjuntivitis), sospechar Haemophilus influenzae no tipificable productor de betalactamasa y prescribir Amoxicilina/Clavulánico.',
    },
  },
  {
    id: 'fc-5',
    category: 'Metodología Diagnóstica',
    front: '¿Cómo estimar el peso de un niño en una urgencia cuando no se dispone de báscula?',
    back: {
      title: 'Fórmulas de Estimación Pediátrica de Peso (APLS / Nelson)',
      pediatricDose: 'Herramienta de soporte cuando falta el dato del peso.',
      adultDose: 'Adulto promedio de referencia: 70 kg.',
      keyPoints: [
        'Lactantes (3 a 12 meses): Peso (kg) = (Edad en meses + 9) / 2',
        'Niños de 1 a 5 años: Peso (kg) = (Edad en años + 4) * 2',
        'Niños de 6 a 12 años: Peso (kg) = (Edad en años * 3) + 7',
        'Ejemplo: Niño de 3 años -> (3 + 4) * 2 = 14 kg. Niño de 7 años -> (7 * 3) + 7 = 28 kg.',
      ],
      ageRestrictions: 'Aplica a pacientes pediátricos eutróficos de referencia.',
      pearl:
        'En Estudi, si no introduces el peso, el motor aplica automáticamente estas fórmulas y te alerta con la etiqueta "(Peso estimado)".',
    },
  },
];
