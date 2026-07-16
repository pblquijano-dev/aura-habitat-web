import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import type { SearchFilters } from './components/Hero';
import { Catalogue } from './components/Catalogue';
import { TimelineSection } from './components/TimelineSection';
import { Testimonials } from './components/Testimonials';
import { InvestmentForm } from './components/InvestmentForm';
import { AiChat } from './components/AiChat';
import { Footer } from './components/Footer';
import { mockProperties } from './data/properties';

function App() {
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({
    type: 'all',
    location: 'all',
    priceRange: 'all',
  });
  
  const [preselectedProperty, setPreselectedProperty] = useState<string>('');

  const handleSearch = (filters: SearchFilters) => {
    setActiveFilters(filters);
  };

  const handleClearFilters = () => {
    setActiveFilters({
      type: 'all',
      location: 'all',
      priceRange: 'all',
    });
  };

  const handleSelectProperty = (propertyTitle: string) => {
    setPreselectedProperty(propertyTitle);
    
    // Smooth scroll to the investment planner form
    const formSection = document.getElementById('planificar');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Filter properties logic
  const filteredProperties = mockProperties.filter((property) => {
    // 1. Filter by Property Type
    if (activeFilters.type !== 'all' && property.type !== activeFilters.type) {
      return false;
    }

    // 2. Filter by Location (partial match, e.g., 'Tulum' matches 'Tulum, Quintana Roo')
    if (activeFilters.location !== 'all') {
      const locationQuery = activeFilters.location.toLowerCase();
      const propertyLocation = property.location.toLowerCase();
      if (!propertyLocation.includes(locationQuery)) {
        return false;
      }
    }

    // 3. Filter by Price Range
    if (activeFilters.priceRange !== 'all') {
      const price = property.price;
      if (activeFilters.priceRange === 'under-2m' && price > 2000000) {
        return false;
      }
      if (activeFilters.priceRange === '2m-5m' && (price < 2000000 || price > 5000000)) {
        return false;
      }
      if (activeFilters.priceRange === 'above-5m' && price < 5000000) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Premium Header/Navbar */}
      <Navbar />

      {/* Hero Section with Search bar */}
      <Hero onSearch={handleSearch} />

      {/* Main Content wrapper */}
      <main className="flex-grow">
        {/* Properties Catalogue Section */}
        <Catalogue
          properties={filteredProperties}
          onSelectProperty={handleSelectProperty}
          activeFilters={activeFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Narrative & Transparency Purchase Timeline */}
        <TimelineSection />

        {/* Investment Diagnostic Planner Form */}
        <InvestmentForm preselectedProperty={preselectedProperty} />

        {/* Social Proof Testimonials Carousel */}
        <Testimonials />
      </main>

      {/* Floating AI Agent Chat Widget */}
      <AiChat />

      {/* Premium Institutional Footer */}
      <Footer />
    </div>
  );
}

export default App;
