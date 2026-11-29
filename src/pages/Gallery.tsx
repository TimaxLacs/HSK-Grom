import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from '../components/Lightbox';
import { asset } from '../utils/asset';

const photos = Array.from({ length: 11 }, (_, i) =>
  asset(`/gallery/gallery-new-${String(i + 1).padStart(2, '0')}.png`)
);

const heroPhoto = photos[0];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="bg-grom-bg pb-20">
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/70 z-10" />
        <div className="absolute inset-0 bg-cover bg-center opacity-70 animate-kenburns" style={{backgroundImage: `url(${asset('/page-hero.jpg')})`}} />

        <div className="relative z-20 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-bold font-stencil tracking-wider text-white mb-4 drop-shadow-2xl [text-shadow:0_2px_14px_rgb(0_0_0/0.9)]"
          >
            ГАЛЕРЕЯ
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="w-24 h-1 bg-grom-olive mx-auto"
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-30">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((src, idx) => (
            <motion.div 
              key={src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="aspect-square bg-stone-900 rounded-lg overflow-hidden cursor-pointer group relative"
              onClick={() => setSelectedImage(src)}
            >
              <img 
                src={src} 
                alt={`ЧСК «Гром», фото ${idx + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-white font-bold tracking-widest uppercase text-sm border border-white/50 px-4 py-2">
                  Просмотр
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox 
        isOpen={!!selectedImage} 
        onClose={() => setSelectedImage(null)} 
        imageSrc={selectedImage || ''} 
      />
    </div>
  );
};

export default Gallery;
