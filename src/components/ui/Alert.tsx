'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface AlertProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

export default function Alert({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = '확인',
  cancelText = '취소'
}: AlertProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const handleConfirm = () => {
    setIsVisible(false);
    setTimeout(() => {
      onConfirm();
      onClose();
    }, 200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Alert Modal */}
      <div className={`relative bg-brand-darkGray shadow-2xl transform transition-all duration-200 w-96 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-center p-4 relative">
          <h3 className="text-white text-lg font-semibold">{title}</h3>
        </div>
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-2 right-2 text-white/60 hover:text-white transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>
        
        {/* Content */}
        <div className="p-6">
          <p className="text-white/80 text-sm leading-relaxed text-center">{message}</p>
        </div>
        
        {/* Actions */}
        <div className="flex gap-3 p-4 justify-end">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm font-medium text-white bg-brand hover:bg-brand/80 transition-colors"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
