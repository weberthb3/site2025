import { Scissors, Sparkles, Star } from 'lucide-react';

function Services() {
  const services = [
    {
      icon: Scissors,
      title: 'Corte Masculino',
      description: 'Cortes de precisão adaptados ao seu estilo e personalidade, executados por mestres barbeiros.',
    },
    {
      icon: Scissors,
      title: 'Barba Clássica',
      description: 'Aparar e modelar a barba com técnicas tradicionais, navalha quente e produtos premium.',
    },
    {
      icon: Sparkles,
      title: 'Tratamentos',
      description: 'Tratamentos faciais e capilares exclusivos para o homem moderno que cuida de si.',
    },
    {
      icon: Star,
      title: 'Atendimento 5 Estrelas',
      description: 'Experiência completa com bebidas, ambiente sofisticado e atenção aos detalhes.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Nossos Serviços
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#1A1A1A] p-8 rounded-lg border border-[#3C3C3C] hover:border-[#D87B41] transition-all transform hover:scale-105"
            >
              <service.icon className="w-12 h-12 text-[#D87B41] mb-6" />
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
