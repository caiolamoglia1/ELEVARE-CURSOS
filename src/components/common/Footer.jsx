import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const Footer = () => {
  const { escola } = useAuth();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-text-secondary border-opacity-20 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sobre */}
          <div>
            <h3 className="text-lg font-bold text-secondary mb-4">
              {escola?.nome || 'Elevare'}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              Plataforma completa de cursos online para capacitação e desenvolvimento profissional.
            </p>
            
            {/* Redes Sociais */}
            <div className="flex space-x-3">
              <a
                href="#"
                className="p-2 bg-background hover:bg-secondary hover:text-primary rounded-lg transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-background hover:bg-secondary hover:text-primary rounded-lg transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-background hover:bg-secondary hover:text-primary rounded-lg transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="p-2 bg-background hover:bg-secondary hover:text-primary rounded-lg transition-colors"
                aria-label="Youtube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/cursos"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Todos os Cursos
                </Link>
              </li>
              <li>
                <Link
                  to="/sobre"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link
                  to="/instrutores"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Nossos Instrutores
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Suporte</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/faq"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/contato"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Contato
                </Link>
              </li>
              <li>
                <Link
                  to="/politica-privacidade"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link
                  to="/termos-uso"
                  className="text-text-secondary hover:text-secondary transition-colors text-sm"
                >
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-text-primary font-semibold mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-text-secondary text-sm">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>contato@elevare.com</span>
              </li>
              <li className="flex items-start space-x-2 text-text-secondary text-sm">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>(11) 98765-4321</span>
              </li>
              <li className="flex items-start space-x-2 text-text-secondary text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>São Paulo, SP - Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-text-secondary border-opacity-20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-text-secondary text-sm">
            © {currentYear} {escola?.nome || 'Elevare'}. Todos os direitos reservados.
          </p>
          
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              to="/validar-certificado"
              className="text-text-secondary hover:text-secondary transition-colors text-sm"
            >
              Validar Certificado
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
