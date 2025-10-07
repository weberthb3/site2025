import { X, Banknote, CreditCard, Smartphone, Building2 } from 'lucide-react';
import { useEffect } from 'react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function BookingModal({ isOpen, onClose }: BookingModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBooking = (url: string) => {
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-[#2C2C2C] rounded-lg max-w-xl w-full p-6 border border-[#3C3C3C] shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-2xl font-bold text-white text-center mb-6">
          SELECIONE ONDE DESEJA AGENDAR SEU RITUAL
        </h2>

        <div className="space-y-3 mb-5">
          <button
            onClick={() => handleBooking('https://sites.appbarber.com.br/losmoustachiosviana')}
            className="w-full bg-[#1A1A1A] hover:bg-[#D87B41] border-2 border-[#D87B41] text-white px-6 py-4 rounded-lg font-bold text-base transition-all transform hover:scale-105"
          >
            UNIDADE VIANA DO CASTELO
          </button>

          <button
            onClick={() => handleBooking('https://sites.appbarber.com.br/losmoustachiosi-m2h6')}
            className="w-full bg-[#1A1A1A] hover:bg-[#D87B41] border-2 border-[#D87B41] text-white px-6 py-4 rounded-lg font-bold text-base transition-all transform hover:scale-105"
          >
            UNIDADE INTERMARCHÉ
          </button>
        </div>

        <div className="mt-5 pt-5 border-t border-[#3C3C3C]">
          <h3 className="text-base font-semibold text-white text-center mb-3">
            Métodos de Pagamento Aceitos
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <div className="flex flex-col items-center justify-center bg-[#1A1A1A] border border-[#3C3C3C] hover:border-[#D87B41] rounded-lg p-3 transition-all group">
              <Banknote className="w-6 h-6 text-[#D87B41] mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Dinheiro</span>
            </div>

            <div className="flex flex-col items-center justify-center bg-[#1A1A1A] border border-[#3C3C3C] hover:border-[#D87B41] rounded-lg p-3 transition-all group">
              <CreditCard className="w-6 h-6 text-[#D87B41] mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Cartão</span>
            </div>

            <div className="flex flex-col items-center justify-center bg-[#1A1A1A] border border-[#3C3C3C] hover:border-[#D87B41] rounded-lg p-3 transition-all group">
              <Smartphone className="w-6 h-6 text-[#D87B41] mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">MBWay</span>
            </div>

            <div className="flex flex-col items-center justify-center bg-[#1A1A1A] border border-[#3C3C3C] hover:border-[#D87B41] rounded-lg p-3 transition-all group">
              <Building2 className="w-6 h-6 text-[#D87B41] mb-1.5 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-medium text-gray-300 group-hover:text-white transition-colors">Multibanco</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
