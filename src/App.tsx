import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Mail, 
  Send, 
  X, 
  ChevronRight, 
  Palette, 
  Layers, 
  Paintbrush, 
  Sparkles, 
  User, 
  MessageSquare,
  CheckCircle2,
  Menu
} from 'lucide-react';

// --- Constants & Types ---

const NAVIGATION = [
  { name: 'Inicio', href: '#inicio' },
  { name: 'Galería', href: '#galeria' },
  { name: 'Comisiones', href: '#comisiones' },
  { name: 'Proceso', href: '#proceso' },
  { name: 'Contacto', href: '#contacto' },
];

const GALLERY_IMAGES = [
  { id: 1, url: 'https://media.discordapp.net/attachments/1372301440579535022/1505631310402682910/the_lovers.jpeg?ex=6a0ca56d&is=6a0b53ed&hm=81cf1bd07baa664e1bb0996bfefe1ee2108444bbbc6d73c8a5a9b9a3065fcb94&=&format=webp&width=441&height=588', title: 'The Lovers', category: 'Love' },
  { id: 2, url: 'https://media.discordapp.net/attachments/1372301440579535022/1505631309379141723/link.jpeg?ex=6a0ca56d&is=6a0b53ed&hm=a0930c3909ee21f9ab92fcb3e7d670875ce233f4414d44a95fbe715f034809ef&=&format=webp&width=449&height=588', title: 'Link', category: 'Zelda' },
  { id: 3, url: 'https://media.discordapp.net/attachments/1372301440579535022/1505631309773672488/seductora.jpeg?ex=6a0ca56d&is=6a0b53ed&hm=2857f829484d329c9bc8cdcd7d3648bc4cfb8f2f9c54b3bd732f14bcd72d09b7&=&format=webp&width=470&height=588', title: 'Betty Boop', category: 'Momi' },
  { id: 4, url: 'https://media.discordapp.net/attachments/859986732823740436/1505943898332332213/BCO.0354a0a1-91e3-4372-b8ba-d7ac99630b0a.png?ex=6a0c770c&is=6a0b258c&hm=6ec6fd8b52b4da5aca6f7e56ec220af95db7dccc061f58f9d97629d85b86a024&=&format=webp&quality=lossless&width=444&height=666', title: 'Datli64', category: 'Eye Close-Up Art' },
  { id: 5, url: 'https://media.discordapp.net/attachments/859986732823740436/1505944861302329528/190c59dc-0972-498c-9bcf-db6a6c66806c.png?ex=6a0c77f2&is=6a0b2672&hm=76883138b8d436c1c06abcb73705fd8579fa720a0bc2118c8357a4cbb61bb93d&=&format=webp&quality=lossless&width=533&height=666', title: 'Your wish is my command', category: 'Romantic fantasy' },
  { id: 6, url: 'https://images-ext-1.discordapp.net/external/E5CI4BmBvV8hV7_5MFv495OP2KXkjN5sfLwP1YmghNM/https/lh3.googleusercontent.com/d/1QSKLVsZ7VvN7rModeGhAWLLm1gUZk_2E?format=webp&width=1074&height=588', title: 'Hiormi Higuruma', category: 'Fallen Angel' },
];

const COMMISSIONS = [
  { type: 'Sketch', price: '$15', detail: 'Boceto limpio a lápiz digital' },
  { type: 'Lineart', price: '$30, 45, 60', detail: 'Líneas definidas y precisas' },
  { type: 'Manga Panel', price: '$130', detail: 'Solo escala de grises' },
  { type: 'Render Completo', price: '$75', detail: 'Ilustración con acabados premium' },
  { type: 'Cute Logos', price: '$30', detail: 'Personaje pequeño y adorable' },
  { type: 'Fondo Extra', price: '+$20', detail: 'Escenario detallado adicional' },
];

const WORKFLOW = [
  { id: '01', title: 'Contacto', desc: 'Puedes comunicarte conmigo y discutir tu idea.' },
  { id: '02', title: 'Boceto', desc: 'Envío una propuesta inicial para aprobación.' },
  { id: '03', title: 'Correcciones', desc: 'Realizamos hasta 3 cambios mayores.' },
  { id: '04', title: 'Pago', desc: 'Solamente Paypal.' },
  { id: '05', title: 'Entrega', desc: 'Archivo en alta resolución (PNG/PDF/PSD).' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-[#050505]/90 backdrop-blur-md border-b border-neon-purple/20 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter glow-purple"
        >
          Datli<span className="text-neon-purple">64</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {NAVIGATION.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium uppercase tracking-widest text-gray-400 hover:text-neon-purple transition-colors"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-gray-400" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0a0a0a] border-b border-neon-purple/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {NAVIGATION.map((item) => (
                <a 
                  key={item.name} 
                  href={item.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-400 hover:text-neon-purple py-2 text-lg uppercase font-display tracking-widest"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ChatBox = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "¡Hola! Soy Datli. ¿En qué tipo de ilustración estás pensando hoy?", sender: 'artist' }
  ]);
  const [input, setInput] = useState('');
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), text: input, sender: 'user' };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });
      
      const data = await res.json();
      if (data.text) {
        setMessages(prev => [...prev, { id: Date.now() + 1, text: data.text, sender: 'artist' }]);
      } else {
        setMessages(prev => [...prev, { id: Date.now() + 1, text: "Uyy, creo que se me cortó el internet, repíteme porfa.", sender: 'artist' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now() + 1, text: "Epa, hubo un problemita técnico, intenta otra vez.", sender: 'artist' }]);
    }
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="w-full max-w-md bg-[#0f0f0f] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
      <div className="bg-[#151515] p-4 border-b border-white/5 flex items-center gap-3">
        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
        <span className="text-sm font-semibold uppercase tracking-widest opacity-70">Datli Online</span>
      </div>

      <div ref={chatContainerRef} className="h-80 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
              msg.sender === 'user' 
                ? 'bg-neon-purple text-white rounded-br-none' 
                : 'bg-[#1a1a1a] text-gray-300 rounded-bl-none'
            }`}>
              {msg.text}
            </div>
          </motion.div>
        ))}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-[#151515] border-top border-white/5 flex gap-2">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe un mensaje..."
          className="flex-1 bg-transparent text-sm text-gray-300 focus:outline-none"
        />
        <button type="submit" className="text-neon-purple hover:scale-110 transition-transform">
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default function App() {
  const [selectedImg, setSelectedImg] = useState<typeof GALLERY_IMAGES[0] | null>(null);
 // Helper detect platform and provide direct Gmail link
  const getGmailLink = () => {
    const email = 'datli.illustrations@gmail.com';
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  
  if (isMobile) {
    return  `mailto:${email}`;
  }
  // Deep link for web Gmail on desktop
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
  };

  return (
    <div className="min-h-screen font-sans selection:bg-neon-purple selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 px-6 overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-4xl w-full text-center z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8 relative inline-block"
          >
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-neon-purple p-2 mx-auto relative group">
              <img 
                src="https://lh3.googleusercontent.com/d/1P-TizNmKgCmRio3t-pGaNABpcs5Sa9uc" 
                alt="Daly64 Avatar" 
                className="w-full h-full rounded-full object-cover transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -inset-1 rounded-full bg-neon-purple opacity-20 blur-lg" />
            </div>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              className="absolute -top-2 -right-2 text-neon-purple"
            >
              <Sparkles size={24} />
            </motion.div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6"
          >
            Datli<span className="text-neon-purple glow-purple">64</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-400 font-light max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Ilustradora & Diseñadora gráfica.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="#galeria" className="px-8 py-4 bg-neon-purple text-white font-semibold rounded-full hover:bg-neon-purple/80 hover:scale-105 transition-all shadow-lg shadow-neon-purple/20">
              Explorar Galería
            </a>
            <a href="#comisiones" className="px-8 py-4 bg-transparent border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 hover:scale-105 transition-all">
              Comisiones
            </a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/20"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-neon-purple" />
        </motion.div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-neon-purple font-semibold mb-4">Portafolio</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold italic">Últimas Obras</h3>
          </div>
          <p className="text-gray-500 max-w-md font-light text-right md:text-left">
            Una colección de mis exploraciones más recientes en color, luz y narrativa visual digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setSelectedImg(img)}
              className="group relative cursor-pointer aspect-square overflow-hidden rounded-2xl bg-[#0a0a0a]"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                <span className="text-xs uppercase tracking-widest text-neon-purple mb-2">{img.category}</span>
                <h4 className="text-xl font-display font-bold text-white">{img.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#050505]/95 backdrop-blur-xl"
            onClick={() => setSelectedImg(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImg.url} alt={selectedImg.title} className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl" />
              <div className="mt-6 flex justify-between items-center text-white">
                <div>
                  <h3 className="text-2xl font-display font-bold">{selectedImg.title}</h3>
                  <span className="text-sm text-gray-500 uppercase tracking-widest">{selectedImg.category}</span>
                </div>
                <button onClick={() => setSelectedImg(null)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                  <X />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Commissions Table Section */}
      <section id="comisiones" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm uppercase tracking-[0.3em] text-neon-purple font-semibold mb-4">Servicios</h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold mb-8">Comisiones Abiertas</h3>
            <p className="text-gray-400 font-light mb-12 max-w-lg leading-relaxed text-lg">
              Ofrezco encargos personalizados adaptados a tus necesidades. Desde bocetos rápidos hasta ilustraciones de alta complejidad.
            </p>

            <div className="grid gap-4">
              {COMMISSIONS.map((item, idx) => (
                <motion.div 
                  key={item.type}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center justify-between p-5 rounded-2xl border border-white/5 hover:border-neon-purple/50 bg-white/2 hover:bg-white/5 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-neon-purple/10 flex items-center justify-center text-neon-purple group-hover:scale-110 transition-transform">
                      {idx === 0 && <Paintbrush size={18} />}
                      {idx === 1 && <Layers size={18} />}
                      {idx === 2 && <Palette size={18} />}
                      {idx === 3 && <Sparkles size={18} />}
                      {idx === 4 && <User size={18} />}
                      {idx === 5 && <CheckCircle2 size={18} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-white group-hover:text-neon-purple transition-colors">{item.type}</h4>
                      <p className="text-xs text-gray-500">{item.detail}</p>
                    </div>
                  </div>
                  <span className="text-xl font-display font-bold text-gray-200">{item.price}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-12 lg:pl-20">
            <motion.div
              initial={{ opacity: 0, rotate: 5 }}
              whileInView={{ opacity: 1, rotate: 0 }}
              viewport={{ once: true }}
              className="relative p-1 bg-gradient-to-br from-neon-purple/40 to-transparent rounded-3xl"
            >
              <ChatBox />
            </motion.div>
            
            <div className="space-y-4 text-center">
              <div className="flex justify-center -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-[#0a0a0a] overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-400 font-light italic">
                +50 clientes satisfechos este año
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="proceso" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-sm uppercase tracking-[0.3em] text-neon-purple font-semibold mb-4">Método</h2>
          <h3 className="text-4xl md:text-6xl font-display font-bold">¿Cómo Trabajo?</h3>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {WORKFLOW.map((step, idx) => (
            <div key={step.id} className="relative group">
              <div className="mb-6">
                <span className="text-5xl font-display font-black text-white/5 group-hover:text-neon-purple/20 transition-colors">
                  {step.id}
                </span>
                <h4 className="text-xl font-bold mt-[-20px] ml-4 text-white uppercase tracking-tighter">
                  {step.title}
                </h4>
              </div>
              <p className="text-gray-500 font-light text-sm leading-relaxed border-l border-white/5 pl-4 group-hover:border-neon-purple/30 transition-all">
                {step.desc}
              </p>
              {idx < WORKFLOW.length - 1 && (
                <div className="hidden md:block absolute top-[10%] right-[-20%] text-white/5">
                  <ChevronRight size={40} />
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

       {/* Contact Section */}
       <section id="contacto" className="py-24 bg-gradient-to-b from-[#0a0a0a] to-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-12 md:p-20 rounded-[3rem] border border-white/5 bg-[#0a0a0a] relative overflow-hidden group"
          >
            {/* Animated accent gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/5 blur-[80px] rounded-full group-hover:bg-neon-purple/10 transition-all duration-700" />
            
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 italic">¿Tienes un proyecto en mente?</h2>
            <p className="text-gray-400 font-light mb-12 text-lg">
              Hablemos y creemos algo extraordinario juntos. Mis DMs están siempre abiertos.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <a 
                href={getGmailLink()} 
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-all w-full sm:w-auto justify-center"
              >
                <Mail size={18} />
                Gmail
              </a>
              <a href="https://www.instagram.com/_datli64/" target="_blank" rel="noreferrer" className="group flex items-center gap-3 px-8 py-4 bg-[#1a1a1a] text-white border border-white/10 font-bold rounded-full hover:scale-105 transition-all w-full sm:w-auto justify-center">
                <Instagram size={18} className="text-pink-500" />
                Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center px-6">
        <div className="text-xl font-display font-bold tracking-tighter mb-4">
          Datli<span className="text-neon-purple">64</span>
        </div>
        <p className="text-gray-600 text-xs uppercase tracking-[0.4em] mb-8">Portafolio  &copy; 2026</p>
        
        <div className="flex justify-center gap-6 text-gray-500">
          <a href="https://linktr.ee/Psylerwerk69" className="hover:text-neon-purple transition-colors"><MessageSquare size={20} /></a>
        </div>
      </footer>
    </div>
  );
}

