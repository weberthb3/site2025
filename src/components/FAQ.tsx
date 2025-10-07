import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Como funciona o Clube de Assinaturas?',
      answer: 'O Clube de Assinaturas oferece planos mensais com cortes ilimitados ou pacotes especiais, garantindo economia e prioridade no agendamento. É a primeira barbearia em Portugal a oferecer este serviço exclusivo.',
    },
    {
      question: 'Preciso agendar horário com antecedência?',
      answer: 'Recomendamos agendar com antecedência para garantir o horário de sua preferência, especialmente aos fins de semana. Membros do clube têm prioridade no agendamento.',
    },
    {
      question: 'Quais formas de pagamento são aceitas?',
      answer: 'Aceitamos todas as formas de pagamento: dinheiro, cartão de débito, cartão de crédito e MB Way. Para assinaturas do clube, oferecemos débito automático mensal.',
    },
    {
      question: 'Posso escolher meu barbeiro preferido?',
      answer: 'Sim! No momento do agendamento, você pode escolher o barbeiro de sua preferência. Todos os nossos profissionais são altamente qualificados e especializados.',
    },
    {
      question: 'Vocês atendem crianças?',
      answer: 'Sim, atendemos clientes de todas as idades com todo cuidado e atenção especial. Temos experiência em cortes infantis e ambiente acolhedor para os pequenos.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-[#2C2C2C]">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          FAQ
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-[#1A1A1A] rounded-lg border border-[#3C3C3C] overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-[#2C2C2C] transition-colors"
              >
                <span className="text-lg font-bold text-white pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[#D87B41] flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
