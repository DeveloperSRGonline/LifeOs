import React, { useState } from 'react';
import { X, Download, Upload, Copy, Check, FileJson, AlertCircle } from 'lucide-react';
import { useSyllabus } from '../context/SyllabusContext';

interface ExportImportModalProps {
  onClose: () => void;
}

export const ExportImportModal: React.FC<ExportImportModalProps> = ({ onClose }) => {
  const { exportDataJSON, importDataJSON } = useSyllabus();

  const [activeMode, setActiveMode] = useState<'export' | 'import'>('export');
  const [jsonText, setJsonText] = useState('');
  const [copied, setCopied] = useState(false);
  const [importStatus, setImportStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  const exportString = exportDataJSON();

  const handleCopy = () => {
    navigator.clipboard.writeText(exportString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadFile = () => {
    const blob = new Blob([exportString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `master-syllabus-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = () => {
    setImportStatus(null);
    if (!jsonText.trim()) {
      setImportStatus({ type: 'error', msg: 'Please paste a valid JSON backup text.' });
      return;
    }

    const success = importDataJSON(jsonText);
    if (success) {
      setImportStatus({ type: 'success', msg: 'Progress backup restored successfully!' });
      setTimeout(() => onClose(), 1500);
    } else {
      setImportStatus({ type: 'error', msg: 'Invalid backup JSON format. Please check data.' });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setJsonText(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-5 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#21262d] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <FileJson className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white font-sans">Data Backup & Restore</h3>
              <p className="text-[11px] font-mono text-slate-400">JSON Export and Import</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-[#0d1117] border border-[#30363d]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Toggle Tabs */}
        <div className="flex bg-[#0d1117] p-1 rounded-xl border border-[#30363d]">
          <button
            onClick={() => setActiveMode('export')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              activeMode === 'export'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Export Backup
          </button>

          <button
            onClick={() => setActiveMode('import')}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${
              activeMode === 'import'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            Import Backup
          </button>
        </div>

        {/* Export Mode */}
        {activeMode === 'export' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-300 leading-relaxed">
              Copy or download your complete learning dataset including checked topics, activity history logs, notes, and bookmarks.
            </p>

            <textarea
              readOnly
              rows={6}
              value={exportString}
              className="w-full bg-[#0d1117] border border-[#30363d] text-[11px] font-mono text-slate-300 p-3 rounded-xl outline-none resize-none"
            />

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                onClick={handleCopy}
                className="px-3.5 py-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy to Clipboard'}
              </button>

              <button
                onClick={handleDownloadFile}
                className="px-4 py-2 text-xs font-bold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors shadow-md shadow-emerald-500/20 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                Download .json File
              </button>
            </div>
          </div>
        )}

        {/* Import Mode */}
        {activeMode === 'import' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-300 leading-relaxed">
              Upload a `.json` backup file or paste raw JSON text below to overwrite and restore your study data.
            </p>

            <div className="flex items-center gap-2">
              <label className="cursor-pointer px-3 py-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 rounded-xl transition-colors flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                Upload JSON File
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            <textarea
              rows={6}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              placeholder="Paste JSON backup code here..."
              className="w-full bg-[#0d1117] border border-[#30363d] focus:border-emerald-500 text-[11px] font-mono text-slate-200 p-3 rounded-xl outline-none resize-none"
            />

            {importStatus && (
              <div
                className={`p-2.5 rounded-xl border text-xs font-mono flex items-center gap-2 ${
                  importStatus.type === 'success'
                    ? 'bg-emerald-950/40 border-emerald-500/30 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/30 text-rose-300'
                }`}
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                {importStatus.msg}
              </div>
            )}

            <div className="flex justify-end pt-1">
              <button
                onClick={handleImportSubmit}
                className="px-4 py-2 text-xs font-bold text-slate-950 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors shadow-md shadow-emerald-500/20 flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                Restore Data
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
