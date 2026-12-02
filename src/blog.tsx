/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  BookOpen, 
  Globe, 
  ArrowLeft, 
  Sparkles, 
  Moon, 
  Sun, 
  Eye, 
  Share2, 
  Mail, 
  CheckCircle2, 
  MapPin, 
  Compass, 
  Building2, 
  Award,
  Calendar,
  Send,
  MessageCircle,
  Copy
} from 'lucide-react';
import cultureCardImg from './assets/images/culture_card_sample_1796181137443.jpg';

export default function BlogAndPartnershipsPage() {
  const [lang, setLang] = useState<'fa' | 'en' | 'tg'>('fa');
  const [darkMode, setDarkMode] = useState(false);
  const [adhdMode, setAdhdMode] = useState(false);
  const [copied, setCopied] = useState(false);

  // Partnership form state
  const [partnerName, setPartnerName] = useState('');
  const [partnerOrg, setPartnerOrg] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerType, setPartnerType] = useState('Cultural Tourism & Heritage');
  const [partnerMessage, setPartnerMessage] = useState('');
  const [partnerSubmitted, setPartnerSubmitted] = useState(false);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const handleShare = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerEmail.trim() || !partnerMessage.trim()) return;

    const subject = encodeURIComponent(`Farsi-Joon Partnership Inquiry: ${partnerName} (${partnerOrg || 'Independent'})`);
    const body = encodeURIComponent(
      `Name: ${partnerName}\nOrganization: ${partnerOrg || 'Not provided'}\nEmail: ${partnerEmail}\nInquiry Type: ${partnerType}\n\nMessage:\n${partnerMessage}\n\n---\nSubmitted via Farsi-Joon Blog & Partnerships Web Form.`
    );
    window.location.href = `mailto:learnfarsijoon@gmail.com?subject=${subject}&body=${body}`;
    setPartnerSubmitted(true);
  };

  const content = {
    fa: {
      navHome: 'خانه',
      navCulture: 'ابتکار فرهنگی',
      navBlog: 'وبلاگ و مقالات',
      navSupport: 'پشتیبانی',
      backBtn: 'بازگشت به فارسی‌جون',
      badge: 'مجله فرهنگی، مقالات تمدنی و همکاری‌های راهبردی',
      titleMain: 'دیدارگاه اندیشه، ادبیات و توریسم فرهنگی منطقه',
      titleSub: 'A Journal of Culture, Civilization, and Regional Partnerships',
      introDesc: 'در این بخش، مقالات عمیق تمدنی، بازخوانی پیوندهای تاریخی جاده ابریشم، معرفی جاذبه‌های گردشگری فرهنگی ممالک منطقه و فرصت‌های مشارکت و همکاری‌های راهبردی ارائه می‌شود.',
      articlesTitle: 'مقالات و جستارهای تمدنی',
      articlesSub: 'بازخوانی میراث مشترک ادبی و تاریخی',
      partnershipsTitle: 'معرفی جاذبه‌ها و شراکت‌های فرهنگی',
      partnershipsSub: 'حمایت از گردشگری فرهنگی، نهادهای آموزشی و هنرمندان مستقل منطقه',
      sponsorBoxTitle: 'چشم‌انداز درآمدزایی و شراکت‌های مذهبی و فرهنگی پاک',
      sponsorBoxDesc: 'فارسی‌جون همواره در بخش آموزش زبان و درس‌های آفلاین «۱۰۰٪ رایگان و بدون تبلیغات» باقی خواهد ماند. با این حال، برای استمرار و توسعه زیرساخت‌ها، پذیرای شراکت با نهادهای فرهنگی، وزارتخانه‌های گردشگری کشورهای منطقه (ازبکستان، تاجیکستان، قفقاز، پاکستان و...)، ناشران و حامیان هنر و ادب هستیم.',
      formTitle: 'درخواست شراکت، معرفی جاذبه یا درج مقالات',
      formDesc: 'اگر موسسه فرهنگی، ناشر، هنرمند یا فعال گردشگری هستید و تمایل دارید اثر یا جاذبه فرهنگی شما در این بستر معرفی شود، با ما در میان بگذارید.',
      formNameLabel: 'نام و نام خانوادگی',
      formOrgLabel: 'نام سازمان، موسسه یا پروژه',
      formEmailLabel: 'ایمیل تماس',
      formTypeLabel: 'نوع همکاری',
      formMessageLabel: 'شرح پیشنهاد یا مقاله ارسالی',
      formSubmitBtn: 'ارسال درخواست همکاری (ایمیل)'
    },
    en: {
      navHome: 'Home',
      navCulture: 'Cultural Initiative',
      navBlog: 'Blog & Articles',
      navSupport: 'Support',
      backBtn: 'Back to Farsi-Joon',
      badge: 'Cultural Journal, Civilizational Articles & Strategic Partnerships',
      titleMain: 'A Meeting Place for Thought, Literature & Cultural Tourism',
      titleSub: 'دیدارگاه اندیشه، ادبیات و توریسم فرهنگی منطقه',
      introDesc: 'Explore in-depth civilizational articles, historical Silk Road connections, regional cultural tourism highlights, and opportunities for strategic partnerships.',
      articlesTitle: 'Civilizational Essays & Articles',
      articlesSub: 'Revisiting our shared literary and historical heritage',
      partnershipsTitle: 'Cultural Showcases & Regional Partnerships',
      partnershipsSub: 'Supporting cultural tourism, educational institutions, and independent regional artists',
      sponsorBoxTitle: 'Vision for Sustainable & Ethical Partnerships',
      sponsorBoxDesc: 'Farsi-Joon will always remain 100% free and ad-free in its core language-learning and offline lessons. However, to sustain and expand infrastructure, we welcome ethical partnerships with cultural institutions, tourism boards (Uzbekistan, Tajikistan, Caucasus, Pakistan, etc.), publishers, and patrons of arts and literature.',
      formTitle: 'Partnership, Showcase & Article Inquiry',
      formDesc: 'If you represent a cultural institution, publisher, artist, or tourism initiative and wish to feature your heritage or project, please contact us.',
      formNameLabel: 'Full Name',
      formOrgLabel: 'Organization or Project Name',
      formEmailLabel: 'Contact Email',
      formTypeLabel: 'Inquiry Type',
      formMessageLabel: 'Proposal or Article Summary',
      formSubmitBtn: 'Send Partnership Request (Email)'
    },
    tg: {
      navHome: 'Хона',
      navCulture: 'Ташаббуси фарҳангӣ',
      navBlog: 'Блог ва мақолаҳо',
      navSupport: 'Пуштибонӣ',
      backBtn: 'Бозгашт ба Форси-Ҷун',
      badge: 'Маҷаллаи фарҳангӣ ва шарикии роҳбурдӣ',
      titleMain: 'Минбари андеша, адабиёт ва сайёҳии фарҳангӣ',
      titleSub: 'A Journal of Culture, Civilization, and Regional Partnerships',
      introDesc: 'Дар ин бахш мақолаҳои амиқи таърихӣ, робитаҳои Роҳи Абрешим, جاذبه‌های گردشگری ва ҳамкориҳои муштарак пешниҳод мешаванд.',
      articlesTitle: 'Мақолаҳо ва пажӯҳишҳои таърихӣ',
      articlesSub: 'Бозхони мероси муштараки адабӣ',
      partnershipsTitle: 'Муаррифии جاذبه‌ها و ҳамкориҳои фарҳангӣ',
      partnershipsSub: 'Дастгирии сайёҳии фарҳангӣ ва муассисаҳои таълимӣ',
      sponsorBoxTitle: 'Дрнамои ҳамкориҳои поквиҷдононаи фарҳангӣ',
      sponsorBoxDesc: 'Форси-Ҷун дар бахши омӯзиши забон ҳамеша 100% ройгон ва бе таблиғ хоҳад монд. Бо вуҷуди ин, барои рушди зерсохторҳо мо истиқболи шарикони фарҳангӣ ҳастем.',
      formTitle: 'Дархости ҳамкорӣ ва пешниҳоди мақола',
      formDesc: 'Агар шумо созмони фарҳангӣ ё сайёҳӣ ҳастед, бо мо тамос гиред.',
      formNameLabel: 'Ном ва насаб',
      formOrgLabel: 'Номи созмон ё лоиҳа',
      formEmailLabel: 'Почтаи электронӣ',
      formTypeLabel: 'Намуди ҳамкорӣ',
      formMessageLabel: 'Шарҳи пешниҳод',
      formSubmitBtn: 'Ирсоли дархост (Email)'
    }
  };

  const t = content[lang];
  const isRtl = lang === 'fa';

  const sampleArticles = [
    {
      id: '1',
      title: lang === 'fa' ? 'نقش سمرقند و بخارا در بالندگی ادبیات کلاسیک فارسی' : lang === 'tg' ? 'Нақши Самарқанд ва Бухоро дар адабиёти форсӣ' : 'The Role of Samarkand and Bukhara in Classical Persian Literature',
      category: lang === 'fa' ? 'تاریخ و تمدن' : 'History & Civilization',
      readTime: '6 min read',
      date: 'Dec 2026',
      excerpt: lang === 'fa' ? 'بررسی جایگاه بی‌بدیل کانون‌های علمی و فرهنگی آسیای میانه در شکل‌گیری شعر کلاسیک، فلسفه و نجوم دوره اسلامی.' : 'Exploring the unmatched scholarly and cultural centers of Central Asia in shaping classical poetry and philosophy.',
      image: cultureCardImg
    },
    {
      id: '2',
      title: lang === 'fa' ? 'ادبیات فارسی در شبه‌قاره هند؛ از دربار گورکانیان تا حافظه مدرن' : lang === 'tg' ? 'Адабиёти форсӣ дар Ҳинд' : 'Persian Literature in the Indian Subcontinent: From Mughals to Modern Memory',
      category: lang === 'fa' ? 'ادبیات تطبیقی' : 'Comparative Literature',
      readTime: '8 min read',
      date: 'Nov 2026',
      excerpt: lang === 'fa' ? 'چگونه زبان فارسی برای قرن‌ها زبان دیوان‌سالاری، شعر، عرفان و تعامل فرهنگی در شبه‌قاره بود.' : 'How Persian served for centuries as the language of statecraft, poetry, and mystical exchange across the subcontinent.',
      image: cultureCardImg
    },
    {
      id: '3',
      title: lang === 'fa' ? 'حماسه ماناس و اشتراکات اسطوره‌ای در میان اقوام منطقه' : lang === 'tg' ? 'Ҳамасаи Манас' : 'The Epic of Manas and Shared Mythological Roots Across Regional Peoples',
      category: lang === 'fa' ? 'فولکلور و اسطوره' : 'Folklore & Epics',
      readTime: '5 min read',
      date: 'Nov 2026',
      excerpt: lang === 'fa' ? 'نگاهی به ارزش روایت‌های شفاهی و حماسه‌های پهلوانی در قرقیزستان و پیوندهای آن با حافظه جمعی منطقه.' : 'Examining the value of oral epics in Kyrgyzstan and their ties to the collective regional memory.',
      image: cultureCardImg
    }
  ];

  const regionalShowcases = [
    {
      title: lang === 'fa' ? 'گردشگری فرهنگی در مسیر جاده ابریشم (ازبکستان)' : 'Silk Road Cultural Tourism (Uzbekistan)',
      desc: lang === 'fa' ? 'معرفی معماری خیره‌کننده ریستان سمرقند، ارگ بخارا و میراث معماری اسلامی.' : 'Showcasing Registan Square, Bukhara architecture, and Islamic heritage sites.',
      location: 'Samarkand & Bukhara',
      tag: 'Heritage Tourism'
    },
    {
      title: lang === 'fa' ? 'موسیقی عاشیقی و نواهای کهن قفقاز (آذربایجان)' : 'Ashiq Music & Ancient Melodies of the Caucasus (Azerbaijan)',
      desc: lang === 'fa' ? 'پاسداشت موسیقی سنتی عاشیقی ثبت شده در یونسکو و اشعار حکیم نظامی گنجوی.' : 'Honoring UNESCO-recognized Ashiq traditional music and Nizami Ganjavi poetry.',
      location: 'Baku & Ganja',
      tag: 'Music & Arts'
    },
    {
      title: lang === 'fa' ? 'میراث ادبی و صوفیانه بلخ و هرات (افغانستان)' : 'Literary & Sufi Heritage of Balkh & Herat (Afghanistan)',
      desc: lang === 'fa' ? 'بازخوانی اندیشه‌های مولانا جلال‌الدین بلخی و هنرهای مینیاتور مکتب هرات.' : 'Revisiting the philosophical insights of Rumi and Herat school miniature arts.',
      location: 'Balkh & Herat',
      tag: 'Poetry & Mysticism'
    }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-950 text-white' : 'bg-[#faf8f5] text-slate-900'} ${adhdMode ? 'tracking-wide leading-loose' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Top Utility & Accessibility Bar */}
      <div className="bg-[#0F766E] text-white py-2 px-6 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-white/20 rounded-full">Blog & Strategic Partnerships</span>
            <span>learnfarsijoon@gmail.com</span>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Language Switcher */}
            <div className="flex items-center bg-black/20 rounded-full p-0.5">
              <button 
                onClick={() => setLang('fa')} 
                className={`px-3 py-1 rounded-full text-xs transition-colors ${lang === 'fa' ? 'bg-white text-[#0F766E] font-bold' : 'text-white hover:bg-white/10'}`}
              >
                فارسی
              </button>
              <button 
                onClick={() => setLang('tg')} 
                className={`px-3 py-1 rounded-full text-xs transition-colors ${lang === 'tg' ? 'bg-white text-[#0F766E] font-bold' : 'text-white hover:bg-white/10'}`}
              >
                Тоҷикӣ
              </button>
              <button 
                onClick={() => setLang('en')} 
                className={`px-3 py-1 rounded-full text-xs transition-colors ${lang === 'en' ? 'bg-white text-[#0F766E] font-bold' : 'text-white hover:bg-white/10'}`}
              >
                English
              </button>
            </div>

            {/* Accessibility & Dark Mode */}
            <button 
              onClick={() => setAdhdMode(!adhdMode)}
              title="ADHD Calm Reading Mode"
              className={`p-1.5 rounded-full transition-colors ${adhdMode ? 'bg-white text-[#0F766E]' : 'bg-white/10 hover:bg-white/20'}`}
            >
              <Eye className="w-4 h-4" />
            </button>
            <button 
              onClick={toggleDarkMode}
              title="Toggle Dark Mode"
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-amber-900/10 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="culture.html" className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-[#0F766E] transition-colors">
              <ArrowLeft className="w-4 h-4" />
              <span>{t.backBtn}</span>
            </a>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold">
            <a href="index.html" className="text-slate-600 dark:text-slate-400 hover:text-[#0F766E]">{t.navHome}</a>
            <a href="culture.html" className="text-slate-600 dark:text-slate-400 hover:text-[#0F766E]">{t.navCulture}</a>
            <a href="blog.html" className="text-[#0F766E] dark:text-teal-400">{t.navBlog}</a>
            <a href="support.html" className="text-slate-600 dark:text-slate-400 hover:text-[#0F766E]">{t.navSupport}</a>
          </nav>

          <a href="#partner" className="px-5 py-2.5 bg-[#0F766E] hover:bg-[#09484b] text-white rounded-xl text-xs font-bold shadow transition-all">
            شراکت و معرفی
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6 lg:px-12 bg-gradient-to-b from-teal-50/50 to-transparent dark:from-teal-950/20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
            <Sparkles className="w-4 h-4" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {t.titleMain}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t.introDesc}
          </p>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">{t.articlesSub}</div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">{t.articlesTitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sampleArticles.map((art) => (
            <article key={art.id} className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-amber-900/10 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all flex flex-col">
              <div className="h-48 overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 backdrop-blur-md text-white rounded-full text-xs font-bold">
                  {art.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow gap-4 text-left">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span>{art.date}</span>
                  <span>{art.readTime}</span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug">{art.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{art.excerpt}</p>
                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline inline-flex items-center gap-1 cursor-pointer">
                    مطالعه کامل مقاله &larr;
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Strategic Sponsorship & Ethical Monetization Vision Box */}
      <section className="py-16 px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="bg-[#faf8f5] dark:bg-slate-900 border border-amber-900/10 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 rounded-full text-xs font-bold">
            <Award className="w-4 h-4" />
            <span>Sustainable & Ethical Strategy</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {t.sponsorBoxTitle}
          </h3>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {t.sponsorBoxDesc}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <div className="text-lg font-extrabold text-[#0F766E]">100% Free Learning</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Core offline lessons and vocabulary builder remain free forever.</p>
            </div>
            <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <div className="text-lg font-extrabold text-[#0F766E]">Cultural Tourism</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Showcasing regional heritage destinations and tourism boards.</p>
            </div>
            <div className="p-4 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <div className="text-lg font-extrabold text-[#0F766E]">Ethical Sponsorships</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Collaborations with universities, publishers, and cultural trusts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Cultural Showcases & Tourism */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Regional Spotlights</div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">{t.partnershipsTitle}</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.partnershipsSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {regionalShowcases.map((show, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 bg-teal-50 dark:bg-teal-950 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
                  {show.tag}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{show.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{show.desc}</p>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs font-mono text-slate-500">
                <MapPin className="w-4 h-4 text-[#0F766E]" />
                <span>{show.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Music, Poetry & Arts of Regional Nations */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto bg-teal-50/50 dark:bg-slate-900/50 rounded-3xl border border-amber-900/10 dark:border-slate-800 my-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Melodies & Heritage</div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">موسیقی، شعر، آواز و هنر ممالک منطقه</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">نواهای سنتی، شعرخوانی‌های اصیل، موسیقی عاشیقی، شش‌مقام و قوالی؛ زبان مشترک دل‌ها.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-3">
            <div className="text-sm font-bold text-[#0F766E]">موسیقی شش‌مقام (تاجیکستان و ازبکستان)</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">گنجینه‌ای از مقام‌های اصیل صوفیانه و شعر کلاسیک فارسی که روح را جلا می‌دهد.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-3">
            <div className="text-sm font-bold text-[#0F766E]">موسیقی عاشیقی (قفقاز و آذربایجان)</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">نوای ساز عاشیق‌ها و روایت حماسه‌های مردمی و عاشقانه‌های کهن.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-3">
            <div className="text-sm font-bold text-[#0F766E]">قوالی و شعر عرفانی (شبه‌قاره هند و پاکستان)</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">اوج تجلی اشعار فارسی امیرخسرو دهلوی و حافظ در نواهای روحانی قوالی.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-3">
            <div className="text-sm font-bold text-[#0F766E]">موسیقی خراسان و بلخ (افغانستان)</div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">نواهای رباب و دوتار و آوازهای حماسی مولوی‌خوانی در مهد فرهنگ خراسانی.</p>
          </div>
        </div>
      </section>

      {/* Religion, Culture, Language & Human/Spiritual Relations */}
      <section className="py-16 px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="bg-white dark:bg-slate-900 border border-amber-900/10 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6 text-right" dir="rtl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0F766E]/10 dark:bg-teal-950 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
            <span>ارتباطات معنوی و ریشه‌های انسانی</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            دین، مذهب، فرهنگ، زبان و روابط انسانی و معنوی ملل منطقه
          </h3>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            فراتر از مرزهای جغرافیایی و سیاسی، مردمان این حوزه تمدنی با پیوندهای عمیق معنوی، اخلاقی، حکمت‌های صوفیانه (مانند اندیشه‌های مولانا، عطار،سنایی و بیدل دهلوی)، جشن‌های مشترک (مانند نوروز) و ارزش‌های انسانی به هم پیوند خورده‌اند. زبان فارسی در طول تاریخ نه تنها ابزار دیوان‌سالاری، بلکه زبان بیان عشق الهی، اخلاق انسانی، مدارا و همدلی میان ملت‌ها بوده است. فارسی‌جون بازتاب‌دهنده همین روحیه احترام متقابل و انسانی است.
          </p>
        </div>
      </section>

      {/* Common Customs, Traditions, Festivals & Shared Practices */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto bg-amber-50/50 dark:bg-slate-900/50 rounded-3xl border border-amber-900/10 dark:border-slate-800 my-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Traditions & Festivals</div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">آداب و رسوم، اعیاد و سنت‌های مشترک منطقه</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">جشن نوروز، آیین‌های کهن فصلی، اعیاد سنتی و رسوم دیرینه‌ای که پیونددهنده قلب‌های مردمی است.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-4">
            <div className="text-sm font-extrabold text-[#0F766E]">جشن جهانی نوروز و آیین‌های بهاری</div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">بزرگ‌ترین جشن مشترک مردمان منطقه (از ایران و تاجیکستان تا افغانستان و آسیای میانه) در تجلیل از نو شدن طبیعت، صلح و دوستی.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-4">
            <div className="text-sm font-extrabold text-[#0F766E]">سنت‌ها و آیین‌های فصلی و برداشت</div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">جشن‌های شکرگزاری، مهرگان و آیین‌های کهن کشاورزی که بازتاب‌دهنده پیوند عمیق انسان با زمین و زمان است.</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-4">
            <div className="text-sm font-extrabold text-[#0F766E]">اعیاد، دورهمی‌ها و مناسبت‌های خانوادگی</div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">رسوم مهمان‌نوازی، احترام به بزرگان، شب‌نشینی‌ها و قصه‌گویی‌های دور کرسی در میان جوامع مختلف منطقه.</p>
          </div>
        </div>
      </section>

      {/* Regional Photography & Visual Heritage Gallery */}
      <section className="py-16 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Visual Heritage Gallery</div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">گالری عکاسی آثار باستانی، بازارها، لباس‌ها و آداب و رسوم</h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">محل نمایش عکس‌های منتخب عکاسان و هنرمندان مردمی از سراسر منطقه؛ با قابلیت چاپ و نمایشگاه‌های ادواری.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-56 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              <img src={cultureCardImg} alt="Bazaar & Architecture" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 text-white rounded-full text-xs font-bold">سمرقند - ازبکستان</span>
            </div>
            <div className="p-6 space-y-2 text-right" dir="rtl">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">معماری و بازارهای کهن سمرقند</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">ثبت شده توسط عکاسان مردمی منطقه در گالری میراث جاده ابریشم.</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-56 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              <img src={cultureCardImg} alt="Traditional Clothing" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 text-white rounded-full text-xs font-bold">بدخشان - تاجیکستان</span>
            </div>
            <div className="p-6 space-y-2 text-right" dir="rtl">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">لباس‌های محلی و پوشش‌های سنتی</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">نمایش رنگ‌ها، دوخت‌ها و اصالت هنرهای دستی اقوام مختلف.</p>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="h-56 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
              <img src={cultureCardImg} alt="Historical Monument" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              <span className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 text-white rounded-full text-xs font-bold">لاهور - پاکستان</span>
            </div>
            <div className="p-6 space-y-2 text-right" dir="rtl">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">شاهکارهای معماری شبه‌قاره</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">آثار به جا مانده از تعاملات عمیق تاریخی و هنری.</p>
            </div>
          </div>
        </div>
      </section>



      {/* Upcoming Roadmap Teaser: Culinary Heritage & Gastronomy */}
      <section className="py-16 px-6 lg:px-12 max-w-5xl mx-auto">
        <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-[#0F766E]/10 border border-amber-900/20 dark:border-slate-800 rounded-3xl p-8 sm:p-12 shadow-sm space-y-6 text-right" dir="rtl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 text-white rounded-full text-xs font-bold shadow-sm">
            <span>چشم‌انداز آینده (Upcoming Roadmap)</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            طعم‌ها و رایحه‌های جاده ابریشم: غذاها، شیرینی‌ها و شربت‌های سنتی ملل منطقه
          </h3>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            در نقشه راه آینده «فارسی‌جون»، بخش ویژه‌ای برای آشنایی با **غذاهای محلی، شیرینی‌های سنتی، شربت‌ها و دستور پخت‌های اصیل** کشورهای منطقه (از آسیای میانه و قفقاز تا شبه‌قاره و ایران) راه‌اندازی خواهد شد. این بخش دعوتی است به دنیای رنگارنگ طعم‌ها و فرهنگ‌های غذایی مشترک.
          </p>
          <div className="p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md rounded-2xl border border-amber-900/10 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200">
              دعوت به شراکت و اسپانسری: رستوران‌ها، برندهای صنایع غذایی و فعالان حوزه گردشگری غذایی می‌توانند برای پیش‌خرید امتیاز اسپانسری این بخش با ما تماس بگیرند.
            </div>
            <a href="#partner" className="px-5 py-2.5 bg-[#0F766E] hover:bg-[#09484b] text-white rounded-xl text-xs font-bold shadow transition-all shrink-0">
              ارسال درخواست اسپانسری
            </a>
          </div>
        </div>
      </section>

      {/* Partnership & Submission Form */}
      <section id="partner" className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-t border-amber-900/10 dark:border-slate-800">
        <div className="max-w-3xl mx-auto bg-[#faf8f5] dark:bg-slate-950 rounded-3xl p-8 sm:p-12 border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-8 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
              <Building2 className="w-4 h-4" />
              <span>Partnership & Showcase</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.formTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.formDesc}
            </p>
          </div>

          {partnerSubmitted ? (
            <div className="p-6 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-start gap-4 text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div className="font-bold text-base">Partnership Email Draft Opened</div>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                  Your email client has opened with your inquiry addressed to <strong className="font-semibold">learnfarsijoon@gmail.com</strong>. Please click Send to complete your submission.
                </p>
                <button
                  type="button"
                  onClick={() => setPartnerSubmitted(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline pt-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Submit another inquiry</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePartnerSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formNameLabel}</label>
                  <input 
                    type="text" 
                    value={partnerName}
                    onChange={(e) => setPartnerName(e.target.value)}
                    placeholder="Siavash" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formOrgLabel}</label>
                  <input 
                    type="text" 
                    value={partnerOrg}
                    onChange={(e) => setPartnerOrg(e.target.value)}
                    placeholder="Cultural Institute / Tourism Board" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formEmailLabel}</label>
                  <input 
                    type="email" 
                    required
                    value={partnerEmail}
                    onChange={(e) => setPartnerEmail(e.target.value)}
                    placeholder="you@example.com" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formTypeLabel}</label>
                  <select 
                    value={partnerType}
                    onChange={(e) => setPartnerType(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                  >
                    <option>Cultural Tourism & Heritage</option>
                    <option>Publishing & Literature</option>
                    <option>Academic & Educational Partnership</option>
                    <option>Article / Essay Submission</option>
                    <option>Sponsorship & Patronage</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formMessageLabel}</label>
                <textarea 
                  rows={4}
                  required
                  value={partnerMessage}
                  onChange={(e) => setPartnerMessage(e.target.value)}
                  placeholder="Describe your article, cultural project, or partnership proposal..." 
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-white dark:bg-slate-900 text-slate-900 dark:text-white text-sm"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#0F766E] hover:bg-[#09484b] text-white rounded-xl font-extrabold text-sm shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{t.formSubmitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-12 bg-slate-900 text-slate-400 text-xs border-t border-slate-800 space-y-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col gap-1 text-center sm:text-left">
            <span className="font-bold text-white text-sm">Farsi-Joon Cultural Journal & Initiative</span>
            <span>&copy; 2026 Farsi-Joon (com.tavana.farsijoon). All Rights Reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="index.html" className="hover:text-white transition-colors">Home</a>
            <a href="culture.html" className="hover:text-white transition-colors">Cultural Initiative</a>
            <a href="blog.html" className="hover:text-white transition-colors">Blog</a>
            <a href="support.html" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800 text-center text-[11px] text-slate-500 leading-relaxed" dir="rtl">
          کلیه حقوق مادی و معنوی، محتوا، ساختار، برند، ایده‌های ابتکار فرهنگی و معماری وب‌سایت «فارسی‌جون» (Farsi-Joon - com.tavana.farsijoon) محفوظ است. هرگونه کپی‌برداری تجاری، تقلید ساختار یا بهره‌برداری غیرمجاز از ایده و ساختار این اثر پیگرد قانونی دارد.
        </div>
      </footer>

    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BlogAndPartnershipsPage />
  </StrictMode>
);
