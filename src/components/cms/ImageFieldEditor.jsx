import React, { useState } from 'react';
import { Upload } from 'lucide-react';
import { useProjects } from '../../context/ProjectsContext';
import { PRESET_IMAGES } from '../../data/defaultSiteContent';
import { readFileAsDataUrl } from '../../utils/imageUpload';

export default function ImageFieldEditor({ label, value, onChange, aspectClass = 'w-24 h-24' }) {
  const { uploadImage } = useProjects();
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const serverUrl = await uploadImage(file);
      if (serverUrl) {
        onChange(serverUrl);
        setUploading(false);
        return;
      }
    } catch (err) {
      console.warn('Upload fallback to Base64:', err);
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      onChange(dataUrl);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3 text-left">
      <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-800">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className={`${aspectClass} rounded-xl overflow-hidden bg-zinc-950 shrink-0 border border-zinc-200 shadow-sm`}>
          {value ? (
            <img src={value} alt={label} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-zinc-400">
              No image
            </div>
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <label className="cursor-pointer inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-zinc-200 hover:bg-zinc-100 text-zinc-800 font-bold text-xs shadow-subtle w-full sm:w-auto">
            <Upload className="w-3.5 h-3.5 text-amber-600" />
            <span>{uploading ? 'Uploading...' : 'Upload Photo from Device'}</span>
            <input
              type="file"
              accept="image/*"
              disabled={uploading}
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <div>
            <span className="text-[10px] text-zinc-500 font-medium block mb-1">
              Or select from studio presets:
            </span>
            <select
              value={PRESET_IMAGES.some((p) => p.value === value) ? value : ''}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-800 text-xs"
            >
              <option value="">Custom / Uploaded Image</option>
              {PRESET_IMAGES.map((img, i) => (
                <option key={i} value={img.value}>
                  {img.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <span className="text-[10px] text-zinc-500 block mb-1">Or paste image URL / path:</span>
        <input
          type="text"
          placeholder="/assets/images/... or https://..."
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-900 text-xs"
        />
      </div>
    </div>
  );
}
