import { Check, Star, Crown } from 'lucide-react';

interface ClubPlansProps {
  onViewAllPlans: () => void;
}

interface Plan {
  key: string;
  name: string;
  price: string;
  period: string;
  checkoutUrl: string;
  badge?: string;
  icon?: 'star' | 'crown';
  features: string[];
}

function ClubPlans({ onViewAllPlans }: ClubPlansProps) {
  const featuredPlans: Plan[] = [
    {
      key: 'club-corte',
      name: 'Club Corte',
      price: '€24,60',
      period: 'por mês',
      checkoutUrl: 'https://buy.stripe.com/aEUg1IdnZ0028Ja9AD',
      badge: 'MAIS VENDIDO',
      icon: 'star',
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
      icon: 'crown',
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
      icon: 'crown',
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
    <section id="club-plans" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-4">
          <p className="text-[#FFC107] text-sm font-semibold tracking-widest mb-4">
            PRIMEIRO CLUBE DE ASSINATURAS EM PORTUGAL
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Planos do Clube Los Moustachios
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto">
            Cortes e barbas ilimitados com economia garantida. Seja membro exclusivo da primeira barbearia com clube de assinaturas em Portugal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredPlans.map((plan) => (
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

              {plan.icon && !plan.badge && (
                <div className="flex justify-center mb-4">
                  {plan.icon === 'crown' ? (
                    <Crown className="w-8 h-8 text-[#FFC107]" />
                  ) : (
                    <Star className="w-8 h-8 text-[#FFC107]" />
                  )}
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

        <div className="text-center">
          <p className="text-sm text-gray-400">
            Pagamento seguro via Stripe • Cancele quando quiser • Sem taxas ocultas
          </p>
        </div>
      </div>
    </section>
  );
}

export default ClubPlans;
