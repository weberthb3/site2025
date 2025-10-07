import { Scissors } from 'lucide-react';

interface HeaderProps {
  onBookingClick: () => void;
}

function Header({ onBookingClick }: HeaderProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-black z-50 border-b border-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Scissors className="w-8 h-8 text-[#D87B41]" />
            <h1 className="text-2xl font-bold text-white tracking-wider">LOS MOUSTACHIOS</h1>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-white hover:text-[#D87B41] hover:bg-[#2C2C2C] px-4 py-2 rounded-md transition-all font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('team')}
              className="text-white hover:text-[#D87B41] hover:bg-[#2C2C2C] px-4 py-2 rounded-md transition-all font-medium"
            >
              Equipe
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-white hover:text-[#D87B41] hover:bg-[#2C2C2C] px-4 py-2 rounded-md transition-all font-medium"
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="text-white hover:text-[#D87B41] hover:bg-[#2C2C2C] px-4 py-2 rounded-md transition-all font-medium"
            >
              Contato
            </button>
          </nav>

          <button
            onClick={onBookingClick}
            className="bg-[#D87B41] hover:bg-[#FFC107] text-white px-6 py-2.5 rounded-md font-semibold transition-all transform hover:scale-105"
          >
            AGENDAR AGORA
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
