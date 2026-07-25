import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PHOTOS = [
  { id: 1, src: '/images/photo1.jpg', alt: 'Beautiful Portrait', caption: 'The most beautiful smile 🌸' },
  { id: 2, src: '/images/photo2.jpg', alt: 'Cute Moment Together', caption: 'Cute moments together 💕' },
  { id: 3, src: '/images/photo3.jpg', alt: 'Night Out Memory', caption: 'Magical nights out 🌙' },
  { id: 4, src: '/images/photo4.jpg', alt: 'Sunny Day Selfie', caption: 'Sunny adventures with you ☀️' },
  { id: 5, src: '/images/photo5.jpg', alt: 'Elegant Portrait', caption: 'Grace & elegance ✨' },
];

const PhotoGallery = () => {
  const [selected, setSelected] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'polaroid'

  const openPhoto = (photo, index) => {
    setSelected(photo);
    setCurrentIndex(index);
  };

  const navigate = (dir) => {
    const nextIndex = (currentIndex + dir + PHOTOS.length) % PHOTOS.length;
    setCurrentIndex(nextIndex);
    setSelected(PHOTOS[nextIndex]);
  };

  return (
    <section className="w-full max-w-5xl mx-auto px-6 py-20 relative z-10">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="text-center mb-6"
      >
        <p className="font-poppins text-sm text-text/40 tracking-widest uppercase mb-3">our world</p>
        <h2 className="text-6xl md:text-7xl font-sacramento text-gradient drop-shadow-sm mb-4">
          Our Memories 📸
        </h2>
        <div className="section-divider mb-4" />
        <p className="text-center text-text/60 font-poppins text-sm max-w-md mx-auto">
          Click any photo to view full screen
        </p>

        {/* View Mode Switcher */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={() => setViewMode('grid')}
            className={`px-5 py-2 rounded-full text-xs font-poppins transition-all ${
              viewMode === 'grid'
                ? 'bg-primary/40 text-text font-semibold shadow-sm border border-primary/40'
                : 'glass text-text/60 hover:text-text'
            }`}
          >
            Grid View 📱
          </button>
          <button
            onClick={() => setViewMode('polaroid')}
            className={`px-5 py-2 rounded-full text-xs font-poppins transition-all ${
              viewMode === 'polaroid'
                ? 'bg-primary/40 text-text font-semibold shadow-sm border border-primary/40'
                : 'glass text-text/60 hover:text-text'
            }`}
          >
            Polaroid View 🖼️
          </button>
        </div>
      </motion.div>

      {/* Grid View - Elegant 2 + 3 Layout */}
      {viewMode === 'grid' ? (
        <div className="space-y-6 mt-10">
          {/* Top Row - 2 Large Featured Photos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHOTOS.slice(0, 2).map((photo, i) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -6 }}
                onClick={() => openPhoto(photo, i)}
                className="rounded-3xl overflow-hidden shadow-xl cursor-pointer group relative h-80 md:h-96 border border-white/70 glass"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Gradient overlay & caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 opacity-90 group-hover:opacity-100 transition-opacity">
                  <p className="text-white font-poppins text-base md:text-lg font-medium drop-shadow-md">
                    {photo.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom Row - 3 Photos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHOTOS.slice(2, 5).map((photo, idx) => {
              const realIndex = idx + 2;
              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, delay: realIndex * 0.1 }}
                  whileHover={{ scale: 1.04, y: -6 }}
                  onClick={() => openPhoto(photo, realIndex)}
                  className="rounded-2xl overflow-hidden shadow-lg cursor-pointer group relative h-64 md:h-72 border border-white/60 glass"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-4 opacity-90 group-hover:opacity-100 transition-opacity">
                    <p className="text-white font-poppins text-sm font-medium drop-shadow-md">
                      {photo.caption}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Polaroid View - 5 Centered Rotated Cards */
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 mt-10">
          {PHOTOS.map((photo, i) => {
            const rotations = [-3, 2, -2, 3, -1];
            return (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, rotate: rotations[i % rotations.length] }}
                whileInView={{ opacity: 1 }}
                whileHover={{ scale: 1.08, rotate: 0, zIndex: 20 }}
                onClick={() => openPhoto(photo, i)}
                className="bg-white p-4 pb-6 rounded-sm shadow-xl cursor-pointer w-64 md:w-72 border border-gray-100 group relative transform transition-all duration-300"
              >
                <div className="w-full h-72 md:h-80 bg-gray-100 rounded-xs overflow-hidden relative">
                  <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" />
                </div>
                <p className="font-sacramento text-2xl md:text-3xl text-center text-text/85 mt-3">
                  {photo.caption}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-text/85 backdrop-blur-md p-4"
            onClick={() => setSelected(null)}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 z-60 glass w-10 h-10 rounded-full flex items-center justify-center text-white text-xl font-bold"
              aria-label="Close lightbox"
            >
              ✕
            </button>

            {/* Navigation buttons */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-4 z-60 glass w-12 h-12 rounded-full flex items-center justify-center text-white text-xl hover:bg-white/20 transition-colors"
              aria-label="Previous photo"
            >
              ←
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-4 z-60 glass w-12 h-12 rounded-full flex items-center justify-center text-white text-xl hover:bg-white/20 transition-colors"
              aria-label="Next photo"
            >
              →
            </button>

            <motion.div
              key={selected.id}
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="rounded-3xl overflow-hidden max-w-md md:max-w-xl w-full shadow-2xl glass border border-white/40 flex flex-col items-center"
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="w-full h-auto max-h-[75vh] object-contain bg-black/40"
              />
              <div className="glass w-full px-6 py-4 flex items-center justify-between">
                <p className="font-poppins text-sm md:text-base text-text font-medium">
                  {selected.caption}
                </p>
                <span className="text-xs text-text/50 font-poppins">
                  {currentIndex + 1} / {PHOTOS.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
