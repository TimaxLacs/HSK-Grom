import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Github, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-grom-bg border-t border-stone-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold font-stencil tracking-wider text-white">
              ЧСК «ГРОМ»
            </h2>
            <p className="text-stone-400 text-sm max-w-xs">
              Символ команды — звезда и 5 её сторон, обозначающих: верность, решительность, организованность, инициативность и требовательность.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-stone-400 hover:text-grom-olive-light transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-grom-olive-light transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-grom-olive-light transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white font-bold uppercase tracking-wider text-sm">Навигация</h3>
            <ul className="space-y-2">
              <li><Link to="/team" className="text-stone-400 hover:text-grom-olive-light text-sm transition-colors">Команда</Link></li>
              <li><Link to="/join" className="text-stone-400 hover:text-grom-olive-light text-sm transition-colors">Рекрутинг</Link></li>
              <li><Link to="/gallery" className="text-stone-400 hover:text-grom-olive-light text-sm transition-colors">Галерея</Link></li>
              <li><Link to="/charter" className="text-stone-400 hover:text-grom-olive-light text-sm transition-colors">Устав</Link></li>
            </ul>
          </div>

          {/* Contacts & QR */}
          <div className="space-y-4">
            <h3 className="text-white font-bold uppercase tracking-wider text-sm">Контакты</h3>
            <div className="flex flex-col space-y-2 text-sm text-stone-400">
              <span className="flex items-center space-x-2">
                <Mail size={16} className="text-grom-olive-light" />
                <a href="mailto:MaxGorm-77@yandex.ru" className="hover:text-grom-olive-light transition-colors">MaxGorm-77@yandex.ru</a>
              </span>
              <span className="flex items-center space-x-2">
                <Phone size={16} className="text-grom-olive-light" />
                <a href="tel:+79095834567" className="hover:text-grom-olive-light transition-colors">+7 (909) 583-45-67</a>
              </span>
              <span className="flex items-center space-x-2">
                <MapPin size={16} className="text-grom-olive-light" />
                <span>г. Санкт-Петербург</span>
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} ЧСК «Гром». Все права защищены.</p>
          <p></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
