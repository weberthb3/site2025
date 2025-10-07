import { Facebook, Instagram, Scissors } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-[#2C2C2C]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-6">
          <div className="flex items-center gap-3">
            <Scissors className="w-8 h-8 text-[#D87B41]" />
            <h2 className="text-2xl font-bold text-white tracking-wider">LOS MOUSTACHIOS</h2>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D87B41] hover:text-white transition-colors"
            >
              <Facebook className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D87B41] hover:text-white transition-colors"
            >
              <Instagram className="w-6 h-6" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <span>|</span>
            <a href="#" className="hover:text-white transition-colors">
              Termos de Uso
            </a>
          </div>

          <p className="text-gray-500 text-sm">
            © 2024 LOS MOUSTACHIOS. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
