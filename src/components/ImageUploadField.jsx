import React, { useRef, useState } from 'react';
import { ImagePlus, Trash2 } from 'lucide-react';

export default function ImageUploadField({ value, onChange, label, required = false, error }) {
  const inputRef = useRef(null);
  const [localError, setLocalError] = useState('');

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setLocalError('Choose an image file such as PNG, JPG, or WEBP.');
      e.target.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setLocalError('Choose an image smaller than 2 MB.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLocalError('');
        onChange(reader.result);
      } else {
        setLocalError('Could not read this image. Please try another file.');
      }
    };
    reader.onerror = () => setLocalError('Could not read this image. Please try another file.');
    reader.readAsDataURL(file);
  }

  return (
    <div className="form-group">
      <label className="form-label">
        {label} {required && <span style={{ color: '#DC2626' }}>*</span>}
      </label>

      {value ? (
        <div className="upload-preview">
          <img src={value} alt="Selected item preview" />
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '10px 12px',
              background: '#FFFFFF',
              borderTop: '1px solid var(--border)',
            }}
          >
            <span style={{ fontSize: '0.82rem', color: 'var(--muted)', fontWeight: 600 }}>
              Image preview ready
            </span>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => {
                onChange('');
                setLocalError('');
                if (inputRef.current) inputRef.current.value = '';
              }}
            >
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="upload-zone"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus size={28} color="#2563EB" style={{ margin: '0 auto 8px' }} />
          <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--navy)' }}>
            Click to upload an item photograph
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 4 }}>
            PNG, JPG, or WEBP · Up to 2 MB · Stored locally for demo preview
          </p>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      {error && <span className="form-error">{error}</span>}
      {localError && <span className="form-error" role="alert">{localError}</span>}
    </div>
  );
}
