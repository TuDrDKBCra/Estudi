import { Diagnosis } from '../types/medical.ts';

export const INITIAL_DIAGNOSTICS: Diagnosis[] = [
  {
    id: 'faringoamigdalitis',
    name: 'Faringoamigdalitis Aguda Estreptocócica (EBHGA)',
    specialty: 'Pediatría',
    symptoms: [
      'Dolor de garganta súbito (odinofagia marcada)',
      'Fiebre > 38.5 °C',
      'Exudado amigdalino blanquecino / purulento',
      'Adenopatías cervicales anteriores dolorosas',
      'Ausencia de tos, rinorrea o disfonía (síntomas que descartan etiología viral)',
    ],
    firstLineDrugs: ['amoxicilina'],
    alternativeDrugs: ['azitromicina'],
    diagnosticCriteria: [
      'Escala de Centor / Criterios de McIsaac modificados:',
      '- Fiebre > 38 °C (+1)',
      '- Ausencia de tos (+1)',
      '- Adenopatías anteriores dolorosas (+1)',
      '- Exudado amigdalino (+1)',
      '- Edad 3 a 14 años (+1), 15 a 44 años (0), ≥ 45 años (-1)',
      'Puntuación ≥ 3: Justifica prueba rápida de detección de antígeno estreptocócico (Streptotest) o cultivo.',
    ],
    diagnosticMethodology:
      'En la gran mayoría de consultorios en México: Si la puntuación McIsaac es < 3 o hay rinorrea/tos/conjuntivitis, el origen es VIRAL y NO requiere antibiótico. En pacientes de 3 a 15 años con puntuación ≥ 3, realizar prueba rápida si se dispone. Si no se dispone de test y la clínica es compatible, iniciar Amoxicilina.',
    pearls: [
      'En menores de 3 años la etiología por Streptococcus pyogenes es menor al 5%; el tratamiento antibiótico no está indicado rutinariamente a esa edad.',
      'El tratamiento con Amoxicilina busca prevenir la Fiebre Reumática Aguda y glomerulonefritis posestreptocócica.',
      'En caso de alergia grave a penicilinas confirmada, utilizar Azitromicina o Claritromicina.',
    ],
    citation:
      'Guía de Práctica Clínica: Diagnóstico y Manejo de la Faringoamigdalitis Aguda, CENETEC / Secretaría de Salud de México (IMSS-073-08); IDSA Guidelines.',
  },
  {
    id: 'oma',
    name: 'Otitis Media Aguda (OMA)',
    specialty: 'Pediatría',
    symptoms: [
      'Otalgia aguda súbita (en lactantes: llanto nocturno, irritabilidad, frotarse la oreja)',
      'Fiebre',
      'Otorrea purulenta no debida a otitis externa',
      'Hipoacusia de conducción transitoria',
    ],
    firstLineDrugs: ['amoxicilina'],
    alternativeDrugs: ['amoxicilina-clavulanico', 'ceftriaxona'],
    diagnosticCriteria: [
      'Tríada diagnóstica indispensable en otoscopía:',
      '1. Inicio agudo de signos y síntomas.',
      '2. Signos de inflamación de la membrana timpánica (eritema intenso, tímpano hiperémico abombado).',
      '3. Exudado en oído medio (abombamiento timpánico marcado, nivel hidroaéreo).',
    ],
    diagnosticMethodology:
      'La otoscopía neumática o directa es el estándar. El abombamiento marcado de la membrana timpánica tiene el mayor valor predictivo positivo. Otitis severa: Fiebre ≥ 39 °C, otalgia moderada a grave o bilateralidad en menores de 2 años.',
    pearls: [
      'Conducta expectante: En niños mayores de 2 años con OMA unilateral no grave, es seguro mantener analgesia con paracetamol/ibuprofeno y reevaluar a las 48-72 horas antes de indicar antibiótico.',
      'Dosis alta de Amoxicilina (80-90 mg/kg/día): Necesaria para superar concentraciones en fluido del oído medio y vencer neumococos con sensibilidad intermedia en México.',
      'Si falló amoxicilina a las 72h o hay síndrome otitis-conjuntivitis, prescribir Amoxicilina/Clavulánico.',
    ],
    citation:
      'Guía de Práctica Clínica: Diagnóstico y Tratamiento de la Otitis Media Aguda en la Edad Pediátrica, CENETEC / SSA México (IMSS-065-08); AAP Guidelines.',
  },
  {
    id: 'nac-pediatrica',
    name: 'Neumonía Adquirida en la Comunidad (NAC)',
    specialty: 'Pediatría',
    symptoms: [
      'Taquipnea (el signo clínico más sensible según la OMS)',
      'Fiebre persistente',
      'Tiraje subcostal o intercostal',
      'Aleteo nasal y quejido respiratorio',
      'Tos productiva o seca',
    ],
    firstLineDrugs: ['amoxicilina'],
    alternativeDrugs: ['azitromicina', 'ceftriaxona'],
    diagnosticCriteria: [
      'Valores de Taquipnea según la OMS (en reposo sin llanto):',
      '- < 2 meses: ≥ 60 respiraciones/minuto',
      '- 2 a 11 meses: ≥ 50 respiraciones/minuto',
      '- 1 a 5 años: ≥ 40 respiraciones/minuto',
      '- > 5 años: ≥ 20-25 respiraciones/minuto',
    ],
    diagnosticMethodology:
      'Diagnóstico esencialmente CLÍNICO. La radiografía de tórax no es obligatoria en casos ambulatorios leves que responden adecuadamente; se reserva para sospecha de derrame pleural, neumotórax o falta de respuesta tras 48h.',
    pearls: [
      'Streptococcus pneumoniae es el patógeno bacteriano predominante a partir de los 3 meses de vida.',
      'En escolares (> 5 años) con febrícula, tos seca persistente y crepitantes difusos, sospechar neumonía atípica por Mycoplasma pneumoniae y tratar con Azitromicina.',
      'Criterios de hospitalización inmediata: saturación de O2 < 92%, quejido respiratorio audible, cianosis o somnolencia.',
    ],
    citation:
      'Guía de Práctica Clínica: Diagnóstico y Tratamiento de la Neumonía Adquirida en la Comunidad en Pediatría, CENETEC / SSA México (IMSS-120-08); OMS.',
  },
  {
    id: 'crisis-asmatica',
    name: 'Crisis Asmática Aguda / Broncoespasmo',
    specialty: 'Neumología',
    symptoms: [
      'Dificultad respiratoria progresiva',
      'Sibilancias espiratorias audibles a la auscultación',
      'Tiraje intercostal y supraesternal',
      'Dificultad para hablar en oraciones continuas',
      'Opresión torácica',
    ],
    firstLineDrugs: ['salbutamol'],
    alternativeDrugs: ['dexametasona'],
    diagnosticCriteria: [
      'Escala de Evaluación (Pulmonary Score o Wood-Downes):',
      '- Frecuencia respiratoria elevada',
      '- Intensidad de sibilancias',
      '- Uso de musculatura accesoria (esternocleidomastoideo)',
      '- Saturación de Oxígeno (Leve: ≥ 95%, Moderada: 92-94%, Grave: < 92%)',
    ],
    diagnosticMethodology:
      'Evaluación rápida ABCDE. El "tórax silente" (ausencia de sibilancias con gran disnea) indica obstrucción severa y riesgo inminente de paro respiratorio.',
    pearls: [
      'Tratamiento de rescate: Salbutamol con aerocámara con mascarilla facial (2 a 4 puffs cada 20 min en la 1ª hora).',
      'Corticoide sistémico precoz en crisis moderada o grave (Dexametasona oral 0.3-0.6 mg/kg o Prednisona 1-2 mg/kg).',
      'Meta de oxigenoterapia: mantener saturación entre 94% y 98%.',
    ],
    citation:
      'Guía Mexicana del Asma (GUIMA) 2024; Global Initiative for Asthma (GINA); GPC IMSS-009-08.',
  },
  {
    id: 'crup-laringitis',
    name: 'Crup Viral / Laringotraqueítis Aguda',
    specialty: 'Urgencias',
    symptoms: [
      'Tos perruna o metálica ("tos de foca")',
      'Estridor laríngeo inspiratorio',
      'Disfonía o llanto ronco',
      'Dificultad respiratoria de predominio nocturno',
      'Pródromos catarrales previos',
    ],
    firstLineDrugs: ['dexametasona'],
    alternativeDrugs: ['salbutamol'],
    diagnosticCriteria: [
      'Escala de Westley para Crup:',
      '- Estridor (ausente: 0, al llorar: 1, en reposo: 2)',
      '- Tiraje (ninguno: 0, leve: 1, moderado: 2, grave: 3)',
      '- Entrada de aire (normal: 0, disminuida: 1, muy disminuida: 2)',
      '- Cianosis (ninguna: 0, con agitación: 4, en reposo: 5)',
      '- Consciencia (normal: 0, alterada: 5)',
    ],
    diagnosticMethodology:
      'Diagnóstico clínico inmediato. La tríada de tos perruna, estridor y disfonía en niño de 6 meses a 3 años es diagnóstica. Si hay babeo excesivo o postura en trípode, sospechar epiglotitis aguda y no manipular la vía aérea.',
    pearls: [
      'Dexametasona oral (0.15 mg/kg en dosis única) es el tratamiento indicado en TODOS los grados de Crup.',
      'En estridor de reposo moderado a grave: nebulizar con Adrenalina en oxígeno a 6-8 L/min.',
      'Observar al menos 2 a 3 horas en urgencias por el riesgo de efecto rebote de la adrenalina.',
    ],
    citation:
      'Guía de Práctica Clínica: Diagnóstico y Manejo del Crup Laríngeo, CENETEC / SSA México; BMJ Best Practice.',
  },
  {
    id: 'gea-deshidratacion',
    name: 'Gastroenteritis Aguda (GEA) y Deshidratación',
    specialty: 'Pediatría',
    symptoms: [
      'Diarrea acuosa de inicio súbito',
      'Vómitos repetidos',
      'Fiebre',
      'Sed intensa o letargo',
      'Mucosas orales secas, ausencia de lágrimas y signo del pliegue positivo',
    ],
    firstLineDrugs: ['ondansetron'],
    alternativeDrugs: ['paracetamol'],
    diagnosticCriteria: [
      'Escala de Deshidratación Clínica (Clinical Dehydration Scale - CDS):',
      '- Ojos hundidos (0-2)',
      '- Mucosas secas (0-2)',
      '- Lágrimas ausentes (0-2)',
      '- Estado general (0-2)',
      '0: Sin deshidratación. 1-4: Leve/moderada. 5-8: Moderada/grave.',
    ],
    diagnosticMethodology:
      'Evaluar grado de deshidratación y perfusión periférica (llenado capilar normal < 2 seg). Los antibióticos no están indicados en diarreas acuosas en niños en México.',
    pearls: [
      'El tratamiento principal es el Suero Vida Oral (SRO) de baja osmolaridad a libre demanda.',
      'Una dosis de Ondansetrón bucodispersable (0.15 mg/kg) rescata la vía oral si hay vómitos incoercibles.',
      'Continuar la alimentación habitual temprana y lactancia materna; no diluir fórmulas lácteas.',
    ],
    citation:
      'Guía de Práctica Clínica: Prevención, Diagnóstico y Tratamiento de la Enfermedad Diarreica Aguda, CENETEC / SSA México; Plan Vida Suero Oral SSA.',
  },
];
