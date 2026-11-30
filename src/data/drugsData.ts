import type { Drug } from '../types/medical.ts';

export const INITIAL_DRUGS: Drug[] = [
  {
    id: 'amoxicilina',
    genericName: 'Amoxicilina',
    tradeNames: 'Amoxil, Amobay, Ardine, Pentamox, Gimalxina',
    category: 'Antibiótico',
    description:
      'Aminopenicilina de amplio espectro activa contra bacterias Gram positivas y algunas Gram negativas sensibles. Fármaco de primera elección en infecciones respiratorias agudas y otitis en pediatría en México.',
    indications: [
      'Otitis Media Aguda (OMA)',
      'Faringoamigdalitis estreptocócica',
      'Neumonía adquirida en la comunidad típica',
      'Sinusitis bacteriana aguda',
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 80,
      minMgPerKgPerDay: 50,
      maxMgPerKgPerDay: 90,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (o cada 12 horas en pautas específicas)',
      maxDailyDoseMg: 3000,
      notes:
        'Para Faringitis estreptocócica: 50 mg/kg/día c/12-24h (max 1000 mg/día). Para OMA y Neumonía: dosis alta 80-90 mg/kg/día dividida cada 8h para vencer cepas de S. pneumoniae con susceptibilidad reducida.',
      citation:
        'Guía de Práctica Clínica: Diagnóstico y Tratamiento de la Otitis Media Aguda en Niños, CENETEC / SSA México; Nelson Tratado de Pediatría 21ª ed.',
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (o 875-1000 mg cada 12 horas)',
      maxDailyDoseMg: 3000,
      notes:
        'Dosis estándar: 500 mg cada 8h o 875 mg cada 12h. En neumonía adquirida en comunidad: 1 g cada 8h.',
      citation: 'Catálogo de Medicamentos del Sector Salud de México (IMSS/ISSSTE/SSA).',
    },
    presentations: [
      {
        id: 'amox-susp-250',
        name: 'Amobay / Amoxil Suspensión 250 mg / 5 ml',
        type: 'suspension',
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo:
          'Disponible en frascos de 75 ml y 100 ml con pipeta dosificadora en México',
      },
      {
        id: 'amox-susp-500',
        name: 'Amoxil / Pentamox Suspensión 500 mg / 5 ml (Forte)',
        type: 'suspension',
        concentrationMg: 500,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con polvo para reconstituir a 75 ml / 100 ml',
      },
      {
        id: 'amox-tab-500',
        name: 'Amoxicilina Cápsulas / Tabletas 500 mg',
        type: 'tablet',
        concentrationMg: 500,
        unitLabel: 'cápsulas',
        mexicoTradeInfo:
          'Caja con 12, 15 o 21 cápsulas (Sector Salud y Genérico Intercambiable GI)',
      },
      {
        id: 'amox-tab-875',
        name: 'Amoxicilina Tabletas 875 mg',
        type: 'tablet',
        concentrationMg: 875,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 14 tabletas para régimen cada 12 horas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: 'caution',
        reason:
          'En neonatos ajustar intervalo a cada 12 horas debido a menor tasa de filtración glomerular fisiológica.',
        citation: 'Sanford Guide to Antimicrobial Therapy 2024.',
      },
    ],
    clinicalPearls: [
      'En OMA no complicada, la dosis alta (80-90 mg/kg/día) optimiza el tiempo sobre la CIM (T > CIM) frente a neumococo.',
      'No produce rash por ampicilina salvo en pacientes con Mononucleosis Infecciosa (VEB), donde ocurre exantema en más del 80% de los casos.',
      'Si hay vómitos intensos o intolerancia oral, considerar ceftriaxona IM/IV.',
    ],
    officialCitation:
      'Cuadro Básico y Catálogo de Medicamentos, Consejo de Salubridad General México; AAP Guidelines on AOM.',
  },
  {
    id: 'amoxicilina-clavulanico',
    genericName: 'Amoxicilina / Ácido Clavulánico',
    tradeNames: 'Augmentin, Clavulin, Servamox CL, Amoxidal Plus',
    category: 'Antibiótico',
    description:
      'Asociación de aminopenicilina con inhibidor irreversible de betalactamasas. Amplía espectro contra cepas productoras de betalactamasas (H. influenzae, M. catarrhalis, S. aureus sensible a meticilina, anaerobios).',
    indications: [
      'Otitis Media Aguda recurrente o refractaria',
      'Sinusitis bacteriana complicada',
      'Mordeduras de animales o humanas',
      'Neumonía aspirativa',
      'Infecciones de piel y partes blandas',
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 80,
      minMgPerKgPerDay: 40,
      maxMgPerKgPerDay: 90,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (o relación 7:1 cada 12 horas)',
      maxDailyDoseMg: 3000,
      notes:
        'La dosis se calcula sobre el componente de amoxicilina. En México se prefiere la formulación 7:1 (Clavulin 12h: 400/57 mg en 5 ml) cada 12 horas para reducir diarrea por ácido clavulánico.',
      citation:
        'Guía de Práctica Clínica: Infecciones Respiratorias Altas en Pediatría, CENETEC México.',
    },
    adult: {
      standardDoseMg: 875,
      frequencyHours: 12,
      frequencyLabel: 'cada 12 horas (875/125 mg) o cada 8 horas (500/125 mg)',
      maxDailyDoseMg: 2625,
      notes:
        '875/125 mg VO cada 12h o 500/125 mg VO cada 8h. En ancianos o hepatópatas monitorizar pruebas de función hepática.',
      citation: 'PLM Diccionario de Especialidades Farmacéuticas México.',
    },
    presentations: [
      {
        id: 'amx-clv-susp-400',
        name: 'Clavulin 12h / Augmentin Suspensión 400 mg + 57 mg / 5 ml (7:1)',
        type: 'suspension',
        concentrationMg: 400,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo:
          'Presentación líder en México para niños, frasco con 50 y 70 ml con vasito dosificador',
      },
      {
        id: 'amx-clv-susp-250',
        name: 'Clavulin Suspensión 250 mg + 62.5 mg / 5 ml (4:1)',
        type: 'suspension',
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 75 ml para pauta cada 8 horas',
      },
      {
        id: 'amx-clv-tab-875',
        name: 'Augmentin / Clavulin 12h Tabletas 875 mg / 125 mg',
        type: 'tablet',
        concentrationMg: 875,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 10 o 14 tabletas recubiertas',
      },
      {
        id: 'amx-clv-tab-500',
        name: 'Amoxicilina/Clavulánico Tabletas 500 mg / 125 mg',
        type: 'tablet',
        concentrationMg: 500,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 12 o 16 tabletas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 2,
        status: 'caution',
        reason: 'Vigilancia de diarrea severa e hiperbilirrubinemia por clavulánico.',
        citation: 'Sanford Guide.',
      },
    ],
    clinicalPearls: [
      'El ácido clavulánico estimula la motilidad intestinal; darlo al inicio de los alimentos disminuye significativamente la diarrea.',
      'Tratamiento de elección en mordeduras de perro o gato por cobertura de Pasteurella multocida.',
      'Puede provocar ictericia colestásica hasta varias semanas tras concluir el tratamiento.',
    ],
    officialCitation:
      'Guía de Práctica Clínica IMSS-065-08: Diagnóstico y Manejo de OMA; COFEPRIS México.',
  },
  {
    id: 'paracetamol',
    genericName: 'Paracetamol (Acetaminofén)',
    tradeNames: 'Tempra, Tylenol, Dafloxen, Sedalmerck infantil, Mejoralito',
    category: 'Analgésico / Antipirético',
    description:
      'Analgésico y antipirético de primera elección en todas las etapas pediátricas en México. Inhibición de síntesis de prostaglandinas a nivel central sin toxicidad gástrica ni alteración plaquetaria.',
    indications: [
      'Fiebre',
      'Dolor somático leve a moderado',
      'Malestar general post-vacunación',
      'Cefalea',
      'Odontalgia',
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 15,
      frequencyHours: 6,
      frequencyLabel: 'cada 6 horas según necesidad (mínimo 4 horas entre tomas)',
      maxDailyDoseMg: 3000,
      notes:
        '10 a 15 mg/kg/dosis cada 4 a 6 horas. Dosis máxima diaria pediátrica: 60 mg/kg/día o máximo 1000 mg por toma / 3000-4000 mg al día.',
      citation:
        'Cuadro Básico Institucional del Sector Salud México; Guía de Manejo de la Fiebre en Niños, Asociación Mexicana de Pediatría.',
    },
    adult: {
      standardDoseMg: 650,
      frequencyHours: 6,
      frequencyLabel: 'cada 6 a 8 horas según dolor o fiebre',
      maxDailyDoseMg: 4000,
      notes:
        '500 mg a 1000 mg cada 6-8 horas. En adultos con peso < 50 kg o hepatopatía crónica no superar 2000-3000 mg/día.',
      citation: 'Farmacopea de los Estados Unidos Mexicanos (FEUM).',
    },
    presentations: [
      {
        id: 'pct-gotas-100',
        name: 'Tempra Gotas Pediátricas 100 mg / ml',
        type: 'drops',
        concentrationMg: 100,
        volumeMl: 1,
        unitLabel: 'gotas',
        dropRatio: 25,
        mexicoTradeInfo: 'Gotero graduado milimétrico en ml. En México 0.15 ml/kg = 15 mg/kg/dosis',
      },
      {
        id: 'pct-susp-120',
        name: 'Tempra Jarabe Infantil 120 mg / 5 ml (2.4%)',
        type: 'suspension',
        concentrationMg: 120,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 120 ml con vasito dosificador',
      },
      {
        id: 'pct-susp-160',
        name: 'Tylenol Infantil Jarabe 160 mg / 5 ml (3.2%)',
        type: 'suspension',
        concentrationMg: 160,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 120 ml',
      },
      {
        id: 'pct-tab-500',
        name: 'Tempra / Paracetamol Tabletas 500 mg',
        type: 'tablet',
        concentrationMg: 500,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 10 o 20 tabletas',
      },
      {
        id: 'pct-tab-1000',
        name: 'Tempra Forte / Paracetamol Tabletas 1 g',
        type: 'tablet',
        concentrationMg: 1000,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 10 tabletas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: 'caution',
        reason:
          'En neonatos prematuros reducir dosis a 10 mg/kg/dosis y distanciar a cada 8 horas por inmadurez de la glucuronidación hepática.',
        citation: 'AAP Pediatric Dosing Handbook.',
      },
    ],
    clinicalPearls: [
      'Antídoto en intoxicación: N-Acetilcisteína (NAC) IV u oral en las primeras 8 horas post-ingesta.',
      'En solución gotas al 10% (100 mg/ml), dar 0.15 ml por cada kg de peso es exactamente 15 mg/kg.',
      'No se recomienda alternar rutinariamente con ibuprofeno por riesgo de confusión en cuidadores y sobredosificación.',
    ],
    officialCitation:
      'Consejo de Salubridad General de México; PLM México; OMS Essential Medicines List.',
  },
  {
    id: 'ibuprofeno',
    genericName: 'Ibuprofeno',
    tradeNames: 'Motrin Infantil, Advil, Actron, Dalsy, Algidrin',
    category: 'Antiinflamatorio',
    description:
      'Antiinflamatorio no esteroideo (AINE) con potente acción antipirética, analgésica y antiinflamatoria periférica mediante inhibición reversible de COX-1 y COX-2.',
    indications: [
      'Fiebre refractaria o con componente inflamatorio',
      'Dolor osteomuscular',
      'Otalgia aguda',
      'Dismenorrea',
      'Artralgia',
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 10,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (o cada 6 horas en dolor intenso)',
      maxDailyDoseMg: 2400,
      notes:
        '5 a 10 mg/kg/dosis cada 6-8 horas. Dosis máxima diaria pediátrica: 40 mg/kg/día o máximo 2400 mg/día.',
      citation: 'Guía de Práctica Clínica: Manejo de la Fiebre en Pediatría, CENETEC / SSA México.',
    },
    adult: {
      standardDoseMg: 400,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas con alimentos',
      maxDailyDoseMg: 2400,
      notes:
        '400 mg cada 8 horas ofrece analgesia similar a 600 mg con menor toxicidad digestiva y renal.',
      citation: 'FEUM Farmacopea de los Estados Unidos Mexicanos.',
    },
    presentations: [
      {
        id: 'ibu-susp-100',
        name: 'Motrin Infantil Suspensión 100 mg / 5 ml (2%)',
        type: 'suspension',
        concentrationMg: 100,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 120 ml sabor frambuesa/uva con jeringa dosificadora en México',
      },
      {
        id: 'ibu-susp-200',
        name: 'Motrin Pediátrico / Dalsy 4% Suspensión 200 mg / 5 ml',
        type: 'suspension',
        concentrationMg: 200,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 120 ml',
      },
      {
        id: 'ibu-tab-400',
        name: 'Actron / Advil Cápsulas de gel 400 mg',
        type: 'tablet',
        concentrationMg: 400,
        unitLabel: 'cápsulas',
        mexicoTradeInfo: 'Caja con 10, 20 o 30 cápsulas de gel de rápida absorción',
      },
      {
        id: 'ibu-tab-600',
        name: 'Ibuprofeno Tabletas 600 mg',
        type: 'tablet',
        concentrationMg: 600,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 20 o 45 tabletas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 3,
        status: 'contraindicated',
        reason:
          'Contraindicado en menores de 3 meses (o peso < 5 kg) por inmadurez del filtrado glomerular y riesgo de lesión renal aguda.',
        citation: 'COFEPRIS Alerta Sanitaria de AINEs en Lactantes Menores.',
      },
      {
        minAgeMonths: 3,
        maxAgeMonths: 6,
        status: 'caution',
        reason: 'Usar con cautela solo bajo prescripción pediátrica verificada.',
        citation: 'AAP Clinical Guidance.',
      },
    ],
    clinicalPearls: [
      'Regla rápida con Motrin al 2%: Peso (kg) dividido entre 3 = ml por toma cada 8 horas.',
      'CONTRAINDICADO formalmente en sospecha de Varicela por riesgo de sobreinfección bacteriana grave invasiva por estreptococo (fascitis necrotizante).',
      'Evitar en deshidratación severa o vómitos incoercibles hasta restablecer la perfusión renal.',
    ],
    officialCitation:
      'Ficha Técnica Autorizada por COFEPRIS México; American Academy of Pediatrics.',
  },
  {
    id: 'ceftriaxona',
    genericName: 'Ceftriaxona',
    tradeNames: 'Rocephin, Cefaxona, Terbac, Megion',
    category: 'Antibiótico',
    description:
      'Cefalosporina de 3ª generación inyectable con amplia vida media plasmática (administración cada 24 horas). Alta penetración en SNC, pleura y articulaciones.',
    indications: [
      'Meningitis bacteriana',
      'Sepsis / Bacteriemia',
      'Pielonefritis aguda grave',
      'Neumonía complicada / Empiema',
      'Infección gonocócica',
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 50,
      minMgPerKgPerDay: 50,
      maxMgPerKgPerDay: 100,
      frequencyHours: 24,
      frequencyLabel: 'cada 24 horas IV/IM (en meningitis: cada 12 o 24 horas)',
      maxDailyDoseMg: 4000,
      notes:
        'Infecciones graves habituales: 50 a 75 mg/kg/día cada 24h. En Meningitis: 100 mg/kg/día (máximo 4 g/día).',
      citation:
        'Guía de Práctica Clínica: Manejo de la Meningitis Bacteriana, CENETEC / IMSS México.',
    },
    adult: {
      standardDoseMg: 1000,
      frequencyHours: 24,
      frequencyLabel: 'cada 24 horas IV/IM (en meningitis: 2000 mg cada 12 horas)',
      maxDailyDoseMg: 4000,
      notes: '1 a 2 g IV cada 24h. En meningitis bacteriana: 2 g IV cada 12 horas.',
      citation: 'Catálogo de Medicamentos del Sector Salud México.',
    },
    presentations: [
      {
        id: 'ctx-vial-1000-iv',
        name: 'Rocephin / Cefaxona Frasco Ámpula 1 g IV + Diluyente',
        type: 'ampoule',
        concentrationMg: 1000,
        volumeMl: 10,
        unitLabel: 'ml',
        mexicoTradeInfo:
          'Vial de 1 g con ampolleta con agua estéril para reconstituir (solo para infusión IV)',
      },
      {
        id: 'ctx-vial-1000-im',
        name: 'Rocephin Frasco Ámpula 1 g IM + Lidocaína al 1%',
        type: 'ampoule',
        concentrationMg: 1000,
        volumeMl: 3.5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Vial para inyección intramuscular profunda con anestésico local',
      },
      {
        id: 'ctx-vial-500',
        name: 'Ceftriaxona Frasco Ámpula 500 mg IV/IM',
        type: 'ampoule',
        concentrationMg: 500,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Presentación pediátrica común en México',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 0.92,
        status: 'contraindicated',
        reason:
          'CONTRAINDICACIÓN ABSOLUTA EN NEONATOS (< 28 DÍAS): Desplaza la bilirrubina de la albúmina sérica provocando Kernícterus y forma precipitados letales de Ceftriaxona-Calcio en pulmón y riñón si se coadministra con calcio parenteral. En neonatos utilizar CEFOTAXIMA o AMPICILINA+GENTAMICINA.',
        citation: 'Alerta Sanitaria COFEPRIS y FDA Black Box Warning.',
      },
    ],
    clinicalPearls: [
      'Alerta crítica: NUNCA mezclar ni pasar en la misma vía con soluciones que contengan Calcio (como Solución Hartman o Ringer Lactato).',
      'No requiere ajuste en insuficiencia renal pura debido a su doble vía de eliminación compensatoria (renal y biliar).',
      'Puede producir pseudo-litiasis biliar ("barro biliar") transitoria y asintomática en tratamientos prolongados.',
    ],
    officialCitation:
      'Alerta Sanitaria COFEPRIS / FDA Safety Alert; Sanford Guide to Antimicrobial Therapy.',
  },
  {
    id: 'dexametasona',
    genericName: 'Dexametasona',
    tradeNames: 'Alin, Decadron, Fortecortin',
    category: 'Corticosteroide',
    description:
      'Glucocorticoide sintético de máxima potencia antiinflamatoria (25 veces mayor que hidrocortisona) sin efecto mineralocorticoide. Duración biológica de acción prolongada (36-72 horas).',
    indications: [
      'Laringitis aguda / Crup viral (laringotraqueobronquitis)',
      'Edema de vía aérea superior / Extubación',
      'Crisis asmática grave (pauta corta)',
      'Meningitis bacteriana en pediatría y adultos',
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 0.15,
      frequencyHours: 24,
      frequencyLabel: 'dosis única (puede repetirse a las 24 horas si persiste estridor)',
      maxDailyDoseMg: 16,
      notes:
        'En Crup (laringitis): 0.15 mg/kg vía oral en dosis única es tan eficaz como 0.6 mg/kg (tope 10 a 16 mg). En México, la ampolla inyectable de Alin (8 mg/2ml o 4 mg/ml) se administra por VÍA ORAL con un poco de jugo o jarabe para evitar el dolor de la inyección.',
      citation:
        'Guía de Práctica Clínica: Diagnóstico y Manejo del Crup Laríngeo, CENETEC / SSA México.',
    },
    adult: {
      standardDoseMg: 8,
      frequencyHours: 24,
      frequencyLabel: 'cada 12 a 24 horas IM / IV / VO según gravedad',
      maxDailyDoseMg: 24,
      notes: '4 a 8 mg IM/IV o VO en dosis única o pauta corta (1-3 días).',
      citation: 'PLM Diccionario de Especialidades Farmacéuticas México.',
    },
    presentations: [
      {
        id: 'dex-amp-8-alin',
        name: 'Alin Ampolla 8 mg / 2 ml (Inyectable o Bebible)',
        type: 'ampoule',
        concentrationMg: 8,
        volumeMl: 2,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Marca líder en México (Chinoin), ampolleta de vidrio de 2 ml (4 mg/ml)',
      },
      {
        id: 'dex-amp-4',
        name: 'Dexametasona Ampolla 4 mg / 1 ml (Sector Salud)',
        type: 'ampoule',
        concentrationMg: 4,
        volumeMl: 1,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Presentación genérica en hospitales IMSS / ISSSTE / SSA',
      },
      {
        id: 'dex-tab-4',
        name: 'Dexametasona Tabletas 4 mg',
        type: 'tablet',
        concentrationMg: 4,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 10 tabletas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: 'caution',
        reason:
          'En neonatos prematuros el uso repetido se ha asociado a alteraciones del neurodesarrollo; limitar a indicaciones precisas de displasia broncopulmonar.',
        citation: 'AAP Neonatal Resuscitation Guidelines.',
      },
    ],
    clinicalPearls: [
      'En Crup leve, moderado o grave: La ampolla inyectable de Alin tiene excelente absorción por VÍA ORAL; se mezcla con 5 ml de jugo y ahorra el trauma de la inyección en el niño.',
      'Su vida media de hasta 72 horas cubre habitualmente toda la fase crítica de la laringitis con una sola dosis.',
      'En meningitis por neumococo o H. influenzae, administrar 15-20 minutos antes de la 1ª dosis de antibiótico para prevenir hipoacusia neurosensorial.',
    ],
    officialCitation:
      'Guía de Práctica Clínica CENETEC México; British Medical Journal Best Practice Croup.',
  },
  {
    id: 'salbutamol',
    genericName: 'Salbutamol (Albuterol)',
    tradeNames: 'Ventolin, Aerolin, Salbutol, Combivent (con ipratropio)',
    category: 'Respiratorio',
    description:
      'Agonista beta-2 adrenérgico de acción corta (SABA). Relaja el músculo liso bronquial aliviando el broncoespasmo agudo en 3 a 5 minutos.',
    indications: [
      'Crisis asmática aguda',
      'Broncoespasmo reversible',
      'Bronquiolitis aguda (prueba terapéutica)',
    ],
    pediatric: {
      frequencyHours: 4,
      frequencyLabel: 'cada 20 min en la 1ª hora de crisis; luego cada 4-6 horas según gravedad',
      maxDailyDoseMg: 20,
      notes:
        'Crisis moderada con aerocámara con mascarilla facial: 2 a 4 disparos (100 mcg/puff) cada 20 min (hasta 3 series). En crisis severa: 6 a 10 disparos con espaciador. Nebulización: 0.15 mg/kg (min 1.25 mg, max 5 mg).',
      citation: 'Guía Mexicana del Asma (GUIMA) 2024 / Global Initiative for Asthma (GINA).',
    },
    adult: {
      standardDoseMg: 2,
      frequencyHours: 4,
      frequencyLabel: '2 inhalaciones (200 mcg) cada 4 a 6 horas según necesidad',
      maxDailyDoseMg: 8,
      notes:
        '2 puffs de 100 mcg cada 4 a 6h. En crisis aguda hasta 4-8 puffs con cámara espaciadora.',
      citation: 'Catálogo de Medicamentos del Sector Salud México.',
    },
    presentations: [
      {
        id: 'sal-inh-100',
        name: 'Ventolin / Salbutamol Aerosol 100 mcg / dosis (200 dosis)',
        type: 'inhaler',
        concentrationMg: 0.1,
        unitLabel: 'disparos (puffs)',
        mexicoTradeInfo: 'Inhalador presurizado de dosis medida MDI (Sector Salud y farmacias)',
      },
      {
        id: 'sal-neb-5',
        name: 'Salbutamol Solución para Nebulizar 5 mg / ml',
        type: 'drops',
        concentrationMg: 5,
        volumeMl: 1,
        unitLabel: 'gotas',
        dropRatio: 20,
        mexicoTradeInfo: 'Frasco gotero de 10 ml para nebulizador en urgencias',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 12,
        status: 'caution',
        reason:
          'En lactantes con bronquiolitis aguda la respuesta es escasa por falta de receptores beta-2 funcionales; realizar prueba terapéutica y suspender si no hay mejoría clínica.',
        citation: 'GPC Bronquiolitis CENETEC.',
      },
    ],
    clinicalPearls: [
      'El uso con aerocámara espaciadora con válvula es tan o más eficaz que la nebulización tradicional continua en crisis asmáticas y genera menos taquicardia.',
      'Efectos esperables: temblor distal transitorio, taquicardia refleja e hipopotasemia transitoria por redistribución celular de potasio.',
      'Si un paciente requiere salbutamol más de 2 veces por semana, indica asma descontrolada y necesidad de corticoide inhalado de mantenimiento (budesonida o fluticasona).',
    ],
    officialCitation: 'Guía Mexicana del Asma (GUIMA); GINA 2024.',
  },
  {
    id: 'ondansetron',
    genericName: 'Ondansetrón',
    tradeNames: 'Zofran, Modifical, Danitron',
    category: 'Antiemético / Gastro',
    description:
      'Antagonista selectivo de receptores 5-HT3 de serotonina. Inhibe el reflejo del vómito a nivel central y en aferencias vagales intestinales.',
    indications: [
      'Vómitos incoercibles en Gastroenteritis Aguda (GEA) para permitir tolerancia oral',
      'Profilaxis de náuseas y vómitos postoperatorios',
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 0.15,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (dosis única suele ser suficiente en urgencias)',
      maxDailyDoseMg: 12,
      notes:
        'Dosis pediátrica: 0.15 mg/kg/dosis (máximo 4 mg en niños de 2 a 4 años; 8 mg en > 12 años). En GEA una sola dosis oral rescata la tolerancia a suero oral y reduce ingresos hospitalarios a la mitad.',
      citation:
        'Guía de Manejo de la Gastroenteritis Aguda en Pediatría, Asociación Mexicana de Pediatría; ESPGHAN Guidelines.',
    },
    adult: {
      standardDoseMg: 4,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas VO o IV según gravedad',
      maxDailyDoseMg: 16,
      notes: '4 a 8 mg VO o IV cada 8 horas.',
      citation: 'Cuadro Básico del Sector Salud México.',
    },
    presentations: [
      {
        id: 'ond-tab-4-zydis',
        name: 'Zofran Zydis Tabletas Bucodispersables 4 mg',
        type: 'tablet',
        concentrationMg: 4,
        unitLabel: 'tabletas',
        mexicoTradeInfo:
          'Se deshace en la lengua en segundos sin necesidad de tragar agua (ideal si vomita)',
      },
      {
        id: 'ond-jar-4',
        name: 'Ondansetrón Jarabe / Solución Oral 4 mg / 5 ml',
        type: 'suspension',
        concentrationMg: 4,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 50 ml con vasito',
      },
      {
        id: 'ond-amp-4',
        name: 'Ondansetrón Ampolla Inyectable 4 mg / 2 ml',
        type: 'ampoule',
        concentrationMg: 4,
        volumeMl: 2,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Para administración IV lenta o IM',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 6,
        status: 'caution',
        reason:
          'Uso limitado y con escasa evidencia en menores de 6 meses; priorizar rehidratación oral lenta fraccionada con jeringa.',
        citation: 'AAP Guidelines.',
      },
    ],
    clinicalPearls: [
      'En gastroenteritis pediátrica: Dar 1 dosis bucodispersable, esperar 15 a 30 minutos sin dar nada, y luego iniciar suero de rehidratación oral a sorbos pequeños (5 ml cada 2 a 5 minutos).',
      'A diferencia de la metoclopramida (Carnotprim), NO produce crisis distónicas extrapiramidales ni espasmo de torsión en niños.',
      'Efecto secundario benigno: puede aumentar levemente la fluidez de las evacuaciones diarreicas al retener líquidos en la luz intestinal.',
    ],
    officialCitation:
      'Consejo de Salubridad General México; Cochrane Review on Antiemetics in Acute Gastroenteritis.',
  },
  {
    id: 'azitromicina',
    genericName: 'Azitromicina',
    tradeNames: 'Zithromax, Azitrocin, Macrozit, Texis',
    category: 'Antibiótico',
    description:
      'Macrólido azalida con alta concentración intracelular y prolongada vida media tisular. Activo contra bacterias atípicas (Mycoplasma pneumoniae, Chlamydia pneumoniae) y Bordetella pertussis.',
    indications: [
      'Neumonía atípica',
      'Tos ferina / Coqueluche (tratamiento y profilaxis de contactos)',
      'Faringitis estreptocócica en pacientes con alergia anafiláctica grave a betalactámicos',
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 10,
      frequencyHours: 24,
      frequencyLabel: 'cada 24 horas durante 3 a 5 días',
      maxDailyDoseMg: 500,
      notes:
        'Pauta de 3 días: 10 mg/kg/día una vez al día. Pauta de 5 días: 10 mg/kg el día 1, luego 5 mg/kg/día los días 2 al 5. Máximo 500 mg/día.',
      citation:
        'Guía de Práctica Clínica: Neumonía Adquirida en la Comunidad en Pediatría, CENETEC México.',
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 24,
      frequencyLabel: 'cada 24 horas durante 3 días',
      maxDailyDoseMg: 500,
      notes: '500 mg VO una vez al día durante 3 días consecutivos (dosis acumulada 1.5 g).',
      citation: 'Catálogo Institucional de Medicamentos México.',
    },
    presentations: [
      {
        id: 'azi-susp-200',
        name: 'Azitrocin / Zithromax Suspensión 200 mg / 5 ml',
        type: 'suspension',
        concentrationMg: 200,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo:
          'Frasco con polvo para reconstituir a 15 ml o 30 ml con pipeta dosificadora',
      },
      {
        id: 'azi-tab-500',
        name: 'Azitromicina Tabletas 500 mg',
        type: 'tablet',
        concentrationMg: 500,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 3 o 4 tabletas',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: 'caution',
        reason:
          'Asociación epidemiológica con estenosis hipertrófica de píloro en neonatos; valorar riesgo-beneficio estricto en profilaxis de tos ferina.',
        citation: 'CDC Pertussis Prophylaxis Guidance.',
      },
    ],
    clinicalPearls: [
      'Gracias a su acumulación tisular en fagocitos, un esquema de 3 a 5 días mantiene niveles terapéuticos activos durante 7 a 10 días.',
      'Monitorear intervalo QTc en el electrocardiograma en pacientes con cardiopatía arritmogénica.',
      'Excelente biodisponibilidad y mejor tolerancia digestiva que la eritromicina.',
    ],
    officialCitation: 'IDSA Guidelines; COFEPRIS México; CDC Guidelines for Pertussis.',
  },
  {
    id: 'metamizol',
    genericName: 'Metamizol (Dipirona)',
    tradeNames: 'Neo-Melubrina, Conmel, Prodolina, Algi-M-Plus',
    category: 'Analgésico / Antipirético',
    description:
      'Derivado pirazolónico de amplio uso en México con potente acción antipirética, analgésica y espasmolítica visceral.',
    indications: [
      'Fiebre alta refractaria a paracetamol e ibuprofeno',
      'Dolor postoperatorio o cólico visceral moderado a grave',
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 15,
      frequencyHours: 6,
      frequencyLabel: 'cada 6 a 8 horas (máximo 4 tomas al día)',
      maxDailyDoseMg: 2000,
      notes:
        '10 a 20 mg/kg/dosis cada 6-8 horas. En México se reserva para fiebre refractaria que no cede a medidas habituales.',
      citation: 'Cuadro Básico del Sector Salud México (IMSS/ISSSTE/SSA).',
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 8,
      frequencyLabel: 'cada 8 horas (500 mg a 1000 mg cada 6-8 horas)',
      maxDailyDoseMg: 4000,
      notes:
        '500 mg a 1 g cada 6-8h VO o en infusión IV lenta diluida en 100 ml en 20 minutos para prevenir hipotensión severa.',
      citation: 'Farmacopea de los Estados Unidos Mexicanos.',
    },
    presentations: [
      {
        id: 'mtm-jar-250',
        name: 'Neo-Melubrina Jarabe Infantil 250 mg / 5 ml',
        type: 'suspension',
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Frasco con 100 ml con vasito dosificador en México',
      },
      {
        id: 'mtm-gotas-500',
        name: 'Neo-Melubrina Gotas 500 mg / ml',
        type: 'drops',
        concentrationMg: 500,
        volumeMl: 1,
        unitLabel: 'gotas',
        dropRatio: 20,
        mexicoTradeInfo: 'Frasco gotero con 15 ml (aprox 25 mg por gota)',
      },
      {
        id: 'mtm-tab-500',
        name: 'Neo-Melubrina / Metamizol Tabletas 500 mg',
        type: 'tablet',
        concentrationMg: 500,
        unitLabel: 'tabletas',
        mexicoTradeInfo: 'Caja con 10 tabletas',
      },
      {
        id: 'mtm-amp-1000',
        name: 'Metamizol Ampolla 1 g / 2 ml',
        type: 'ampoule',
        concentrationMg: 1000,
        volumeMl: 2,
        unitLabel: 'ml',
        mexicoTradeInfo: 'Ampolleta de 2 ml para uso IV diluido o IM en hospital',
      },
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 3,
        status: 'contraindicated',
        reason: 'Contraindicado en menores de 3 meses o con peso inferior a 5 kg.',
        citation: 'Catálogo Oficial de Medicamentos México.',
      },
    ],
    clinicalPearls: [
      'Alerta hemodinámica: La administración intravenosa directa rápida puede desencadenar vasodilatación severa, hipotensión arterial brusca y choque. Siempre infundir diluido en 15 a 20 minutos.',
      'Riesgo de Agranulocitosis (idiosincrásico): Instruir al paciente para suspender de inmediato si presenta odinofagia ulcerosa, aftas o fiebre inexplicable.',
      'Excelente efecto antiespasmódico en cólico biliar o renoureteral.',
    ],
    officialCitation: 'Consejo de Salubridad General México; PLM México.',
  },
];
