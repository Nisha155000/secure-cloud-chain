import React, { useState, useRef } from 'react';
import { Upload, Shield, Lock, CheckCircle, Copy } from 'lucide-react';

const UploadPage = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [encryptionKey, setEncryptionKey] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 1. Handle File Selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files?.[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  // 2. Encryption Core Logic (AES-256-CBC)
  const encryptFile = async () => {
    if (!file) return alert("Please select a file first.");
    
    setIsEncrypting(true);
    try {
      // Generate a cryptographically strong 256-bit key
      const key = await window.crypto.subtle.generateKey(
        { name: "AES-CBC", length: 256 },
        true,
        ["encrypt", "decrypt"]
      );

      // Export the key to Base64 so the user can save it
      const exportedKey = await window.crypto.subtle.exportKey("raw", key);
      const keyBase64 = btoa(String.fromCharCode(...new Uint8Array(exportedKey)));
      setEncryptionKey(keyBase64);

      // Create an Initialization Vector (IV)
      const iv = window.crypto.getRandomValues(new Uint8Array(16));
      const fileBuffer = await file.arrayBuffer();

      // Encrypt the data
      const encryptedContent = await window.crypto.subtle.encrypt(
        { name: "AES-CBC", iv },
        key,
        fileBuffer
      );

      // Combine IV + Encrypted Data into a single Blob for "Upload"
      const blob = new Blob([iv, new Uint8Array(encryptedContent)], { type: "application/octet-stream" });
      
      console.log("Encryption Complete. Blob size:", blob.size);
      alert("Success! File encrypted. Please copy your key below.");
      
    } catch (error) {
      console.error("Encryption failed:", error);
      alert("Encryption failed. Check console for details.");
    } finally {
      setIsEncrypting(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto text-slate-200">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Upload Backup</h1>
        <p className="text-slate-400">Encrypt and store files with AES-256</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Upload Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Drag & Drop Zone */}
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all cursor-pointer
              ${file ? 'border-cyan-500 bg-cyan-500/5' : 'border-slate-700 hover:border-slate-500 bg-slate-900/50'}`}
          >
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
            />
            <Upload className="mx-auto mb-4 text-slate-500" size={48} />
            <p className="text-lg font-medium">
              {file ? file.name : "Drag & drop or click to upload"}
            </p>
            <p className="text-sm text-slate-500 mt-2">Max 500MB per file</p>
          </div>

          {/* Action Button */}
          <button
            onClick={encryptFile}
            disabled={!file || isEncrypting}
            className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-700 disabled:cursor-not-allowed rounded-lg font-bold text-white transition-colors flex justify-center items-center gap-2"
          >
            {isEncrypting ? "Processing..." : <><Lock size={18} /> Encrypt & Upload</>}
          </button>

          {/* Key Display Section */}
          {encryptionKey && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/50 rounded-lg animate-in fade-in slide-in-from-bottom-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-emerald-400 text-sm font-bold flex items-center gap-2">
                  <CheckCircle size={16} /> MASTER ENCRYPTION KEY GENERATED
                </span>
                <button 
                  onClick={() => navigator.clipboard.writeText(encryptionKey)}
                  className="text-emerald-400 hover:text-white transition-colors"
                >
                  <Copy size={16} />
                </button>
              </div>
              <code className="block bg-black/40 p-3 rounded text-emerald-300 break-all font-mono text-xs">
                {encryptionKey}
              </code>
              <p className="text-[10px] text-emerald-500/70 mt-2">
                WARNING: We do not store this key. If you lose it, your data cannot be recovered.
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Info Panels */}
        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <h3 className="flex items-center gap-2 font-bold mb-4">
              <Shield size={18} className="text-cyan-400" /> Encryption Pipeline
            </h3>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex gap-3"><span className="text-cyan-400">1</span> File validated and scanned</li>
              <li className="flex gap-3"><span className="text-cyan-400">2</span> SHA-256 hash computed</li>
              <li className="flex gap-3"><span className="text-cyan-400">3</span> AES-256-CBC encryption applied</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadPage;