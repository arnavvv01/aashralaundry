import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export default function HeroWithVideo() {
  const handleOrder = () => {
    const whatsappMessage = `New Inquiry from Website:%0AName:%0AEmail:%0AMessage:`;
    window.open(`https://wa.me/919531468479?text=${whatsappMessage}`, "_blank");
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center text-center text-white">
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/assets/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/assets/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/50" />
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 px-6"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">Aashra Laundry</h1>
        <p className="text-lg md:text-xl mb-8">Premium Laundry Services — Affordable, Reliable & Fast</p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleOrder}
          className="bg-green-500 px-6 py-3 rounded-lg font-medium shadow-lg"
        >
          Order Now on WhatsApp
        </motion.button>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleOrder}
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg flex items-center justify-center z-50"
      >
        <MessageCircle size={28} />
      </motion.button>
    </section>
  );
}