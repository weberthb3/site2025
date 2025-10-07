import { Star } from 'lucide-react';

interface HeroProps {
  onBookingClick: () => void;
  onClubClick: () => void;
}

function Hero({ onBookingClick, onClubClick }: HeroProps) {
  return (
    <section id="hero" className="relative h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 z-10"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      ></div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <p className="text-[#FFC107] text-sm font-semibold tracking-widest mb-4">
          A PRIMEIRA BARBEARIA DE PORTUGAL COM CLUBE DE ASSINATURAS
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Onde o Estilo Clássico<br />
          Encontra a Perfeição Moderna
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-10">
          Cortes de Precisão, Barbearia Artesanal
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
          <button
            onClick={onBookingClick}
            className="bg-[#D87B41] hover:bg-[#FFC107] text-white px-12 py-4 rounded-md text-lg font-bold transition-all transform hover:scale-105 shadow-2xl"
          >
            Agende Seu Horário Agora
          </button>

          <button
            onClick={onClubClick}
            className="bg-transparent border-2 border-[#D87B41] hover:bg-[#D87B41] text-white px-12 py-4 rounded-md text-lg font-bold transition-all transform hover:scale-105 shadow-2xl"
          >
            Quero Fazer Parte do Clube
          </button>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#FFC107] fill-[#FFC107]" />
            ))}
          </div>
          <span className="text-white font-semibold">Excelentes</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
