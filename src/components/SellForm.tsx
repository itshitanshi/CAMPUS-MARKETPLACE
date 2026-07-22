import React, { useState, useEffect } from 'react';
import { Category, Condition, Listing, NewListingFormData } from '../types';
import { PRESET_IMAGE_SUGGESTIONS } from '../data/initialListings';
import { PlusCircle, Image as ImageIcon, CheckCircle2, Upload, Send, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { compressAndToBase64 } from '../utils/imageCompressor';
import { addListingToFirestore } from '../lib/firebase';

interface SellFormProps {
  onListingAdded?: () => void;
}

export const SellForm: React.FC<SellFormProps> = ({ onListingAdded }) => {
  const { currentUser, loginWithGoogle } = useAuth();

  const [formData, setFormData] = useState<NewListingFormData>({
    name: '',
    category: 'Books',
    price: '',
    condition: 'Good',
    description: '',
    sellerName: '',
    sellerHostel: '',
    contactNumber: '',
    imageUrl: '',
    imageBase64: '',
  });

  const [selectedPresetIndex, setSelectedPresetIndex] = useState<number | null>(0);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const categories: Category[] = ['Books', 'Cycles', 'Electronics', 'Other'];
  const conditions: Condition[] = ['Like New', 'Good', 'Fair'];

  useEffect(() => {
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        sellerName: currentUser.displayName || prev.sellerName || 'Student',
      }));
    }
  }, [currentUser]);

  const handleCategorySelect = (cat: Category) => {
    setFormData(prev => ({ ...prev, category: cat }));
    const matchingPresetIdx = PRESET_IMAGE_SUGGESTIONS.findIndex(p => p.category === cat);
    if (matchingPresetIdx !== -1 && !formData.imageUrl && !formData.imageBase64) {
      setSelectedPresetIndex(matchingPresetIdx);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsProcessingImage(true);
    try {
      const file = files[0];
      const base64 = await compressAndToBase64(file, 600, 0.7);
      setFormData(prev => ({
        ...prev,
        imageBase64: base64,
        imageUrl: '',
      }));
      setSelectedPresetIndex(null);
    } catch (err) {
      console.error('Image compression failed:', err);
    } finally {
      setIsProcessingImage(false);
    }
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Item name is required';
    if (!formData.price || isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Enter a valid price in ₹';
    }
    if (!formData.description.trim()) newErrors.description = 'Please write a brief description';
    if (!formData.sellerName.trim()) newErrors.sellerName = 'Your name is required';
    if (!formData.sellerHostel.trim()) newErrors.sellerHostel = 'Hostel info required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentUser) {
      const success = await loginWithGoogle();
      if (!success) return;
    }

    if (!validate()) return;

    setIsSubmitting(true);

    let finalImageUrl = formData.imageUrl.trim();
    if (!finalImageUrl && !formData.imageBase64) {
      if (selectedPresetIndex !== null && PRESET_IMAGE_SUGGESTIONS[selectedPresetIndex]) {
        finalImageUrl = PRESET_IMAGE_SUGGESTIONS[selectedPresetIndex].url;
      } else {
        finalImageUrl = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80';
      }
    }

    const sellerPhoto = currentUser?.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${formData.sellerName}`;
    const sellerId = currentUser?.uid || `user-${Date.now()}`;

    try {
      await addListingToFirestore({
        name: formData.name.trim(),
        category: formData.category,
        price: Math.round(Number(formData.price)),
        condition: formData.condition,
        description: formData.description.trim(),
        imageUrl: finalImageUrl,
        imageBase64: formData.imageBase64,
        sellerId: sellerId,
        sellerName: formData.sellerName.trim(),
        sellerHostel: formData.sellerHostel.trim(),
        contactNumber: formData.contactNumber.trim() || '+91 98765 00000',
        sellerPhoto: sellerPhoto,
        createdAt: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }),
        isNew: true,
      });

      setShowSuccessToast(true);
      setTimeout(() => setShowSuccessToast(false), 4000);

      if (onListingAdded) onListingAdded();

      setFormData({
        name: '',
        category: 'Books',
        price: '',
        condition: 'Good',
        description: '',
        sellerName: currentUser?.displayName || '',
        sellerHostel: '',
        contactNumber: '',
        imageUrl: '',
        imageBase64: '',
      });
      setSelectedPresetIndex(0);
      setErrors({});
    } catch (err) {
      console.error("Error creating listing", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="sell-form" className="py-8 px-4 sm:px-16 max-w-4xl mx-auto scroll-mt-20">
      <div className="bg-[#FAFBFC] border-2 border-dashed border-[#1B3A5C]/25 rounded-2xl p-6 sm:p-8 shadow-md">
        {/* Form Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b-2 border-[#1B3A5C]/15">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1B3A5C] flex items-center gap-2.5 font-heading">
            <span className="w-2.5 h-6 bg-[#E63946] rounded-full"></span>
            Sell an Item
          </h2>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1B3A5C] bg-[#FFD93D] px-3 py-1 rounded-full border border-[#1B3A5C]/15 font-marker">
            Instant Firestore Listing
          </span>
        </div>

        {showSuccessToast && (
          <div className="mb-6 p-4 rounded-2xl bg-[#C9E2F5]/30 border-2 border-[#1B3A5C]/20 text-[#1B3A5C] flex items-center gap-3 animate-fadeIn">
            <CheckCircle2 className="w-5 h-5 text-[#E63946] shrink-0" />
            <div>
              <p className="font-bold text-sm">Listing saved to Firestore!</p>
              <p className="text-xs text-[#1B3A5C]">Your item is now live in real-time on all open campus browser tabs.</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Item Name */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
              Item Name <span className="text-[#E63946]">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Lab Coat, Drafter, Algorithm Book, Mountain Bike"
              className={`w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl px-4 py-3 text-sm text-[#1B3A5C] font-semibold focus:border-[#E63946] outline-none transition-all ${
                errors.name ? 'border-[#E63946]' : ''
              }`}
            />
            {errors.name && <p className="text-[#E63946] text-xs mt-1 font-bold">{errors.name}</p>}
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
            <div className="sm:col-span-7">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
                Category <span className="text-[#E63946]">*</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-4 py-2 text-xs font-bold rounded-full border-2 transition-all cursor-pointer ${
                      formData.category === cat
                        ? 'bg-[#E63946] border-[#E63946] text-white shadow-xs'
                        : 'border-[#1B3A5C] bg-[#FAFBFC] text-[#1B3A5C] hover:bg-[#1B3A5C]/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="sm:col-span-5">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
                Price (₹) <span className="text-[#E63946]">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[#1B3A5C]">₹</span>
                <input
                  type="number"
                  min="1"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  placeholder="500"
                  className={`w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl pl-8 pr-4 py-3 text-sm text-[#1B3A5C] font-bold focus:border-[#E63946] outline-none ${
                    errors.price ? 'border-[#E63946]' : ''
                  }`}
                />
              </div>
              {errors.price && <p className="text-[#E63946] text-xs mt-1 font-bold">{errors.price}</p>}
            </div>
          </div>

          {/* Condition Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
              Condition <span className="text-[#E63946]">*</span>
            </label>
            <div className="flex flex-wrap gap-2.5">
              {conditions.map(cond => (
                <button
                  key={cond}
                  type="button"
                  onClick={() => setFormData({ ...formData, condition: cond })}
                  className={`flex-1 min-w-[100px] py-2.5 px-4 text-xs font-bold rounded-full border-2 transition-all cursor-pointer ${
                    formData.condition === cond
                      ? 'bg-[#E63946] border-[#E63946] text-white shadow-xs'
                      : 'border-[#1B3A5C] bg-[#FAFBFC] text-[#1B3A5C] hover:bg-[#1B3A5C]/5'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
              Description <span className="text-[#E63946]">*</span>
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={e => setFormData({ ...formData, description: e.target.value })}
              placeholder="Tell us about the item, usage duration, condition..."
              className={`w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl p-4 text-sm text-[#1B3A5C] font-medium focus:border-[#E63946] outline-none resize-none ${
                errors.description ? 'border-[#E63946]' : ''
              }`}
            ></textarea>
            {errors.description && <p className="text-[#E63946] text-xs mt-1 font-bold">{errors.description}</p>}
          </div>

          {/* Upload Image Section: File Upload or Preset */}
          <div className="pt-2 border-t-2 border-[#1B3A5C]/15">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-2">
              Item Photo (Upload File or Select Preset)
            </label>

            {/* Upload File Input */}
            <div className="mb-3">
              <label className="flex items-center justify-center gap-2 w-full p-3 bg-white border-2 border-dashed border-[#1B3A5C]/30 hover:border-[#E63946] rounded-2xl cursor-pointer text-xs font-bold text-[#1B3A5C] transition-all">
                {isProcessingImage ? (
                  <>
                    <Send className="w-4 h-4 text-[#E63946] animate-bounce" />
                    <span>Compressing image to Base64…</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 text-[#E63946]" />
                    <span>Upload photo from device (auto-compressed for Firestore)</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={isProcessingImage}
                />
              </label>

              {formData.imageBase64 && (
                <div className="mt-2 flex items-center gap-2 p-2 rounded-xl bg-[#C9E2F5]/30 border border-[#1B3A5C]/20">
                  <img src={formData.imageBase64} alt="Preview" className="w-10 h-10 rounded-lg object-cover" />
                  <span className="text-xs font-bold text-[#1B3A5C]">Photo compressed & ready</span>
                  <button
                    type="button"
                    onClick={() => setFormData(p => ({ ...p, imageBase64: '' }))}
                    className="ml-auto text-xs text-[#E63946] font-bold"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* Presets if no custom file */}
            {!formData.imageBase64 && (
              <>
                <div className="flex flex-wrap gap-2 mb-2">
                  {PRESET_IMAGE_SUGGESTIONS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setSelectedPresetIndex(idx);
                        setFormData(prev => ({ ...prev, imageUrl: '' }));
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                        selectedPresetIndex === idx && !formData.imageUrl
                          ? 'bg-[#1B3A5C] text-white border-[#1B3A5C]'
                          : 'bg-white text-[#1B3A5C] border-[#1B3A5C]/20 hover:border-[#1B3A5C]'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[#E63946]" />
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>

                <input
                  type="url"
                  value={formData.imageUrl}
                  onChange={e => {
                    setFormData({ ...formData, imageUrl: e.target.value });
                    setSelectedPresetIndex(null);
                  }}
                  placeholder="Or paste image URL (https://...)"
                  className="w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl px-4 py-2 text-xs text-[#1B3A5C] font-semibold focus:border-[#E63946] outline-none"
                />
              </>
            )}
          </div>

          {/* Seller Details */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t-2 border-[#1B3A5C]/15">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-1.5">
                Your Name <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={formData.sellerName}
                onChange={e => setFormData({ ...formData, sellerName: e.target.value })}
                placeholder="Rahul Sharma"
                className="w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl px-4 py-2.5 text-xs text-[#1B3A5C] font-bold focus:border-[#E63946] outline-none"
              />
              {errors.sellerName && <p className="text-[#E63946] text-[11px] mt-0.5 font-bold">{errors.sellerName}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-1.5">
                Hostel / Room <span className="text-[#E63946]">*</span>
              </label>
              <input
                type="text"
                value={formData.sellerHostel}
                onChange={e => setFormData({ ...formData, sellerHostel: e.target.value })}
                placeholder="Block B, Room 204"
                className="w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl px-4 py-2.5 text-xs text-[#1B3A5C] font-bold focus:border-[#E63946] outline-none"
              />
              {errors.sellerHostel && <p className="text-[#E63946] text-[11px] mt-0.5 font-bold">{errors.sellerHostel}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1B3A5C] mb-1.5">
                WhatsApp / Phone
              </label>
              <input
                type="text"
                value={formData.contactNumber}
                onChange={e => setFormData({ ...formData, contactNumber: e.target.value })}
                placeholder="+91 98765 00000"
                className="w-full bg-white border-2 border-[#1B3A5C]/20 rounded-2xl px-4 py-2.5 text-xs text-[#1B3A5C] font-bold focus:border-[#E63946] outline-none"
              />
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting || isProcessingImage}
            className="w-full bg-[#E63946] text-white font-bold text-base py-3.5 rounded-full hover:bg-[#D62839] hover:-translate-y-0.5 transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2 mt-4 disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Saving to Firestore…</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-5 h-5" />
                <span>Post Listing</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
};
