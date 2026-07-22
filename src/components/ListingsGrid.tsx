import React, { useState, useEffect } from 'react';
import { Listing } from '../types';
import { ListingsCounter } from './ListingsCounter';
import { ListingCard } from './ListingCard';
import { Search, SlidersHorizontal, BookOpen, Bike, Laptop, Package, Heart, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { deleteListingFromFirestore } from '../lib/firebase';

interface ListingsGridProps {
  listings: Listing[];
  onMessageSeller: (listing: Listing) => void;
  activeTab?: 'all' | 'favourites' | 'mylistings';
  onTabChange?: (tab: 'all' | 'favourites' | 'mylistings') => void;
}

export const ListingsGrid: React.FC<ListingsGridProps> = ({
  listings,
  onMessageSeller,
  activeTab: externalTab,
  onTabChange,
}) => {
  const { currentUser, loginWithGoogle } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [internalTab, setInternalTab] = useState<'all' | 'favourites' | 'mylistings'>('all');

  const viewTab = externalTab !== undefined ? externalTab : internalTab;

  const handleTabSelect = (tab: 'all' | 'favourites' | 'mylistings') => {
    if (tab === 'mylistings' && !currentUser) {
      loginWithGoogle();
      return;
    }
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalTab(tab);
    }
  };

  // Persistent Favourites state in localStorage
  const [favourites, setFavourites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('campus_marketplace_favourites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('campus_marketplace_favourites', JSON.stringify(favourites));
    } catch (e) {
      console.error('Failed to save favourites to localStorage', e);
    }
  }, [favourites]);

  const toggleFavourite = (id: string) => {
    setFavourites(prev =>
      prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]
    );
  };

  const handleDeleteListing = async (listingId: string) => {
    try {
      await deleteListingFromFirestore(listingId);
    } catch (err) {
      console.error('Failed to delete listing:', err);
    }
  };

  const categories = ['All', 'Books', 'Cycles', 'Electronics', 'Other'];

  const filteredListings = listings.filter(item => {
    // View Tab filter
    if (viewTab === 'favourites') {
      if (!favourites.includes(item.id)) return false;
    } else if (viewTab === 'mylistings') {
      if (!currentUser) return false;
      const isMyId = item.sellerId === currentUser.uid;
      const isMyName = item.sellerName.toLowerCase() === currentUser.displayName?.toLowerCase();
      if (!isMyId && !isMyName) return false;
    }

    // Category filter
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;

    // Search query filter
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sellerHostel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  const myCount = listings.filter(
    l => currentUser && (l.sellerId === currentUser.uid || l.sellerName.toLowerCase() === currentUser.displayName?.toLowerCase())
  ).length;

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Books': return <BookOpen className="w-3.5 h-3.5" />;
      case 'Cycles': return <Bike className="w-3.5 h-3.5" />;
      case 'Electronics': return <Laptop className="w-3.5 h-3.5" />;
      default: return <Package className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section id="listings-grid" className="py-12 px-6 sm:px-16 max-w-6xl mx-auto scroll-mt-20">
      {/* Top Header & Counter Bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b-2 border-[#1B3A5C]/15">
        <div>
          <div className="mb-2">
            <ListingsCounter targetCount={listings.length} />
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#1B3A5C] tracking-tight">
            Campus Marketplace Items
          </h2>
          <p className="text-sm text-[#1B3A5C]/80 font-medium mt-1">
            Browse verified listings posted by students across hostels.
          </p>
        </div>

        {/* View Tabs: All Listings vs My Favourites vs My Listings */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => handleTabSelect('all')}
            className={`px-4 py-2 rounded-full text-xs font-bold border-2 transition-all cursor-pointer ${
              viewTab === 'all'
                ? 'bg-[#1B3A5C] border-[#1B3A5C] text-white shadow-xs'
                : 'bg-[#FAFBFC] border-[#1B3A5C]/20 text-[#1B3A5C] hover:border-[#1B3A5C]'
            }`}
          >
            All listings ({listings.length})
          </button>

          <button
            onClick={() => handleTabSelect('favourites')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border-2 transition-all cursor-pointer ${
              viewTab === 'favourites'
                ? 'bg-[#E63946] border-[#E63946] text-white shadow-xs'
                : 'bg-[#FAFBFC] border-[#1B3A5C]/20 text-[#1B3A5C] hover:border-[#E63946]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${viewTab === 'favourites' ? 'fill-current text-white' : 'text-[#E63946]'}`} />
            <span>Favourites</span>
            <span
              className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                viewTab === 'favourites' ? 'bg-white text-[#E63946]' : 'bg-[#FFD93D] text-[#1B3A5C]'
              }`}
            >
              {favourites.length}
            </span>
          </button>

          <button
            onClick={() => handleTabSelect('mylistings')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border-2 transition-all cursor-pointer ${
              viewTab === 'mylistings'
                ? 'bg-[#1B3A5C] border-[#1B3A5C] text-white shadow-xs'
                : 'bg-[#FAFBFC] border-[#1B3A5C]/20 text-[#1B3A5C] hover:border-[#1B3A5C]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-[#FFD93D]" />
            <span>My listings</span>
            {currentUser && (
              <span className="text-[10px] px-2 py-0.2 rounded-full font-bold bg-[#FFD93D] text-[#1B3A5C]">
                {myCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 1. Search Bar Above Grid */}
      <div className="mb-4">
        <div className="relative w-full">
          <Search className="w-5 h-5 text-[#1B3A5C]/60 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search for books, cycles, electronics…"
            className="w-full pl-12 pr-12 py-3.5 rounded-full bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 text-[#1B3A5C] text-sm font-bold placeholder-[#1B3A5C]/50 focus:outline-none focus:border-[#E63946] focus:ring-2 focus:ring-[#E63946]/20 shadow-xs transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#1B3A5C]/60 hover:text-[#1B3A5C] bg-[#1B3A5C]/10 rounded-full px-2 py-0.5"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* 2. Category Filter Chips directly below Search Bar + Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border-2 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#E63946] border-[#E63946] text-white shadow-xs'
                  : 'bg-[#FAFBFC] text-[#1B3A5C] border-[#1B3A5C]/20 hover:bg-[#1B3A5C]/5'
              }`}
            >
              {cat !== 'All' && getCategoryIcon(cat)}
              <span>{cat}</span>
              <span
                className={`text-[10px] px-2 py-0.2 rounded-full font-bold ${
                  selectedCategory === cat ? 'bg-white text-[#E63946]' : 'bg-[#FFD93D] text-[#1B3A5C]'
                }`}
              >
                {cat === 'All'
                  ? listings.length
                  : listings.filter(l => l.category === cat).length}
              </span>
            </button>
          ))}
        </div>

        {/* Sort Dropdown */}
        <div className="relative shrink-0">
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="w-full sm:w-auto appearance-none bg-[#FAFBFC] border-2 border-[#1B3A5C]/20 text-[#1B3A5C] text-xs font-bold py-2 pl-3.5 pr-8 rounded-full focus:outline-none focus:border-[#E63946] shadow-2xs cursor-pointer"
          >
            <option value="newest">Sort: Latest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#1B3A5C] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Listings Grid */}
      {sortedListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedListings.map((listing, index) => {
            const isMyListing =
              Boolean(currentUser) &&
              (listing.sellerId === currentUser?.uid || listing.sellerName.toLowerCase() === currentUser?.displayName?.toLowerCase());

            return (
              <ListingCard
                key={listing.id}
                listing={listing}
                onMessageSeller={onMessageSeller}
                index={index}
                isFavourite={favourites.includes(listing.id)}
                onToggleFavourite={toggleFavourite}
                isMyListing={isMyListing}
                onDeleteListing={handleDeleteListing}
              />
            );
          })}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-[#FAFBFC] border-2 border-dashed border-[#1B3A5C]/25 rounded-2xl p-12 text-center max-w-md mx-auto my-8 shadow-2xs">
          <div className="w-16 h-16 rounded-full bg-[#1B3A5C] text-white flex items-center justify-center mx-auto mb-4">
            {viewTab === 'favourites' ? (
              <Heart className="w-8 h-8 text-[#FFD93D] fill-current" />
            ) : viewTab === 'mylistings' ? (
              <UserCheck className="w-8 h-8 text-[#FFD93D]" />
            ) : (
              <Search className="w-8 h-8 text-[#FFD93D]" />
            )}
          </div>
          <h3 className="font-heading font-bold text-lg text-[#1B3A5C] mb-1">
            {viewTab === 'favourites'
              ? 'No favourite items yet'
              : viewTab === 'mylistings'
              ? 'No items posted by you yet'
              : 'No listings found'}
          </h3>
          <p className="text-xs text-[#1B3A5C]/80 mb-6 font-medium">
            {viewTab === 'favourites'
              ? 'Click the heart icon on any listing to save it to your favourites!'
              : viewTab === 'mylistings'
              ? 'Use the "Sell an Item" form above to post your first listing to Firestore.'
              : `We couldn't find any items matching "${searchQuery}" in ${selectedCategory}.`}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              handleTabSelect('all');
            }}
            className="text-xs font-bold bg-[#E63946] text-white px-5 py-2.5 rounded-full hover:bg-[#D62839] hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            Show All Listings
          </button>
        </div>
      )}
    </section>
  );
};
