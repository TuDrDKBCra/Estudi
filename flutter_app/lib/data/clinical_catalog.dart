import '../models/medical_models.dart';

class ClinicalCatalog {
  static const List<Drug> drugs = [
    Drug(
      id: 'amoxicilina',
      genericName: 'Amoxicilina',
      tradeNames: 'Amoxil, Amobay, Ardine, Pentamox',
      category: 'Antibiótico',
      description:
          'Aminopenicilina de 1ª elección en infecciones respiratorias agudas y OMA en México.',
      pediatricRegime: PerKgPerDayRegime(
        mgPerKgPerDay: 80,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas',
        maxDailyDoseMg: 3000,
        citation: 'GPC CENETEC OMA México / Nelson 21ª ed.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 500,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas',
        maxDailyDoseMg: 3000,
        citation: 'Cuadro Básico Sector Salud México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'amox-susp-250',
          name: 'Amobay / Amoxil Susp. 250 mg / 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 250,
          volumeMl: 5,
          bottleSizeMl: 100,
          mexicoTradeInfo: 'Frasco de 75 ml o 100 ml con pipeta dosificadora',
        ),
        DrugPresentation(
          id: 'amox-susp-500',
          name: 'Amoxil Forte Susp. 500 mg / 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 500,
          volumeMl: 5,
          bottleSizeMl: 100,
          mexicoTradeInfo: 'Frasco para dosis altas en niños mayores',
        ),
        DrugPresentation(
          id: 'amox-tab-500',
          name: 'Amoxicilina Cápsulas 500 mg',
          type: PresentationType.tablet,
          concentrationMg: 500,
          unitsPerBox: 15,
          mexicoTradeInfo: 'Caja con 12, 15 o 21 cápsulas',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 1,
          severity: 'caution',
          reason:
              'En neonatos espaciar intervalo cada 12 horas por inmadurez de excreción renal.',
          citation: 'Sanford Guide to Antimicrobial Therapy.',
        ),
      ],
      clinicalPearls: [
        'En OMA no complicada, 80-90 mg/kg/día optimiza el tiempo sobre la CIM contra neumococo.',
        'Evitar en sospecha de mononucleosis infecciosa (exantema morbiliforme en >80%).',
      ],
      officialCitation: 'Cuadro Básico CSG México; AAP Guidelines on AOM.',
    ),
    Drug(
      id: 'amoxicilina-clavulanico',
      genericName: 'Amoxicilina / Ácido Clavulánico',
      tradeNames: 'Augmentin, Clavulin 12h, Servamox CL',
      category: 'Antibiótico',
      description:
          'Aminopenicilina + inhibidor de betalactamasas (relación 7:1 ideal cada 12 h).',
      pediatricRegime: PerKgPerDayRegime(
        mgPerKgPerDay: 80,
        frequencyHours: 12,
        frequencyLabel: 'cada 12 horas (relación 7:1)',
        maxDailyDoseMg: 3000,
        citation: 'GPC CENETEC Infecciones Respiratorias Altas México.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 875,
        frequencyHours: 12,
        frequencyLabel: 'cada 12 horas',
        maxDailyDoseMg: 2625,
        citation: 'PLM México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'amx-clv-400',
          name: 'Clavulin 12h Suspensión 400 / 57 mg en 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 400,
          volumeMl: 5,
          bottleSizeMl: 70,
          mexicoTradeInfo: 'Frasco 50 / 70 ml con dosificador',
        ),
        DrugPresentation(
          id: 'amx-clv-875',
          name: 'Augmentin Tabletas 875 / 125 mg',
          type: PresentationType.tablet,
          concentrationMg: 875,
          unitsPerBox: 14,
          mexicoTradeInfo: 'Caja con 10 o 14 tabletas',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 2,
          severity: 'caution',
          reason: 'Vigilar diarrea severa e ictericia colestásica en lactantes < 3 meses.',
          citation: 'Sanford Guide.',
        ),
      ],
      clinicalPearls: [
        'Administrar al inicio de los alimentos para reducir tolerancia digestiva adversa.',
        'Primera elección en mordeduras animales o humanas (Pasteurella multocida).',
      ],
      officialCitation: 'GPC CENETEC IMSS-065-08; COFEPRIS México.',
    ),
    Drug(
      id: 'paracetamol',
      genericName: 'Paracetamol (Acetaminofén)',
      tradeNames: 'Tempra, Tylenol, Dafloxen, Mejoralito',
      category: 'Analgésico / Antipirético',
      description:
          'Analgésico y antipirético de 1ª elección en todas las edades pediátricas y adultos.',
      pediatricRegime: PerKgPerDoseRegime(
        mgPerKgPerDose: 15,
        frequencyHours: 6,
        frequencyLabel: 'cada 6 horas (mínimo c/4h)',
        maxDailyDoseMg: 3000,
        citation: 'Asociación Mexicana de Pediatría / Cuadro Básico SSA.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 650,
        frequencyHours: 6,
        frequencyLabel: 'cada 6 horas',
        maxDailyDoseMg: 4000,
        citation: 'FEUM Farmacopea de los Estados Unidos Mexicanos.',
      ),
      presentations: [
        DrugPresentation(
          id: 'pct-gotas-100',
          name: 'Tempra Gotas Pediátricas 100 mg / ml',
          type: PresentationType.drops,
          concentrationMg: 100,
          volumeMl: 1,
          dropRatio: 25,
          bottleSizeMl: 30,
          mexicoTradeInfo: '0.15 ml/kg equivale exactamente a 15 mg/kg',
        ),
        DrugPresentation(
          id: 'pct-susp-120',
          name: 'Tempra Jarabe Infantil 120 mg / 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 120,
          volumeMl: 5,
          bottleSizeMl: 120,
          mexicoTradeInfo: 'Frasco de 120 ml con vaso dosificador',
        ),
        DrugPresentation(
          id: 'pct-tab-500',
          name: 'Paracetamol Tabletas 500 mg',
          type: PresentationType.tablet,
          concentrationMg: 500,
          unitsPerBox: 10,
          mexicoTradeInfo: 'Caja con 10 o 20 tabletas',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 1,
          severity: 'caution',
          reason: 'En neonatos prematuros bajar a 10 mg/kg/dosis cada 8 h.',
          citation: 'AAP Pediatric Dosing Handbook.',
        ),
      ],
      clinicalPearls: [
        'En gotas al 10% (100 mg/ml), 0.15 ml por kg equivale directamente a 15 mg/kg.',
        'Antídoto en sobredosis: N-Acetilcisteína dentro de las primeras 8 horas.',
      ],
      officialCitation: 'Consejo de Salubridad General México; PLM México.',
    ),
    Drug(
      id: 'ibuprofeno',
      genericName: 'Ibuprofeno',
      tradeNames: 'Motrin Infantil, Advil, Actron',
      category: 'Antiinflamatorio',
      description: 'AINE antipirético y antiinflamatorio reversible COX-1/COX-2.',
      pediatricRegime: PerKgPerDoseRegime(
        mgPerKgPerDose: 10,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas con alimento',
        maxDailyDoseMg: 2400,
        citation: 'GPC CENETEC Manejo de la Fiebre en Pediatría.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 400,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas',
        maxDailyDoseMg: 2400,
        citation: 'FEUM México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'ibu-susp-100',
          name: 'Motrin Infantil Susp. 100 mg / 5 ml (2%)',
          type: PresentationType.suspension,
          concentrationMg: 100,
          volumeMl: 5,
          bottleSizeMl: 120,
          mexicoTradeInfo: 'Regla rápida 2%: Peso / 3 = ml por toma c/8h',
        ),
        DrugPresentation(
          id: 'ibu-tab-400',
          name: 'Advil / Actron Cápsulas 400 mg',
          type: PresentationType.tablet,
          concentrationMg: 400,
          unitsPerBox: 10,
          mexicoTradeInfo: 'Caja con 10 o 20 cápsulas',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 3,
          severity: 'contraindicated',
          reason: 'Contraindicado en menores de 3-6 meses o <5 kg por riesgo renal.',
          citation: 'COFEPRIS Alerta Sanitaria AINEs.',
        ),
      ],
      clinicalPearls: [
        'CONTRAINDICADO en varicela activa (riesgo de fascitis necrotizante estreptocócica).',
        'Evitar en niños deshidratados hasta restaurar volemia.',
      ],
      officialCitation: 'COFEPRIS México; AAP Clinical Guidance.',
    ),
    Drug(
      id: 'ceftriaxona',
      genericName: 'Ceftriaxona',
      tradeNames: 'Rocephin, Cefaxona, Terbac',
      category: 'Antibiótico',
      description: 'Cefalosporina de 3ª generación IV/IM con vida media de 24 h.',
      pediatricRegime: PerKgPerDayRegime(
        mgPerKgPerDay: 50,
        frequencyHours: 24,
        frequencyLabel: 'cada 24 horas IV/IM',
        maxDailyDoseMg: 4000,
        citation: 'GPC CENETEC Meningitis Bacteriana México.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 1000,
        frequencyHours: 24,
        frequencyLabel: 'cada 24 horas IV/IM',
        maxDailyDoseMg: 4000,
        citation: 'Catálogo Sector Salud México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'ctx-1000',
          name: 'Rocephin Frasco Ámpula 1 g / 10 ml IV',
          type: PresentationType.ampoule,
          concentrationMg: 1000,
          volumeMl: 10,
          mexicoTradeInfo: 'Frasco ámpula con agua estéril para dilución IV',
        ),
        DrugPresentation(
          id: 'ctx-500',
          name: 'Ceftriaxona Ámpula 500 mg / 5 ml',
          type: PresentationType.ampoule,
          concentrationMg: 500,
          volumeMl: 5,
          mexicoTradeInfo: 'Presentación pediátrica institucional México',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 0.92,
          severity: 'contraindicated',
          reason:
              'CONTRAINDICADO EN NEONATOS (<28 días): Riesgo de kernicterus y precipitación letal con calcio. Usar Cefotaxima.',
          citation: 'FDA Black Box Warning / COFEPRIS.',
        ),
      ],
      clinicalPearls: [
        'NUNCA administrar por la misma vía junto con soluciones que contengan calcio (Hartman / Ringer).',
      ],
      officialCitation: 'COFEPRIS / FDA Safety Alert; Sanford Guide.',
    ),
    Drug(
      id: 'dexametasona',
      genericName: 'Dexametasona',
      tradeNames: 'Alin, Decadron',
      category: 'Corticosteroide',
      description: 'Glucocorticoide de alta potencia y vida media prolongada (36-72h).',
      pediatricRegime: PerKgPerDoseRegime(
        mgPerKgPerDose: 0.15,
        frequencyHours: 24,
        frequencyLabel: 'dosis única (Crup)',
        maxDailyDoseMg: 16,
        citation: 'GPC CENETEC Crup Laríngeo México.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 8,
        frequencyHours: 24,
        frequencyLabel: 'cada 24 horas IV/IM/VO',
        maxDailyDoseMg: 24,
        citation: 'PLM México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'dex-alin',
          name: 'Alin Ampolla 8 mg / 2 ml (IM/IV/Bebible)',
          type: PresentationType.ampoule,
          concentrationMg: 8,
          volumeMl: 2,
          mexicoTradeInfo: 'La ampolleta se puede administrar por vía oral en Crup',
        ),
        DrugPresentation(
          id: 'dex-tab-4',
          name: 'Dexametasona Tabletas 4 mg',
          type: PresentationType.tablet,
          concentrationMg: 4,
          unitsPerBox: 10,
          mexicoTradeInfo: 'Caja con 10 tabletas',
        ),
      ],
      ageRestrictions: [],
      clinicalPearls: [
        'En Crup leve o moderado: 0.15 mg/kg VO (mezclando ampolleta de Alin con jugo) evita dolor de inyección.',
      ],
      officialCitation: 'GPC CENETEC México.',
    ),
    Drug(
      id: 'ondansetron',
      genericName: 'Ondansetrón',
      tradeNames: 'Zofran Zydis, Modifical',
      category: 'Antiemético / Gastro',
      description: 'Antagonista 5-HT3 selectivo sin riesgo de distonía extrapiramidal.',
      pediatricRegime: PerKgPerDoseRegime(
        mgPerKgPerDose: 0.15,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas (dosis única en GEA)',
        maxDailyDoseMg: 12,
        citation: 'ESPGHAN / Asociación Mexicana de Pediatría.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 4,
        frequencyHours: 8,
        frequencyLabel: 'cada 8 horas',
        maxDailyDoseMg: 16,
        citation: 'Cuadro Básico Sector Salud México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'ond-jar',
          name: 'Ondansetrón Jarabe 4 mg / 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 4,
          volumeMl: 5,
          bottleSizeMl: 50,
          mexicoTradeInfo: 'Frasco con 50 ml',
        ),
        DrugPresentation(
          id: 'ond-zydis',
          name: 'Zofran Zydis Bucodispersable 4 mg',
          type: PresentationType.tablet,
          concentrationMg: 4,
          unitsPerBox: 10,
          mexicoTradeInfo: 'Se deshace en la lengua sin agua',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 6,
          severity: 'caution',
          reason: 'Experiencia limitada en menores de 6 meses.',
          citation: 'AAP Gastroenterology.',
        ),
      ],
      clinicalPearls: [
        'Esperar 20 minutos tras dosis bucodispersable antes de reintentar Suero Oral a cucharaditas.',
      ],
      officialCitation: 'CSG México; Cochrane Review.',
    ),
    Drug(
      id: 'azitromicina',
      genericName: 'Azitromicina',
      tradeNames: 'Zithromax, Azitrocin, Macrozit',
      category: 'Antibiótico',
      description: 'Macrólido azalida con pauta corta de 3 días.',
      pediatricRegime: PerKgPerDayRegime(
        mgPerKgPerDay: 10,
        frequencyHours: 24,
        frequencyLabel: 'cada 24 horas por 3 días',
        maxDailyDoseMg: 500,
        citation: 'GPC CENETEC Neumonía Adquirida en la Comunidad.',
      ),
      adultRegime: FixedAdultRegime(
        standardDoseMg: 500,
        frequencyHours: 24,
        frequencyLabel: 'cada 24 horas por 3 días',
        maxDailyDoseMg: 500,
        citation: 'Catálogo Institucional México.',
      ),
      presentations: [
        DrugPresentation(
          id: 'azi-susp',
          name: 'Azitrocin Suspensión 200 mg / 5 ml',
          type: PresentationType.suspension,
          concentrationMg: 200,
          volumeMl: 5,
          bottleSizeMl: 30,
          mexicoTradeInfo: 'Frasco reconstituible 15 ml o 30 ml',
        ),
        DrugPresentation(
          id: 'azi-tab',
          name: 'Azitromicina Tabletas 500 mg',
          type: PresentationType.tablet,
          concentrationMg: 500,
          unitsPerBox: 3,
          mexicoTradeInfo: 'Caja con 3 tabletas',
        ),
      ],
      ageRestrictions: [
        AgeRestriction(
          minAgeMonths: 0,
          maxAgeMonths: 1,
          severity: 'caution',
          reason: 'Vigilar estenosis hipertrófica de píloro en neonatos.',
          citation: 'CDC Pertussis Guidance.',
        ),
      ],
      clinicalPearls: [
        'De elección en neumonía atípica por Mycoplasma y tos ferina.',
      ],
      officialCitation: 'IDSA / COFEPRIS México.',
    ),
  ];

  static const List<Diagnosis> diagnoses = [
    Diagnosis(
      id: 'oma',
      name: 'Otitis Media Aguda (OMA)',
      specialty: 'Pediatría',
      firstLineDrugIds: ['amoxicilina', 'amoxicilina-clavulanico'],
      diagnosticMethodology:
          'Otoscopia neumática confirmando abombamiento timpánico moderado/severo u otorrea aguda no debida a otitis externa.',
      diagnosticCriteria: [
        'Inicio agudo de signos y síntomas (<48h).',
        'Derrame en oído medio e inflamación timpánica evidente.',
      ],
      citation: 'GPC CENETEC OMA México / AAP AOM Guideline.',
    ),
    Diagnosis(
      id: 'crup',
      name: 'Crup / Laringotraqueobronquitis',
      specialty: 'Urgencias Pediátricas',
      firstLineDrugIds: ['dexametasona'],
      diagnosticMethodology:
          'Diagnóstico clínico por triada: tos traqueal ("perruna"), disfonía y estridor inspiratorio.',
      diagnosticCriteria: [
        'Estridor en reposo indica gravedad moderada/severa (requiere epinefrina nebulizada + dexametasona).',
      ],
      citation: 'GPC CENETEC Crup Laríngeo México.',
    ),
    Diagnosis(
      id: 'gea',
      name: 'Gastroenteritis Aguda con Vómitos',
      specialty: 'Pediatría',
      firstLineDrugIds: ['ondansetron'],
      diagnosticMethodology:
          'Evaluar estado de hidratación (llenado capilar, mucosa, fontanela, turgencia) según Escala de Gorelick.',
      diagnosticCriteria: [
        'Priorizar Plan A o B de hidratación oral con Vida Suero Oral (osmolaridad reducida).',
      ],
      citation: 'GPC CENETEC Diarrea Aguda en Menores de 5 años.',
    ),
    Diagnosis(
      id: 'nac-atipica',
      name: 'Neumonía Atípica / Coqueluche',
      specialty: 'Neumología',
      firstLineDrugIds: ['azitromicina', 'amoxicilina'],
      diagnosticMethodology:
          'Cuadro subagudo, tos paroxística o en accesos, estertores crepitantes finos diseminados y disociación clínico-radiológica.',
      diagnosticCriteria: [
        'PCR múltiple respiratoria y radiografía de tórax con infiltrado intersticial bilateral.',
      ],
      citation: 'GPC CENETEC Neumonía Adquirida en la Comunidad.',
    ),
  ];

  static const List<ClinicalScale> scales = [
    ClinicalScale(
      id: 'silverman',
      name: 'Escala de Silverman-Andersen',
      shortName: 'Silverman',
      category: 'Neonatología',
      description:
          'Gravedad del distrés respiratorio neonatal (0 = sin dificultad; 10 = severa).',
      parameters: [
        ScaleParameter(
          id: 'disociacion',
          label: '1. Movimientos toracoabdominales',
          options: [
            ScaleOption(score: 0, text: 'Rítmicos y sincrónicos'),
            ScaleOption(score: 1, text: 'Tórax inmóvil'),
            ScaleOption(score: 2, text: 'Disociación en balancín'),
          ],
        ),
        ScaleParameter(
          id: 'tiraje',
          label: '2. Tiraje intercostal',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: 'Discreto'),
            ScaleOption(score: 2, text: 'Acentuado'),
          ],
        ),
        ScaleParameter(
          id: 'xifoideo',
          label: '3. Retracción xifoidea',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: 'Discreta'),
            ScaleOption(score: 2, text: 'Acentuada'),
          ],
        ),
        ScaleParameter(
          id: 'aleteo',
          label: '4. Aleteo nasal',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: 'Discreto'),
            ScaleOption(score: 2, text: 'Acentuado'),
          ],
        ),
        ScaleParameter(
          id: 'quejido',
          label: '5. Quejido espiratorio',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: 'Audible c/ estetoscopio'),
            ScaleOption(score: 2, text: 'Audible a distancia'),
          ],
        ),
      ],
      interpretations: [
        ScaleInterpretation(
          minScore: 0,
          maxScore: 0,
          level: 'optimal',
          title: '0 pts: Sin dificultad respiratoria',
          action: 'Cuidados neonatales de rutina.',
        ),
        ScaleInterpretation(
          minScore: 1,
          maxScore: 3,
          level: 'mild',
          title: '1-3 pts: Dificultad leve',
          action: 'Vigilancia estrecha y oximetría preductal continua.',
        ),
        ScaleInterpretation(
          minScore: 4,
          maxScore: 6,
          level: 'moderate',
          title: '4-6 pts: Dificultad moderada',
          action: 'CPAP nasal (5-6 cmH2O), ayuno y Rx de tórax.',
        ),
        ScaleInterpretation(
          minScore: 7,
          maxScore: 10,
          level: 'severe',
          title: '7-10 pts: Dificultad severa',
          action: 'Manejo avanzado de vía aérea (IOT) e ingreso a UCIN.',
        ),
      ],
      citation: 'NOM-007-SSA2-2016 / GPC IMSS-137-08.',
    ),
    ClinicalScale(
      id: 'apgar',
      name: 'Puntuación de APGAR Neonatal',
      shortName: 'APGAR',
      category: 'Neonatología',
      description: 'Adaptación cardiorrespiratoria al 1° y 5° minuto.',
      parameters: [
        ScaleParameter(
          id: 'color',
          label: 'A - Apariencia (Color)',
          options: [
            ScaleOption(score: 0, text: 'Cianosis/Palidez total'),
            ScaleOption(score: 1, text: 'Acrocianosis'),
            ScaleOption(score: 2, text: 'Completamente rosado'),
          ],
        ),
        ScaleParameter(
          id: 'pulso',
          label: 'P - Pulso (FC)',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: '< 100 lpm'),
            ScaleOption(score: 2, text: '≥ 100 lpm'),
          ],
        ),
        ScaleParameter(
          id: 'gesto',
          label: 'G - Gesticulación',
          options: [
            ScaleOption(score: 0, text: 'Sin respuesta'),
            ScaleOption(score: 1, text: 'Mueca leve'),
            ScaleOption(score: 2, text: 'Llanto vigoroso'),
          ],
        ),
        ScaleParameter(
          id: 'tono',
          label: 'A - Actividad (Tono)',
          options: [
            ScaleOption(score: 0, text: 'Flácido'),
            ScaleOption(score: 1, text: 'Flexión ligera'),
            ScaleOption(score: 2, text: 'Movimientos activos'),
          ],
        ),
        ScaleParameter(
          id: 'resp',
          label: 'R - Respiración',
          options: [
            ScaleOption(score: 0, text: 'Ausente'),
            ScaleOption(score: 1, text: 'Irregular / jadeo'),
            ScaleOption(score: 2, text: 'Regular con llanto'),
          ],
        ),
      ],
      interpretations: [
        ScaleInterpretation(
          minScore: 7,
          maxScore: 10,
          level: 'optimal',
          title: '7-10 pts: Adaptación normal',
          action: 'Cuidados de rutina y contacto piel con piel.',
        ),
        ScaleInterpretation(
          minScore: 4,
          maxScore: 6,
          level: 'moderate',
          title: '4-6 pts: Depresión moderada',
          action: 'Reanimación neonatal (estimulación / VPP según NRP).',
        ),
        ScaleInterpretation(
          minScore: 0,
          maxScore: 3,
          level: 'severe',
          title: '0-3 pts: Depresión severa',
          action: 'Reanimación avanzada inmediata AAP/NRP e ingreso UCIN.',
        ),
      ],
      citation: 'NOM-007-SSA2-2016 / NRP AAP 8th Ed.',
    ),
    ClinicalScale(
      id: 'centor',
      name: 'Criterios Centor Modificados (McIsaac)',
      shortName: 'Centor',
      category: 'Infectología',
      description: 'Probabilidad de faringitis por Streptococcus pyogenes.',
      parameters: [
        ScaleParameter(
          id: 'fiebre',
          label: 'Fiebre > 38 °C',
          options: [
            ScaleOption(score: 0, text: 'No (0)'),
            ScaleOption(score: 1, text: 'Sí (+1)'),
          ],
        ),
        ScaleParameter(
          id: 'no_tos',
          label: 'Ausencia de tos',
          options: [
            ScaleOption(score: 0, text: 'Tiene tos (0)'),
            ScaleOption(score: 1, text: 'Sin tos (+1)'),
          ],
        ),
        ScaleParameter(
          id: 'ganglios',
          label: 'Adenopatías cervicales anteriores dolorosas',
          options: [
            ScaleOption(score: 0, text: 'No (0)'),
            ScaleOption(score: 1, text: 'Sí (+1)'),
          ],
        ),
        ScaleParameter(
          id: 'exudado',
          label: 'Exudado amigdalino',
          options: [
            ScaleOption(score: 0, text: 'No (0)'),
            ScaleOption(score: 1, text: 'Sí (+1)'),
          ],
        ),
        ScaleParameter(
          id: 'edad',
          label: 'Edad',
          options: [
            ScaleOption(score: 1, text: '3-14 años (+1)'),
            ScaleOption(score: 0, text: '15-44 años (0)'),
            ScaleOption(score: -1, text: '≥ 45 años (-1)'),
          ],
        ),
      ],
      interpretations: [
        ScaleInterpretation(
          minScore: -1,
          maxScore: 1,
          level: 'optimal',
          title: '-1 a 1 pt: Bajo riesgo viral',
          action: 'No antibiótico ni cultivo; tratamiento sintomático.',
        ),
        ScaleInterpretation(
          minScore: 2,
          maxScore: 3,
          level: 'mild',
          title: '2-3 pts: Riesgo intermedio',
          action: 'Solicitar prueba rápida antigénica o cultivo faríngeo.',
        ),
        ScaleInterpretation(
          minScore: 4,
          maxScore: 5,
          level: 'moderate',
          title: '4-5 pts: Alta probabilidad EBHGA (>50%)',
          action: 'Penicilina G Benzatínica IM o Amoxicilina 50 mg/kg/día.',
        ),
      ],
      citation: 'GPC CENETEC IMSS-073-08.',
    ),
  ];

  static const List<PediatricStage> stages = [
    PediatricStage(
      id: 'neonato',
      name: 'Neonato / Recién Nacido',
      ageRangeDisplay: '0 a 28 días',
      overview:
          'Periodo de adaptación cardiorrespiratoria y metabólica extrauterina. Tamizajes obligatorios en México: Metabólico (días 3-5), Auditivo, Cardíaco (24-48h) y Oftalmológico.',
      milestones: [
        'Peso promedio México: 2.8 - 3.6 kg; pérdida fisiológica 5-10% recuperada al día 10-14.',
        'Reflejos primarios simétricos: Moro, succión, búsqueda y prensión palmar.',
      ],
      warningSigns: [
        'Fiebre ≥ 38.0 °C (o hipotermia < 36.0 °C) -> Sepsis hasta demostrar lo contrario.',
        'Ictericia en las primeras 24 horas o extensión plantar (Kramer V).',
      ],
      vaccines: [
        VaccineInfo(
          name: 'BCG (Tuberculosis meníngea/miliar)',
          disease: 'Tuberculosis grave',
          routeAndDose: '0.1 ml Intradérmica brazo derecho',
          scheduleMexico: 'Dosis única al nacer (peso ≥ 2000 g)',
          citation: 'CENAPRECE Cartilla Nacional de Salud México',
        ),
        VaccineInfo(
          name: 'Hepatitis B (1ª dosis neonatal)',
          disease: 'Virus Hepatitis B',
          routeAndDose: '0.5 ml IM muslo izquierdo',
          scheduleMexico: 'En las primeras 24 h de vida',
          citation: 'CENAPRECE / SSA México',
        ),
      ],
      citation: 'NOM-007-SSA2-2016 / Lineamientos CENAPRECE.',
    ),
    PediatricStage(
      id: 'lactante',
      name: 'Lactante Menor y Mayor',
      ageRangeDisplay: '1 a 23 meses',
      overview:
          'Velocidad máxima de neurodesarrollo y maduración inmunológica. Lactancia materna exclusiva hasta los 6 meses y alimentación complementaria desde los 6 meses.',
      milestones: [
        '2-3 m: Sonrisa social y sostén cefálico; 6 m: Sedestación sin apoyo.',
        '9 m: Pinza fina y gateo; 12 m: Triplica peso al nacer y bipedestación.',
      ],
      warningSigns: [
        'Ausencia de sostén cefálico a los 4 meses o de sedestación a los 9 meses.',
        'Fontanela abombada, rechazo al alimento o letargia.',
      ],
      vaccines: [
        VaccineInfo(
          name: 'Hexavalente Acelular',
          disease: 'Difteria, Tosferina, Tétanos, Polio, Hib, HepB',
          routeAndDose: '0.5 ml IM muslo',
          scheduleMexico: '2, 4, 6 meses y refuerzo a los 18 meses',
          citation: 'CENAPRECE México',
        ),
        VaccineInfo(
          name: 'Neumocócica Conjugada (13v)',
          disease: 'Neumococo invasivo',
          routeAndDose: '0.5 ml IM',
          scheduleMexico: '2, 4 meses y refuerzo 12 meses',
          citation: 'CENAPRECE México',
        ),
        VaccineInfo(
          name: 'Rotavirus + SRP (12 y 18 meses)',
          disease: 'Gastroenteritis grave / Sarampión, Rubéola, Parotiditis',
          routeAndDose: 'Oral (Rota) / 0.5 ml SC (SRP)',
          scheduleMexico: 'Rotavirus 2, 4 meses (o 6m); SRP 12 y 18 meses',
          citation: 'CENAPRECE Actualización Esquema México',
        ),
      ],
      citation: 'NOM-031-SSA2-1999 / Manual de Vacunación CENAPRECE.',
    ),
    PediatricStage(
      id: 'preescolar-escolar',
      name: 'Preescolar, Escolar y Adolescente',
      ageRangeDisplay: '2 a 17 años',
      overview:
          'Consolidación del lenguaje, autonomía motora, escolarización, rebote adiposo (~5-6 años) e inicio de maduración puberal (Tanner).',
      milestones: [
        'Crecimiento lineal estable de 5 a 7 cm/año antes del estirón puberal.',
        'Evaluación periódica de IMC en tablas OMS (P85 sobrepeso, P95/P97 obesidad).',
      ],
      warningSigns: [
        'Talla por debajo de P3 o caída de 2 carriles percentilares.',
        'Hipertensión arterial o acantosis nigricans asociada a sobrepeso.',
      ],
      vaccines: [
        VaccineInfo(
          name: 'DPT (Refuerzo preescolar)',
          disease: 'Difteria, Tos ferina, Tétanos',
          routeAndDose: '0.5 ml IM deltoides',
          scheduleMexico: '4 años de edad',
          citation: 'CENAPRECE Cartilla Nacional de Salud',
        ),
        VaccineInfo(
          name: 'VPH (Virus del Papiloma Humano)',
          disease: 'Cáncer cervicouterino y verrugas',
          routeAndDose: '0.5 ml IM deltoides',
          scheduleMexico: '5° de primaria / 11 años',
          citation: 'CENAPRECE México',
        ),
      ],
      citation: 'NOM-008-SSA3-2017 / Cartilla Nacional de Salud México.',
    ),
  ];

  static const List<FlashcardItem> flashcards = [
    FlashcardItem(
      id: 'fc-1',
      category: 'Reglas de Seguridad',
      front: '¿Qué es la Regla del Techo de Adulto (Adult Cap)?',
      title: 'Tope máximo obligatorio',
      pediatricDose: 'Calcular mg/kg, pero NUNCA exceder la dosis máxima de adulto.',
      adultDose: 'Ej. Amoxicilina máx 500-875 mg/toma o 3000 mg/día.',
      pearl: 'Previene nefro y hepatotoxicidad en adolescentes con sobrepeso u obesidad.',
    ),
    FlashcardItem(
      id: 'fc-2',
      category: 'Neonatología',
      front: '¿Por qué está contraindicada la Ceftriaxona en neonatos < 28 días?',
      title: 'Contraindicación absoluta neonatal',
      pediatricDose: 'Sustituir por Cefotaxima o Ampicilina + Gentamicina.',
      adultDose: '1 a 2 g cada 24 h IV/IM.',
      pearl: 'Desplaza bilirrubina de albúmina (Kernicterus) y precipita sales con calcio parenteral.',
    ),
    FlashcardItem(
      id: 'fc-3',
      category: 'Antipiréticos México',
      front: 'Regla práctica rápida de Tempra Gotas (100 mg/ml) y Motrin Susp. 2% (100 mg/5ml)',
      title: 'Equivalencias rápidas en consulta',
      pediatricDose: 'Tempra Gotas: 0.15 ml/kg (15 mg/kg). Motrin 2%: Peso / 3 = ml c/8h.',
      adultDose: 'Paracetamol 500-1000 mg c/6-8h; Ibuprofeno 400 mg c/8h.',
      pearl: 'No alternar ambos de rutina por riesgo de error de dosificación en cuidadores.',
    ),
    FlashcardItem(
      id: 'fc-4',
      category: 'Urgencias Pediátricas',
      front: '¿Qué fórmula calcula el mantenimiento de líquidos IV en pediatría?',
      title: 'Método de Holliday-Segar (100 / 50 / 20)',
      pediatricDose: '0-10 kg: 100 ml/kg | 11-20 kg: +50 ml/kg | >20 kg: +20 ml/kg.',
      adultDose: 'Tope basal de mantenimiento: ~2400 ml/día.',
      pearl: 'Regla horaria equivalente (4-2-1): 4 ml/kg/h (primeros 10kg), +2, +1.',
    ),
  ];

  // Puntos de referencia OMS Peso/Edad (0 a 120 meses)
  static const List<({double ageMonths, double p3, double p50, double p97})>
      whoWeightPoints = [
    (ageMonths: 0, p3: 2.5, p50: 3.3, p97: 4.4),
    (ageMonths: 6, p3: 6.4, p50: 7.9, p97: 9.8),
    (ageMonths: 12, p3: 7.8, p50: 9.6, p97: 12.0),
    (ageMonths: 24, p3: 9.7, p50: 12.2, p97: 15.3),
    (ageMonths: 36, p3: 11.3, p50: 14.3, p97: 18.3),
    (ageMonths: 60, p3: 14.1, p50: 18.3, p97: 24.2),
    (ageMonths: 84, p3: 17.7, p50: 23.1, p97: 32.1),
    (ageMonths: 120, p3: 23.8, p50: 32.0, p97: 48.8),
  ];
}
