import { X, Check, Star } from 'lucide-react';
import { useEffect } from 'react';

interface ClubModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Plan {
  key: string;
  name: string;
  price: string;
  period: string;
  checkoutUrl: string;
  badge?: string;
  features: string[];
}

function ClubModal({ isOpen, onClose }: ClubModalProps) {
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

  const plans: Plan[] = [
    {
      key: 'club-corte',
      name: 'Club Corte',
      price: '€24,60',
      period: 'por mês',
      checkoutUrl: 'https://buy.stripe.com/aEUg1IdnZ0028Ja9AD',
      badge: 'MAIS VENDIDO',
      features: [
        'Cortes ilimitados',
        'Segunda a Quarta',
        'Agendamento prioritário',
        'Produtos premium',
      ],
    },
    {
      key: 'club-corte-barba',
      name: 'Club Corte e Barba',
      price: '€34,80',
      period: 'por mês',
      checkoutUrl: 'https://buy.stripe.com/cN216O83F3ce5wY28f',
      features: [
        'Cortes ilimitados',
        'Barba ilimitada',
        'Segunda a Quarta',
        'Agendamento prioritário',
      ],
    },
    {
      key: 'club-corte-black',
      name: 'Club Corte Black',
      price: '€33,80',
      period: 'por mês',
      checkoutUrl: 'https://buy.stripe.com/3csbLsbfR5km6B2dQV',
      features: [
        'Cortes ilimitados',
        'Segunda a Sábado',
        'Agendamento prioritário',
        'Produtos premium',
      ],
    },
    {
      key: 'club-corte-barba-black',
      name: 'Club Corte e Barba Black',
      price: '€45,60',
      period: 'por mês',
      checkoutUrl: 'https://buy.stripe.com/aEU3eW0BdaEGbVm8wC',
      features: [
        'Cortes ilimitados',
        'Barba ilimitada',
        'Segunda a Sábado',
        'Experiência completa',
      ],
    },
  ];

  const handleCheckout = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div
        className="absolute inset-0 bg-black/85 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      <div className="relative bg-[#2C2C2C] rounded-lg max-w-7xl w-full p-8 md:p-12 border border-[#3C3C3C] shadow-2xl my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            ESCOLHA SEU PASSE DE BARBEARIA ILIMITADA
          </h2>
          <p className="text-lg text-gray-400">
            Compare os planos e encontre o ideal para o seu estilo.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.key}
              className="relative bg-[#1A1A1A] rounded-lg border-2 border-[#D87B41] p-6 hover:border-[#FFC107] transition-all transform hover:scale-105 flex flex-col"
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-[#D87B41] text-white px-4 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    {plan.badge}
                  </div>
                </div>
              )}

              <div className="text-center mb-6 flex-grow">
                <h3 className="text-xl font-bold text-white mb-4 mt-2">
                  {plan.name}
                </h3>

                <div className="mb-6">
                  <div className="text-4xl font-bold text-[#FFC107] mb-1">
                    {plan.price}
                  </div>
                  <div className="text-sm text-gray-400">{plan.period}</div>
                </div>

                <ul className="space-y-3 text-left mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-300">
                      <Check className="w-5 h-5 text-[#D87B41] flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleCheckout(plan.checkoutUrl)}
                className="w-full bg-[#D87B41] hover:bg-[#FFC107] text-white py-3 rounded-md font-bold transition-all transform hover:scale-105 mt-auto"
              >
                ASSINAR AGORA
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-400">
            Pagamento seguro via Stripe • Cancele quando quiser • Sem taxas ocultas
          </p>
        </div>
      </div>
    </div>
  );
}

export default ClubModal;
