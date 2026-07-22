import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SellForm } from './components/SellForm';
import { ListingsGrid } from './components/ListingsGrid';
import { MessageSellerModal } from './components/MessageSellerModal';
import { Footer } from './components/Footer';
import { VITAccessBanner } from './components/VITAccessBanner';
import { AuthProvider, useAuth } from './context/AuthContext';
import { subscribeToListings } from './lib/firebase';
import { Listing } from './types';
import { INITIAL_LISTINGS } from './data/initialListings';

function MainApp() {
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [selectedSellerListing, setSelectedSellerListing] = useState<Listing | null>(null);
  const [gridTab, setGridTab] = useState<'all' | 'favourites' | 'mylistings'>('all');
  const { currentUser, loginWithGoogle } = useAuth();

  // Real-time Firestore subscription onSnapshot
  useEffect(() => {
    const unsubscribe = subscribeToListings((fetchedListings) => {
      if (fetchedListings && fetchedListings.length > 0) {
        setListings(fetchedListings);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleListingAdded = () => {
    // Smooth-scroll to the listings grid / newly added top card
    setTimeout(() => {
      const gridElement = document.getElementById('listings-grid');
      if (gridElement) {
        gridElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleMessageSeller = async (listing: Listing) => {
    if (!currentUser) {
      const success = await loginWithGoogle();
      if (success) {
        setSelectedSellerListing(listing);
      }
    } else {
      setSelectedSellerListing(listing);
    }
  };

  return (
    <div className="min-h-screen flex flex-col notebook-bg text-slate-900 font-sans antialiased selection:bg-orange-500 selection:text-white relative">
      {/* Domain restriction banner (@vitstudent.ac.in) */}
      <VITAccessBanner />

      {/* Sticky Header */}
      <Header onSelectGridTab={(tab) => setGridTab(tab)} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* (1) HERO SECTION */}
        <Hero />

        {/* (2) "SELL AN ITEM" FORM */}
        <SellForm onListingAdded={handleListingAdded} />

        {/* (3) LISTINGS GRID SECTION */}
        <ListingsGrid
          listings={listings}
          onMessageSeller={handleMessageSeller}
          activeTab={gridTab}
          onTabChange={(tab) => setGridTab(tab)}
        />
      </main>

      {/* Message Seller Contact Modal */}
      <MessageSellerModal
        listing={selectedSellerListing}
        onClose={() => setSelectedSellerListing(null)}
      />

      {/* (4) FOOTER */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
