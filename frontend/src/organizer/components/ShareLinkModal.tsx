import React, { useState } from 'react';
import { EventData } from '../../types';
import { 
  X, 
  Copy, 
  Check, 
  ExternalLink, 
  QrCode, 
  Code, 
  Share2,
  Sparkles
} from 'lucide-react';

interface ShareLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: EventData | null;
  onViewPublicPage: (event: EventData) => void;
}

export const ShareLinkModal: React.FC<ShareLinkModalProps> = ({
  isOpen,
  onClose,
  event,
  onViewPublicPage
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  if (!isOpen || !event) return null;

  // Construct simulated production URL
  const publicUrl = `https://eventpulse.app/e/${event.id}`;
  const embedCode = `<iframe src="${publicUrl}/embed" width="100%" height="650" frameborder="0"></iframe>`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleCopyEmbed = () => {
    navigator.clipboard.writeText(embedCode);
    setCopiedEmbed(true);
    setTimeout(() => setCopiedEmbed(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-[#6366F1] flex items-center justify-center">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-slate-900 leading-tight">
              Public Event Link & Embed
            </h3>
            <p className="text-xs text-slate-500 truncate max-w-xs">{event.title}</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Direct Public Link */}
          <div>
            <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
              Direct Public Checkout URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={publicUrl}
                className="w-full text-xs font-mono px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 cursor-pointer shadow-xs ${
                  copiedLink
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#6366F1] hover:bg-[#4f52c1] text-white'
                }`}
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>
          </div>

          {/* Quick Preview & Open in Public UI */}
          <div className="bg-indigo-50/60 border border-indigo-100 rounded-2xl p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#6366F1]" />
              <div className="text-xs">
                <p className="font-bold text-slate-900">Live Attendee Experience</p>
                <p className="text-slate-500">Preview the exact public ticketing view</p>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onViewPublicPage(event);
              }}
              className="bg-white hover:bg-indigo-100/80 text-[#4648d4] text-xs font-bold px-3 py-1.5 rounded-xl border border-indigo-200 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Launch View</span>
              <ExternalLink className="w-3 h-3" />
            </button>
          </div>

          {/* QR Code Preview */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center gap-4">
            <div className="bg-white p-2 rounded-xl border border-slate-200 shadow-2xs shrink-0">
              <QrCode className="w-14 h-14 text-slate-900" />
            </div>
            <div className="flex-1 text-xs">
              <span className="font-bold text-slate-900 block mb-0.5">Quick Registration QR Code</span>
              <p className="text-slate-500 mb-2 text-[11px] leading-relaxed">
                Scan on posters, rollups, or badges to take attendees directly to this summit pass selector.
              </p>
              <button
                onClick={handleCopyLink}
                className="text-[11px] font-semibold text-[#6366F1] hover:underline cursor-pointer"
              >
                Download Vector SVG
              </button>
            </div>
          </div>

          {/* Embed HTML Widget */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1">
                <Code className="w-3.5 h-3.5 text-[#6366F1]" /> Embed Widget (iFrame)
              </label>
              <button
                onClick={handleCopyEmbed}
                className="text-[11px] font-semibold text-[#6366F1] hover:underline cursor-pointer"
              >
                {copiedEmbed ? '✓ Code Copied' : 'Copy Embed Code'}
              </button>
            </div>
            <textarea
              readOnly
              rows={2}
              value={embedCode}
              className="w-full text-[11px] font-mono p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 resize-none"
            />
          </div>
        </div>

        <div className="mt-5 pt-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
