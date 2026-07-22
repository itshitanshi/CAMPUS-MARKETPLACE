import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Listing } from '../types';
import { 
  MessageSquare, 
  MapPin, 
  Sparkles, 
  Clock, 
  Heart, 
  Send, 
  Trash2, 
  Check, 
  BookOpen, 
  Bike, 
  Laptop, 
  Package 
} from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
  onMessageSeller: (listing: Listing) => void;
  index: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  isMyListing?: boolean;
  onDeleteListing?: (id: string) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onMessageSeller,
  index,
  isFavourite,
  onToggleFavourite,
  isMyListing = false,
  onDeleteListing,
}) => {
  const [copied, setCopied] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Alternate rotation for pinned index card look on corkboard / paper
  const rotationClass = index % 3 === 0 ? '-rotate-1' : index % 3 === 1 ? 'rotate-1' : 'rotate-[0.5deg]';

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Books':
        return <BookOpen className="w-12 h-12 text-[#1B3A5C]/40" />;
      case 'Cycles':
        return <Bike className="w-12 h-12 text-[#1B3A5C]/40" />;
      case 'Electronics':
        return <Laptop className="w-12 h-12 text-[#1B3A5C]/40" />;
      default:
        return <Package className="w-12 h-12 text-[#1B3A5C]/40" />;
    }
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const shareUrl = window.location.href;
    const shareData = {
      title: `${listing.name} — Campus Cart`,
      text: `${listing.name} — ₹${listing.price.toLocaleString('en-IN')}, ${listing.condition}. Check it out on Campus Cart:`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        // Share sheet cancelled or not supported
      }
    } else {
      // Fallback to clipboard
      try {
        await navigator.clipboard.writeText(`${shareData.text} ${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      } catch (err) {
        console.error('Copy error', err);
      }
    }
  };

  const displayImageSrc = listing.imageBase64 || listing.imageUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.4), ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`bg-[#FAFBFC] border-2 border-[#1B3A5C]/15 rounded-2xl overflow-hidden flex flex-col justify-between hover:rotate-0 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 relative group shadow-sm ${rotationClass} ${
        listing.isNew ? 'ring-2 ring-[#E63946]' : ''
      }`}
    >
      {/* Newly listed banner badge */}
      {listing.isNew && (
        <div className="absolute top-3 left-3 z-20 bg-[#E63946] text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-[#FFD93D]" />
          Just Posted
        </div>
      )}

      {/* Top Right Actions: Share & Heart */}
      <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
        {/* Share Button (Paper Plane Icon) */}
        <button
          type="button"
          onClick={handleShare}
          className="w-9 h-9 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C] text-[#1B3A5C] hover:border-[#E63946] hover:text-[#E63946] flex items-center justify-center transition-all cursor-pointer shadow-md"
          title="Share item"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-600 font-bold" />
          ) : (
            <Send className="w-4 h-4 text-[#1B3A5C]" />
          )}
        </button>

        {/* Heart / Favourite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(listing.id);
          }}
          className={`w-9 h-9 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer shadow-md ${
            isFavourite
              ? 'bg-[#E63946] border-[#E63946] text-white scale-105'
              : 'bg-[#FAFBFC] border-[#1B3A5C] text-[#1B3A5C] hover:border-[#E63946] hover:text-[#E63946] hover:scale-105'
          }`}
          title={isFavourite ? "Remove from favourites" : "Add to favourites"}
        >
          <Heart className={`w-4 h-4 ${isFavourite ? 'fill-current text-white' : 'text-[#1B3A5C]'}`} />
        </button>

        {/* Delete Button (for user's own listings in My Listings view) */}
        {isMyListing && onDeleteListing && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (confirm('Are you sure you want to delete this listing from Firestore?')) {
                onDeleteListing(listing.id);
              }
            }}
            className="w-9 h-9 rounded-full bg-[#1B3A5C] border-2 border-[#1B3A5C] text-white hover:bg-[#E63946] hover:border-[#E63946] flex items-center justify-center transition-all cursor-pointer shadow-md"
            title="Delete my listing"
          >
            <Trash2 className="w-4 h-4 text-white" />
          </button>
        )}
      </div>

      {/* Copy Toast Popup */}
      {copied && (
        <div className="absolute top-14 right-3 z-30 bg-[#1B3A5C] text-white text-[11px] font-bold px-3 py-1 rounded-lg shadow-lg border border-[#FFD93D] animate-fadeIn font-marker">
          Link copied to clipboard!
        </div>
      )}

      <div>
        {/* Photo Container */}
        <div className="relative h-48 sm:h-52 w-full bg-[#C9E2F5]/20 overflow-hidden border-b-2 border-[#1B3A5C]/15 flex items-center justify-center">
          {listing.isUploading ? (
            <div className="flex flex-col items-center justify-center text-[#1B3A5C] p-4">
              <Send className="w-8 h-8 text-[#E63946] animate-bounce mb-2" />
              <span className="text-xs font-bold font-marker uppercase tracking-wider">Uploading photo…</span>
            </div>
          ) : displayImageSrc && !imgError ? (
            <img
              src={displayImageSrc}
              alt={listing.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          ) : (
            /* Placeholder icon matching the category if no image or error */
            <div className="flex flex-col items-center justify-center p-6 text-center">
              {getCategoryIcon(listing.category)}
              <span className="text-[11px] font-bold text-[#1B3A5C]/60 mt-2 font-marker uppercase tracking-wider">
                {listing.category} Item
              </span>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-[#1B3A5C]/50 via-transparent to-transparent opacity-60"></div>

          {/* Sticky-Note-Yellow Category Tag in corner */}
          <div className="absolute bottom-3 left-3">
            <span className="inline-block bg-[#FFD93D] text-[#1B3A5C] text-xs font-bold px-3 py-1 rounded-md border border-[#1B3A5C]/20 shadow-sm font-marker">
              {listing.category}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5">
          {/* Title & Condition Badge */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-heading font-bold text-base sm:text-lg text-[#1B3A5C] leading-snug line-clamp-2 group-hover:text-[#E63946] transition-colors">
              {listing.name}
            </h3>
            <span className="shrink-0 text-[11px] font-bold border-2 border-[#1B3A5C]/20 text-[#1B3A5C] bg-[#FAFBFC] px-2.5 py-0.5 rounded-full">
              {listing.condition}
            </span>
          </div>

          {/* Price in Bold Notebook-Red */}
          <div className="mb-3">
            <span className="font-heading font-extrabold text-xl sm:text-2xl text-[#E63946]">
              ₹{listing.price.toLocaleString('en-IN')}
            </span>
          </div>

          {/* Description */}
          <p className="text-xs text-[#1B3A5C]/80 line-clamp-2 leading-relaxed mb-4 font-medium">
            {listing.description}
          </p>

          {/* Seller / Location Info */}
          <div className="space-y-1.5 pt-3 border-t-2 border-[#1B3A5C]/15 text-[11px] text-[#1B3A5C]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 min-w-0">
                {/* Seller Profile Photo / Avatar */}
                <img
                  src={listing.sellerPhoto || `https://api.dicebear.com/7.x/bottts/svg?seed=${listing.sellerName}`}
                  alt={listing.sellerName}
                  className="w-5 h-5 rounded-full object-cover border border-[#1B3A5C]/30 shrink-0"
                  onError={(e) => {
                    (e.target as HTMLElement).setAttribute('src', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80');
                  }}
                />
                <span className="font-bold text-[#1B3A5C] truncate">{listing.sellerName}</span>
              </div>
              <span className="flex items-center gap-1 text-[10px] text-[#1B3A5C]/70 font-semibold shrink-0">
                <Clock className="w-3 h-3 text-[#E63946]" />
                {listing.createdAt}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[#1B3A5C]/80 truncate font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#E63946] shrink-0" />
              <span className="truncate">{listing.sellerHostel}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer Action */}
      <div className="p-5 pt-0">
        <button
          onClick={() => onMessageSeller(listing)}
          className="w-full flex items-center justify-center gap-2 bg-[#E63946] hover:bg-[#D62839] text-white font-bold text-xs py-2.5 px-4 rounded-full shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer group/btn"
        >
          <MessageSquare className="w-4 h-4 text-white" />
          <span>Message seller</span>
        </button>
      </div>
    </motion.div>
  );
};
