import React, { useRef, useState, useEffect } from 'react';
import { Camera, Upload, Trash2, Cloud, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { uploadAPI } from '../../services/api';

export default function PhotoUploader({
  photo = '',
  onPhotoChange,
  initials = '?',
  label = 'Profile Photo',
  presetPhotos = [],
  idPrefix = 'photo',
  folder = 'profiles'
}) {
  const fileInputRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(''); // 'success' | 'error' | ''
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setImgError(false);
  }, [photo]);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WebP, GIF, SVG).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      alert('File exceeds 8MB. Please choose a smaller image.');
      return;
    }

    // Set immediate local preview
    const localPreviewUrl = URL.createObjectURL(file);
    onPhotoChange(localPreviewUrl);
    setIsUploading(true);
    setUploadStatus('');
    setErrorMessage('');

    try {
      // Upload directly to ImageKit cloud storage via backend proxy
      const response = await uploadAPI.uploadFile(file, folder);
      if (response?.url) {
        onPhotoChange(response.url);
        setUploadStatus('success');
      } else {
        throw new Error(response?.message || 'Failed to get cloud URL');
      }
    } catch (err) {
      console.warn('[PhotoUploader] ImageKit upload error, falling back:', err);
      setUploadStatus('error');
      setErrorMessage(err.message || 'Cloud upload failed');
      // Keep local preview as fallback
    } finally {
      setIsUploading(false);
      // Reset file input so user can pick the same file again if desired
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const isCloudImage = typeof photo === 'string' && (photo.includes('imagekit.io') || photo.includes('ik.imagekit.io'));

  return (
    <div className="mb-4 bg-[var(--slate-50)] dark:bg-[rgba(30,41,59,0.4)] border border-dashed border-[var(--border-light)] rounded-[var(--radius-lg)] py-3 px-3.5">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs font-semibold text-[var(--slate-700)] m-0">{label}</label>
        {isCloudImage && (
          <span className="inline-flex items-center gap-1 text-[11px] text-[#059669] font-semibold">
            <Cloud size={12} /> ImageKit Cloud
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 mt-1.5">
        {/* Preview Circle */}
        <div className="relative w-[58px] h-[58px] rounded-full bg-[var(--primary-100)] text-[var(--primary-700)] dark:bg-[rgba(99,102,241,0.2)] dark:text-[var(--primary-400)] flex items-center justify-center shrink-0 border-2 border-[var(--border-light)] shadow-[var(--shadow-sm)] overflow-visible">
          {photo && !imgError ? (
            <img
              src={photo}
              alt="Profile preview"
              className="w-full h-full rounded-full object-cover block"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="text-lg font-bold uppercase">{initials}</span>
          )}

          {isUploading && (
            <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center text-white">
              <Loader2 size={20} className="animate-spin" />
            </div>
          )}

          <button
            type="button"
            className="absolute -bottom-0.5 -right-0.5 w-[22px] h-[22px] rounded-full bg-[var(--primary-600)] text-white border-2 border-[var(--bg-surface)] flex items-center justify-center cursor-pointer shadow-[var(--shadow-sm)] transition-transform duration-150 hover:scale-110"
            onClick={() => fileInputRef.current?.click()}
            title="Upload photo from device"
            disabled={isUploading}
          >
            <Camera size={13} />
          </button>
        </div>

        {/* Upload Controls */}
        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              className="btn btn-secondary btn-sm py-[5px] px-2.5 text-[11.5px] inline-flex items-center gap-1.5"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
            >
              {isUploading ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Uploading to Cloud...</span>
                </>
              ) : (
                <>
                  <Upload size={13} />
                  <span>Upload Image (Cloud)</span>
                </>
              )}
            </button>

            {photo && !isUploading && (
              <button
                type="button"
                className="btn btn-danger btn-sm py-[5px] px-2.5 text-[11.5px]"
                onClick={() => {
                  onPhotoChange('');
                  setUploadStatus('');
                }}
                title="Remove current photo"
              >
                <Trash2 size={13} />
                <span>Remove</span>
              </button>
            )}

            <input
              ref={fileInputRef}
              type="file"
              id={`${idPrefix}-file-input`}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Cloud Upload Status feedback */}
          {uploadStatus === 'success' && (
            <div className="flex items-center gap-[5px] text-[11.5px] text-[#059669] mt-1">
              <CheckCircle2 size={13} />
              <span>Uploaded & hosted on ImageKit CDN</span>
            </div>
          )}

          {uploadStatus === 'error' && (
            <div className="flex items-center gap-[5px] text-[11.5px] text-[#e11d48] mt-1">
              <AlertCircle size={13} />
              <span>{errorMessage || 'Cloud upload failed (using local preview)'}</span>
            </div>
          )}

          {/* Web URL input fallback */}
          <div className="w-full mt-1.5">
            <input
              type="url"
              className="text-input py-1 px-2 text-[11.5px] h-7"
              placeholder="Or paste web image link (https://...)"
              value={typeof photo === 'string' && photo.startsWith('blob:') ? '' : (photo || '')}
              onChange={(e) => {
                onPhotoChange(e.target.value);
                setUploadStatus('');
              }}
            />
          </div>

          {/* Preset Sample Avatars */}
          {presetPhotos.length > 0 && (
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10.5px] text-[var(--slate-500)] font-medium">Sample avatars:</span>
              <div className="flex items-center gap-1.5">
                {presetPhotos.map((presetUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`w-6 h-6 rounded-full p-0 border-2 cursor-pointer bg-transparent overflow-hidden transition-all duration-150 flex items-center justify-center hover:scale-[1.15] hover:border-[var(--primary-400)] ${
                      photo === presetUrl
                        ? 'border-[var(--primary-600)] shadow-[0_0_0_2px_var(--primary-100)]'
                        : 'border-transparent'
                    }`}
                    onClick={() => {
                      onPhotoChange(presetUrl);
                      setUploadStatus('');
                    }}
                    title={`Select sample avatar ${idx + 1}`}
                  >
                    <img
                      src={presetUrl}
                      alt={`Sample ${idx + 1}`}
                      className="w-full h-full object-cover rounded-full"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
