
import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Mail, 
  BookOpen, 
  Users, 
  Clock,
  Sparkles,
  GraduationCap,
  Star,
  Quote,
  Target,
  Trophy,
  Zap,
  ShieldCheck,
  CreditCard,
  Crown,
  Heart,
  Lightbulb,
  Compass,
  Rocket,
  Award,
  Globe,
  StarHalf
} from 'lucide-react';

// Brand Logo Component
const Logo = () => (
  <div className="flex items-center justify-center h-10 w-10 md:h-14 md:w-14 rounded-xl bg-brand-blue border-2 border-brand-gold shadow-lg transform hover:rotate-3 transition-transform cursor-pointer overflow-hidden flex-shrink-0">
    <div className="flex flex-col items-center justify-center">
      <span className="text-brand-gold font-bold text-lg md:text-xl leading-none">学</span>
      <span className="text-white text-[6px] md:text-[8px] font-bold tracking-tighter uppercase mt-0.5">XIE NIE</span>
    </div>
  </div>
);

const Navbar = ({ currentView, onNavigate }: { currentView: string, onNavigate: (view: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', view: 'home', href: '#home' },
    { name: 'Tentang Kami', view: 'about', href: '#about' },
    { name: 'Program & Harga', view: 'pricing', href: '#pricing' },
    { name: 'Testimonial', view: 'home', href: '#testimonials' },
    { name: 'Kontak', view: 'home', href: '#contact' },
  ];

  const handleLinkClick = (view: string, href: string) => {
    setIsOpen(false);
    if (view !== currentView) {
      onNavigate(view);
      if (view === 'home' && href.startsWith('#')) {
        setTimeout(() => {
          const element = document.querySelector(href);
          if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
          }
        }, 150);
      }
    } else if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 ${scrolled || currentView !== 'home' ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2 md:gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <Logo />
            <div className="flex flex-col">
              <h1 className={`font-black text-base md:text-xl tracking-tighter leading-none transition-colors ${scrolled || currentView !== 'home' ? 'text-brand-blue' : 'text-white'}`}>
                LEARN WITH <span className="text-brand-gold">XIE NIE</span>
              </h1>
              <p className={`text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${scrolled || currentView !== 'home' ? 'text-slate-500' : 'text-slate-200'}`}>
                Mandarin Specialist
              </p>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleLinkClick(link.view, link.href)}
                className={`text-xs xl:text-sm font-bold uppercase tracking-wider transition-all hover:text-brand-gold relative group py-2 ${scrolled || currentView !== 'home' ? 'text-slate-700' : 'text-white'}`}
              >
                {link.name}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-gold transition-all duration-300 ${currentView === link.view && (link.view !== 'home' || scrolled) ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
              </button>
            ))}
            <a 
              href="https://wa.me/6285778625047?text=Halo%20Xie%20Nie%20Mandarin,%20saya%20ingin%20mendaftar." 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-gold hover:bg-brand-blue text-white px-6 py-2.5 rounded-full font-extrabold text-xs shadow-lg shadow-brand-gold/20 transition-all transform hover:-translate-y-0.5 active:scale-95"
            >
              DAFTAR SEKARANG
            </a>
          </div>

          <button 
            className={`lg:hidden p-2 rounded-xl transition-colors ${scrolled || currentView !== 'home' ? 'text-brand-blue bg-slate-100' : 'text-white bg-white/10 backdrop-blur-md'}`} 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-brand-blue/60 backdrop-blur-sm z-[90] transition-opacity duration-300 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsOpen(false)}></div>
      
      {/* Mobile Menu Content */}
      <div className={`fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-white z-[100] shadow-2xl transition-transform duration-300 transform lg:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10">
            <Logo />
            <button onClick={() => setIsOpen(false)} className="p-2 bg-slate-100 rounded-full text-slate-500">
              <X size={20} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleLinkClick(link.view, link.href)}
                className={`text-left font-black text-xl py-4 px-2 rounded-2xl transition-colors ${currentView === link.view ? 'bg-brand-gold/10 text-brand-gold' : 'text-brand-blue hover:bg-slate-50'}`}
              >
                {link.name}
              </button>
            ))}
          </div>
          <div className="mt-auto pt-6">
            <a 
              href="https://wa.me/6285778625047" 
              className="bg-brand-blue text-white text-center py-5 rounded-2xl font-black text-lg shadow-xl block w-full active:scale-95 transition-transform"
            >
              Daftar Sekarang
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- Home Components ---
const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);
  const slides = [
    {
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2070&auto=format&fit=crop",
      title: "Mandarin Seru Untuk Buah Hati",
      subtitle: "Metode visual & interaktif yang membuat anak-anak jatuh cinta sejak hari pertama."
    },
    {
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2040&auto=format&fit=crop",
      title: "Investasi Masa Depan Global",
      subtitle: "Membekali anak dengan kemampuan bahasa dunia melalui bimbingan intensif."
    },
    {
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2073&auto=format&fit=crop",
      title: "Progres Terukur & Berkualitas",
      subtitle: "Bimbingan guru profesional yang sabar dan berpengalaman mengajar anak."
    }
  ];

  const next = () => setCurrent((current + 1) % slides.length);
  const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

  useEffect(() => {
    const timer = setInterval(next, 7000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div id="home" className="relative h-[90vh] md:h-screen w-full overflow-hidden bg-slate-900">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${index === current ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-105 invisible'}`}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80 z-10" />
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" loading={index === 0 ? "eager" : "lazy"} />
          <div className="absolute inset-0 z-20 flex flex-col justify-center items-center text-center px-4 md:px-6 text-white max-w-5xl mx-auto">
            <div className="mb-4 md:mb-6 inline-flex items-center gap-2 bg-brand-gold/90 px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[10px] md:text-xs font-black tracking-widest uppercase shadow-lg animate-bounce">
              <Sparkles size={14} /> Official Xie Nie Course
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl lg:text-8xl font-black mb-4 md:mb-6 drop-shadow-2xl leading-[1.1] tracking-tight">
              {slide.title}
            </h2>
            <p className="text-sm md:text-xl lg:text-2xl mb-8 md:mb-10 max-w-2xl drop-shadow-lg text-slate-100 font-medium leading-relaxed italic opacity-90 px-4">
              "{slide.subtitle}"
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6 sm:px-0">
              <a href="#pricing" className="bg-brand-gold hover:bg-white hover:text-brand-blue px-8 py-3.5 md:px-10 md:py-4 rounded-full font-black text-sm md:text-lg transition-all shadow-2xl shadow-brand-gold/40 flex items-center justify-center gap-2 active:scale-95">
                Lihat Paket <ChevronRight size={20} />
              </a>
              <a 
                href="https://wa.me/6285778625047" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md border-2 border-white/40 hover:bg-white hover:text-brand-blue px-8 py-3.5 md:px-10 md:py-4 rounded-full font-black text-sm md:text-lg transition-all flex items-center justify-center active:scale-95"
              >
                Konsultasi Gratis
              </a>
            </div>
          </div>
        </div>
      ))}
      
      <button onClick={prev} className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 p-2 md:p-3 rounded-2xl bg-black/20 backdrop-blur-sm hover:bg-brand-gold text-white transition-all hidden sm:block border border-white/20 active:scale-90" aria-label="Previous Slide">
        <ChevronLeft size={24} />
      </button>
      <button onClick={next} className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 p-2 md:p-3 rounded-2xl bg-black/20 backdrop-blur-sm hover:bg-brand-gold text-white transition-all hidden sm:block border border-white/20 active:scale-90" aria-label="Next Slide">
        <ChevronRight size={24} />
      </button>

      <div className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 z-30 flex gap-2 md:gap-3">
        {slides.map((_, i) => (
          <button 
            key={i} 
            className={`h-1.5 transition-all duration-500 rounded-full ${i === current ? 'bg-brand-gold w-10 md:w-16' : 'bg-white/30 w-4 md:w-6 hover:bg-white/50'}`} 
            onClick={() => setCurrent(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Features = () => {
  const features = [
    { icon: <BookOpen />, title: "Kurikulum HSK Kids", desc: "Materi standar internasional yang disederhanakan agar mudah dipahami anak." },
    { icon: <GraduationCap />, title: "Pengajar Ahli", desc: "Laoshi berpengalaman yang memiliki sertifikasi mengajar anak usia dini." },
    { icon: <Clock />, title: "Intensif & Teratur", desc: "Frekuensi ideal untuk memastikan anak tidak lupa dan cepat lancar berbicara." },
    { icon: <Sparkles />, title: "Learning by Playing", desc: "Belajar kosakata lewat game interaktif, lagu, dan seni Mandarin." }
  ];

  return (
    <section id="about-home" className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 md:w-64 md:h-64 bg-slate-50 rounded-full -mr-24 md:-mr-32 -mt-24 md:-mt-32 blur-3xl opacity-50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-brand-gold font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-[10px] md:text-sm mb-3 block">Professional Method</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6 tracking-tight px-4">Kenapa Belajar Bersama Kami?</h2>
          <div className="h-1.5 w-16 md:w-24 bg-brand-gold mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] bg-white border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col items-center text-center">
              <div className="bg-brand-blue text-brand-gold p-4 md:p-5 rounded-2xl mb-6 md:mb-8 group-hover:scale-110 group-hover:bg-brand-gold group-hover:text-white transition-all shadow-lg">
                {React.cloneElement(f.icon as React.ReactElement<any>, { size: 28 })}
              </div>
              <h4 className="text-lg md:text-xl font-black text-slate-800 mb-3 md:mb-4">{f.title}</h4>
              <p className="text-sm md:text-base text-slate-500 leading-relaxed font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Halaman Tentang Kami (Eksplorasi Lebih Dalam) ---
const AboutPage = () => {
  return (
    <div className="pt-16 md:pt-24 min-h-screen">
      {/* Hero Section Tentang Kami */}
      <section className="py-16 md:py-28 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                <Rocket size={14} /> Sejarah & Dedikasi
              </div>
              <h2 className="text-3xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
                Lebih dari Sekadar Kursus, Kami adalah <span className="text-brand-gold italic">Keluarga Belajar</span>.
              </h2>
              <div className="space-y-6 text-slate-600 text-base md:text-lg leading-relaxed font-medium">
                <p>
                  <span className="text-brand-blue font-black underline underline-offset-4 decoration-brand-gold">Learn With Xie Nie</span> lahir di tengah tantangan global tahun 2021. Kami menyadari bahwa di era yang semakin terhubung, penguasaan Bahasa Mandarin bukan lagi sekadar nilai tambah, melainkan kunci utama untuk membuka pintu masa depan di panggung internasional.
                </p>
                <p>
                  Didorong oleh semangat untuk memberikan akses pendidikan Mandarin yang inklusif, intensif, namun tetap menyenangkan, kami mengembangkan metodologi pengajaran yang berfokus pada <span className="text-brand-blue font-black italic">real-world application</span>. Kami ingin murid kami tidak hanya jago menghafal teori di atas kertas, tapi berani untuk bicara dan berinteraksi langsung dengan dunia luar.
                </p>
                <p>
                  Sejarah kami dimulai dari sebuah komunitas belajar kecil yang memiliki keresahan yang sama: sulitnya menemukan mentor Mandarin yang sabar, fleksibel, dan memiliki standar kualitas internasional namun tetap memahami budaya belajar lokal. Kami hadir untuk menutup celah tersebut.
                </p>
                <p>
                  Hingga hari ini, perjalanan kami telah membawa puluhan siswa melampaui batas ekspektasi mereka, meraih sertifikasi HSK, hingga mengamankan posisi di universitas-universitas terkemuka di Tiongkok dan Taiwan. Kesuksesan mereka adalah bukti nyata dari dedikasi kami.
                </p>
              </div>
            </div>
            <div className="relative order-1 lg:order-2 group">
              <div className="absolute inset-0 bg-brand-gold rounded-[3rem] rotate-3 scale-105 opacity-10 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative z-10 grid grid-cols-2 gap-4 md:gap-8">
                <div className="space-y-4 md:space-y-8">
                  <div className="bg-brand-blue p-8 rounded-[2rem] shadow-2xl text-white transform hover:scale-105 transition-all">
                    <Trophy className="text-brand-gold mb-4" size={32} />
                    <h4 className="text-3xl md:text-5xl font-black mb-1">50+</h4>
                    <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Alumni Sukses</p>
                  </div>
                  <div className="bg-white border-2 border-brand-gold/20 p-8 rounded-[2rem] shadow-xl text-slate-800 transform hover:scale-105 transition-all">
                    <Users className="text-brand-blue mb-4" size={32} />
                    <h4 className="text-3xl md:text-5xl font-black mb-1">100%</h4>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Kepuasan Siswa</p>
                  </div>
                </div>
                <div className="pt-8 md:pt-16 space-y-4 md:space-y-8">
                  <div className="bg-brand-gold p-8 rounded-[2rem] shadow-2xl text-brand-blue transform hover:scale-105 transition-all">
                    <ShieldCheck className="mb-4" size={32} />
                    <h4 className="text-3xl md:text-5xl font-black mb-1">3+</h4>
                    <p className="text-brand-blue/60 font-bold uppercase text-[10px] tracking-widest">Tahun Pengalaman</p>
                  </div>
                  <div className="bg-slate-900 p-8 rounded-[2rem] shadow-2xl text-white transform hover:scale-105 transition-all">
                    <Zap className="text-brand-gold mb-4" size={32} />
                    <h4 className="text-3xl md:text-5xl font-black mb-1">24/7</h4>
                    <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest">Support Mentor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filosofi Pengajaran */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-4">
                <div className="h-12 w-12 bg-brand-gold/10 rounded-2xl flex items-center justify-center text-brand-gold"><Globe size={28} /></div>
                <h4 className="text-xl font-black">Wawasan Global</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Kami membekali siswa dengan pemahaman budaya yang mendalam, bukan hanya kosa kata.</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-4 md:mt-12">
                <div className="h-12 w-12 bg-brand-blue/10 rounded-2xl flex items-center justify-center text-brand-blue"><Award size={28} /></div>
                <h4 className="text-xl font-black">Sertifikasi HSK</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Setiap materi yang kami berikan merujuk pada standar HSK internasional yang resmi.</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-4">
                <div className="h-12 w-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-500"><Heart size={28} /></div>
                <h4 className="text-xl font-black">Empati & Sabar</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Kami mengerti bahwa belajar bahasa baru itu sulit; kami membimbing dengan hati.</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-4 md:mt-12">
                <div className="h-12 w-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-500"><StarHalf size={28} /></div>
                <h4 className="text-xl font-black">Progres Nyata</h4>
                <p className="text-slate-500 text-sm leading-relaxed">Feedback berkala memastikan orang tua dan siswa tahu posisi perkembangan mereka.</p>
              </div>
            </div>
            <div>
              <span className="text-brand-gold font-black uppercase tracking-widest text-sm mb-4 block underline decoration-brand-gold/40">Philosophy</span>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Filosofi <span className="text-brand-blue italic">"Smart Speak"</span> Kami</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-6">
                Banyak kursus yang terjebak pada metode lama: menghafal daftar kata yang membosankan. Di Xie Nie, kami percaya pada kekuatan <span className="font-black">Smart Speak</span>—yaitu kemampuan untuk menyusun kalimat bermakna dengan cepat meskipun kosa kata masih terbatas.
              </p>
              <p className="text-slate-600 text-lg leading-relaxed">
                Kami mengutamakan <span className="italic">pinyin</span> dan pelafalan (tone) yang benar di tahap awal, karena fondasi yang kokoh akan menentukan seberapa tinggi Anda bisa melangkah nantinya. Kami tidak mengejar kuantitas bab yang diselesaikan, tapi kualitas pemahaman yang mendalam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Visi & Misi */}
      <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute top-10 right-10 text-[20rem] font-black">志</div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
            <div className="p-10 rounded-[3rem] bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group">
              <div className="bg-brand-gold p-4 rounded-2xl w-fit mb-8 group-hover:rotate-12 transition-transform">
                <Target className="text-brand-blue" size={36} />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-brand-gold uppercase">Visi Kami</h3>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium">
                "Menjadi pusat bimbingan Bahasa Mandarin terdepan di Indonesia yang mampu mencetak generasi kompetitif secara global, memiliki kepercayaan diri tinggi dalam berkomunikasi, dan memiliki fondasi karakter yang kuat serta cinta terhadap budaya belajar."
              </p>
            </div>
            <div className="p-10 rounded-[3rem] bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all group">
              <div className="bg-brand-blue p-4 rounded-2xl w-fit mb-8 group-hover:rotate-12 transition-transform border border-brand-gold/30">
                <Compass className="text-brand-gold" size={36} />
              </div>
              <h3 className="text-3xl font-black mb-6 tracking-tight text-brand-gold uppercase">Misi Kami</h3>
              <ul className="space-y-4 text-slate-300 font-medium">
                <li className="flex gap-4">
                  <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                  <span>Menggunakan metodologi pengajaran yang adaptif dan interaktif sesuai dengan perkembangan zaman dan teknologi pendidikan terbaru.</span>
                </li>
                <li className="flex gap-4">
                  <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                  <span>Menyediakan lingkungan belajar private yang nyaman, aman, dan memotivasi untuk memaksimalkan potensi setiap individu.</span>
                </li>
                <li className="flex gap-4">
                  <CheckCircle2 className="text-brand-gold flex-shrink-0" size={20} />
                  <span>Memberikan pembinaan menyeluruh (holistik) baik dari segi bahasa, etika komunikasi, hingga persiapan karir di kancah internasional.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section Mengapa Harus Private (Tabel yang Diperluas) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 px-4">
            <span className="text-brand-gold font-black uppercase tracking-widest text-sm mb-3 block">Perbandingan Belajar</span>
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Mengapa Anda Harus Memilih <span className="italic">Private Course</span>?</h2>
            <p className="text-slate-500 max-w-3xl mx-auto font-medium text-lg">Banyak yang belajar Mandarin, namun sedikit yang benar-benar bisa berkomunikasi dengan fasih dan berwibawa. Inilah pembedanya.</p>
          </div>
          
          <div className="overflow-x-auto -mx-4 px-4 pb-8">
            <div className="inline-block min-w-[800px] w-full align-middle">
              <div className="rounded-[3rem] border-2 border-slate-100 shadow-3xl overflow-hidden bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-brand-blue text-white">
                      <th className="p-8 font-black uppercase tracking-widest text-sm">Aspek Belajar</th>
                      <th className="p-8 font-black uppercase tracking-widest text-sm">Kursus Konvensional / Mandiri</th>
                      <th className="p-8 font-black uppercase tracking-widest text-sm bg-brand-gold text-brand-blue">Private @ Learn With Xie Nie</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 font-bold text-base">
                    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="p-8 font-black text-slate-400">Interaksi Aktif</td>
                      <td className="p-8">Terbatas; siswa sering merasa minder atau takut bertanya di depan umum.</td>
                      <td className="p-8 bg-brand-gold/5 text-brand-blue">100% Interaktif; bebas bertanya apa pun, kapan pun tanpa rasa malu.</td>
                    </tr>
                    <tr className="border-b border-slate-50 bg-slate-50/20 hover:bg-slate-50 transition-colors">
                      <td className="p-8 font-black text-slate-400">Kurikulum</td>
                      <td className="p-8">Sama untuk semua orang; kaku dan mengandalkan satu buku paket saja.</td>
                      <td className="p-8 bg-brand-gold/5 text-brand-blue italic">Customized; Materi disesuaikan dengan hobi, impian karir, atau target studi khusus Anda.</td>
                    </tr>
                    <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                      <td className="p-8 font-black text-slate-400">Feedback Pelafalan</td>
                      <td className="p-8">Jarang dikoreksi satu-persatu secara detail; risiko besar salah nada (tone).</td>
                      <td className="p-8 bg-brand-gold/5 text-brand-blue font-black underline decoration-brand-gold/40 decoration-4">Koreksi Detail Real-time; setiap nada dan logat dipandu dengan sabar hingga sempurna.</td>
                    </tr>
                    <tr className="border-b border-slate-50 bg-slate-50/20 hover:bg-slate-50 transition-colors">
                      <td className="p-8 font-black text-slate-400">Fleksibilitas</td>
                      <td className="p-8">Satu kali absen berarti materi hangus; jadwal sangat kaku.</td>
                      <td className="p-8 bg-brand-gold/5 text-brand-blue">Reschedule friendly; waktu belajar fleksibel mengikuti ritme kesibukan harian Anda.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Metodologi Belajar Kami */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-[100px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight">Metodologi Pengajaran Unggulan</h2>
            <p className="text-slate-500 font-medium text-lg max-w-2xl mx-auto">Kami menggabungkan teknik psikologi pendidikan modern dengan pendekatan tradisional yang telah terbukti efektif selama ribuan tahun.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                icon: <Lightbulb size={40} />,
                title: "Contextual Learning",
                desc: "Anda tidak hanya menghafal kosa kata mati, tapi belajar bagaimana menggunakannya dalam situasi nyata yang Anda alami sehari-hari (bisnis, travelling, atau akademik)."
              },
              {
                icon: <MessageCircle size={40} />,
                title: "Full Immersion 80/20",
                desc: "Laoshi akan mendorong Anda untuk bicara minimal 80% dari total waktu belajar. Ini adalah cara tercepat membangun 'muscle memory' lidah Anda agar tidak kaku."
              },
              {
                icon: <BookOpen size={40} />,
                title: "Visual-Audio Mapping",
                desc: "Penggunaan media multimedia interaktif yang canggih membuat materi yang tadinya sulit menjadi sangat mudah divisualisasikan dan diingat secara permanen."
              }
            ].map((method, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100 hover:scale-105 transition-all duration-300">
                <div className="bg-brand-blue text-brand-gold p-6 rounded-[2rem] w-fit mb-8 shadow-lg">
                  {method.icon}
                </div>
                <h4 className="text-2xl font-black text-slate-800 mb-6">{method.title}</h4>
                <p className="text-slate-500 leading-relaxed font-medium">{method.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pesan dari Founder / CTA Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="bg-brand-blue text-white p-12 md:p-20 rounded-[4rem] relative shadow-3xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="bg-brand-gold p-6 rounded-full shadow-2xl border-8 border-white">
                <Heart className="text-brand-blue" size={48} />
              </div>
            </div>
            <h3 className="text-2xl md:text-4xl font-black mb-8 leading-tight tracking-tight">
              "Bahasa Mandarin adalah investasi terbaik untuk diri Anda di abad ini. Kami di sini untuk memastikan Anda meraihnya dengan cara yang benar, cepat, dan penuh kegembiraan."
            </h3>
            <p className="text-slate-400 font-bold uppercase tracking-[0.4em] mb-12 text-sm">- Team Learn With Xie Nie -</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://wa.me/6285778625047" 
                className="bg-brand-gold hover:bg-white text-brand-blue px-10 py-5 rounded-full font-black text-xl shadow-2xl transition-all transform hover:-translate-y-1 active:scale-95 w-full sm:w-auto"
              >
                Mulai Belajar Sekarang
              </a>
              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-white font-bold underline underline-offset-8 decoration-brand-gold hover:text-brand-gold transition-colors"
              >
                Kembali ke Atas
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Program & Harga Page ---
const PricingPage = () => {
  const packages = [
    {
      name: "Paket Hemat",
      price: "700.000",
      sessions: "1x / Minggu",
      total: "4 Sesi per Bulan",
      desc: "Cocok untuk pengenalan dasar dan hobi.",
      features: ["Materi Dasar", "Sesi 60 Menit", "E-Modul", "Koreksi Tugas"],
      icon: <Heart size={28} />,
      badge: "START"
    },
    {
      name: "Paket Intensif Pro",
      price: "1.000.000",
      sessions: "3x / Minggu",
      total: "12 Sesi per Bulan",
      desc: "Pilihan terpopuler untuk hasil maksimal.",
      features: ["Persiapan HSK", "Laporan Bulanan", "Koreksi Harian", "Konsultasi 24/7"],
      icon: <Crown size={28} />,
      badge: "MOST POPULAR",
      highlight: true
    },
    {
      name: "Paket Master Elite",
      price: "1.500.000",
      sessions: "4x / Minggu",
      total: "16 Sesi per Bulan",
      desc: "Akselerasi cepat untuk studi/karir.",
      features: ["Custom Target", "Mock Test Gratis", "Sertifikat", "Priority Support"],
      icon: <Zap size={28} />,
      badge: "SPEED"
    }
  ];

  return (
    <div className="pt-16 md:pt-24 min-h-screen bg-slate-50">
      <section className="py-12 md:py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 md:mb-20 px-4">
            <span className="text-brand-gold font-black uppercase tracking-[0.2em] text-[10px] md:text-sm mb-3 block">Premium Courses</span>
            <h2 className="text-3xl md:text-6xl font-black text-slate-900 mb-4 md:mb-6 tracking-tight">Program & Harga</h2>
            <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed">Pilih investasi masa depan yang sesuai dengan kebutuhan Anda.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {packages.map((pkg, i) => (
              <div 
                key={i} 
                className={`flex flex-col rounded-[2.5rem] md:rounded-[3rem] overflow-hidden transition-all duration-300 transform hover:-translate-y-3 ${
                  pkg.highlight 
                    ? 'bg-brand-blue text-white shadow-2xl ring-4 ring-brand-gold relative z-10' 
                    : 'bg-white text-slate-800 shadow-xl border border-slate-100'
                }`}
              >
                <div className={`text-center py-2 text-[8px] md:text-[10px] font-black tracking-widest uppercase ${pkg.highlight ? 'bg-brand-gold text-brand-blue' : 'bg-slate-100 text-slate-500'}`}>
                  {pkg.badge}
                </div>
                
                <div className="p-8 md:p-12 flex-grow">
                  <div className="mb-6 md:mb-8">
                    <div className={`${pkg.highlight ? 'bg-white/10' : 'bg-brand-gold/10'} p-3 md:p-4 rounded-2xl w-fit mb-4 md:mb-6 text-brand-gold`}>
                      {pkg.icon}
                    </div>
                    <h3 className="text-xl md:text-3xl font-black mb-2 tracking-tight">{pkg.name}</h3>
                    <p className={`text-xs md:text-sm font-medium ${pkg.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{pkg.desc}</p>
                  </div>

                  <div className="mb-8 md:mb-10">
                    <div className="flex items-baseline gap-1 md:gap-2 mb-1 md:mb-2">
                      <span className="text-base md:text-xl font-bold">Rp</span>
                      <span className={`text-4xl md:text-6xl font-black tracking-tighter ${pkg.highlight ? 'text-brand-gold' : 'text-slate-900'}`}>{pkg.price}</span>
                    </div>
                    <p className={`text-[10px] md:text-sm font-black uppercase tracking-widest ${pkg.highlight ? 'text-slate-400' : 'text-slate-500'}`}>per bulan</p>
                  </div>

                  <div className="space-y-3 md:space-y-4 mb-8 md:mb-10 border-t pt-6 border-slate-100/10">
                    <div className="flex items-center gap-3">
                      <Clock size={16} className="text-brand-gold" />
                      <span className="text-xs md:text-sm font-bold uppercase">{pkg.sessions}</span>
                    </div>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-3">
                        <CheckCircle2 size={16} className={pkg.highlight ? 'text-brand-gold' : 'text-green-500'} />
                        <span className="text-xs md:text-sm font-bold">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 md:p-12 pt-0 mt-auto">
                  <a 
                    href={`https://wa.me/6285778625047?text=Halo%20Xie%20Nie%20Mandarin,%20saya%20tertarik%20mendaftar%20${pkg.name}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 w-full py-4 md:py-5 rounded-2xl font-black text-sm md:text-lg transition-all active:scale-95 ${
                      pkg.highlight 
                        ? 'bg-brand-gold text-brand-blue hover:bg-white' 
                        : 'bg-brand-blue text-white hover:bg-brand-gold'
                    }`}
                  >
                    DAFTAR SEKARANG
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// --- Homepage Pricing Section (Simplified for Home) ---
const PricingSection = () => {
  return (
    <section id="pricing" className="py-16 md:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-20">
          <span className="text-brand-gold font-black uppercase tracking-[0.2em] text-[10px] md:text-sm mb-3 block">Special Package</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-4 md:mb-6 tracking-tight">Investasi Masa Depan</h2>
          <p className="text-sm md:text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed px-4">Paket paling hemat dengan intensitas belajar tinggi untuk hasil maksimal.</p>
        </div>

        <div className="max-w-lg mx-auto px-4 sm:px-0">
          <div className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-2xl overflow-hidden border-4 border-brand-gold relative group">
            <div className="absolute top-8 md:top-10 -right-10 md:-right-12 bg-red-600 text-white text-[8px] md:text-[10px] font-black uppercase py-2 px-10 md:px-12 rotate-45 shadow-lg">BEST VALUE</div>
            <div className="bg-brand-blue p-8 md:p-12 text-center text-white">
              <h4 className="text-2xl md:text-3xl font-black mb-4 md:mb-6 tracking-tight">Paket Intensif <span className="text-brand-gold italic">Pro</span></h4>
              <div className="flex items-center justify-center gap-1 md:gap-2">
                <span className="text-lg md:text-xl font-bold text-slate-400">Rp</span>
                <span className="text-4xl md:text-7xl font-black text-white tracking-tighter">1.000.000</span>
              </div>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] md:text-xs mt-4">3x Pertemuan / Minggu</p>
            </div>
            <div className="p-8 md:p-12 space-y-4 md:space-y-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-xs md:text-sm font-bold text-slate-700">Total 12 Sesi / Bulan</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" size={20} />
                <span className="text-xs md:text-sm font-bold text-slate-700">Laporan Progres Bulanan</span>
              </div>
              <a 
                href="https://wa.me/6285778625047"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-brand-gold text-white font-black py-4 md:py-5 rounded-2xl transition-all shadow-xl text-sm md:text-xl active:scale-95"
              >
                DAFTAR SEKARANG
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Testimonials Section ---
const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const reviews = [
    { name: "Ibu Shanti", child: "Leo (8 thn)", text: "Anak saya jadi semangat belajar Mandarin. Materinya tidak membosankan karena banyak game-nya!", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" },
    { name: "Pak Wijaya", child: "Alicia (10 thn)", text: "Kelas intensif tapi tetap fun. Paket 1 juta 3x seminggu ini sangat worth it buat perkembangan anak.", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop" }
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-brand-blue text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-brand-gold font-black uppercase tracking-widest text-[10px] md:text-sm mb-3 block">Success Stories</span>
          <h2 className="text-2xl md:text-5xl font-black text-white tracking-tight">Apa Kata Mereka?</h2>
        </div>
        <div className="relative max-w-3xl mx-auto px-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-[2rem] text-center transition-all duration-500">
            <Quote className="text-brand-gold mb-6 mx-auto opacity-50" size={40} />
            <p className="text-base md:text-xl font-medium leading-relaxed mb-8 italic">"{reviews[current].text}"</p>
            <div className="flex flex-col items-center">
              <img src={reviews[current].image} alt={reviews[current].name} className="w-16 h-16 rounded-full border-4 border-brand-gold object-cover mb-4" />
              <h4 className="text-lg font-black">{reviews[current].name}</h4>
              <p className="text-brand-gold text-xs font-bold uppercase">{reviews[current].child}</p>
            </div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, i) => (
              <button key={i} className={`h-1.5 rounded-full transition-all ${i === current ? 'bg-brand-gold w-8' : 'bg-white/20 w-3'}`} onClick={() => setCurrent(i)} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-16 md:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <span className="text-brand-gold font-black uppercase tracking-widest text-[10px] md:text-sm mb-3 block">Get In Touch</span>
          <h2 className="text-2xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight">Mulai Perjalanan Mandarin Sekarang</h2>
          <p className="text-sm md:text-lg text-slate-600 mb-10 font-medium">Konsultasikan kebutuhan belajar anak secara gratis hari ini melalui saluran komunikasi kami.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-slate-50 text-brand-blue p-4 rounded-xl shadow-sm border border-slate-100"><Phone size={24} /></div>
              <div><h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">WhatsApp Official</h4><p className="text-slate-800 font-bold">0857-7862-5047</p></div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-slate-50 text-brand-blue p-4 rounded-xl shadow-sm border border-slate-100"><Mail size={24} /></div>
              <div><h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Support</h4><p className="text-slate-800 font-bold">learn@xieniemandarin.com</p></div>
            </div>
          </div>
        </div>
        <div className="bg-white p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-2xl border border-slate-100">
          <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); window.open('https://wa.me/6285778625047', '_blank'); }}>
            <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-brand-gold/10 outline-none transition-all font-bold text-sm" placeholder="Nama Lengkap Anda" required />
            <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-brand-gold/10 outline-none transition-all font-bold text-sm" placeholder="Nama & Usia Anak" required />
            <textarea rows={3} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:ring-4 focus:ring-brand-gold/10 outline-none transition-all font-bold text-sm" placeholder="Pesan Anda..." required></textarea>
            <button className="w-full bg-brand-blue text-white font-black py-4 md:py-5 rounded-2xl shadow-xl active:scale-95 transition-transform text-sm md:text-lg">KIRIM PESAN</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-brand-blue text-white pt-16 md:pt-24 pb-8 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12 mb-16">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6"><Logo /> <h2 className="text-xl md:text-2xl font-black italic">LEARN WITH <span className="text-brand-gold">XIE NIE</span></h2></div>
          <p className="text-slate-400 text-sm md:text-lg max-w-sm leading-relaxed font-medium">Membangun fondasi masa depan melalui penguasaan Mandarin sejak dini dengan cara yang asyik.</p>
        </div>
        <div>
          <h4 className="text-brand-gold font-black uppercase text-xs mb-6">Navigasi</h4>
          <ul className="space-y-3 text-slate-300 font-bold text-sm">
            <li><button onClick={() => window.location.href='#home'} className="hover:text-white transition-colors">Home</button></li>
            <li><button onClick={() => window.location.href='#pricing'} className="hover:text-white transition-colors">Paket & Harga</button></li>
            <li><a href="https://wa.me/6285778625047" className="hover:text-white transition-colors">Daftar Sekarang</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-brand-gold font-black uppercase text-xs mb-6">Legal</h4>
          <ul className="space-y-3 text-slate-300 font-bold text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-slate-500 text-[10px] md:text-xs font-bold uppercase tracking-widest">
        <p>© 2024 Learn with Xie Nie Mandarin Course. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  const [view, setView] = useState('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [view]);

  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-white overflow-x-hidden">
      <Navbar currentView={view} onNavigate={setView} />
      
      <main className="transition-opacity duration-300">
        {view === 'home' && (
          <>
            <HeroCarousel />
            <Features />
            <PricingSection />
            <Contact />
            <Testimonials />
          </>
        )}
        
        {view === 'about' && <AboutPage />}
        
        {view === 'pricing' && <PricingPage />}
      </main>

      <Footer />
      
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/6285778625047" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[80] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center animate-bounce hover:animate-none"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} fill="white" className="text-[#25D366]" />
      </a>
    </div>
  );
}
