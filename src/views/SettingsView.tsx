import React, { useState } from 'react';
import {
  Settings,
  Link as LinkIcon,
  FileText,
  Upload,
  Plus,
  Trash2,
  Check,
  ExternalLink,
  Download,
  RotateCcw,
  ShieldCheck,
  BookMarked,
  Sun,
  Moon,
} from 'lucide-react';
import { BibliographySource, UserStudySettings } from '../types/medical';

interface SettingsViewProps {
  settings: UserStudySettings;
  setSettings: React.Dispatch<React.SetStateAction<UserStudySettings>>;
  sources: BibliographySource[];
  onAddSource: (source: Omit<BibliographySource, 'id' | 'addedAt'>) => void;
  onRemoveSource: (id: string) => void;
  onToggleSourceActive: (id: string) => void;
  onResetToDefaults: () => void;
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  setSettings,
  sources,
  onAddSource,
  onRemoveSource,
  onToggleSourceActive,
  onResetToDefaults,
  isDarkMode,
  toggleDarkMode,
}) => {
  // Formulario de nueva fuente
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'link' | 'note' | 'file'>('link');
  const [newContent, setNewContent] = useState('');
  const [newTags, setNewTags] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreateSource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      alert('Por favor introduce un título y el enlace o contenido.');
      return;
    }

    const tagsArray = newTags
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    onAddSource({
      title: newTitle.trim(),
      type: newType,
      urlOrContent: newContent.trim(),
      tags: tagsArray.length > 0 ? tagsArray : ['Personal'],
      active: true,
      studyPriority: 'high',
    });

    setNewTitle('');
    setNewContent('');
    setNewTags('');
    setIsFormOpen(false);
    showNotification('¡Fuente bibliográfica guardada exitosamente en tu navegador!');
  };

  // Manejador de subida de archivos
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      setNewTitle(file.name.replace(/\.[^/.]+$/, ''));
      setNewType('file');
      setNewContent(text || '');
      setNewTags('Archivo, Documento');
      setIsFormOpen(true);
    };
    reader.readAsText(file);
  };

  // Exportar datos a JSON
  const handleExportJSON = () => {
    const data = {
      exportDate: new Date().toISOString(),
      settings,
      sources,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `estudi_bibliografia_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('Archivo de respaldo exportado.');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-24 md:pb-8 font-sans antialiased">
      {/* Notificación flotante */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl text-xs flex items-center space-x-2 border border-slate-700 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* SECCIÓN DE TEMA Y APARIENCIA (MODO OSCURO) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-100 dark:border-indigo-900/50">
              {isDarkMode ? (
                <Moon className="w-5 h-5 text-indigo-400" />
              ) : (
                <Sun className="w-5 h-5 text-amber-500" />
              )}
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Apariencia de Estudi
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Alterna entre Modo Claro y Modo Oscuro para reducir la fatiga visual en guardias
                nocturnas
              </p>
            </div>
          </div>

          {toggleDarkMode && (
            <button
              onClick={toggleDarkMode}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer ${
                isDarkMode
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30 hover:bg-indigo-500'
                  : 'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300" />
                  <span>Modo Oscuro Activo</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-600" />
                  <span>Activar Modo Oscuro</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* METODOLOGÍA DE ESTUDIO PERSONAL */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 flex items-center justify-center">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Metodología de Estudio y Preferencias
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Configura cómo interactúa la aplicación con tus fuentes y cálculos
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {/* Selector de Modo de Estudio */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-3">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block">
              Alcance de Fuentes de Estudio:
            </label>
            <div className="space-y-2">
              <label className="flex items-start space-x-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-400 dark:hover:border-sky-500 transition-colors">
                <input
                  type="radio"
                  name="studyMode"
                  checked={settings.studyMode === 'all'}
                  onChange={() => setSettings((s) => ({ ...s, studyMode: 'all' }))}
                  className="mt-0.5 text-sky-600 focus:ring-sky-500"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    Combinar con base médica predeterminada (Recomendado)
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug block mt-0.5">
                    Utiliza las guías clínicas oficiales (AAP, IDSA, GPC) complementadas con tu
                    bibliografía personal.
                  </span>
                </div>
              </label>

              <label className="flex items-start space-x-3 p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-sky-400 dark:hover:border-sky-500 transition-colors">
                <input
                  type="radio"
                  name="studyMode"
                  checked={settings.studyMode === 'custom_only'}
                  onChange={() => setSettings((s) => ({ ...s, studyMode: 'custom_only' }))}
                  className="mt-0.5 text-sky-600 focus:ring-sky-500"
                />
                <div>
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    Estudiar exclusivamente de mis fuentes
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug block mt-0.5">
                    Prioriza únicamente los artículos, enlaces y resúmenes que hayas agregado en tu
                    gestor.
                  </span>
                </div>
              </label>
            </div>
          </div>

          {/* Opciones de Cálculo */}
          <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 space-y-3 flex flex-col justify-between">
            <div>
              <label className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider block mb-2">
                Seguridad y Estimaciones:
              </label>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="pr-3">
                  <span className="text-xs font-bold text-slate-900 dark:text-slate-100 block">
                    Auto-estimar peso según edad
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight block mt-0.5">
                    Aplica fórmulas pediátricas de Nelson/APLS si no se especifica el peso.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={settings.autoEstimateWeight}
                  onChange={(e) =>
                    setSettings((s) => ({ ...s, autoEstimateWeight: e.target.checked }))
                  }
                  className="w-4 h-4 text-sky-600 rounded border-slate-300 dark:border-slate-600 focus:ring-sky-500 cursor-pointer"
                />
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/50 border border-sky-100 dark:border-sky-900/60 text-sky-900 dark:text-sky-200 text-[11px] flex items-start space-x-2">
              <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400 flex-shrink-0 mt-0.5" />
              <span>
                El Techo Máximo de Adulto está activado permanentemente en el motor para evitar
                sobredosis en niños.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* GESTOR DE BIBLIOGRAFÍA PERSONAL */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-5 transition-colors">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center">
              <BookMarked className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Bibliografía y Fuentes Personales
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Guarda enlaces a artículos, resúmenes o sube archivos de guías médicas
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <label className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center space-x-1.5 cursor-pointer transition-colors border border-slate-200 dark:border-slate-700">
              <Upload className="w-3.5 h-3.5" />
              <span>Subir Archivo</span>
              <input
                type="file"
                accept=".txt,.md,.json,.csv"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>

            <button
              onClick={() => setIsFormOpen(!isFormOpen)}
              className="px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md shadow-sky-600/20 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Agregar Fuente</span>
            </button>
          </div>
        </div>

        {/* Formulario Desplegable para Agregar Fuente */}
        {isFormOpen && (
          <form
            onSubmit={handleCreateSource}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-4 animate-fadeIn"
          >
            <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Nueva Referencia Bibliográfica
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Título de la guía, artículo o ficha clínica
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Ej. Guía Sanford: Dosificación de Ceftriaxona en Sepsis"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Tipo de Formato
                </label>
                <select
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as 'link' | 'note' | 'file')}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                >
                  <option value="link">Enlace Web (URL)</option>
                  <option value="note">Nota / Resumen de Texto</option>
                  <option value="file">Archivo de Documento</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {newType === 'link'
                  ? 'URL del Enlace (https://...)'
                  : 'Contenido / Resumen clínico del artículo o guía'}
              </label>
              {newType === 'link' ? (
                <input
                  type="url"
                  required
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="https://pubmed.ncbi.nlm.nih.gov/..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              ) : (
                <textarea
                  required
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Pega aquí los criterios diagnósticos, dosis de hospital o perlas clínicas..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Etiquetas (separadas por coma)
              </label>
              <input
                type="text"
                value={newTags}
                onChange={(e) => setNewTags(e.target.value)}
                placeholder="Pediatría, Urgencias, Antibióticos"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-1">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-bold hover:bg-sky-700 transition-colors cursor-pointer"
              >
                Guardar Fuente
              </button>
            </div>
          </form>
        )}

        {/* Lista de Fuentes Guardadas */}
        <div className="space-y-3">
          {sources.length === 0 ? (
            <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-xs border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
              No tienes fuentes personalizadas guardadas. Agrega un enlace o nota para estudiar de
              ella.
            </div>
          ) : (
            sources.map((source) => (
              <div
                key={source.id}
                className={`p-4 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                  source.active
                    ? 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-500 shadow-2xs'
                    : 'bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 opacity-60'
                }`}
              >
                <div className="flex items-start space-x-3 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0 mt-0.5 border border-sky-100 dark:border-sky-900/50">
                    {source.type === 'link' ? (
                      <LinkIcon className="w-4 h-4" />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 flex-wrap">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {source.title}
                      </h4>
                      <span className="text-[10px] font-semibold uppercase px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                        {source.type}
                      </span>
                    </div>

                    {/* Contenido / Link */}
                    {source.type === 'link' ? (
                      <a
                        href={source.urlOrContent}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-sky-600 dark:text-sky-400 hover:underline flex items-center space-x-1 mt-1 truncate"
                      >
                        <span className="truncate">{source.urlOrContent}</span>
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-relaxed">
                        {source.urlOrContent}
                      </p>
                    )}

                    {/* Etiquetas */}
                    <div className="flex flex-wrap gap-1 mt-2">
                      {source.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                      <span className="text-[10px] text-slate-400 dark:text-slate-500 self-center ml-1">
                        Agregado: {source.addedAt}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Acciones de la Fuente */}
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={() => onToggleSourceActive(source.id)}
                    title={source.active ? 'Desactivar fuente' : 'Activar fuente'}
                    className={`p-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                      source.active
                        ? 'bg-emerald-50 dark:bg-emerald-950/80 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onRemoveSource(source.id)}
                    title="Eliminar de mi biblioteca"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* COPIA DE SEGURIDAD Y RESTABLECIMIENTO */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm space-y-4 transition-colors">
        <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
          Respaldo de Datos y Restablecimiento
        </h3>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExportJSON}
            className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500 dark:text-slate-400" />
            <span>Exportar Bibliografía y Ajustes (JSON)</span>
          </button>

          <button
            onClick={() => {
              if (
                window.confirm(
                  '¿Seguro que deseas restablecer todos los valores clínicos y fuentes predeterminadas?'
                )
              ) {
                onResetToDefaults();
                showNotification('Valores restablecidos por defecto.');
              }
            }}
            className="px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/80 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center space-x-2 transition-colors ml-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 text-rose-500 dark:text-rose-400" />
            <span>Restablecer Valores de Fábrica</span>
          </button>
        </div>
      </div>
    </div>
  );
};
