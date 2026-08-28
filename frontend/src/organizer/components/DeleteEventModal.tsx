import React, { useState } from 'react';
import { EventData } from '../../types';
import { AlertTriangle, Trash2, X } from 'lucide-react';

interface DeleteEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventData | null;
  bookingsCount: number;
  onConfirmDelete: (eventId: string) => void;
}

export const DeleteEventModal: React.FC<DeleteEventModalProps> = ({
  isOpen,
  onClose,
  event,
  bookingsCount,
  onConfirmDelete
}) => {

  if (!isOpen || !event) return null;

  const handleDelete = () => {
    onConfirmDelete(event.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-md w-full border border-slate-200 shadow-2xl p-6 relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <AlertTriangle className="w-6 h-6" />
        </div>

        <h3 className="font-bold text-xl text-slate-900 mb-1">
          Delete "{event.title}"?
        </h3>

        <p className="text-xs text-slate-600 leading-relaxed mb-4">
          This action will permanently remove this event from the EventPulse registry and disable the public URL.
          {bookingsCount > 0 && (
            <span className="block mt-2 font-bold text-rose-600 bg-rose-50 p-2.5 rounded-xl border border-rose-100">
              ⚠️ Warning: There are {bookingsCount} active ticket booking(s) registered for this event.
            </span>
          )}
        </p>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="flex-1 py-2.5 text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Confirm Delete</span>
          </button>
        </div>
      </div>
    </div>
  );
};
