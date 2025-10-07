import { Phone, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

function Location() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mensagem enviada com sucesso!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="location" className="py-24 bg-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
          Localização e Contato
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-[#D87B41] mt-1 flex-shrink-0" />
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Telemóvel</h3>
                <a href="tel:+351933138706" className="text-gray-400 hover:text-[#D87B41] transition-colors text-lg">
                  +351 933 138 706
                </a>
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#3C3C3C]">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-6 h-6 text-[#D87B41] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">UNIDADE VIANA DO CASTELO</h3>
                  <p className="text-gray-400">Rua Grande, 123</p>
                  <p className="text-gray-400">4900-000 Viana do Castelo</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-[#D87B41] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Segunda a Sexta: 9h - 20h</p>
                  <p className="text-gray-400">Sábado: 9h - 18h</p>
                </div>
              </div>
            </div>

            <div className="bg-[#1A1A1A] p-6 rounded-lg border border-[#3C3C3C]">
              <div className="flex items-start gap-4 mb-4">
                <MapPin className="w-6 h-6 text-[#D87B41] mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">UNIDADE INTERMARCHÉ</h3>
                  <p className="text-gray-400">Centro Comercial Intermarché</p>
                  <p className="text-gray-400">4900-000 Viana do Castelo</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-[#D87B41] mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-400">Segunda a Sexta: 10h - 21h</p>
                  <p className="text-gray-400">Sábado: 10h - 19h</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#1A1A1A] rounded-lg overflow-hidden border border-[#3C3C3C] h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2990.274257380938!2d-8.834217684503625!3d41.69329107923886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd2598b3e0b0b0b0b%3A0x0!2sViana%20do%20Castelo!5e0!3m2!1sen!2spt!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>

        <div className="max-w-2xl mx-auto">
          <h3 className="text-3xl font-bold text-white text-center mb-8">
            Envie-nos uma Mensagem
          </h3>
          <form onSubmit={handleSubmit} className="bg-[#1A1A1A] p-8 rounded-lg border border-[#3C3C3C]">
            <div className="mb-6">
              <label htmlFor="name" className="block text-white font-semibold mb-2">
                Nome
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#2C2C2C] border border-[#3C3C3C] rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#D87B41]"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="email" className="block text-white font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#2C2C2C] border border-[#3C3C3C] rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#D87B41]"
                required
              />
            </div>
            <div className="mb-6">
              <label htmlFor="message" className="block text-white font-semibold mb-2">
                Mensagem
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full bg-[#2C2C2C] border border-[#3C3C3C] rounded-md px-4 py-3 text-white focus:outline-none focus:border-[#007BFF] resize-none"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#D87B41] hover:bg-[#FFC107] text-white px-8 py-4 rounded-md font-bold transition-all transform hover:scale-105"
            >
              ENVIAR MENSAGEM
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Location;
