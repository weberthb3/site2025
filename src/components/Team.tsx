import { Instagram } from 'lucide-react';

function Team() {
  const team = [
    {
      name: 'DAVI',
      specialty: 'Especializado em FADE e AFROS',
      unit: 'UNIDADE VIANA',
      image: '/davi2 copy.jpg',
      instagram: 'https://www.instagram.com/dwfade_?igsh=MWYwZW4wMHoyamc5dQ==',
    },
    {
      name: 'VICTOR',
      specialty: 'Especializado em CLÁSSICOS e FADE',
      unit: 'UNIDADE VIANA',
      image: '/Gemini_Generated_Image_z8h78vz8h78vz8h7.png',
      instagram: 'https://www.instagram.com/embaixador_dos_cortes?igsh=ODY4Y2RwYndjZXEw',
    },
    {
      name: 'WEBERTH',
      specialty: 'Especialista em CABELOS LONGOS e FADE',
      unit: 'UNIDADE VIANA',
      image: '/weberth.jpg',
      instagram: 'https://www.instagram.com/weberth.barbeiro?igsh=OWc2bWY1NHJ0bnJy',
    },
    {
      name: 'FELIPE',
      specialty: 'Especialista em FADES e CORTES CLÁSSICOS',
      unit: 'UNIDADE INTERMARCHÉ',
      image: '/lipe.jpg',
      instagram: 'https://www.instagram.com/losmoustachios.intermarche?igsh=MW81dzUzZXNsN2dpbg==',
    },
  ];

  return (
    <section id="team" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
          Conheça Equipe
        </h2>
        <p className="text-xl text-gray-400 text-center mb-16">
          Nossos Mestres da Navalha
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-[#3C3C3C] hover:border-[#D87B41] transition-all transform hover:scale-105"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                <p className="text-gray-400 mb-3">{member.specialty}</p>
                <p className="text-[#D87B41] font-semibold mb-4">{member.unit}</p>
                {member.instagram && (
                  <a
                    href={member.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-[#FD5949] via-[#D6249F] to-[#285AEB] hover:scale-110 transition-transform duration-300 group"
                    aria-label={`Ver perfil do Instagram de ${member.name}`}
                  >
                    <Instagram className="w-5 h-5 text-white" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;
