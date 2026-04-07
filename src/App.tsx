import React from 'react';
import { Bell, AtSign, Phone, MapPin, Home, Settings, Briefcase, Info, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from './lib/utils';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-body selection:bg-primary/30">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl flex justify-between items-center px-6 h-16 border-b border-outline/5">
        <div className="flex items-center gap-3">
          <img
            alt="Mytechbro Logo"
            className="h-8 w-auto object-contain"
            src="https://lh3.googleusercontent.com/aida/ADBb0uiTq5HAF28fGVEljifgJPk9Bp7bbPc2oY9SY56KUxjU8wme-_B6YDXZbX0L6-GoQs_LOOPBUoyOLym3Vja1TWMkgnMNg-BozaNWRiUD-IuhqxqJQiIthQiGYTNPRB9ZXBLmS2cdRh_o83bmmAIQKvOTh9rnfGYPy8S5w_6JNvoL-6anVF94ICwzmbCfAXFpvBwoUtde6aBy9XJhjOXMINqN1maFxoW2T9Ya6bB1V_Vfv5D4y7mWOTn3RhqWh6v9EpmrMYvwIfDw"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-on-surface/60 hover:text-primary transition-colors duration-300 active:scale-95">
            <Bell size={24} />
          </button>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="font-headline font-bold text-4xl tracking-tight mb-4 leading-none">Get in touch</h1>
          <p className="font-body text-on-surface-variant/80 text-lg leading-relaxed">
            Have a vision for your next project? Let's build something exceptional together.
          </p>
        </motion.section>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <motion.div 
            whileHover={{ y: -4 }}
            className="glass-panel p-6 rounded-xl ghost-border flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <AtSign size={20} />
              </div>
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60">Email Us</span>
            </div>
            <p className="font-headline font-bold text-lg">hello@mytechbro.com</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -4 }}
            className="glass-panel p-6 rounded-xl ghost-border flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Phone size={20} />
              </div>
              <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60">Call Us</span>
            </div>
            <p className="font-headline font-bold text-lg">+1 (555) 892-0431</p>
          </motion.div>
        </div>

        {/* Inquiry Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-panel p-8 rounded-xl ghost-border mb-12"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 ml-1">Name</label>
              <input 
                className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-on-surface placeholder-on-surface-variant/30 ghost-border transition-all outline-none" 
                placeholder="Your full name" 
                type="text"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 ml-1">Email Address</label>
              <input 
                className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-on-surface placeholder-on-surface-variant/30 ghost-border transition-all outline-none" 
                placeholder="email@example.com" 
                type="email"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 ml-1">Service Interest</label>
              <div className="relative">
                <select className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-on-surface ghost-border transition-all appearance-none outline-none cursor-pointer">
                  <option>Full-Stack Development</option>
                  <option>Cloud Architecture</option>
                  <option>UI/UX Engineering</option>
                  <option>AI Integration</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant/60 pointer-events-none" size={20} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label text-xs uppercase tracking-widest text-on-surface-variant/60 ml-1">Message</label>
              <textarea 
                className="w-full bg-surface-container-lowest border-none rounded-lg p-4 focus:ring-2 focus:ring-primary text-on-surface placeholder-on-surface-variant/30 ghost-border transition-all resize-none outline-none" 
                placeholder="Tell us about your project goals..." 
                rows={4}
              />
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-primary text-on-primary font-headline font-bold py-4 rounded-lg kinetic-glow mt-4 transition-shadow"
              type="submit"
            >
              Send Inquiry
            </motion.button>
          </form>
        </motion.div>

        {/* Map & Address */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="font-headline font-bold text-xl">Our Studio</h2>
              <p className="font-body text-on-surface-variant/60">72 Tech Avenue, Innovation District</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center">
              <MapPin className="text-primary" size={24} />
            </div>
          </div>
          <div className="w-full h-64 rounded-xl overflow-hidden ghost-border relative group">
            <img
              alt="Map location"
              className="w-full h-full object-cover opacity-60 grayscale brightness-50 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV9kyg5RlaGmAhIFSq6XrwhKwFbF0fgEY8Jr_8PY4sXV32TMsZyfAG33PwHIY-zkP2cMPFl9WYXchDqVNcm8HCk7170rbhx2jKE5AJNAwUDQ-O9rfNVc7HafUHfuXmpvVcfA4aiD3vJmvVKgBXOqq-E-J0TLHurWrxK8n94CnBGQqUPKH5F2LYoEkuaxluS3Daup6IczfV2wHEHloui6rwjIjCMigkA_H_1oLuOB_GTqApMwjnQBY5qRQk0wrC-taHeAKmEiurKyQ"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/20 blur-xl rounded-full animate-pulse"></div>
                <MapPin className="text-primary relative z-10 fill-primary" size={40} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full h-20 flex justify-around items-center px-4 pb-4 bg-background/90 backdrop-blur-2xl z-50 rounded-t-xl shadow-[0px_-8px_24px_rgba(0,0,0,0.5)] border-t border-outline/5">
        <NavItem icon={<Home size={24} />} label="Home" />
        <NavItem icon={<Settings size={24} />} label="Services" />
        <NavItem icon={<Briefcase size={24} />} label="Portfolio" />
        <NavItem icon={<Info size={24} />} label="About" active />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <a 
      href="#" 
      className={cn(
        "flex flex-col items-center justify-center gap-1 transition-all active:scale-90 duration-200",
        active ? "text-primary" : "text-on-surface/40 hover:text-primary/70"
      )}
    >
      {icon}
      <span className="font-label text-[10px] uppercase tracking-widest">{label}</span>
    </a>
  );
}
