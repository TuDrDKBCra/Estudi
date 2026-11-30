import { MiniCase } from '../types/medical';

export const INITIAL_STUDY_CASES: MiniCase[] = [
  {
    id: 'case-1',
    title: 'Lactante de 18 meses con Otitis Media Aguda unilateral',
    patientDescription:
      'Madre acude con su hijo de 18 meses. Presenta llanto nocturno inconsolable, irritabilidad y se lleva la mano derecha a la oreja con frecuencia. Fiebre de 38.8 °C. La otoscopía muestra tímpano derecho eritematoso, opaco y claramente abombado con pérdida del triángulo luminoso.',
    ageDisplay: '18 meses (1 año y medio)',
    ageYears: 1.5,
    weightKg: 11,
    diagnosis: 'Otitis Media Aguda (OMA)',
    question:
      'Si decides iniciar tratamiento antibiótico con Amoxicilina suspensión (250 mg / 5 ml), ¿cuál es la dosis diaria total y el volumen correcto en ml por toma cada 8 horas (considerando dosis alta de 80 mg/kg/día para vencer neumococo)?',
    options: [
      {
        id: 'opt-a',
        text: 'Dosis total: 880 mg/día (~293 mg c/8h) -> Aproximadamente 5.8 ml cada 8 horas',
        isCorrect: true,
        explanation:
          '¡Correcto! En OMA la dosis recomendada es de 80-90 mg/kg/día para asegurar concentraciones en el oído medio. Para 11 kg: 11 kg * 80 mg/kg/día = 880 mg/día. Dividido entre 3 tomas: 293.3 mg cada 8 horas. Con suspensión 250 mg / 5 ml: (293.3 * 5) / 250 = ~5.86 ml cada 8 horas.',
      },
      {
        id: 'opt-b',
        text: 'Dosis total: 440 mg/día (~146 mg c/8h) -> Aproximadamente 2.9 ml cada 8 horas',
        isCorrect: false,
        explanation:
          'Incorrecto. 40 mg/kg/día es una dosis subóptima para OMA que favorece la falla terapéutica y resistencia bacteriana por Streptococcus pneumoniae.',
      },
      {
        id: 'opt-c',
        text: 'Ceftriaxona 1 g intramuscular en dosis única',
        isCorrect: false,
        explanation:
          'Incorrecto. La ceftriaxona IM se reserva para casos de falla al tratamiento oral inicial, vómitos incoercibles o sospecha de mastoiditis.',
      },
      {
        id: 'opt-d',
        text: 'Amoxicilina 10 ml cada 8 horas sin calcular por peso',
        isCorrect: false,
        explanation:
          'Incorrecto. 10 ml de suspensión de 250 mg/5ml equivale a 500 mg c/8h (1500 mg/día), lo cual corresponde a más de 136 mg/kg/día, representando una sobredosificación innecesaria.',
      },
    ],
    clinicalPearl:
      'En lactantes menores de 2 años con OMA el tratamiento antibiótico se recomienda de inmediato sin periodo de espera debido al mayor riesgo de complicaciones.',
    diagnosticTips:
      'El abombamiento de la membrana timpánica es el signo otoscópico más específico. El simple enrojecimiento por llanto no debe diagnosticarse erróneamente como OMA.',
    sourceRef:
      'AAP Clinical Practice Guideline: The Diagnosis and Management of Acute Otitis Media',
  },
  {
    id: 'case-2',
    title: 'Niño de 4 años con estridor inspiratorio y tos perruna',
    patientDescription:
      'Preescolar de 4 años, peso 16 kg, llevado al servicio de urgencias a las 2:00 AM con tos metálica similar a ladrido de perro, voz ronca y estridor inspiratorio audible en reposo. Frecuencia respiratoria 34 rpm, SaO2 96% en aire ambiente, tiraje subcostal leve. No presenta sialorrea y tolera líquidos.',
    ageDisplay: '4 años',
    ageYears: 4,
    weightKg: 16,
    diagnosis: 'Crup Viral / Laringotraqueobronquitis Aguda (Escala Westley: Moderado)',
    question: '¿Cuál es la conducta farmacológica prioritaria de primera línea más adecuada?',
    options: [
      {
        id: 'opt-a',
        text: 'Dexametasona oral 0.15 mg/kg (2.4 mg en dosis única) + Nebulización con Adrenalina en oxígeno si persiste estridor de reposo',
        isCorrect: true,
        explanation:
          '¡Excelente! La Dexametasona oral en dosis única de 0.15 mg/kg (en este niño: 16 kg * 0.15 = 2.4 mg) es el estándar de oro. Si hay estridor en reposo o tiraje, la nebulización con L-adrenalina 1:1000 alivia el edema subglótico rápidamente mientras el corticoide hace efecto.',
      },
      {
        id: 'opt-b',
        text: 'Amoxicilina / Ácido Clavulánico oral 80 mg/kg/día por sospecha de infección bacteriana',
        isCorrect: false,
        explanation:
          'Incorrecto. El Crup es de etiología casi exclusivamente viral (Virus Parainfluenza tipos 1 y 2). Los antibióticos carecen por completo de indicación.',
      },
      {
        id: 'opt-c',
        text: 'Salbutamol nebulizado 5 mg',
        isCorrect: false,
        explanation:
          'Incorrecto. El salbutamol actúa sobre el músculo liso bronquial (vía aérea inferior) y es ineficaz para la obstrucción subglótica laríngea característica del Crup.',
      },
      {
        id: 'opt-d',
        text: 'Administrar antihistamínico sedante y enviar a casa sin corticoides',
        isCorrect: false,
        explanation:
          'Incorrecto. Los antihistamínicos no tienen ningún rol en el tratamiento del Crup y pueden causar depresión respiratoria o espesamiento de secreciones.',
      },
    ],
    clinicalPearl:
      'La ampolla inyectable de Dexametasona (4 mg/ml) se puede administrar perfectamente por vía oral mezclada con un poco de jarabe o zumo para evitar dolor innecesario al pinchar.',
    diagnosticTips:
      'Si el paciente presenta sialorrea (babeo), disfagia grave, postura en trípode y ausencia de tos, sospechar EPIGLOTITIS aguda (urgencia quirúrgica con vía aérea en riesgo).',
    sourceRef: 'British Medical Journal Best Practice: Croup Management Guidelines',
  },
  {
    id: 'case-3',
    title: 'Adolescente de 14 años obeso con Neumonía Típica',
    patientDescription:
      'Paciente de 14 años con fiebre de 39 °C, dolor en hemitórax derecho y tos productiva. En la auscultación presenta soplo tubárico y crepitantes basales derechos. Peso: 75 kg (percentil > 97 para su edad), Talla: 162 cm.',
    ageDisplay: '14 años',
    ageYears: 14,
    weightKg: 75,
    diagnosis: 'Neumonía Adquirida en la Comunidad (NAC)',
    question:
      'Si calcularas Amoxicilina a 80 mg/kg/día sobre su peso real (75 kg), daría 6000 mg/día (2000 mg c/8h). ¿Cómo debe aplicarse la regla del Techo Máximo de Adulto?',
    options: [
      {
        id: 'opt-a',
        text: 'Topar la dosis al máximo de adulto: 1000 mg cada 8 horas (total 3000 mg/día) o 875 mg cada 12 horas',
        isCorrect: true,
        explanation:
          '¡Exacto! Regla fundamental de seguridad médica: La dosis calculada por mg/kg NUNCA debe superar la dosis máxima del adulto normal. Dar 6000 mg/día expondría al paciente a toxicidad innecesaria, diarrea severa y riesgo de nefritis intersticial sin beneficio terapéutico añadido.',
      },
      {
        id: 'opt-b',
        text: 'Administrar los 2000 mg cada 8 horas porque los niños metabolizan más rápido los antibióticos',
        isCorrect: false,
        explanation:
          'Falso y peligroso. A los 14 años y con 75 kg de peso, la fisiología renal y hepática es equivalente o mayor a la de un adulto estándar; la dosis máxima de adulto de 3 g/día es el techo absoluto.',
      },
      {
        id: 'opt-c',
        text: 'Reducir la dosis a 250 mg cada 8 horas para proteger sus riñones',
        isCorrect: false,
        explanation:
          'Incorrecto. 250 mg cada 8h sería una dosis muy inferior a la necesaria (infradosificación), arriesgando progresión de la neumonía.',
      },
    ],
    clinicalPearl:
      'En pacientes pediátricos con obesidad o peso elevado, siempre comprobar la dosis techo de adulto antes de emitir la receta.',
    diagnosticTips:
      'La presencia de fiebre alta de inicio brusco con dolor pleurítico y condensación focal apunta a etiología neumocócica (típica).',
    sourceRef: 'IDSA/PIDS Guidelines for Pediatric Community-Acquired Pneumonia',
  },
];
