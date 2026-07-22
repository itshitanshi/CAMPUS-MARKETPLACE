import React, { useState } from 'react';
import { Listing } from '../types';
import { X, Send, Phone, MapPin, Copy, Check, MessageCircle, Sparkles } from 'lucide-react';

interface MessageSellerModalProps {
  listing: Listing | null;
  onClose: () => void;
}

export const MessageSellerModal: React.FC<MessageSellerModalProps> = ({ listing, onClose }) => {
  if (!listing) return null;

  const [messageText, setMessageText] = useState(
    `Hi ${listing.sellerName}, I am interested in your "${listing.name}" listed for ₹${listing.price.toLocaleString('en-IN')}. Is it still available?`
  );
  const [copied, setCopied] = useState(false);
  const [sentMessage, setSentMessage] = useState(false);

  const quickTemplates = [
    'Hi, is this item still available?',
    'Can I inspect it near the Central Library today?',
    'Is the price negotiable for quick cash pickup?',
    'Can you hold it till evening hostel hours?'
  ];

  const handleCopyContact = () => {
    navigator.clipboard.writeText(`${listing.sellerName} (${listing.sellerHostel}) - ${listing.contactNumber}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    setSentMessage(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1B3A5C]/60 backdrop-blur-xs animate-fadeIn">
      <div 
        className="bg-[#FAFBFC] w-full max-w-lg rounded-2xl p-6 sm:p-8 relative shadow-2xl border-2 border-[#1B3A5C]/20 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-[#1B3A5C]/10 text-[#1B3A5C] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#1B3A5C]/15">
          <div className="w-10 h-10 rounded-2xl bg-[#1B3A5C] text-[#FFD93D] flex items-center justify-center shrink-0">
            <MessageCircle className="w-5 h-5 text-[#FFD93D]" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold text-[#1B3A5C]">
              Contact Seller
            </h3>
            <p className="text-xs text-[#1B3A5C]/70 font-semibold">
              Direct campus peer messaging
            </p>
          </div>
        </div>

        {/* Item Summary Preview */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border-2 border-[#1B3A5C]/15 mb-6">
          <img
            src={listing.imageUrl}
            alt={listing.name}
            className="w-14 h-14 rounded-xl object-cover shrink-0 border border-[#1B3A5C]/20"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#1B3A5C] bg-[#FFD93D] px-2 py-0.5 rounded-md font-marker">
                {listing.category}
              </span>
              <span className="font-bold text-xs text-[#E63946] font-heading">
                ₹{listing.price.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="font-bold text-xs text-[#1B3A5C] truncate">{listing.name}</p>
            <p className="text-[11px] text-[#1B3A5C]/70 truncate font-semibold">
              Condition: {listing.condition}
            </p>
          </div>
        </div>

        {/* Seller Info Box */}
        <div className="p-4 rounded-2xl bg-[#1B3A5C] text-white mb-6 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-sm text-white">{listing.sellerName}</span>
            <span className="text-[10px] font-bold text-[#FFD93D] bg-[#FFD93D]/20 px-2.5 py-0.5 rounded-full border border-[#FFD93D]/40">
              Verified Student
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-white/90 mb-3 font-semibold">
            <MapPin className="w-3.5 h-3.5 text-[#FFD93D] shrink-0" />
            <span>{listing.sellerHostel}</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs">
            <div className="flex items-center gap-1.5 text-white">
              <Phone className="w-3.5 h-3.5 text-[#FFD93D]" />
              <span className="font-semibold">{listing.contactNumber}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyContact}
              className="flex items-center gap-1 text-[11px] font-bold text-[#FFD93D] hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Info'}</span>
            </button>
          </div>
        </div>

        {/* Chat / Message Composer */}
        {sentMessage ? (
          <div className="p-6 rounded-2xl bg-[#C9E2F5]/30 border-2 border-[#1B3A5C]/20 text-center animate-fadeIn">
            <div className="w-12 h-12 rounded-full bg-[#1B3A5C] text-[#FFD93D] flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm text-[#1B3A5C] mb-1">
              Message Sent to {listing.sellerName}!
            </h4>
            <p className="text-xs text-[#1B3A5C]/80 mb-4 font-semibold">
              Your inquiry was delivered to {listing.sellerHostel}. Check your campus chat / WhatsApp for reply.
            </p>
            <button
              onClick={onClose}
              className="bg-[#E63946] text-white font-bold text-xs px-6 py-2.5 rounded-full hover:bg-[#D62839] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSendMessage} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1B3A5C] uppercase tracking-wider mb-2">
                Quick Message Suggestions
              </label>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {quickTemplates.map((tmpl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMessageText(tmpl)}
                    className="text-[11px] font-bold bg-white hover:bg-[#1B3A5C]/5 text-[#1B3A5C] border border-[#1B3A5C]/20 px-3 py-1 rounded-full transition-colors text-left cursor-pointer"
                  >
                    "{tmpl}"
                  </button>
                ))}
              </div>

              <label className="block text-xs font-bold text-[#1B3A5C] uppercase tracking-wider mb-1.5">
                Your Message
              </label>
              <textarea
                rows={3}
                value={messageText}
                onChange={e => setMessageText(e.target.value)}
                className="w-full p-3 rounded-2xl bg-white border-2 border-[#1B3A5C]/20 text-[#1B3A5C] text-xs font-semibold focus:outline-none focus:border-[#E63946]"
              ></textarea>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-bold text-[#1B3A5C]/70 px-4 py-2.5 hover:text-[#1B3A5C] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 bg-[#E63946] hover:bg-[#D62839] text-white font-bold text-xs px-6 py-2.5 rounded-full transition-all cursor-pointer shadow-sm hover:-translate-y-0.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Campus Message</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

