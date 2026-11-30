# Reglas del Proyecto: MediStudy (Clinical & Development Rules)

Este documento establece las directrices clínicas, de interfaz y de ingeniería que deben regir todas las decisiones de desarrollo de la aplicación MediStudy.

---

## 1. Reglas de Seguridad Farmacológica y Dosificación

- **Techo Máximo de Adulto (Adult Cap):**
  En cualquier cálculo pediátrico basado en miligramos por kilogramo ($mg/kg/día$ o $mg/kg/dosis$), la dosis calculada NUNCA debe superar la dosis máxima recomendada para un adulto, sin importar el peso del paciente (protección contra sobredosis en pacientes con obesidad infantil o sobrepeso).
- **Idoneidad por Edad y Alertas Críticas:**
  Todo fármaco debe tener claramente codificada su franja etaria admisible:
  - Neonato (< 28 días)
  - Lactante (1 mes - 12 meses)
  - Niños pequeños / Preescolar (1 - 5 años)
  - Escolar (6 - 11 años)
  - Adolescente (12 - 17 años)
  - Adulto (18 - 64 años)
  - Adulto Mayor (≥ 65 años)
    Cualquier contraindicación (ej. Fluoroquinolonas en niños por riesgo en cartílago de crecimiento, Tetraciclinas por daño al esmalte dental/hueso, Aspirina en infecciones virales infantiles por Síndrome de Reye, Ceftriaxona en neonatos por hiperbilirrubinemia/ceftriaxona-calcio) debe generar una alerta visual de nivel crítico (Badge Rojo) y bloqueo preventivo con advertencia explicativa.
- **Claridad de Unidades:**
  Toda dosis debe especificar claramente sus unidades: $mg$, $mcg$, $g$, $ml$, $gotas$, así como la frecuencia ($cada\ 8\ h$, $cada\ 12\ h$, etc.) y la duración sugerida.
  En formas líquidas (jarabes y suspensiones), se debe mostrar obligatoriamente la conversión a mililitros ($ml$ por toma) según la concentración seleccionada.

---

## 2. Tolerancia a Datos Parciales y Transparencia

- **Flexibilidad en Entrada:**
  El usuario no está obligado a rellenar todos los campos (edad, peso, talla) para obtener información útil.
- **Estimación Inteligente y Transparente:**
  - Si falta el peso pero se dispone de la edad, se aplicarán las fórmulas pediátricas estándar (Nelson / APLS):
    - Lactantes (3 a 12 meses): $\text{Peso (kg)} = (\text{Edad en meses} + 9) / 2$
    - Niños (1 a 5 años): $\text{Peso (kg)} = (\text{Edad en años} + 4) \times 2$
    - Niños (6 a 12 años): $\text{Peso (kg)} = (\text{Edad en años} \times 3) + 7$
    - Adolescente / Adulto: $\text{Peso estándar de referencia} = 65\text{ kg}$
  - **Indicador Obligatorio:** Cuando el cálculo dependa de un peso estimado, la interfaz debe mostrar un distintivo visible: _(Peso estimado: XX kg según edad)_ para que el profesional esté siempre consciente de que no es un peso medido.
- **Cálculo de Superficie Corporal (SC) e IMC:**
  - Si se proporciona talla y peso: $SC\ (m^2) = \sqrt{\frac{\text{Peso (kg)} \times \text{Talla (cm)}}{3600}}$ (Fórmula de Mosteller).

---

## 3. Principios de UX y Adaptabilidad (Móvil & PC)

- **Diseño Mobile-First Ergonómico:**
  - En móviles, la navegación primaria se ubica en la parte inferior de la pantalla (Bottom Tab Bar) para facilitar el uso con el pulgar.
  - Los botones de acción deben tener un tamaño táctil mínimo de $44 \times 44\text{ px}$.
- **Diseño Desktop Expansivo:**
  - En pantallas medianas y grandes (tablets y PCs), la distribución se organiza en columnas cómodas y tableros simultáneos sin desperdicio de espacio.
- **Contraste y Legibilidad Clínica:**
  - Empleo de códigos de colores médicos estándar:
    - Verde: Apto / Seguro / Rango óptimo.
    - Amarillo / Ámbar: Precaución / Ajuste de dosis necesario / Supervisión.
    - Rojo: Contraindicado / Dosis tóxica / Advertencia crítica.
    - Azul / Índigo: Información farmacológica y metodologías diagnósticas.

---

## 4. Arquitectura Local-First y Privacidad

- **Disponibilidad Offline:**
  La aplicación debe funcionar plenamente sin requerir conexión continua a internet.
- **Persistencia de Datos:**
  Las fuentes bibliográficas añadidas por el usuario, notas clínicas, flashcards personalizadas y el historial de progreso deben almacenarse localmente (`localStorage` / `IndexedDB`).
- **Respeto a la Bibliografía Personal:**
  El usuario puede elegir en cualquier momento si desea estudiar complementando la base de datos predefinida o **únicamente** de sus propias fuentes cargadas.
