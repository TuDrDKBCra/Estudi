import { ClinicalScale } from '../types/medical.ts';

export const CLINICAL_SCALES: ClinicalScale[] = [
  {
    id: 'silverman-andersen',
    name: 'Escala de Silverman-Andersen',
    shortName: 'Silverman',
    category: 'Neonatología',
    description:
      'Evalúa la gravedad de la dificultad respiratoria en el recién nacido. A diferencia del APGAR, a MAYOR puntuación mayor es el distrés respiratorio (0 puntos = sin dificultad respiratoria; 10 puntos = dificultad severa).',
    parameters: [
      {
        id: 'mov_toracoabdominal',
        label: '1. Movimientos toracoabdominales (Disociación)',
        options: [
          { score: 0, text: 'Rítmicos y regulares (expansión sincrónica)' },
          { score: 1, text: 'Tórax inmóvil y abdomen en movimiento' },
          { score: 2, text: 'Disociación marcada (movimiento en "balancín")' },
        ],
      },
      {
        id: 'tiraje_intercostal',
        label: '2. Tiraje intercostal',
        options: [
          { score: 0, text: 'Ausente' },
          { score: 1, text: 'Apenas visible (discreto)' },
          { score: 2, text: 'Acentuado y constante' },
        ],
      },
      {
        id: 'retraccion_xifoidea',
        label: '3. Retracción xifoidea',
        options: [
          { score: 0, text: 'Ausente' },
          { score: 1, text: 'Discreta' },
          { score: 2, text: 'Acentuada' },
        ],
      },
      {
        id: 'aleteo_nasal',
        label: '4. Aleteo nasal',
        options: [
          { score: 0, text: 'Ausente' },
          { score: 1, text: 'Discreto / mínimo' },
          { score: 2, text: 'Acentuado' },
        ],
      },
      {
        id: 'quejido_espiratorio',
        label: '5. Quejido espiratorio',
        options: [
          { score: 0, text: 'Ausente' },
          { score: 1, text: 'Audible solo con estetoscopio' },
          { score: 2, text: 'Audible a distancia (sin estetoscopio)' },
        ],
      },
    ],
    interpretations: [
      {
        minScore: 0,
        maxScore: 0,
        level: 'optimal',
        title: '0 puntos: Sin dificultad respiratoria',
        action:
          'Mantener cuidados neonatales de rutina, apego inmediato y vigilancia termorreguladora.',
      },
      {
        minScore: 1,
        maxScore: 3,
        level: 'mild',
        title: '1 a 3 puntos: Dificultad respiratoria leve',
        action:
          'Vigilancia clínica estrecha, aspiración suave si secreciones, valorar oxígeno suplementario por casco cefálico o puntas nasales de bajo flujo según oximetría preductal.',
      },
      {
        minScore: 4,
        maxScore: 6,
        level: 'moderate',
        title: '4 a 6 puntos: Dificultad respiratoria moderada',
        action:
          'Ayuno temporal, soporte con CPAP nasal temprano (5-6 cmH2O), gasometría, radiografía de tórax y descarte de taquipnea transitoria vs SDR/EMH o sepsis.',
      },
      {
        minScore: 7,
        maxScore: 10,
        level: 'severe',
        title: '7 a 10 puntos: Dificultad respiratoria severa (Insuficiencia inminente)',
        action:
          'Preparar manejo avanzado de vía aérea (intubación orotraqueal y ventilación mecánica), ingreso urgente a UCIN y evaluación de surfactante si SDR.',
      },
    ],
    citation:
      'NOM-007-SSA2-2016; Silverman WA, Andersen DH. Pediatrics 1956; GPC Diagnóstico y Tratamiento de SDR en el Recién Nacido (IMSS-137-08).',
  },
  {
    id: 'apgar',
    name: 'Puntuación de APGAR Neonatal',
    shortName: 'APGAR',
    category: 'Neonatología',
    description:
      'Valoración rápida de la adaptación cardiorrespiratoria y neurológica del recién nacido al 1° y 5° minuto de vida. No reemplaza la reanimación inmediata al nacer.',
    parameters: [
      {
        id: 'apariencia',
        label: 'A - Apariencia (Coloración de piel)',
        options: [
          { score: 0, text: 'Cianosis generalizada o palidez marcada' },
          { score: 1, text: 'Acrocianosis (cuerpo rosado, extremidades azules)' },
          { score: 2, text: 'Completamente rosado' },
        ],
      },
      {
        id: 'pulso',
        label: 'P - Pulso (Frecuencia cardíaca)',
        options: [
          { score: 0, text: 'Ausente (0 lpm)' },
          { score: 1, text: 'Menor a 100 lpm' },
          { score: 2, text: 'Mayor o igual a 100 lpm' },
        ],
      },
      {
        id: 'gesticulacion',
        label: 'G - Gesticulación (Respuesta refleja a estímulos)',
        options: [
          { score: 0, text: 'Sin respuesta' },
          { score: 1, text: 'Mueca o llanto débil' },
          { score: 2, text: 'Llanto vigoroso, tos o estornudo' },
        ],
      },
      {
        id: 'actividad',
        label: 'A - Actividad (Tono muscular)',
        options: [
          { score: 0, text: 'Flácido, hipotonía generalizada' },
          { score: 1, text: 'Flexión ligera de extremidades' },
          { score: 2, text: 'Movimientos activos y buena flexión' },
        ],
      },
      {
        id: 'respiracion',
        label: 'R - Respiración (Esfuerzo respiratorio)',
        options: [
          { score: 0, text: 'Ausente' },
          { score: 1, text: 'Lenta, irregular o jadeo débil' },
          { score: 2, text: 'Regular con llanto fuerte y vigoroso' },
        ],
      },
    ],
    interpretations: [
      {
        minScore: 7,
        maxScore: 10,
        level: 'optimal',
        title: '7 a 10 puntos: Vigoroso / Adaptación normal',
        action:
          'Cuidados de rutina (secado, calor, contacto piel a piel con la madre e inicio de lactancia materna en la primera hora).',
      },
      {
        minScore: 4,
        maxScore: 6,
        level: 'moderate',
        title: '4 a 6 puntos: Depresión moderada',
        action:
          'Requiere maniobras de reanimación neonatal (NRP): estimulación, despeje de vía aérea, oxígeno suplementario o VPP según frecuencia cardíaca; reevaluar cada 5 min hasta ≥7.',
      },
      {
        minScore: 0,
        maxScore: 3,
        level: 'severe',
        title: '0 a 3 puntos: Depresión severa',
        action:
          'Reanimación neonatal avanzada inmediata según algoritmo AAP/NRP (Ventilación con Presión Positiva, compresiones torácicas si FC <60 lpm, adrenalina) e ingreso a UCIN.',
      },
    ],
    citation:
      'NOM-007-SSA2-2016; American Academy of Pediatrics (AAP) / AHA Neonatal Resuscitation Program (NRP) 8th Ed.',
  },
  {
    id: 'centor-mcisaac',
    name: 'Criterios de Centor Modificados (McIsaac)',
    shortName: 'Centor / McIsaac',
    category: 'Infectología',
    description:
      'Estima la probabilidad clínica de faringoamigdalitis aguda causada por Streptococcus pyogenes (EBHGA) para racionalizar el uso de antibióticos vs etiología viral.',
    parameters: [
      {
        id: 'fiebre',
        label: '1. Fiebre > 38 °C documentada o referida',
        options: [
          { score: 0, text: 'No (+0 pts)' },
          { score: 1, text: 'Sí (+1 pt)' },
        ],
      },
      {
        id: 'ausencia_tos',
        label: '2. Ausencia de tos (sin rinorrea/disfonía viral)',
        options: [
          { score: 0, text: 'Presenta tos (+0 pts)' },
          { score: 1, text: 'Ausencia de tos (+1 pt)' },
        ],
      },
      {
        id: 'adenopatias',
        label: '3. Adenopatías cervicales anteriores dolorosas',
        options: [
          { score: 0, text: 'No (+0 pts)' },
          { score: 1, text: 'Sí (+1 pt)' },
        ],
      },
      {
        id: 'exudado',
        label: '4. Hipertrofia o exudado amigdalino',
        options: [
          { score: 0, text: 'No (+0 pts)' },
          { score: 1, text: 'Sí (+1 pt)' },
        ],
      },
      {
        id: 'edad',
        label: '5. Grupo etario del paciente',
        options: [
          { score: 1, text: '3 a 14 años (+1 pt)' },
          { score: 0, text: '15 a 44 años (0 pts)' },
          { score: -1, text: '≥ 45 años (-1 pt)' },
        ],
      },
    ],
    interpretations: [
      {
        minScore: -1,
        maxScore: 1,
        level: 'optimal',
        title: '-1 a 1 punto: Riesgo muy bajo (1–10% EBHGA)',
        action:
          'Etiología muy probablemente viral. NO requiere prueba rápida ni antibiótico. Indicar tratamiento sintomático (Paracetamol/Ibuprofeno) y datos de alarma.',
      },
      {
        minScore: 2,
        maxScore: 3,
        level: 'mild',
        title: '2 a 3 puntos: Riesgo intermedio (11–35% EBHGA)',
        action:
          'Realizar prueba rápida de detección antigénica de estreptococo o cultivo faríngeo si están disponibles; iniciar antibiótico solo si resulta positivo.',
      },
      {
        minScore: 4,
        maxScore: 5,
        level: 'moderate',
        title: '4 a 5 puntos: Alta probabilidad bacteriana (>50% EBHGA)',
        action:
          'Considerar tratamiento antibiótico empírico de primera línea en México (Penicilina G Benzatínica IM dosis única o Amoxicilina VO 50 mg/kg/día por 10 días) o confirmación por prueba rápida.',
      },
    ],
    citation:
      'GPC CENETEC IMSS-073-08: Diagnóstico y Tratamiento de Faringoamigdalitis Aguda; McIsaac WJ et al. CMAJ 1998; IDSA Strep Pharyngitis Guideline.',
  },
  {
    id: 'wood-downes',
    name: 'Escala de Wood-Downes-Ferrés Modificada',
    shortName: 'Wood-Downes',
    category: 'Urgencias Pediátricas',
    description:
      'Evalúa la gravedad clínica de la bronquiolitis aguda y la obstrucción bronquial en lactantes menores de 2 años.',
    parameters: [
      {
        id: 'sibilancias',
        label: '1. Sibilancias',
        options: [
          { score: 0, text: 'No' },
          { score: 1, text: 'Final de la espiración' },
          { score: 2, text: 'Toda la espiración' },
          { score: 3, text: 'Inspiración + espiración (o silencio auscultatorio)' },
        ],
      },
      {
        id: 'tiraje',
        label: '2. Tiraje (Uso de músculos accesorios)',
        options: [
          { score: 0, text: 'No' },
          { score: 1, text: 'Subcostal / intercostal inferior' },
          { score: 2, text: 'Previo + supraclavicular + aleteo nasal' },
          { score: 3, text: 'Previo + supraesternal / intercostal universal' },
        ],
      },
      {
        id: 'fr',
        label: '3. Frecuencia Respiratoria (rpm)',
        options: [
          { score: 0, text: '< 30 rpm' },
          { score: 1, text: '31 a 45 rpm' },
          { score: 2, text: '46 a 60 rpm' },
          { score: 3, text: '> 60 rpm' },
        ],
      },
      {
        id: 'fc',
        label: '4. Frecuencia Cardíaca (lpm)',
        options: [
          { score: 0, text: '< 120 lpm' },
          { score: 1, text: '> 120 lpm' },
        ],
      },
      {
        id: 'ventilacion',
        label: '5. Entrada de aire (Ventilación)',
        options: [
          { score: 0, text: 'Buena, simétrica' },
          { score: 1, text: 'Regular, simétrica' },
          { score: 2, text: 'Muy disminuida' },
          { score: 3, text: 'Tórax silente (ausencia de murmullo vesicular)' },
        ],
      },
      {
        id: 'cianosis',
        label: '6. Cianosis',
        options: [
          { score: 0, text: 'No' },
          { score: 1, text: 'Sí (presente con aire ambiente)' },
        ],
      },
    ],
    interpretations: [
      {
        minScore: 0,
        maxScore: 3,
        level: 'optimal',
        title: '1 a 3 puntos: Bronquiolitis Leve',
        action:
          'Manejo ambulatorio si tolera vía oral y SatO2 ≥ 92-94%. Aseo nasal con solución salina al 0.9%, tomas fraccionadas y datos de alarma estrictos.',
      },
      {
        minScore: 4,
        maxScore: 7,
        level: 'moderate',
        title: '4 a 7 puntos: Bronquiolitis Moderada',
        action:
          'Observación en Urgencias / Hospitalización: Oximetría continua, O2 suplementario si SatO2 < 90-92%, hidratación IV si rechazo de la vía oral; evitar antibióticos y esteroides de rutina.',
      },
      {
        minScore: 8,
        maxScore: 14,
        level: 'severe',
        title: '8 a 14 puntos: Bronquiolitis Grave',
        action:
          'Estabilización urgente, cánula nasal de alto flujo (CNAF) o soporte ventilatorio no invasivo/invasivo y traslado a UTIP / UCIP.',
      },
    ],
    citation:
      'GPC CENETEC IMSS-032-08: Diagnóstico y Tratamiento de Bronquiolitis Aguda; Ferrés J et al. An Esp Pediatr 1988.',
  },
];
