import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Target, Users, ArrowRight, QrCode, X } from 'lucide-react';
import ContactModal from '../components/ContactModal';
import SoldierCard from '../components/SoldierCard';
import { useLocation } from 'react-router-dom';
import { asset } from '../utils/asset';
import { resolveSeason, seasonAssets } from '../utils/season';
import { commander, commanderSpecialtyHome, technician, homeSquads } from '../data/teamRoster';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { search } = useLocation();
  const season = resolveSeason(new Date(), search);
  const { banner } = seasonAssets(season);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7; // Замедляем видео до 70% скорости
    }
  }, []);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Video Background Placeholder */}
        <div className="absolute inset-0 z-0 bg-black">
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-transparent z-10" />
          <video 
            ref={videoRef}
            autoPlay 
            loop 
            muted 
            playsInline
            preload="auto"
            className="w-full h-full object-cover opacity-40"
          >
            <source src={asset('/hero.mp4')} type="video/mp4" />
          </video>
        </div>

        {/* Content */}
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black font-stencil tracking-tighter text-white mb-6 drop-shadow-2xl">
              ЧСК <span className="text-grom-olive">«ГРОМ»</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-4 font-light tracking-wide max-w-2xl mx-auto">
              Непоколебимость во тьме, свет победы впереди
            </p>
            <p className="text-base text-stone-400 mb-10 block">
              Военно-патриотическая страйкбольная команда
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsModalOpen(true)}
                className="bg-grom-olive hover:bg-grom-olive-dark text-white font-bold py-4 px-10 rounded-none uppercase tracking-widest text-lg transition-all shadow-lg hover:shadow-grom-olive/20 border border-grom-olive hover:border-grom-olive-light"
              >
                Вступить в команду
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsQrOpen(true)}
                className="flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-bold py-4 px-8 rounded-none uppercase tracking-widest text-sm transition-all border border-stone-500 hover:border-white"
              >
                <QrCode size={20} />
                QR-код
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 1, duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-stone-400"
        >
          <div className="w-6 h-10 border-2 border-stone-400 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-stone-400 rounded-full animate-scroll"></div>
          </div>
        </motion.div>
      </section>

      <section className="px-4 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-stone-500/40 shadow-2xl shadow-black/50"
        >
          <img
            src={banner}
            alt="Сезонный баннер ЧСК «Гром»"
            className={
              season === 'winter'
                ? 'h-auto w-full origin-center scale-[1.14] object-contain'
                : 'h-auto w-full object-contain'
            }
          />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-24 bg-grom-bg px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold font-stencil mb-6 text-white border-l-4 border-grom-olive pl-4">
                О КОМАНДЕ
              </h2>
              <p className="text-stone-300 text-lg leading-relaxed mb-6">
                ЧСК (Частная страйкбольная команда) «Гром» — это военно-патриотическая группа, которая была создана с целью объединения людей для игр и тренировок на разных локациях и с разными сценариями (сюжетами выполняемых действий).
              </p>
              <p className="text-stone-300 text-lg leading-relaxed mb-3">
                Помимо информации об участии в играх и тренировках, в группе команды размещаются учебные материалы по:
              </p>
              <ul className="text-stone-300 text-lg leading-relaxed mb-6 list-disc pl-6 space-y-1">
                <li>Тактической подготовке;</li>
                <li>Инженерной подготовке;</li>
                <li>Огневой подготовке;</li>
                <li>Тактической медицине;</li>
                <li>Основам ориентирования (Военной топографии);</li>
                <li>Работе со связью;</li>
                <li>Работе и борьбе с БПЛА;</li>
                <li>И др.</li>
              </ul>
              <p className="text-stone-300 text-lg leading-relaxed mb-6">
                С целью применения этих знаний в игровом процессе и, при необходимости, вне действий команды.
              </p>
              <p className="text-stone-300 text-lg leading-relaxed mb-8">
                Для поддержания дисциплины и укрепления сплочённости, бойцы ЧСК «Гром» используют единообразное снаряжение, экипировку (в расцветке «мультикам»), и вооружение (М-серию), а также занимают определённые должности и специальности в команде.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-4 bg-stone-900/50 rounded-lg border border-white/5">
                  <Shield className="w-10 h-10 text-grom-olive-light mb-3" />
                  <h3 className="font-bold text-white mb-1">Честность</h3>
                  <p className="text-xs text-stone-400">Основа страйкбола</p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-stone-900/50 rounded-lg border border-white/5">
                  <Target className="w-10 h-10 text-grom-olive-light mb-3" />
                  <h3 className="font-bold text-white mb-1">Тактика</h3>
                  <p className="text-xs text-stone-400">Грамотные действия</p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-stone-900/50 rounded-lg border border-white/5">
                  <Users className="w-10 h-10 text-grom-olive-light mb-3" />
                  <h3 className="font-bold text-white mb-1">Братство</h3>
                  <p className="text-xs text-stone-400">Единство команды</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border border-white/10">
                <img 
                  src={asset('/about-side.png')} 
                  alt="Снаряжение команды" 
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-grom-olive/20 z-0 rounded-tr-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-stone-900 z-0 rounded-bl-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-24 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="text-4xl font-bold font-stencil text-white mb-3 uppercase tracking-wide">
              Командный состав
            </h2>
            <div className="w-24 h-1 bg-grom-olive mx-auto" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-center mb-14"
          >
            <div className="w-full max-w-xs">
              <SoldierCard {...commander} duty="Командир" specialty={commanderSpecialtyHome} />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 max-w-5xl mx-auto mb-14">
            {homeSquads.map((squad) => (
              <motion.div
                key={squad.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-xl border border-stone-800/80 bg-stone-900/30 p-6 sm:p-8"
              >
                <h3 className="text-2xl font-bold font-stencil text-center text-grom-olive-light mb-8 uppercase tracking-[0.2em]">
                  {squad.title}
                </h3>
                <div className="flex flex-wrap justify-center gap-8">
                  {squad.rows.map(({ duty, member, specialty }) => (
                    <div key={`${member.callsign}-${duty}`} className="w-full max-w-[280px]">
                      <SoldierCard {...member} duty={duty} specialty={specialty} />
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center border-t border-stone-800/80 pt-12"
          >
            <div className="w-full max-w-xs">
              <SoldierCard {...technician} duty="Техник" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stone-900 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-stencil text-white mb-6">
            ГОТОВ ПРОВЕРИТЬ СЕБЯ?
          </h2>
          <p className="text-stone-300 mb-10 text-lg">
            Мы ищем тех, кто готов учиться и работать над собой. Заполни анкету или свяжись с нами.
          </p>
          <button
             onClick={() => setIsModalOpen(true)}
             className="inline-flex items-center space-x-2 bg-stone-100 text-grom-bg font-bold py-3 px-8 rounded hover:bg-stone-200 transition-colors"
          >
            <span>Связаться с командиром</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Contact Modal */}
      <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* QR Code Modal */}
      <AnimatePresence>
        {isQrOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setIsQrOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-stone-900 border border-stone-700 rounded-lg p-8 max-w-sm mx-4 text-center"
            >
              <button
                onClick={() => setIsQrOpen(false)}
                className="absolute top-3 right-3 text-stone-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
              <h3 className="text-xl font-bold font-stencil text-white mb-4">QR-КОД</h3>
              <div className="bg-white rounded-lg p-4 inline-block mb-4">
                <img src={asset('/qr-code.png')} alt="QR-код" className="w-48 h-48 object-contain" />
              </div>
              <p className="text-sm text-stone-400">Отсканируйте для быстрого доступа</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
