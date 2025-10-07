import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ClubPlans from './components/ClubPlans';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Location from './components/Location';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import ClubModal from './components/ClubModal';
import WelcomeModal from './components/WelcomeModal';

function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState(false);

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('hasSeenWelcomeModal');
    if (!hasSeenWelcome) {
      setIsWelcomeModalOpen(true);
      sessionStorage.setItem('hasSeenWelcomeModal', 'true');
    }
  }, []);

  const openBookingModal = () => setIsBookingModalOpen(true);
  const closeBookingModal = () => setIsBookingModalOpen(false);
  const closeWelcomeModal = () => setIsWelcomeModalOpen(false);

  const scrollToClub = () => {
    const element = document.getElementById('club-plans');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1A1A1A]">
      <Header onBookingClick={openBookingModal} />
      <Hero onBookingClick={openBookingModal} onClubClick={scrollToClub} />
      <Team />
      <Services />
      <ClubPlans onViewAllPlans={scrollToClub} />
      <Gallery />
      <Location />
      <FAQ />
      <Footer />
      <BookingModal isOpen={isBookingModalOpen} onClose={closeBookingModal} />
      <WelcomeModal isOpen={isWelcomeModalOpen} onClose={closeWelcomeModal} />
    </div>
  );
}

export default App;
