import { useState, useEffect, type FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  MessageSquare,
  Sparkles,
  Heart,
  Flower2,
  Check,
  Info,
} from "lucide-react";

const INSTAGRAM_URL = "https://www.instagram.com/endlessroses._/";
const TIKTOK_URL = "https://www.tiktok.com/@endlessroses._/";
const PHONE_DISPLAY = "214-980-3861";
const SMS_HREF = "sms:+12149803861";
const TEL_HREF = "tel:+12149803861";

const RoseEmblem = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 21v-6" />
    <path d="M12 15c-3.5 0-6-2.5-6-6 0-2.5 1.8-4.5 4-5 .5-1.5 1.8-2 2-2s1.5.5 2 2c2.2.5 4 2.5 4 5 0 3.5-2.5 6-6 6Z" />
    <path d="M9.5 9.5c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.5-1.1 2.5-2.5 2.5" />
    <path d="M12 18.5c-1.8-.5-3-1.5-3.5-2.5" />
    <path d="M12 18.5c1.8-.5 3-1.5 3.5-2.5" />
  </svg>
);

const InstagramIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TikTokIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

type GalleryPhoto = {
  id: string;
  title: string;
  tag: string;
  image: string;
  tall?: boolean;
};

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Shop Flowers", href: "#featured" },
  { label: "Custom Arrangements", href: "#custom" },
  { label: "Gallery", href: "#gallery" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const COLLECTIONS = [
  {
    title: "RED ROSES",
    description: "Romantic red rose arrangements for unforgettable gestures.",
    span: "lg:col-span-5 aspect-[4/5]",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "PINK ROSES",
    description: "Soft, delicate floral creations filled with charm.",
    span: "lg:col-span-7 aspect-[16/11]",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=85",
  },
  {
    title: "LUXURY BOUQUETS",
    description: "Statement arrangements designed to make an impression.",
    span: "lg:col-span-4 aspect-[4/5]",
    image:
      "https://images.unsplash.com/photo-1487530811168-7ff55e77183d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "CUSTOM ARRANGEMENTS",
    description: "Personalized floral creations made around your vision.",
    span: "lg:col-span-4 aspect-[4/5]",
    image:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "ROSE BOXES",
    description: "Beautifully presented floral gifts in elegant boxes.",
    span: "lg:col-span-4 aspect-[4/5]",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1000&q=85",
  },
  {
    title: "SPECIAL OCCASIONS",
    description: "Flowers for celebrations, surprises, and meaningful moments.",
    span: "lg:col-span-12 aspect-[21/9]",
    image:
      "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=1600&q=85",
  },
];

const FEATURED_CREATIONS = [
  {
    name: "The Eternal Red Roses",
    note: "Sample presentation concept",
    description: "Deep crimson blooms styled with sculptural wrapping and ribbon.",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Blush Romance",
    note: "Sample presentation concept",
    description: "Soft blush and dusty rose stems arranged for intimate gifting.",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "The Grand Rose Collection",
    note: "Sample presentation concept",
    description: "Expansive multi-stem floral composition for milestone surprises.",
    image:
      "https://images.unsplash.com/photo-1487530811168-7ff55e77183d?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Timeless Elegance",
    note: "Sample presentation concept",
    description: "Balanced ivory and rose tones finished with boutique presentation.",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=85",
  },
];

const OCCASIONS = [
  {
    title: "Birthdays",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Anniversaries",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Romantic Surprises",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Celebrations",
    image:
      "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Special Gifts",
    image:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Just Because",
    image:
      "https://images.unsplash.com/photo-1487530811168-7ff55e77183d?auto=format&fit=crop&w=800&q=80",
  },
];

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "g1",
    title: "Crimson Rose Bouquet",
    tag: "Red Roses",
    image:
      "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80",
    tall: true,
  },
  {
    id: "g2",
    title: "Soft Petal Study",
    tag: "Close-Up",
    image:
      "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g3",
    title: "Boutique Boxed Blooms",
    tag: "Rose Boxes",
    image:
      "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "g4",
    title: "Sculpted Gift Wrapping",
    tag: "Presentation",
    image:
      "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=900&q=80",
    tall: true,
  },
  {
    id: "g5",
    title: "Grand Floral Statement",
    tag: "Custom Creation",
    image:
      "https://images.unsplash.com/photo-1487530811168-7ff55e77183d?auto=format&fit=crop&w=900&q=80",
    tall: true,
  },
  {
    id: "g6",
    title: "Romantic Gesture Stem",
    tag: "Gift Arrangement",
    image:
      "https://images.unsplash.com/photo-1507290439931-a861b5a38200?auto=format&fit=crop&w=900&q=80",
  },
];

const ORDER_STEPS = [
  {
    num: "01",
    title: "EXPLORE",
    desc: "Discover floral styles and find inspiration for your arrangement.",
  },
  {
    num: "02",
    title: "TEXT US",
    desc: "Contact Endless Roses at 214-980-3861 to discuss your order.",
  },
  {
    num: "03",
    title: "CONFIRM",
    desc: "Discuss your arrangement and confirm the order details and required deposit.",
  },
  {
    num: "04",
    title: "ENJOY",
    desc: "Celebrate your special moment with a beautiful floral creation.",
  },
];

type InquiryForm = {
  fullName: string;
  phone: string;
  occasion: string;
  style: string;
  desiredDate: string;
  details: string;
};

const INITIAL_INQUIRY: InquiryForm = {
  fullName: "",
  phone: "",
  occasion: "Romantic Surprise",
  style: "Red Roses",
  desiredDate: "",
  details: "",
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightbox, setLightbox] = useState<GalleryPhoto | null>(null);
  const [form, setForm] = useState<InquiryForm>(INITIAL_INQUIRY);
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const { scrollY } = useScroll();
  const heroParallax = useTransform(scrollY, [0, 800], [0, 75]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen || lightbox ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, lightbox]);

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Partial<Record<keyof InquiryForm, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your name.";
    if (!form.phone.trim()) next.phone = "Please enter a phone number.";
    if (!form.desiredDate.trim()) next.desiredDate = "Please select a desired date.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-ivory text-charcoal font-sans">
      {/* 3. Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ivory/95 backdrop-blur-md border-b border-rose/30 shadow-sm"
            : "bg-ivory/80 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="w-9 h-9 rounded-full bg-blush flex items-center justify-center text-burgundy border border-rose/40">
              <RoseEmblem className="w-5 h-5" />
            </span>
            <span className="font-serif text-xl sm:text-2xl tracking-[0.18em] font-medium text-burgundy">
              ENDLESS ROSES
            </span>
          </a>

          <nav className="hidden xl:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs uppercase tracking-[0.2em] text-charcoal/85 hover:text-burgundy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Endless Roses on Instagram"
              className="p-2 text-burgundy hover:text-charcoal transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={SMS_HREF}
              className="inline-flex items-center gap-2 bg-burgundy text-white text-xs uppercase tracking-[0.2em] px-5 py-3 rounded-full hover:bg-charcoal transition-colors shadow-sm"
            >
              ORDER NOW
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="xl:hidden p-2 text-burgundy"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-burgundy text-ivory flex flex-col justify-between px-8 py-10"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <RoseEmblem className="w-6 h-6 text-champagne" />
                <span className="font-serif text-2xl tracking-[0.18em]">ENDLESS ROSES</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-champagne hover:text-white"
              >
                <X className="w-7 h-7" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-4xl hover:text-champagne transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-white/15 pt-6 text-sm text-ivory/85">
              <p className="text-xs uppercase tracking-[0.18em] text-champagne">
                50% non-refundable deposit required · Text to order: {PHONE_DISPLAY}
              </p>
              <div className="flex items-center gap-4">
                <a href={SMS_HREF} className="underline">
                  Text to Order
                </a>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  Instagram
                </a>
                <a href={TIKTOK_URL} target="_blank" rel="noopener noreferrer" className="underline">
                  TikTok
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* 4. Hero Section — Split Editorial Composition */}
        <section id="home" className="relative overflow-hidden border-b border-rose/25">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-12 lg:py-20 grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy font-medium">
                DALLAS · MESQUITE, TEXAS
              </p>

              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.02] text-charcoal font-normal">
                Flowers That
                <br />
                Speak Without
                <br />
                <span className="italic text-burgundy">Words.</span>
              </h1>

              <p className="text-base sm:text-lg text-charcoal/80 max-w-lg leading-relaxed">
                Thoughtfully arranged flowers, created to turn meaningful moments into
                unforgettable memories.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 bg-burgundy text-white px-7 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-charcoal transition-colors"
                >
                  EXPLORE OUR FLOWERS
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#custom"
                  className="inline-flex items-center gap-2 border border-burgundy text-burgundy px-7 py-4 text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  CREATE A CUSTOM ARRANGEMENT
                </a>
              </div>

              <div className="pt-6 border-t border-champagne/60 flex flex-wrap items-center justify-between gap-4 text-[11px] uppercase tracking-[0.24em] text-charcoal/70">
                <span>CUSTOM FLOWER ARRANGEMENTS · MADE WITH LOVE</span>
                <a href="#intro" className="inline-flex items-center gap-1.5 hover:text-burgundy">
                  Scroll <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-3 bg-blush rounded-[2rem] -z-10" />
              <motion.div
                style={{ y: heroParallax }}
                className="overflow-hidden rounded-[1.75rem] aspect-[4/5] shadow-2xl shadow-burgundy/10 bg-white"
              >
                <img
                  src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1300&q=85"
                  alt="Luxurious red and blush rose floral arrangement with boutique wrapping"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 5. Brand Introduction */}
        <section id="intro" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-14 items-center">
            <div className="lg:col-span-6 overflow-hidden aspect-[4/5] rounded-2xl bg-blush shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=1200&q=85"
                alt="Editorial pink and cream rose bouquet"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5 text-champagne">
                <RoseEmblem className="w-5 h-5" />
                <span className="text-xs uppercase tracking-[0.28em] text-burgundy">
                  THE ART OF FLOWERS
                </span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal">
                Some Feelings Are Too Beautiful for{" "}
                <span className="italic text-burgundy">Words.</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                At Endless Roses, we believe flowers are more than beautiful arrangements. They
                are expressions of love, thoughtful gestures, and memories made to last. Every
                custom creation is designed to make someone&apos;s moment a little more special.
              </p>
              <a
                href="#about"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-burgundy border-b border-champagne pb-1.5 hover:text-charcoal transition-colors"
              >
                DISCOVER ENDLESS ROSES
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Shop by Collection */}
        <section id="collections" className="py-24 lg:py-32 bg-blush/55 border-y border-rose/25">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.28em] text-burgundy">
                  Suggested Collection Categories
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  Find Your Perfect Bloom.
                </h2>
              </div>
              <p className="text-sm sm:text-base text-charcoal/75 max-w-md">
                Beautiful floral creations for every feeling and occasion.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {COLLECTIONS.map((col) => (
                <a
                  key={col.title}
                  href="#contact"
                  className={`group relative overflow-hidden rounded-2xl bg-charcoal ${col.span}`}
                >
                  <img
                    src={col.image}
                    alt={col.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl tracking-wide">{col.title}</h3>
                    <p className="text-sm text-ivory/85 max-w-md">{col.description}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-champagne pt-1">
                      Explore Collection <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Featured Floral Creations */}
        <section id="featured" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy">
                Sample Presentation Showcase
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                Made to Leave a Lasting Impression.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
              {FEATURED_CREATIONS.map((item) => (
                <article
                  key={item.name}
                  className="group bg-white rounded-2xl border border-rose/30 overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-shadow"
                >
                  <div className="overflow-hidden aspect-[4/5] bg-blush/40">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1 space-y-3">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                      {item.note}
                    </span>
                    <h3 className="font-serif text-2xl text-charcoal">{item.name}</h3>
                    <p className="text-sm text-charcoal/75 leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <div className="pt-3 flex flex-col gap-2">
                      <a
                        href="#contact"
                        className="text-center text-xs uppercase tracking-[0.18em] border border-burgundy/40 text-burgundy py-2.5 rounded-full hover:bg-blush transition-colors"
                      >
                        View Details
                      </a>
                      <a
                        href={SMS_HREF}
                        className="text-center text-xs uppercase tracking-[0.18em] bg-burgundy text-white py-2.5 rounded-full hover:bg-charcoal transition-colors"
                      >
                        Order via Text
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Signature Custom Arrangements */}
        <section id="custom" className="relative py-24 lg:py-32 bg-burgundy text-ivory overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.02] uppercase">
                YOUR VISION.
                <br />
                OUR FLOWERS.
                <br />
                <span className="italic font-light text-champagne">SOMETHING BEAUTIFUL.</span>
              </h2>
              <p className="text-base sm:text-lg text-ivory/85 max-w-lg leading-relaxed">
                Have something special in mind? Let us create a custom floral arrangement designed
                around your style, your occasion, and the feeling you want to share.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-ivory text-burgundy px-8 py-4 text-xs uppercase tracking-[0.22em] font-medium hover:bg-champagne hover:text-charcoal transition-colors"
              >
                CREATE YOUR CUSTOM ARRANGEMENT
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl bg-charcoal">
              <img
                src="https://images.unsplash.com/photo-1487530811168-7ff55e77183d?auto=format&fit=crop&w=1200&q=85"
                alt="Extravagant custom rose arrangement"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 9. Occasions Section */}
        <section className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="text-center max-w-xl mx-auto mb-14 space-y-2">
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy">Moments</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                Every Moment Deserves Flowers.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {OCCASIONS.map((occ) => (
                <a
                  key={occ.title}
                  href="#contact"
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-blush"
                >
                  <img
                    src={occ.image}
                    alt={occ.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-charcoal/35 group-hover:bg-charcoal/50 transition-colors flex items-center justify-center">
                    <span className="font-serif text-3xl text-white tracking-wide">
                      {occ.title}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Why Endless Roses? */}
        <section className="py-20 bg-blush/50 border-y border-rose/25">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Heart,
                num: "01",
                title: "THOUGHTFULLY ARRANGED",
                text: "Every floral creation is designed with care and attention to detail.",
              },
              {
                icon: Sparkles,
                num: "02",
                title: "CUSTOM CREATIONS",
                text: "Floral arrangements inspired by your personal style and vision.",
              },
              {
                icon: Flower2,
                num: "03",
                title: "MADE FOR MEANINGFUL MOMENTS",
                text: "Beautiful flowers that help you express the feelings words cannot always capture.",
              },
            ].map((pillar) => (
              <div key={pillar.num} className="bg-ivory p-8 rounded-2xl border border-rose/30 space-y-4">
                <div className="flex items-center justify-between text-burgundy">
                  <pillar.icon className="w-6 h-6" />
                  <span className="font-serif italic text-2xl text-champagne">{pillar.num}</span>
                </div>
                <h3 className="font-serif text-2xl text-charcoal">{pillar.title}</h3>
                <p className="text-sm text-charcoal/75 leading-relaxed">{pillar.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 11. Visual Gallery — The Endless Roses Experience */}
        <section id="gallery" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <div className="space-y-2">
                <p className="text-xs uppercase tracking-[0.28em] text-burgundy">
                  Visual Journal
                </p>
                <h2 className="font-serif text-4xl sm:text-6xl font-normal">
                  A Little More Beauty, Every Day.
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-burgundy text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                  FOLLOW OUR FLOWER JOURNEY
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-burgundy text-burgundy px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                  SEE OUR FLORAL CREATIONS
                </a>
              </div>
            </div>

            <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
              {GALLERY_PHOTOS.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightbox(photo)}
                  className={`group relative block w-full overflow-hidden rounded-2xl bg-blush ${
                    photo.tall ? "aspect-[4/5]" : "aspect-[4/3]"
                  }`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-charcoal/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5 text-white">
                    <div className="text-left">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-champagne">
                        {photo.tag}
                      </p>
                      <p className="font-serif text-xl">{photo.title}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 12. How to Order */}
        <section className="py-24 bg-blush/60 border-y border-rose/30">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 space-y-14">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy">Ordering Guide</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                Your Flowers Are Just a Message Away.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {ORDER_STEPS.map((step) => (
                <div key={step.num} className="bg-ivory p-7 rounded-2xl border border-rose/30 space-y-3">
                  <span className="font-serif italic text-3xl text-burgundy">{step.num}</span>
                  <h3 className="text-xs uppercase tracking-[0.24em] font-semibold text-charcoal">
                    {step.title}
                  </h3>
                  <p className="text-sm text-charcoal/75 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="bg-ivory border border-burgundy/30 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-start gap-3.5">
                <Info className="w-5 h-5 text-burgundy shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-charcoal font-medium">
                  A 50% non-refundable deposit is required for orders.
                </p>
              </div>
              <a
                href="sms:+12149803861"
                className="inline-flex items-center gap-2 bg-burgundy text-white px-8 py-4 rounded-full text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors shrink-0"
              >
                <MessageSquare className="w-4 h-4" />
                TEXT TO ORDER
              </a>
            </div>
          </div>
        </section>

        {/* 13. About Endless Roses */}
        <section id="about" className="py-24 lg:py-32 bg-ivory">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy">
                OUR LOVE FOR FLOWERS
              </p>
              <h2 className="font-serif text-4xl sm:text-6xl leading-[1.06] font-normal">
                Because Beautiful Moments Deserve{" "}
                <span className="italic text-burgundy">Beautiful Flowers.</span>
              </h2>
              <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
                Endless Roses is a floral business based in the Mesquite and Dallas, Texas area,
                specializing in custom flower arrangements. Our goal is to help people celebrate
                meaningful moments through beautiful floral creations.
              </p>
              <p className="font-serif italic text-2xl text-burgundy border-l-2 border-champagne pl-5">
                Boutique floristry rooted in warmth, romance, and intention.
              </p>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-2xl aspect-[4/5] bg-blush shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85"
                alt="Boutique floral presentation by Endless Roses"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 14. Contact Section */}
        <section id="contact" className="py-24 lg:py-32 bg-ivory border-t border-rose/30">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-burgundy">Direct Contact</p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal">
                Let&apos;s Make Someone&apos;s Day Beautiful.
              </h2>
              <p className="text-base text-charcoal/80 leading-relaxed">
                Whether you&apos;re planning a surprise or looking for a custom floral arrangement,
                we&apos;d love to hear what you have in mind.
              </p>

              <div className="bg-blush/60 border border-rose/35 rounded-2xl p-6 space-y-2 text-sm">
                <p className="font-serif text-2xl text-burgundy">ENDLESS ROSES</p>
                <p>
                  Phone:{" "}
                  <a href={TEL_HREF} className="underline font-medium">
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p>Location: Mesquite / Dallas, Texas</p>
                <p>Ordering method: Text to Order</p>
                <p className="text-xs text-burgundy font-medium pt-2">
                  Policy: A 50% non-refundable deposit is required.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={SMS_HREF}
                  className="inline-flex items-center gap-2 bg-burgundy text-white px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-charcoal transition-colors"
                >
                  TEXT US TO ORDER
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-burgundy text-burgundy px-6 py-3.5 rounded-full text-xs uppercase tracking-[0.2em] hover:bg-blush transition-colors"
                >
                  INSTAGRAM DM
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-rose/35 rounded-2xl p-8 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-blush flex items-center justify-center text-burgundy">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-3xl">Inquiry Draft Ready</h3>
                  <p className="text-sm text-charcoal/80 max-w-md mx-auto leading-relaxed">
                    Frontend demonstration only — this form does not send messages or place an order.
                    To order, text{" "}
                    <a href={SMS_HREF} className="underline text-burgundy font-medium">
                      {PHONE_DISPLAY}
                    </a>{" "}
                    (50% non-refundable deposit required).
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(INITIAL_INQUIRY);
                    }}
                    className="text-xs uppercase tracking-[0.2em] border border-burgundy text-burgundy px-6 py-3 rounded-full"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-rose/25">
                    <span className="text-xs uppercase tracking-[0.2em] text-burgundy font-medium">
                      Optional Custom Inquiry (Frontend Demo)
                    </span>
                    <span className="text-[11px] text-charcoal/65">50% deposit applies</span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      />
                      {errors.fullName && (
                        <p className="text-xs text-burgundy mt-1">{errors.fullName}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      />
                      {errors.phone && (
                        <p className="text-xs text-burgundy mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Event / Occasion
                      </label>
                      <select
                        value={form.occasion}
                        onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                        className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      >
                        <option>Romantic Surprise</option>
                        <option>Birthday</option>
                        <option>Anniversary</option>
                        <option>Celebration</option>
                        <option>Special Gift</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Arrangement Style
                      </label>
                      <select
                        value={form.style}
                        onChange={(e) => setForm({ ...form, style: e.target.value })}
                        className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      >
                        <option>Red Roses</option>
                        <option>Pink Roses</option>
                        <option>Luxury Bouquet</option>
                        <option>Custom Arrangement</option>
                        <option>Rose Box</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                        Desired Date *
                      </label>
                      <input
                        type="date"
                        value={form.desiredDate}
                        onChange={(e) => setForm({ ...form, desiredDate: e.target.value })}
                        className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      />
                      {errors.desiredDate && (
                        <p className="text-xs text-burgundy mt-1">{errors.desiredDate}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-[0.18em] mb-1.5">
                      Additional Details
                    </label>
                    <textarea
                      rows={3}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      className="w-full bg-ivory border border-rose/40 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-burgundy"
                      placeholder="Wrapping preference, ribbon color, or note ideas..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-burgundy text-white px-8 py-3.5 rounded-full text-xs uppercase tracking-[0.22em] hover:bg-charcoal transition-colors"
                  >
                    Preview Inquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* 15. Footer */}
      <footer className="bg-burgundy text-ivory/90 pt-16 pb-10">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <RoseEmblem className="w-5 h-5 text-champagne" />
              <span className="font-serif text-3xl tracking-[0.16em] text-white">
                ENDLESS ROSES
              </span>
            </div>
            <p className="font-serif italic text-champagne text-lg">
              &ldquo;Flowers for every feeling. Beauty for every moment.&rdquo;
            </p>
            <p className="text-sm text-ivory/80">Mesquite / Dallas, Texas</p>
            <a href={TEL_HREF} className="block text-sm text-white hover:text-champagne">
              {PHONE_DISPLAY}
            </a>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne mb-3">Explore</p>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-champagne">Home</a></li>
              <li><a href="#featured" className="hover:text-champagne">Shop Flowers</a></li>
              <li><a href="#collections" className="hover:text-champagne">Collections</a></li>
              <li><a href="#gallery" className="hover:text-champagne">Gallery</a></li>
              <li><a href="#about" className="hover:text-champagne">About</a></li>
              <li><a href="#contact" className="hover:text-champagne">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 text-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne">Follow</p>
            <div className="flex flex-col gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne"
              >
                <InstagramIcon className="w-4 h-4" />
                Instagram
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne"
              >
                <TikTokIcon className="w-4 h-4" />
                TikTok
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 md:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] uppercase tracking-[0.22em] text-ivory/75">
          <p>© 2026 Endless Roses. All Rights Reserved.</p>
          <p className="text-champagne">MADE WITH LOVE, ONE BLOOM AT A TIME.</p>
        </div>
      </footer>

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[70] bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-ivory text-charcoal max-w-3xl w-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[4/3] bg-charcoal">
                <img
                  src={lightbox.image}
                  alt={lightbox.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-burgundy">
                    {lightbox.tag}
                  </p>
                  <h3 className="font-serif text-3xl">{lightbox.title}</h3>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={SMS_HREF}
                    className="bg-burgundy text-white px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.18em]"
                  >
                    Text to Order
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightbox(null)}
                    aria-label="Close lightbox"
                    className="p-2 text-charcoal/70 hover:text-charcoal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}