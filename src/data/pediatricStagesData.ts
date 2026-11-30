import { PediatricStage } from '../types/medical.ts';

export const PEDIATRIC_STAGES: PediatricStage[] = [
  {
    id: 'neonato',
    name: 'Neonato / Recién Nacido',
    ageRangeDisplay: '0 a 28 días de vida',
    minMonths: 0,
    maxMonths: 0.92, // 28 días
    badgeColor: 'from-amber-500 to-orange-500',
    overview:
      'Periodo de máxima vulnerabilidad biológica y adaptación cardiorrespiratoria, metabólica y térmica extrauterina. Requiere estricta vigilancia de somatometría, termorregulación y tamizajes oportunos.',
    milestones: [
      {
        title: 'Somatometría y Transición Normal',
        items: [
          'Peso al nacer promedio en México: 2,800 g a 3,600 g. Longitud promedio: 48 a 52 cm. Perímetro cefálico: 33 a 35 cm.',
          'Pérdida de peso fisiológica: 5% al 10% del peso al nacer en los primeros 3 a 5 días; debe recuperarse hacia el día 10-14 de vida.',
          'Expulsión de meconio en las primeras 24-48 horas, seguido de evacuaciones de transición y heces pastosas amarillentas con grumos (oro viejo).',
        ],
      },
      {
        title: 'Reflejos Arcaicos Primarios',
        items: [
          'Reflejo de Moro (sobresalto simétrico y abducción/extensión de brazos).',
          'Succión y búsqueda vigorosa (evaluar acople al pezón).',
          'Prensión palmar y plantar firme.',
          'Marcha automática y reflejo tónico del cuello (esgrimista).',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Alimentación y Termorregulación',
        recommendations: [
          'Lactancia Materna Exclusiva a libre demanda (mínimo 8 a 12 tomas en 24 horas; no espaciar más de 3 horas las tomas los primeros días).',
          'Mantener temperatura ambiente adecuada (22-24 °C) y vestir con una capa más de ropa que el adulto para evitar hipotermia.',
          'Técnica de Sueño Seguro: Siempre boca arriba (decúbito supino), sobre colchón firme, sin almohadas, peluches ni cobijas sueltas para prevenir el Síndrome de Muerte Súbita del Lactante (SMSL).',
        ],
      },
      {
        category: 'Higiene y Tamizajes Obligatorios en México',
        recommendations: [
          'Cura del muñón umbilical: Mantenerlo limpio y SECO al aire; no aplicar alcohol, ungüentos ni fajeros. Cae espontáneamente entre los 7 y 15 días.',
          'Tamiz Neonatal Metabólico: Toma obligatoria por punción en talón entre el 3° y 5° día de vida (detecta hipotiroidismo congénito, fenilcetonuria, hiperplasia suprarrenal congénita, fibrosis quística, galactosemia).',
          'Tamiz Auditivo Neonatal: En las primeras semanas de vida mediante emisiones otoacústicas.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Ictericia Neonatal Fisiológica vs Patológica',
        description:
          'Aparece después de las 24 horas de vida, pico a los 3-5 días y desciende a las 2 semanas por inmadurez transitoria de la enzima glucuroniltransferasa.',
        warningSigns: [
          'Ictericia en las primeras 24 horas de vida (siempre patológica)',
          'Tinte ictérico por debajo de las rodillas (Zona V de Kramer)',
          'Coluria o heces acólicas (blancas)',
          'Somnolencia marcada o rechazo al alimento',
        ],
      },
      {
        name: 'Sepsis Neonatal Temprana / Tardía',
        description:
          'Infección sistémica bacteriana (Streptococcus agalactiae, E. coli, Listeria monocytogenes). Clínica sutil.',
        warningSigns: [
          'Inestabilidad térmica (hipotermia o fiebre)',
          'Dificultad respiratoria (taquipnea > 60 rpm, quejido, aleteo)',
          'Llenado capilar > 2 segundos, palidez o cianosis',
          'Letargo e hipotonía',
        ],
      },
    ],
    vaccines: [
      {
        name: 'BCG (Bacilo de Calmette-Guérin)',
        disease: 'Tuberculosis meníngea y miliar grave',
        routeAndDose: '0.1 ml vía intradérmica estricta en el deltoides del brazo derecho.',
        scheduleMexico: 'Dosis única al nacer o en el primer contacto antes de cumplir el año.',
        contraindications:
          'Peso < 2,000 g, inmunodeficiencia congénita o adquirida grave, fiebre alta.',
        notes:
          'Deja una pápula que evoluciona a nódulo, úlcera y costra característica en 6-12 semanas. No manipular.',
        citation:
          'Manual del Vacunador 2024, Centro Nacional para la Salud de la Infancia y la Adolescencia (CENAPRECE) / Secretaría de Salud de México.',
      },
      {
        name: 'Hepatitis B (Recombinante)',
        disease: 'Infección por Virus de Hepatitis B y transmisión perinatal',
        routeAndDose: '0.5 ml vía intramuscular en la cara anterolateral del muslo izquierdo.',
        scheduleMexico:
          '1ª dosis al nacer (primeras 24-48 horas de vida). Si pesa < 2000 g se aplica pero no cuenta en el esquema de 3 dosis.',
        contraindications: 'Alergia severa a componentes de la levadura.',
        notes: 'Crucial para prevenir el estado de portador crónico y cirrosis hepática.',
        citation: 'Lineamientos del Programa de Vacunación Universal, Secretaría de Salud México.',
      },
    ],
    citations: [
      'Lineamientos Generales del Programa de Vacunación Universal 2024-2026, CENAPRECE / Secretaría de Salud México.',
      'NOM-031-SSA2-1999: Para la atención a la salud del niño.',
      'Guía de Práctica Clínica: Control y Seguimiento del Recién Nacido Sano en el Primer Nivel de Atención, CENETEC México.',
    ],
  },
  {
    id: 'lactante-menor',
    ageRangeDisplay: '1 a 12 meses',
    name: 'Lactante Menor',
    minMonths: 0.93,
    maxMonths: 12,
    badgeColor: 'from-sky-500 to-blue-600',
    overview:
      'Fase de máximo ritmo de crecimiento somático y maduración neurológica de la vida posnatal. Duplica el peso al nacer a los 5 meses y lo triplica a los 12 meses. Inicio de la alimentación complementaria a los 6 meses.',
    milestones: [
      {
        title: 'Hitos del Neurodesarrollo y Psicomotricidad',
        items: [
          '2 meses: Sonrisa social responsiva, fija la mirada en rostros y emite gorjeos.',
          '3-4 meses: Sostén cefálico firme completo en prono, agarre espontáneo de objetos, desaparición gradual de reflejos arcaicos.',
          '6 meses: Sedestación con trípode o apoyo, pasa objetos de una mano a otra, balbuceo monosilábico (da-da, ba-ba).',
          '8-9 meses: Sedestación sin apoyo independiente, gateo coordinado, pinza digital inferior (pulgar-lateral). Angustia de separación frente a extraños.',
          '10-12 meses: Pinza fina madura (pulgar-índice), bipedestación con apoyo, primeros pasos, dice "mamá/papá" con sentido específico.',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Lactancia y Alimentación Complementaria (Ablactación)',
        recommendations: [
          '0 a 6 meses: Lactancia materna exclusiva (o fórmula infantil de inicio si hay contraindicación médica absoluta).',
          'A los 6 meses cumplidos: Iniciar Alimentación Complementaria perceptiva. Introducir alimentos ricos en hierro biodisponible (carne de res, pollo, huevo, leguminosas, verduras y frutas).',
          'Prohibiciones estrictas antes de los 12 meses: CERO sal añadida, CERO azúcar, CERO miel de abeja (riesgo de botulismo infantil por Clostridium botulinum), y CERO leche entera de vaca (riesgo de microhemorragias digestivas y sobrecarga de solutos renal).',
        ],
      },
      {
        category: 'Suplementación y Prevención',
        recommendations: [
          'Suplementación con Vitamina D (400 UI/día) en lactantes con lactancia materna para prevención de raquitismo.',
          'Suplementación con Hierro elemental profiláctico en prematuros y lactantes de término a partir del 4°-6° mes según evaluación médica.',
          'Limpieza bucal de encías con gasa húmeda y cepillado dental suave con pasta fluorada (1000 ppm, tamaño grano de arroz) desde la erupción del primer diente.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Bronquiolitis Aguda',
        description:
          'Primer episodio de dificultad respiratoria con sibilancias y estertores en menor de 2 años, causado principalmente por Virus Sincicial Respiratorio (VSR).',
        warningSigns: [
          'Tiraje subcostal e intercostal marcado',
          'Rechazo del alimento por fatiga',
          'Cianosis peribucal',
          'Pausas de apnea (común en menores de 2 meses)',
        ],
      },
      {
        name: 'Otitis Media Aguda (OMA)',
        description:
          'Infección bacteriana del oído medio facilitada por la anatomía corta y horizontalizada de la trompa de Eustaquio en el lactante.',
        warningSigns: [
          'Fiebre de inicio brusco',
          'Llanto inconsolable nocturno',
          'Tirarse de la oreja afectada o frotársela',
          'Otorrea purulenta',
        ],
      },
    ],
    vaccines: [
      {
        name: 'Hexavalente Acelular (DPaT + VIP + Hib + HepB)',
        disease:
          'Difteria, Tos ferina acelular, Tétanos, Poliovirus inactivado, Haemophilus influenzae tipo b y Hepatitis B',
        routeAndDose: '0.5 ml vía intramuscular profunda en cara anterolateral del muslo.',
        scheduleMexico: '3 dosis: a los 2, 4 y 6 meses de edad (con refuerzo a los 18 meses).',
        contraindications:
          'Encefalopatía en los 7 días posteriores a una dosis previa de vacuna con componente de tos ferina.',
        notes:
          'Sustituyó a la pentavalente en México ofreciendo mayor perfil de seguridad por ser acelular.',
        citation: 'Lineamientos de Vacunación Universal, CENAPRECE / Secretaría de Salud México.',
      },
      {
        name: 'Rotavirus (Atenuada Oral)',
        disease: 'Gastroenteritis grave por Rotavirus y deshidratación',
        routeAndDose: 'Vía oral estricta.',
        scheduleMexico:
          '2 dosis: a los 2 y 4 meses de edad (fecha límite de 1ª dosis: 14 semanas 6 días; fecha límite de última dosis: 7 meses 29 días).',
        contraindications:
          'Antecedente de invaginación intestinal, malformación gastrointestinal congénita no corregida, inmunodeficiencia combinada grave.',
        notes:
          'No aplicar después de los 8 meses cumplidos por riesgo aumentado de invaginación intestinal.',
        citation: 'Manual del Vacunador, Secretaría de Salud de México.',
      },
      {
        name: 'Neumocócica Conjugada 13-valente',
        disease: 'Neumonía bacteriana, meningitis y bacteriemia por Streptococcus pneumoniae',
        routeAndDose: '0.5 ml vía intramuscular en muslo.',
        scheduleMexico: '2 dosis iniciales (2 y 4 meses) con refuerzo a los 12 meses.',
        contraindications: 'Reacción anafiláctica previa.',
        notes: 'Esquema nacional 2 + 1 de alta costo-efectividad.',
        citation: 'Consejo Nacional de Vacunación (CONAVA) México.',
      },
      {
        name: 'Influenza Estacional (Inactivada)',
        disease: 'Influenza tipos A y B estacionales',
        routeAndDose: '0.25 ml intramuscular en muslo.',
        scheduleMexico:
          'A los 6 meses la 1ª dosis; 2ª dosis a las 4 semanas de la primera. Luego anual en campaña invernal.',
        contraindications: 'Alergia anafiláctica grave al huevo comprobada.',
        notes:
          'En menores de 9 años que se vacunan por primera vez se requieren forzosamente dos dosis espaciadas por 4 semanas.',
        citation: 'CENAPRECE / SSA México.',
      },
    ],
    citations: [
      'Manual de Vacunación de México 2024, Centro Nacional para la Salud de la Infancia y la Adolescencia (CENAPRECE).',
      'NOM-031-SSA2-1999: Para la atención a la salud del niño y del adolescente.',
      'Guía de Práctica Clínica: Diagnóstico y Manejo de la Bronquiolitis Aguda en Niños, CENETEC México.',
    ],
  },
  {
    id: 'lactante-mayor',
    name: 'Lactante Mayor',
    ageRangeDisplay: '12 a 24 meses (1 a 2 años)',
    minMonths: 12.01,
    maxMonths: 24,
    badgeColor: 'from-emerald-500 to-teal-600',
    overview:
      'Transición hacia la independencia motora y el juego simbólico. Desaceleración relativa del crecimiento físico y reducción del apetito ("anorexia fisiológica del lactante"). Cierre completo de fontanela anterior.',
    milestones: [
      {
        title: 'Hitos Psicomotores y del Lenguaje',
        items: [
          '12-15 meses: Marcha independiente estable, agacharse y ponerse de pie sin apoyo, dice 3 a 5 palabras claras además de mamá/papá.',
          '18 meses: Sube escaleras tomado de una mano, corre con torpeza, come con cuchara, reconoce partes del cuerpo, vocabulario de 10 a 20 palabras.',
          '24 meses: Salta con ambos pies, sube y baja escaleras peldaño a peldaño, combina frases de dos palabras ("quiero agua"), comprende órdenes sencillas de 2 pasos.',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Nutrición y Prevención de Anemia',
        recommendations: [
          'Integración al menú familiar saludable (3 comidas principales y 2 colaciones nutritivas).',
          'Limitar la leche a máximo 500 ml al día (evita la saciedad por líquidos y la anemia microcítica por deficiencia de hierro).',
          'Fomentar el uso de vaso entrenador y descontinuar el biberón a los 12-15 meses para prevenir caries del biberón y maloclusión dental.',
        ],
      },
      {
        category: 'Seguridad en el Hogar y Estimulación',
        recommendations: [
          'Prevención de quemaduras (mantener mangos de sartenes hacia adentro, agua caliente < 49 °C).',
          'Protección en cubetas y aljibes: Nunca dejar botes o cubetas con agua (los niños pueden caer de cabeza y ahogarse en 10 cm de líquido).',
          'Pantallas electrónicas: La OMS y la Academia Mexicana de Pediatría recomiendan CERO exposición a pantallas (móviles, tablets, TV) hasta los 2 años.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Laringotraqueítis Aguda (Crup Viral)',
        description:
          'Edema subglótico inducido por Virus Parainfluenza. Frecuencia máxima entre los 6 meses y 3 años.',
        warningSigns: [
          'Estridor inspiratorio audible en reposo',
          'Tos perruna / metálica de foca',
          'Tiraje supraesternal',
          'Dificultad para deglutir líquidos',
        ],
      },
      {
        name: 'Intoxicaciones e Ingesta de Cuerpos Extraños',
        description:
          'Pico de exploración oral del entorno. Riesgo de ingesta de cáusticos, pilas de botón e imanes.',
        warningSigns: [
          'Sialorrea súbita (babeo)',
          'Estridor o sibilancia unilateral súbita',
          'Negativa a tragar sólidos',
        ],
      },
    ],
    vaccines: [
      {
        name: 'SRP (Triple Viral: Sarampión, Rubéola, Parotiditis)',
        disease: 'Sarampión, Rubéola y Parotiditis',
        routeAndDose: '0.5 ml vía subcutánea en región deltoidea del brazo izquierdo.',
        scheduleMexico:
          '1ª dosis a los 12 meses. En el nuevo esquema de México: 2ª dosis a los 18 meses (reemplazando el esquema antiguo de 6 años).',
        contraindications:
          'Inmunodeficiencia celular primaria, anafilaxia previa, embarazo, tratamiento con dosis altas de esteroides sistémicos.',
        notes: 'Clave para frenar brotes importados de sarampión en las Américas.',
        citation:
          'Lineamientos Técnicos para la Vacunación con SRP, CENAPRECE / Secretaría de Salud México.',
      },
      {
        name: 'Neumocócica Conjugada (Refuerzo)',
        disease: 'Refuerzo de inmunidad contra neumococo',
        routeAndDose: '0.5 ml intramuscular.',
        scheduleMexico: 'Dosis de refuerzo a los 12 meses de edad.',
        contraindications: 'Reacción grave previa.',
        notes: 'Garantiza memoria inmunológica prolongada.',
        citation: 'Consejo Nacional de Vacunación (CONAVA).',
      },
      {
        name: 'Hexavalente Acelular (Refuerzo)',
        disease: 'Refuerzo DPaT + VIP + Hib + HepB',
        routeAndDose: '0.5 ml intramuscular en brazo o muslo.',
        scheduleMexico: '4ª dosis (refuerzo) a los 18 meses de edad.',
        contraindications: 'Reacción anafiláctica.',
        notes: 'Protección sostenida contra tos ferina y tétanos.',
        citation: 'CENAPRECE / SSA México.',
      },
    ],
    citations: [
      'Lineamientos Generales del Programa de Vacunación Universal, CENAPRECE México.',
      'NOM-008-SSA3-2017: Tratamiento integral del sobrepeso y la obesidad en la infancia.',
      'Guía de Práctica Clínica: Prevención y Diagnóstico Oportuno de la Anemia por Deficiencia de Hierro, IMSS/CENETEC.',
    ],
  },
  {
    id: 'preescolar',
    name: 'Preescolar',
    ageRangeDisplay: '2 a 5 años',
    minMonths: 24.01,
    maxMonths: 71.9,
    badgeColor: 'from-teal-500 to-cyan-600',
    overview:
      'Periodo de socialización activa, juego estructurado y refinamiento de la motricidad fina y gruesa. Dentición primaria completa (20 piezas). Control de esfínteres diurno y nocturno.',
    milestones: [
      {
        title: 'Desarrollo Físico y Neurocognitivo',
        items: [
          'Ganancia regular de aproximadamente 2 kg de peso y 6 a 8 cm de talla por año.',
          '3 años: Control de esfínteres diurno (se quita el pañal), sube escaleras alternando pies, copia un círculo, construye torres de 9 cubos, lenguaje con frases completas comprensible para extraños.',
          '4 años: Se viste con poca ayuda, salta en un pie, dibuja una figura humana con 3 partes, utiliza pronombres y tiempos verbales.',
          '5 años: Salta la cuerda, dibuja figura humana con cuerpo completo y 6 partes, cuenta hasta 10, sigue reglas de juegos sencillos.',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Higiene Bucal y Hábitos Saludables',
        recommendations: [
          'Cepillado dental supervisado mínimo 2 veces al día con pasta fluorada (1000 a 1450 ppm de flúor, tamaño de un chícharo).',
          'Sueño reparador: 10 a 13 horas en 24 horas (incluyendo siesta hasta los 3-4 años).',
          'Pantallas recreativas: Máximo 1 hora al día de contenido educativo de alta calidad supervisado por un adulto.',
        ],
      },
      {
        category: 'Alimentación y Actividad Física',
        recommendations: [
          'Evitar bebidas azucaradas, jugos procesados y alimentos ultraprocesados (sellos de advertencia en México).',
          'Garantizar al menos 180 minutos de actividades físicas variadas repartidas a lo largo del día, con al menos 60 minutos de intensidad moderada a vigorosa.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Faringoamigdalitis Estreptocócica (EBHGA)',
        description:
          'Infección por Streptococcus pyogenes. Poco común antes de los 3 años; máxima incidencia a partir de los 4-5 años.',
        warningSigns: [
          'Fiebre súbita > 38.5 °C sin tos ni rinorrea',
          'Exudado amigdalino blanquecino',
          'Adenopatías cervicales anteriores dolorosas',
          'Petequias en paladar blando',
        ],
      },
      {
        name: 'Asma Infantil / Sibilancias Recurrentes',
        description:
          'Hiperreactividad bronquial desencadenada por virus respiratorios, alérgenos o cambios de temperatura.',
        warningSigns: [
          'Tos seca nocturna o tras el esfuerzo',
          'Sibilancias espiratorias audibles',
          'Dificultad para correr o jugar sin agitarse',
        ],
      },
    ],
    vaccines: [
      {
        name: 'DPT (Difteria, Tos ferina de células enteras, Tétanos)',
        disease: 'Refuerzo contra difteria, tétanos y tos ferina',
        routeAndDose: '0.5 ml intramuscular profunda en brazo izquierdo.',
        scheduleMexico: 'Dosis única de refuerzo a los 4 años de edad cumplidos.',
        contraindications:
          'Enfermedad neurológica progresiva, antecedentes de convulsiones no controladas.',
        notes:
          'Frecuente reacción local (eritema y dolor en sitio de punción) y febrícula que cede con paracetamol.',
        citation: 'Manual del Vacunador, Secretaría de Salud de México.',
      },
      {
        name: 'Influenza Estacional (Anual)',
        disease: 'Influenza tipos A y B',
        routeAndDose: '0.5 ml intramuscular.',
        scheduleMexico:
          'Dosis anual en periodo de campaña invernal hasta los 59 meses de edad (4 años 11 meses).',
        contraindications: 'Alergia grave comprobada.',
        notes: 'Población diana prioritaria en México.',
        citation: 'CENAPRECE / SSA México.',
      },
    ],
    citations: [
      'Lineamientos del Programa de Vacunación Universal, CENAPRECE / SSA México.',
      'NOM-008-SSA3-2017: Para el tratamiento integral del sobrepeso y la obesidad en México.',
      'Guía de Práctica Clínica: Diagnóstico y Manejo de la Faringoamigdalitis Aguda, CENETEC México.',
    ],
  },
  {
    id: 'escolar',
    name: 'Escolar',
    ageRangeDisplay: '6 a 11 años',
    minMonths: 72,
    maxMonths: 143.9,
    badgeColor: 'from-indigo-500 to-purple-600',
    overview:
      'Crecimiento físico lineal y continuo. Inicio del recambio dentario mixto (erupción del primer molar permanente a los 6 años). Desarrollo del pensamiento lógico formal, lectoescritura y socialización amplia.',
    milestones: [
      {
        title: 'Desarrollo Somático y Psicológico',
        items: [
          'Ganancia de 3 a 3.5 kg de peso y unos 5 a 6 cm de talla por año.',
          'Pérdida de dientes deciduos e inicio de dentición permanente.',
          'Desarrollo de habilidades motrices complejas (deportes, montar bicicleta, natación, escritura caligráfica).',
          'Pensamiento operacional concreto según Piaget: comprensión de causa-efecto, conservación de volumen y número.',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Salud Visual, Auditiva y Postural',
        recommendations: [
          'Tamizaje visual anual mediante Carta de Snellen en la escuela o consultorio para detección precoz de miopía o astigmatismo.',
          'Cuidado postural: Peso de la mochila escolar no debe superar el 10% del peso corporal del niño.',
          'Revisión odontológica semestral y aplicación de selladores de fosetas y fisuras en molares definitivos para prevención de caries.',
        ],
      },
      {
        category: 'Prevención de Obesidad Infantil en México',
        recommendations: [
          'México tiene uno de los índices más altos de sobrepeso y obesidad infantil en el mundo (ENSANUT). Reemplazar refrescos por agua simple purificada.',
          'Al menos 60 minutos diarios de actividad física aeróbica vigorosa.',
          'Limitar el tiempo de pantalla no académico a un máximo de 2 horas al día.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Sobrepeso y Obesidad Pediátrica',
        description:
          'Percentil de IMC ≥ 85 (sobrepeso) o ≥ 97 (obesidad) según criterios OMS/NOM-008-SSA3.',
        warningSigns: [
          'Acantosis nigricans en cuello o axilas (resistencia a la insulina)',
          'Genu valgo o dolor de rodillas/cadera',
          'Apnea obstructiva del sueño (ronquido nocturno)',
        ],
      },
      {
        name: 'Traumatismos Dentales y Fracturas',
        description:
          'Lesiones deportivas o en el patio de recreo. Frecuente avulsión o luxación de incisivos centrales.',
        warningSigns: [
          'Diente avulsionado permanente (conservar en leche o solución salina fría y acudir de inmediato al odontólogo)',
        ],
      },
    ],
    vaccines: [
      {
        name: 'VPH (Virus del Papiloma Humano)',
        disease: 'Cáncer cervicouterino, verrugas anogenitales y lesiones precancerosas',
        routeAndDose: '0.5 ml vía intramuscular en deltoides.',
        scheduleMexico:
          'En México: Dosis única en niñas que cursan el 5° grado de primaria o de 11 años no escolarizadas (según lineamiento actualizado de la Secretaría de Salud).',
        contraindications: 'Antecedente de hipersensibilidad grave.',
        notes: 'Altísima eficacia preventiva cuando se aplica antes del inicio de la vida sexual.',
        citation:
          'Estrategia Nacional de Vacunación contra VPH, Secretaría de Salud de México / CENAPRECE.',
      },
      {
        name: 'Refuerzos de Esquema Atrasado (SRP / Td)',
        disease: 'Puesta al día en esquemas incompletos',
        routeAndDose: 'Según vacuna faltante.',
        scheduleMexico: 'Verificar Cartilla Nacional de Salud y completar esquemas pendientes.',
        contraindications: 'Específicas de cada biológico.',
        notes: 'Todo escolar debe contar con 2 dosis documentadas de SRP.',
        citation: 'CENAPRECE / SSA México.',
      },
    ],
    citations: [
      'Encuesta Nacional de Salud y Nutrición (ENSANUT Continua), Instituto Nacional de Salud Pública (INSP) México.',
      'NOM-008-SSA3-2017: Para el tratamiento integral del sobrepeso y la obesidad en México.',
      'Lineamientos para la Vacunación contra VPH, Secretaría de Salud México.',
    ],
  },
  {
    id: 'adolescente',
    name: 'Adolescente',
    ageRangeDisplay: '12 a 18 años',
    minMonths: 144,
    maxMonths: 216,
    badgeColor: 'from-violet-600 to-pink-600',
    overview:
      'Transición biopsicosocial hacia la vida adulta. Estirón puberal rápido (Peak Height Velocity), maduración gonadal completa según estadios de Tanner, reconfiguración neurobiológica y búsqueda de identidad.',
    milestones: [
      {
        title: 'Maduración Física y Puberal (Escala de Tanner)',
        items: [
          'Mujeres: Telarquia (aparición de botón mamario, 9-11 años), pubarquia, y menarquia (primera menstruación, promedio 12.5 años en México, 2 años post-telarquia).',
          'Hombres: Crecimiento testicular (> 4 ml en orquidómetro de Prader, 11-12 años), crecimiento del pene, cambio de tono de voz y espermarquia (13-14 años).',
          'Estirón puberal: Las mujeres crecen en promedio 20-25 cm y los hombres 25-30 cm durante toda la pubertad.',
        ],
      },
    ],
    dailyCare: [
      {
        category: 'Salud Sexual y Reproductiva Confidencial',
        recommendations: [
          'Consejería médica confidencial sobre métodos anticonceptivos de barrera (preservativo) para prevención dual de embarazo no planificado e Infecciones de Transmisión Sexual (ITS).',
          'Educación sobre consentimiento, diversidad y relaciones interpersonales respetuosas.',
        ],
      },
      {
        category: 'Salud Mental y Prevención de Adicciones',
        recommendations: [
          'Tamizaje activo de síntomas de depresión, ansiedad y riesgo suicida en cada consulta médica.',
          'Detección de Trastornos de la Conducta Alimentaria (TCA: Anorexia nerviosa, Bulimia, Trastorno por atracón).',
          'Prevención del consumo de vapeadores/cigarrillos electrónicos, tabaco, alcohol y otras sustancias.',
        ],
      },
    ],
    commonIllnesses: [
      {
        name: 'Acné Vulgar Inflamatorio',
        description:
          'Enfermedad inflamatoria de la unidad pilosebácea mediada por andrógenos y Cutibacterium acnes.',
        warningSigns: [
          'Lesiones noduloquísticas profundas con riesgo de cicatrización permanente (indica derivación para tratamiento con retinoides orales)',
        ],
      },
      {
        name: 'Dismenorrea Primaria / Trastornos Menstruales',
        description:
          'Dolor pélvico espasmódico mediado por exceso de prostaglandinas endometriales durante ciclos ovulatorios.',
        warningSigns: [
          'Dolor severo incapacitante que no cede con AINEs (sospechar endometriosis)',
          'Sangrado uterino anormal o amenorrea secundaria > 3 meses',
        ],
      },
    ],
    vaccines: [
      {
        name: 'Td (Tétanos y Difteria)',
        disease: 'Tétanos neonatal/del adulto y difteria',
        routeAndDose: '0.5 ml intramuscular en deltoides.',
        scheduleMexico:
          'Refuerzo a partir de los 15 años de edad, y posteriormente una dosis cada 10 años.',
        contraindications: 'Reacción anafiláctica.',
        notes: 'Vital en caso de heridas cortopunzantes contaminadas con tierra o metales.',
        citation: 'Manual del Vacunador México, Secretaría de Salud.',
      },
      {
        name: 'Hepatitis B (Rescate en Adolescentes)',
        disease: 'Virus de Hepatitis B',
        routeAndDose: '1.0 ml (dosis de adulto) intramuscular.',
        scheduleMexico:
          'Para adolescentes sin esquema previo: 2 dosis con intervalo de 1 mes (o pauta de 3 dosis: 0, 1 y 6 meses).',
        contraindications: 'Alergia grave.',
        notes: 'Previene hepatitis crónica en población sexualmente activa.',
        citation: 'Lineamientos CENAPRECE / SSA México.',
      },
      {
        name: 'VPH (Rescate en Rezagadas)',
        disease: 'Virus del Papiloma Humano',
        routeAndDose: '0.5 ml intramuscular.',
        scheduleMexico:
          'Adolescentes mujeres de 12 a 15 años no vacunadas previamente en primaria.',
        contraindications: 'Hipersensibilidad grave.',
        notes: 'Campaña de mitigación del rezago en México.',
        citation: 'Secretaría de Salud de México.',
      },
    ],
    citations: [
      'Guía de Práctica Clínica: Atención Integral a la Salud de la y el Adolescente en el Primer Nivel de Atención, CENETEC México.',
      'Manual de Vacunación de México, Consejo Nacional de Vacunación (CONAVA) / CENAPRECE.',
      'Estrategia Mundial para la Salud de la Mujer, el Niño y el Adolescente (OMS).',
    ],
  },
];
