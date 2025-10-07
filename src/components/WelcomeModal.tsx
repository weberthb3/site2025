import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WelcomeModal({ isOpen, onClose }: WelcomeModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => setIsVisible(true), 10);
    } else {
      document.body.style.overflow = 'unset';
      setIsVisible(false);
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handlePlanClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%'
      }}
    >
      <div
        className={`absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      ></div>

      <div
        className="relative bg-[#2C2C2C] rounded-lg w-full p-8 border border-[#3C3C3C] shadow-2xl transition-all duration-300 ease-out"
        style={{
          maxWidth: '600px',
          maxHeight: '80vh',
          overflowY: 'auto',
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: isVisible
            ? 'translate(-50%, -50%) scale(1)'
            : 'translate(-50%, -50%) scale(0.95)',
          opacity: isVisible ? 1 : 0
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#D87B41] hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-block bg-[#D87B41] text-white px-6 py-2 rounded-full font-bold text-sm mb-4 animate-pulse">
            OFERTA VÁLIDA ATÉ 06/11/2025!
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            PAGUE UM CORTE E GANHE
          </h2>
          <h2 className="text-3xl md:text-4xl font-bold text-[#D87B41] mb-4">
            20 DIAS GRÁTIS NO CLUBE!
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Plano 1: Club Corte */}
          <div className="bg-[#1A1A1A] border-2 border-[#D87B41] rounded-lg p-6 hover:shadow-xl hover:shadow-[#D87B41]/20 transition-all">
            <h3 className="text-xl font-bold text-white mb-2">Club Corte</h3>
            <p className="text-sm text-gray-400 mb-4">Exclusivo Seg. à Qua.</p>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-500 line-through text-sm">€ 15</span>
                <span className="text-xs text-gray-500">(preço avulso)</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">€ 24,60<span className="text-lg text-gray-400">/mês</span></div>
              <div className="text-[#D87B41] font-semibold text-sm">20 Dias Grátis Incluídos!</div>
            </div>

            <button
              onClick={() => handlePlanClick('https://buy.stripe.com/aEUg1IdnZ0028Ja9AD')}
              className="w-full bg-[#D87B41] hover:bg-[#C06A30] text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
            >
              QUERO 20 DIAS GRÁTIS
            </button>
          </div>

          {/* Plano 2: Club Corte/Barba */}
          <div className="bg-[#1A1A1A] border-2 border-[#D87B41] rounded-lg p-6 hover:shadow-xl hover:shadow-[#D87B41]/20 transition-all">
            <h3 className="text-xl font-bold text-white mb-2">Club Corte e Barba</h3>
            <p className="text-sm text-gray-400 mb-4">Exclusivo Seg. à Qua.</p>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-gray-500 line-through text-sm">€ 25</span>
                <span className="text-xs text-gray-500">(preço avulso)</span>
              </div>
              <div className="text-3xl font-bold text-white mb-1">€ 34,80<span className="text-lg text-gray-400">/mês</span></div>
              <div className="text-[#D87B41] font-semibold text-sm">20 Dias Grátis Incluídos!</div>
            </div>

            <button
              onClick={() => handlePlanClick('https://buy.stripe.com/cN216O83F3ce5wY28f')}
              className="w-full bg-[#D87B41] hover:bg-[#C06A30] text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
            >
              QUERO 20 DIAS GRÁTIS
            </button>
          </div>
        </div>

        <div className="bg-[#D87B41]/10 border border-[#D87B41] rounded-lg p-4 mb-4">
          <p className="text-[#D87B41] font-semibold text-center">
            Você economiza o valor do corte avulso e ganha 20 dias de serviço ilimitado!
          </p>
        </div>

        <button
          onClick={onClose}
          className="w-full text-gray-400 hover:text-white text-sm py-2 transition-colors"
        >
          Não, prefiro pagar por cada serviço separadamente
        </button>
      </div>
    </div>
  );
}
