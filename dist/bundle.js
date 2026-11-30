// src/main.tsx
import React9 from "react";
import ReactDOM from "react-dom/client";

// src/App.tsx
import { useState as useState9, useEffect as useEffect5 } from "react";

// src/components/Navigation.tsx
import {
  UserCheck,
  BookOpen,
  Settings,
  Stethoscope,
  Scale,
  Baby,
  Sun,
  Moon,
  Calculator,
  Search
} from "lucide-react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
var Navigation = ({
  activeTab,
  setActiveTab,
  patient,
  effectiveWeightKg,
  isDarkMode,
  toggleDarkMode,
  onOpenSpotlight
}) => {
  let ageDisplay = "Adulto";
  if (patient.ageValue !== "") {
    if (patient.ageUnit === "days") {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? "d\xEDa" : "d\xEDas"}`;
    } else if (patient.ageUnit === "weeks") {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? "semana" : "semanas"}`;
    } else if (patient.ageUnit === "months") {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? "mes" : "meses"}`;
    } else {
      ageDisplay = `${patient.ageValue} ${patient.ageValue === 1 ? "a\xF1o" : "a\xF1os"}`;
    }
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-b border-slate-200/90 dark:border-slate-800 shadow-xs transition-colors duration-200", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between h-16", children: [
      /* @__PURE__ */ jsxs(
        "div",
        {
          className: "flex items-center space-x-3 cursor-pointer",
          onClick: () => setActiveTab("patient"),
          children: [
            /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-600 via-sky-700 to-teal-600 flex items-center justify-center text-white shadow-md shadow-sky-600/20", children: /* @__PURE__ */ jsx(Stethoscope, { className: "w-5 h-5" }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-1.5", children: [
                /* @__PURE__ */ jsxs("span", { className: "text-xl font-black tracking-tight text-slate-900 dark:text-white", children: [
                  "Estudi",
                  /* @__PURE__ */ jsx("span", { className: "text-sky-500", children: "." })
                ] }),
                /* @__PURE__ */ jsx("span", { className: "px-1.5 py-0.5 text-[9px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full border border-emerald-200 dark:border-emerald-800 uppercase tracking-wider", children: "M\xE9xico & Global" })
              ] }),
              /* @__PURE__ */ jsx("p", { className: "text-[11px] text-slate-400 dark:text-slate-400 hidden sm:block", children: "Dosificaci\xF3n cl\xEDnica, percentiles OMS y cartilla de vacunaci\xF3n" })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "hidden lg:flex items-center space-x-2 bg-slate-50 dark:bg-slate-800/80 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 text-xs", children: [
        /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 animate-pulse" }),
        /* @__PURE__ */ jsx("span", { className: "text-slate-500 dark:text-slate-400 font-medium", children: "Paciente:" }),
        /* @__PURE__ */ jsx("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: ageDisplay }),
        /* @__PURE__ */ jsx("span", { className: "text-slate-300 dark:text-slate-600", children: "\u2022" }),
        /* @__PURE__ */ jsxs("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: [
          effectiveWeightKg,
          " kg"
        ] }),
        patient.isWeightEstimated && /* @__PURE__ */ jsx("span", { className: "text-[10px] bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold border border-amber-200 dark:border-amber-800", children: "Estimado" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center space-x-1.5 sm:space-x-2", children: [
        onOpenSpotlight && /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: onOpenSpotlight,
            title: "Buscador r\xE1pido (Ctrl + K)",
            "aria-label": "Abrir buscador r\xE1pido",
            className: "p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 shadow-2xs cursor-pointer",
            children: [
              /* @__PURE__ */ jsx(Search, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx("span", { className: "hidden xl:inline text-[11px] font-semibold", children: "Buscar" }),
              /* @__PURE__ */ jsx("span", { className: "hidden xl:inline text-[9px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-400", children: "Ctrl+K" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs("nav", { className: "hidden md:flex items-center space-x-1", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("patient"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "patient" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(UserCheck, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Dosis" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("calculators"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "calculators" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(Calculator, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Escalas & L\xEDquidos" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("percentiles"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "percentiles" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(Scale, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Percentiles" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("stages"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "stages" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(Baby, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Etapas" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("study"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "study" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(BookOpen, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Repaso" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setActiveTab("settings"),
              className: `flex items-center space-x-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs font-bold transition-all ${activeTab === "settings" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"}`,
              children: [
                /* @__PURE__ */ jsx(Settings, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx("span", { children: "Fuentes" })
              ]
            }
          )
        ] }),
        toggleDarkMode && /* @__PURE__ */ jsx(
          "button",
          {
            onClick: toggleDarkMode,
            title: isDarkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro",
            "aria-label": "Alternar modo oscuro",
            className: "p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-amber-300 border border-slate-200 dark:border-slate-700 shadow-2xs cursor-pointer",
            children: isDarkMode ? /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Sun, { className: "w-4 h-4 text-amber-400 fill-amber-400/20" }),
              /* @__PURE__ */ jsx("span", { className: "hidden xl:inline text-[11px] font-semibold text-slate-200", children: "Claro" })
            ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx(Moon, { className: "w-4 h-4 text-slate-600" }),
              /* @__PURE__ */ jsx("span", { className: "hidden xl:inline text-[11px] font-semibold text-slate-700", children: "Oscuro" })
            ] })
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("nav", { className: "md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200 dark:border-slate-800 px-1 py-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] shadow-lg transition-colors duration-200", children: /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-6 gap-0.5", children: [
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("patient"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "patient" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              UserCheck,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "patient" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "Dosis" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("calculators"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "calculators" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              Calculator,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "calculators" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "C\xE1lculos" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("percentiles"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "percentiles" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              Scale,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "percentiles" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "Percentil" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("stages"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "stages" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              Baby,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "stages" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "Etapas" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("study"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "study" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              BookOpen,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "study" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "Repaso" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setActiveTab("settings"),
          className: `flex flex-col items-center justify-center py-1.5 px-0.5 rounded-xl transition-all ${activeTab === "settings" ? "text-sky-600 dark:text-sky-400 font-bold bg-sky-50 dark:bg-sky-950/60" : "text-slate-400 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"}`,
          style: { minHeight: "50px" },
          children: [
            /* @__PURE__ */ jsx(
              Settings,
              {
                className: `w-4 h-4 mb-0.5 ${activeTab === "settings" ? "stroke-[2.5]" : "stroke-[1.8]"}`
              }
            ),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] leading-tight truncate max-w-full", children: "Fuentes" })
          ]
        }
      )
    ] }) })
  ] });
};

// src/views/PatientView.tsx
import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  Sparkles,
  Info,
  Pill,
  Activity,
  Scale as Scale2,
  Ruler,
  ChevronDown,
  ChevronUp,
  X,
  ArrowRight,
  BookOpen as BookOpen2,
  Calendar,
  Copy,
  Check,
  FileText,
  SlidersHorizontal
} from "lucide-react";

// src/utils/medicalCalculations.ts
function getAgeInMonths(ageValue, ageUnit) {
  if (ageValue <= 0) return 0;
  switch (ageUnit) {
    case "days":
      return Math.max(0, ageValue / 30.4375);
    case "weeks":
      return Math.max(0, ageValue * 7 / 30.4375);
    case "months":
      return Math.max(0, ageValue);
    case "years":
      return Math.max(0, ageValue * 12);
  }
}
function getAgeInDays(ageValue, ageUnit) {
  if (ageValue <= 0) return 0;
  switch (ageUnit) {
    case "days":
      return Math.max(0, ageValue);
    case "weeks":
      return Math.max(0, ageValue * 7);
    case "months":
      return Math.max(0, ageValue * 30.4375);
    case "years":
      return Math.max(0, ageValue * 365.25);
  }
}
function classifyAgeGroup(ageMonths, ageDays) {
  const days = ageDays ?? ageMonths * 30.4375;
  if (days <= 28) return "neonate";
  if (ageMonths <= 12) return "infant";
  if (ageMonths < 72) return "toddler";
  if (ageMonths < 144) return "child";
  if (ageMonths < 216) return "adolescent";
  if (ageMonths < 780) return "adult";
  return "elderly";
}
function estimateWeightFromAge(ageValue, ageUnit) {
  const ageDays = getAgeInDays(ageValue, ageUnit);
  const ageMonths = getAgeInMonths(ageValue, ageUnit);
  const ageYears = ageMonths / 12;
  if (ageDays <= 28) {
    if (ageDays <= 7) return 3.2;
    return 3.5;
  }
  if (ageMonths <= 12) {
    return Math.round((ageMonths + 9) / 2 * 10) / 10;
  }
  if (ageYears <= 5) {
    return Math.round((ageYears + 4) * 2 * 10) / 10;
  }
  if (ageYears <= 12) {
    return Math.round((ageYears * 3 + 7) * 10) / 10;
  }
  if (ageYears < 18) {
    return 55;
  }
  return 70;
}
function calculateBSA(weightKg, heightCm) {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const bsa = Math.sqrt(weightKg * heightCm / 3600);
  return Math.round(bsa * 100) / 100;
}
function calculateBMI(weightKg, heightCm) {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}
function calculateHaycockBSA(weightKg, heightCm) {
  if (weightKg <= 0 || heightCm <= 0) return null;
  const bsa = 0.024265 * Math.pow(weightKg, 0.5378) * Math.pow(heightCm, 0.3964);
  return Math.round(bsa * 100) / 100;
}
function calculateHollidaySegar(weightKg) {
  const safeWeight = Math.max(0.5, weightKg);
  const first10KgMl = Math.min(safeWeight, 10) * 100;
  const next10KgMl = safeWeight > 10 ? Math.min(safeWeight - 10, 10) * 50 : 0;
  const remainingKgMl = safeWeight > 20 ? (safeWeight - 20) * 20 : 0;
  const rawDailyMl = first10KgMl + next10KgMl + remainingKgMl;
  const dailyFluidMl = Math.round(Math.min(rawDailyMl, 2400));
  const hourlyRateMlPerHr = Math.round(dailyFluidMl / 24 * 10) / 10;
  const microdropsPerMin = Math.round(hourlyRateMlPerHr);
  const normodropsPerMin = Math.round(hourlyRateMlPerHr / 3 * 10) / 10;
  return {
    dailyFluidMl,
    hourlyRateMlPerHr,
    microdropsPerMin,
    normodropsPerMin,
    first10KgMl: Math.round(first10KgMl),
    next10KgMl: Math.round(next10KgMl),
    remainingKgMl: Math.round(remainingKgMl),
    electrolyteRecommendation: safeWeight < 10 ? "Soluci\xF3n Mixta / Glucosada 5% + NaCl 3 mEq/kg/d\xEDa + KCl 2 mEq/kg/d\xEDa (tras verificar uresis)." : "Soluci\xF3n isot\xF3nica balanceada (NaCl 0.9% + Glucosa 5%) + KCl 20 mEq/L seg\xFAn uresis y electrolitos (AAP Maintenance Fluid Guideline).",
    citation: "Holliday MA, Segar WE. Pediatrics 1957; AAP Clinical Practice Guideline: Maintenance Intravenous Fluids in Children (Pediatrics 2018)."
  };
}
function calculateGlucoseInfusionRate(weightKg, dailyFluidMl, dextrosePercent = 10) {
  const safeWeight = Math.max(0.5, weightKg);
  const safeFluid = Math.max(1, dailyFluidMl);
  const safeDextrose = Math.max(0, dextrosePercent);
  const tigRaw = safeFluid * safeDextrose * 10 / (safeWeight * 1440);
  const tigMgKgMin = Math.round(tigRaw * 10) / 10;
  let status = "optimal";
  let interpretation = "Rango basal fisiol\xF3gico \xF3ptimo en neonatos y lactantes (4.0 a 6.0 mg/kg/min hasta 8.0 mg/kg/min).";
  if (tigMgKgMin < 4) {
    status = "low";
    interpretation = "Aporte sub\xF3ptimo (< 4 mg/kg/min): Riesgo de hipoglucemia en reci\xE9n nacidos o lactantes en ayuno.";
  } else if (tigMgKgMin > 8) {
    status = "high";
    interpretation = "Aporte elevado (> 8 mg/kg/min): Vigilar hiperglucemia, glucosuria y diuresis osm\xF3tica; evaluar concentraci\xF3n m\xE1xima perif\xE9rica (\u2264 12.5%).";
  }
  return {
    tigMgKgMin,
    status,
    interpretation,
    citation: "GPC CENETEC SSA-442-11 / Manual de Neonatolog\xEDa Cloherty y Eichenwald."
  };
}
function calculateSchwartzEGFR(heightCm, serumCreatinineMgDl, ageMonths) {
  const safeHeight = Math.max(30, heightCm);
  const safeCr = Math.max(0.1, serumCreatinineMgDl);
  const kFactorUsed = ageMonths < 12 ? 0.45 : 0.413;
  const egfr = Math.round(kFactorUsed * safeHeight / safeCr * 10) / 10;
  let stage = "normal";
  let interpretation = "Funci\xF3n renal conservada (TFGe \u2265 90 ml/min/1.73m\xB2). No requiere ajuste por filtraci\xF3n glomerular.";
  let requiresRenalAdjustment = false;
  if (egfr < 30) {
    stage = "severe";
    interpretation = "Disminuci\xF3n severa (< 30 ml/min/1.73m\xB2): Ajuste obligatorio de intervalo o dosis y evitar nefrot\xF3xicos (AINEs, aminogluc\xF3sidos sin niveles).";
    requiresRenalAdjustment = true;
  } else if (egfr < 60) {
    stage = "moderate";
    interpretation = "Disminuci\xF3n moderada (30\u201359 ml/min/1.73m\xB2): Ajustar f\xE1rmacos de eliminaci\xF3n renal (betalact\xE1micos, vancomicina, aciclovir).";
    requiresRenalAdjustment = true;
  } else if (egfr < 90) {
    stage = "mild";
    interpretation = "Reducci\xF3n leve (60\u201389 ml/min/1.73m\xB2): Correlacionar con hidrataci\xF3n cl\xEDnica y masa muscular.";
    requiresRenalAdjustment = false;
  }
  return {
    egfrMlMin173m2: egfr,
    kFactorUsed,
    stage,
    interpretation,
    requiresRenalAdjustment,
    citation: "Schwartz GJ et al. J Am Soc Nephrol 2009; KDIGO Pediatric CKD Evaluation Guideline."
  };
}
var WHO_WEIGHT_FOR_AGE = [
  { ageMonths: 0, p3: 2.5, p15: 2.9, p50: 3.3, p85: 3.9, p97: 4.4 },
  { ageMonths: 1, p3: 3.4, p15: 3.9, p50: 4.5, p85: 5.1, p97: 5.8 },
  { ageMonths: 2, p3: 4.3, p15: 4.9, p50: 5.6, p85: 6.3, p97: 7.1 },
  { ageMonths: 3, p3: 5, p15: 5.7, p50: 6.4, p85: 7.2, p97: 8 },
  { ageMonths: 6, p3: 6.4, p15: 7.1, p50: 7.9, p85: 8.8, p97: 9.8 },
  { ageMonths: 9, p3: 7.2, p15: 8, p50: 8.9, p85: 9.9, p97: 11 },
  { ageMonths: 12, p3: 7.8, p15: 8.6, p50: 9.6, p85: 10.8, p97: 12 },
  { ageMonths: 18, p3: 8.8, p15: 9.8, p50: 10.9, p85: 12.2, p97: 13.7 },
  { ageMonths: 24, p3: 9.7, p15: 10.8, p50: 12.2, p85: 13.6, p97: 15.3 },
  { ageMonths: 36, p3: 11.3, p15: 12.7, p50: 14.3, p85: 16.2, p97: 18.3 },
  { ageMonths: 48, p3: 12.7, p15: 14.4, p50: 16.3, p85: 18.6, p97: 21.2 },
  { ageMonths: 60, p3: 14.1, p15: 16.1, p50: 18.3, p85: 21, p97: 24.2 },
  { ageMonths: 72, p3: 15.9, p15: 18, p50: 20.5, p85: 23.8, p97: 27.8 },
  { ageMonths: 84, p3: 17.7, p15: 20.2, p50: 23.1, p85: 27.1, p97: 32.1 },
  { ageMonths: 96, p3: 19.5, p15: 22.4, p50: 25.6, p85: 30.7, p97: 37 },
  { ageMonths: 108, p3: 21.6, p15: 25, p50: 28.6, p85: 34.9, p97: 42.6 },
  { ageMonths: 120, p3: 23.8, p15: 27.8, p50: 32, p85: 39.5, p97: 48.8 }
];
var WHO_HEIGHT_FOR_AGE = [
  { ageMonths: 0, p3: 46.1, p15: 48, p50: 49.9, p85: 51.8, p97: 53.7 },
  { ageMonths: 3, p3: 57.3, p15: 59.3, p50: 61.4, p85: 63.5, p97: 65.5 },
  { ageMonths: 6, p3: 63.3, p15: 65.5, p50: 67.6, p85: 69.8, p97: 71.9 },
  { ageMonths: 12, p3: 71, p15: 73.4, p50: 75.7, p85: 78.1, p97: 80.5 },
  { ageMonths: 24, p3: 81.7, p15: 84.8, p50: 87.8, p85: 90.9, p97: 93.9 },
  { ageMonths: 36, p3: 89.9, p15: 93.2, p50: 96.1, p85: 99.5, p97: 103.1 },
  { ageMonths: 48, p3: 96.7, p15: 100.3, p50: 103.3, p85: 107, p97: 111.3 },
  { ageMonths: 60, p3: 103.1, p15: 106.7, p50: 110, p85: 114.2, p97: 118.9 },
  { ageMonths: 72, p3: 108.9, p15: 112.8, p50: 116, p85: 120.7, p97: 125.8 },
  { ageMonths: 84, p3: 114.3, p15: 118.6, p50: 122, p85: 127.1, p97: 132.6 },
  { ageMonths: 96, p3: 119.4, p15: 124, p50: 128, p85: 133.3, p97: 139.1 },
  { ageMonths: 108, p3: 124.3, p15: 129.2, p50: 133.5, p85: 139.2, p97: 145.4 },
  { ageMonths: 120, p3: 129, p15: 134.2, p50: 138.5, p85: 144.8, p97: 151.4 }
];
var WHO_BMI_FOR_AGE = [
  { ageMonths: 24, p3: 14.1, p15: 14.8, p50: 16, p85: 17.4, p97: 18.8 },
  { ageMonths: 36, p3: 13.7, p15: 14.4, p50: 15.6, p85: 16.9, p97: 18.3 },
  { ageMonths: 48, p3: 13.5, p15: 14.2, p50: 15.3, p85: 16.7, p97: 18.1 },
  { ageMonths: 60, p3: 13.4, p15: 14.1, p50: 15.2, p85: 16.8, p97: 18.3 },
  { ageMonths: 72, p3: 13.3, p15: 14.2, p50: 15.3, p85: 17.3, p97: 19.2 },
  { ageMonths: 84, p3: 13.4, p15: 14.3, p50: 15.5, p85: 18, p97: 20.3 },
  { ageMonths: 96, p3: 13.5, p15: 14.5, p50: 15.8, p85: 18.8, p97: 21.6 },
  { ageMonths: 108, p3: 13.7, p15: 14.8, p50: 16.2, p85: 19.6, p97: 22.9 },
  { ageMonths: 120, p3: 14, p15: 15.1, p50: 16.6, p85: 20.5, p97: 24.2 }
];
function evaluatePercentile(metric, value, ageMonths) {
  let table;
  if (metric === "weight") table = WHO_WEIGHT_FOR_AGE;
  else if (metric === "height") table = WHO_HEIGHT_FOR_AGE;
  else table = WHO_BMI_FOR_AGE;
  const clampedAge = Math.max(
    table[0].ageMonths,
    Math.min(ageMonths, table[table.length - 1].ageMonths)
  );
  let pt = table[0];
  for (let i = 0; i < table.length - 1; i++) {
    if (clampedAge >= table[i].ageMonths && clampedAge <= table[i + 1].ageMonths) {
      const factor = (clampedAge - table[i].ageMonths) / (table[i + 1].ageMonths - table[i].ageMonths);
      pt = {
        ageMonths: clampedAge,
        p3: table[i].p3 + factor * (table[i + 1].p3 - table[i].p3),
        p15: table[i].p15 + factor * (table[i + 1].p15 - table[i].p15),
        p50: table[i].p50 + factor * (table[i + 1].p50 - table[i].p50),
        p85: table[i].p85 + factor * (table[i + 1].p85 - table[i].p85),
        p97: table[i].p97 + factor * (table[i + 1].p97 - table[i].p97)
      };
      break;
    }
  }
  let percentile;
  let bracketLabel;
  let interpretation;
  if (value < pt.p3) {
    percentile = 2;
    bracketLabel = "< P3 (Muy bajo)";
    interpretation = metric === "weight" ? "Bajo peso severo / Riesgo de desnutrici\xF3n" : metric === "height" ? "Talla baja patol\xF3gica" : "Bajo peso severo";
  } else if (value < pt.p15) {
    percentile = 8;
    bracketLabel = "P3 - P15 (Bajo)";
    interpretation = metric === "weight" ? "Riesgo de bajo peso / desnutrici\xF3n leve" : "Talla en rango l\xEDmite bajo";
  } else if (value <= pt.p85) {
    percentile = Math.round(15 + (value - pt.p15) / (pt.p85 - pt.p15) * 70);
    bracketLabel = "P15 - P85 (Normal / Eutr\xF3fico)";
    interpretation = "Par\xE1metro \xF3ptimo dentro de la normalidad esperada.";
  } else if (value <= pt.p97) {
    percentile = Math.round(85 + (value - pt.p85) / (pt.p97 - pt.p85) * 12);
    bracketLabel = "P85 - P97 (Elevado / Sobrepeso)";
    interpretation = metric === "weight" ? "Sobrepeso / Peso elevado para la edad" : metric === "bmi" ? "Sobrepeso infantil" : "Talla alta";
  } else {
    percentile = 98;
    bracketLabel = "> P97 (Muy elevado / Obesidad)";
    interpretation = metric === "weight" ? "Obesidad infantil / Peso muy elevado" : metric === "bmi" ? "Obesidad franca" : "Talla muy alta";
  }
  const citation = "OMS: Patrones de Crecimiento Infantil (WHO Child Growth Standards) / NOM-008-SSA3-2017: Tratamiento integral del sobrepeso y obesidad en pediatr\xEDa.";
  return {
    percentile,
    bracketLabel,
    interpretation,
    citation
  };
}
function evaluateAgeSuitability(drug, ageMonths, ageDays) {
  const ageYears = Math.round(ageMonths / 12 * 10) / 10;
  for (const restriction of drug.ageRestrictions) {
    const minM = restriction.minAgeMonths ?? 0;
    const maxM = restriction.maxAgeMonths ?? 9999;
    const isInRange = minM === 0 && maxM <= 1 ? ageDays <= 28 || ageMonths <= 1 : ageMonths >= minM && ageMonths <= maxM;
    if (isInRange) {
      if (restriction.status === "contraindicated") {
        return {
          status: "contraindicated",
          title: "Contraindicado para esta edad",
          reason: restriction.reason,
          citation: restriction.citation || drug.officialCitation
        };
      }
      if (restriction.status === "caution") {
        return {
          status: "caution",
          title: "Uso con precauci\xF3n / Ajuste necesario",
          reason: restriction.reason,
          citation: restriction.citation || drug.officialCitation
        };
      }
    }
  }
  if (ageYears < 18) {
    return {
      status: "suitable",
      title: "Apto en pediatr\xEDa seg\xFAn indicaci\xF3n y peso",
      reason: `Dosificaci\xF3n pedi\xE1trica calculada para ${ageDays <= 28 ? `${ageDays} d\xEDas` : ageYears >= 1 ? `${ageYears} a\xF1os` : `${Math.round(ageMonths)} meses`}.`,
      citation: drug.officialCitation
    };
  }
  return {
    status: "suitable",
    title: "Apto para adulto",
    reason: "Dosis est\xE1ndar de adulto aplicable seg\xFAn cuadro b\xE1sico de medicamentos.",
    citation: drug.officialCitation
  };
}
function calculateDosage(drug, ageValue, ageUnit, weightKg, heightCm, selectedPresentation, treatmentDays = 7) {
  const safeDays = Math.max(1, Math.min(30, treatmentDays || 7));
  const hasAge = typeof ageValue === "number" && ageValue >= 0;
  const hasWeight = typeof weightKg === "number" && weightKg > 0;
  const hasHeight = typeof heightCm === "number" && heightCm > 0;
  const ageMonths = hasAge ? getAgeInMonths(ageValue, ageUnit) : 360;
  const ageDays = hasAge ? getAgeInDays(ageValue, ageUnit) : 10950;
  const ageYears = ageMonths / 12;
  const ageGroup = classifyAgeGroup(ageMonths, ageDays);
  let effectiveWeight;
  let isWeightEstimated = false;
  if (hasWeight) {
    effectiveWeight = weightKg;
  } else if (hasAge) {
    effectiveWeight = estimateWeightFromAge(ageValue, ageUnit);
    isWeightEstimated = true;
  } else {
    effectiveWeight = 70;
    isWeightEstimated = true;
  }
  const bsaM2 = hasHeight ? calculateBSA(effectiveWeight, heightCm) : null;
  const bmi = hasHeight ? calculateBMI(effectiveWeight, heightCm) : null;
  const ageSuitability = evaluateAgeSuitability(drug, ageMonths, ageDays);
  let dosePerAdminMg = 0;
  let totalDailyDoseMg = 0;
  let isAdultCapApplied = false;
  let frequencyHours;
  let frequencyLabel;
  const isPediatric = ageYears < 15;
  if (isPediatric && drug.pediatric) {
    frequencyHours = drug.pediatric.frequencyHours;
    frequencyLabel = drug.pediatric.frequencyLabel;
    const dosesPerDay2 = Math.max(1, Math.round(24 / frequencyHours));
    if (drug.pediatric.recommendedMgPerKgPerDose) {
      const rawDosePerAdmin = effectiveWeight * drug.pediatric.recommendedMgPerKgPerDose;
      const rawDailyDose = rawDosePerAdmin * dosesPerDay2;
      const maxAdminAdult = drug.adult.standardDoseMg;
      const maxDailyAdult = drug.adult.maxDailyDoseMg;
      if (rawDosePerAdmin > maxAdminAdult || rawDailyDose > maxDailyAdult) {
        dosePerAdminMg = Math.min(rawDosePerAdmin, maxAdminAdult);
        totalDailyDoseMg = Math.min(rawDailyDose, maxDailyAdult);
        isAdultCapApplied = true;
      } else {
        dosePerAdminMg = rawDosePerAdmin;
        totalDailyDoseMg = rawDailyDose;
      }
    } else if (drug.pediatric.recommendedMgPerKgPerDay) {
      const rawDailyDose = effectiveWeight * drug.pediatric.recommendedMgPerKgPerDay;
      const rawDosePerAdmin = rawDailyDose / dosesPerDay2;
      const maxDailyAdult = drug.adult.maxDailyDoseMg;
      const maxAdminAdult = drug.adult.standardDoseMg;
      if (rawDailyDose > maxDailyAdult || rawDosePerAdmin > maxAdminAdult) {
        totalDailyDoseMg = maxDailyAdult;
        dosePerAdminMg = Math.round(maxDailyAdult / dosesPerDay2 * 10) / 10;
        isAdultCapApplied = true;
      } else {
        totalDailyDoseMg = rawDailyDose;
        dosePerAdminMg = rawDosePerAdmin;
      }
    }
  } else {
    frequencyHours = drug.adult.frequencyHours;
    frequencyLabel = drug.adult.frequencyLabel;
    dosePerAdminMg = drug.adult.standardDoseMg;
    totalDailyDoseMg = Math.min(
      drug.adult.standardDoseMg * (24 / frequencyHours),
      drug.adult.maxDailyDoseMg
    );
  }
  dosePerAdminMg = Math.round(dosePerAdminMg * 10) / 10;
  totalDailyDoseMg = Math.round(totalDailyDoseMg * 10) / 10;
  let liquidVolumePerAdministration = void 0;
  let prescriptionSummary = void 0;
  const dosesPerDay = Math.max(1, Math.round(24 / Math.max(1, frequencyHours)));
  const freqShort = `cada ${frequencyHours} h`;
  const presentationToUse = selectedPresentation || drug.presentations[0];
  if (presentationToUse) {
    if (presentationToUse.type === "suspension" || presentationToUse.type === "drops") {
      const volMl = presentationToUse.volumeMl || 5;
      const mgConcentration = presentationToUse.concentrationMg;
      const calculatedMl = dosePerAdminMg * volMl / mgConcentration;
      const roundedMl = Math.round(calculatedMl * 10) / 10;
      if (presentationToUse.type === "drops" && presentationToUse.dropRatio) {
        const totalDrops = Math.round(calculatedMl * presentationToUse.dropRatio);
        liquidVolumePerAdministration = {
          presentationName: presentationToUse.name,
          volumeAmount: totalDrops,
          unit: "gotas"
        };
        const totalMlForCourse = Math.round(roundedMl * dosesPerDay * safeDays * 10) / 10;
        const bottleSize = presentationToUse.bottleSizeMl || 30;
        const bottlesNeeded = Math.max(1, Math.ceil(totalMlForCourse / bottleSize));
        prescriptionSummary = {
          exactInstruction: `${presentationToUse.name}: Administrar ${totalDrops} gotas (${roundedMl} ml) v\xEDa oral ${freqShort} por ${safeDays} ${safeDays === 1 ? "d\xEDa" : "d\xEDas"}.`,
          durationDays: safeDays,
          dosesPerDay,
          totalVolumeOrUnits: totalMlForCourse,
          unit: "ml totales",
          packagingRecommendation: `Surtir ${bottlesNeeded} ${bottlesNeeded === 1 ? "frasco gotero" : "frascos gotero"} de ${bottleSize} ml.`,
          practicalMeasureTip: `Equivalente a ${roundedMl} ml por toma usando la pipeta o gotero calibrado incluido.`
        };
      } else {
        liquidVolumePerAdministration = {
          presentationName: presentationToUse.name,
          volumeAmount: roundedMl,
          unit: "ml"
        };
        const totalMlForCourse = Math.round(roundedMl * dosesPerDay * safeDays * 10) / 10;
        const bottleSize = presentationToUse.bottleSizeMl || (totalMlForCourse <= 60 ? 60 : totalMlForCourse <= 75 ? 75 : 100);
        const bottlesNeeded = Math.max(1, Math.ceil(totalMlForCourse / bottleSize));
        prescriptionSummary = {
          exactInstruction: `${presentationToUse.name}: Administrar ${roundedMl} ml v\xEDa oral ${freqShort} por ${safeDays} ${safeDays === 1 ? "d\xEDa" : "d\xEDas"}.`,
          durationDays: safeDays,
          dosesPerDay,
          totalVolumeOrUnits: totalMlForCourse,
          unit: "ml totales",
          packagingRecommendation: `Surtir ${bottlesNeeded} ${bottlesNeeded === 1 ? "frasco" : "frascos"} de ${bottleSize} ml (${totalMlForCourse} ml requeridos).`,
          practicalMeasureTip: roundedMl === 5 ? "Medida exacta de 5 ml (usar jeringa dosificadora oral; evitar cucharas caseras)." : "Medir con jeringa dosificadora graduada en ml para evitar subdosificaci\xF3n o sobredosis."
        };
      }
    } else if (presentationToUse.type === "tablet") {
      const tablets = Math.round(dosePerAdminMg / presentationToUse.concentrationMg * 10) / 10;
      const unitWord = tablets === 1 ? "comprimido" : "comprimidos";
      liquidVolumePerAdministration = {
        presentationName: presentationToUse.name,
        volumeAmount: tablets,
        unit: unitWord
      };
      const totalUnits = Math.ceil(tablets * dosesPerDay * safeDays);
      const boxSize = presentationToUse.unitsPerBox || 10;
      const boxesNeeded = Math.max(1, Math.ceil(totalUnits / boxSize));
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Tomar ${tablets} ${unitWord} v\xEDa oral ${freqShort} por ${safeDays} ${safeDays === 1 ? "d\xEDa" : "d\xEDas"}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: totalUnits,
        unit: unitWord,
        packagingRecommendation: `Surtir ${boxesNeeded} ${boxesNeeded === 1 ? "caja" : "cajas"} de ${boxSize} unidades (${totalUnits} piezas requeridas).`,
        practicalMeasureTip: tablets < 1 ? "Fracci\xF3n de tableta dif\xEDcil de partir con exactitud; considerar suspensi\xF3n oral pedi\xE1trica si est\xE1 disponible." : "Administrar con un vaso lleno de agua."
      };
    } else if (presentationToUse.type === "ampoule") {
      const ampCount = Math.round(dosePerAdminMg / presentationToUse.concentrationMg * 10) / 10;
      const volMl = presentationToUse.volumeMl ? Math.round(
        dosePerAdminMg * presentationToUse.volumeMl / presentationToUse.concentrationMg * 10
      ) / 10 : void 0;
      liquidVolumePerAdministration = {
        presentationName: presentationToUse.name,
        volumeAmount: volMl ?? ampCount,
        unit: volMl ? "ml (IV/IM)" : "\xE1mpula(s)"
      };
      const totalVials = Math.ceil(ampCount * dosesPerDay * safeDays);
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Administrar ${dosePerAdminMg} mg${volMl ? ` (${volMl} ml)` : ""} IV/IM ${freqShort} por ${safeDays} ${safeDays === 1 ? "d\xEDa" : "d\xEDas"}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: totalVials,
        unit: "\xE1mpulas/frascos",
        packagingRecommendation: `Requiere aprox. ${totalVials} ${totalVials === 1 ? "\xE1mpula" : "\xE1mpulas"} para el esquema completo.`,
        practicalMeasureTip: "Verificar diluci\xF3n m\xE1xima permitida y tiempo de infusi\xF3n seg\xFAn v\xEDa perif\xE9rica o central."
      };
    } else if (presentationToUse.type === "inhaler") {
      prescriptionSummary = {
        exactInstruction: `${presentationToUse.name}: Administrar seg\xFAn dosis inhalada calculada ${freqShort}.`,
        durationDays: safeDays,
        dosesPerDay,
        totalVolumeOrUnits: 1,
        unit: "inhalador",
        packagingRecommendation: "1 dispositivo inhalador (usar con espaciador / aeroc\xE1mara en pediatr\xEDa).",
        practicalMeasureTip: "Agitar antes de usar; en ni\xF1os menores de 6 a\xF1os usar aeroc\xE1mara con mascarilla facial."
      };
    }
  }
  let percentiles = void 0;
  if (ageYears <= 10) {
    const wEval = evaluatePercentile("weight", effectiveWeight, ageMonths);
    const hEval = hasHeight ? evaluatePercentile("height", heightCm, ageMonths) : void 0;
    const bmiEval = bmi ? evaluatePercentile("bmi", bmi, ageMonths) : void 0;
    percentiles = {
      weightPercentile: wEval.percentile,
      weightBracket: wEval.bracketLabel,
      heightPercentile: hEval?.percentile,
      heightBracket: hEval?.bracketLabel,
      bmiPercentile: bmiEval?.percentile,
      bmiBracket: bmiEval?.bracketLabel,
      citation: wEval.citation
    };
  }
  return {
    ageGroup,
    ageInMonths: Math.round(ageMonths * 10) / 10,
    ageInDays: Math.round(ageDays),
    effectiveWeightKg: Math.round(effectiveWeight * 10) / 10,
    isWeightEstimated,
    bsaM2,
    bmi,
    dosePerAdministrationMg: dosePerAdminMg,
    totalDailyDoseMg,
    isAdultCapApplied,
    frequencyHours,
    frequencyLabel,
    ageSuitability,
    liquidVolumePerAdministration,
    prescriptionSummary,
    percentiles
  };
}

// src/views/PatientView.tsx
import { Fragment as Fragment2, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
var DRUG_CATEGORIES = [
  "Todos",
  "Antibi\xF3tico",
  "Analg\xE9sico / Antipir\xE9tico",
  "Antiinflamatorio",
  "Respiratorio",
  "Antihistam\xEDnico",
  "Antiem\xE9tico / Gastro",
  "Corticosteroide",
  "Urgencias"
];
var PatientView = ({
  patient,
  updatePatient,
  drugs,
  diagnostics,
  onNavigateToStudy,
  onNavigateToPercentiles,
  viewDensity = "compact",
  onToggleDensity
}) => {
  const [selectedPresentationId, setSelectedPresentationId] = useState("");
  const [drugSearch, setDrugSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [copiedPrescription, setCopiedPrescription] = useState(false);
  const [showPearls, setShowPearls] = useState(viewDensity === "detailed");
  const [showDiagnosticMethodology, setShowDiagnosticMethodology] = useState(
    viewDensity === "detailed"
  );
  React.useEffect(() => {
    setShowPearls(viewDensity === "detailed");
    setShowDiagnosticMethodology(viewDensity === "detailed");
  }, [viewDensity]);
  const treatmentDays = patient.treatmentDays || 7;
  const currentDiagnosis = diagnostics.find((d) => d.id === patient.selectedDiagnosisId);
  const currentDrug = drugs.find((d) => d.id === patient.selectedDrugId) || drugs[0];
  const activePresentation = currentDrug.presentations.find((p) => p.id === selectedPresentationId) || currentDrug.presentations[0];
  const calc = calculateDosage(
    currentDrug,
    patient.ageValue,
    patient.ageUnit,
    patient.weightKg,
    patient.heightCm,
    activePresentation,
    treatmentDays
  );
  const filteredDrugs = drugs.filter((d) => {
    const matchesCategory = selectedCategory === "Todos" || d.category === selectedCategory;
    const q = drugSearch.toLowerCase();
    const matchesQuery = !q || d.genericName.toLowerCase().includes(q) || d.tradeNames.toLowerCase().includes(q) || d.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });
  const handleCopyPrescription = async () => {
    if (!calc.prescriptionSummary) return;
    const textToCopy = `${calc.prescriptionSummary.exactInstruction}
${calc.prescriptionSummary.packagingRecommendation}
Indicaciones: ${calc.prescriptionSummary.practicalMeasureTip}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedPrescription(true);
      setTimeout(() => setCopiedPrescription(false), 2200);
    } catch {
      setCopiedPrescription(true);
      setTimeout(() => setCopiedPrescription(false), 2200);
    }
  };
  const applyPreset = (ageVal, unit, weight, height) => {
    updatePatient({
      ageValue: ageVal,
      ageUnit: unit,
      weightKg: weight,
      heightCm: height,
      isWeightEstimated: weight === ""
    });
  };
  const handleDiagnosisSelect = (diagId) => {
    if (diagId === "") {
      updatePatient({ selectedDiagnosisId: "" });
      return;
    }
    const diag = diagnostics.find((d) => d.id === diagId);
    if (diag && diag.firstLineDrugs.length > 0) {
      updatePatient({
        selectedDiagnosisId: diagId,
        selectedDrugId: diag.firstLineDrugs[0]
      });
      setSelectedPresentationId("");
    } else {
      updatePatient({ selectedDiagnosisId: diagId });
    }
  };
  const suitabilityBadge = () => {
    switch (calc.ageSuitability.status) {
      case "suitable":
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 border-emerald-200/80 dark:border-emerald-800/80",
          icon: /* @__PURE__ */ jsx2(CheckCircle2, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" }),
          title: "APTO PARA LA EDAD DEL PACIENTE",
          textColor: "text-emerald-800 dark:text-emerald-200"
        };
      case "caution":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border-amber-200/80 dark:border-amber-800/80",
          icon: /* @__PURE__ */ jsx2(AlertTriangle, { className: "w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" }),
          title: "PRECAUCI\xD3N / AJUSTE O SUPERVISI\xD3N",
          textColor: "text-amber-800 dark:text-amber-200"
        };
      case "contraindicated":
        return {
          bg: "bg-rose-50 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200 border-rose-200/80 dark:border-rose-800/80",
          icon: /* @__PURE__ */ jsx2(XCircle, { className: "w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" }),
          title: "CONTRAINDICADO EN ESTA EDAD",
          textColor: "text-rose-800 dark:text-rose-200"
        };
    }
  };
  const badge = suitabilityBadge();
  return /* @__PURE__ */ jsxs2("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28 md:pb-12 font-sans antialiased transition-colors", children: [
    /* @__PURE__ */ jsxs2("div", { className: "bg-white/80 dark:bg-slate-900/80 backdrop-blur rounded-2xl p-3 sm:p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col gap-3 transition-colors", children: [
      /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxs2("div", { className: "flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-300", children: [
          /* @__PURE__ */ jsx2(Sparkles, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
          /* @__PURE__ */ jsx2("span", { children: "Atajos Cl\xEDnicos de Edad:" })
        ] }),
        onToggleDensity && /* @__PURE__ */ jsxs2(
          "button",
          {
            onClick: onToggleDensity,
            className: "flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ jsx2(SlidersHorizontal, { className: "w-3.5 h-3.5 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx2("span", { children: viewDensity === "compact" ? "Vista: R\xE1pida (Despejada)" : "Vista: Detallada (Estudio)" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs2("div", { className: "flex flex-wrap gap-1.5", children: [
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(15, "days", 3.4, 50),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Neonato (15 d - 3.4 kg)"
          }
        ),
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(6, "weeks", 4.5, 55),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Lactante (6 sem)"
          }
        ),
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(6, "months", "", 67),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Lactante (6 m)"
          }
        ),
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(3, "years", "", 95),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Preescolar (3 a)"
          }
        ),
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(8, "years", 26, 128),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Escolar (8 a - 26 kg)"
          }
        ),
        /* @__PURE__ */ jsx2(
          "button",
          {
            onClick: () => applyPreset(14, "years", 72, 162),
            className: "px-3 py-1.5 text-xs font-medium rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 hover:text-sky-700 dark:hover:text-sky-300 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 transition-all cursor-pointer min-h-[36px]",
            children: "Adolescente (14 a - 72 kg)"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs2("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start", children: [
      /* @__PURE__ */ jsxs2("div", { className: "lg:col-span-5 space-y-6", children: [
        /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors", children: [
          /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3", children: [
            /* @__PURE__ */ jsxs2("h2", { className: "text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center space-x-2", children: [
              /* @__PURE__ */ jsx2(Activity, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx2("span", { children: "Perfil del Paciente" })
            ] }),
            /* @__PURE__ */ jsx2("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-slate-700", children: "D\xEDas, Semanas, Meses o A\xF1os" })
          ] }),
          /* @__PURE__ */ jsxs2("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs2("div", { children: [
              /* @__PURE__ */ jsxs2("label", { className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1", children: [
                /* @__PURE__ */ jsx2(Calendar, { className: "w-3.5 h-3.5 text-slate-400" }),
                /* @__PURE__ */ jsx2("span", { children: "Edad del Paciente" })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "flex rounded-xl shadow-xs", children: [
                /* @__PURE__ */ jsx2(
                  "input",
                  {
                    type: "number",
                    min: "0",
                    step: "0.5",
                    value: patient.ageValue,
                    onChange: (e) => {
                      const val = e.target.value === "" ? "" : Math.max(0, parseFloat(e.target.value));
                      updatePatient({ ageValue: val });
                    },
                    placeholder: "Ej. 15",
                    className: "w-full px-3.5 py-2.5 text-sm rounded-l-xl border border-r-0 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  }
                ),
                /* @__PURE__ */ jsxs2(
                  "select",
                  {
                    value: patient.ageUnit,
                    onChange: (e) => updatePatient({
                      ageUnit: e.target.value
                    }),
                    className: "px-2.5 py-2.5 text-xs font-bold bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-r-xl text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer",
                    children: [
                      /* @__PURE__ */ jsx2("option", { value: "days", children: "D\xEDas" }),
                      /* @__PURE__ */ jsx2("option", { value: "weeks", children: "Semanas" }),
                      /* @__PURE__ */ jsx2("option", { value: "months", children: "Meses" }),
                      /* @__PURE__ */ jsx2("option", { value: "years", children: "A\xF1os" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("div", { children: [
              /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between mb-1.5", children: [
                /* @__PURE__ */ jsxs2("label", { className: "text-xs font-medium text-slate-600 dark:text-slate-400 flex items-center space-x-1", children: [
                  /* @__PURE__ */ jsx2(Scale2, { className: "w-3.5 h-3.5 text-slate-400" }),
                  /* @__PURE__ */ jsx2("span", { children: "Peso (kg)" })
                ] }),
                calc.isWeightEstimated && /* @__PURE__ */ jsx2("span", { className: "text-[10px] text-amber-700 dark:text-amber-300 font-medium bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800", children: "Auto-estimado" })
              ] }),
              /* @__PURE__ */ jsx2(
                "input",
                {
                  type: "number",
                  min: "0",
                  step: "0.1",
                  value: patient.weightKg,
                  onChange: (e) => {
                    const val = e.target.value === "" ? "" : Math.max(0, parseFloat(e.target.value));
                    updatePatient({ weightKg: val, isWeightEstimated: val === "" });
                  },
                  placeholder: `Est: ${calc.effectiveWeightKg} kg`,
                  className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs2("div", { children: [
              /* @__PURE__ */ jsxs2("label", { className: "block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1", children: [
                /* @__PURE__ */ jsx2(Ruler, { className: "w-3.5 h-3.5 text-slate-400" }),
                /* @__PURE__ */ jsx2("span", { children: "Talla / Longitud (cm)" })
              ] }),
              /* @__PURE__ */ jsx2(
                "input",
                {
                  type: "number",
                  min: "0",
                  step: "0.5",
                  value: patient.heightCm,
                  onChange: (e) => {
                    const val = e.target.value === "" ? "" : Math.max(0, parseFloat(e.target.value));
                    updatePatient({ heightCm: val });
                  },
                  placeholder: "Ej. 95 cm",
                  className: "w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs2("div", { className: "bg-slate-50/80 dark:bg-slate-800/80 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700 flex flex-col justify-center text-xs", children: [
              /* @__PURE__ */ jsxs2("div", { className: "flex justify-between items-center text-slate-600 dark:text-slate-400", children: [
                /* @__PURE__ */ jsx2("span", { className: "font-medium", children: "Sup. Corporal:" }),
                /* @__PURE__ */ jsx2("span", { className: "font-bold text-slate-800 dark:text-slate-200", children: calc.bsaM2 ? `${calc.bsaM2} m\xB2` : "---" })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "flex justify-between items-center text-slate-600 dark:text-slate-400 mt-1", children: [
                /* @__PURE__ */ jsx2("span", { className: "font-medium", children: "IMC:" }),
                /* @__PURE__ */ jsx2("span", { className: "font-bold text-slate-800 dark:text-slate-200", children: calc.bmi ? `${calc.bmi} kg/m\xB2` : "---" })
              ] })
            ] })
          ] }),
          calc.isWeightEstimated && /* @__PURE__ */ jsxs2("div", { className: "flex items-start space-x-2.5 p-3 rounded-2xl bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/60 text-amber-900 dark:text-amber-200 text-xs leading-relaxed", children: [
            /* @__PURE__ */ jsx2(Info, { className: "w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxs2("p", { children: [
              /* @__PURE__ */ jsx2("strong", { className: "font-semibold", children: "Peso estimado autom\xE1ticamente:" }),
              " ",
              calc.effectiveWeightKg,
              " kg (f\xF3rmula pedi\xE1trica de Nelson/APLS adaptada a edad mexicana)."
            ] })
          ] }),
          calc.percentiles && /* @__PURE__ */ jsxs2("div", { className: "pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs2("div", { className: "text-xs", children: [
              /* @__PURE__ */ jsx2("span", { className: "text-slate-500 dark:text-slate-400", children: "Percentil OMS: " }),
              /* @__PURE__ */ jsxs2("strong", { className: "text-sky-900 dark:text-sky-300", children: [
                "P",
                calc.percentiles.weightPercentile
              ] }),
              /* @__PURE__ */ jsx2("span", { className: "text-slate-400 mx-1", children: "\u2022" }),
              /* @__PURE__ */ jsx2("span", { className: "text-slate-600 dark:text-slate-300", children: calc.percentiles.weightBracket })
            ] }),
            onNavigateToPercentiles && /* @__PURE__ */ jsxs2(
              "button",
              {
                onClick: onNavigateToPercentiles,
                className: "text-xs font-bold text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 flex items-center space-x-1 cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx2("span", { children: "Ver Gr\xE1fica" }),
                  /* @__PURE__ */ jsx2(ArrowRight, { className: "w-3.5 h-3.5" })
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
          /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs2("label", { className: "text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1.5", children: [
              /* @__PURE__ */ jsx2(Activity, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx2("span", { children: "Diagn\xF3stico (Opcional)" })
            ] }),
            patient.selectedDiagnosisId && /* @__PURE__ */ jsxs2(
              "button",
              {
                onClick: () => updatePatient({ selectedDiagnosisId: "" }),
                className: "text-xs text-rose-600 dark:text-rose-400 hover:text-rose-800 dark:hover:text-rose-300 flex items-center space-x-1 px-2 py-0.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx2(X, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsx2("span", { children: "Quitar patolog\xEDa" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs2(
            "select",
            {
              value: patient.selectedDiagnosisId,
              onChange: (e) => handleDiagnosisSelect(e.target.value),
              className: "w-full px-3.5 py-3 text-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none transition-colors",
              children: [
                /* @__PURE__ */ jsx2("option", { value: "", children: "-- Sin diagn\xF3stico espec\xEDfico (Consulta general del f\xE1rmaco) --" }),
                diagnostics.map((diag) => /* @__PURE__ */ jsxs2("option", { value: diag.id, children: [
                  diag.name,
                  " (",
                  diag.specialty,
                  ")"
                ] }, diag.id))
              ]
            }
          ),
          currentDiagnosis && /* @__PURE__ */ jsxs2("div", { className: "pt-2 border-t border-slate-100 dark:border-slate-800", children: [
            /* @__PURE__ */ jsx2("span", { className: "text-[11px] font-semibold text-slate-500 dark:text-slate-400 block mb-2", children: "F\xE1rmacos de 1\xAA elecci\xF3n en M\xE9xico:" }),
            /* @__PURE__ */ jsx2("div", { className: "flex flex-wrap gap-1.5", children: currentDiagnosis.firstLineDrugs.map((dId) => {
              const drug = drugs.find((d) => d.id === dId);
              if (!drug) return null;
              const isSelected = patient.selectedDrugId === dId;
              return /* @__PURE__ */ jsxs2(
                "button",
                {
                  onClick: () => {
                    updatePatient({ selectedDrugId: dId });
                    setSelectedPresentationId("");
                  },
                  className: `px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer ${isSelected ? "bg-sky-600 text-white shadow-sm" : "bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800 hover:bg-sky-100 dark:hover:bg-sky-900/60"}`,
                  children: [
                    /* @__PURE__ */ jsx2("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }),
                    /* @__PURE__ */ jsx2("span", { children: drug.genericName })
                  ]
                },
                dId
              );
            }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
          /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxs2("label", { className: "text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center space-x-1.5", children: [
              /* @__PURE__ */ jsx2(Pill, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx2("span", { children: "Medicamento a Evaluar" })
            ] }),
            /* @__PURE__ */ jsxs2("span", { className: "text-xs text-slate-400 dark:text-slate-500", children: [
              filteredDrugs.length,
              " / ",
              drugs.length
            ] })
          ] }),
          /* @__PURE__ */ jsx2("div", { className: "flex flex-wrap gap-1.5", children: DRUG_CATEGORIES.map((cat) => /* @__PURE__ */ jsx2(
            "button",
            {
              onClick: () => setSelectedCategory(cat),
              className: `px-2.5 py-1 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${selectedCategory === cat ? "bg-sky-600 text-white border-sky-600 shadow-2xs" : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
              children: cat
            },
            cat
          )) }),
          /* @__PURE__ */ jsx2(
            "input",
            {
              type: "text",
              value: drugSearch,
              onChange: (e) => setDrugSearch(e.target.value),
              placeholder: "Buscar por gen\xE9rico o marca comercial (ej. Tempra, Motrin, Amoxil)...",
              className: "w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            }
          ),
          /* @__PURE__ */ jsx2(
            "select",
            {
              value: patient.selectedDrugId,
              onChange: (e) => {
                updatePatient({ selectedDrugId: e.target.value });
                setSelectedPresentationId("");
              },
              className: "w-full px-3.5 py-3 text-sm font-semibold rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:bg-white dark:focus:bg-slate-800 focus:ring-2 focus:ring-sky-500 focus:outline-none",
              children: filteredDrugs.length > 0 ? filteredDrugs.map((drug) => /* @__PURE__ */ jsxs2("option", { value: drug.id, children: [
                drug.genericName,
                " \u2014 (",
                drug.tradeNames,
                ")"
              ] }, drug.id)) : /* @__PURE__ */ jsxs2("option", { value: currentDrug.id, children: [
                "Sin coincidencias \u2014 mostrando ",
                currentDrug.genericName
              ] })
            }
          ),
          /* @__PURE__ */ jsxs2("div", { children: [
            /* @__PURE__ */ jsx2("span", { className: "text-xs font-medium text-slate-600 dark:text-slate-400 block mb-2", children: "Presentaciones comerciales en M\xE9xico (COFEPRIS):" }),
            /* @__PURE__ */ jsx2("div", { className: "grid grid-cols-1 gap-2", children: currentDrug.presentations.map((pres) => /* @__PURE__ */ jsxs2(
              "button",
              {
                onClick: () => setSelectedPresentationId(pres.id),
                className: `text-left px-3.5 py-2.5 rounded-xl text-xs flex flex-col justify-between transition-all cursor-pointer min-h-[44px] ${activePresentation.id === pres.id ? "bg-sky-50/80 dark:bg-sky-950/60 border-2 border-sky-600 dark:border-sky-500 text-sky-950 dark:text-sky-100 font-semibold shadow-xs" : "bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"}`,
                children: [
                  /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between w-full gap-2", children: [
                    /* @__PURE__ */ jsx2("span", { className: "min-w-0 truncate", children: pres.name }),
                    /* @__PURE__ */ jsx2("span", { className: "text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex-shrink-0", children: pres.type })
                  ] }),
                  pres.mexicoTradeInfo && /* @__PURE__ */ jsx2("span", { className: "text-[10px] text-slate-500 dark:text-slate-400 font-normal mt-0.5", children: pres.mexicoTradeInfo })
                ]
              },
              pres.id
            )) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs2("div", { className: "lg:col-span-7 space-y-6 min-w-0", children: [
        /* @__PURE__ */ jsxs2(
          "div",
          {
            className: `p-5 rounded-3xl border ${badge.bg} shadow-xs flex items-start space-x-3.5`,
            children: [
              badge.icon,
              /* @__PURE__ */ jsxs2("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
                  /* @__PURE__ */ jsx2("h3", { className: "text-xs font-bold uppercase tracking-wider", children: badge.title }),
                  /* @__PURE__ */ jsxs2("span", { className: "text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 dark:bg-slate-900/70 border border-current", children: [
                    calc.ageGroup.toUpperCase(),
                    " (",
                    calc.ageInDays <= 28 ? `${calc.ageInDays} D\xCDAS` : `${Math.round(calc.ageInMonths)} MESES`,
                    ")"
                  ] })
                ] }),
                /* @__PURE__ */ jsx2("p", { className: `text-xs mt-1.5 leading-relaxed font-medium ${badge.textColor}`, children: calc.ageSuitability.reason }),
                calc.ageSuitability.citation && viewDensity === "detailed" && /* @__PURE__ */ jsxs2("div", { className: "text-[10px] mt-2 pt-1 border-t border-current/20 italic opacity-80", children: [
                  /* @__PURE__ */ jsx2("strong", { children: "Cita:" }),
                  " ",
                  calc.ageSuitability.citation
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-md overflow-hidden transition-colors", children: [
          /* @__PURE__ */ jsx2("div", { className: "bg-gradient-to-r from-sky-600 via-sky-700 to-teal-700 p-6 text-white", children: /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs2("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsx2("span", { className: "text-xs font-medium text-sky-200 uppercase tracking-wider block", children: "C\xE1lculo Posol\xF3gico" }),
              /* @__PURE__ */ jsx2("h2", { className: "text-2xl font-black tracking-tight mt-0.5 text-white truncate", children: currentDrug.genericName }),
              /* @__PURE__ */ jsxs2("span", { className: "text-xs text-sky-100 font-medium opacity-90 block truncate", children: [
                "Marcas en M\xE9xico: ",
                currentDrug.tradeNames
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("div", { className: "text-left sm:text-right", children: [
              /* @__PURE__ */ jsx2("span", { className: "text-xs text-sky-200 block mb-1", children: "Pauta est\xE1ndar" }),
              /* @__PURE__ */ jsx2("span", { className: "text-xs font-bold bg-white/20 px-3 py-1.5 rounded-xl backdrop-blur inline-block", children: calc.frequencyLabel })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxs2("div", { className: "p-6 space-y-6", children: [
            /* @__PURE__ */ jsxs2("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxs2("div", { className: "bg-sky-50/60 dark:bg-sky-950/40 p-5 rounded-2xl border border-sky-100 dark:border-sky-900/60", children: [
                /* @__PURE__ */ jsx2("span", { className: "text-xs font-semibold text-sky-700 dark:text-sky-300 block mb-1", children: "Dosis Activa por Toma:" }),
                /* @__PURE__ */ jsxs2("div", { className: "flex items-baseline space-x-1.5", children: [
                  /* @__PURE__ */ jsx2("span", { className: "text-3xl sm:text-4xl font-black text-sky-950 dark:text-sky-100 tracking-tight", children: calc.dosePerAdministrationMg }),
                  /* @__PURE__ */ jsx2("span", { className: "text-base font-bold text-sky-700 dark:text-sky-300", children: "mg" })
                ] }),
                /* @__PURE__ */ jsx2("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 block", children: calc.frequencyLabel })
              ] }),
              /* @__PURE__ */ jsxs2("div", { className: "bg-teal-50/60 dark:bg-teal-950/40 p-5 rounded-2xl border border-teal-100 dark:border-teal-900/60", children: [
                /* @__PURE__ */ jsx2("span", { className: "text-xs font-semibold text-teal-700 dark:text-teal-300 block mb-1", children: "Volumen a Administrar:" }),
                /* @__PURE__ */ jsxs2("div", { className: "flex items-baseline space-x-1.5", children: [
                  /* @__PURE__ */ jsx2("span", { className: "text-3xl sm:text-4xl font-black text-teal-950 dark:text-teal-100 tracking-tight", children: calc.liquidVolumePerAdministration ? calc.liquidVolumePerAdministration.volumeAmount : "---" }),
                  /* @__PURE__ */ jsx2("span", { className: "text-base font-bold text-teal-700 dark:text-teal-300", children: calc.liquidVolumePerAdministration ? calc.liquidVolumePerAdministration.unit : "" })
                ] }),
                /* @__PURE__ */ jsx2("span", { className: "text-[11px] text-teal-800/80 dark:text-teal-300/80 mt-1.5 block truncate font-medium", children: activePresentation.name })
              ] })
            ] }),
            calc.prescriptionSummary && /* @__PURE__ */ jsxs2("div", { className: "p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-emerald-50/90 to-teal-50/70 dark:from-emerald-950/40 dark:to-teal-950/30 border border-emerald-200 dark:border-emerald-800/70 space-y-3", children: [
              /* @__PURE__ */ jsxs2("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
                /* @__PURE__ */ jsxs2("div", { className: "flex items-center space-x-2", children: [
                  /* @__PURE__ */ jsx2(FileText, { className: "w-4 h-4 text-emerald-700 dark:text-emerald-400" }),
                  /* @__PURE__ */ jsx2("span", { className: "text-xs font-extrabold uppercase tracking-wider text-emerald-900 dark:text-emerald-200", children: "Receta Pr\xE1ctica Sugerida (M\xE9xico)" })
                ] }),
                /* @__PURE__ */ jsxs2("div", { className: "flex items-center space-x-1", children: [
                  /* @__PURE__ */ jsx2("span", { className: "text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 mr-1", children: "D\xEDas:" }),
                  [3, 5, 7, 10, 14].map((d) => /* @__PURE__ */ jsxs2(
                    "button",
                    {
                      onClick: () => updatePatient({ treatmentDays: d }),
                      className: `px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${treatmentDays === d ? "bg-emerald-600 text-white shadow-2xs" : "bg-white/80 dark:bg-slate-800 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-700"}`,
                      children: [
                        d,
                        "d"
                      ]
                    },
                    d
                  ))
                ] })
              ] }),
              /* @__PURE__ */ jsx2("p", { className: "text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-relaxed bg-white/80 dark:bg-slate-900/70 p-3 rounded-xl border border-emerald-200/60 dark:border-emerald-800/60", children: calc.prescriptionSummary.exactInstruction }),
              /* @__PURE__ */ jsxs2("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs", children: [
                /* @__PURE__ */ jsxs2("div", { className: "space-y-0.5 text-emerald-900 dark:text-emerald-200", children: [
                  /* @__PURE__ */ jsx2("div", { className: "font-bold", children: calc.prescriptionSummary.packagingRecommendation }),
                  /* @__PURE__ */ jsx2("div", { className: "text-[11px] opacity-85", children: calc.prescriptionSummary.practicalMeasureTip })
                ] }),
                /* @__PURE__ */ jsx2(
                  "button",
                  {
                    onClick: handleCopyPrescription,
                    className: "flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-all flex-shrink-0 cursor-pointer min-h-[38px]",
                    children: copiedPrescription ? /* @__PURE__ */ jsxs2(Fragment2, { children: [
                      /* @__PURE__ */ jsx2(Check, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsx2("span", { children: "\xA1Receta Copiada!" })
                    ] }) : /* @__PURE__ */ jsxs2(Fragment2, { children: [
                      /* @__PURE__ */ jsx2(Copy, { className: "w-3.5 h-3.5" }),
                      /* @__PURE__ */ jsx2("span", { children: "Copiar Receta" })
                    ] })
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs2("div", { className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between flex-wrap gap-2 text-xs", children: [
              /* @__PURE__ */ jsxs2("div", { children: [
                /* @__PURE__ */ jsx2("span", { className: "text-slate-500 dark:text-slate-400 font-medium", children: "Dosis total calculada en 24h:" }),
                /* @__PURE__ */ jsxs2("span", { className: "font-bold text-slate-900 dark:text-slate-100 ml-1.5", children: [
                  calc.totalDailyDoseMg,
                  " mg / d\xEDa"
                ] })
              ] }),
              /* @__PURE__ */ jsxs2("div", { children: [
                /* @__PURE__ */ jsx2("span", { className: "text-slate-500 dark:text-slate-400 font-medium", children: "Techo m\xE1ximo de adulto:" }),
                /* @__PURE__ */ jsxs2("span", { className: "font-bold text-slate-900 dark:text-slate-100 ml-1.5", children: [
                  currentDrug.adult.maxDailyDoseMg,
                  " mg / d\xEDa"
                ] })
              ] })
            ] }),
            calc.isAdultCapApplied && /* @__PURE__ */ jsxs2("div", { className: "p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300/80 dark:border-amber-900/60 text-amber-950 dark:text-amber-200 flex items-start space-x-3 text-xs leading-relaxed", children: [
              /* @__PURE__ */ jsx2(ShieldAlert, { className: "w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxs2("div", { children: [
                /* @__PURE__ */ jsx2("span", { className: "font-bold block text-sm text-amber-900 dark:text-amber-200", children: "REGLA DE SEGURIDAD: Techo de Adulto Aplicado" }),
                /* @__PURE__ */ jsxs2("p", { className: "mt-1", children: [
                  "El c\xE1lculo por peso (",
                  calc.effectiveWeightKg,
                  " kg) exced\xEDa la dosis recomendada para un adulto. Se top\xF3 autom\xE1ticamente para evitar sobredosificaci\xF3n en pediatr\xEDa."
                ] })
              ] })
            ] }),
            viewDensity === "detailed" && /* @__PURE__ */ jsxs2("div", { className: "bg-slate-50/70 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 space-y-2 animate-fadeIn", children: [
              /* @__PURE__ */ jsx2("span", { className: "font-bold text-slate-900 dark:text-white block", children: "Pauta Pedi\xE1trica Oficial:" }),
              /* @__PURE__ */ jsx2("p", { className: "leading-relaxed", children: currentDrug.pediatric.notes }),
              /* @__PURE__ */ jsxs2("div", { className: "text-[10px] text-slate-500 dark:text-slate-400 italic pt-1 border-t border-slate-200 dark:border-slate-700", children: [
                /* @__PURE__ */ jsx2("strong", { children: "Cita bibliogr\xE1fica:" }),
                " ",
                currentDrug.pediatric.citation
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors", children: [
          /* @__PURE__ */ jsxs2(
            "button",
            {
              onClick: () => setShowPearls(!showPearls),
              className: "w-full p-5 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ jsxs2("div", { className: "flex items-center space-x-2.5", children: [
                  /* @__PURE__ */ jsx2(Sparkles, { className: "w-4 h-4 text-amber-500" }),
                  /* @__PURE__ */ jsxs2("span", { className: "text-sm font-bold text-slate-900 dark:text-white", children: [
                    "Perlas Cl\xEDnicas Clave de ",
                    currentDrug.genericName
                  ] }),
                  /* @__PURE__ */ jsxs2("span", { className: "text-[11px] text-slate-400 dark:text-slate-500 font-normal", children: [
                    "(",
                    currentDrug.clinicalPearls.length,
                    " puntos)"
                  ] })
                ] }),
                showPearls ? /* @__PURE__ */ jsx2(ChevronUp, { className: "w-4 h-4 text-slate-500" }) : /* @__PURE__ */ jsx2(ChevronDown, { className: "w-4 h-4 text-slate-500" })
              ]
            }
          ),
          showPearls && /* @__PURE__ */ jsxs2("div", { className: "p-5 pt-0 space-y-2.5 border-t border-slate-100 dark:border-slate-800 animate-fadeIn", children: [
            currentDrug.clinicalPearls.map((pearl, idx) => /* @__PURE__ */ jsxs2(
              "div",
              {
                className: "p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 flex items-start space-x-2.5 leading-relaxed",
                children: [
                  /* @__PURE__ */ jsx2("span", { className: "w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsx2("span", { children: pearl })
                ]
              },
              idx
            )),
            /* @__PURE__ */ jsxs2("div", { className: "text-[10px] text-slate-400 dark:text-slate-500 italic pt-1", children: [
              /* @__PURE__ */ jsx2("strong", { children: "Referencia:" }),
              " ",
              currentDrug.officialCitation
            ] })
          ] })
        ] }),
        currentDiagnosis ? /* @__PURE__ */ jsxs2("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden transition-colors", children: [
          /* @__PURE__ */ jsxs2(
            "button",
            {
              onClick: () => setShowDiagnosticMethodology(!showDiagnosticMethodology),
              className: "w-full p-5 text-left flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer",
              children: [
                /* @__PURE__ */ jsxs2("div", { className: "flex items-center space-x-2.5", children: [
                  /* @__PURE__ */ jsx2(BookOpen2, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
                  /* @__PURE__ */ jsxs2("span", { className: "text-sm font-bold text-slate-900 dark:text-white", children: [
                    "Metodolog\xEDa Diagn\xF3stica: ",
                    currentDiagnosis.name
                  ] })
                ] }),
                showDiagnosticMethodology ? /* @__PURE__ */ jsx2(ChevronUp, { className: "w-4 h-4 text-slate-500" }) : /* @__PURE__ */ jsx2(ChevronDown, { className: "w-4 h-4 text-slate-500" })
              ]
            }
          ),
          showDiagnosticMethodology && /* @__PURE__ */ jsxs2("div", { className: "p-5 pt-0 space-y-4 border-t border-slate-100 dark:border-slate-800 animate-fadeIn text-xs text-slate-700 dark:text-slate-300", children: [
            /* @__PURE__ */ jsx2("p", { className: "leading-relaxed font-medium bg-sky-50/60 dark:bg-sky-950/40 p-3.5 rounded-2xl border border-sky-100 dark:border-sky-900/60", children: currentDiagnosis.diagnosticMethodology }),
            /* @__PURE__ */ jsxs2("div", { className: "bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-1.5", children: [
              /* @__PURE__ */ jsx2("span", { className: "font-bold text-slate-900 dark:text-white block", children: "Criterios diagn\xF3sticos:" }),
              /* @__PURE__ */ jsx2("ul", { className: "list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300", children: currentDiagnosis.diagnosticCriteria.map((crit, idx) => /* @__PURE__ */ jsx2("li", { children: crit }, idx)) })
            ] }),
            /* @__PURE__ */ jsxs2("div", { className: "text-[10px] text-slate-400 dark:text-slate-500 italic", children: [
              /* @__PURE__ */ jsx2("strong", { children: "Cita oficial:" }),
              " ",
              currentDiagnosis.citation
            ] })
          ] })
        ] }) : /* @__PURE__ */ jsxs2("div", { className: "p-4 rounded-3xl bg-slate-100/70 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500 dark:text-slate-400 flex items-center justify-center space-x-2", children: [
          /* @__PURE__ */ jsx2(Info, { className: "w-4 h-4 text-slate-400" }),
          /* @__PURE__ */ jsx2("span", { children: "Modo General: Posolog\xEDa y farmacodinamia general sin patolog\xEDa asociada." })
        ] }),
        /* @__PURE__ */ jsxs2("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2", children: [
          onNavigateToPercentiles && /* @__PURE__ */ jsxs2(
            "button",
            {
              onClick: onNavigateToPercentiles,
              className: "py-3.5 px-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-sky-500 dark:hover:border-sky-400 text-slate-800 dark:text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 shadow-xs transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsx2(Scale2, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
                /* @__PURE__ */ jsx2("span", { children: "Ver Curva de Percentiles" })
              ]
            }
          ),
          onNavigateToStudy && /* @__PURE__ */ jsxs2(
            "button",
            {
              onClick: onNavigateToStudy,
              className: "py-3.5 px-4 rounded-2xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white font-bold text-xs flex items-center justify-center space-x-2 shadow-md shadow-sky-600/20 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsx2("span", { children: "Repasar Mini-Casos" }),
                /* @__PURE__ */ jsx2(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
};

// src/views/CalculatorsAndScalesView.tsx
import { useState as useState2, useEffect } from "react";
import {
  Droplets,
  Activity as Activity2,
  Calculator as Calculator2,
  HeartPulse,
  RotateCcw,
  AlertTriangle as AlertTriangle2,
  CheckCircle2 as CheckCircle22,
  ShieldAlert as ShieldAlert2,
  BookOpen as BookOpen3,
  Sparkles as Sparkles2,
  FlaskConical,
  Scale as Scale3
} from "lucide-react";

// src/data/clinicalScalesData.ts
var CLINICAL_SCALES = [
  {
    id: "silverman-andersen",
    name: "Escala de Silverman-Andersen",
    shortName: "Silverman",
    category: "Neonatolog\xEDa",
    description: "Eval\xFAa la gravedad de la dificultad respiratoria en el reci\xE9n nacido. A diferencia del APGAR, a MAYOR puntuaci\xF3n mayor es el distr\xE9s respiratorio (0 puntos = sin dificultad respiratoria; 10 puntos = dificultad severa).",
    parameters: [
      {
        id: "mov_toracoabdominal",
        label: "1. Movimientos toracoabdominales (Disociaci\xF3n)",
        options: [
          { score: 0, text: "R\xEDtmicos y regulares (expansi\xF3n sincr\xF3nica)" },
          { score: 1, text: "T\xF3rax inm\xF3vil y abdomen en movimiento" },
          { score: 2, text: 'Disociaci\xF3n marcada (movimiento en "balanc\xEDn")' }
        ]
      },
      {
        id: "tiraje_intercostal",
        label: "2. Tiraje intercostal",
        options: [
          { score: 0, text: "Ausente" },
          { score: 1, text: "Apenas visible (discreto)" },
          { score: 2, text: "Acentuado y constante" }
        ]
      },
      {
        id: "retraccion_xifoidea",
        label: "3. Retracci\xF3n xifoidea",
        options: [
          { score: 0, text: "Ausente" },
          { score: 1, text: "Discreta" },
          { score: 2, text: "Acentuada" }
        ]
      },
      {
        id: "aleteo_nasal",
        label: "4. Aleteo nasal",
        options: [
          { score: 0, text: "Ausente" },
          { score: 1, text: "Discreto / m\xEDnimo" },
          { score: 2, text: "Acentuado" }
        ]
      },
      {
        id: "quejido_espiratorio",
        label: "5. Quejido espiratorio",
        options: [
          { score: 0, text: "Ausente" },
          { score: 1, text: "Audible solo con estetoscopio" },
          { score: 2, text: "Audible a distancia (sin estetoscopio)" }
        ]
      }
    ],
    interpretations: [
      {
        minScore: 0,
        maxScore: 0,
        level: "optimal",
        title: "0 puntos: Sin dificultad respiratoria",
        action: "Mantener cuidados neonatales de rutina, apego inmediato y vigilancia termorreguladora."
      },
      {
        minScore: 1,
        maxScore: 3,
        level: "mild",
        title: "1 a 3 puntos: Dificultad respiratoria leve",
        action: "Vigilancia cl\xEDnica estrecha, aspiraci\xF3n suave si secreciones, valorar ox\xEDgeno suplementario por casco cef\xE1lico o puntas nasales de bajo flujo seg\xFAn oximetr\xEDa preductal."
      },
      {
        minScore: 4,
        maxScore: 6,
        level: "moderate",
        title: "4 a 6 puntos: Dificultad respiratoria moderada",
        action: "Ayuno temporal, soporte con CPAP nasal temprano (5-6 cmH2O), gasometr\xEDa, radiograf\xEDa de t\xF3rax y descarte de taquipnea transitoria vs SDR/EMH o sepsis."
      },
      {
        minScore: 7,
        maxScore: 10,
        level: "severe",
        title: "7 a 10 puntos: Dificultad respiratoria severa (Insuficiencia inminente)",
        action: "Preparar manejo avanzado de v\xEDa a\xE9rea (intubaci\xF3n orotraqueal y ventilaci\xF3n mec\xE1nica), ingreso urgente a UCIN y evaluaci\xF3n de surfactante si SDR."
      }
    ],
    citation: "NOM-007-SSA2-2016; Silverman WA, Andersen DH. Pediatrics 1956; GPC Diagn\xF3stico y Tratamiento de SDR en el Reci\xE9n Nacido (IMSS-137-08)."
  },
  {
    id: "apgar",
    name: "Puntuaci\xF3n de APGAR Neonatal",
    shortName: "APGAR",
    category: "Neonatolog\xEDa",
    description: "Valoraci\xF3n r\xE1pida de la adaptaci\xF3n cardiorrespiratoria y neurol\xF3gica del reci\xE9n nacido al 1\xB0 y 5\xB0 minuto de vida. No reemplaza la reanimaci\xF3n inmediata al nacer.",
    parameters: [
      {
        id: "apariencia",
        label: "A - Apariencia (Coloraci\xF3n de piel)",
        options: [
          { score: 0, text: "Cianosis generalizada o palidez marcada" },
          { score: 1, text: "Acrocianosis (cuerpo rosado, extremidades azules)" },
          { score: 2, text: "Completamente rosado" }
        ]
      },
      {
        id: "pulso",
        label: "P - Pulso (Frecuencia card\xEDaca)",
        options: [
          { score: 0, text: "Ausente (0 lpm)" },
          { score: 1, text: "Menor a 100 lpm" },
          { score: 2, text: "Mayor o igual a 100 lpm" }
        ]
      },
      {
        id: "gesticulacion",
        label: "G - Gesticulaci\xF3n (Respuesta refleja a est\xEDmulos)",
        options: [
          { score: 0, text: "Sin respuesta" },
          { score: 1, text: "Mueca o llanto d\xE9bil" },
          { score: 2, text: "Llanto vigoroso, tos o estornudo" }
        ]
      },
      {
        id: "actividad",
        label: "A - Actividad (Tono muscular)",
        options: [
          { score: 0, text: "Fl\xE1cido, hipoton\xEDa generalizada" },
          { score: 1, text: "Flexi\xF3n ligera de extremidades" },
          { score: 2, text: "Movimientos activos y buena flexi\xF3n" }
        ]
      },
      {
        id: "respiracion",
        label: "R - Respiraci\xF3n (Esfuerzo respiratorio)",
        options: [
          { score: 0, text: "Ausente" },
          { score: 1, text: "Lenta, irregular o jadeo d\xE9bil" },
          { score: 2, text: "Regular con llanto fuerte y vigoroso" }
        ]
      }
    ],
    interpretations: [
      {
        minScore: 7,
        maxScore: 10,
        level: "optimal",
        title: "7 a 10 puntos: Vigoroso / Adaptaci\xF3n normal",
        action: "Cuidados de rutina (secado, calor, contacto piel a piel con la madre e inicio de lactancia materna en la primera hora)."
      },
      {
        minScore: 4,
        maxScore: 6,
        level: "moderate",
        title: "4 a 6 puntos: Depresi\xF3n moderada",
        action: "Requiere maniobras de reanimaci\xF3n neonatal (NRP): estimulaci\xF3n, despeje de v\xEDa a\xE9rea, ox\xEDgeno suplementario o VPP seg\xFAn frecuencia card\xEDaca; reevaluar cada 5 min hasta \u22657."
      },
      {
        minScore: 0,
        maxScore: 3,
        level: "severe",
        title: "0 a 3 puntos: Depresi\xF3n severa",
        action: "Reanimaci\xF3n neonatal avanzada inmediata seg\xFAn algoritmo AAP/NRP (Ventilaci\xF3n con Presi\xF3n Positiva, compresiones tor\xE1cicas si FC <60 lpm, adrenalina) e ingreso a UCIN."
      }
    ],
    citation: "NOM-007-SSA2-2016; American Academy of Pediatrics (AAP) / AHA Neonatal Resuscitation Program (NRP) 8th Ed."
  },
  {
    id: "centor-mcisaac",
    name: "Criterios de Centor Modificados (McIsaac)",
    shortName: "Centor / McIsaac",
    category: "Infectolog\xEDa",
    description: "Estima la probabilidad cl\xEDnica de faringoamigdalitis aguda causada por Streptococcus pyogenes (EBHGA) para racionalizar el uso de antibi\xF3ticos vs etiolog\xEDa viral.",
    parameters: [
      {
        id: "fiebre",
        label: "1. Fiebre > 38 \xB0C documentada o referida",
        options: [
          { score: 0, text: "No (+0 pts)" },
          { score: 1, text: "S\xED (+1 pt)" }
        ]
      },
      {
        id: "ausencia_tos",
        label: "2. Ausencia de tos (sin rinorrea/disfon\xEDa viral)",
        options: [
          { score: 0, text: "Presenta tos (+0 pts)" },
          { score: 1, text: "Ausencia de tos (+1 pt)" }
        ]
      },
      {
        id: "adenopatias",
        label: "3. Adenopat\xEDas cervicales anteriores dolorosas",
        options: [
          { score: 0, text: "No (+0 pts)" },
          { score: 1, text: "S\xED (+1 pt)" }
        ]
      },
      {
        id: "exudado",
        label: "4. Hipertrofia o exudado amigdalino",
        options: [
          { score: 0, text: "No (+0 pts)" },
          { score: 1, text: "S\xED (+1 pt)" }
        ]
      },
      {
        id: "edad",
        label: "5. Grupo etario del paciente",
        options: [
          { score: 1, text: "3 a 14 a\xF1os (+1 pt)" },
          { score: 0, text: "15 a 44 a\xF1os (0 pts)" },
          { score: -1, text: "\u2265 45 a\xF1os (-1 pt)" }
        ]
      }
    ],
    interpretations: [
      {
        minScore: -1,
        maxScore: 1,
        level: "optimal",
        title: "-1 a 1 punto: Riesgo muy bajo (1\u201310% EBHGA)",
        action: "Etiolog\xEDa muy probablemente viral. NO requiere prueba r\xE1pida ni antibi\xF3tico. Indicar tratamiento sintom\xE1tico (Paracetamol/Ibuprofeno) y datos de alarma."
      },
      {
        minScore: 2,
        maxScore: 3,
        level: "mild",
        title: "2 a 3 puntos: Riesgo intermedio (11\u201335% EBHGA)",
        action: "Realizar prueba r\xE1pida de detecci\xF3n antig\xE9nica de estreptococo o cultivo far\xEDngeo si est\xE1n disponibles; iniciar antibi\xF3tico solo si resulta positivo."
      },
      {
        minScore: 4,
        maxScore: 5,
        level: "moderate",
        title: "4 a 5 puntos: Alta probabilidad bacteriana (>50% EBHGA)",
        action: "Considerar tratamiento antibi\xF3tico emp\xEDrico de primera l\xEDnea en M\xE9xico (Penicilina G Benzat\xEDnica IM dosis \xFAnica o Amoxicilina VO 50 mg/kg/d\xEDa por 10 d\xEDas) o confirmaci\xF3n por prueba r\xE1pida."
      }
    ],
    citation: "GPC CENETEC IMSS-073-08: Diagn\xF3stico y Tratamiento de Faringoamigdalitis Aguda; McIsaac WJ et al. CMAJ 1998; IDSA Strep Pharyngitis Guideline."
  },
  {
    id: "wood-downes",
    name: "Escala de Wood-Downes-Ferr\xE9s Modificada",
    shortName: "Wood-Downes",
    category: "Urgencias Pedi\xE1tricas",
    description: "Eval\xFAa la gravedad cl\xEDnica de la bronquiolitis aguda y la obstrucci\xF3n bronquial en lactantes menores de 2 a\xF1os.",
    parameters: [
      {
        id: "sibilancias",
        label: "1. Sibilancias",
        options: [
          { score: 0, text: "No" },
          { score: 1, text: "Final de la espiraci\xF3n" },
          { score: 2, text: "Toda la espiraci\xF3n" },
          { score: 3, text: "Inspiraci\xF3n + espiraci\xF3n (o silencio auscultatorio)" }
        ]
      },
      {
        id: "tiraje",
        label: "2. Tiraje (Uso de m\xFAsculos accesorios)",
        options: [
          { score: 0, text: "No" },
          { score: 1, text: "Subcostal / intercostal inferior" },
          { score: 2, text: "Previo + supraclavicular + aleteo nasal" },
          { score: 3, text: "Previo + supraesternal / intercostal universal" }
        ]
      },
      {
        id: "fr",
        label: "3. Frecuencia Respiratoria (rpm)",
        options: [
          { score: 0, text: "< 30 rpm" },
          { score: 1, text: "31 a 45 rpm" },
          { score: 2, text: "46 a 60 rpm" },
          { score: 3, text: "> 60 rpm" }
        ]
      },
      {
        id: "fc",
        label: "4. Frecuencia Card\xEDaca (lpm)",
        options: [
          { score: 0, text: "< 120 lpm" },
          { score: 1, text: "> 120 lpm" }
        ]
      },
      {
        id: "ventilacion",
        label: "5. Entrada de aire (Ventilaci\xF3n)",
        options: [
          { score: 0, text: "Buena, sim\xE9trica" },
          { score: 1, text: "Regular, sim\xE9trica" },
          { score: 2, text: "Muy disminuida" },
          { score: 3, text: "T\xF3rax silente (ausencia de murmullo vesicular)" }
        ]
      },
      {
        id: "cianosis",
        label: "6. Cianosis",
        options: [
          { score: 0, text: "No" },
          { score: 1, text: "S\xED (presente con aire ambiente)" }
        ]
      }
    ],
    interpretations: [
      {
        minScore: 0,
        maxScore: 3,
        level: "optimal",
        title: "1 a 3 puntos: Bronquiolitis Leve",
        action: "Manejo ambulatorio si tolera v\xEDa oral y SatO2 \u2265 92-94%. Aseo nasal con soluci\xF3n salina al 0.9%, tomas fraccionadas y datos de alarma estrictos."
      },
      {
        minScore: 4,
        maxScore: 7,
        level: "moderate",
        title: "4 a 7 puntos: Bronquiolitis Moderada",
        action: "Observaci\xF3n en Urgencias / Hospitalizaci\xF3n: Oximetr\xEDa continua, O2 suplementario si SatO2 < 90-92%, hidrataci\xF3n IV si rechazo de la v\xEDa oral; evitar antibi\xF3ticos y esteroides de rutina."
      },
      {
        minScore: 8,
        maxScore: 14,
        level: "severe",
        title: "8 a 14 puntos: Bronquiolitis Grave",
        action: "Estabilizaci\xF3n urgente, c\xE1nula nasal de alto flujo (CNAF) o soporte ventilatorio no invasivo/invasivo y traslado a UTIP / UCIP."
      }
    ],
    citation: "GPC CENETEC IMSS-032-08: Diagn\xF3stico y Tratamiento de Bronquiolitis Aguda; Ferr\xE9s J et al. An Esp Pediatr 1988."
  }
];

// src/views/CalculatorsAndScalesView.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
var CalculatorsAndScalesView = ({
  patient,
  effectiveWeightKg,
  initialFocusScaleId
}) => {
  const [subMode, setSubMode] = useState2("fluids");
  const [weightInput, setWeightInput] = useState2(effectiveWeightKg);
  const [heightInput, setHeightInput] = useState2(
    typeof patient.heightCm === "number" && patient.heightCm > 0 ? patient.heightCm : 95
  );
  const [fluidFactorPct, setFluidFactorPct] = useState2(100);
  const [dextrosePct, setDextrosePct] = useState2(10);
  const [creatinineInput, setCreatinineInput] = useState2(0.4);
  const [activeScaleId, setActiveScaleId] = useState2(
    initialFocusScaleId || CLINICAL_SCALES[0].id
  );
  const [scaleScores, setScaleScores] = useState2({});
  useEffect(() => {
    setWeightInput(effectiveWeightKg);
    if (typeof patient.heightCm === "number" && patient.heightCm > 0) {
      setHeightInput(patient.heightCm);
    }
  }, [effectiveWeightKg, patient.heightCm]);
  useEffect(() => {
    if (initialFocusScaleId && CLINICAL_SCALES.some((s) => s.id === initialFocusScaleId)) {
      setActiveScaleId(initialFocusScaleId);
      setSubMode("scales");
    }
  }, [initialFocusScaleId]);
  const ageMonths = typeof patient.ageValue === "number" ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;
  const holliday = calculateHollidaySegar(weightInput);
  const adjustedDailyFluidMl = Math.round(holliday.dailyFluidMl * fluidFactorPct / 100);
  const adjustedHourlyMl = Math.round(adjustedDailyFluidMl / 24 * 10) / 10;
  const tig = calculateGlucoseInfusionRate(weightInput, adjustedDailyFluidMl, dextrosePct);
  const schwartz = calculateSchwartzEGFR(heightInput, creatinineInput, ageMonths);
  const bsaMosteller = calculateBSA(weightInput, heightInput);
  const bsaHaycock = calculateHaycockBSA(weightInput, heightInput);
  const activeScale = CLINICAL_SCALES.find((s) => s.id === activeScaleId) || CLINICAL_SCALES[0];
  const currentSelections = scaleScores[activeScale.id] || {};
  const totalScore = activeScale.parameters.reduce((acc, param) => {
    const val = currentSelections[param.id] ?? param.options[0].score;
    return acc + val;
  }, 0);
  const activeInterpretation = activeScale.interpretations.find((i) => totalScore >= i.minScore && totalScore <= i.maxScore) || activeScale.interpretations[0];
  const handleSelectOption = (paramId, score) => {
    setScaleScores((prev) => ({
      ...prev,
      [activeScale.id]: {
        ...prev[activeScale.id] || {},
        [paramId]: score
      }
    }));
  };
  const resetActiveScale = () => {
    setScaleScores((prev) => {
      const next = { ...prev };
      delete next[activeScale.id];
      return next;
    });
  };
  const getLevelStyle = (level) => {
    switch (level) {
      case "optimal":
        return {
          container: "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800/80 text-emerald-950 dark:text-emerald-100",
          badge: "bg-emerald-600 text-white",
          icon: /* @__PURE__ */ jsx3(CheckCircle22, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" })
        };
      case "mild":
        return {
          container: "bg-sky-50 dark:bg-sky-950/40 border-sky-200 dark:border-sky-800/80 text-sky-950 dark:text-sky-100",
          badge: "bg-sky-600 text-white",
          icon: /* @__PURE__ */ jsx3(Activity2, { className: "w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0" })
        };
      case "moderate":
        return {
          container: "bg-amber-50 dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/80 text-amber-950 dark:text-amber-100",
          badge: "bg-amber-600 text-white",
          icon: /* @__PURE__ */ jsx3(AlertTriangle2, { className: "w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0" })
        };
      case "severe":
        return {
          container: "bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800/80 text-rose-950 dark:text-rose-100",
          badge: "bg-rose-600 text-white",
          icon: /* @__PURE__ */ jsx3(ShieldAlert2, { className: "w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" })
        };
    }
  };
  const interpStyle = getLevelStyle(activeInterpretation.level);
  return /* @__PURE__ */ jsxs3("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 pb-28 md:pb-12 animate-fadeIn", children: [
    /* @__PURE__ */ jsxs3("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs transition-colors", children: [
      /* @__PURE__ */ jsxs3("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsx3(Calculator2, { className: "w-5 h-5 text-sky-600 dark:text-sky-400" }),
          /* @__PURE__ */ jsx3("h1", { className: "text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100", children: "Calculadoras de Urgencias & Escalas Cl\xEDnicas" })
        ] }),
        /* @__PURE__ */ jsx3("p", { className: "text-xs sm:text-sm text-slate-500 dark:text-slate-400", children: "Holliday-Segar, Tasa de Infusi\xF3n de Glucosa (TIG), TFGe Schwartz y escalas interactivas con interpretaci\xF3n inmediata." })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "flex bg-slate-100 dark:bg-slate-800 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 self-start sm:self-auto", children: [
        /* @__PURE__ */ jsxs3(
          "button",
          {
            onClick: () => setSubMode("fluids"),
            className: `flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${subMode === "fluids" ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx3(Droplets, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx3("span", { children: "L\xEDquidos, TIG & Renal" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs3(
          "button",
          {
            onClick: () => setSubMode("scales"),
            className: `flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all min-h-[40px] ${subMode === "scales" ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx3(HeartPulse, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxs3("span", { children: [
                "Escalas Cl\xEDnicas (",
                CLINICAL_SCALES.length,
                ")"
              ] })
            ]
          }
        )
      ] })
    ] }),
    subMode === "fluids" && /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start", children: [
      /* @__PURE__ */ jsxs3("div", { className: "lg:col-span-4 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs", children: [
        /* @__PURE__ */ jsxs3("div", { className: "flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsx3(Scale3, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
            /* @__PURE__ */ jsx3("h2", { className: "text-sm font-bold text-slate-800 dark:text-slate-100", children: "Par\xE1metros del C\xE1lculo" })
          ] }),
          /* @__PURE__ */ jsxs3(
            "button",
            {
              onClick: () => {
                setWeightInput(effectiveWeightKg);
                setHeightInput(
                  typeof patient.heightCm === "number" && patient.heightCm > 0 ? patient.heightCm : 95
                );
                setFluidFactorPct(100);
                setDextrosePct(10);
                setCreatinineInput(0.4);
              },
              className: "text-[11px] font-bold text-sky-600 dark:text-sky-400 hover:underline flex items-center space-x-1",
              children: [
                /* @__PURE__ */ jsx3(RotateCcw, { className: "w-3 h-3" }),
                /* @__PURE__ */ jsx3("span", { children: "Sincronizar Paciente" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-2 gap-3", children: [
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx3("label", { className: "block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1", children: "Peso (kg)" }),
            /* @__PURE__ */ jsx3(
              "input",
              {
                type: "number",
                step: "0.1",
                min: "0.5",
                value: weightInput,
                onChange: (e) => setWeightInput(Math.max(0.5, Number(e.target.value) || 0.5)),
                className: "w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx3("label", { className: "block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1", children: "Talla (cm)" }),
            /* @__PURE__ */ jsx3(
              "input",
              {
                type: "number",
                step: "1",
                min: "30",
                value: heightInput,
                onChange: (e) => setHeightInput(Math.max(30, Number(e.target.value) || 30)),
                className: "w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex justify-between items-center mb-1.5", children: [
            /* @__PURE__ */ jsx3("label", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400", children: "Factor de Hidrataci\xF3n (% Basal)" }),
            /* @__PURE__ */ jsxs3("span", { className: "text-xs font-extrabold text-sky-600 dark:text-sky-400", children: [
              fluidFactorPct,
              "% (",
              Math.round(adjustedDailyFluidMl / Math.max(0.5, weightInput)),
              " ",
              "ml/kg/d\xEDa)"
            ] })
          ] }),
          /* @__PURE__ */ jsx3("div", { className: "grid grid-cols-4 gap-1.5", children: [75, 100, 120, 150].map((pct) => /* @__PURE__ */ jsxs3(
            "button",
            {
              onClick: () => setFluidFactorPct(pct),
              className: `py-2 rounded-xl text-xs font-bold border transition-all ${fluidFactorPct === pct ? "bg-sky-600 text-white border-sky-600" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"}`,
              children: [
                pct,
                "%"
              ]
            },
            pct
          )) })
        ] }),
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex justify-between items-center mb-1.5", children: [
            /* @__PURE__ */ jsx3("label", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400", children: "Concentraci\xF3n de Dextrosa (para TIG)" }),
            /* @__PURE__ */ jsxs3("span", { className: "text-xs font-extrabold text-teal-600 dark:text-teal-400", children: [
              "Glucosa al ",
              dextrosePct,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsx3("div", { className: "grid grid-cols-4 gap-1.5", children: [5, 10, 12.5, 15].map((pct) => /* @__PURE__ */ jsxs3(
            "button",
            {
              onClick: () => setDextrosePct(pct),
              className: `py-2 rounded-xl text-xs font-bold border transition-all ${dextrosePct === pct ? "bg-teal-600 text-white border-teal-600" : "bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"}`,
              children: [
                pct,
                "%"
              ]
            },
            pct
          )) })
        ] }),
        /* @__PURE__ */ jsxs3("div", { children: [
          /* @__PURE__ */ jsx3("label", { className: "block text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-1", children: "Creatinina S\xE9rica (mg/dL) \u2014 F\xF3rmula de Schwartz" }),
          /* @__PURE__ */ jsx3(
            "input",
            {
              type: "number",
              step: "0.1",
              min: "0.1",
              max: "15",
              value: creatinineInput,
              onChange: (e) => setCreatinineInput(Math.max(0.1, Number(e.target.value) || 0.1)),
              className: "w-full px-3 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 outline-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 space-y-2", children: [
          /* @__PURE__ */ jsx3("div", { className: "text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400", children: "Superficie Corporal (SC)" }),
          /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsx3("span", { className: "text-slate-500 dark:text-slate-400 block", children: "Mosteller" }),
              /* @__PURE__ */ jsxs3("span", { className: "font-extrabold text-slate-900 dark:text-white text-sm", children: [
                bsaMosteller ?? "--",
                " m\xB2"
              ] })
            ] }),
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsx3("span", { className: "text-slate-500 dark:text-slate-400 block", children: "Haycock (<15 kg)" }),
              /* @__PURE__ */ jsxs3("span", { className: "font-extrabold text-slate-900 dark:text-white text-sm", children: [
                bsaHaycock ?? "--",
                " m\xB2"
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs3("div", { className: "lg:col-span-8 space-y-5", children: [
        /* @__PURE__ */ jsxs3("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-4 shadow-xs", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex flex-wrap items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2.5", children: [
              /* @__PURE__ */ jsx3("div", { className: "w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center", children: /* @__PURE__ */ jsx3(Droplets, { className: "w-5 h-5" }) }),
              /* @__PURE__ */ jsxs3("div", { children: [
                /* @__PURE__ */ jsx3("h3", { className: "text-base font-bold text-slate-900 dark:text-white", children: "L\xEDquidos de Mantenimiento (Holliday-Segar)" }),
                /* @__PURE__ */ jsxs3("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: [
                  "Regla 100 / 50 / 20 ml/kg/d\xEDa (Ajustado al ",
                  fluidFactorPct,
                  "%)"
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs3("span", { className: "px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800 text-xs font-extrabold", children: [
              "Basal 100%: ",
              holliday.dailyFluidMl,
              " ml/24h"
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
            /* @__PURE__ */ jsxs3("div", { className: "p-4 rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60", children: [
              /* @__PURE__ */ jsx3("span", { className: "text-[11px] font-bold text-sky-700 dark:text-sky-400 uppercase block", children: "Volumen Total 24 h" }),
              /* @__PURE__ */ jsxs3("span", { className: "text-2xl font-black text-slate-900 dark:text-white", children: [
                adjustedDailyFluidMl,
                " ",
                /* @__PURE__ */ jsx3("span", { className: "text-sm font-bold", children: "ml" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs3("div", { className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700", children: [
              /* @__PURE__ */ jsx3("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase block", children: "Bomba de Infusi\xF3n" }),
              /* @__PURE__ */ jsxs3("span", { className: "text-2xl font-black text-slate-900 dark:text-white", children: [
                adjustedHourlyMl,
                " ",
                /* @__PURE__ */ jsx3("span", { className: "text-sm font-bold", children: "ml/h" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs3("div", { className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700", children: [
              /* @__PURE__ */ jsx3("span", { className: "text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase block", children: "Goteo (Normo / Micro)" }),
              /* @__PURE__ */ jsxs3("span", { className: "text-lg font-black text-slate-900 dark:text-white block mt-0.5", children: [
                Math.round(adjustedHourlyMl / 3 * 10) / 10,
                " normogotas/min"
              ] }),
              /* @__PURE__ */ jsxs3("span", { className: "text-xs font-semibold text-slate-500 dark:text-slate-400", children: [
                "(",
                Math.round(adjustedHourlyMl),
                " microgotas/min)"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-1", children: [
            /* @__PURE__ */ jsxs3("p", { children: [
              /* @__PURE__ */ jsx3("strong", { children: "Desglose basal:" }),
              " Primeros 10 kg (",
              holliday.first10KgMl,
              " ml) + 11-20 kg (",
              holliday.next10KgMl,
              " ml) + >20 kg (",
              holliday.remainingKgMl,
              " ml)."
            ] }),
            /* @__PURE__ */ jsxs3("p", { children: [
              /* @__PURE__ */ jsx3("strong", { children: "Soluci\xF3n sugerida:" }),
              " ",
              holliday.electrolyteRecommendation
            ] }),
            /* @__PURE__ */ jsxs3("p", { className: "text-[11px] text-slate-500 dark:text-slate-400 italic pt-1 flex items-center space-x-1", children: [
              /* @__PURE__ */ jsx3(BookOpen3, { className: "w-3 h-3 flex-shrink-0" }),
              /* @__PURE__ */ jsx3("span", { children: holliday.citation })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-5", children: [
          /* @__PURE__ */ jsxs3("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs", children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsx3(Sparkles2, { className: "w-4 h-4 text-teal-600 dark:text-teal-400" }),
                /* @__PURE__ */ jsx3("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "Tasa de Infusi\xF3n de Glucosa (TIG)" })
              ] }),
              /* @__PURE__ */ jsx3(
                "span",
                {
                  className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${tig.status === "optimal" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300" : tig.status === "low" ? "bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300" : "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300"}`,
                  children: tig.status === "optimal" ? "\xD3ptimo" : tig.status === "low" ? "Bajo" : "Alto"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs3("div", { className: "flex items-baseline space-x-2", children: [
              /* @__PURE__ */ jsx3("span", { className: "text-3xl font-black text-slate-900 dark:text-white", children: tig.tigMgKgMin }),
              /* @__PURE__ */ jsx3("span", { className: "text-xs font-bold text-slate-500 dark:text-slate-400", children: "mg / kg / min" })
            ] }),
            /* @__PURE__ */ jsx3("p", { className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed", children: tig.interpretation }),
            /* @__PURE__ */ jsx3("p", { className: "text-[10px] text-slate-400 dark:text-slate-500 italic", children: tig.citation })
          ] }),
          /* @__PURE__ */ jsxs3("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-3 shadow-xs", children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2", children: [
                /* @__PURE__ */ jsx3(FlaskConical, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" }),
                /* @__PURE__ */ jsx3("h3", { className: "text-sm font-bold text-slate-900 dark:text-white", children: "TFGe Schwartz Pedi\xE1trica" })
              ] }),
              /* @__PURE__ */ jsxs3(
                "span",
                {
                  className: `px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${schwartz.requiresRenalAdjustment ? "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300" : "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300"}`,
                  children: [
                    "k = ",
                    schwartz.kFactorUsed
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs3("div", { className: "flex items-baseline space-x-2", children: [
              /* @__PURE__ */ jsx3("span", { className: "text-3xl font-black text-slate-900 dark:text-white", children: schwartz.egfrMlMin173m2 }),
              /* @__PURE__ */ jsx3("span", { className: "text-xs font-bold text-slate-500 dark:text-slate-400", children: "ml / min / 1.73m\xB2" })
            ] }),
            /* @__PURE__ */ jsx3("p", { className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed", children: schwartz.interpretation }),
            /* @__PURE__ */ jsx3("p", { className: "text-[10px] text-slate-400 dark:text-slate-500 italic", children: schwartz.citation })
          ] })
        ] })
      ] })
    ] }),
    subMode === "scales" && /* @__PURE__ */ jsxs3("div", { className: "space-y-6", children: [
      /* @__PURE__ */ jsx3("div", { className: "flex flex-wrap gap-2", children: CLINICAL_SCALES.map((scale) => /* @__PURE__ */ jsxs3(
        "button",
        {
          onClick: () => setActiveScaleId(scale.id),
          className: `px-4 py-2.5 rounded-2xl text-xs font-bold border transition-all min-h-[44px] flex items-center space-x-2 ${activeScale.id === scale.id ? "bg-sky-600 text-white border-sky-600 shadow-sm" : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800"}`,
          children: [
            /* @__PURE__ */ jsx3("span", { children: scale.shortName }),
            /* @__PURE__ */ jsx3(
              "span",
              {
                className: `text-[10px] px-2 py-0.5 rounded-full ${activeScale.id === scale.id ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`,
                children: scale.category
              }
            )
          ]
        },
        scale.id
      )) }),
      /* @__PURE__ */ jsxs3("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start", children: [
        /* @__PURE__ */ jsxs3("div", { className: "lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 space-y-5 shadow-xs", children: [
          /* @__PURE__ */ jsxs3("div", { className: "flex items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4", children: [
            /* @__PURE__ */ jsxs3("div", { children: [
              /* @__PURE__ */ jsx3("h2", { className: "text-base sm:text-lg font-bold text-slate-900 dark:text-white", children: activeScale.name }),
              /* @__PURE__ */ jsx3("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1", children: activeScale.description })
            ] }),
            /* @__PURE__ */ jsxs3(
              "button",
              {
                onClick: resetActiveScale,
                className: "flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 flex-shrink-0",
                children: [
                  /* @__PURE__ */ jsx3(RotateCcw, { className: "w-3.5 h-3.5" }),
                  /* @__PURE__ */ jsx3("span", { children: "Reiniciar" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx3("div", { className: "space-y-4", children: activeScale.parameters.map((param) => {
            const selectedVal = currentSelections[param.id] ?? param.options[0].score;
            return /* @__PURE__ */ jsxs3("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx3("label", { className: "block text-xs font-bold text-slate-800 dark:text-slate-200", children: param.label }),
              /* @__PURE__ */ jsx3("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: param.options.map((opt) => {
                const isSelected = selectedVal === opt.score;
                return /* @__PURE__ */ jsxs3(
                  "button",
                  {
                    onClick: () => handleSelectOption(param.id, opt.score),
                    className: `text-left px-3.5 py-2.5 rounded-xl border text-xs font-medium transition-all min-h-[44px] flex items-center justify-between gap-2 ${isSelected ? "bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-900 dark:text-sky-100 font-bold ring-1 ring-sky-500" : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"}`,
                    children: [
                      /* @__PURE__ */ jsx3("span", { className: "leading-snug", children: opt.text }),
                      /* @__PURE__ */ jsx3(
                        "span",
                        {
                          className: `px-2 py-0.5 rounded-lg text-[10px] font-black flex-shrink-0 ${isSelected ? "bg-sky-600 text-white" : "bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300"}`,
                          children: opt.score >= 0 ? `+${opt.score}` : opt.score
                        }
                      )
                    ]
                  },
                  `${param.id}-${opt.text}`
                );
              }) })
            ] }, param.id);
          }) })
        ] }),
        /* @__PURE__ */ jsxs3("div", { className: "lg:col-span-5 lg:sticky lg:top-24 space-y-4", children: [
          /* @__PURE__ */ jsxs3(
            "div",
            {
              className: `rounded-3xl border p-6 space-y-4 shadow-xs transition-colors ${interpStyle.container}`,
              children: [
                /* @__PURE__ */ jsxs3("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsx3("span", { className: "text-xs font-bold uppercase tracking-wider opacity-80", children: "Puntuaci\xF3n Total" }),
                  /* @__PURE__ */ jsxs3(
                    "span",
                    {
                      className: `px-4 py-1.5 rounded-2xl text-xl font-black shadow-xs ${interpStyle.badge}`,
                      children: [
                        totalScore,
                        " pts"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxs3("div", { className: "flex items-start space-x-3 pt-2 border-t border-black/10 dark:border-white/10", children: [
                  interpStyle.icon,
                  /* @__PURE__ */ jsxs3("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsx3("h3", { className: "text-base font-extrabold leading-snug", children: activeInterpretation.title }),
                    /* @__PURE__ */ jsxs3("p", { className: "text-xs sm:text-sm leading-relaxed opacity-90", children: [
                      /* @__PURE__ */ jsx3("strong", { children: "Conducta recomendada:" }),
                      " ",
                      activeInterpretation.action
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxs3("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-5 space-y-2 shadow-xs", children: [
            /* @__PURE__ */ jsxs3("div", { className: "flex items-center space-x-2 text-slate-700 dark:text-slate-200", children: [
              /* @__PURE__ */ jsx3(BookOpen3, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
              /* @__PURE__ */ jsx3("span", { className: "text-xs font-bold", children: "Referencia y Validaci\xF3n Cl\xEDnica" })
            ] }),
            /* @__PURE__ */ jsx3("p", { className: "text-xs text-slate-500 dark:text-slate-400 leading-relaxed", children: activeScale.citation })
          ] })
        ] })
      ] })
    ] })
  ] });
};

// src/views/StudyView.tsx
import { useState as useState3, useEffect as useEffect2, useMemo } from "react";
import {
  CheckCircle2 as CheckCircle23,
  XCircle as XCircle2,
  HelpCircle,
  RotateCw,
  Sparkles as Sparkles3,
  BookOpen as BookOpen4,
  Award,
  ArrowRight as ArrowRight2,
  Search as Search2,
  Filter,
  ChevronDown as ChevronDown2,
  ChevronUp as ChevronUp2,
  Layers,
  Brain,
  Zap,
  RotateCcw as RotateCcw2
} from "lucide-react";
import { Fragment as Fragment3, jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
var DOSING_QUIZ_QUESTIONS = [
  {
    id: "qz-1",
    scenario: "Lactante de 8 meses con peso de 8 kg y Otitis Media Aguda (OMA). Indicas Amoxicilina dosis alta (80 mg/kg/d\xEDa) cada 8 horas.",
    question: "Usando suspensi\xF3n de 250 mg / 5 ml, \xBFcu\xE1ntos mililitros (ml) le corresponden en CADA TOMA?",
    options: [
      { id: "a", text: "2.5 ml cada 8 horas", isCorrect: false },
      { id: "b", text: "4.3 ml cada 8 horas", isCorrect: true },
      { id: "c", text: "8.5 ml cada 8 horas", isCorrect: false },
      { id: "d", text: "12.8 ml cada 8 horas", isCorrect: false }
    ],
    mathBreakdown: "C\xE1lculo: 8 kg \xD7 80 mg/kg/d\xEDa = 640 mg/d\xEDa. Dividido en 3 tomas (c/8h) = 213.3 mg/toma. Regla de 3 con 250 mg/5 ml: (213.3 \xD7 5) / 250 = 4.26 ml \u2248 4.3 ml.",
    citation: "GPC CENETEC OMA M\xE9xico / AAP AOM Guideline"
  },
  {
    id: "qz-2",
    scenario: "Escolar de 10 a\xF1os con sobrepeso que pesa 50 kg y cursa con faringoamigdalitis aguda. Prescribes Amoxicilina calculada a 80 mg/kg/d\xEDa cada 8 horas.",
    question: "\xBFCu\xE1l es la conducta posol\xF3gica CORRECTA seg\xFAn la Regla del Techo de Adulto?",
    options: [
      {
        id: "a",
        text: "Dar 4000 mg/d\xEDa (1333 mg por toma) porque es estrictamente por peso",
        isCorrect: false
      },
      {
        id: "b",
        text: "Topar la dosis m\xE1xima a pauta de adulto (500 mg cada 8h o m\xE1x 3000 mg/d\xEDa)",
        isCorrect: true
      },
      {
        id: "c",
        text: "Reducir la dosis a la mitad de la pauta pedi\xE1trica est\xE1ndar",
        isCorrect: false
      },
      { id: "d", text: "Est\xE1 contraindicada la amoxicilina arriba de 40 kg", isCorrect: false }
    ],
    mathBreakdown: "C\xE1lculo por peso: 50 kg \xD7 80 = 4000 mg/d\xEDa, lo cual rebasa el techo m\xE1ximo de adulto (3000 mg/d\xEDa y 500-1000 mg/toma). Nunca exceder la dosis m\xE1xima de adulto.",
    citation: "AAP Pediatric Dosing Safety Standards (Adult Cap Rule)"
  },
  {
    id: "qz-3",
    scenario: "Reci\xE9n nacido de 12 d\xEDas de vida (3.3 kg) ingresa con sospecha de sepsis neonatal e ictericia fisiol\xF3gica en descenso.",
    question: "\xBFQu\xE9 antibi\xF3tico est\xE1 ESTRICTAMENTE CONTRAINDICADO por riesgo de kernicterus y precipitaci\xF3n c\xE1lcica?",
    options: [
      { id: "a", text: "Ampicilina IV", isCorrect: false },
      { id: "b", text: "Cefotaxima IV", isCorrect: false },
      { id: "c", text: "Ceftriaxona IV", isCorrect: true },
      { id: "d", text: "Amikacina IV con monitoreo", isCorrect: false }
    ],
    mathBreakdown: "La Ceftriaxona desplaza a la bilirrubina de su uni\xF3n a la alb\xFAmina s\xE9rica (riesgo de encefalopat\xEDa por hiperbilirrubinemia) y forma precipitados insolubles ceftriaxona-calcio en pulmones y ri\xF1ones neonatales.",
    citation: "FDA Black Box Warning / COFEPRIS / Red Book AAP"
  },
  {
    id: "qz-4",
    scenario: "Lactante de 4 meses (6 kg) acude con fiebre de 38.6 \xB0C post-vacunaci\xF3n. Su madre pregunta si puede darle Ibuprofeno en suspensi\xF3n que tiene en casa.",
    question: "\xBFQu\xE9 indicas respecto al antipir\xE9tico adecuado para esta edad?",
    options: [
      {
        id: "a",
        text: "Usar Paracetamol gotas 15 mg/kg/dosis; evitar Ibuprofeno en menores de 6 meses",
        isCorrect: true
      },
      { id: "b", text: "Alternar Ibuprofeno y Paracetamol cada 3 horas", isCorrect: false },
      { id: "c", text: "Dar \xC1cido Acetilsalic\xEDlico infantil 10 mg/kg", isCorrect: false },
      { id: "d", text: "Ibuprofeno a 20 mg/kg dosis \xFAnica", isCorrect: false }
    ],
    mathBreakdown: "El Ibuprofeno no se recomienda de rutina en lactantes < 6 meses por mayor riesgo de lesi\xF3n renal aguda y sangrado digestivo. Paracetamol a 15 mg/kg/toma (90 mg \u2248 0.9 ml de Tempra gotas 100mg/ml) es la 1\xAA elecci\xF3n.",
    citation: "AAP Fever & Antipyretic Use in Children / CENETEC M\xE9xico"
  },
  {
    id: "qz-5",
    scenario: "Preescolar de 14 kg requiere l\xEDquidos intravenosos basales de mantenimiento por ayuno preoperatorio.",
    question: "Seg\xFAn la f\xF3rmula de Holliday-Segar (100/50/20), \xBFcu\xE1l es su volumen total para 24 horas y velocidad de bomba?",
    options: [
      { id: "a", text: "1400 ml/d\xEDa (58.3 ml/h)", isCorrect: false },
      { id: "b", text: "1200 ml/d\xEDa (50 ml/h)", isCorrect: true },
      { id: "c", text: "1000 ml/d\xEDa (41.7 ml/h)", isCorrect: false },
      { id: "d", text: "1700 ml/d\xEDa (70.8 ml/h)", isCorrect: false }
    ],
    mathBreakdown: "Primeros 10 kg \xD7 100 ml = 1000 ml. Siguientes 4 kg \xD7 50 ml = 200 ml. Total = 1200 ml/d\xEDa. Dividido entre 24 h = 50 ml/hora (4-2-1: 4\xD710 + 2\xD74 = 48-50 ml/h).",
    citation: "Holliday MA, Segar WE / AAP Maintenance IV Fluids Guideline"
  }
];
var StudyView = ({
  cases,
  flashcards,
  pearls,
  customSources: _customSources,
  studyMode: _studyMode,
  studyStats,
  onRecordCaseResult,
  onIncrementCardsReviewed
}) => {
  const [subTab, setSubTab] = useState3("cases");
  const [currentCaseIndex, setCurrentCaseIndex] = useState3(0);
  const [selectedOptionId, setSelectedOptionId] = useState3(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState3(false);
  const [currentCardIndex, setCurrentCardIndex] = useState3(0);
  const [isCardFlipped, setIsCardFlipped] = useState3(false);
  const [srsFilter, setSrsFilter] = useState3("all");
  const [srsMap, setSrsMap] = useState3(() => {
    try {
      const saved = localStorage.getItem("estudi_srs_map");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  useEffect2(() => {
    try {
      localStorage.setItem("estudi_srs_map", JSON.stringify(srsMap));
    } catch {
    }
  }, [srsMap]);
  const [quizIdx, setQuizIdx] = useState3(0);
  const [quizSelectedOpt, setQuizSelectedOpt] = useState3(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState3(0);
  const [quizCompleted, setQuizCompleted] = useState3(false);
  const [pearlSearch, setPearlSearch] = useState3("");
  const [selectedPearlCategory, setSelectedPearlCategory] = useState3("all");
  const [expandedPearlId, setExpandedPearlId] = useState3(null);
  const activeCase = cases[currentCaseIndex % cases.length];
  const filteredCards = useMemo(() => {
    if (srsFilter === "pending") {
      const pending = flashcards.filter((c) => srsMap[c.id] !== "easy");
      return pending.length > 0 ? pending : flashcards;
    }
    if (srsFilter === "mastered") {
      const mastered = flashcards.filter((c) => srsMap[c.id] === "easy");
      return mastered.length > 0 ? mastered : flashcards;
    }
    return flashcards;
  }, [flashcards, srsFilter, srsMap]);
  const activeCard = filteredCards[currentCardIndex % filteredCards.length];
  const masteredCount = flashcards.filter((c) => srsMap[c.id] === "easy").length;
  const hardCount = flashcards.filter((c) => srsMap[c.id] === "hard").length;
  const handleSelectCaseOption = (optionId) => {
    if (isAnswerRevealed) return;
    setSelectedOptionId(optionId);
    setIsAnswerRevealed(true);
    const option = activeCase.options.find((o) => o.id === optionId);
    if (option) {
      onRecordCaseResult(option.isCorrect);
    }
  };
  const handleNextCase = () => {
    setSelectedOptionId(null);
    setIsAnswerRevealed(false);
    setCurrentCaseIndex((prev) => (prev + 1) % cases.length);
  };
  const handleRateCard = (level) => {
    setSrsMap((prev) => ({
      ...prev,
      [activeCard.id]: level
    }));
    onIncrementCardsReviewed();
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
  };
  const handleNextCard = () => {
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % filteredCards.length);
    onIncrementCardsReviewed();
  };
  const handlePrevCard = () => {
    setIsCardFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };
  const activeQuiz = DOSING_QUIZ_QUESTIONS[quizIdx];
  const handleSelectQuizOpt = (optId) => {
    if (quizSelectedOpt) return;
    setQuizSelectedOpt(optId);
    const opt = activeQuiz.options.find((o) => o.id === optId);
    if (opt?.isCorrect) {
      setQuizCorrectCount((c) => c + 1);
    }
  };
  const handleNextQuiz = () => {
    if (quizIdx + 1 >= DOSING_QUIZ_QUESTIONS.length) {
      setQuizCompleted(true);
    } else {
      setQuizIdx((i) => i + 1);
      setQuizSelectedOpt(null);
    }
  };
  const handleRestartQuiz = () => {
    setQuizIdx(0);
    setQuizSelectedOpt(null);
    setQuizCorrectCount(0);
    setQuizCompleted(false);
  };
  const filteredPearls = pearls.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(pearlSearch.toLowerCase()) || p.summary.toLowerCase().includes(pearlSearch.toLowerCase()) || p.diagnosticMethod.toLowerCase().includes(pearlSearch.toLowerCase());
    const matchesCategory = selectedPearlCategory === "all" || p.category === selectedPearlCategory;
    return matchesSearch && matchesCategory;
  });
  const categories = ["all", ...Array.from(new Set(pearls.map((p) => p.category)))];
  return /* @__PURE__ */ jsxs4("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24 md:pb-8 font-sans antialiased transition-colors", children: [
    /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between flex-wrap gap-2 transition-colors", children: [
      /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap rounded-xl bg-slate-100 dark:bg-slate-800 p-1 w-full lg:w-auto gap-1", children: [
        /* @__PURE__ */ jsxs4(
          "button",
          {
            onClick: () => setSubTab("cases"),
            className: `flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${subTab === "cases" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx4(Brain, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx4("span", { children: "Mini-Casos" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs4(
          "button",
          {
            onClick: () => setSubTab("flashcards"),
            className: `flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${subTab === "flashcards" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx4(Layers, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx4("span", { children: "Flashcards SRS" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs4(
          "button",
          {
            onClick: () => setSubTab("quiz_dosis"),
            className: `flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${subTab === "quiz_dosis" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx4(Zap, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx4("span", { children: "Quiz Express Dosis" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs4(
          "button",
          {
            onClick: () => setSubTab("pearls"),
            className: `flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold flex items-center justify-center space-x-1.5 transition-all cursor-pointer min-h-[38px] ${subTab === "pearls" ? "bg-sky-600 text-white shadow-sm" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx4(Sparkles3, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsx4("span", { children: "Perlas & Diagn\xF3stico" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-3 text-xs px-3 py-1 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700", children: [
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-1 text-slate-600 dark:text-slate-300", children: [
          /* @__PURE__ */ jsx4(Award, { className: "w-4 h-4 text-amber-500" }),
          /* @__PURE__ */ jsx4("span", { children: "Aciertos en casos:" }),
          /* @__PURE__ */ jsxs4("span", { className: "font-bold text-slate-900 dark:text-white", children: [
            studyStats.casesCorrect,
            " / ",
            studyStats.casesAnswered
          ] })
        ] }),
        /* @__PURE__ */ jsx4("span", { className: "text-slate-300 dark:text-slate-600", children: "\u2022" }),
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-1 text-slate-600 dark:text-slate-300", children: [
          /* @__PURE__ */ jsx4(BookOpen4, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" }),
          /* @__PURE__ */ jsx4("span", { children: "Tarjetas revisadas:" }),
          /* @__PURE__ */ jsx4("span", { className: "font-bold text-slate-900 dark:text-white", children: studyStats.cardsReviewed })
        ] })
      ] })
    ] }),
    subTab === "cases" && /* @__PURE__ */ jsx4("div", { className: "max-w-4xl mx-auto space-y-5", children: /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden transition-colors", children: [
      /* @__PURE__ */ jsxs4("div", { className: "bg-gradient-to-r from-sky-700 via-sky-600 to-teal-600 p-5 text-white", children: [
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center justify-between text-xs text-sky-100 mb-2", children: [
          /* @__PURE__ */ jsxs4("span", { className: "font-semibold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur", children: [
            "Caso ",
            currentCaseIndex + 1,
            " de ",
            cases.length
          ] }),
          /* @__PURE__ */ jsxs4("span", { children: [
            "Fuente: ",
            activeCase.sourceRef
          ] })
        ] }),
        /* @__PURE__ */ jsx4("h2", { className: "text-lg sm:text-xl font-bold tracking-tight text-white", children: activeCase.title }),
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-3 mt-2 text-xs text-sky-100", children: [
          /* @__PURE__ */ jsxs4("span", { children: [
            "Edad: ",
            /* @__PURE__ */ jsx4("strong", { className: "text-white", children: activeCase.ageDisplay })
          ] }),
          activeCase.weightKg && /* @__PURE__ */ jsxs4(Fragment3, { children: [
            /* @__PURE__ */ jsx4("span", { children: "\u2022" }),
            /* @__PURE__ */ jsxs4("span", { children: [
              "Peso: ",
              /* @__PURE__ */ jsxs4("strong", { className: "text-white", children: [
                activeCase.weightKg,
                " kg"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx4("span", { children: "\u2022" }),
          /* @__PURE__ */ jsxs4("span", { children: [
            "Sospecha: ",
            /* @__PURE__ */ jsx4("strong", { className: "text-white", children: activeCase.diagnosis })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "p-6 space-y-6", children: [
        /* @__PURE__ */ jsxs4("div", { className: "bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 leading-relaxed", children: [
          /* @__PURE__ */ jsx4("span", { className: "text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1", children: "Presentaci\xF3n Cl\xEDnica:" }),
          /* @__PURE__ */ jsx4("p", { children: activeCase.patientDescription })
        ] }),
        /* @__PURE__ */ jsxs4("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxs4("h3", { className: "text-base font-bold text-slate-900 dark:text-white flex items-start space-x-2", children: [
            /* @__PURE__ */ jsx4(HelpCircle, { className: "w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx4("span", { children: activeCase.question })
          ] }),
          /* @__PURE__ */ jsx4("div", { className: "space-y-2.5", children: activeCase.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            let optionStyle = "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200";
            if (isAnswerRevealed) {
              if (option.isCorrect) {
                optionStyle = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200 font-semibold ring-2 ring-emerald-500/20";
              } else if (isSelected && !option.isCorrect) {
                optionStyle = "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200 ring-2 ring-rose-500/20";
              } else {
                optionStyle = "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 opacity-60";
              }
            }
            return /* @__PURE__ */ jsxs4(
              "button",
              {
                disabled: isAnswerRevealed,
                onClick: () => handleSelectCaseOption(option.id),
                className: `w-full text-left p-4 rounded-2xl border-2 transition-all text-xs sm:text-sm flex items-start space-x-3 cursor-pointer ${optionStyle}`,
                children: [
                  /* @__PURE__ */ jsxs4("div", { className: "w-5 h-5 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold", children: [
                    isAnswerRevealed && option.isCorrect && /* @__PURE__ */ jsx4(CheckCircle23, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400" }),
                    isAnswerRevealed && isSelected && !option.isCorrect && /* @__PURE__ */ jsx4(XCircle2, { className: "w-5 h-5 text-rose-600 dark:text-rose-400" }),
                    !isAnswerRevealed && /* @__PURE__ */ jsx4("span", { className: "text-slate-500 dark:text-slate-400", children: option.id.toUpperCase().replace("OPT-", "") })
                  ] }),
                  /* @__PURE__ */ jsx4("span", { className: "flex-1 leading-relaxed", children: option.text })
                ]
              },
              option.id
            );
          }) })
        ] }),
        isAnswerRevealed && /* @__PURE__ */ jsxs4("div", { className: "space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800 animate-fadeIn", children: [
          selectedOptionId && /* @__PURE__ */ jsxs4("div", { className: "p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-900/60 text-xs text-sky-950 dark:text-sky-200 space-y-1", children: [
            /* @__PURE__ */ jsx4("span", { className: "font-bold block text-sm text-sky-900 dark:text-sky-300", children: "Explicaci\xF3n Cl\xEDnica Detallada:" }),
            /* @__PURE__ */ jsx4("p", { className: "leading-relaxed", children: activeCase.options.find((o) => o.id === selectedOptionId)?.explanation })
          ] }),
          /* @__PURE__ */ jsxs4("div", { className: "p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-950 dark:text-amber-200 flex items-start space-x-3", children: [
            /* @__PURE__ */ jsx4(Sparkles3, { className: "w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxs4("div", { children: [
              /* @__PURE__ */ jsx4("span", { className: "font-bold block text-amber-900 dark:text-amber-300 mb-0.5", children: "Perla del Caso:" }),
              /* @__PURE__ */ jsx4("p", { className: "leading-relaxed", children: activeCase.clinicalPearl })
            ] })
          ] }),
          /* @__PURE__ */ jsx4("div", { className: "flex justify-end pt-2", children: /* @__PURE__ */ jsxs4(
            "button",
            {
              onClick: handleNextCase,
              className: "px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md shadow-sky-600/30 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsx4("span", { children: "Siguiente Caso Cl\xEDnico" }),
                /* @__PURE__ */ jsx4(ArrowRight2, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] })
      ] })
    ] }) }),
    subTab === "flashcards" && /* @__PURE__ */ jsxs4("div", { className: "max-w-2xl mx-auto space-y-5", children: [
      /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-800 space-y-3 shadow-xs", children: [
        /* @__PURE__ */ jsxs4("div", { className: "flex flex-wrap items-center justify-between gap-2 text-xs", children: [
          /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-2", children: [
            /* @__PURE__ */ jsxs4("span", { className: "font-bold text-slate-800 dark:text-slate-100", children: [
              "Dominio: ",
              masteredCount,
              " / ",
              flashcards.length
            ] }),
            hardCount > 0 && /* @__PURE__ */ jsxs4("span", { className: "px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-bold text-[10px]", children: [
              hardCount,
              " dif\xEDcil",
              hardCount > 1 ? "es" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsx4("div", { className: "flex items-center space-x-1", children: [
            { id: "all", label: "Todas" },
            { id: "pending", label: "Por Repasar" },
            { id: "mastered", label: "Dominadas" }
          ].map((tab) => /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: () => {
                setSrsFilter(tab.id);
                setCurrentCardIndex(0);
                setIsCardFlipped(false);
              },
              className: `px-2.5 py-1 rounded-xl text-[11px] font-bold transition-colors cursor-pointer ${srsFilter === tab.id ? "bg-sky-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: tab.label
            },
            tab.id
          )) })
        ] }),
        /* @__PURE__ */ jsx4("div", { className: "w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden", children: /* @__PURE__ */ jsx4(
          "div",
          {
            className: "h-full bg-gradient-to-r from-sky-500 to-emerald-500 transition-all duration-300",
            style: {
              width: `${Math.round(masteredCount / Math.max(1, flashcards.length) * 100)}%`
            }
          }
        ) })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "flex items-center justify-between text-xs text-slate-500 dark:text-slate-400", children: [
        /* @__PURE__ */ jsxs4("span", { children: [
          "Tarjeta ",
          currentCardIndex % filteredCards.length + 1,
          " de ",
          filteredCards.length
        ] }),
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-2", children: [
          srsMap[activeCard.id] && /* @__PURE__ */ jsx4(
            "span",
            {
              className: `px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${srsMap[activeCard.id] === "easy" ? "bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300" : srsMap[activeCard.id] === "medium" ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300" : "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300"}`,
              children: srsMap[activeCard.id] === "easy" ? "Dominada" : srsMap[activeCard.id] === "medium" ? "En repaso" : "Dif\xEDcil"
            }
          ),
          /* @__PURE__ */ jsx4("span", { className: "font-medium bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700", children: activeCard.category })
        ] })
      ] }),
      /* @__PURE__ */ jsx4(
        "div",
        {
          onClick: () => setIsCardFlipped(!isCardFlipped),
          className: "cursor-pointer min-h-[340px] bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 flex flex-col justify-between hover:border-sky-400 dark:hover:border-sky-500 transition-all duration-200",
          children: !isCardFlipped ? (
            // ANVERSO (Frente)
            /* @__PURE__ */ jsxs4("div", { className: "flex-1 flex flex-col justify-between space-y-6", children: [
              /* @__PURE__ */ jsxs4("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsx4("span", { className: "text-[11px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-lg border border-sky-100 dark:border-sky-900/50", children: "Pregunta / Desaf\xEDo Cl\xEDnico" }),
                /* @__PURE__ */ jsx4(RotateCw, { className: "w-4 h-4 text-slate-400" })
              ] }),
              /* @__PURE__ */ jsx4("div", { className: "py-8", children: /* @__PURE__ */ jsx4("h3", { className: "text-lg sm:text-xl font-bold text-slate-900 dark:text-white text-center leading-relaxed", children: activeCard.front }) }),
              /* @__PURE__ */ jsxs4("div", { className: "text-center text-xs text-slate-400 dark:text-slate-500 flex items-center justify-center space-x-1.5", children: [
                /* @__PURE__ */ jsx4(RotateCw, { className: "w-3.5 h-3.5" }),
                /* @__PURE__ */ jsx4("span", { children: "Toca la tarjeta para voltear y ver la respuesta" })
              ] })
            ] })
          ) : (
            // REVERSO (Respuesta y Perlas)
            /* @__PURE__ */ jsxs4("div", { className: "flex-1 flex flex-col justify-between space-y-4 animate-fadeIn", children: [
              /* @__PURE__ */ jsxs4("div", { className: "flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2", children: [
                /* @__PURE__ */ jsx4("span", { className: "text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-lg border border-emerald-100 dark:border-emerald-900/50", children: "Respuesta & Dosificaci\xF3n" }),
                /* @__PURE__ */ jsx4(RotateCw, { className: "w-4 h-4 text-slate-400" })
              ] }),
              /* @__PURE__ */ jsxs4("div", { className: "space-y-3 text-xs text-slate-700 dark:text-slate-300", children: [
                /* @__PURE__ */ jsx4("h4", { className: "text-base font-bold text-slate-900 dark:text-white", children: activeCard.back.title }),
                /* @__PURE__ */ jsxs4("div", { className: "bg-sky-50 dark:bg-sky-950/50 p-2.5 rounded-xl border border-sky-100 dark:border-sky-900/60", children: [
                  /* @__PURE__ */ jsx4("span", { className: "font-bold text-sky-900 dark:text-sky-300 block mb-0.5", children: "Dosis Pedi\xE1trica:" }),
                  /* @__PURE__ */ jsx4("p", { children: activeCard.back.pediatricDose })
                ] }),
                /* @__PURE__ */ jsxs4("div", { className: "bg-slate-50 dark:bg-slate-800/60 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700", children: [
                  /* @__PURE__ */ jsx4("span", { className: "font-bold text-slate-900 dark:text-slate-100 block mb-0.5", children: "Dosis Adulto:" }),
                  /* @__PURE__ */ jsx4("p", { children: activeCard.back.adultDose })
                ] }),
                /* @__PURE__ */ jsxs4("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsx4("span", { className: "font-bold text-slate-800 dark:text-slate-200 block", children: "Puntos Clave:" }),
                  /* @__PURE__ */ jsx4("ul", { className: "list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400", children: activeCard.back.keyPoints.map((pt, i) => /* @__PURE__ */ jsx4("li", { children: pt }, i)) })
                ] }),
                /* @__PURE__ */ jsxs4("div", { className: "p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-200", children: [
                  /* @__PURE__ */ jsx4("span", { className: "font-bold block text-amber-900 dark:text-amber-300", children: "Perla M\xE9dica:" }),
                  /* @__PURE__ */ jsx4("p", { children: activeCard.back.pearl })
                ] })
              ] }),
              /* @__PURE__ */ jsx4("div", { className: "text-center text-xs text-slate-400 dark:text-slate-500 pt-2", children: /* @__PURE__ */ jsx4("span", { children: "Toca para volver a voltear" }) })
            ] })
          )
        }
      ),
      isCardFlipped ? /* @__PURE__ */ jsxs4("div", { className: "space-y-2 animate-fadeIn", children: [
        /* @__PURE__ */ jsx4("span", { className: "block text-center text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400", children: "\xBFQu\xE9 tan f\xE1cil recordaste esta dosis? (Repetici\xF3n Espaciada)" }),
        /* @__PURE__ */ jsxs4("div", { className: "grid grid-cols-3 gap-2.5", children: [
          /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: () => handleRateCard("hard"),
              className: "py-3 px-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 font-bold text-xs transition-all cursor-pointer min-h-[46px]",
              children: "Dif\xEDcil \xB7 Repetir"
            }
          ),
          /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: () => handleRateCard("medium"),
              className: "py-3 px-3 rounded-xl bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 dark:hover:bg-sky-900/60 border border-sky-200 dark:border-sky-800 text-sky-800 dark:text-sky-200 font-bold text-xs transition-all cursor-pointer min-h-[46px]",
              children: "Regular \xB7 Hoy"
            }
          ),
          /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: () => handleRateCard("easy"),
              className: "py-3 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-all cursor-pointer min-h-[46px]",
              children: "F\xE1cil \xB7 Dominada"
            }
          )
        ] })
      ] }) : /* @__PURE__ */ jsxs4("div", { className: "flex items-center justify-between gap-3", children: [
        /* @__PURE__ */ jsx4(
          "button",
          {
            onClick: handlePrevCard,
            className: "flex-1 py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs shadow-2xs transition-colors cursor-pointer min-h-[46px]",
            children: "Anterior"
          }
        ),
        /* @__PURE__ */ jsxs4(
          "button",
          {
            onClick: () => setIsCardFlipped(!isCardFlipped),
            className: "flex-1 py-3 px-4 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700 min-h-[46px]",
            children: [
              /* @__PURE__ */ jsx4(RotateCw, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsx4("span", { children: "Voltear" })
            ]
          }
        ),
        /* @__PURE__ */ jsx4(
          "button",
          {
            onClick: handleNextCard,
            className: "flex-1 py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/30 transition-colors cursor-pointer min-h-[46px]",
            children: "Siguiente"
          }
        )
      ] })
    ] }),
    subTab === "quiz_dosis" && /* @__PURE__ */ jsx4("div", { className: "max-w-3xl mx-auto space-y-5", children: !quizCompleted ? /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden transition-colors", children: [
      /* @__PURE__ */ jsxs4("div", { className: "bg-gradient-to-r from-indigo-600 via-sky-600 to-teal-600 p-5 text-white flex items-center justify-between flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsx4(Zap, { className: "w-5 h-5 text-amber-300" }),
          /* @__PURE__ */ jsx4("h2", { className: "text-base sm:text-lg font-extrabold", children: "Quiz Express de Dosificaci\xF3n y Seguridad" })
        ] }),
        /* @__PURE__ */ jsxs4("span", { className: "px-3 py-1 rounded-full bg-white/20 text-xs font-bold", children: [
          "Pregunta ",
          quizIdx + 1,
          " / ",
          DOSING_QUIZ_QUESTIONS.length
        ] })
      ] }),
      /* @__PURE__ */ jsxs4("div", { className: "p-6 space-y-5", children: [
        /* @__PURE__ */ jsx4("div", { className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed", children: activeQuiz.scenario }),
        /* @__PURE__ */ jsx4("h3", { className: "text-sm sm:text-base font-bold text-slate-900 dark:text-white", children: activeQuiz.question }),
        /* @__PURE__ */ jsx4("div", { className: "space-y-2.5", children: activeQuiz.options.map((opt) => {
          const isSelected = quizSelectedOpt === opt.id;
          let cls = "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200";
          if (quizSelectedOpt) {
            if (opt.isCorrect) {
              cls = "border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-100 font-bold";
            } else if (isSelected) {
              cls = "border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-100";
            } else {
              cls = "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-400 opacity-60";
            }
          }
          return /* @__PURE__ */ jsxs4(
            "button",
            {
              disabled: !!quizSelectedOpt,
              onClick: () => handleSelectQuizOpt(opt.id),
              className: `w-full text-left p-4 rounded-2xl border-2 text-xs sm:text-sm flex items-center justify-between gap-3 transition-all cursor-pointer min-h-[48px] ${cls}`,
              children: [
                /* @__PURE__ */ jsx4("span", { children: opt.text }),
                quizSelectedOpt && opt.isCorrect && /* @__PURE__ */ jsx4(CheckCircle23, { className: "w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" }),
                quizSelectedOpt && isSelected && !opt.isCorrect && /* @__PURE__ */ jsx4(XCircle2, { className: "w-5 h-5 text-rose-600 dark:text-rose-400 flex-shrink-0" })
              ]
            },
            opt.id
          );
        }) }),
        quizSelectedOpt && /* @__PURE__ */ jsxs4("div", { className: "space-y-4 pt-3 border-t border-slate-200 dark:border-slate-800 animate-fadeIn", children: [
          /* @__PURE__ */ jsxs4("div", { className: "p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/50 border border-sky-200 dark:border-sky-800/70 text-xs sm:text-sm text-sky-950 dark:text-sky-100 space-y-1.5", children: [
            /* @__PURE__ */ jsx4("span", { className: "font-extrabold block text-sky-800 dark:text-sky-300", children: "Desglose Matem\xE1tico y Razonamiento Cl\xEDnico:" }),
            /* @__PURE__ */ jsx4("p", { className: "leading-relaxed", children: activeQuiz.mathBreakdown }),
            /* @__PURE__ */ jsxs4("p", { className: "text-[11px] opacity-75 italic pt-1", children: [
              "Fuente: ",
              activeQuiz.citation
            ] })
          ] }),
          /* @__PURE__ */ jsx4("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxs4(
            "button",
            {
              onClick: handleNextQuiz,
              className: "px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs flex items-center space-x-2 shadow-md cursor-pointer",
              children: [
                /* @__PURE__ */ jsx4("span", { children: quizIdx + 1 >= DOSING_QUIZ_QUESTIONS.length ? "Ver Resultado Final" : "Siguiente Pregunta" }),
                /* @__PURE__ */ jsx4(ArrowRight2, { className: "w-4 h-4" })
              ]
            }
          ) })
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 text-center space-y-5 shadow-md animate-fadeIn", children: [
      /* @__PURE__ */ jsx4("div", { className: "w-16 h-16 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 mx-auto flex items-center justify-center", children: /* @__PURE__ */ jsx4(Award, { className: "w-9 h-9" }) }),
      /* @__PURE__ */ jsxs4("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsx4("h2", { className: "text-2xl font-black text-slate-900 dark:text-white", children: "\xA1Quiz Express Completado!" }),
        /* @__PURE__ */ jsxs4("p", { className: "text-sm text-slate-600 dark:text-slate-300", children: [
          "Obtuviste",
          " ",
          /* @__PURE__ */ jsxs4("strong", { className: "text-sky-600 dark:text-sky-400", children: [
            quizCorrectCount,
            " de ",
            DOSING_QUIZ_QUESTIONS.length
          ] }),
          " ",
          "aciertos (",
          Math.round(quizCorrectCount / DOSING_QUIZ_QUESTIONS.length * 100),
          "%)."
        ] })
      ] }),
      /* @__PURE__ */ jsxs4(
        "button",
        {
          onClick: handleRestartQuiz,
          className: "inline-flex items-center space-x-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md cursor-pointer",
          children: [
            /* @__PURE__ */ jsx4(RotateCcw2, { className: "w-4 h-4" }),
            /* @__PURE__ */ jsx4("span", { children: "Repetir Quiz Express" })
          ]
        }
      )
    ] }) }),
    subTab === "pearls" && /* @__PURE__ */ jsxs4("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxs4("div", { className: "bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row gap-3 transition-colors", children: [
        /* @__PURE__ */ jsxs4("div", { className: "relative flex-1", children: [
          /* @__PURE__ */ jsx4(Search2, { className: "w-4 h-4 text-slate-400 absolute left-3 top-3" }),
          /* @__PURE__ */ jsx4(
            "input",
            {
              type: "text",
              value: pearlSearch,
              onChange: (e) => setPearlSearch(e.target.value),
              placeholder: "Buscar por f\xE1rmaco, s\xEDntoma, metodolog\xEDa diagn\xF3stica...",
              className: "w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
            }
          )
        ] }),
        /* @__PURE__ */ jsxs4("div", { className: "flex items-center space-x-2 overflow-x-auto pb-1 sm:pb-0", children: [
          /* @__PURE__ */ jsx4(Filter, { className: "w-4 h-4 text-slate-400 flex-shrink-0" }),
          categories.map((cat) => /* @__PURE__ */ jsx4(
            "button",
            {
              onClick: () => setSelectedPearlCategory(cat),
              className: `px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${selectedPearlCategory === cat ? "bg-sky-600 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,
              children: cat === "all" ? "Todas" : cat
            },
            cat
          ))
        ] })
      ] }),
      /* @__PURE__ */ jsx4("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: filteredPearls.map((pearl) => {
        const isExpanded = expandedPearlId === pearl.id;
        return /* @__PURE__ */ jsxs4(
          "div",
          {
            className: "bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm space-y-3 hover:border-sky-300 dark:hover:border-sky-500 transition-colors",
            children: [
              /* @__PURE__ */ jsxs4("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ jsxs4("div", { children: [
                  /* @__PURE__ */ jsx4("span", { className: "text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/60 px-2 py-0.5 rounded border border-sky-100 dark:border-sky-900/50", children: pearl.category }),
                  /* @__PURE__ */ jsx4("h4", { className: "text-sm font-bold text-slate-900 dark:text-white mt-1 leading-snug", children: pearl.title })
                ] }),
                pearl.evidenceLevel && /* @__PURE__ */ jsx4("span", { className: "text-[10px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-medium border border-slate-200 dark:border-slate-700", children: pearl.evidenceLevel })
              ] }),
              /* @__PURE__ */ jsx4("p", { className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium", children: pearl.summary }),
              /* @__PURE__ */ jsxs4("div", { className: "bg-sky-50/60 dark:bg-sky-950/40 p-3 rounded-xl border border-sky-100 dark:border-sky-900/60 text-xs text-sky-950 dark:text-sky-200", children: [
                /* @__PURE__ */ jsx4("span", { className: "font-bold block text-sky-900 dark:text-sky-300 mb-0.5", children: "Metodolog\xEDa Diagn\xF3stica & Criterios:" }),
                /* @__PURE__ */ jsx4("p", { className: "leading-relaxed", children: pearl.diagnosticMethod })
              ] }),
              isExpanded && /* @__PURE__ */ jsxs4("div", { className: "space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs animate-fadeIn", children: [
                /* @__PURE__ */ jsx4("span", { className: "font-bold text-slate-800 dark:text-slate-200 block", children: "Recomendaciones Terap\xE9uticas:" }),
                /* @__PURE__ */ jsx4("ul", { className: "list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300", children: pearl.treatmentPointers.map((ptr, i) => /* @__PURE__ */ jsx4("li", { children: ptr }, i)) }),
                /* @__PURE__ */ jsxs4("div", { className: "pt-1 text-[11px] text-slate-400 dark:text-slate-500", children: [
                  "Fuente: ",
                  pearl.source
                ] })
              ] }),
              /* @__PURE__ */ jsxs4(
                "button",
                {
                  onClick: () => setExpandedPearlId(isExpanded ? null : pearl.id),
                  className: "text-xs font-semibold text-sky-600 dark:text-sky-400 hover:text-sky-800 dark:hover:text-sky-300 flex items-center space-x-1 pt-1 cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsx4("span", { children: isExpanded ? "Ver menos" : "Ver pautas terap\xE9uticas y fuentes" }),
                    isExpanded ? /* @__PURE__ */ jsx4(ChevronUp2, { className: "w-3.5 h-3.5" }) : /* @__PURE__ */ jsx4(ChevronDown2, { className: "w-3.5 h-3.5" })
                  ]
                }
              )
            ]
          },
          pearl.id
        );
      }) })
    ] })
  ] });
};

// src/views/SettingsView.tsx
import { useState as useState4 } from "react";
import {
  Settings as Settings2,
  Link as LinkIcon,
  FileText as FileText2,
  Upload,
  Plus,
  Trash2,
  Check as Check2,
  ExternalLink,
  Download,
  RotateCcw as RotateCcw3,
  ShieldCheck,
  BookMarked,
  Sun as Sun2,
  Moon as Moon2
} from "lucide-react";
import { Fragment as Fragment4, jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
var SettingsView = ({
  settings,
  setSettings,
  sources,
  onAddSource,
  onRemoveSource,
  onToggleSourceActive,
  onResetToDefaults,
  isDarkMode,
  toggleDarkMode
}) => {
  const [newTitle, setNewTitle] = useState4("");
  const [newType, setNewType] = useState4("link");
  const [newContent, setNewContent] = useState4("");
  const [newTags, setNewTags] = useState4("");
  const [isFormOpen, setIsFormOpen] = useState4(false);
  const [notification, setNotification] = useState4(null);
  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3e3);
  };
  const handleCreateSource = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      alert("Por favor introduce un t\xEDtulo y el enlace o contenido.");
      return;
    }
    const tagsArray = newTags.split(",").map((t) => t.trim()).filter((t) => t.length > 0);
    onAddSource({
      title: newTitle.trim(),
      type: newType,
      urlOrContent: newContent.trim(),
      tags: tagsArray.length > 0 ? tagsArray : ["Personal"],
      active: true,
      studyPriority: "high"
    });
    setNewTitle("");
    setNewContent("");
    setNewTags("");
    setIsFormOpen(false);
    showNotification("\xA1Fuente bibliogr\xE1fica guardada exitosamente en tu navegador!");
  };
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result;
      setNewTitle(file.name.replace(/\.[^/.]+$/, ""));
      setNewType("file");
      setNewContent(text || "");
      setNewTags("Archivo, Documento");
      setIsFormOpen(true);
    };
    reader.readAsText(file);
  };
  const handleExportJSON = () => {
    const data = {
      exportDate: (/* @__PURE__ */ new Date()).toISOString(),
      settings,
      sources
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `estudi_bibliografia_${(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification("Archivo de respaldo exportado.");
  };
  return /* @__PURE__ */ jsxs5("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24 md:pb-8 font-sans antialiased", children: [
    notification && /* @__PURE__ */ jsxs5("div", { className: "fixed top-20 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl text-xs flex items-center space-x-2 border border-slate-700 animate-fadeIn", children: [
      /* @__PURE__ */ jsx5(Check2, { className: "w-4 h-4 text-emerald-400" }),
      /* @__PURE__ */ jsx5("span", { children: notification })
    ] }),
    /* @__PURE__ */ jsx5("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between flex-wrap gap-4", children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsx5("div", { className: "w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/50", children: isDarkMode ? /* @__PURE__ */ jsx5(Moon2, { className: "w-5 h-5 text-indigo-400" }) : /* @__PURE__ */ jsx5(Sun2, { className: "w-5 h-5 text-amber-500" }) }),
        /* @__PURE__ */ jsxs5("div", { children: [
          /* @__PURE__ */ jsx5("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: "Apariencia de Estudi" }),
          /* @__PURE__ */ jsx5("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: "Alterna entre Modo Claro y Modo Oscuro para reducir la fatiga visual en guardias nocturnas" })
        ] })
      ] }),
      toggleDarkMode && /* @__PURE__ */ jsx5(
        "button",
        {
          onClick: toggleDarkMode,
          className: `px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${isDarkMode ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500" : "bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200"}`,
          children: isDarkMode ? /* @__PURE__ */ jsxs5(Fragment4, { children: [
            /* @__PURE__ */ jsx5(Sun2, { className: "w-4 h-4 text-amber-300" }),
            /* @__PURE__ */ jsx5("span", { children: "Modo Oscuro Activo" })
          ] }) : /* @__PURE__ */ jsxs5(Fragment4, { children: [
            /* @__PURE__ */ jsx5(Moon2, { className: "w-4 h-4 text-slate-600" }),
            /* @__PURE__ */ jsx5("span", { children: "Activar Modo Oscuro" })
          ] })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxs5("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors", children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ jsx5("div", { className: "w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center", children: /* @__PURE__ */ jsx5(Settings2, { className: "w-5 h-5" }) }),
        /* @__PURE__ */ jsxs5("div", { children: [
          /* @__PURE__ */ jsx5("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: "Metodolog\xEDa de Estudio y Preferencias" }),
          /* @__PURE__ */ jsx5("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: "Configura c\xF3mo interact\xFAa la aplicaci\xF3n con tus fuentes y c\xE1lculos" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs5("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 pt-2", children: [
        /* @__PURE__ */ jsxs5("div", { className: "p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-3", children: [
          /* @__PURE__ */ jsx5("label", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block", children: "Alcance de Fuentes de Estudio:" }),
          /* @__PURE__ */ jsxs5("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs5("label", { className: "flex items-start space-x-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-400 dark:hover:border-sky-500 transition-colors", children: [
              /* @__PURE__ */ jsx5(
                "input",
                {
                  type: "radio",
                  name: "studyMode",
                  checked: settings.studyMode === "all",
                  onChange: () => setSettings((s) => ({ ...s, studyMode: "all" })),
                  className: "mt-0.5 text-sky-600 focus:ring-sky-500"
                }
              ),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("span", { className: "text-xs font-bold text-slate-900 dark:text-slate-100 block", children: "Combinar con base m\xE9dica predeterminada (Recomendado)" }),
                /* @__PURE__ */ jsx5("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 leading-snug block mt-0.5", children: "Utiliza las gu\xEDas cl\xEDnicas oficiales (AAP, IDSA, GPC) complementadas con tu bibliograf\xEDa personal." })
              ] })
            ] }),
            /* @__PURE__ */ jsxs5("label", { className: "flex items-start space-x-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-400 dark:hover:border-sky-500 transition-colors", children: [
              /* @__PURE__ */ jsx5(
                "input",
                {
                  type: "radio",
                  name: "studyMode",
                  checked: settings.studyMode === "custom_only",
                  onChange: () => setSettings((s) => ({ ...s, studyMode: "custom_only" })),
                  className: "mt-0.5 text-sky-600 focus:ring-sky-500"
                }
              ),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("span", { className: "text-xs font-bold text-slate-900 dark:text-slate-100 block", children: "Estudiar exclusivamente de mis fuentes" }),
                /* @__PURE__ */ jsx5("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 leading-snug block mt-0.5", children: "Prioriza \xFAnicamente los art\xEDculos, enlaces y res\xFAmenes que hayas agregado en tu gestor." })
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs5("div", { className: "p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-3 flex flex-col justify-between", children: [
          /* @__PURE__ */ jsxs5("div", { children: [
            /* @__PURE__ */ jsx5("label", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block mb-2", children: "Seguridad y Estimaciones:" }),
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700", children: [
              /* @__PURE__ */ jsxs5("div", { className: "pr-3", children: [
                /* @__PURE__ */ jsx5("span", { className: "text-xs font-bold text-slate-900 dark:text-slate-100 block", children: "Auto-estimar peso seg\xFAn edad" }),
                /* @__PURE__ */ jsx5("span", { className: "text-[11px] text-slate-500 dark:text-slate-400 leading-tight block mt-0.5", children: "Aplica f\xF3rmulas pedi\xE1tricas de Nelson/APLS si no se especifica el peso." })
              ] }),
              /* @__PURE__ */ jsx5(
                "input",
                {
                  type: "checkbox",
                  checked: settings.autoEstimateWeight,
                  onChange: (e) => setSettings((s) => ({ ...s, autoEstimateWeight: e.target.checked })),
                  className: "w-4 h-4 text-sky-600 rounded border-slate-300 dark:border-slate-600 focus:ring-sky-500 cursor-pointer"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs5("div", { className: "p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-100 dark:border-sky-900/60 text-sky-900 dark:text-sky-200 text-[11px] flex items-start space-x-2", children: [
            /* @__PURE__ */ jsx5(ShieldCheck, { className: "w-4 h-4 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsx5("span", { children: "El Techo M\xE1ximo de Adulto est\xE1 activado permanentemente en el motor para evitar sobredosis en ni\xF1os." })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs5("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors", children: [
      /* @__PURE__ */ jsxs5("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
        /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-3", children: [
          /* @__PURE__ */ jsx5("div", { className: "w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center", children: /* @__PURE__ */ jsx5(BookMarked, { className: "w-5 h-5" }) }),
          /* @__PURE__ */ jsxs5("div", { children: [
            /* @__PURE__ */ jsx5("h2", { className: "text-base font-bold text-slate-900 dark:text-white", children: "Bibliograf\xEDa y Fuentes Personales" }),
            /* @__PURE__ */ jsx5("p", { className: "text-xs text-slate-500 dark:text-slate-400", children: "Guarda enlaces a art\xEDculos, res\xFAmenes o sube archivos de gu\xEDas m\xE9dicas" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-2", children: [
          /* @__PURE__ */ jsxs5("label", { className: "px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors border border-slate-200 dark:border-slate-700", children: [
            /* @__PURE__ */ jsx5(Upload, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsx5("span", { children: "Subir Archivo" }),
            /* @__PURE__ */ jsx5(
              "input",
              {
                type: "file",
                accept: ".txt,.md,.json,.csv",
                onChange: handleFileUpload,
                className: "hidden"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs5(
            "button",
            {
              onClick: () => setIsFormOpen(!isFormOpen),
              className: "px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md shadow-sky-600/20 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ jsx5(Plus, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsx5("span", { children: "Agregar Fuente" })
              ]
            }
          )
        ] })
      ] }),
      isFormOpen && /* @__PURE__ */ jsxs5(
        "form",
        {
          onSubmit: handleCreateSource,
          className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4 animate-fadeIn",
          children: [
            /* @__PURE__ */ jsx5("h3", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider", children: "Nueva Referencia Bibliogr\xE1fica" }),
            /* @__PURE__ */ jsxs5("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [
              /* @__PURE__ */ jsxs5("div", { className: "sm:col-span-2", children: [
                /* @__PURE__ */ jsx5("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1", children: "T\xEDtulo de la gu\xEDa, art\xEDculo o ficha cl\xEDnica" }),
                /* @__PURE__ */ jsx5(
                  "input",
                  {
                    type: "text",
                    required: true,
                    value: newTitle,
                    onChange: (e) => setNewTitle(e.target.value),
                    placeholder: "Ej. Gu\xEDa Sanford: Dosificaci\xF3n de Ceftriaxona en Sepsis",
                    className: "w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxs5("div", { children: [
                /* @__PURE__ */ jsx5("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1", children: "Tipo de Formato" }),
                /* @__PURE__ */ jsxs5(
                  "select",
                  {
                    value: newType,
                    onChange: (e) => setNewType(e.target.value),
                    className: "w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none",
                    children: [
                      /* @__PURE__ */ jsx5("option", { value: "link", children: "Enlace Web (URL)" }),
                      /* @__PURE__ */ jsx5("option", { value: "note", children: "Nota / Resumen de Texto" }),
                      /* @__PURE__ */ jsx5("option", { value: "file", children: "Archivo de Documento" })
                    ]
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1", children: newType === "link" ? "URL del Enlace (https://...)" : "Contenido / Resumen cl\xEDnico del art\xEDculo o gu\xEDa" }),
              newType === "link" ? /* @__PURE__ */ jsx5(
                "input",
                {
                  type: "url",
                  required: true,
                  value: newContent,
                  onChange: (e) => setNewContent(e.target.value),
                  placeholder: "https://pubmed.ncbi.nlm.nih.gov/...",
                  className: "w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                }
              ) : /* @__PURE__ */ jsx5(
                "textarea",
                {
                  required: true,
                  rows: 4,
                  value: newContent,
                  onChange: (e) => setNewContent(e.target.value),
                  placeholder: "Pega aqu\xED los criterios diagn\xF3sticos, dosis de hospital o perlas cl\xEDnicas...",
                  className: "w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("label", { className: "block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1", children: "Etiquetas (separadas por coma)" }),
              /* @__PURE__ */ jsx5(
                "input",
                {
                  type: "text",
                  value: newTags,
                  onChange: (e) => setNewTags(e.target.value),
                  placeholder: "Pediatr\xEDa, Urgencias, Antibi\xF3ticos",
                  className: "w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs5("div", { className: "flex justify-end space-x-2 pt-1", children: [
              /* @__PURE__ */ jsx5(
                "button",
                {
                  type: "button",
                  onClick: () => setIsFormOpen(false),
                  className: "px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors",
                  children: "Cancelar"
                }
              ),
              /* @__PURE__ */ jsx5(
                "button",
                {
                  type: "submit",
                  className: "px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors cursor-pointer",
                  children: "Guardar Fuente"
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsx5("div", { className: "space-y-3", children: sources.length === 0 ? /* @__PURE__ */ jsx5("div", { className: "p-8 text-center text-slate-400 dark:text-slate-500 text-xs border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl", children: "No tienes fuentes personalizadas guardadas. Agrega un enlace o nota para estudiar de ella." }) : sources.map((source) => /* @__PURE__ */ jsxs5(
        "div",
        {
          className: `p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${source.active ? "bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-500 shadow-2xs" : "bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 opacity-60"}`,
          children: [
            /* @__PURE__ */ jsxs5("div", { className: "flex items-start space-x-3 flex-1 min-w-0", children: [
              /* @__PURE__ */ jsx5("div", { className: "w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5 border border-sky-100 dark:border-sky-900/50", children: source.type === "link" ? /* @__PURE__ */ jsx5(LinkIcon, { className: "w-4 h-4" }) : /* @__PURE__ */ jsx5(FileText2, { className: "w-4 h-4" }) }),
              /* @__PURE__ */ jsxs5("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-2 flex-wrap", children: [
                  /* @__PURE__ */ jsx5("h4", { className: "text-xs font-bold text-slate-900 dark:text-white truncate", children: source.title }),
                  /* @__PURE__ */ jsx5("span", { className: "text-[10px] font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300", children: source.type })
                ] }),
                source.type === "link" ? /* @__PURE__ */ jsxs5(
                  "a",
                  {
                    href: source.urlOrContent,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "text-xs text-sky-600 dark:text-sky-400 hover:underline flex items-center space-x-1 mt-1 truncate",
                    children: [
                      /* @__PURE__ */ jsx5("span", { className: "truncate", children: source.urlOrContent }),
                      /* @__PURE__ */ jsx5(ExternalLink, { className: "w-3 h-3 flex-shrink-0" })
                    ]
                  }
                ) : /* @__PURE__ */ jsx5("p", { className: "text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-relaxed", children: source.urlOrContent }),
                /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap gap-1 mt-2", children: [
                  source.tags.map((tag, i) => /* @__PURE__ */ jsx5(
                    "span",
                    {
                      className: "text-[10px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full",
                      children: tag
                    },
                    i
                  )),
                  /* @__PURE__ */ jsxs5("span", { className: "text-[10px] text-slate-400 dark:text-slate-500 self-center ml-1", children: [
                    "Agregado: ",
                    source.addedAt
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxs5("div", { className: "flex items-center space-x-2 flex-shrink-0", children: [
              /* @__PURE__ */ jsx5(
                "button",
                {
                  onClick: () => onToggleSourceActive(source.id),
                  title: source.active ? "Desactivar fuente" : "Activar fuente",
                  className: `p-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${source.active ? "bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300" : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"}`,
                  children: /* @__PURE__ */ jsx5(Check2, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsx5(
                "button",
                {
                  onClick: () => onRemoveSource(source.id),
                  title: "Eliminar de mi biblioteca",
                  className: "p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer",
                  children: /* @__PURE__ */ jsx5(Trash2, { className: "w-3.5 h-3.5" })
                }
              )
            ] })
          ]
        },
        source.id
      )) })
    ] }),
    /* @__PURE__ */ jsxs5("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
      /* @__PURE__ */ jsx5("h3", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider", children: "Respaldo de Datos y Restablecimiento" }),
      /* @__PURE__ */ jsxs5("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxs5(
          "button",
          {
            onClick: handleExportJSON,
            className: "px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer",
            children: [
              /* @__PURE__ */ jsx5(Download, { className: "w-4 h-4 text-slate-500 dark:text-slate-400" }),
              /* @__PURE__ */ jsx5("span", { children: "Exportar Bibliograf\xEDa y Ajustes (JSON)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs5(
          "button",
          {
            onClick: () => {
              if (window.confirm(
                "\xBFSeguro que deseas restablecer todos los valores cl\xEDnicos y fuentes predeterminadas?"
              )) {
                onResetToDefaults();
                showNotification("Valores restablecidos por defecto.");
              }
            },
            className: "px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/80 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center space-x-2 transition-colors ml-auto cursor-pointer",
            children: [
              /* @__PURE__ */ jsx5(RotateCcw3, { className: "w-4 h-4 text-rose-500 dark:text-rose-400" }),
              /* @__PURE__ */ jsx5("span", { children: "Restablecer Valores de F\xE1brica" })
            ]
          }
        )
      ] })
    ] })
  ] });
};

// src/views/PediatricStagesView.tsx
import { useState as useState5 } from "react";

// src/data/pediatricStagesData.ts
var PEDIATRIC_STAGES = [
  {
    id: "neonato",
    name: "Neonato / Reci\xE9n Nacido",
    ageRangeDisplay: "0 a 28 d\xEDas de vida",
    minMonths: 0,
    maxMonths: 0.92,
    // 28 días
    badgeColor: "from-amber-500 to-orange-500",
    overview: "Periodo de m\xE1xima vulnerabilidad biol\xF3gica y adaptaci\xF3n cardiorrespiratoria, metab\xF3lica y t\xE9rmica extrauterina. Requiere estricta vigilancia de somatometr\xEDa, termorregulaci\xF3n y tamizajes oportunos.",
    milestones: [
      {
        title: "Somatometr\xEDa y Transici\xF3n Normal",
        items: [
          "Peso al nacer promedio en M\xE9xico: 2,800 g a 3,600 g. Longitud promedio: 48 a 52 cm. Per\xEDmetro cef\xE1lico: 33 a 35 cm.",
          "P\xE9rdida de peso fisiol\xF3gica: 5% al 10% del peso al nacer en los primeros 3 a 5 d\xEDas; debe recuperarse hacia el d\xEDa 10-14 de vida.",
          "Expulsi\xF3n de meconio en las primeras 24-48 horas, seguido de evacuaciones de transici\xF3n y heces pastosas amarillentas con grumos (oro viejo)."
        ]
      },
      {
        title: "Reflejos Arcaicos Primarios",
        items: [
          "Reflejo de Moro (sobresalto sim\xE9trico y abducci\xF3n/extensi\xF3n de brazos).",
          "Succi\xF3n y b\xFAsqueda vigorosa (evaluar acople al pez\xF3n).",
          "Prensi\xF3n palmar y plantar firme.",
          "Marcha autom\xE1tica y reflejo t\xF3nico del cuello (esgrimista)."
        ]
      }
    ],
    dailyCare: [
      {
        category: "Alimentaci\xF3n y Termorregulaci\xF3n",
        recommendations: [
          "Lactancia Materna Exclusiva a libre demanda (m\xEDnimo 8 a 12 tomas en 24 horas; no espaciar m\xE1s de 3 horas las tomas los primeros d\xEDas).",
          "Mantener temperatura ambiente adecuada (22-24 \xB0C) y vestir con una capa m\xE1s de ropa que el adulto para evitar hipotermia.",
          "T\xE9cnica de Sue\xF1o Seguro: Siempre boca arriba (dec\xFAbito supino), sobre colch\xF3n firme, sin almohadas, peluches ni cobijas sueltas para prevenir el S\xEDndrome de Muerte S\xFAbita del Lactante (SMSL)."
        ]
      },
      {
        category: "Higiene y Tamizajes Obligatorios en M\xE9xico",
        recommendations: [
          "Cura del mu\xF1\xF3n umbilical: Mantenerlo limpio y SECO al aire; no aplicar alcohol, ung\xFCentos ni fajeros. Cae espont\xE1neamente entre los 7 y 15 d\xEDas.",
          "Tamiz Neonatal Metab\xF3lico: Toma obligatoria por punci\xF3n en tal\xF3n entre el 3\xB0 y 5\xB0 d\xEDa de vida (detecta hipotiroidismo cong\xE9nito, fenilcetonuria, hiperplasia suprarrenal cong\xE9nita, fibrosis qu\xEDstica, galactosemia).",
          "Tamiz Auditivo Neonatal: En las primeras semanas de vida mediante emisiones otoac\xFAsticas."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Ictericia Neonatal Fisiol\xF3gica vs Patol\xF3gica",
        description: "Aparece despu\xE9s de las 24 horas de vida, pico a los 3-5 d\xEDas y desciende a las 2 semanas por inmadurez transitoria de la enzima glucuroniltransferasa.",
        warningSigns: [
          "Ictericia en las primeras 24 horas de vida (siempre patol\xF3gica)",
          "Tinte ict\xE9rico por debajo de las rodillas (Zona V de Kramer)",
          "Coluria o heces ac\xF3licas (blancas)",
          "Somnolencia marcada o rechazo al alimento"
        ]
      },
      {
        name: "Sepsis Neonatal Temprana / Tard\xEDa",
        description: "Infecci\xF3n sist\xE9mica bacteriana (Streptococcus agalactiae, E. coli, Listeria monocytogenes). Cl\xEDnica sutil.",
        warningSigns: [
          "Inestabilidad t\xE9rmica (hipotermia o fiebre)",
          "Dificultad respiratoria (taquipnea > 60 rpm, quejido, aleteo)",
          "Llenado capilar > 2 segundos, palidez o cianosis",
          "Letargo e hipoton\xEDa"
        ]
      }
    ],
    vaccines: [
      {
        name: "BCG (Bacilo de Calmette-Gu\xE9rin)",
        disease: "Tuberculosis men\xEDngea y miliar grave",
        routeAndDose: "0.1 ml v\xEDa intrad\xE9rmica estricta en el deltoides del brazo derecho.",
        scheduleMexico: "Dosis \xFAnica al nacer o en el primer contacto antes de cumplir el a\xF1o.",
        contraindications: "Peso < 2,000 g, inmunodeficiencia cong\xE9nita o adquirida grave, fiebre alta.",
        notes: "Deja una p\xE1pula que evoluciona a n\xF3dulo, \xFAlcera y costra caracter\xEDstica en 6-12 semanas. No manipular.",
        citation: "Manual del Vacunador 2024, Centro Nacional para la Salud de la Infancia y la Adolescencia (CENAPRECE) / Secretar\xEDa de Salud de M\xE9xico."
      },
      {
        name: "Hepatitis B (Recombinante)",
        disease: "Infecci\xF3n por Virus de Hepatitis B y transmisi\xF3n perinatal",
        routeAndDose: "0.5 ml v\xEDa intramuscular en la cara anterolateral del muslo izquierdo.",
        scheduleMexico: "1\xAA dosis al nacer (primeras 24-48 horas de vida). Si pesa < 2000 g se aplica pero no cuenta en el esquema de 3 dosis.",
        contraindications: "Alergia severa a componentes de la levadura.",
        notes: "Crucial para prevenir el estado de portador cr\xF3nico y cirrosis hep\xE1tica.",
        citation: "Lineamientos del Programa de Vacunaci\xF3n Universal, Secretar\xEDa de Salud M\xE9xico."
      }
    ],
    citations: [
      "Lineamientos Generales del Programa de Vacunaci\xF3n Universal 2024-2026, CENAPRECE / Secretar\xEDa de Salud M\xE9xico.",
      "NOM-031-SSA2-1999: Para la atenci\xF3n a la salud del ni\xF1o.",
      "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Control y Seguimiento del Reci\xE9n Nacido Sano en el Primer Nivel de Atenci\xF3n, CENETEC M\xE9xico."
    ]
  },
  {
    id: "lactante-menor",
    ageRangeDisplay: "1 a 12 meses",
    name: "Lactante Menor",
    minMonths: 0.93,
    maxMonths: 12,
    badgeColor: "from-sky-500 to-blue-600",
    overview: "Fase de m\xE1ximo ritmo de crecimiento som\xE1tico y maduraci\xF3n neurol\xF3gica de la vida posnatal. Duplica el peso al nacer a los 5 meses y lo triplica a los 12 meses. Inicio de la alimentaci\xF3n complementaria a los 6 meses.",
    milestones: [
      {
        title: "Hitos del Neurodesarrollo y Psicomotricidad",
        items: [
          "2 meses: Sonrisa social responsiva, fija la mirada en rostros y emite gorjeos.",
          "3-4 meses: Sost\xE9n cef\xE1lico firme completo en prono, agarre espont\xE1neo de objetos, desaparici\xF3n gradual de reflejos arcaicos.",
          "6 meses: Sedestaci\xF3n con tr\xEDpode o apoyo, pasa objetos de una mano a otra, balbuceo monosil\xE1bico (da-da, ba-ba).",
          "8-9 meses: Sedestaci\xF3n sin apoyo independiente, gateo coordinado, pinza digital inferior (pulgar-lateral). Angustia de separaci\xF3n frente a extra\xF1os.",
          '10-12 meses: Pinza fina madura (pulgar-\xEDndice), bipedestaci\xF3n con apoyo, primeros pasos, dice "mam\xE1/pap\xE1" con sentido espec\xEDfico.'
        ]
      }
    ],
    dailyCare: [
      {
        category: "Lactancia y Alimentaci\xF3n Complementaria (Ablactaci\xF3n)",
        recommendations: [
          "0 a 6 meses: Lactancia materna exclusiva (o f\xF3rmula infantil de inicio si hay contraindicaci\xF3n m\xE9dica absoluta).",
          "A los 6 meses cumplidos: Iniciar Alimentaci\xF3n Complementaria perceptiva. Introducir alimentos ricos en hierro biodisponible (carne de res, pollo, huevo, leguminosas, verduras y frutas).",
          "Prohibiciones estrictas antes de los 12 meses: CERO sal a\xF1adida, CERO az\xFAcar, CERO miel de abeja (riesgo de botulismo infantil por Clostridium botulinum), y CERO leche entera de vaca (riesgo de microhemorragias digestivas y sobrecarga de solutos renal)."
        ]
      },
      {
        category: "Suplementaci\xF3n y Prevenci\xF3n",
        recommendations: [
          "Suplementaci\xF3n con Vitamina D (400 UI/d\xEDa) en lactantes con lactancia materna para prevenci\xF3n de raquitismo.",
          "Suplementaci\xF3n con Hierro elemental profil\xE1ctico en prematuros y lactantes de t\xE9rmino a partir del 4\xB0-6\xB0 mes seg\xFAn evaluaci\xF3n m\xE9dica.",
          "Limpieza bucal de enc\xEDas con gasa h\xFAmeda y cepillado dental suave con pasta fluorada (1000 ppm, tama\xF1o grano de arroz) desde la erupci\xF3n del primer diente."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Bronquiolitis Aguda",
        description: "Primer episodio de dificultad respiratoria con sibilancias y estertores en menor de 2 a\xF1os, causado principalmente por Virus Sincicial Respiratorio (VSR).",
        warningSigns: [
          "Tiraje subcostal e intercostal marcado",
          "Rechazo del alimento por fatiga",
          "Cianosis peribucal",
          "Pausas de apnea (com\xFAn en menores de 2 meses)"
        ]
      },
      {
        name: "Otitis Media Aguda (OMA)",
        description: "Infecci\xF3n bacteriana del o\xEDdo medio facilitada por la anatom\xEDa corta y horizontalizada de la trompa de Eustaquio en el lactante.",
        warningSigns: [
          "Fiebre de inicio brusco",
          "Llanto inconsolable nocturno",
          "Tirarse de la oreja afectada o frot\xE1rsela",
          "Otorrea purulenta"
        ]
      }
    ],
    vaccines: [
      {
        name: "Hexavalente Acelular (DPaT + VIP + Hib + HepB)",
        disease: "Difteria, Tos ferina acelular, T\xE9tanos, Poliovirus inactivado, Haemophilus influenzae tipo b y Hepatitis B",
        routeAndDose: "0.5 ml v\xEDa intramuscular profunda en cara anterolateral del muslo.",
        scheduleMexico: "3 dosis: a los 2, 4 y 6 meses de edad (con refuerzo a los 18 meses).",
        contraindications: "Encefalopat\xEDa en los 7 d\xEDas posteriores a una dosis previa de vacuna con componente de tos ferina.",
        notes: "Sustituy\xF3 a la pentavalente en M\xE9xico ofreciendo mayor perfil de seguridad por ser acelular.",
        citation: "Lineamientos de Vacunaci\xF3n Universal, CENAPRECE / Secretar\xEDa de Salud M\xE9xico."
      },
      {
        name: "Rotavirus (Atenuada Oral)",
        disease: "Gastroenteritis grave por Rotavirus y deshidrataci\xF3n",
        routeAndDose: "V\xEDa oral estricta.",
        scheduleMexico: "2 dosis: a los 2 y 4 meses de edad (fecha l\xEDmite de 1\xAA dosis: 14 semanas 6 d\xEDas; fecha l\xEDmite de \xFAltima dosis: 7 meses 29 d\xEDas).",
        contraindications: "Antecedente de invaginaci\xF3n intestinal, malformaci\xF3n gastrointestinal cong\xE9nita no corregida, inmunodeficiencia combinada grave.",
        notes: "No aplicar despu\xE9s de los 8 meses cumplidos por riesgo aumentado de invaginaci\xF3n intestinal.",
        citation: "Manual del Vacunador, Secretar\xEDa de Salud de M\xE9xico."
      },
      {
        name: "Neumoc\xF3cica Conjugada 13-valente",
        disease: "Neumon\xEDa bacteriana, meningitis y bacteriemia por Streptococcus pneumoniae",
        routeAndDose: "0.5 ml v\xEDa intramuscular en muslo.",
        scheduleMexico: "2 dosis iniciales (2 y 4 meses) con refuerzo a los 12 meses.",
        contraindications: "Reacci\xF3n anafil\xE1ctica previa.",
        notes: "Esquema nacional 2 + 1 de alta costo-efectividad.",
        citation: "Consejo Nacional de Vacunaci\xF3n (CONAVA) M\xE9xico."
      },
      {
        name: "Influenza Estacional (Inactivada)",
        disease: "Influenza tipos A y B estacionales",
        routeAndDose: "0.25 ml intramuscular en muslo.",
        scheduleMexico: "A los 6 meses la 1\xAA dosis; 2\xAA dosis a las 4 semanas de la primera. Luego anual en campa\xF1a invernal.",
        contraindications: "Alergia anafil\xE1ctica grave al huevo comprobada.",
        notes: "En menores de 9 a\xF1os que se vacunan por primera vez se requieren forzosamente dos dosis espaciadas por 4 semanas.",
        citation: "CENAPRECE / SSA M\xE9xico."
      }
    ],
    citations: [
      "Manual de Vacunaci\xF3n de M\xE9xico 2024, Centro Nacional para la Salud de la Infancia y la Adolescencia (CENAPRECE).",
      "NOM-031-SSA2-1999: Para la atenci\xF3n a la salud del ni\xF1o y del adolescente.",
      "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Manejo de la Bronquiolitis Aguda en Ni\xF1os, CENETEC M\xE9xico."
    ]
  },
  {
    id: "lactante-mayor",
    name: "Lactante Mayor",
    ageRangeDisplay: "12 a 24 meses (1 a 2 a\xF1os)",
    minMonths: 12.01,
    maxMonths: 24,
    badgeColor: "from-emerald-500 to-teal-600",
    overview: 'Transici\xF3n hacia la independencia motora y el juego simb\xF3lico. Desaceleraci\xF3n relativa del crecimiento f\xEDsico y reducci\xF3n del apetito ("anorexia fisiol\xF3gica del lactante"). Cierre completo de fontanela anterior.',
    milestones: [
      {
        title: "Hitos Psicomotores y del Lenguaje",
        items: [
          "12-15 meses: Marcha independiente estable, agacharse y ponerse de pie sin apoyo, dice 3 a 5 palabras claras adem\xE1s de mam\xE1/pap\xE1.",
          "18 meses: Sube escaleras tomado de una mano, corre con torpeza, come con cuchara, reconoce partes del cuerpo, vocabulario de 10 a 20 palabras.",
          '24 meses: Salta con ambos pies, sube y baja escaleras pelda\xF1o a pelda\xF1o, combina frases de dos palabras ("quiero agua"), comprende \xF3rdenes sencillas de 2 pasos.'
        ]
      }
    ],
    dailyCare: [
      {
        category: "Nutrici\xF3n y Prevenci\xF3n de Anemia",
        recommendations: [
          "Integraci\xF3n al men\xFA familiar saludable (3 comidas principales y 2 colaciones nutritivas).",
          "Limitar la leche a m\xE1ximo 500 ml al d\xEDa (evita la saciedad por l\xEDquidos y la anemia microc\xEDtica por deficiencia de hierro).",
          "Fomentar el uso de vaso entrenador y descontinuar el biber\xF3n a los 12-15 meses para prevenir caries del biber\xF3n y maloclusi\xF3n dental."
        ]
      },
      {
        category: "Seguridad en el Hogar y Estimulaci\xF3n",
        recommendations: [
          "Prevenci\xF3n de quemaduras (mantener mangos de sartenes hacia adentro, agua caliente < 49 \xB0C).",
          "Protecci\xF3n en cubetas y aljibes: Nunca dejar botes o cubetas con agua (los ni\xF1os pueden caer de cabeza y ahogarse en 10 cm de l\xEDquido).",
          "Pantallas electr\xF3nicas: La OMS y la Academia Mexicana de Pediatr\xEDa recomiendan CERO exposici\xF3n a pantallas (m\xF3viles, tablets, TV) hasta los 2 a\xF1os."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Laringotraque\xEDtis Aguda (Crup Viral)",
        description: "Edema subgl\xF3tico inducido por Virus Parainfluenza. Frecuencia m\xE1xima entre los 6 meses y 3 a\xF1os.",
        warningSigns: [
          "Estridor inspiratorio audible en reposo",
          "Tos perruna / met\xE1lica de foca",
          "Tiraje supraesternal",
          "Dificultad para deglutir l\xEDquidos"
        ]
      },
      {
        name: "Intoxicaciones e Ingesta de Cuerpos Extra\xF1os",
        description: "Pico de exploraci\xF3n oral del entorno. Riesgo de ingesta de c\xE1usticos, pilas de bot\xF3n e imanes.",
        warningSigns: [
          "Sialorrea s\xFAbita (babeo)",
          "Estridor o sibilancia unilateral s\xFAbita",
          "Negativa a tragar s\xF3lidos"
        ]
      }
    ],
    vaccines: [
      {
        name: "SRP (Triple Viral: Sarampi\xF3n, Rub\xE9ola, Parotiditis)",
        disease: "Sarampi\xF3n, Rub\xE9ola y Parotiditis",
        routeAndDose: "0.5 ml v\xEDa subcut\xE1nea en regi\xF3n deltoidea del brazo izquierdo.",
        scheduleMexico: "1\xAA dosis a los 12 meses. En el nuevo esquema de M\xE9xico: 2\xAA dosis a los 18 meses (reemplazando el esquema antiguo de 6 a\xF1os).",
        contraindications: "Inmunodeficiencia celular primaria, anafilaxia previa, embarazo, tratamiento con dosis altas de esteroides sist\xE9micos.",
        notes: "Clave para frenar brotes importados de sarampi\xF3n en las Am\xE9ricas.",
        citation: "Lineamientos T\xE9cnicos para la Vacunaci\xF3n con SRP, CENAPRECE / Secretar\xEDa de Salud M\xE9xico."
      },
      {
        name: "Neumoc\xF3cica Conjugada (Refuerzo)",
        disease: "Refuerzo de inmunidad contra neumococo",
        routeAndDose: "0.5 ml intramuscular.",
        scheduleMexico: "Dosis de refuerzo a los 12 meses de edad.",
        contraindications: "Reacci\xF3n grave previa.",
        notes: "Garantiza memoria inmunol\xF3gica prolongada.",
        citation: "Consejo Nacional de Vacunaci\xF3n (CONAVA)."
      },
      {
        name: "Hexavalente Acelular (Refuerzo)",
        disease: "Refuerzo DPaT + VIP + Hib + HepB",
        routeAndDose: "0.5 ml intramuscular en brazo o muslo.",
        scheduleMexico: "4\xAA dosis (refuerzo) a los 18 meses de edad.",
        contraindications: "Reacci\xF3n anafil\xE1ctica.",
        notes: "Protecci\xF3n sostenida contra tos ferina y t\xE9tanos.",
        citation: "CENAPRECE / SSA M\xE9xico."
      }
    ],
    citations: [
      "Lineamientos Generales del Programa de Vacunaci\xF3n Universal, CENAPRECE M\xE9xico.",
      "NOM-008-SSA3-2017: Tratamiento integral del sobrepeso y la obesidad en la infancia.",
      "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Prevenci\xF3n y Diagn\xF3stico Oportuno de la Anemia por Deficiencia de Hierro, IMSS/CENETEC."
    ]
  },
  {
    id: "preescolar",
    name: "Preescolar",
    ageRangeDisplay: "2 a 5 a\xF1os",
    minMonths: 24.01,
    maxMonths: 71.9,
    badgeColor: "from-teal-500 to-cyan-600",
    overview: "Periodo de socializaci\xF3n activa, juego estructurado y refinamiento de la motricidad fina y gruesa. Dentici\xF3n primaria completa (20 piezas). Control de esf\xEDnteres diurno y nocturno.",
    milestones: [
      {
        title: "Desarrollo F\xEDsico y Neurocognitivo",
        items: [
          "Ganancia regular de aproximadamente 2 kg de peso y 6 a 8 cm de talla por a\xF1o.",
          "3 a\xF1os: Control de esf\xEDnteres diurno (se quita el pa\xF1al), sube escaleras alternando pies, copia un c\xEDrculo, construye torres de 9 cubos, lenguaje con frases completas comprensible para extra\xF1os.",
          "4 a\xF1os: Se viste con poca ayuda, salta en un pie, dibuja una figura humana con 3 partes, utiliza pronombres y tiempos verbales.",
          "5 a\xF1os: Salta la cuerda, dibuja figura humana con cuerpo completo y 6 partes, cuenta hasta 10, sigue reglas de juegos sencillos."
        ]
      }
    ],
    dailyCare: [
      {
        category: "Higiene Bucal y H\xE1bitos Saludables",
        recommendations: [
          "Cepillado dental supervisado m\xEDnimo 2 veces al d\xEDa con pasta fluorada (1000 a 1450 ppm de fl\xFAor, tama\xF1o de un ch\xEDcharo).",
          "Sue\xF1o reparador: 10 a 13 horas en 24 horas (incluyendo siesta hasta los 3-4 a\xF1os).",
          "Pantallas recreativas: M\xE1ximo 1 hora al d\xEDa de contenido educativo de alta calidad supervisado por un adulto."
        ]
      },
      {
        category: "Alimentaci\xF3n y Actividad F\xEDsica",
        recommendations: [
          "Evitar bebidas azucaradas, jugos procesados y alimentos ultraprocesados (sellos de advertencia en M\xE9xico).",
          "Garantizar al menos 180 minutos de actividades f\xEDsicas variadas repartidas a lo largo del d\xEDa, con al menos 60 minutos de intensidad moderada a vigorosa."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Faringoamigdalitis Estreptoc\xF3cica (EBHGA)",
        description: "Infecci\xF3n por Streptococcus pyogenes. Poco com\xFAn antes de los 3 a\xF1os; m\xE1xima incidencia a partir de los 4-5 a\xF1os.",
        warningSigns: [
          "Fiebre s\xFAbita > 38.5 \xB0C sin tos ni rinorrea",
          "Exudado amigdalino blanquecino",
          "Adenopat\xEDas cervicales anteriores dolorosas",
          "Petequias en paladar blando"
        ]
      },
      {
        name: "Asma Infantil / Sibilancias Recurrentes",
        description: "Hiperreactividad bronquial desencadenada por virus respiratorios, al\xE9rgenos o cambios de temperatura.",
        warningSigns: [
          "Tos seca nocturna o tras el esfuerzo",
          "Sibilancias espiratorias audibles",
          "Dificultad para correr o jugar sin agitarse"
        ]
      }
    ],
    vaccines: [
      {
        name: "DPT (Difteria, Tos ferina de c\xE9lulas enteras, T\xE9tanos)",
        disease: "Refuerzo contra difteria, t\xE9tanos y tos ferina",
        routeAndDose: "0.5 ml intramuscular profunda en brazo izquierdo.",
        scheduleMexico: "Dosis \xFAnica de refuerzo a los 4 a\xF1os de edad cumplidos.",
        contraindications: "Enfermedad neurol\xF3gica progresiva, antecedentes de convulsiones no controladas.",
        notes: "Frecuente reacci\xF3n local (eritema y dolor en sitio de punci\xF3n) y febr\xEDcula que cede con paracetamol.",
        citation: "Manual del Vacunador, Secretar\xEDa de Salud de M\xE9xico."
      },
      {
        name: "Influenza Estacional (Anual)",
        disease: "Influenza tipos A y B",
        routeAndDose: "0.5 ml intramuscular.",
        scheduleMexico: "Dosis anual en periodo de campa\xF1a invernal hasta los 59 meses de edad (4 a\xF1os 11 meses).",
        contraindications: "Alergia grave comprobada.",
        notes: "Poblaci\xF3n diana prioritaria en M\xE9xico.",
        citation: "CENAPRECE / SSA M\xE9xico."
      }
    ],
    citations: [
      "Lineamientos del Programa de Vacunaci\xF3n Universal, CENAPRECE / SSA M\xE9xico.",
      "NOM-008-SSA3-2017: Para el tratamiento integral del sobrepeso y la obesidad en M\xE9xico.",
      "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Manejo de la Faringoamigdalitis Aguda, CENETEC M\xE9xico."
    ]
  },
  {
    id: "escolar",
    name: "Escolar",
    ageRangeDisplay: "6 a 11 a\xF1os",
    minMonths: 72,
    maxMonths: 143.9,
    badgeColor: "from-indigo-500 to-purple-600",
    overview: "Crecimiento f\xEDsico lineal y continuo. Inicio del recambio dentario mixto (erupci\xF3n del primer molar permanente a los 6 a\xF1os). Desarrollo del pensamiento l\xF3gico formal, lectoescritura y socializaci\xF3n amplia.",
    milestones: [
      {
        title: "Desarrollo Som\xE1tico y Psicol\xF3gico",
        items: [
          "Ganancia de 3 a 3.5 kg de peso y unos 5 a 6 cm de talla por a\xF1o.",
          "P\xE9rdida de dientes deciduos e inicio de dentici\xF3n permanente.",
          "Desarrollo de habilidades motrices complejas (deportes, montar bicicleta, nataci\xF3n, escritura caligr\xE1fica).",
          "Pensamiento operacional concreto seg\xFAn Piaget: comprensi\xF3n de causa-efecto, conservaci\xF3n de volumen y n\xFAmero."
        ]
      }
    ],
    dailyCare: [
      {
        category: "Salud Visual, Auditiva y Postural",
        recommendations: [
          "Tamizaje visual anual mediante Carta de Snellen en la escuela o consultorio para detecci\xF3n precoz de miop\xEDa o astigmatismo.",
          "Cuidado postural: Peso de la mochila escolar no debe superar el 10% del peso corporal del ni\xF1o.",
          "Revisi\xF3n odontol\xF3gica semestral y aplicaci\xF3n de selladores de fosetas y fisuras en molares definitivos para prevenci\xF3n de caries."
        ]
      },
      {
        category: "Prevenci\xF3n de Obesidad Infantil en M\xE9xico",
        recommendations: [
          "M\xE9xico tiene uno de los \xEDndices m\xE1s altos de sobrepeso y obesidad infantil en el mundo (ENSANUT). Reemplazar refrescos por agua simple purificada.",
          "Al menos 60 minutos diarios de actividad f\xEDsica aer\xF3bica vigorosa.",
          "Limitar el tiempo de pantalla no acad\xE9mico a un m\xE1ximo de 2 horas al d\xEDa."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Sobrepeso y Obesidad Pedi\xE1trica",
        description: "Percentil de IMC \u2265 85 (sobrepeso) o \u2265 97 (obesidad) seg\xFAn criterios OMS/NOM-008-SSA3.",
        warningSigns: [
          "Acantosis nigricans en cuello o axilas (resistencia a la insulina)",
          "Genu valgo o dolor de rodillas/cadera",
          "Apnea obstructiva del sue\xF1o (ronquido nocturno)"
        ]
      },
      {
        name: "Traumatismos Dentales y Fracturas",
        description: "Lesiones deportivas o en el patio de recreo. Frecuente avulsi\xF3n o luxaci\xF3n de incisivos centrales.",
        warningSigns: [
          "Diente avulsionado permanente (conservar en leche o soluci\xF3n salina fr\xEDa y acudir de inmediato al odont\xF3logo)"
        ]
      }
    ],
    vaccines: [
      {
        name: "VPH (Virus del Papiloma Humano)",
        disease: "C\xE1ncer cervicouterino, verrugas anogenitales y lesiones precancerosas",
        routeAndDose: "0.5 ml v\xEDa intramuscular en deltoides.",
        scheduleMexico: "En M\xE9xico: Dosis \xFAnica en ni\xF1as que cursan el 5\xB0 grado de primaria o de 11 a\xF1os no escolarizadas (seg\xFAn lineamiento actualizado de la Secretar\xEDa de Salud).",
        contraindications: "Antecedente de hipersensibilidad grave.",
        notes: "Alt\xEDsima eficacia preventiva cuando se aplica antes del inicio de la vida sexual.",
        citation: "Estrategia Nacional de Vacunaci\xF3n contra VPH, Secretar\xEDa de Salud de M\xE9xico / CENAPRECE."
      },
      {
        name: "Refuerzos de Esquema Atrasado (SRP / Td)",
        disease: "Puesta al d\xEDa en esquemas incompletos",
        routeAndDose: "Seg\xFAn vacuna faltante.",
        scheduleMexico: "Verificar Cartilla Nacional de Salud y completar esquemas pendientes.",
        contraindications: "Espec\xEDficas de cada biol\xF3gico.",
        notes: "Todo escolar debe contar con 2 dosis documentadas de SRP.",
        citation: "CENAPRECE / SSA M\xE9xico."
      }
    ],
    citations: [
      "Encuesta Nacional de Salud y Nutrici\xF3n (ENSANUT Continua), Instituto Nacional de Salud P\xFAblica (INSP) M\xE9xico.",
      "NOM-008-SSA3-2017: Para el tratamiento integral del sobrepeso y la obesidad en M\xE9xico.",
      "Lineamientos para la Vacunaci\xF3n contra VPH, Secretar\xEDa de Salud M\xE9xico."
    ]
  },
  {
    id: "adolescente",
    name: "Adolescente",
    ageRangeDisplay: "12 a 18 a\xF1os",
    minMonths: 144,
    maxMonths: 216,
    badgeColor: "from-violet-600 to-pink-600",
    overview: "Transici\xF3n biopsicosocial hacia la vida adulta. Estir\xF3n puberal r\xE1pido (Peak Height Velocity), maduraci\xF3n gonadal completa seg\xFAn estadios de Tanner, reconfiguraci\xF3n neurobiol\xF3gica y b\xFAsqueda de identidad.",
    milestones: [
      {
        title: "Maduraci\xF3n F\xEDsica y Puberal (Escala de Tanner)",
        items: [
          "Mujeres: Telarquia (aparici\xF3n de bot\xF3n mamario, 9-11 a\xF1os), pubarquia, y menarquia (primera menstruaci\xF3n, promedio 12.5 a\xF1os en M\xE9xico, 2 a\xF1os post-telarquia).",
          "Hombres: Crecimiento testicular (> 4 ml en orquid\xF3metro de Prader, 11-12 a\xF1os), crecimiento del pene, cambio de tono de voz y espermarquia (13-14 a\xF1os).",
          "Estir\xF3n puberal: Las mujeres crecen en promedio 20-25 cm y los hombres 25-30 cm durante toda la pubertad."
        ]
      }
    ],
    dailyCare: [
      {
        category: "Salud Sexual y Reproductiva Confidencial",
        recommendations: [
          "Consejer\xEDa m\xE9dica confidencial sobre m\xE9todos anticonceptivos de barrera (preservativo) para prevenci\xF3n dual de embarazo no planificado e Infecciones de Transmisi\xF3n Sexual (ITS).",
          "Educaci\xF3n sobre consentimiento, diversidad y relaciones interpersonales respetuosas."
        ]
      },
      {
        category: "Salud Mental y Prevenci\xF3n de Adicciones",
        recommendations: [
          "Tamizaje activo de s\xEDntomas de depresi\xF3n, ansiedad y riesgo suicida en cada consulta m\xE9dica.",
          "Detecci\xF3n de Trastornos de la Conducta Alimentaria (TCA: Anorexia nerviosa, Bulimia, Trastorno por atrac\xF3n).",
          "Prevenci\xF3n del consumo de vapeadores/cigarrillos electr\xF3nicos, tabaco, alcohol y otras sustancias."
        ]
      }
    ],
    commonIllnesses: [
      {
        name: "Acn\xE9 Vulgar Inflamatorio",
        description: "Enfermedad inflamatoria de la unidad piloseb\xE1cea mediada por andr\xF3genos y Cutibacterium acnes.",
        warningSigns: [
          "Lesiones noduloqu\xEDsticas profundas con riesgo de cicatrizaci\xF3n permanente (indica derivaci\xF3n para tratamiento con retinoides orales)"
        ]
      },
      {
        name: "Dismenorrea Primaria / Trastornos Menstruales",
        description: "Dolor p\xE9lvico espasm\xF3dico mediado por exceso de prostaglandinas endometriales durante ciclos ovulatorios.",
        warningSigns: [
          "Dolor severo incapacitante que no cede con AINEs (sospechar endometriosis)",
          "Sangrado uterino anormal o amenorrea secundaria > 3 meses"
        ]
      }
    ],
    vaccines: [
      {
        name: "Td (T\xE9tanos y Difteria)",
        disease: "T\xE9tanos neonatal/del adulto y difteria",
        routeAndDose: "0.5 ml intramuscular en deltoides.",
        scheduleMexico: "Refuerzo a partir de los 15 a\xF1os de edad, y posteriormente una dosis cada 10 a\xF1os.",
        contraindications: "Reacci\xF3n anafil\xE1ctica.",
        notes: "Vital en caso de heridas cortopunzantes contaminadas con tierra o metales.",
        citation: "Manual del Vacunador M\xE9xico, Secretar\xEDa de Salud."
      },
      {
        name: "Hepatitis B (Rescate en Adolescentes)",
        disease: "Virus de Hepatitis B",
        routeAndDose: "1.0 ml (dosis de adulto) intramuscular.",
        scheduleMexico: "Para adolescentes sin esquema previo: 2 dosis con intervalo de 1 mes (o pauta de 3 dosis: 0, 1 y 6 meses).",
        contraindications: "Alergia grave.",
        notes: "Previene hepatitis cr\xF3nica en poblaci\xF3n sexualmente activa.",
        citation: "Lineamientos CENAPRECE / SSA M\xE9xico."
      },
      {
        name: "VPH (Rescate en Rezagadas)",
        disease: "Virus del Papiloma Humano",
        routeAndDose: "0.5 ml intramuscular.",
        scheduleMexico: "Adolescentes mujeres de 12 a 15 a\xF1os no vacunadas previamente en primaria.",
        contraindications: "Hipersensibilidad grave.",
        notes: "Campa\xF1a de mitigaci\xF3n del rezago en M\xE9xico.",
        citation: "Secretar\xEDa de Salud de M\xE9xico."
      }
    ],
    citations: [
      "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Atenci\xF3n Integral a la Salud de la y el Adolescente en el Primer Nivel de Atenci\xF3n, CENETEC M\xE9xico.",
      "Manual de Vacunaci\xF3n de M\xE9xico, Consejo Nacional de Vacunaci\xF3n (CONAVA) / CENAPRECE.",
      "Estrategia Mundial para la Salud de la Mujer, el Ni\xF1o y el Adolescente (OMS)."
    ]
  }
];

// src/views/PediatricStagesView.tsx
import { Baby as Baby2, Sparkles as Sparkles4, AlertCircle, Syringe, BookOpen as BookOpen5, Heart, ChevronRight } from "lucide-react";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
var PediatricStagesView = ({ patient }) => {
  const patientAgeMonths = typeof patient.ageValue === "number" ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;
  const defaultStage = PEDIATRIC_STAGES.find(
    (s) => patientAgeMonths >= s.minMonths && patientAgeMonths <= s.maxMonths
  ) || PEDIATRIC_STAGES[0];
  const [selectedStageId, setSelectedStageId] = useState5(defaultStage.id);
  const activeStage = PEDIATRIC_STAGES.find((s) => s.id === selectedStageId) || defaultStage;
  return /* @__PURE__ */ jsxs6("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-28 md:pb-12 font-sans antialiased transition-colors", children: [
    /* @__PURE__ */ jsxs6("div", { className: "border-b border-slate-200/80 dark:border-slate-800 pb-5", children: [
      /* @__PURE__ */ jsxs6("div", { className: "flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider", children: [
        /* @__PURE__ */ jsx6(Baby2, { className: "w-4 h-4" }),
        /* @__PURE__ */ jsx6("span", { children: "Etapas del Desarrollo Pedi\xE1trico & Cartilla de Vacunaci\xF3n" })
      ] }),
      /* @__PURE__ */ jsx6("h1", { className: "text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1", children: "Gu\xEDa Integral del Paciente Pedi\xE1trico (0 d\xEDas a 18 a\xF1os)" }),
      /* @__PURE__ */ jsxs6("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed", children: [
        "Consulta cambios esperados, hitos psicomotores, cuidados preventivos, enfermedades comunes y el ",
        /* @__PURE__ */ jsx6("strong", { children: "Esquema Nacional de Vacunaci\xF3n de M\xE9xico (CENAPRECE / SSA)" }),
        " con citas textuales y bibliograf\xEDa oficial para cada etapa."
      ] })
    ] }),
    /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3", children: PEDIATRIC_STAGES.map((stage) => {
      const isSelected = selectedStageId === stage.id;
      const isPatientCurrentStage = patientAgeMonths >= stage.minMonths && patientAgeMonths <= stage.maxMonths;
      return /* @__PURE__ */ jsxs6(
        "button",
        {
          onClick: () => setSelectedStageId(stage.id),
          className: `p-3.5 rounded-2xl border text-left transition-all relative flex flex-col justify-between cursor-pointer ${isSelected ? "bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20" : "bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100"}`,
          children: [
            isPatientCurrentStage && /* @__PURE__ */ jsx6(
              "span",
              {
                className: `absolute -top-2 right-2 text-[9px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs ${isSelected ? "bg-amber-400 text-slate-950" : "bg-sky-600 text-white"}`,
                children: "Paciente Aqu\xED"
              }
            ),
            /* @__PURE__ */ jsxs6("div", { children: [
              /* @__PURE__ */ jsx6(
                "span",
                {
                  className: `text-[10px] font-bold uppercase tracking-wider block ${isSelected ? "text-sky-100" : "text-slate-400 dark:text-slate-500"}`,
                  children: stage.ageRangeDisplay
                }
              ),
              /* @__PURE__ */ jsx6("h3", { className: "text-xs font-bold mt-0.5 leading-snug", children: stage.name })
            ] }),
            /* @__PURE__ */ jsxs6("div", { className: "mt-3 flex items-center justify-between text-[11px] font-semibold opacity-90", children: [
              /* @__PURE__ */ jsxs6("span", { children: [
                stage.vaccines.length,
                " vacunas"
              ] }),
              /* @__PURE__ */ jsx6(ChevronRight, { className: "w-3.5 h-3.5" })
            ] })
          ]
        },
        stage.id
      );
    }) }),
    /* @__PURE__ */ jsxs6("div", { className: "space-y-6 animate-fadeIn", children: [
      /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-3 transition-colors", children: [
        /* @__PURE__ */ jsxs6("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxs6("div", { className: "flex items-center space-x-2.5", children: [
            /* @__PURE__ */ jsx6("span", { className: "w-3 h-3 rounded-full bg-sky-600" }),
            /* @__PURE__ */ jsxs6("h2", { className: "text-lg font-black text-slate-900 dark:text-white", children: [
              activeStage.name,
              " (",
              activeStage.ageRangeDisplay,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsx6("span", { className: "text-xs font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-3 py-1 rounded-full border border-sky-200 dark:border-sky-800", children: "Criterio Oficial CENAPRECE / NOM-031-SSA2" })
        ] }),
        /* @__PURE__ */ jsx6("p", { className: "text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium", children: activeStage.overview })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
        /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
          /* @__PURE__ */ jsxs6("h3", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3", children: [
            /* @__PURE__ */ jsx6(Sparkles4, { className: "w-4 h-4 text-amber-500" }),
            /* @__PURE__ */ jsx6("span", { children: "Cambios Esperados e Hitos del Neurodesarrollo" })
          ] }),
          /* @__PURE__ */ jsx6("div", { className: "space-y-4", children: activeStage.milestones.map((milestone, idx) => /* @__PURE__ */ jsxs6(
            "div",
            {
              className: "bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-2",
              children: [
                /* @__PURE__ */ jsxs6("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 block", children: [
                  milestone.title,
                  ":"
                ] }),
                /* @__PURE__ */ jsx6("ul", { className: "space-y-1.5 text-xs text-slate-600 dark:text-slate-300", children: milestone.items.map((item, i) => /* @__PURE__ */ jsxs6("li", { className: "flex items-start space-x-2 leading-relaxed", children: [
                  /* @__PURE__ */ jsx6("span", { className: "w-1.5 h-1.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsx6("span", { children: item })
                ] }, i)) })
              ]
            },
            idx
          )) })
        ] }),
        /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
          /* @__PURE__ */ jsxs6("h3", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3", children: [
            /* @__PURE__ */ jsx6(Heart, { className: "w-4 h-4 text-rose-500" }),
            /* @__PURE__ */ jsx6("span", { children: "Cuidados Indispensables, Nutrici\xF3n y Prevenci\xF3n" })
          ] }),
          /* @__PURE__ */ jsx6("div", { className: "space-y-4", children: activeStage.dailyCare.map((care, idx) => /* @__PURE__ */ jsxs6(
            "div",
            {
              className: "bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 space-y-2",
              children: [
                /* @__PURE__ */ jsxs6("span", { className: "text-xs font-bold text-slate-800 dark:text-slate-200 block", children: [
                  care.category,
                  ":"
                ] }),
                /* @__PURE__ */ jsx6("ul", { className: "space-y-1.5 text-xs text-slate-600 dark:text-slate-300", children: care.recommendations.map((rec, i) => /* @__PURE__ */ jsxs6("li", { className: "flex items-start space-x-2 leading-relaxed", children: [
                  /* @__PURE__ */ jsx6("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsx6("span", { children: rec })
                ] }, i)) })
              ]
            },
            idx
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
        /* @__PURE__ */ jsxs6("h3", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3", children: [
          /* @__PURE__ */ jsx6(AlertCircle, { className: "w-4 h-4 text-amber-600" }),
          /* @__PURE__ */ jsx6("span", { children: "Patolog\xEDas M\xE1s Frecuentes y Signos de Alarma" })
        ] }),
        /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: activeStage.commonIllnesses.map((illness, idx) => /* @__PURE__ */ jsxs6(
          "div",
          {
            className: "p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 space-y-2",
            children: [
              /* @__PURE__ */ jsx6("span", { className: "text-xs font-bold text-amber-950 dark:text-amber-200 block", children: illness.name }),
              /* @__PURE__ */ jsx6("p", { className: "text-xs text-slate-600 dark:text-slate-300 leading-relaxed", children: illness.description }),
              /* @__PURE__ */ jsxs6("div", { className: "pt-2 border-t border-amber-200/60 dark:border-amber-900/60", children: [
                /* @__PURE__ */ jsx6("span", { className: "text-[11px] font-bold text-amber-900 dark:text-amber-300 block mb-1", children: "Signos de alarma para acudir a urgencias:" }),
                /* @__PURE__ */ jsx6("ul", { className: "space-y-0.5 text-[11px] text-amber-900/90 dark:text-amber-200/90", children: illness.warningSigns.map((sign, sIdx) => /* @__PURE__ */ jsxs6("li", { className: "flex items-center space-x-1.5", children: [
                  /* @__PURE__ */ jsx6("span", { className: "w-1 h-1 rounded-full bg-amber-600" }),
                  /* @__PURE__ */ jsx6("span", { children: sign })
                ] }, sIdx)) })
              ] })
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors", children: [
        /* @__PURE__ */ jsxs6("div", { className: "flex items-center justify-between flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-3", children: [
          /* @__PURE__ */ jsxs6("h3", { className: "text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2", children: [
            /* @__PURE__ */ jsx6(Syringe, { className: "w-4 h-4 text-teal-600 dark:text-teal-400" }),
            /* @__PURE__ */ jsx6("span", { children: "Vacunas Aplicables en M\xE9xico (Esquema Nacional CENAPRECE / SSA)" })
          ] }),
          /* @__PURE__ */ jsx6("span", { className: "text-xs text-teal-800 dark:text-teal-300 font-semibold bg-teal-50 dark:bg-teal-950/60 px-2.5 py-0.5 rounded-full border border-teal-200 dark:border-teal-800", children: "Cartilla Nacional de Salud Vigente" })
        ] }),
        /* @__PURE__ */ jsx6("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: activeStage.vaccines.map((vac, idx) => /* @__PURE__ */ jsxs6(
          "div",
          {
            className: "p-4 rounded-2xl bg-teal-50/40 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-900/60 space-y-2.5",
            children: [
              /* @__PURE__ */ jsxs6("div", { className: "flex items-start justify-between", children: [
                /* @__PURE__ */ jsxs6("div", { children: [
                  /* @__PURE__ */ jsx6("h4", { className: "text-xs font-bold text-teal-950 dark:text-teal-100", children: vac.name }),
                  /* @__PURE__ */ jsxs6("span", { className: "text-[11px] text-teal-700 dark:text-teal-300 font-medium block", children: [
                    "Protege contra: ",
                    vac.disease
                  ] })
                ] }),
                /* @__PURE__ */ jsx6("span", { className: "text-[10px] font-bold text-teal-800 dark:text-teal-200 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-teal-200 dark:border-teal-800", children: vac.routeAndDose.split(" ")[0] })
              ] }),
              /* @__PURE__ */ jsxs6("div", { className: "bg-white dark:bg-slate-800 p-3 rounded-xl border border-teal-100 dark:border-slate-700 text-xs space-y-1.5 text-slate-700 dark:text-slate-200", children: [
                /* @__PURE__ */ jsxs6("div", { children: [
                  /* @__PURE__ */ jsx6("strong", { className: "text-teal-900 dark:text-teal-300", children: "Pauta en M\xE9xico:" }),
                  " ",
                  vac.scheduleMexico
                ] }),
                /* @__PURE__ */ jsxs6("div", { children: [
                  /* @__PURE__ */ jsx6("strong", { className: "text-teal-900 dark:text-teal-300", children: "Dosis y V\xEDa:" }),
                  " ",
                  vac.routeAndDose
                ] }),
                vac.contraindications && /* @__PURE__ */ jsxs6("div", { className: "text-amber-900 dark:text-amber-300 text-[11px]", children: [
                  /* @__PURE__ */ jsx6("strong", { children: "Contraindicaciones:" }),
                  " ",
                  vac.contraindications
                ] }),
                vac.notes && /* @__PURE__ */ jsxs6("div", { className: "text-slate-500 dark:text-slate-400 text-[11px] italic", children: [
                  "Nota: ",
                  vac.notes
                ] })
              ] }),
              /* @__PURE__ */ jsxs6("div", { className: "text-[10px] text-slate-400 dark:text-slate-500 italic", children: [
                /* @__PURE__ */ jsx6("strong", { children: "Cita oficial:" }),
                " ",
                vac.citation
              ] })
            ]
          },
          idx
        )) })
      ] }),
      /* @__PURE__ */ jsxs6("div", { className: "p-5 rounded-3xl bg-slate-100/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs text-slate-600 dark:text-slate-300 transition-colors", children: [
        /* @__PURE__ */ jsxs6("div", { className: "flex items-center space-x-2 text-slate-800 dark:text-slate-200 font-bold uppercase tracking-wider text-[11px]", children: [
          /* @__PURE__ */ jsx6(BookOpen5, { className: "w-3.5 h-3.5 text-slate-600 dark:text-slate-400" }),
          /* @__PURE__ */ jsx6("span", { children: "Citas Textuales y Fuentes Oficiales Consultadas:" })
        ] }),
        /* @__PURE__ */ jsx6("ul", { className: "list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300 pl-1", children: activeStage.citations.map((cit, i) => /* @__PURE__ */ jsx6("li", { children: cit }, i)) })
      ] })
    ] })
  ] });
};

// src/components/PercentileChart.tsx
import { useState as useState6 } from "react";
import { Scale as Scale4, Ruler as Ruler2, Activity as Activity3, BookOpen as BookOpen6, Sparkles as Sparkles5, CheckCircle2 as CheckCircle24 } from "lucide-react";
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
var PercentileChart = ({ patient, effectiveWeightKg }) => {
  const [selectedMetric, setSelectedMetric] = useState6("weight");
  const ageMonths = typeof patient.ageValue === "number" ? getAgeInMonths(patient.ageValue, patient.ageUnit) : 36;
  const ageDays = typeof patient.ageValue === "number" ? getAgeInDays(patient.ageValue, patient.ageUnit) : 1095;
  const currentHeight = typeof patient.heightCm === "number" && patient.heightCm > 0 ? patient.heightCm : selectedMetric === "height" ? 95 : 95;
  const currentBmi = currentHeight > 0 && effectiveWeightKg > 0 ? Math.round(effectiveWeightKg / (currentHeight / 100) ** 2 * 10) / 10 : 16;
  let table = WHO_WEIGHT_FOR_AGE;
  let patientValue = effectiveWeightKg;
  let yAxisLabel = "Peso (kg)";
  let minVal = 0;
  let maxVal = 55;
  if (selectedMetric === "height") {
    table = WHO_HEIGHT_FOR_AGE;
    patientValue = currentHeight;
    yAxisLabel = "Talla (cm)";
    minVal = 40;
    maxVal = 160;
  } else if (selectedMetric === "bmi") {
    table = WHO_BMI_FOR_AGE;
    patientValue = currentBmi;
    yAxisLabel = "IMC (kg/m\xB2)";
    minVal = 12;
    maxVal = 26;
  }
  const evalResult = evaluatePercentile(selectedMetric, patientValue, ageMonths);
  const width = 640;
  const height = 340;
  const padding = { top: 30, right: 35, bottom: 45, left: 55 };
  const graphWidth = width - padding.left - padding.right;
  const graphHeight = height - padding.top - padding.bottom;
  const minAge = table[0].ageMonths;
  const maxAge = table[table.length - 1].ageMonths;
  const getX = (m) => padding.left + (m - minAge) / (maxAge - minAge) * graphWidth;
  const getY = (v) => padding.top + graphHeight - (v - minVal) / (maxVal - minVal) * graphHeight;
  const generatePath = (key) => {
    return table.map(
      (pt, i) => `${i === 0 ? "M" : "L"} ${getX(pt.ageMonths).toFixed(1)} ${getY(pt[key]).toFixed(1)}`
    ).join(" ");
  };
  const clampedPatientAge = Math.max(minAge, Math.min(ageMonths, maxAge));
  const patientX = getX(clampedPatientAge);
  const patientY = getY(Math.max(minVal, Math.min(patientValue, maxVal)));
  return /* @__PURE__ */ jsxs7("div", { className: "bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/90 dark:border-slate-800 shadow-md space-y-6 transition-colors", children: [
    /* @__PURE__ */ jsxs7("div", { className: "flex items-center justify-between flex-wrap gap-4 border-b border-slate-100 dark:border-slate-800 pb-5", children: [
      /* @__PURE__ */ jsxs7("div", { children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center space-x-2 text-sky-600 dark:text-sky-400 font-bold text-xs uppercase tracking-wider", children: [
          /* @__PURE__ */ jsx7(Activity3, { className: "w-4 h-4" }),
          /* @__PURE__ */ jsx7("span", { children: "Curvas de Crecimiento OMS / M\xE9xico" })
        ] }),
        /* @__PURE__ */ jsx7("h2", { className: "text-xl font-black text-slate-900 dark:text-white tracking-tight mt-1", children: "Percentilaci\xF3n Antropom\xE9trica Pedi\xE1trica" }),
        /* @__PURE__ */ jsx7("p", { className: "text-xs text-slate-500 dark:text-slate-400 mt-0.5", children: "Posici\xF3n percentilar exacta del paciente sobre los Patrones Oficiales de la OMS y NOM-008-SSA3" })
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700", children: [
        /* @__PURE__ */ jsxs7(
          "button",
          {
            onClick: () => setSelectedMetric("weight"),
            className: `px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${selectedMetric === "weight" ? "bg-sky-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx7(Scale4, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsx7("span", { children: "Peso / Edad" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs7(
          "button",
          {
            onClick: () => setSelectedMetric("height"),
            className: `px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${selectedMetric === "height" ? "bg-sky-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx7(Ruler2, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsx7("span", { children: "Talla / Edad" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs7(
          "button",
          {
            onClick: () => setSelectedMetric("bmi"),
            className: `px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${selectedMetric === "bmi" ? "bg-sky-600 text-white shadow-xs" : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsx7(Activity3, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsx7("span", { children: "IMC / Edad" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs7("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxs7("div", { className: "bg-sky-50/70 dark:bg-sky-950/40 p-4 rounded-2xl border border-sky-100 dark:border-sky-900/60 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsx7("span", { className: "text-xs font-semibold text-sky-700 dark:text-sky-300 block", children: "Percentil Calculado del Paciente:" }),
        /* @__PURE__ */ jsxs7("div", { className: "flex items-baseline space-x-2 my-1", children: [
          /* @__PURE__ */ jsxs7("span", { className: "text-3xl font-black text-sky-950 dark:text-sky-100", children: [
            "P",
            evalResult.percentile
          ] }),
          /* @__PURE__ */ jsx7("span", { className: "text-xs font-bold text-sky-700 dark:text-sky-300 bg-white/80 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-sky-200 dark:border-sky-800", children: evalResult.bracketLabel })
        ] }),
        /* @__PURE__ */ jsxs7("span", { className: "text-[11px] text-slate-500 dark:text-slate-400", children: [
          "Edad:",
          " ",
          ageDays <= 28 ? `${ageDays} d\xEDas` : ageMonths < 24 ? `${Math.round(ageMonths)} meses` : `${(ageMonths / 12).toFixed(1)} a\xF1os`,
          " ",
          "\u2022 Valor: ",
          patientValue,
          " ",
          selectedMetric === "height" ? "cm" : selectedMetric === "weight" ? "kg" : "kg/m\xB2"
        ] })
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "bg-emerald-50/70 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/60 flex flex-col justify-between md:col-span-2", children: [
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center space-x-2 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider", children: [
          /* @__PURE__ */ jsx7(CheckCircle24, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400" }),
          /* @__PURE__ */ jsx7("span", { children: "Diagn\xF3stico Antropom\xE9trico seg\xFAn Gu\xEDa:" })
        ] }),
        /* @__PURE__ */ jsx7("p", { className: "text-sm font-extrabold text-emerald-950 dark:text-emerald-100 my-1", children: evalResult.interpretation }),
        /* @__PURE__ */ jsxs7("div", { className: "flex items-center space-x-1 text-[11px] text-emerald-800/80 dark:text-emerald-300/80", children: [
          /* @__PURE__ */ jsx7(Sparkles5, { className: "w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" }),
          /* @__PURE__ */ jsx7("span", { children: "Rango \xF3ptimo para desarrollo neuropsicomotor saludable: P15 a P85." })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx7("div", { className: "overflow-x-auto pb-2", children: /* @__PURE__ */ jsx7("div", { className: "min-w-[550px]", children: /* @__PURE__ */ jsxs7(
      "svg",
      {
        viewBox: `0 0 ${width} ${height}`,
        className: "w-full h-auto bg-slate-50/50 dark:bg-slate-950/80 rounded-2xl border border-slate-200 dark:border-slate-800",
        children: [
          [0, 0.25, 0.5, 0.75, 1].map((pct, i) => {
            const val = minVal + pct * (maxVal - minVal);
            const y = getY(val);
            return /* @__PURE__ */ jsxs7("g", { children: [
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: padding.left,
                  y1: y,
                  x2: width - padding.right,
                  y2: y,
                  stroke: "currentColor",
                  className: "text-slate-200 dark:text-slate-800",
                  strokeDasharray: "3 3"
                }
              ),
              /* @__PURE__ */ jsx7(
                "text",
                {
                  x: padding.left - 8,
                  y: y + 4,
                  textAnchor: "end",
                  className: "text-[10px] fill-slate-400 dark:fill-slate-500 font-medium",
                  children: Math.round(val)
                }
              )
            ] }, i);
          }),
          table.filter((_, idx) => idx % 2 === 0).map((pt, i) => {
            const x = getX(pt.ageMonths);
            const label = pt.ageMonths < 24 ? `${pt.ageMonths}m` : `${pt.ageMonths / 12}a`;
            return /* @__PURE__ */ jsxs7("g", { children: [
              /* @__PURE__ */ jsx7(
                "line",
                {
                  x1: x,
                  y1: padding.top,
                  x2: x,
                  y2: height - padding.bottom,
                  stroke: "currentColor",
                  className: "text-slate-200 dark:text-slate-800",
                  strokeDasharray: "3 3"
                }
              ),
              /* @__PURE__ */ jsx7(
                "text",
                {
                  x,
                  y: height - padding.bottom + 18,
                  textAnchor: "middle",
                  className: "text-[10px] fill-slate-500 dark:fill-slate-400 font-semibold",
                  children: label
                }
              )
            ] }, i);
          }),
          /* @__PURE__ */ jsx7(
            "path",
            {
              d: `${generatePath("p15")} ${table.slice().reverse().map((pt) => `L ${getX(pt.ageMonths).toFixed(1)} ${getY(pt.p85).toFixed(1)}`).join(" ")} Z`,
              className: "fill-sky-100 dark:fill-sky-900/30",
              opacity: "0.4"
            }
          ),
          /* @__PURE__ */ jsx7(
            "path",
            {
              d: generatePath("p97"),
              fill: "none",
              stroke: "#f43f5e",
              strokeWidth: "1.5",
              strokeDasharray: "4 3",
              opacity: "0.8"
            }
          ),
          /* @__PURE__ */ jsx7("path", { d: generatePath("p85"), fill: "none", stroke: "#f59e0b", strokeWidth: "1.8" }),
          /* @__PURE__ */ jsx7("path", { d: generatePath("p50"), fill: "none", stroke: "#0284c7", strokeWidth: "2.5" }),
          /* @__PURE__ */ jsx7("path", { d: generatePath("p15"), fill: "none", stroke: "#f59e0b", strokeWidth: "1.8" }),
          /* @__PURE__ */ jsx7(
            "path",
            {
              d: generatePath("p3"),
              fill: "none",
              stroke: "#f43f5e",
              strokeWidth: "1.5",
              strokeDasharray: "4 3",
              opacity: "0.8"
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width - padding.right + 4,
              y: getY(table[table.length - 1].p97) + 3,
              className: "text-[9px] fill-rose-600 dark:fill-rose-400 font-bold",
              children: "P97"
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width - padding.right + 4,
              y: getY(table[table.length - 1].p85) + 3,
              className: "text-[9px] fill-amber-600 dark:fill-amber-400 font-bold",
              children: "P85"
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width - padding.right + 4,
              y: getY(table[table.length - 1].p50) + 3,
              className: "text-[9px] fill-sky-700 dark:fill-sky-400 font-extrabold",
              children: "P50"
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width - padding.right + 4,
              y: getY(table[table.length - 1].p15) + 3,
              className: "text-[9px] fill-amber-600 dark:fill-amber-400 font-bold",
              children: "P15"
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width - padding.right + 4,
              y: getY(table[table.length - 1].p3) + 3,
              className: "text-[9px] fill-rose-600 dark:fill-rose-400 font-bold",
              children: "P3"
            }
          ),
          /* @__PURE__ */ jsxs7("g", { className: "transition-all duration-300", children: [
            /* @__PURE__ */ jsx7(
              "circle",
              {
                cx: patientX,
                cy: patientY,
                r: "10",
                fill: "#0284c7",
                opacity: "0.25",
                className: "animate-pulse"
              }
            ),
            /* @__PURE__ */ jsx7(
              "circle",
              {
                cx: patientX,
                cy: patientY,
                r: "5",
                fill: "#0284c7",
                stroke: "#ffffff",
                strokeWidth: "2"
              }
            ),
            /* @__PURE__ */ jsx7(
              "rect",
              {
                x: patientX - 35,
                y: patientY - 26,
                width: "70",
                height: "18",
                rx: "6",
                className: "fill-slate-900 dark:fill-slate-800",
                opacity: "0.95"
              }
            ),
            /* @__PURE__ */ jsxs7(
              "text",
              {
                x: patientX,
                y: patientY - 14,
                textAnchor: "middle",
                className: "text-[10px] fill-white font-bold",
                children: [
                  "Paciente P",
                  evalResult.percentile
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: padding.left - 10,
              y: padding.top - 12,
              textAnchor: "start",
              className: "text-[10px] fill-slate-500 dark:fill-slate-400 font-bold uppercase tracking-wider",
              children: yAxisLabel
            }
          ),
          /* @__PURE__ */ jsx7(
            "text",
            {
              x: width / 2,
              y: height - 8,
              textAnchor: "middle",
              className: "text-[10px] fill-slate-500 dark:fill-slate-400 font-semibold",
              children: "Edad (meses / a\xF1os)"
            }
          )
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxs7("div", { className: "p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs", children: [
      /* @__PURE__ */ jsxs7("div", { className: "flex items-center space-x-3 text-slate-600 dark:text-slate-300 flex-wrap gap-y-1", children: [
        /* @__PURE__ */ jsx7("span", { className: "font-semibold text-slate-700 dark:text-slate-200", children: "Leyenda:" }),
        /* @__PURE__ */ jsxs7("span", { className: "flex items-center space-x-1", children: [
          /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-sky-600" }),
          /* @__PURE__ */ jsx7("span", { children: "P50 (Mediana)" })
        ] }),
        /* @__PURE__ */ jsxs7("span", { className: "flex items-center space-x-1", children: [
          /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-amber-500" }),
          /* @__PURE__ */ jsx7("span", { children: "P15 - P85 (Normal)" })
        ] }),
        /* @__PURE__ */ jsxs7("span", { className: "flex items-center space-x-1", children: [
          /* @__PURE__ */ jsx7("span", { className: "w-2.5 h-2.5 rounded-full bg-rose-500" }),
          /* @__PURE__ */ jsx7("span", { children: "P3 / P97 (Extremos)" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs7("div", { className: "flex items-start space-x-2 text-[11px] text-slate-500 dark:text-slate-400 italic max-w-md", children: [
        /* @__PURE__ */ jsx7(BookOpen6, { className: "w-3.5 h-3.5 text-slate-400 flex-shrink-0 mt-0.5" }),
        /* @__PURE__ */ jsxs7("span", { children: [
          /* @__PURE__ */ jsx7("strong", { children: "Cita Textual:" }),
          " ",
          evalResult.citation
        ] })
      ] })
    ] })
  ] });
};

// src/components/SpotlightSearchModal.tsx
import { useState as useState7, useEffect as useEffect3, useRef, useMemo as useMemo2 } from "react";
import {
  Search as Search3,
  X as X2,
  Pill as Pill2,
  Stethoscope as Stethoscope2,
  Calculator as Calculator3,
  Baby as Baby3,
  BookOpen as BookOpen7,
  Scale as Scale5,
  ArrowRight as ArrowRight3
} from "lucide-react";
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
var SpotlightSearchModal = ({
  isOpen,
  onClose,
  drugs,
  diagnostics,
  pearls,
  onSelectDrug,
  onSelectDiagnosis,
  onSelectScale,
  onNavigateTab
}) => {
  const [query, setQuery] = useState7("");
  const inputRef = useRef(null);
  useEffect3(() => {
    if (isOpen) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);
  const allItems = useMemo2(() => {
    const list = [];
    drugs.forEach((d) => {
      list.push({
        id: `drug-${d.id}`,
        type: "drug",
        title: `${d.genericName} (${d.tradeNames})`,
        subtitle: `${d.category} \u2022 ${d.indications.slice(0, 2).join(", ")}`,
        badge: "F\xE1rmaco",
        action: () => {
          onSelectDrug(d.id);
          onNavigateTab("patient");
          onClose();
        }
      });
    });
    diagnostics.forEach((diag) => {
      list.push({
        id: `diag-${diag.id}`,
        type: "diagnosis",
        title: diag.name,
        subtitle: `${diag.specialty} \u2022 ${diag.symptoms.slice(0, 2).join(", ")}`,
        badge: "Diagn\xF3stico",
        action: () => {
          onSelectDiagnosis(diag.id);
          onNavigateTab("patient");
          onClose();
        }
      });
    });
    CLINICAL_SCALES.forEach((s) => {
      list.push({
        id: `scale-${s.id}`,
        type: "scale",
        title: s.name,
        subtitle: `${s.category} \u2022 ${s.description.slice(0, 75)}...`,
        badge: "Escala",
        action: () => {
          onSelectScale(s.id);
          onNavigateTab("calculators");
          onClose();
        }
      });
    });
    list.push(
      {
        id: "calc-holliday",
        type: "calculator",
        title: "Holliday-Segar (L\xEDquidos Basales), TIG y TFGe Schwartz",
        subtitle: "C\xE1lculo de hidrataci\xF3n parenteral 100/50/20, dextrosa neonatal y funci\xF3n renal",
        badge: "Calculadora",
        action: () => {
          onNavigateTab("calculators");
          onClose();
        }
      },
      {
        id: "calc-percentiles",
        type: "calculator",
        title: "Curvas de Percentiles OMS (Peso, Talla, IMC)",
        subtitle: "Evaluaci\xF3n somatom\xE9trica gr\xE1fica interactiva",
        badge: "OMS",
        action: () => {
          onNavigateTab("percentiles");
          onClose();
        }
      }
    );
    PEDIATRIC_STAGES.forEach((st) => {
      const vaccineNames = st.vaccines.map((v) => v.name).join(", ");
      list.push({
        id: `stage-${st.id}`,
        type: "stage",
        title: `${st.name} (${st.ageRangeDisplay})`,
        subtitle: vaccineNames ? `Vacunas CENAPRECE: ${vaccineNames}` : st.overview.slice(0, 80),
        badge: "Etapa / Vacuna",
        action: () => {
          onNavigateTab("stages");
          onClose();
        }
      });
    });
    pearls.forEach((p) => {
      list.push({
        id: `pearl-${p.id}`,
        type: "pearl",
        title: p.title,
        subtitle: `${p.category} \u2022 ${p.summary.slice(0, 80)}...`,
        badge: "Perla Cl\xEDnica",
        action: () => {
          onNavigateTab("study");
          onClose();
        }
      });
    });
    return list;
  }, [
    drugs,
    diagnostics,
    pearls,
    onSelectDrug,
    onSelectDiagnosis,
    onSelectScale,
    onNavigateTab,
    onClose
  ]);
  const filtered = useMemo2(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 12);
    return allItems.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.badge.toLowerCase().includes(q)
    ).slice(0, 16);
  }, [query, allItems]);
  if (!isOpen) return null;
  const getIcon = (type) => {
    switch (type) {
      case "drug":
        return /* @__PURE__ */ jsx8(Pill2, { className: "w-4 h-4 text-sky-600 dark:text-sky-400" });
      case "diagnosis":
        return /* @__PURE__ */ jsx8(Stethoscope2, { className: "w-4 h-4 text-emerald-600 dark:text-emerald-400" });
      case "scale":
      case "calculator":
        return /* @__PURE__ */ jsx8(Calculator3, { className: "w-4 h-4 text-indigo-600 dark:text-indigo-400" });
      case "stage":
        return /* @__PURE__ */ jsx8(Baby3, { className: "w-4 h-4 text-amber-600 dark:text-amber-400" });
      case "pearl":
        return /* @__PURE__ */ jsx8(BookOpen7, { className: "w-4 h-4 text-teal-600 dark:text-teal-400" });
    }
  };
  return /* @__PURE__ */ jsx8(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn",
      onClick: onClose,
      children: /* @__PURE__ */ jsxs8(
        "div",
        {
          className: "w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]",
          onClick: (e) => e.stopPropagation(),
          children: [
            /* @__PURE__ */ jsxs8("div", { className: "flex items-center px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 gap-3", children: [
              /* @__PURE__ */ jsx8(Search3, { className: "w-5 h-5 text-sky-600 dark:text-sky-400 flex-shrink-0" }),
              /* @__PURE__ */ jsx8(
                "input",
                {
                  ref: inputRef,
                  type: "text",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  placeholder: "Buscar f\xE1rmaco, patolog\xEDa, vacuna, Silverman, Holliday-Segar...",
                  className: "flex-1 min-w-0 bg-transparent text-sm sm:text-base text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
                }
              ),
              /* @__PURE__ */ jsx8(
                "button",
                {
                  onClick: onClose,
                  "aria-label": "Cerrar buscador",
                  className: "p-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white",
                  children: /* @__PURE__ */ jsx8(X2, { className: "w-4 h-4" })
                }
              )
            ] }),
            /* @__PURE__ */ jsx8("div", { className: "overflow-y-auto p-2.5 sm:p-3 space-y-1", children: filtered.length === 0 ? /* @__PURE__ */ jsxs8("div", { className: "py-10 text-center space-y-2", children: [
              /* @__PURE__ */ jsx8(Scale5, { className: "w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto" }),
              /* @__PURE__ */ jsxs8("p", { className: "text-sm font-semibold text-slate-600 dark:text-slate-400", children: [
                'Sin coincidencias para "',
                query,
                '"'
              ] }),
              /* @__PURE__ */ jsx8("p", { className: "text-xs text-slate-400 dark:text-slate-500", children: 'Prueba con "Amoxicilina", "Otitis", "Silverman", "APGAR", "Holliday" o "BCG".' })
            ] }) : filtered.map((item) => /* @__PURE__ */ jsxs8(
              "button",
              {
                onClick: item.action,
                className: "w-full text-left px-3.5 py-2.5 rounded-2xl hover:bg-sky-50 dark:hover:bg-slate-800/90 transition-colors flex items-center justify-between gap-3 group",
                children: [
                  /* @__PURE__ */ jsxs8("div", { className: "flex items-center space-x-3 min-w-0", children: [
                    /* @__PURE__ */ jsx8("div", { className: "w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 group-hover:bg-white dark:group-hover:bg-slate-700", children: getIcon(item.type) }),
                    /* @__PURE__ */ jsxs8("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsx8("div", { className: "text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate", children: item.title }),
                      /* @__PURE__ */ jsx8("div", { className: "text-[11px] text-slate-500 dark:text-slate-400 truncate", children: item.subtitle })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs8("div", { className: "flex items-center space-x-2 flex-shrink-0", children: [
                    /* @__PURE__ */ jsx8("span", { className: "hidden sm:inline-block px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold", children: item.badge }),
                    /* @__PURE__ */ jsx8(ArrowRight3, { className: "w-4 h-4 text-slate-300 dark:text-slate-600 group-hover:text-sky-600 dark:group-hover:text-sky-400" })
                  ] })
                ]
              },
              item.id
            )) }),
            /* @__PURE__ */ jsxs8("div", { className: "px-4 py-2 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-400", children: [
              /* @__PURE__ */ jsx8("span", { children: "Buscador Universal Estudi" }),
              /* @__PURE__ */ jsx8("span", { children: "Atajo: Ctrl + K / Esc para cerrar" })
            ] })
          ]
        }
      )
    }
  );
};

// src/hooks/usePersistentStore.ts
import { useState as useState8, useEffect as useEffect4 } from "react";
var DEFAULT_PATIENT = {
  ageValue: 3,
  ageUnit: "years",
  weightKg: "",
  // Auto-estimación inteligente activa por defecto
  heightCm: 95,
  selectedDiagnosisId: "",
  // Selección vacía por defecto para consulta general del fármaco
  selectedDrugId: "amoxicilina",
  isWeightEstimated: true
};
var DEFAULT_SETTINGS = {
  studyMode: "all",
  autoEstimateWeight: true,
  selectedSpecialtyFilter: "all",
  activeTab: "patient"
};
var DEFAULT_BIBLIOGRAPHY = [
  {
    id: "src-pubmed-1",
    title: "PubMed: The Diagnosis and Management of Acute Otitis Media (AAP Clinical Practice Guideline)",
    type: "link",
    urlOrContent: "https://pubmed.ncbi.nlm.nih.gov/23439909/",
    addedAt: "2026-10-31",
    tags: ["PubMed", "Pediatr\xEDa", "Gu\xEDa Oficial", "Antibi\xF3ticos"],
    active: true,
    studyPriority: "high"
  },
  {
    id: "src-pubmed-2",
    title: "PubMed: Clinical Practice Guideline by IDSA for the Treatment of Methicillin-Resistant S. aureus & Beta-lactam Dosing",
    type: "link",
    urlOrContent: "https://pubmed.ncbi.nlm.nih.gov/21208910/",
    addedAt: "2026-10-31",
    tags: ["PubMed", "Infectolog\xEDa", "IDSA", "Farmacolog\xEDa"],
    active: true,
    studyPriority: "high"
  },
  {
    id: "src-medrxiv-1",
    title: "medRxiv: Pediatric Weight Estimation in Emergency Settings: Validation of APLS vs PAWPER Tape",
    type: "link",
    urlOrContent: "https://www.medrxiv.org/content/10.1101/2021.04.15.21255555v1",
    addedAt: "2026-10-31",
    tags: ["medRxiv", "Preprint", "Urgencias Pedi\xE1tricas", "F\xF3rmulas Peso"],
    active: true,
    studyPriority: "normal"
  },
  {
    id: "src-arxiv-1",
    title: "arXiv: Deep Learning for Clinical Decision Support and Drug Dosage Personalization (cs.AI / q-bio)",
    type: "link",
    urlOrContent: "https://arxiv.org/abs/2106.05928",
    addedAt: "2026-10-31",
    tags: ["arXiv", "Metodolog\xEDa Diagn\xF3stica", "IA M\xE9dica", "Farmacocin\xE9tica"],
    active: true,
    studyPriority: "normal"
  },
  {
    id: "src-dbsnp-1",
    title: "dbSNP (NCBI): rs4244285 (CYP2C19*2) - Polimorfismos en Farmacogen\xF3mica de Betalact\xE1micos y Antiagregantes",
    type: "link",
    urlOrContent: "https://www.ncbi.nlm.nih.gov/snp/rs4244285",
    addedAt: "2026-10-31",
    tags: ["dbSNP", "Farmacogen\xF3mica", "Metabolismo F\xE1rmacos", "NCBI"],
    active: true,
    studyPriority: "normal"
  },
  {
    id: "src-openalex-1",
    title: "OpenAlex: Evidence-based Pediatric Emergency Pharmacotherapy and Dose-Capping Standards",
    type: "link",
    urlOrContent: "https://openalex.org/W2104593883",
    addedAt: "2026-10-31",
    tags: ["OpenAlex", "Open Access", "Seguridad Cl\xEDnica", "Adult Cap"],
    active: true,
    studyPriority: "high"
  },
  {
    id: "src-notes-1",
    title: "Nota Cl\xEDnica: Regla del Techo de Adulto (Adult Cap) en Obesidad Infantil",
    type: "note",
    urlOrContent: "Regla obligatoria de prescripci\xF3n: Cuando un ni\xF1o o adolescente con sobrepeso u obesidad tiene un c\xE1lculo en mg/kg que supera la dosis m\xE1xima recomendada para un adulto de 70 kg, siempre se debe topar al l\xEDmite superior de adulto para prevenir toxicidad renal y hep\xE1tica.",
    addedAt: "2026-10-31",
    tags: ["Seguridad", "Perla Cl\xEDnica", "Dosificaci\xF3n"],
    active: true,
    studyPriority: "high"
  }
];
function usePersistentStore() {
  const [isDarkMode, setIsDarkMode] = useState8(() => {
    try {
      if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
        return true;
      }
      const saved = localStorage.getItem("estudi_dark_mode") || localStorage.getItem("medistudy_dark_mode");
      if (saved !== null) {
        return saved === "true";
      }
      return typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    } catch {
      return false;
    }
  });
  const [patient, setPatient] = useState8(() => {
    try {
      const saved = localStorage.getItem("estudi_patient") || localStorage.getItem("medistudy_patient");
      return saved ? JSON.parse(saved) : DEFAULT_PATIENT;
    } catch {
      return DEFAULT_PATIENT;
    }
  });
  const [settings, setSettings] = useState8(() => {
    try {
      const saved = localStorage.getItem("estudi_settings") || localStorage.getItem("medistudy_settings");
      return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });
  const [sources, setSources] = useState8(() => {
    try {
      const saved = localStorage.getItem("estudi_bibliography") || localStorage.getItem("medistudy_bibliography");
      return saved ? JSON.parse(saved) : DEFAULT_BIBLIOGRAPHY;
    } catch {
      return DEFAULT_BIBLIOGRAPHY;
    }
  });
  const [studyStats, setStudyStats] = useState8(() => {
    try {
      const saved = localStorage.getItem("estudi_stats") || localStorage.getItem("medistudy_stats");
      return saved ? JSON.parse(saved) : { casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 };
    } catch {
      return { casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 };
    }
  });
  useEffect4(() => {
    try {
      if (isDarkMode) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      localStorage.setItem("estudi_dark_mode", String(isDarkMode));
    } catch (e) {
      console.error("Error sincronizando dark mode", e);
    }
  }, [isDarkMode]);
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };
  useEffect4(() => {
    try {
      localStorage.setItem("estudi_patient", JSON.stringify(patient));
    } catch (e) {
      console.error("Error guardando paciente", e);
    }
  }, [patient]);
  useEffect4(() => {
    try {
      localStorage.setItem("estudi_settings", JSON.stringify(settings));
    } catch (e) {
      console.error("Error guardando configuraci\xF3n", e);
    }
  }, [settings]);
  useEffect4(() => {
    try {
      localStorage.setItem("estudi_bibliography", JSON.stringify(sources));
    } catch (e) {
      console.error("Error guardando bibliograf\xEDa", e);
    }
  }, [sources]);
  useEffect4(() => {
    try {
      localStorage.setItem("estudi_stats", JSON.stringify(studyStats));
    } catch (e) {
      console.error("Error guardando estad\xEDsticas", e);
    }
  }, [studyStats]);
  const addSource = (source) => {
    const newSource = {
      ...source,
      id: "src_" + Date.now(),
      addedAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    setSources((prev) => [newSource, ...prev]);
  };
  const removeSource = (id) => {
    setSources((prev) => prev.filter((s) => s.id !== id));
  };
  const toggleSourceActive = (id) => {
    setSources((prev) => prev.map((s) => s.id === id ? { ...s, active: !s.active } : s));
  };
  const updatePatient = (partial) => {
    setPatient((prev) => ({ ...prev, ...partial }));
  };
  const recordCaseResult = (isCorrect) => {
    setStudyStats(
      (prev) => ({
        ...prev,
        casesAnswered: prev.casesAnswered + 1,
        casesCorrect: isCorrect ? prev.casesCorrect + 1 : prev.casesCorrect
      })
    );
  };
  const incrementCardsReviewed = () => {
    setStudyStats(
      (prev) => ({
        ...prev,
        cardsReviewed: prev.cardsReviewed + 1
      })
    );
  };
  const resetToDefaults = () => {
    setPatient(DEFAULT_PATIENT);
    setSettings(DEFAULT_SETTINGS);
    setSources(DEFAULT_BIBLIOGRAPHY);
    setStudyStats({ casesAnswered: 0, casesCorrect: 0, cardsReviewed: 0 });
    localStorage.removeItem("estudi_patient");
    localStorage.removeItem("estudi_bibliography");
    localStorage.removeItem("estudi_settings");
    localStorage.removeItem("estudi_stats");
    localStorage.removeItem("medistudy_patient");
    localStorage.removeItem("medistudy_bibliography");
    localStorage.removeItem("medistudy_settings");
    localStorage.removeItem("medistudy_stats");
  };
  return {
    isDarkMode,
    toggleDarkMode,
    patient,
    updatePatient,
    settings,
    setSettings,
    sources,
    addSource,
    removeSource,
    toggleSourceActive,
    studyStats,
    recordCaseResult,
    incrementCardsReviewed,
    resetToDefaults
  };
}

// src/data/drugsData.ts
var INITIAL_DRUGS = [
  {
    id: "amoxicilina",
    genericName: "Amoxicilina",
    tradeNames: "Amoxil, Amobay, Ardine, Pentamox, Gimalxina",
    category: "Antibi\xF3tico",
    description: "Aminopenicilina de amplio espectro activa contra bacterias Gram positivas y algunas Gram negativas sensibles. F\xE1rmaco de primera elecci\xF3n en infecciones respiratorias agudas y otitis en pediatr\xEDa en M\xE9xico.",
    indications: [
      "Otitis Media Aguda (OMA)",
      "Faringoamigdalitis estreptoc\xF3cica",
      "Neumon\xEDa adquirida en la comunidad t\xEDpica",
      "Sinusitis bacteriana aguda"
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 80,
      minMgPerKgPerDay: 50,
      maxMgPerKgPerDay: 90,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (o cada 12 horas en pautas espec\xEDficas)",
      maxDailyDoseMg: 3e3,
      notes: "Para Faringitis estreptoc\xF3cica: 50 mg/kg/d\xEDa c/12-24h (max 1000 mg/d\xEDa). Para OMA y Neumon\xEDa: dosis alta 80-90 mg/kg/d\xEDa dividida cada 8h para vencer cepas de S. pneumoniae con susceptibilidad reducida.",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Tratamiento de la Otitis Media Aguda en Ni\xF1os, CENETEC / SSA M\xE9xico; Nelson Tratado de Pediatr\xEDa 21\xAA ed."
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (o 875-1000 mg cada 12 horas)",
      maxDailyDoseMg: 3e3,
      notes: "Dosis est\xE1ndar: 500 mg cada 8h o 875 mg cada 12h. En neumon\xEDa adquirida en comunidad: 1 g cada 8h.",
      citation: "Cat\xE1logo de Medicamentos del Sector Salud de M\xE9xico (IMSS/ISSSTE/SSA)."
    },
    presentations: [
      {
        id: "amox-susp-250",
        name: "Amobay / Amoxil Suspensi\xF3n 250 mg / 5 ml",
        type: "suspension",
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Disponible en frascos de 75 ml y 100 ml con pipeta dosificadora en M\xE9xico"
      },
      {
        id: "amox-susp-500",
        name: "Amoxil / Pentamox Suspensi\xF3n 500 mg / 5 ml (Forte)",
        type: "suspension",
        concentrationMg: 500,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con polvo para reconstituir a 75 ml / 100 ml"
      },
      {
        id: "amox-tab-500",
        name: "Amoxicilina C\xE1psulas / Tabletas 500 mg",
        type: "tablet",
        concentrationMg: 500,
        unitLabel: "c\xE1psulas",
        mexicoTradeInfo: "Caja con 12, 15 o 21 c\xE1psulas (Sector Salud y Gen\xE9rico Intercambiable GI)"
      },
      {
        id: "amox-tab-875",
        name: "Amoxicilina Tabletas 875 mg",
        type: "tablet",
        concentrationMg: 875,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 14 tabletas para r\xE9gimen cada 12 horas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: "caution",
        reason: "En neonatos ajustar intervalo a cada 12 horas debido a menor tasa de filtraci\xF3n glomerular fisiol\xF3gica.",
        citation: "Sanford Guide to Antimicrobial Therapy 2024."
      }
    ],
    clinicalPearls: [
      "En OMA no complicada, la dosis alta (80-90 mg/kg/d\xEDa) optimiza el tiempo sobre la CIM (T > CIM) frente a neumococo.",
      "No produce rash por ampicilina salvo en pacientes con Mononucleosis Infecciosa (VEB), donde ocurre exantema en m\xE1s del 80% de los casos.",
      "Si hay v\xF3mitos intensos o intolerancia oral, considerar ceftriaxona IM/IV."
    ],
    officialCitation: "Cuadro B\xE1sico y Cat\xE1logo de Medicamentos, Consejo de Salubridad General M\xE9xico; AAP Guidelines on AOM."
  },
  {
    id: "amoxicilina-clavulanico",
    genericName: "Amoxicilina / \xC1cido Clavul\xE1nico",
    tradeNames: "Augmentin, Clavulin, Servamox CL, Amoxidal Plus",
    category: "Antibi\xF3tico",
    description: "Asociaci\xF3n de aminopenicilina con inhibidor irreversible de betalactamasas. Ampl\xEDa espectro contra cepas productoras de betalactamasas (H. influenzae, M. catarrhalis, S. aureus sensible a meticilina, anaerobios).",
    indications: [
      "Otitis Media Aguda recurrente o refractaria",
      "Sinusitis bacteriana complicada",
      "Mordeduras de animales o humanas",
      "Neumon\xEDa aspirativa",
      "Infecciones de piel y partes blandas"
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 80,
      minMgPerKgPerDay: 40,
      maxMgPerKgPerDay: 90,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (o relaci\xF3n 7:1 cada 12 horas)",
      maxDailyDoseMg: 3e3,
      notes: "La dosis se calcula sobre el componente de amoxicilina. En M\xE9xico se prefiere la formulaci\xF3n 7:1 (Clavulin 12h: 400/57 mg en 5 ml) cada 12 horas para reducir diarrea por \xE1cido clavul\xE1nico.",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Infecciones Respiratorias Altas en Pediatr\xEDa, CENETEC M\xE9xico."
    },
    adult: {
      standardDoseMg: 875,
      frequencyHours: 12,
      frequencyLabel: "cada 12 horas (875/125 mg) o cada 8 horas (500/125 mg)",
      maxDailyDoseMg: 2625,
      notes: "875/125 mg VO cada 12h o 500/125 mg VO cada 8h. En ancianos o hepat\xF3patas monitorizar pruebas de funci\xF3n hep\xE1tica.",
      citation: "PLM Diccionario de Especialidades Farmac\xE9uticas M\xE9xico."
    },
    presentations: [
      {
        id: "amx-clv-susp-400",
        name: "Clavulin 12h / Augmentin Suspensi\xF3n 400 mg + 57 mg / 5 ml (7:1)",
        type: "suspension",
        concentrationMg: 400,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Presentaci\xF3n l\xEDder en M\xE9xico para ni\xF1os, frasco con 50 y 70 ml con vasito dosificador"
      },
      {
        id: "amx-clv-susp-250",
        name: "Clavulin Suspensi\xF3n 250 mg + 62.5 mg / 5 ml (4:1)",
        type: "suspension",
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 75 ml para pauta cada 8 horas"
      },
      {
        id: "amx-clv-tab-875",
        name: "Augmentin / Clavulin 12h Tabletas 875 mg / 125 mg",
        type: "tablet",
        concentrationMg: 875,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 10 o 14 tabletas recubiertas"
      },
      {
        id: "amx-clv-tab-500",
        name: "Amoxicilina/Clavul\xE1nico Tabletas 500 mg / 125 mg",
        type: "tablet",
        concentrationMg: 500,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 12 o 16 tabletas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 2,
        status: "caution",
        reason: "Vigilancia de diarrea severa e hiperbilirrubinemia por clavul\xE1nico.",
        citation: "Sanford Guide."
      }
    ],
    clinicalPearls: [
      "El \xE1cido clavul\xE1nico estimula la motilidad intestinal; darlo al inicio de los alimentos disminuye significativamente la diarrea.",
      "Tratamiento de elecci\xF3n en mordeduras de perro o gato por cobertura de Pasteurella multocida.",
      "Puede provocar ictericia colest\xE1sica hasta varias semanas tras concluir el tratamiento."
    ],
    officialCitation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica IMSS-065-08: Diagn\xF3stico y Manejo de OMA; COFEPRIS M\xE9xico."
  },
  {
    id: "paracetamol",
    genericName: "Paracetamol (Acetaminof\xE9n)",
    tradeNames: "Tempra, Tylenol, Dafloxen, Sedalmerck infantil, Mejoralito",
    category: "Analg\xE9sico / Antipir\xE9tico",
    description: "Analg\xE9sico y antipir\xE9tico de primera elecci\xF3n en todas las etapas pedi\xE1tricas en M\xE9xico. Inhibici\xF3n de s\xEDntesis de prostaglandinas a nivel central sin toxicidad g\xE1strica ni alteraci\xF3n plaquetaria.",
    indications: [
      "Fiebre",
      "Dolor som\xE1tico leve a moderado",
      "Malestar general post-vacunaci\xF3n",
      "Cefalea",
      "Odontalgia"
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 15,
      frequencyHours: 6,
      frequencyLabel: "cada 6 horas seg\xFAn necesidad (m\xEDnimo 4 horas entre tomas)",
      maxDailyDoseMg: 3e3,
      notes: "10 a 15 mg/kg/dosis cada 4 a 6 horas. Dosis m\xE1xima diaria pedi\xE1trica: 60 mg/kg/d\xEDa o m\xE1ximo 1000 mg por toma / 3000-4000 mg al d\xEDa.",
      citation: "Cuadro B\xE1sico Institucional del Sector Salud M\xE9xico; Gu\xEDa de Manejo de la Fiebre en Ni\xF1os, Asociaci\xF3n Mexicana de Pediatr\xEDa."
    },
    adult: {
      standardDoseMg: 650,
      frequencyHours: 6,
      frequencyLabel: "cada 6 a 8 horas seg\xFAn dolor o fiebre",
      maxDailyDoseMg: 4e3,
      notes: "500 mg a 1000 mg cada 6-8 horas. En adultos con peso < 50 kg o hepatopat\xEDa cr\xF3nica no superar 2000-3000 mg/d\xEDa.",
      citation: "Farmacopea de los Estados Unidos Mexicanos (FEUM)."
    },
    presentations: [
      {
        id: "pct-gotas-100",
        name: "Tempra Gotas Pedi\xE1tricas 100 mg / ml",
        type: "drops",
        concentrationMg: 100,
        volumeMl: 1,
        unitLabel: "gotas",
        dropRatio: 25,
        mexicoTradeInfo: "Gotero graduado milim\xE9trico en ml. En M\xE9xico 0.15 ml/kg = 15 mg/kg/dosis"
      },
      {
        id: "pct-susp-120",
        name: "Tempra Jarabe Infantil 120 mg / 5 ml (2.4%)",
        type: "suspension",
        concentrationMg: 120,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 120 ml con vasito dosificador"
      },
      {
        id: "pct-susp-160",
        name: "Tylenol Infantil Jarabe 160 mg / 5 ml (3.2%)",
        type: "suspension",
        concentrationMg: 160,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 120 ml"
      },
      {
        id: "pct-tab-500",
        name: "Tempra / Paracetamol Tabletas 500 mg",
        type: "tablet",
        concentrationMg: 500,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 10 o 20 tabletas"
      },
      {
        id: "pct-tab-1000",
        name: "Tempra Forte / Paracetamol Tabletas 1 g",
        type: "tablet",
        concentrationMg: 1e3,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 10 tabletas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: "caution",
        reason: "En neonatos prematuros reducir dosis a 10 mg/kg/dosis y distanciar a cada 8 horas por inmadurez de la glucuronidaci\xF3n hep\xE1tica.",
        citation: "AAP Pediatric Dosing Handbook."
      }
    ],
    clinicalPearls: [
      "Ant\xEDdoto en intoxicaci\xF3n: N-Acetilciste\xEDna (NAC) IV u oral en las primeras 8 horas post-ingesta.",
      "En soluci\xF3n gotas al 10% (100 mg/ml), dar 0.15 ml por cada kg de peso es exactamente 15 mg/kg.",
      "No se recomienda alternar rutinariamente con ibuprofeno por riesgo de confusi\xF3n en cuidadores y sobredosificaci\xF3n."
    ],
    officialCitation: "Consejo de Salubridad General de M\xE9xico; PLM M\xE9xico; OMS Essential Medicines List."
  },
  {
    id: "ibuprofeno",
    genericName: "Ibuprofeno",
    tradeNames: "Motrin Infantil, Advil, Actron, Dalsy, Algidrin",
    category: "Antiinflamatorio",
    description: "Antiinflamatorio no esteroideo (AINE) con potente acci\xF3n antipir\xE9tica, analg\xE9sica y antiinflamatoria perif\xE9rica mediante inhibici\xF3n reversible de COX-1 y COX-2.",
    indications: [
      "Fiebre refractaria o con componente inflamatorio",
      "Dolor osteomuscular",
      "Otalgia aguda",
      "Dismenorrea",
      "Artralgia"
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 10,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (o cada 6 horas en dolor intenso)",
      maxDailyDoseMg: 2400,
      notes: "5 a 10 mg/kg/dosis cada 6-8 horas. Dosis m\xE1xima diaria pedi\xE1trica: 40 mg/kg/d\xEDa o m\xE1ximo 2400 mg/d\xEDa.",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Manejo de la Fiebre en Pediatr\xEDa, CENETEC / SSA M\xE9xico."
    },
    adult: {
      standardDoseMg: 400,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas con alimentos",
      maxDailyDoseMg: 2400,
      notes: "400 mg cada 8 horas ofrece analgesia similar a 600 mg con menor toxicidad digestiva y renal.",
      citation: "FEUM Farmacopea de los Estados Unidos Mexicanos."
    },
    presentations: [
      {
        id: "ibu-susp-100",
        name: "Motrin Infantil Suspensi\xF3n 100 mg / 5 ml (2%)",
        type: "suspension",
        concentrationMg: 100,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 120 ml sabor frambuesa/uva con jeringa dosificadora en M\xE9xico"
      },
      {
        id: "ibu-susp-200",
        name: "Motrin Pedi\xE1trico / Dalsy 4% Suspensi\xF3n 200 mg / 5 ml",
        type: "suspension",
        concentrationMg: 200,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 120 ml"
      },
      {
        id: "ibu-tab-400",
        name: "Actron / Advil C\xE1psulas de gel 400 mg",
        type: "tablet",
        concentrationMg: 400,
        unitLabel: "c\xE1psulas",
        mexicoTradeInfo: "Caja con 10, 20 o 30 c\xE1psulas de gel de r\xE1pida absorci\xF3n"
      },
      {
        id: "ibu-tab-600",
        name: "Ibuprofeno Tabletas 600 mg",
        type: "tablet",
        concentrationMg: 600,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 20 o 45 tabletas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 3,
        status: "contraindicated",
        reason: "Contraindicado en menores de 3 meses (o peso < 5 kg) por inmadurez del filtrado glomerular y riesgo de lesi\xF3n renal aguda.",
        citation: "COFEPRIS Alerta Sanitaria de AINEs en Lactantes Menores."
      },
      {
        minAgeMonths: 3,
        maxAgeMonths: 6,
        status: "caution",
        reason: "Usar con cautela solo bajo prescripci\xF3n pedi\xE1trica verificada.",
        citation: "AAP Clinical Guidance."
      }
    ],
    clinicalPearls: [
      "Regla r\xE1pida con Motrin al 2%: Peso (kg) dividido entre 3 = ml por toma cada 8 horas.",
      "CONTRAINDICADO formalmente en sospecha de Varicela por riesgo de sobreinfecci\xF3n bacteriana grave invasiva por estreptococo (fascitis necrotizante).",
      "Evitar en deshidrataci\xF3n severa o v\xF3mitos incoercibles hasta restablecer la perfusi\xF3n renal."
    ],
    officialCitation: "Ficha T\xE9cnica Autorizada por COFEPRIS M\xE9xico; American Academy of Pediatrics."
  },
  {
    id: "ceftriaxona",
    genericName: "Ceftriaxona",
    tradeNames: "Rocephin, Cefaxona, Terbac, Megion",
    category: "Antibi\xF3tico",
    description: "Cefalosporina de 3\xAA generaci\xF3n inyectable con amplia vida media plasm\xE1tica (administraci\xF3n cada 24 horas). Alta penetraci\xF3n en SNC, pleura y articulaciones.",
    indications: [
      "Meningitis bacteriana",
      "Sepsis / Bacteriemia",
      "Pielonefritis aguda grave",
      "Neumon\xEDa complicada / Empiema",
      "Infecci\xF3n gonoc\xF3cica"
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 50,
      minMgPerKgPerDay: 50,
      maxMgPerKgPerDay: 100,
      frequencyHours: 24,
      frequencyLabel: "cada 24 horas IV/IM (en meningitis: cada 12 o 24 horas)",
      maxDailyDoseMg: 4e3,
      notes: "Infecciones graves habituales: 50 a 75 mg/kg/d\xEDa cada 24h. En Meningitis: 100 mg/kg/d\xEDa (m\xE1ximo 4 g/d\xEDa).",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Manejo de la Meningitis Bacteriana, CENETEC / IMSS M\xE9xico."
    },
    adult: {
      standardDoseMg: 1e3,
      frequencyHours: 24,
      frequencyLabel: "cada 24 horas IV/IM (en meningitis: 2000 mg cada 12 horas)",
      maxDailyDoseMg: 4e3,
      notes: "1 a 2 g IV cada 24h. En meningitis bacteriana: 2 g IV cada 12 horas.",
      citation: "Cat\xE1logo de Medicamentos del Sector Salud M\xE9xico."
    },
    presentations: [
      {
        id: "ctx-vial-1000-iv",
        name: "Rocephin / Cefaxona Frasco \xC1mpula 1 g IV + Diluyente",
        type: "ampoule",
        concentrationMg: 1e3,
        volumeMl: 10,
        unitLabel: "ml",
        mexicoTradeInfo: "Vial de 1 g con ampolleta con agua est\xE9ril para reconstituir (solo para infusi\xF3n IV)"
      },
      {
        id: "ctx-vial-1000-im",
        name: "Rocephin Frasco \xC1mpula 1 g IM + Lidoca\xEDna al 1%",
        type: "ampoule",
        concentrationMg: 1e3,
        volumeMl: 3.5,
        unitLabel: "ml",
        mexicoTradeInfo: "Vial para inyecci\xF3n intramuscular profunda con anest\xE9sico local"
      },
      {
        id: "ctx-vial-500",
        name: "Ceftriaxona Frasco \xC1mpula 500 mg IV/IM",
        type: "ampoule",
        concentrationMg: 500,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Presentaci\xF3n pedi\xE1trica com\xFAn en M\xE9xico"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 0.92,
        status: "contraindicated",
        reason: "CONTRAINDICACI\xD3N ABSOLUTA EN NEONATOS (< 28 D\xCDAS): Desplaza la bilirrubina de la alb\xFAmina s\xE9rica provocando Kern\xEDcterus y forma precipitados letales de Ceftriaxona-Calcio en pulm\xF3n y ri\xF1\xF3n si se coadministra con calcio parenteral. En neonatos utilizar CEFOTAXIMA o AMPICILINA+GENTAMICINA.",
        citation: "Alerta Sanitaria COFEPRIS y FDA Black Box Warning."
      }
    ],
    clinicalPearls: [
      "Alerta cr\xEDtica: NUNCA mezclar ni pasar en la misma v\xEDa con soluciones que contengan Calcio (como Soluci\xF3n Hartman o Ringer Lactato).",
      "No requiere ajuste en insuficiencia renal pura debido a su doble v\xEDa de eliminaci\xF3n compensatoria (renal y biliar).",
      'Puede producir pseudo-litiasis biliar ("barro biliar") transitoria y asintom\xE1tica en tratamientos prolongados.'
    ],
    officialCitation: "Alerta Sanitaria COFEPRIS / FDA Safety Alert; Sanford Guide to Antimicrobial Therapy."
  },
  {
    id: "dexametasona",
    genericName: "Dexametasona",
    tradeNames: "Alin, Decadron, Fortecortin",
    category: "Corticosteroide",
    description: "Glucocorticoide sint\xE9tico de m\xE1xima potencia antiinflamatoria (25 veces mayor que hidrocortisona) sin efecto mineralocorticoide. Duraci\xF3n biol\xF3gica de acci\xF3n prolongada (36-72 horas).",
    indications: [
      "Laringitis aguda / Crup viral (laringotraqueobronquitis)",
      "Edema de v\xEDa a\xE9rea superior / Extubaci\xF3n",
      "Crisis asm\xE1tica grave (pauta corta)",
      "Meningitis bacteriana en pediatr\xEDa y adultos"
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 0.15,
      frequencyHours: 24,
      frequencyLabel: "dosis \xFAnica (puede repetirse a las 24 horas si persiste estridor)",
      maxDailyDoseMg: 16,
      notes: "En Crup (laringitis): 0.15 mg/kg v\xEDa oral en dosis \xFAnica es tan eficaz como 0.6 mg/kg (tope 10 a 16 mg). En M\xE9xico, la ampolla inyectable de Alin (8 mg/2ml o 4 mg/ml) se administra por V\xCDA ORAL con un poco de jugo o jarabe para evitar el dolor de la inyecci\xF3n.",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Manejo del Crup Lar\xEDngeo, CENETEC / SSA M\xE9xico."
    },
    adult: {
      standardDoseMg: 8,
      frequencyHours: 24,
      frequencyLabel: "cada 12 a 24 horas IM / IV / VO seg\xFAn gravedad",
      maxDailyDoseMg: 24,
      notes: "4 a 8 mg IM/IV o VO en dosis \xFAnica o pauta corta (1-3 d\xEDas).",
      citation: "PLM Diccionario de Especialidades Farmac\xE9uticas M\xE9xico."
    },
    presentations: [
      {
        id: "dex-amp-8-alin",
        name: "Alin Ampolla 8 mg / 2 ml (Inyectable o Bebible)",
        type: "ampoule",
        concentrationMg: 8,
        volumeMl: 2,
        unitLabel: "ml",
        mexicoTradeInfo: "Marca l\xEDder en M\xE9xico (Chinoin), ampolleta de vidrio de 2 ml (4 mg/ml)"
      },
      {
        id: "dex-amp-4",
        name: "Dexametasona Ampolla 4 mg / 1 ml (Sector Salud)",
        type: "ampoule",
        concentrationMg: 4,
        volumeMl: 1,
        unitLabel: "ml",
        mexicoTradeInfo: "Presentaci\xF3n gen\xE9rica en hospitales IMSS / ISSSTE / SSA"
      },
      {
        id: "dex-tab-4",
        name: "Dexametasona Tabletas 4 mg",
        type: "tablet",
        concentrationMg: 4,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 10 tabletas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: "caution",
        reason: "En neonatos prematuros el uso repetido se ha asociado a alteraciones del neurodesarrollo; limitar a indicaciones precisas de displasia broncopulmonar.",
        citation: "AAP Neonatal Resuscitation Guidelines."
      }
    ],
    clinicalPearls: [
      "En Crup leve, moderado o grave: La ampolla inyectable de Alin tiene excelente absorci\xF3n por V\xCDA ORAL; se mezcla con 5 ml de jugo y ahorra el trauma de la inyecci\xF3n en el ni\xF1o.",
      "Su vida media de hasta 72 horas cubre habitualmente toda la fase cr\xEDtica de la laringitis con una sola dosis.",
      "En meningitis por neumococo o H. influenzae, administrar 15-20 minutos antes de la 1\xAA dosis de antibi\xF3tico para prevenir hipoacusia neurosensorial."
    ],
    officialCitation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica CENETEC M\xE9xico; British Medical Journal Best Practice Croup."
  },
  {
    id: "salbutamol",
    genericName: "Salbutamol (Albuterol)",
    tradeNames: "Ventolin, Aerolin, Salbutol, Combivent (con ipratropio)",
    category: "Respiratorio",
    description: "Agonista beta-2 adren\xE9rgico de acci\xF3n corta (SABA). Relaja el m\xFAsculo liso bronquial aliviando el broncoespasmo agudo en 3 a 5 minutos.",
    indications: [
      "Crisis asm\xE1tica aguda",
      "Broncoespasmo reversible",
      "Bronquiolitis aguda (prueba terap\xE9utica)"
    ],
    pediatric: {
      frequencyHours: 4,
      frequencyLabel: "cada 20 min en la 1\xAA hora de crisis; luego cada 4-6 horas seg\xFAn gravedad",
      maxDailyDoseMg: 20,
      notes: "Crisis moderada con aeroc\xE1mara con mascarilla facial: 2 a 4 disparos (100 mcg/puff) cada 20 min (hasta 3 series). En crisis severa: 6 a 10 disparos con espaciador. Nebulizaci\xF3n: 0.15 mg/kg (min 1.25 mg, max 5 mg).",
      citation: "Gu\xEDa Mexicana del Asma (GUIMA) 2024 / Global Initiative for Asthma (GINA)."
    },
    adult: {
      standardDoseMg: 2,
      frequencyHours: 4,
      frequencyLabel: "2 inhalaciones (200 mcg) cada 4 a 6 horas seg\xFAn necesidad",
      maxDailyDoseMg: 8,
      notes: "2 puffs de 100 mcg cada 4 a 6h. En crisis aguda hasta 4-8 puffs con c\xE1mara espaciadora.",
      citation: "Cat\xE1logo de Medicamentos del Sector Salud M\xE9xico."
    },
    presentations: [
      {
        id: "sal-inh-100",
        name: "Ventolin / Salbutamol Aerosol 100 mcg / dosis (200 dosis)",
        type: "inhaler",
        concentrationMg: 0.1,
        unitLabel: "disparos (puffs)",
        mexicoTradeInfo: "Inhalador presurizado de dosis medida MDI (Sector Salud y farmacias)"
      },
      {
        id: "sal-neb-5",
        name: "Salbutamol Soluci\xF3n para Nebulizar 5 mg / ml",
        type: "drops",
        concentrationMg: 5,
        volumeMl: 1,
        unitLabel: "gotas",
        dropRatio: 20,
        mexicoTradeInfo: "Frasco gotero de 10 ml para nebulizador en urgencias"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 12,
        status: "caution",
        reason: "En lactantes con bronquiolitis aguda la respuesta es escasa por falta de receptores beta-2 funcionales; realizar prueba terap\xE9utica y suspender si no hay mejor\xEDa cl\xEDnica.",
        citation: "GPC Bronquiolitis CENETEC."
      }
    ],
    clinicalPearls: [
      "El uso con aeroc\xE1mara espaciadora con v\xE1lvula es tan o m\xE1s eficaz que la nebulizaci\xF3n tradicional continua en crisis asm\xE1ticas y genera menos taquicardia.",
      "Efectos esperables: temblor distal transitorio, taquicardia refleja e hipopotasemia transitoria por redistribuci\xF3n celular de potasio.",
      "Si un paciente requiere salbutamol m\xE1s de 2 veces por semana, indica asma descontrolada y necesidad de corticoide inhalado de mantenimiento (budesonida o fluticasona)."
    ],
    officialCitation: "Gu\xEDa Mexicana del Asma (GUIMA); GINA 2024."
  },
  {
    id: "ondansetron",
    genericName: "Ondansetr\xF3n",
    tradeNames: "Zofran, Modifical, Danitron",
    category: "Antiem\xE9tico / Gastro",
    description: "Antagonista selectivo de receptores 5-HT3 de serotonina. Inhibe el reflejo del v\xF3mito a nivel central y en aferencias vagales intestinales.",
    indications: [
      "V\xF3mitos incoercibles en Gastroenteritis Aguda (GEA) para permitir tolerancia oral",
      "Profilaxis de n\xE1useas y v\xF3mitos postoperatorios"
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 0.15,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (dosis \xFAnica suele ser suficiente en urgencias)",
      maxDailyDoseMg: 12,
      notes: "Dosis pedi\xE1trica: 0.15 mg/kg/dosis (m\xE1ximo 4 mg en ni\xF1os de 2 a 4 a\xF1os; 8 mg en > 12 a\xF1os). En GEA una sola dosis oral rescata la tolerancia a suero oral y reduce ingresos hospitalarios a la mitad.",
      citation: "Gu\xEDa de Manejo de la Gastroenteritis Aguda en Pediatr\xEDa, Asociaci\xF3n Mexicana de Pediatr\xEDa; ESPGHAN Guidelines."
    },
    adult: {
      standardDoseMg: 4,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas VO o IV seg\xFAn gravedad",
      maxDailyDoseMg: 16,
      notes: "4 a 8 mg VO o IV cada 8 horas.",
      citation: "Cuadro B\xE1sico del Sector Salud M\xE9xico."
    },
    presentations: [
      {
        id: "ond-tab-4-zydis",
        name: "Zofran Zydis Tabletas Bucodispersables 4 mg",
        type: "tablet",
        concentrationMg: 4,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Se deshace en la lengua en segundos sin necesidad de tragar agua (ideal si vomita)"
      },
      {
        id: "ond-jar-4",
        name: "Ondansetr\xF3n Jarabe / Soluci\xF3n Oral 4 mg / 5 ml",
        type: "suspension",
        concentrationMg: 4,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 50 ml con vasito"
      },
      {
        id: "ond-amp-4",
        name: "Ondansetr\xF3n Ampolla Inyectable 4 mg / 2 ml",
        type: "ampoule",
        concentrationMg: 4,
        volumeMl: 2,
        unitLabel: "ml",
        mexicoTradeInfo: "Para administraci\xF3n IV lenta o IM"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 6,
        status: "caution",
        reason: "Uso limitado y con escasa evidencia en menores de 6 meses; priorizar rehidrataci\xF3n oral lenta fraccionada con jeringa.",
        citation: "AAP Guidelines."
      }
    ],
    clinicalPearls: [
      "En gastroenteritis pedi\xE1trica: Dar 1 dosis bucodispersable, esperar 15 a 30 minutos sin dar nada, y luego iniciar suero de rehidrataci\xF3n oral a sorbos peque\xF1os (5 ml cada 2 a 5 minutos).",
      "A diferencia de la metoclopramida (Carnotprim), NO produce crisis dist\xF3nicas extrapiramidales ni espasmo de torsi\xF3n en ni\xF1os.",
      "Efecto secundario benigno: puede aumentar levemente la fluidez de las evacuaciones diarreicas al retener l\xEDquidos en la luz intestinal."
    ],
    officialCitation: "Consejo de Salubridad General M\xE9xico; Cochrane Review on Antiemetics in Acute Gastroenteritis."
  },
  {
    id: "azitromicina",
    genericName: "Azitromicina",
    tradeNames: "Zithromax, Azitrocin, Macrozit, Texis",
    category: "Antibi\xF3tico",
    description: "Macr\xF3lido azalida con alta concentraci\xF3n intracelular y prolongada vida media tisular. Activo contra bacterias at\xEDpicas (Mycoplasma pneumoniae, Chlamydia pneumoniae) y Bordetella pertussis.",
    indications: [
      "Neumon\xEDa at\xEDpica",
      "Tos ferina / Coqueluche (tratamiento y profilaxis de contactos)",
      "Faringitis estreptoc\xF3cica en pacientes con alergia anafil\xE1ctica grave a betalact\xE1micos"
    ],
    pediatric: {
      recommendedMgPerKgPerDay: 10,
      frequencyHours: 24,
      frequencyLabel: "cada 24 horas durante 3 a 5 d\xEDas",
      maxDailyDoseMg: 500,
      notes: "Pauta de 3 d\xEDas: 10 mg/kg/d\xEDa una vez al d\xEDa. Pauta de 5 d\xEDas: 10 mg/kg el d\xEDa 1, luego 5 mg/kg/d\xEDa los d\xEDas 2 al 5. M\xE1ximo 500 mg/d\xEDa.",
      citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Neumon\xEDa Adquirida en la Comunidad en Pediatr\xEDa, CENETEC M\xE9xico."
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 24,
      frequencyLabel: "cada 24 horas durante 3 d\xEDas",
      maxDailyDoseMg: 500,
      notes: "500 mg VO una vez al d\xEDa durante 3 d\xEDas consecutivos (dosis acumulada 1.5 g).",
      citation: "Cat\xE1logo Institucional de Medicamentos M\xE9xico."
    },
    presentations: [
      {
        id: "azi-susp-200",
        name: "Azitrocin / Zithromax Suspensi\xF3n 200 mg / 5 ml",
        type: "suspension",
        concentrationMg: 200,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con polvo para reconstituir a 15 ml o 30 ml con pipeta dosificadora"
      },
      {
        id: "azi-tab-500",
        name: "Azitromicina Tabletas 500 mg",
        type: "tablet",
        concentrationMg: 500,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 3 o 4 tabletas"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 1,
        status: "caution",
        reason: "Asociaci\xF3n epidemiol\xF3gica con estenosis hipertr\xF3fica de p\xEDloro en neonatos; valorar riesgo-beneficio estricto en profilaxis de tos ferina.",
        citation: "CDC Pertussis Prophylaxis Guidance."
      }
    ],
    clinicalPearls: [
      "Gracias a su acumulaci\xF3n tisular en fagocitos, un esquema de 3 a 5 d\xEDas mantiene niveles terap\xE9uticos activos durante 7 a 10 d\xEDas.",
      "Monitorear intervalo QTc en el electrocardiograma en pacientes con cardiopat\xEDa arritmog\xE9nica.",
      "Excelente biodisponibilidad y mejor tolerancia digestiva que la eritromicina."
    ],
    officialCitation: "IDSA Guidelines; COFEPRIS M\xE9xico; CDC Guidelines for Pertussis."
  },
  {
    id: "metamizol",
    genericName: "Metamizol (Dipirona)",
    tradeNames: "Neo-Melubrina, Conmel, Prodolina, Algi-M-Plus",
    category: "Analg\xE9sico / Antipir\xE9tico",
    description: "Derivado pirazol\xF3nico de amplio uso en M\xE9xico con potente acci\xF3n antipir\xE9tica, analg\xE9sica y espasmol\xEDtica visceral.",
    indications: [
      "Fiebre alta refractaria a paracetamol e ibuprofeno",
      "Dolor postoperatorio o c\xF3lico visceral moderado a grave"
    ],
    pediatric: {
      recommendedMgPerKgPerDose: 15,
      frequencyHours: 6,
      frequencyLabel: "cada 6 a 8 horas (m\xE1ximo 4 tomas al d\xEDa)",
      maxDailyDoseMg: 2e3,
      notes: "10 a 20 mg/kg/dosis cada 6-8 horas. En M\xE9xico se reserva para fiebre refractaria que no cede a medidas habituales.",
      citation: "Cuadro B\xE1sico del Sector Salud M\xE9xico (IMSS/ISSSTE/SSA)."
    },
    adult: {
      standardDoseMg: 500,
      frequencyHours: 8,
      frequencyLabel: "cada 8 horas (500 mg a 1000 mg cada 6-8 horas)",
      maxDailyDoseMg: 4e3,
      notes: "500 mg a 1 g cada 6-8h VO o en infusi\xF3n IV lenta diluida en 100 ml en 20 minutos para prevenir hipotensi\xF3n severa.",
      citation: "Farmacopea de los Estados Unidos Mexicanos."
    },
    presentations: [
      {
        id: "mtm-jar-250",
        name: "Neo-Melubrina Jarabe Infantil 250 mg / 5 ml",
        type: "suspension",
        concentrationMg: 250,
        volumeMl: 5,
        unitLabel: "ml",
        mexicoTradeInfo: "Frasco con 100 ml con vasito dosificador en M\xE9xico"
      },
      {
        id: "mtm-gotas-500",
        name: "Neo-Melubrina Gotas 500 mg / ml",
        type: "drops",
        concentrationMg: 500,
        volumeMl: 1,
        unitLabel: "gotas",
        dropRatio: 20,
        mexicoTradeInfo: "Frasco gotero con 15 ml (aprox 25 mg por gota)"
      },
      {
        id: "mtm-tab-500",
        name: "Neo-Melubrina / Metamizol Tabletas 500 mg",
        type: "tablet",
        concentrationMg: 500,
        unitLabel: "tabletas",
        mexicoTradeInfo: "Caja con 10 tabletas"
      },
      {
        id: "mtm-amp-1000",
        name: "Metamizol Ampolla 1 g / 2 ml",
        type: "ampoule",
        concentrationMg: 1e3,
        volumeMl: 2,
        unitLabel: "ml",
        mexicoTradeInfo: "Ampolleta de 2 ml para uso IV diluido o IM en hospital"
      }
    ],
    ageRestrictions: [
      {
        minAgeMonths: 0,
        maxAgeMonths: 3,
        status: "contraindicated",
        reason: "Contraindicado en menores de 3 meses o con peso inferior a 5 kg.",
        citation: "Cat\xE1logo Oficial de Medicamentos M\xE9xico."
      }
    ],
    clinicalPearls: [
      "Alerta hemodin\xE1mica: La administraci\xF3n intravenosa directa r\xE1pida puede desencadenar vasodilataci\xF3n severa, hipotensi\xF3n arterial brusca y choque. Siempre infundir diluido en 15 a 20 minutos.",
      "Riesgo de Agranulocitosis (idiosincr\xE1sico): Instruir al paciente para suspender de inmediato si presenta odinofagia ulcerosa, aftas o fiebre inexplicable.",
      "Excelente efecto antiespasm\xF3dico en c\xF3lico biliar o renoureteral."
    ],
    officialCitation: "Consejo de Salubridad General M\xE9xico; PLM M\xE9xico."
  }
];

// src/data/diagnosticsData.ts
var INITIAL_DIAGNOSTICS = [
  {
    id: "faringoamigdalitis",
    name: "Faringoamigdalitis Aguda Estreptoc\xF3cica (EBHGA)",
    specialty: "Pediatr\xEDa",
    symptoms: [
      "Dolor de garganta s\xFAbito (odinofagia marcada)",
      "Fiebre > 38.5 \xB0C",
      "Exudado amigdalino blanquecino / purulento",
      "Adenopat\xEDas cervicales anteriores dolorosas",
      "Ausencia de tos, rinorrea o disfon\xEDa (s\xEDntomas que descartan etiolog\xEDa viral)"
    ],
    firstLineDrugs: ["amoxicilina"],
    alternativeDrugs: ["azitromicina"],
    diagnosticCriteria: [
      "Escala de Centor / Criterios de McIsaac modificados:",
      "- Fiebre > 38 \xB0C (+1)",
      "- Ausencia de tos (+1)",
      "- Adenopat\xEDas anteriores dolorosas (+1)",
      "- Exudado amigdalino (+1)",
      "- Edad 3 a 14 a\xF1os (+1), 15 a 44 a\xF1os (0), \u2265 45 a\xF1os (-1)",
      "Puntuaci\xF3n \u2265 3: Justifica prueba r\xE1pida de detecci\xF3n de ant\xEDgeno estreptoc\xF3cico (Streptotest) o cultivo."
    ],
    diagnosticMethodology: "En la gran mayor\xEDa de consultorios en M\xE9xico: Si la puntuaci\xF3n McIsaac es < 3 o hay rinorrea/tos/conjuntivitis, el origen es VIRAL y NO requiere antibi\xF3tico. En pacientes de 3 a 15 a\xF1os con puntuaci\xF3n \u2265 3, realizar prueba r\xE1pida si se dispone. Si no se dispone de test y la cl\xEDnica es compatible, iniciar Amoxicilina.",
    pearls: [
      "En menores de 3 a\xF1os la etiolog\xEDa por Streptococcus pyogenes es menor al 5%; el tratamiento antibi\xF3tico no est\xE1 indicado rutinariamente a esa edad.",
      "El tratamiento con Amoxicilina busca prevenir la Fiebre Reum\xE1tica Aguda y glomerulonefritis posestreptoc\xF3cica.",
      "En caso de alergia grave a penicilinas confirmada, utilizar Azitromicina o Claritromicina."
    ],
    citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Manejo de la Faringoamigdalitis Aguda, CENETEC / Secretar\xEDa de Salud de M\xE9xico (IMSS-073-08); IDSA Guidelines."
  },
  {
    id: "oma",
    name: "Otitis Media Aguda (OMA)",
    specialty: "Pediatr\xEDa",
    symptoms: [
      "Otalgia aguda s\xFAbita (en lactantes: llanto nocturno, irritabilidad, frotarse la oreja)",
      "Fiebre",
      "Otorrea purulenta no debida a otitis externa",
      "Hipoacusia de conducci\xF3n transitoria"
    ],
    firstLineDrugs: ["amoxicilina"],
    alternativeDrugs: ["amoxicilina-clavulanico", "ceftriaxona"],
    diagnosticCriteria: [
      "Tr\xEDada diagn\xF3stica indispensable en otoscop\xEDa:",
      "1. Inicio agudo de signos y s\xEDntomas.",
      "2. Signos de inflamaci\xF3n de la membrana timp\xE1nica (eritema intenso, t\xEDmpano hiper\xE9mico abombado).",
      "3. Exudado en o\xEDdo medio (abombamiento timp\xE1nico marcado, nivel hidroa\xE9reo)."
    ],
    diagnosticMethodology: "La otoscop\xEDa neum\xE1tica o directa es el est\xE1ndar. El abombamiento marcado de la membrana timp\xE1nica tiene el mayor valor predictivo positivo. Otitis severa: Fiebre \u2265 39 \xB0C, otalgia moderada a grave o bilateralidad en menores de 2 a\xF1os.",
    pearls: [
      "Conducta expectante: En ni\xF1os mayores de 2 a\xF1os con OMA unilateral no grave, es seguro mantener analgesia con paracetamol/ibuprofeno y reevaluar a las 48-72 horas antes de indicar antibi\xF3tico.",
      "Dosis alta de Amoxicilina (80-90 mg/kg/d\xEDa): Necesaria para superar concentraciones en fluido del o\xEDdo medio y vencer neumococos con sensibilidad intermedia en M\xE9xico.",
      "Si fall\xF3 amoxicilina a las 72h o hay s\xEDndrome otitis-conjuntivitis, prescribir Amoxicilina/Clavul\xE1nico."
    ],
    citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Tratamiento de la Otitis Media Aguda en la Edad Pedi\xE1trica, CENETEC / SSA M\xE9xico (IMSS-065-08); AAP Guidelines."
  },
  {
    id: "nac-pediatrica",
    name: "Neumon\xEDa Adquirida en la Comunidad (NAC)",
    specialty: "Pediatr\xEDa",
    symptoms: [
      "Taquipnea (el signo cl\xEDnico m\xE1s sensible seg\xFAn la OMS)",
      "Fiebre persistente",
      "Tiraje subcostal o intercostal",
      "Aleteo nasal y quejido respiratorio",
      "Tos productiva o seca"
    ],
    firstLineDrugs: ["amoxicilina"],
    alternativeDrugs: ["azitromicina", "ceftriaxona"],
    diagnosticCriteria: [
      "Valores de Taquipnea seg\xFAn la OMS (en reposo sin llanto):",
      "- < 2 meses: \u2265 60 respiraciones/minuto",
      "- 2 a 11 meses: \u2265 50 respiraciones/minuto",
      "- 1 a 5 a\xF1os: \u2265 40 respiraciones/minuto",
      "- > 5 a\xF1os: \u2265 20-25 respiraciones/minuto"
    ],
    diagnosticMethodology: "Diagn\xF3stico esencialmente CL\xCDNICO. La radiograf\xEDa de t\xF3rax no es obligatoria en casos ambulatorios leves que responden adecuadamente; se reserva para sospecha de derrame pleural, neumot\xF3rax o falta de respuesta tras 48h.",
    pearls: [
      "Streptococcus pneumoniae es el pat\xF3geno bacteriano predominante a partir de los 3 meses de vida.",
      "En escolares (> 5 a\xF1os) con febr\xEDcula, tos seca persistente y crepitantes difusos, sospechar neumon\xEDa at\xEDpica por Mycoplasma pneumoniae y tratar con Azitromicina.",
      "Criterios de hospitalizaci\xF3n inmediata: saturaci\xF3n de O2 < 92%, quejido respiratorio audible, cianosis o somnolencia."
    ],
    citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Tratamiento de la Neumon\xEDa Adquirida en la Comunidad en Pediatr\xEDa, CENETEC / SSA M\xE9xico (IMSS-120-08); OMS."
  },
  {
    id: "crisis-asmatica",
    name: "Crisis Asm\xE1tica Aguda / Broncoespasmo",
    specialty: "Neumolog\xEDa",
    symptoms: [
      "Dificultad respiratoria progresiva",
      "Sibilancias espiratorias audibles a la auscultaci\xF3n",
      "Tiraje intercostal y supraesternal",
      "Dificultad para hablar en oraciones continuas",
      "Opresi\xF3n tor\xE1cica"
    ],
    firstLineDrugs: ["salbutamol"],
    alternativeDrugs: ["dexametasona"],
    diagnosticCriteria: [
      "Escala de Evaluaci\xF3n (Pulmonary Score o Wood-Downes):",
      "- Frecuencia respiratoria elevada",
      "- Intensidad de sibilancias",
      "- Uso de musculatura accesoria (esternocleidomastoideo)",
      "- Saturaci\xF3n de Ox\xEDgeno (Leve: \u2265 95%, Moderada: 92-94%, Grave: < 92%)"
    ],
    diagnosticMethodology: 'Evaluaci\xF3n r\xE1pida ABCDE. El "t\xF3rax silente" (ausencia de sibilancias con gran disnea) indica obstrucci\xF3n severa y riesgo inminente de paro respiratorio.',
    pearls: [
      "Tratamiento de rescate: Salbutamol con aeroc\xE1mara con mascarilla facial (2 a 4 puffs cada 20 min en la 1\xAA hora).",
      "Corticoide sist\xE9mico precoz en crisis moderada o grave (Dexametasona oral 0.3-0.6 mg/kg o Prednisona 1-2 mg/kg).",
      "Meta de oxigenoterapia: mantener saturaci\xF3n entre 94% y 98%."
    ],
    citation: "Gu\xEDa Mexicana del Asma (GUIMA) 2024; Global Initiative for Asthma (GINA); GPC IMSS-009-08."
  },
  {
    id: "crup-laringitis",
    name: "Crup Viral / Laringotraque\xEDtis Aguda",
    specialty: "Urgencias",
    symptoms: [
      'Tos perruna o met\xE1lica ("tos de foca")',
      "Estridor lar\xEDngeo inspiratorio",
      "Disfon\xEDa o llanto ronco",
      "Dificultad respiratoria de predominio nocturno",
      "Pr\xF3dromos catarrales previos"
    ],
    firstLineDrugs: ["dexametasona"],
    alternativeDrugs: ["salbutamol"],
    diagnosticCriteria: [
      "Escala de Westley para Crup:",
      "- Estridor (ausente: 0, al llorar: 1, en reposo: 2)",
      "- Tiraje (ninguno: 0, leve: 1, moderado: 2, grave: 3)",
      "- Entrada de aire (normal: 0, disminuida: 1, muy disminuida: 2)",
      "- Cianosis (ninguna: 0, con agitaci\xF3n: 4, en reposo: 5)",
      "- Consciencia (normal: 0, alterada: 5)"
    ],
    diagnosticMethodology: "Diagn\xF3stico cl\xEDnico inmediato. La tr\xEDada de tos perruna, estridor y disfon\xEDa en ni\xF1o de 6 meses a 3 a\xF1os es diagn\xF3stica. Si hay babeo excesivo o postura en tr\xEDpode, sospechar epiglotitis aguda y no manipular la v\xEDa a\xE9rea.",
    pearls: [
      "Dexametasona oral (0.15 mg/kg en dosis \xFAnica) es el tratamiento indicado en TODOS los grados de Crup.",
      "En estridor de reposo moderado a grave: nebulizar con Adrenalina en ox\xEDgeno a 6-8 L/min.",
      "Observar al menos 2 a 3 horas en urgencias por el riesgo de efecto rebote de la adrenalina."
    ],
    citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Diagn\xF3stico y Manejo del Crup Lar\xEDngeo, CENETEC / SSA M\xE9xico; BMJ Best Practice."
  },
  {
    id: "gea-deshidratacion",
    name: "Gastroenteritis Aguda (GEA) y Deshidrataci\xF3n",
    specialty: "Pediatr\xEDa",
    symptoms: [
      "Diarrea acuosa de inicio s\xFAbito",
      "V\xF3mitos repetidos",
      "Fiebre",
      "Sed intensa o letargo",
      "Mucosas orales secas, ausencia de l\xE1grimas y signo del pliegue positivo"
    ],
    firstLineDrugs: ["ondansetron"],
    alternativeDrugs: ["paracetamol"],
    diagnosticCriteria: [
      "Escala de Deshidrataci\xF3n Cl\xEDnica (Clinical Dehydration Scale - CDS):",
      "- Ojos hundidos (0-2)",
      "- Mucosas secas (0-2)",
      "- L\xE1grimas ausentes (0-2)",
      "- Estado general (0-2)",
      "0: Sin deshidrataci\xF3n. 1-4: Leve/moderada. 5-8: Moderada/grave."
    ],
    diagnosticMethodology: "Evaluar grado de deshidrataci\xF3n y perfusi\xF3n perif\xE9rica (llenado capilar normal < 2 seg). Los antibi\xF3ticos no est\xE1n indicados en diarreas acuosas en ni\xF1os en M\xE9xico.",
    pearls: [
      "El tratamiento principal es el Suero Vida Oral (SRO) de baja osmolaridad a libre demanda.",
      "Una dosis de Ondansetr\xF3n bucodispersable (0.15 mg/kg) rescata la v\xEDa oral si hay v\xF3mitos incoercibles.",
      "Continuar la alimentaci\xF3n habitual temprana y lactancia materna; no diluir f\xF3rmulas l\xE1cteas."
    ],
    citation: "Gu\xEDa de Pr\xE1ctica Cl\xEDnica: Prevenci\xF3n, Diagn\xF3stico y Tratamiento de la Enfermedad Diarreica Aguda, CENETEC / SSA M\xE9xico; Plan Vida Suero Oral SSA."
  }
];

// src/data/clinicalPearls.ts
var INITIAL_PEARLS = [
  {
    id: "pearl-1",
    title: "Regla de Oro en Dosis Pedi\xE1trica: El Techo de Adulto",
    category: "Farmacolog\xEDa y Seguridad",
    summary: "Nunca un paciente pedi\xE1trico con sobrepeso u obesidad debe recibir una dosis superior a la m\xE1xima de adulto recomendada.",
    diagnosticMethod: "Verificaci\xF3n de peso real vs percentil 50 para la talla (peso ideal) en ni\xF1os con sobrepeso para el c\xE1lculo de f\xE1rmacos hidrof\xEDlicos (aminogluc\xF3sidos, betalact\xE1micos).",
    treatmentPointers: [
      "Si el c\xE1lculo por kg arroja 1200 mg de amoxicilina por toma, se debe topar a 875-1000 mg (dosis est\xE1ndar m\xE1xima de adulto).",
      "Paracetamol no debe superar 1000 mg por toma ni 4 g/d\xEDa en ning\xFAn adolescente, sin importar que pese 80 kg.",
      "Ibuprofeno tope m\xE1ximo: 400-600 mg por toma o 2400 mg/d\xEDa."
    ],
    evidenceLevel: "Consenso Internacional OMS / AAP",
    source: "American Academy of Pediatrics (AAP) Pediatric Dosing Guidelines"
  },
  {
    id: "pearl-2",
    title: "Diagn\xF3stico Diferencial: Faringitis Viral vs Estreptoc\xF3cica",
    category: "Infectolog\xEDa Pedi\xE1trica",
    summary: "M\xE1s del 80% de las faringitis agudas en menores de 3 a\xF1os y m\xE1s del 50% en escolares son virales (rinovirus, adenovirus, EBV, enterovirus).",
    diagnosticMethod: "Aplicar criterios de Centor/McIsaac. Si hay tos, conjuntivitis, aftas en mucosa bucal (herpangina) o diarrea, el origen es casi invariablemente VIRAL. No solicitar ni tratar con antibi\xF3ticos.",
    treatmentPointers: [
      "Test r\xE1pido de ant\xEDgeno estreptoc\xF3cico s\xF3lo si McIsaac \u2265 3.",
      "El tratamiento antibi\xF3tico tiene como fin principal prevenir la fiebre reum\xE1tica; un retraso de 48-72h en el inicio no aumenta el riesgo de secuelas.",
      "Amoxicilina oral 50 mg/kg/d\xEDa en 1 o 2 tomas durante 10 d\xEDas es el tratamiento de primera l\xEDnea."
    ],
    evidenceLevel: "Gu\xEDa IDSA / GPC",
    source: "Infectious Diseases Society of America (IDSA) Pharyngitis Guidelines"
  },
  {
    id: "pearl-3",
    title: "Ceftriaxona y Contraindicaci\xF3n Absoluta en el Neonato",
    category: "Seguridad Farmacol\xF3gica",
    summary: "La ceftriaxona est\xE1 formalmente contraindicada en neonatos (< 28 d\xEDas) por dos mecanismos letales.",
    diagnosticMethod: "Monitoreo de ictericia neonatal, bilirrubina s\xE9rica y antecedentes de administraci\xF3n de soluciones parenterales con calcio.",
    treatmentPointers: [
      "1. Desplazamiento masivo de bilirrubina ligada a alb\xFAmina -> hiperbilirrubinemia libre y encefalopat\xEDa por Kern\xEDcterus.",
      "2. Precipitaci\xF3n irreversible de sales de ceftriaxona-calcio en microvasculatura pulmonar y renal cuando se usa conjuntamente con soluciones con calcio (como Ringer Lactato).",
      "Alternativa segura en neonatolog\xEDa: CEFOTAXIMA (no desplaza la bilirrubina ni interact\xFAa con calcio de forma letal)."
    ],
    evidenceLevel: "FDA Black Box Warning",
    source: "FDA Drug Safety Communication / Sanford Guide"
  },
  {
    id: "pearl-4",
    title: "Abordaje de la Crisis Asm\xE1tica con Aeroc\xE1mara vs Nebulizador",
    category: "Urgencias Respiratorias",
    summary: "La administraci\xF3n de Salbutamol en aerosol presurizado con c\xE1mara espaciadora con v\xE1lvula es superior o igual a la nebulizaci\xF3n en todos los niveles de gravedad.",
    diagnosticMethod: "Evaluaci\xF3n r\xE1pida de saturaci\xF3n de O2, frecuencia respiratoria y uso de musculatura accesoria con la escala Pulmonary Score.",
    treatmentPointers: [
      "Menor dep\xF3sito de part\xEDculas en v\xEDa a\xE9rea superior y mejor penetraci\xF3n alveolar con aeroc\xE1mara.",
      "Menos efectos colaterales (taquicardia marcada, temblor y ansiedad) que con el nebulizador.",
      "En crisis severa: 4 a 8 puffs cada 20 minutos durante la primera hora + Dexametasona oral precoz."
    ],
    evidenceLevel: "Revisi\xF3n Cochrane / GINA 2024",
    source: "Global Initiative for Asthma (GINA) & Cochrane Database"
  },
  {
    id: "pearl-5",
    title: "Ondansetr\xF3n en V\xF3mitos por Gastroenteritis Aguda",
    category: "Gastroenterolog\xEDa Pedi\xE1trica",
    summary: "Una dosis \xFAnica de ondansetr\xF3n bucodispersable oral rescata la tolerancia a la hidrataci\xF3n oral y disminuye la tasa de hospitalizaciones.",
    diagnosticMethod: "Evaluaci\xF3n de la deshidrataci\xF3n con la escala CDS (ojos, l\xE1grimas, mucosas orales, aspecto). Descartar abdomen agudo quir\xFArgico antes de atribuir v\xF3mitos a GEA.",
    treatmentPointers: [
      "Dosis pedi\xE1trica: 0.15 mg/kg (max 4 mg en 2-4 a\xF1os; 8 mg en escolares).",
      "Esperar 15 a 30 minutos tras administrarlo antes de ofrecer suero oral en sorbos peque\xF1os (5 ml cada 2-3 minutos).",
      "Evitar metoclopramida por riesgo de reacciones extrapiramidales agudas y diston\xEDa cervical en ni\xF1os."
    ],
    evidenceLevel: "Nivel I (Metaan\xE1lisis)",
    source: "ESPGHAN/ESPID Guidelines for Pediatric Acute Gastroenteritis"
  }
];

// src/data/studyCases.ts
var INITIAL_STUDY_CASES = [
  {
    id: "case-1",
    title: "Lactante de 18 meses con Otitis Media Aguda unilateral",
    patientDescription: "Madre acude con su hijo de 18 meses. Presenta llanto nocturno inconsolable, irritabilidad y se lleva la mano derecha a la oreja con frecuencia. Fiebre de 38.8 \xB0C. La otoscop\xEDa muestra t\xEDmpano derecho eritematoso, opaco y claramente abombado con p\xE9rdida del tri\xE1ngulo luminoso.",
    ageDisplay: "18 meses (1 a\xF1o y medio)",
    ageYears: 1.5,
    weightKg: 11,
    diagnosis: "Otitis Media Aguda (OMA)",
    question: "Si decides iniciar tratamiento antibi\xF3tico con Amoxicilina suspensi\xF3n (250 mg / 5 ml), \xBFcu\xE1l es la dosis diaria total y el volumen correcto en ml por toma cada 8 horas (considerando dosis alta de 80 mg/kg/d\xEDa para vencer neumococo)?",
    options: [
      {
        id: "opt-a",
        text: "Dosis total: 880 mg/d\xEDa (~293 mg c/8h) -> Aproximadamente 5.8 ml cada 8 horas",
        isCorrect: true,
        explanation: "\xA1Correcto! En OMA la dosis recomendada es de 80-90 mg/kg/d\xEDa para asegurar concentraciones en el o\xEDdo medio. Para 11 kg: 11 kg * 80 mg/kg/d\xEDa = 880 mg/d\xEDa. Dividido entre 3 tomas: 293.3 mg cada 8 horas. Con suspensi\xF3n 250 mg / 5 ml: (293.3 * 5) / 250 = ~5.86 ml cada 8 horas."
      },
      {
        id: "opt-b",
        text: "Dosis total: 440 mg/d\xEDa (~146 mg c/8h) -> Aproximadamente 2.9 ml cada 8 horas",
        isCorrect: false,
        explanation: "Incorrecto. 40 mg/kg/d\xEDa es una dosis sub\xF3ptima para OMA que favorece la falla terap\xE9utica y resistencia bacteriana por Streptococcus pneumoniae."
      },
      {
        id: "opt-c",
        text: "Ceftriaxona 1 g intramuscular en dosis \xFAnica",
        isCorrect: false,
        explanation: "Incorrecto. La ceftriaxona IM se reserva para casos de falla al tratamiento oral inicial, v\xF3mitos incoercibles o sospecha de mastoiditis."
      },
      {
        id: "opt-d",
        text: "Amoxicilina 10 ml cada 8 horas sin calcular por peso",
        isCorrect: false,
        explanation: "Incorrecto. 10 ml de suspensi\xF3n de 250 mg/5ml equivale a 500 mg c/8h (1500 mg/d\xEDa), lo cual corresponde a m\xE1s de 136 mg/kg/d\xEDa, representando una sobredosificaci\xF3n innecesaria."
      }
    ],
    clinicalPearl: "En lactantes menores de 2 a\xF1os con OMA el tratamiento antibi\xF3tico se recomienda de inmediato sin periodo de espera debido al mayor riesgo de complicaciones.",
    diagnosticTips: "El abombamiento de la membrana timp\xE1nica es el signo otosc\xF3pico m\xE1s espec\xEDfico. El simple enrojecimiento por llanto no debe diagnosticarse err\xF3neamente como OMA.",
    sourceRef: "AAP Clinical Practice Guideline: The Diagnosis and Management of Acute Otitis Media"
  },
  {
    id: "case-2",
    title: "Ni\xF1o de 4 a\xF1os con estridor inspiratorio y tos perruna",
    patientDescription: "Preescolar de 4 a\xF1os, peso 16 kg, llevado al servicio de urgencias a las 2:00 AM con tos met\xE1lica similar a ladrido de perro, voz ronca y estridor inspiratorio audible en reposo. Frecuencia respiratoria 34 rpm, SaO2 96% en aire ambiente, tiraje subcostal leve. No presenta sialorrea y tolera l\xEDquidos.",
    ageDisplay: "4 a\xF1os",
    ageYears: 4,
    weightKg: 16,
    diagnosis: "Crup Viral / Laringotraqueobronquitis Aguda (Escala Westley: Moderado)",
    question: "\xBFCu\xE1l es la conducta farmacol\xF3gica prioritaria de primera l\xEDnea m\xE1s adecuada?",
    options: [
      {
        id: "opt-a",
        text: "Dexametasona oral 0.15 mg/kg (2.4 mg en dosis \xFAnica) + Nebulizaci\xF3n con Adrenalina en ox\xEDgeno si persiste estridor de reposo",
        isCorrect: true,
        explanation: "\xA1Excelente! La Dexametasona oral en dosis \xFAnica de 0.15 mg/kg (en este ni\xF1o: 16 kg * 0.15 = 2.4 mg) es el est\xE1ndar de oro. Si hay estridor en reposo o tiraje, la nebulizaci\xF3n con L-adrenalina 1:1000 alivia el edema subgl\xF3tico r\xE1pidamente mientras el corticoide hace efecto."
      },
      {
        id: "opt-b",
        text: "Amoxicilina / \xC1cido Clavul\xE1nico oral 80 mg/kg/d\xEDa por sospecha de infecci\xF3n bacteriana",
        isCorrect: false,
        explanation: "Incorrecto. El Crup es de etiolog\xEDa casi exclusivamente viral (Virus Parainfluenza tipos 1 y 2). Los antibi\xF3ticos carecen por completo de indicaci\xF3n."
      },
      {
        id: "opt-c",
        text: "Salbutamol nebulizado 5 mg",
        isCorrect: false,
        explanation: "Incorrecto. El salbutamol act\xFAa sobre el m\xFAsculo liso bronquial (v\xEDa a\xE9rea inferior) y es ineficaz para la obstrucci\xF3n subgl\xF3tica lar\xEDngea caracter\xEDstica del Crup."
      },
      {
        id: "opt-d",
        text: "Administrar antihistam\xEDnico sedante y enviar a casa sin corticoides",
        isCorrect: false,
        explanation: "Incorrecto. Los antihistam\xEDnicos no tienen ning\xFAn rol en el tratamiento del Crup y pueden causar depresi\xF3n respiratoria o espesamiento de secreciones."
      }
    ],
    clinicalPearl: "La ampolla inyectable de Dexametasona (4 mg/ml) se puede administrar perfectamente por v\xEDa oral mezclada con un poco de jarabe o zumo para evitar dolor innecesario al pinchar.",
    diagnosticTips: "Si el paciente presenta sialorrea (babeo), disfagia grave, postura en tr\xEDpode y ausencia de tos, sospechar EPIGLOTITIS aguda (urgencia quir\xFArgica con v\xEDa a\xE9rea en riesgo).",
    sourceRef: "British Medical Journal Best Practice: Croup Management Guidelines"
  },
  {
    id: "case-3",
    title: "Adolescente de 14 a\xF1os obeso con Neumon\xEDa T\xEDpica",
    patientDescription: "Paciente de 14 a\xF1os con fiebre de 39 \xB0C, dolor en hemit\xF3rax derecho y tos productiva. En la auscultaci\xF3n presenta soplo tub\xE1rico y crepitantes basales derechos. Peso: 75 kg (percentil > 97 para su edad), Talla: 162 cm.",
    ageDisplay: "14 a\xF1os",
    ageYears: 14,
    weightKg: 75,
    diagnosis: "Neumon\xEDa Adquirida en la Comunidad (NAC)",
    question: "Si calcularas Amoxicilina a 80 mg/kg/d\xEDa sobre su peso real (75 kg), dar\xEDa 6000 mg/d\xEDa (2000 mg c/8h). \xBFC\xF3mo debe aplicarse la regla del Techo M\xE1ximo de Adulto?",
    options: [
      {
        id: "opt-a",
        text: "Topar la dosis al m\xE1ximo de adulto: 1000 mg cada 8 horas (total 3000 mg/d\xEDa) o 875 mg cada 12 horas",
        isCorrect: true,
        explanation: "\xA1Exacto! Regla fundamental de seguridad m\xE9dica: La dosis calculada por mg/kg NUNCA debe superar la dosis m\xE1xima del adulto normal. Dar 6000 mg/d\xEDa expondr\xEDa al paciente a toxicidad innecesaria, diarrea severa y riesgo de nefritis intersticial sin beneficio terap\xE9utico a\xF1adido."
      },
      {
        id: "opt-b",
        text: "Administrar los 2000 mg cada 8 horas porque los ni\xF1os metabolizan m\xE1s r\xE1pido los antibi\xF3ticos",
        isCorrect: false,
        explanation: "Falso y peligroso. A los 14 a\xF1os y con 75 kg de peso, la fisiolog\xEDa renal y hep\xE1tica es equivalente o mayor a la de un adulto est\xE1ndar; la dosis m\xE1xima de adulto de 3 g/d\xEDa es el techo absoluto."
      },
      {
        id: "opt-c",
        text: "Reducir la dosis a 250 mg cada 8 horas para proteger sus ri\xF1ones",
        isCorrect: false,
        explanation: "Incorrecto. 250 mg cada 8h ser\xEDa una dosis muy inferior a la necesaria (infradosificaci\xF3n), arriesgando progresi\xF3n de la neumon\xEDa."
      }
    ],
    clinicalPearl: "En pacientes pedi\xE1tricos con obesidad o peso elevado, siempre comprobar la dosis techo de adulto antes de emitir la receta.",
    diagnosticTips: "La presencia de fiebre alta de inicio brusco con dolor pleur\xEDtico y condensaci\xF3n focal apunta a etiolog\xEDa neumoc\xF3cica (t\xEDpica).",
    sourceRef: "IDSA/PIDS Guidelines for Pediatric Community-Acquired Pneumonia"
  }
];

// src/data/flashcardsData.ts
var INITIAL_FLASHCARDS = [
  {
    id: "fc-1",
    category: "Pediatr\xEDa / Dosificaci\xF3n",
    front: "\xBFCu\xE1l es la dosis pedi\xE1trica de Paracetamol (Acetaminof\xE9n) por toma y su frecuencia?",
    back: {
      title: "Paracetamol Pedi\xE1trico",
      pediatricDose: "10 a 15 mg/kg/dosis cada 4 a 6 horas (m\xE1x 4-5 tomas al d\xEDa). Dosis m\xE1xima diaria: 60 mg/kg/d\xEDa o hasta 1000 mg por toma.",
      adultDose: "500 a 1000 mg cada 6-8 horas (m\xE1ximo 4000 mg/d\xEDa; 2000-3000 mg en ancianos o riesgo hep\xE1tico).",
      keyPoints: [
        "Soluci\xF3n gotas (100 mg/ml): 0.15 ml por kg de peso.",
        "Ant\xEDdoto en sobredosis: N-Acetilciste\xEDna (NAC) IV/oral.",
        "No produce agresi\xF3n sobre la mucosa g\xE1strica ni altera plaquetas."
      ],
      ageRestrictions: "Apto desde el periodo neonatal (en neonatos < 28 d\xEDas distanciar a cada 8 horas).",
      pearl: "En gotas al 10% (100 mg/ml), dar 0.15 ml/kg es exactamente equivalente a 15 mg/kg/dosis."
    }
  },
  {
    id: "fc-2",
    category: "Pediatr\xEDa / Dosificaci\xF3n",
    front: "\xBFCu\xE1l es la regla de oro para calcular Ibuprofeno al 2% (100 mg/5 ml) en segundos?",
    back: {
      title: "Ibuprofeno Suspensi\xF3n 2%",
      pediatricDose: "Dosis est\xE1ndar: 10 mg/kg/dosis cada 8 horas.",
      adultDose: "400 a 600 mg cada 8 horas con alimentos (m\xE1ximo 2400 mg/d\xEDa).",
      keyPoints: [
        "F\xF3rmula r\xE1pida: Peso en kg dividido entre 3 = ml por toma cada 8 horas (ej. ni\xF1o de 12 kg -> 12 / 3 = 4 ml).",
        "Si es suspensi\xF3n al 4% (Forte, 200 mg/5ml): Peso en kg dividido entre 6 = ml por toma."
      ],
      ageRestrictions: "Contraindicado en menores de 3 meses (o < 5 kg). Usar con cautela entre 3 y 6 meses.",
      pearl: "NUNCA administrar en pacientes con Varicela activa debido al riesgo incrementado de fascitis necrotizante e infecci\xF3n estreptoc\xF3cica invasiva."
    }
  },
  {
    id: "fc-3",
    category: "Antibi\xF3ticos / Urgencias",
    front: "\xBFPor qu\xE9 la Ceftriaxona est\xE1 formalmente contraindicada en neonatos (< 28 d\xEDas)?",
    back: {
      title: "Contraindicaci\xF3n Neonatal de Ceftriaxona",
      pediatricDose: "50 a 100 mg/kg/d\xEDa cada 12-24h (en > 28 d\xEDas de vida).",
      adultDose: "1 a 2 g cada 24 horas IV/IM (en meningitis: 2 g cada 12 horas).",
      keyPoints: [
        "1. Desplaza con alta afinidad la bilirrubina no conjugada de la alb\xFAmina s\xE9rica, precipitando Kern\xEDcterus (encefalopat\xEDa bilirrub\xEDnica).",
        "2. Forma precipitados insolubles de sales de ceftriaxona-calcio en pulm\xF3n y ri\xF1\xF3n cuando coexiste con soluciones intravenosas de calcio."
      ],
      ageRestrictions: "Contraindicada en neonatos < 28 d\xEDas. En su lugar utilizar CEFOTAXIMA.",
      pearl: "Cefotaxima no desplaza la bilirrubina y no precipita con el calcio en neonatolog\xEDa."
    }
  },
  {
    id: "fc-4",
    category: "Infectolog\xEDa / OMA",
    front: "\xBFPor qu\xE9 se usa dosis ALTA de Amoxicilina (80-90 mg/kg/d\xEDa) en Otitis Media Aguda en lugar de 40-50 mg/kg/d\xEDa?",
    back: {
      title: "Amoxicilina a dosis alta en OMA",
      pediatricDose: "80 a 90 mg/kg/d\xEDa dividido cada 8 horas (o cada 12h en formulaciones espec\xEDficas).",
      adultDose: "500 mg c/8h o 875-1000 mg c/12h.",
      keyPoints: [
        "El o\xEDdo medio es un santuario con difusi\xF3n antibi\xF3tica limitada.",
        "Streptococcus pneumoniae presenta cepas con mutaci\xF3n en prote\xEDnas fijadoras de penicilina (PBP) que elevan la Concentraci\xF3n Inhibitoria M\xEDnima (CIM).",
        "La dosis de 80-90 mg/kg/d\xEDa garantiza que la concentraci\xF3n s\xE9rica y en fluido del o\xEDdo medio supere la CIM durante m\xE1s del 40-50% del intervalo (T > CIM)."
      ],
      ageRestrictions: "Apta en todas las edades. En neonatos distanciar intervalo.",
      pearl: "Si hay conjuntivitis purulenta concurrente (Sx Otitis-Conjuntivitis), sospechar Haemophilus influenzae no tipificable productor de betalactamasa y prescribir Amoxicilina/Clavul\xE1nico."
    }
  },
  {
    id: "fc-5",
    category: "Metodolog\xEDa Diagn\xF3stica",
    front: "\xBFC\xF3mo estimar el peso de un ni\xF1o en una urgencia cuando no se dispone de b\xE1scula?",
    back: {
      title: "F\xF3rmulas de Estimaci\xF3n Pedi\xE1trica de Peso (APLS / Nelson)",
      pediatricDose: "Herramienta de soporte cuando falta el dato del peso.",
      adultDose: "Adulto promedio de referencia: 70 kg.",
      keyPoints: [
        "Lactantes (3 a 12 meses): Peso (kg) = (Edad en meses + 9) / 2",
        "Ni\xF1os de 1 a 5 a\xF1os: Peso (kg) = (Edad en a\xF1os + 4) * 2",
        "Ni\xF1os de 6 a 12 a\xF1os: Peso (kg) = (Edad en a\xF1os * 3) + 7",
        "Ejemplo: Ni\xF1o de 3 a\xF1os -> (3 + 4) * 2 = 14 kg. Ni\xF1o de 7 a\xF1os -> (7 * 3) + 7 = 28 kg."
      ],
      ageRestrictions: "Aplica a pacientes pedi\xE1tricos eutr\xF3ficos de referencia.",
      pearl: 'En Estudi, si no introduces el peso, el motor aplica autom\xE1ticamente estas f\xF3rmulas y te alerta con la etiqueta "(Peso estimado)".'
    }
  }
];

// src/App.tsx
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
var App = () => {
  const {
    isDarkMode,
    toggleDarkMode,
    patient,
    updatePatient,
    settings,
    setSettings,
    sources,
    addSource,
    removeSource,
    toggleSourceActive,
    studyStats,
    recordCaseResult,
    incrementCardsReviewed,
    resetToDefaults
  } = usePersistentStore();
  const [isSpotlightOpen, setIsSpotlightOpen] = useState9(false);
  const [focusScaleId, setFocusScaleId] = useState9(void 0);
  useEffect5(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSpotlightOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsSpotlightOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  const effectiveWeightKg = typeof patient.weightKg === "number" && patient.weightKg > 0 ? patient.weightKg : estimateWeightFromAge(
    typeof patient.ageValue === "number" ? patient.ageValue : 3,
    patient.ageUnit
  );
  const toggleDensity = () => {
    setSettings((s) => ({
      ...s,
      viewDensity: s.viewDensity === "detailed" ? "compact" : "detailed"
    }));
  };
  return /* @__PURE__ */ jsxs9("div", { className: "min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 antialiased selection:bg-sky-100 dark:selection:bg-sky-900 selection:text-sky-800 dark:selection:text-sky-200 transition-colors duration-200 overflow-x-hidden", children: [
    /* @__PURE__ */ jsx9(
      Navigation,
      {
        activeTab: settings.activeTab,
        setActiveTab: (tab) => setSettings((s) => ({ ...s, activeTab: tab })),
        patient,
        effectiveWeightKg,
        isDarkMode,
        toggleDarkMode,
        onOpenSpotlight: () => setIsSpotlightOpen(true)
      }
    ),
    /* @__PURE__ */ jsxs9("main", { className: "flex-1", children: [
      settings.activeTab === "patient" && /* @__PURE__ */ jsx9(
        PatientView,
        {
          patient,
          updatePatient,
          drugs: INITIAL_DRUGS,
          diagnostics: INITIAL_DIAGNOSTICS,
          onNavigateToStudy: () => setSettings((s) => ({ ...s, activeTab: "study" })),
          onNavigateToPercentiles: () => setSettings((s) => ({ ...s, activeTab: "percentiles" })),
          viewDensity: settings.viewDensity || "compact",
          onToggleDensity: toggleDensity
        }
      ),
      settings.activeTab === "calculators" && /* @__PURE__ */ jsx9(
        CalculatorsAndScalesView,
        {
          patient,
          effectiveWeightKg,
          initialFocusScaleId: focusScaleId
        }
      ),
      settings.activeTab === "percentiles" && /* @__PURE__ */ jsx9("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 pb-28 md:pb-12 animate-fadeIn", children: /* @__PURE__ */ jsx9(PercentileChart, { patient, effectiveWeightKg }) }),
      settings.activeTab === "stages" && /* @__PURE__ */ jsx9(PediatricStagesView, { patient }),
      settings.activeTab === "study" && /* @__PURE__ */ jsx9(
        StudyView,
        {
          cases: INITIAL_STUDY_CASES,
          flashcards: INITIAL_FLASHCARDS,
          pearls: INITIAL_PEARLS,
          customSources: sources,
          studyMode: settings.studyMode,
          studyStats,
          onRecordCaseResult: recordCaseResult,
          onIncrementCardsReviewed: incrementCardsReviewed
        }
      ),
      settings.activeTab === "settings" && /* @__PURE__ */ jsx9(
        SettingsView,
        {
          settings,
          setSettings,
          sources,
          onAddSource: addSource,
          onRemoveSource: removeSource,
          onToggleSourceActive: toggleSourceActive,
          onResetToDefaults: resetToDefaults,
          isDarkMode,
          toggleDarkMode
        }
      )
    ] }),
    /* @__PURE__ */ jsx9(
      SpotlightSearchModal,
      {
        isOpen: isSpotlightOpen,
        onClose: () => setIsSpotlightOpen(false),
        drugs: INITIAL_DRUGS,
        diagnostics: INITIAL_DIAGNOSTICS,
        pearls: INITIAL_PEARLS,
        onSelectDrug: (drugId) => updatePatient({ selectedDrugId: drugId }),
        onSelectDiagnosis: (diagId) => {
          const diag = INITIAL_DIAGNOSTICS.find((d) => d.id === diagId);
          updatePatient({
            selectedDiagnosisId: diagId,
            ...diag?.firstLineDrugs[0] ? { selectedDrugId: diag.firstLineDrugs[0] } : {}
          });
        },
        onSelectScale: (scaleId) => setFocusScaleId(scaleId),
        onNavigateTab: (tab) => setSettings((s) => ({ ...s, activeTab: tab }))
      }
    )
  ] });
};
var App_default = App;

// src/main.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
var rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    /* @__PURE__ */ jsx10(React9.StrictMode, { children: /* @__PURE__ */ jsx10(App_default, {}) })
  );
}
