/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  Sparkles, 
  ArrowLeft, 
  Globe, 
  BookOpen, 
  Heart, 
  Users, 
  MapPin, 
  Feather, 
  Compass, 
  ShieldCheck, 
  Share2, 
  Mail, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2,
  Send,
  Copy,
  MessageCircle,
  Moon,
  Sun,
  Eye,
  Volume2,
  Calendar,
  Award
} from 'lucide-react';
import cultureBannerImg from './assets/images/culture_initiative_banner_1796181137201.jpg';
import cultureCardImg from './assets/images/culture_card_sample_1796181137443.jpg';

export default function CultureInitiativePage() {
  const [lang, setLang] = useState<'fa' | 'en' | 'tg'>('fa');
  const [darkMode, setDarkMode] = useState(false);
  const [adhdMode, setAdhdMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedMapCity, setSelectedMapCity] = useState('samarkand');

  // Form state
  const [formName, setFormName] = useState('');
  const [formRegion, setFormRegion] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formInterest, setFormInterest] = useState('Literature & Poetry');
  const [formStory, setFormStory] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle('dark', next);
  };

  const handleShare = (platform?: string) => {
    const url = window.location.href;
    const textFa = 'یک ابتکار فرهنگی زیبا برای معرفی داستان‌ها، ادبیات و میراث ملت‌های منطقه؛ پلی میان فرهنگ‌ها و نسل‌ها.';
    const textEn = 'Discover a cultural initiative celebrating stories, heritage, and literary traditions across our regions. A bridge between peoples and generations.';
    const textTg = 'یک ابتکار فرهنگی زیبا برای معرفی داستان‌ها و میراث ملت‌های منطقه.';

    const text = lang === 'en' ? textEn : lang === 'tg' ? textTg : textFa;

    if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text + ' ' + url)}`, '_blank');
      return;
    }
    if (platform === 'telegram') {
      window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
      return;
    }
    if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
      return;
    }
    if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
      return;
    }

    if (navigator.share) {
      navigator.share({ title: 'Farsi-Joon Cultural Initiative', text, url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmail.trim() || !formStory.trim()) return;

    const subject = encodeURIComponent(`Farsi-Joon Cultural Participation: ${formName || 'Contributor'} (${formRegion || 'General'})`);
    const body = encodeURIComponent(
      `Name: ${formName || 'Not provided'}\nRegion/Country: ${formRegion || 'Not provided'}\nEmail: ${formEmail}\nArea of Interest: ${formInterest}\n\nStory / Heritage Contribution:\n${formStory}\n\n---\nSubmitted via Farsi-Joon Cultural Initiative Web Form.`
    );
    window.location.href = `mailto:learnfarsijoon@gmail.com?subject=${subject}&body=${body}`;
    setFormSubmitted(true);
  };

  const mapCities = [
    {
      id: 'samarkand',
      name: 'Samarkand (سمرقند)',
      region: 'Uzbekistan',
      intro: 'A legendary Silk Road crossroads of science, poetry, architecture, and commerce.',
      figures: 'Ulugh Beg, Rudaki (later years), diverse scholarly traditions',
      heritage: 'Registan Square, Bibi-Khanym Mosque, Gur-e-Amir'
    },
    {
      id: 'bukhara',
      name: 'Bukhara (بخارا)',
      region: 'Uzbekistan',
      intro: 'An ancient center of Islamic scholarship, Persian literature, and poetry.',
      figures: 'Avicenna (Ibn Sina), Rudaki, Farabi',
      heritage: 'Po-i-Kalyan complex, Lyabi-Khauz, ancient bazaars'
    },
    {
      id: 'herat',
      name: 'Herat (هرات)',
      region: 'Afghanistan',
      intro: 'The pearl of Khorasan, famed for exquisite miniature painting, mysticism, and Persian literature.',
      figures: 'Jami, Behzad (master painter), Ansari of Herat',
      heritage: 'Herat Citadel, Musalla complex, Kiarash manuscripts'
    },
    {
      id: 'balkh',
      name: 'Balkh (بلخ)',
      region: 'Afghanistan',
      intro: 'Mother of Cities (Umm al-Bilad), birthplace of Rumi and ancient Zoroastrian traditions.',
      figures: 'Rumi (Jalal al-Din Muhammad Balkhi), Daqiqi',
      heritage: 'Shrine of Khwaja Parsa, ancient Bactrian ruins'
    },
    {
      id: 'dushanbe',
      name: 'Dushanbe (دوشنبه)',
      region: 'Tajikistan',
      intro: 'Modern capital preserving the beating heart of Tajik Persian language and classical poetry.',
      figures: 'Sadriddin Aini, Mirzo Tursunzoda, Loik Sherali',
      heritage: 'Rudaki Park, National Museum of Antiquities, Ismoili Somoni monument'
    },
    {
      id: 'lahore',
      name: 'Lahore (لاهور)',
      region: 'Pakistan',
      intro: 'A glorious cultural hub where Persian court literature, poetry, and Mughal architecture flourished.',
      figures: 'Allama Iqbal (wrote extensively in Persian), Dara Shikoh, Waris Shah',
      heritage: 'Lahore Fort, Shalimar Gardens, Badshahi Mosque'
    },
    {
      id: 'tbilisi',
      name: 'Tbilisi (تفلیس)',
      region: 'Georgia',
      intro: 'Historic Caucasian crossroads connecting Persian, Georgian, and Eurasian literary traditions.',
      figures: 'Shota Rustaveli (The Knight in the Panther’s Skin)',
      heritage: 'Narikala Fortress, historic sulfur baths, old town architecture'
    },
    {
      id: 'baku',
      name: 'Baku (باکو)',
      region: 'Azerbaijan',
      intro: 'Caspian cultural capital celebrating Ashiq music, Nizami Ganjavi’s poetry, and rich oral heritage.',
      figures: 'Nizami Ganjavi, Fuzuli, Khagani',
      heritage: 'Icherisheher (Old City), Maiden Tower, Shirvanshahs Palace'
    }
  ];

  const currentCityData = mapCities.find(c => c.id === selectedMapCity) || mapCities[0];

  const heritageCards = [
    {
      id: '1',
      title: 'Shahnameh of Ferdowsi',
      region: 'Iran & Khorasan',
      description: 'The monumental epic preserving the mythology, heroes, and linguistic heritage of the Persian-speaking world.',
      works: 'Ferdowsi · Epic Poetry',
      image: cultureCardImg
    },
    {
      id: '2',
      title: 'Epic of Manas',
      region: 'Kyrgyzstan',
      description: 'One of the longest oral epics in human history, celebrating heroism, freedom, and nomadic heritage.',
      works: 'Manaschi Oral Tradition',
      image: cultureCardImg
    },
    {
      id: '3',
      title: 'Nizami Ganjavi Masterpieces',
      region: 'Azerbaijan & Caucasus',
      description: 'Romantic and philosophical epics including Khosrow and Shirin, and Leyli and Majnun.',
      works: 'Nizami · Khamse',
      image: cultureCardImg
    },
    {
      id: '4',
      title: 'Rumi & Balkhi Mysticism',
      region: 'Afghanistan & Konya',
      description: 'Universal spiritual poetry bridging hearts across languages, borders, and centuries.',
      works: 'Masnavi · Divan-e Shams',
      image: cultureCardImg
    },
    {
      id: '5',
      title: 'Allama Iqbal & Subcontinent Persian',
      region: 'Pakistan & India',
      description: 'Profound philosophical poetry composed in Persian addressing selfhood, unity, and spiritual awakening.',
      works: 'Asrar-e Khudi · Payam-e Mashriq',
      image: cultureCardImg
    },
    {
      id: '6',
      title: 'Epic of David of Sassoun',
      region: 'Armenia',
      description: 'Armenian medieval folk epic celebrating the resilience, courage, and spirit of freedom of its people.',
      works: 'Sasna Tsrer · Oral Folklore',
      image: cultureCardImg
    }
  ];

  const content = {
    fa: {
      navHome: 'خانه',
      navCulture: 'ابتکار فرهنگی',
      navSupport: 'پشتیبانی',
      backBtn: 'بازگشت به فارسی‌جون',
      badge: 'ابتکار میراث فرهنگی و داستان‌سرایی — بخش کامل (۱ و ۲)',
      titleMain: 'یک پل فرهنگی میان ملت‌ها و نسل‌ها',
      titleSub: 'A Cultural Bridge Between Peoples and Generations',
      slogans: [
        'Your Roots. Your Language. Your Story.',
        'Your Story. Your Heritage. Our Shared Future.',
        'Let’s Learn Persian Together!'
      ],
      coreMsgTitle: 'پیام محوری',
      coreMsg1: 'فارسی‌جون فقط یک برنامه آموزش زبان نیست. ما می‌خواهیم بستری برای شناخت متقابل فرهنگ‌ها، معرفی میراث ادبی و تاریخی، حفظ داستان‌های مردمی و ایجاد ارتباط میان نسل‌ها و سرزمین‌ها فراهم کنیم.',
      coreMsg2: 'ما به این باور داریم که هر ملت، هر زبان و هر فرهنگ، گنجینه‌ای ارزشمند از تجربه انسانی را در خود حفظ کرده است. هدف ما یکسان‌کردن فرهنگ‌ها نیست. هدف، شناختن، شنیدن، احترام‌گذاشتن و نزدیک‌ترکردن انسان‌هاست. زبان فارسی می‌تواند یکی از پل‌های ارتباطی این شناخت باشد.',
      fundamentalPrinciple: 'اصل بنیادین',
      principleQuote: '«هیچ ملتی مهمان فرهنگ ملت دیگر نیست؛ همه میزبان این خانه فرهنگی‌اند.»',
      scopeTitle: 'مخاطبان و گستره جغرافیایی',
      scopeSub: 'احترام به استقلال هویت هر جامعه و پیوندهای تاریخی، زبانی و تمدنی',
      regions: [
        { name: 'ایران و جهان فارسی‌زبان', desc: 'ایران، تاجیکستان و افغانستان دارای ریشه‌های عمیق تاریخی، ادبی و زبانی در زبان فارسی هستند.' },
        { name: 'آسیای میانه', desc: 'ازبکستان، قرقیزستان، قزاقستان و ترکمنستان؛ مراکز تاریخی دانش، شعر، تجارت سمرقند و بخارا و سنت‌های حماسی.' },
        { name: 'قفقاز', desc: 'آذربایجان، ارمنستان، گرجستان و نخجوان؛ موزاییکی غنی از سنت‌های کهن، روایت‌های حماسی و موسیقی عاشیقی.' },
        { name: 'شبه‌قاره هند', desc: 'پاکستان، هند، مناطق اردو‌زبان، پنجاب و سریلانکا؛ قرن‌ها تعامل گسترده ادبی و اداری و حضور دیرینه زبان فارسی.' },
        { name: 'سایر حوزه‌های فرهنگی', desc: 'کردستان، ترکیه و جوامع مرتبط با میراث تاریخی و فرهنگی این حوزه.' }
      ],
      statementTitle: 'داستان سرزمین شما، میراثی برای نسل‌های آینده',
      statementSub: 'Your Story, Your Heritage, A Legacy for Future Generations',
      statementText: [
        'هر سرزمین داستانی برای گفتن دارد.',
        'در کوهستان‌های قرقیزستان، حماسه‌های پهلوانی نسل به نسل روایت شده‌اند. در سمرقند و بخارا، قرن‌ها دانش، شعر، هنر و تجارت شکوفا بوده است. در بلخ و هرات، اندیشه و ادبیات در شکل‌گیری میراث بزرگ فارسی نقش داشته‌اند.',
        'در هند، پاکستان، افغانستان، قفقاز و سرزمین‌های پیرامونی، داستان‌ها، افسانه‌ها، حماسه‌ها، موسیقی‌ها و سنت‌های شفاهی ارزشمندی وجود دارد که هرکدام بخشی از حافظه تاریخی و فرهنگی بشر هستند.',
        'از شاهنامه فردوسی تا حماسه ماناس، از دده قورقود تا داوید ساسونی، از مم و زین تا هیر و رانجها، هر روایت پنجره‌ای به جهان فکری و احساسی مردمانی است که این میراث را حفظ کرده‌اند.',
        'ما در فارسی‌جون معتقدیم که این گنجینه‌ها نباید در مرزهای جغرافیایی یا فاصله نسل‌ها محصور بمانند. ما می‌خواهیم این داستان‌ها شنیده شوند، شناخته شوند و به نسل‌های آینده منتقل شوند.',
        'این دعوت فقط برای کسانی نیست که قصد یادگیری زبان فارسی دارند. اگر شما یک نویسنده، شاعر، پژوهشگر، آموزگار، هنرمند، قصه‌گو، دانشجو یا صرفاً علاقه‌مند به فرهنگ سرزمین خود هستید، جای شما در این گفت‌وگوی فرهنگی محفوظ است.',
        'حتی اگر فارسی نمی‌دانید، حتی اگر قصد یادگیری فارسی ندارید، می‌توانید همراه این حرکت باشید. می‌توانید این صفحه را با دوستان، خانواده، همکاران، استادان، دانشجویان و علاقه‌مندان فرهنگ به اشتراک بگذارید.',
        'می‌توانید داستان سرزمین خود را معرفی کنید. می‌توانید درباره یک شاعر، یک قهرمان، یک افسانه یا یک سنت فرهنگی بنویسید. یا حتی فقط این پیام را به دیگران برسانید که فرهنگ و میراث هر سرزمین شایسته دیده‌شدن و احترام است.',
        'ما ادعا نمی‌کنیم که همه داستان‌های شما را می‌دانیم. آمده‌ایم تا آن‌ها را از زبان خود شما بشنویم.',
        'بیایید در کنار یکدیگر پلی فرهنگی میان ملت‌ها و نسل‌ها بسازیم.'
      ],
      subcontinentTitle: 'زبان فارسی و شبه‌قاره هند',
      subcontinentText: [
        'زبان فارسی برای قرن‌ها در بخش‌هایی از شبه‌قاره هند جایگاه مهمی در ادبیات، فرهنگ درباری، تاریخ‌نگاری و دیوان‌سالاری داشت.',
        'در دوره‌های مختلف تاریخی، نویسندگان، شاعران، دانشمندان و هنرمندان از سرزمین‌های گوناگون در این فضای فرهنگی مشارکت کردند. در دوره گورکانیان، فارسی یکی از زبان‌های مهم دربار و امور اداری بود. چهره‌هایی مانند اکبرشاه در تاریخ فرهنگی این دوره جایگاه مهمی دارند.',
        'با گسترش سلطه بریتانیا و تغییر ساختارهای اداری، جایگاه رسمی فارسی در بخش‌های مختلف شبه‌قاره به‌تدریج کاهش یافت. سال ۱۸۳۷ نقطه مهمی در جایگزینی فارسی با انگلیسی و زبان‌های محلی در بسیاری از امور اداری بود.',
        'با این حال، آثار این ارتباط تاریخی هنوز در ادبیات، واژگان، شعر، موسیقی، معماری و حافظه فرهنگی منطقه دیده می‌شود. زبان اردو به‌ویژه دارای پیوندهای گسترده واژگانی و ادبی با فارسی است. زبان‌های هندی و دیگر زبان‌های شبه‌قاره نیز در طول تاریخ از تعامل با فارسی تأثیر پذیرفته‌اند.',
        'ما این میراث را نه متعلق به یک ملت، بلکه بخشی از تاریخ تعامل فرهنگی مردمان منطقه می‌دانیم. هدف ما بازخوانی این تاریخ با احترام به همه زبان‌ها و فرهنگ‌های مستقل شبه‌قاره است.'
      ],
      regionalCallsTitle: 'دعوت ویژه از مخاطبان هر منطقه',
      regionalCalls: [
        { region: 'برای دوستان تاجیکستان', text: 'بیایید درباره رودکی، میراث سامانیان، شعر فارسی تاجیکی و گنجینه‌های فرهنگی سرزمین خود بیشتر سخن بگوییم.' },
        { region: 'برای دوستان ازبکستان', text: 'سمرقند و بخارا تنها شهرهای تاریخی نیستند؛ آن‌ها پنجره‌هایی به تاریخ فرهنگ و دانش آسیای میانه‌اند. داستان‌های شما را می‌خواهیم بشنویم.' },
        { region: 'برای دوستان افغانستان', text: 'از بلخ تا هرات و کابل، میراث داستانی و ادبی افغانستان ارزش شنیدن و شناختن دارد.' },
        { region: 'برای دوستان قرقیزستان', text: 'حماسه ماناس و هنر ماناس‌چی‌ها نمونه‌ای درخشان از قدرت روایت شفاهی‌اند. دوست داریم این میراث را از زبان شما بشناسیم.' },
        { region: 'برای دوستان قزاقستان و ترکمنستان', text: 'داستان‌های پهلوانی، سنت‌های شفاهی و موسیقی شما بخشی ارزشمند از میراث فرهنگی منطقه‌اند.' },
        { region: 'برای دوستان آذربایجان', text: 'از دده قورقود تا سنت عاشیقی، روایت‌های شما شایسته معرفی و شناخته‌شدن‌اند.' },
        { region: ' برای دوستان ارمنستان', text: 'حماسه داوید ساسونی و میراث ادبی و هنری ارمنی بخشی ارزشمند از تاریخ فرهنگی منطقه است.' },
        { region: 'برای دوستان کردستان', text: 'مم و زین و گنجینه ادبیات کردی، پنجره‌ای به جهان احساس، اندیشه و روایت مردمان کرد هستند.' },
        { region: 'برای دوستان پاکستان و هند', text: 'از پنچه‌تنتره تا هیر و رانجها، از میراث گورکانی تا سنت‌های شعر و موسیقی، شبه‌قاره سرشار از روایت‌های شگفت‌انگیز است.' }
      ],
      formTitle: 'به یکی از صداهای میراث مشترک ما تبدیل شوید — فرم مشارکت فرهنگی',
      formDesc: 'داستان، شعر، خاطره خانوادگی، پژوهش، عکس یا ضبط صوتی شما ممکن است به حفظ بخشی از میراث مشترک انسانی کمک کند. از حضور تمامی جوامع استقبال می‌کنیم.',
      formNameLabel: 'نام و نام خانوادگی یا نام مستعار',
      formRegionLabel: 'کشور یا منطقه فرهنگی',
      formEmailLabel: 'ایمیل تماس',
      formInterestLabel: 'حوزه مشارکت',
      formStoryLabel: 'عنوان و شرح داستان یا میراث ارسالی',
      formSubmitBtn: 'آماده‌سازی و ارسال ایمیل مشارکت',
      faqTitle: 'پرسش‌های متداول',
      faqs: [
        { q: 'آیا برای همراهی با این ابتکار باید فارسی بلد باشیم؟', a: 'خیر. این ابتکار از هرکسی که به فرهنگ، ادبیات، داستان‌ها، میراث و شناخت متقابل علاقه دارد استقبال می‌کند. برای مشارکت یا حمایت، نیازی به صحبت‌کردن یا یادگیری زبان فارسی ندارید.' }
      ],
      companionsTitle: 'همراهان فرهنگی ما | Our Cultural Companions',
      companionsDesc: 'تقدیر از نویسندگان، شاعران، پژوهشگران، تاریخ‌نگاران، آموزگاران، هنرمندان و قصه‌گویانی که داوطلبانه به این حرکت پیوسته‌اند.',
      heritageOfWeekTitle: 'میراث این هفته | Heritage of the Week',
      heritageOfWeekContent: 'معرفی ادواری یکی از شهرهای تاریخی، چهره‌های ادبی، شاهکارهای شعر و روایت‌های شفاهی منطقه که هر هفته بازخوانی می‌شود.',
      silkRoadVoicesTitle: 'صدای جاده ابریشم | Silk Road Voices (آرشیو صوتی)',
      silkRoadVoicesDesc: 'حفظ صدای اصیل، ضرب‌المثل‌ها، شعرخوانی‌ها، خاطرات خانوادگی و نواهای سنتی جوامع مشارکت‌کننده (نسخه زیرساختی و نمایشی).'
    },
    en: {
      navHome: 'Home',
      navCulture: 'Cultural Initiative',
      navSupport: 'Support',
      backBtn: 'Back to Farsi-Joon',
      badge: 'Cultural Heritage & Storytelling Initiative — Complete Edition',
      titleMain: 'A Cultural Bridge Between Peoples and Generations',
      titleSub: 'یک پل فرهنگی میان ملت‌ها و نسل‌ها',
      slogans: [
        'Your Roots. Your Language. Your Story.',
        'Your Story. Your Heritage. Our Shared Future.',
        'Let’s Learn Persian Together!'
      ],
      coreMsgTitle: 'Core Message',
      coreMsg1: 'Farsi-Joon is more than a language learning application. We strive to build a platform for mutual cultural understanding, showcasing literary and historical heritage, preserving folk stories, and connecting generations and lands.',
      coreMsg2: 'We believe every nation, language, and culture preserves a valuable treasure of human experience. Our goal is not to homogenize cultures, but to know, listen, respect, and bring people closer. The Persian language can serve as one of the bridges for this understanding.',
      fundamentalPrinciple: 'Foundational Principle',
      principleQuote: '"No nation is a guest in another’s culture; all are hosts of this shared cultural home."',
      scopeTitle: 'Target Audiences & Geographic Scope',
      scopeSub: 'Respecting independent identities while celebrating historical, linguistic, and civilizational links',
      regions: [
        { name: 'Iran & Persian-Speaking World', desc: 'Iran, Tajikistan, and Afghanistan share deep historical, literary, and linguistic roots.' },
        { name: 'Central Asia', desc: 'Uzbekistan, Kyrgyzstan, Kazakhstan, and Turkmenistan; historic centers of scholarship, Samarkand, Bukhara, and nomadic epics.' },
        { name: 'The Caucasus', desc: 'Azerbaijan, Armenia, Georgia, and Nakhchivan; a rich mosaic of ancient traditions, epics, and Ashiq music.' },
        { name: 'The Indian Subcontinent', desc: 'Pakistan, India, Urdu-speaking regions, Punjab, and Sri Lanka; centuries of profound literary exchange.' },
        { name: 'Other Cultural Regions', desc: 'Kurdistan, Türkiye, and all communities connected by historical and cultural ties.' }
      ],
      statementTitle: 'Your Story, Your Heritage, A Legacy for Future Generations',
      statementSub: 'داستان سرزمین شما، میراثی برای نسل‌های آینده',
      statementText: [
        'Every land has a story to tell.',
        'In the mountains of Kyrgyzstan, heroic epics have been narrated from generation to generation. In Samarkand and Bukhara, centuries of scholarship, poetry, art, and commerce flourished. In Balkh and Herat, thought and literature shaped the great Persian heritage.',
        'In India, Pakistan, Afghanistan, the Caucasus, and surrounding lands, invaluable stories, legends, epics, music, and oral traditions form part of humanity’s historical and cultural memory.',
        'From Ferdowsi’s Shahnameh to the Epic of Manas, from Dede Qorqud to David of Sassoun, from Mem and Zin to Heer Ranjha, each narrative is a window into the intellectual and emotional world of the peoples who preserved them.',
        'At Farsi-Joon, we believe these treasures should not remain confined by geographical borders or generational gaps. We want these stories to be heard, understood, and passed down to future generations.',
        'This invitation is not only for those learning Persian. If you are a writer, poet, researcher, teacher, artist, storyteller, student, or simply passionate about your culture, your place in this cultural dialogue is secure.',
        'Even if you do not know Persian or do not plan to learn it, you can join this movement. You can share this page with friends, family, colleagues, scholars, and culture enthusiasts.',
        'You can introduce the story of your land. You can write about a poet, a hero, a legend, or a cultural tradition, or simply spread the word that every culture deserves visibility and respect.',
        'We do not claim to know all your stories. We have come to hear them in your own voice.',
        'Let us build a cultural bridge between peoples and generations together.'
      ],
      subcontinentTitle: 'Persian and the Indian Subcontinent',
      subcontinentText: [
        'For centuries, the Persian language held a vital position in literature, courtly culture, historiography, and statecraft across parts of the Indian subcontinent.',
        'Throughout history, writers, poets, scholars, and artists from diverse lands contributed to this cultural sphere. During the Mughal era, Persian was a key administrative and court language, featuring luminaries like Emperor Akbar.',
        'With British colonial expansion and administrative reforms, the official status of Persian gradually declined. The year 1837 marked a major transition replacing Persian with English and regional languages in official administration.',
        'Nevertheless, the echoes of this historical connection remain visible in literature, vocabulary, poetry, music, architecture, and cultural memory. Urdu, in particular, maintains extensive lexical and literary ties with Persian.',
        'We view this heritage not as belonging to a single nation, but as part of the shared history of regional cultural interaction. Our goal is to re-read this history with respect for all independent languages and cultures of the subcontinent.'
      ],
      regionalCallsTitle: 'Special Invitation to Regional Audiences',
      regionalCalls: [
        { region: 'To our friends in Tajikistan', text: 'Let us speak more of Rudaki, the Samanid heritage, Tajik Persian poetry, and your cultural treasures.' },
        { region: 'To our friends in Uzbekistan', text: 'Samarkand and Bukhara are more than historic cities; they are windows to Central Asian culture and scholarship. We want to hear your stories.' },
        { region: 'To our friends in Afghanistan', text: 'From Balkh to Herat and Kabul, Afghanistan’s narrative and literary heritage deserves to be heard and understood.' },
        { region: 'To our friends in Kyrgyzstan', text: 'The Epic of Manas and the art of Manaschi are shining examples of oral storytelling power. We wish to learn this heritage in your words.' },
        { region: 'To our friends in Kazakhstan & Turkmenistan', text: 'Your heroic tales, oral traditions, and music are a precious part of regional cultural heritage.' },
        { region: 'To our friends in Azerbaijan', text: 'From Dede Qorqud to the Ashiq tradition, your narratives deserve recognition and celebration.' },
        { region: 'To our friends in Armenia', text: 'The Epic of David of Sassoun and Armenian literary and artistic heritage are valued parts of regional history.' },
        { region: 'To our friends in Kurdistan', text: 'Mem and Zin and the treasury of Kurdish literature open a window to the emotional and intellectual world of Kurdish peoples.' },
        { region: 'To our friends in Pakistan & India', text: 'From the Panchatantra to Heer Ranjha, from Mughal heritage to poetic traditions, the subcontinent overflows with wondrous narratives.' }
      ],
      formTitle: 'Become a Voice of Our Shared Heritage — Cultural Contribution Form',
      formDesc: 'Your story, poem, family memory, research, photograph, or recording may help preserve a part of our shared human heritage. We welcome contributions from every community.',
      formNameLabel: 'Name or Pseudonym',
      formRegionLabel: 'Country or Cultural Region',
      formEmailLabel: 'Contact Email',
      formInterestLabel: 'Contribution Category',
      formStoryLabel: 'Title & Description of Contribution',
      formSubmitBtn: 'Prepare & Send Contribution Email',
      faqTitle: 'Frequently Asked Questions',
      faqs: [
        { q: 'Do I need to know Persian to participate in this initiative?', a: 'No. This initiative welcomes everyone who is interested in culture, literature, stories, heritage, and mutual understanding. You do not need to speak or learn Persian to participate, contribute, or support the initiative.' }
      ],
      companionsTitle: 'Our Cultural Companions',
      companionsDesc: 'Recognizing writers, poets, researchers, historians, teachers, artists, and storytellers who voluntarily join this movement.',
      heritageOfWeekTitle: 'Heritage of the Week',
      heritageOfWeekContent: 'A recurring editorial feature exploring historical cities, literary figures, masterpieces, and oral traditions.',
      silkRoadVoicesTitle: 'Silk Road Voices (Community Audio Archive)',
      silkRoadVoicesDesc: 'Preserving real voices, expressions, poetry, proverbs, and memories from participating communities (Structured preview).'
    },
    tg: {
      navHome: 'Хона',
      navCulture: 'Ташаббуси фарҳангӣ',
      navSupport: 'Пуштибонӣ',
      backBtn: 'Баргашт',
      badge: 'Ташаббуси мероси фарҳангӣ و ривоятҳо',
      titleMain: 'Як пули фарҳангӣ میان ملت‌ها و نسل‌ها',
      titleSub: 'A Cultural Bridge Between Peoples and Generations',
      slogans: [
        'Your Roots. Your Language. Your Story.',
        'Your Story. Your Heritage. Our Shared Future.',
        'Let’s Learn Persian Together!'
      ],
      coreMsgTitle: 'Паёми марказӣ',
      coreMsg1: 'Форсӣ-Ҷун танҳо یک برنامه آموزش زبان نیست. Мо می‌خواهیم بستری برای شناخت متقابل فرهنگ‌ها، معرفی میراث ادبی و تاریخی فراهم کنیم.',
      coreMsg2: 'ما به این باور داریم که هر ملت، هر زبان و هر فرهنگ، گنجینه‌ای ارزشمند است. هدف ما نزدیک‌ترکردن انسان‌هاست.',
      fundamentalPrinciple: 'Усули бунёдӣ',
      principleQuote: '«Ҳеҷ миллате меҳмони фарҳанги миллати дигар نیست; ҳама میزبان این خانه فرهنگی‌اند.»',
      scopeTitle: 'مخاطبان و گستره جغرافیایی',
      scopeSub: 'Эҳтиром به هویت هر جامعه',
      regions: [
        { name: 'Эрон و جهان فارسی‌زبان', desc: 'ایران، تاجیکستان و افغانستان دارای ریشه‌های عمیق تاریخی و ادبی هستند.' },
        { name: 'Осиёи Миёна', desc: 'Ӯзбекистон، Қирғизистон، Қазоқистон و Туркманистон.' },
        { name: 'Қафқоз', desc: 'Озарбойҷон، Арманистон، Гурҷистон.' },
        { name: 'Шібҳақораи Ҳинд', desc: 'Покистон، Ҳиндуستان، پنجاب.' },
        { name: 'Дигар حوزه‌ها', desc: 'کوردستان و ترکیه.' }
      ],
      statementTitle: 'داستان سرزمین شما، میراثی برای نسل‌های آینده',
      statementSub: 'Your Story, Your Heritage, A Legacy for Future Generations',
      statementText: [
        'هر سرزمین داستانی برای گفتن دارد.',
        'در کوه‌های قرقیزستان و سمرقند و بخارا، قرن‌ها دانش و شعر شکوفا بوده است.',
        'بیایید در کنار یکدیگر پلی فرهنگی میان ملت‌ها و نسل‌ها بسازیم.'
      ],
      subcontinentTitle: 'Забони форсӣ و شبه‌قاره هند',
      subcontinentText: [
        'زبان فارسی برای قرن‌ها در شبه‌قاره هند جایگاه مهمی داشت.'
      ],
      regionalCallsTitle: 'دعوت ویژه از مخاطبان هر منطقه',
      regionalCalls: [
        { region: 'برای دوستان تاجیکستان', text: 'بیایید درباره رودکی و میراث سامانیان بیشتر سخن بگوییم.' },
        { region: 'برای دوستان ازبکستان', text: 'سمرقند و بخارا پنجره‌هایی به تاریخ فرهنگ‌اند.' },
        { region: 'برای دوستان افغانستان', text: 'از بلخ تا هرات و کابل، میراث ادبی افغانستان ارزش شناختن دارد.' }
      ],
      formTitle: 'به یکی از صداهای میراث مشترک ما تبدیل شوید',
      formDesc: 'داستان یا شعر خود را با ما در میان بگذارید.',
      formNameLabel: 'Ном و насаб',
      formRegionLabel: 'منطقه',
      formEmailLabel: 'Электронӣ',
      formInterestLabel: 'حوزه',
      formStoryLabel: 'داستان ارسالی',
      formSubmitBtn: 'ارسال ایمیل',
      faqTitle: 'پرسش‌های متداول',
      faqs: [
        { q: 'آیا برای همراهی باید فارسی بلد باشیم؟', a: 'خیر. این ابتکار برای همه علاقه‌مندان به فرهنگ است.' }
      ],
      companionsTitle: 'همراهان فرهنگی ما',
      companionsDesc: 'تقدیر از پژوهشگران و نویسندگان داوطلب.',
      heritageOfWeekTitle: 'میراث این هفته',
      heritageOfWeekContent: 'معرفی ادواری شهرهای تاریخی و چهره‌های ادبی.',
      silkRoadVoicesTitle: 'صدای جاده ابریشم (آرشیو صوتی)',
      silkRoadVoicesDesc: 'حفظ صدای اصیل جوامع مشارکت‌کننده.'
    }
  };

  const t = content[lang];

  return (
    <div className={`min-h-screen bg-[#faf8f5] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] ${adhdMode ? 'adhd-focus' : ''}`}>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#faf8f5]/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-amber-900/10 dark:border-slate-800 px-6 lg:px-12 py-4 flex items-center justify-between gap-6">
        <a href="index.html" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#0F766E] dark:text-teal-400 whitespace-nowrap shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-[#0F766E] text-[#faf8f5] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 text-[#f6b352]" />
          </div>
          <span className="font-extrabold text-2xl tracking-tight">Farsi-Joon</span>
        </a>

        {/* Center Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-2xl shadow-sm border border-amber-900/10 dark:border-slate-800">
            <button 
              onClick={() => setLang('fa')}
              aria-label="Switch to Persian"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${lang === 'fa' ? 'bg-[#0F766E] text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
            >
              فارسی
            </button>
            <button 
              onClick={() => setLang('en')}
              aria-label="Switch to English"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${lang === 'en' ? 'bg-[#0F766E] text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
            >
              English
            </button>
            <button 
              onClick={() => setLang('tg')}
              aria-label="Switch to Tajik Cyrillic"
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${lang === 'tg' ? 'bg-[#0F766E] text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'}`}
            >
              Тоҷикӣ
            </button>
          </div>

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Dark Mode"
            className="p-2.5 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-amber-900/10 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#0F766E]"
            title="حالت تاریک / روشن"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#0F766E]" />}
          </button>

          <button
            onClick={() => setAdhdMode(!adhdMode)}
            aria-label="Toggle ADHD Calm Reading Mode"
            className={`px-3 py-2 rounded-2xl text-xs font-bold shadow-sm border transition-all flex items-center gap-1.5 ${adhdMode ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-amber-900/10 dark:border-slate-800 hover:text-[#0F766E]'}`}
            title="حالت تمرکز و خوانش آرام"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">حالت تمرکز (ADHD)</span>
          </button>
        </div>

        <div className="hidden lg:flex items-center gap-6 text-sm font-semibold text-slate-700 dark:text-slate-300">
          <a href="index.html" className="hover:text-[#0F766E] transition-colors">{t.navHome}</a>
          <a href="culture.html" className="text-[#0F766E] dark:text-teal-400 font-bold">{t.navCulture}</a>
          <a href="blog.html" className="hover:text-[#0F766E] transition-colors">وبلاگ / مقالات</a>
          <a href="support.html" className="hover:text-[#0F766E] transition-colors">{t.navSupport}</a>
        </div>

        <div className="flex items-center gap-3">
          <a href="index.html" className="flex items-center gap-2 text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline bg-[#0F766E]/10 dark:bg-teal-950/50 px-4 py-2 rounded-xl">
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backBtn}</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 px-6 lg:px-12 bg-gradient-to-b from-[#faf8f5] dark:from-slate-950 via-[#f2ece1] dark:via-slate-900 to-[#faf8f5] dark:to-slate-950 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold tracking-wide">
            <Sparkles className="w-4 h-4 text-[#e88846]" />
            <span>{t.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.2]">
            {t.titleMain} <br />
            <span className="text-[#0F766E] dark:text-teal-400 font-['Vazirmatn',sans-serif] text-2xl sm:text-4xl block mt-2">{t.titleSub}</span>
          </h1>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-semibold text-slate-700 dark:text-slate-300 pt-2">
            {t.slogans.map((s, idx) => (
              <span key={idx} className="px-4 py-2 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-amber-900/10 dark:border-slate-800">{s}</span>
            ))}
          </div>

          <div className="w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 mt-6">
            <img 
              src={cultureBannerImg} 
              alt="Cultural Heritage Initiative Banner" 
              className="w-full h-auto object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Core Message & Foundational Principle */}
      <section className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-y border-amber-900/10 dark:border-slate-800">
        <div className="max-w-4xl mx-auto space-y-10 text-left">
          <div className="p-8 sm:p-12 bg-[#faf8f5] dark:bg-slate-950 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">
              {t.coreMsgTitle}
            </div>
            <p className="text-lg sm:text-xl text-slate-800 dark:text-slate-200 leading-relaxed font-medium" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
              {t.coreMsg1}
            </p>
            <p className="text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
              {t.coreMsg2}
            </p>

            <div className="pt-4 border-t border-amber-900/10 dark:border-slate-800">
              <div className="text-xs font-bold text-[#0F766E] dark:text-teal-400 uppercase tracking-wider mb-2">{t.fundamentalPrinciple}</div>
              <blockquote className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white italic" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
                {t.principleQuote}
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Geographic Scope */}
      <section className="py-20 px-6 lg:px-12 bg-[#faf8f5] dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">{t.scopeTitle}</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Regions & Cultural Communities Connected by History
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              {t.scopeSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.regions.map((reg, idx) => (
              <div key={idx} className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col gap-4 text-left hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-2xl bg-[#0F766E]/10 dark:bg-teal-950/50 flex items-center justify-center">
                  <Globe className="w-6 h-6 text-[#0F766E] dark:text-teal-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{reg.name}</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{reg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Silk Road Map (Section 15) */}
      <section className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-y border-amber-900/10 dark:border-slate-800">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Interactive Silk Road Map</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Interactive Silk Road Map | نقشه تعاملی پیوندهای فرهنگی
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-400">
              Select a historic center of culture, literature, and commerce along the Silk Road to explore its historical introduction and literary legacy.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3">
              {mapCities.map((city) => (
                <button
                  key={city.id}
                  onClick={() => setSelectedMapCity(city.id)}
                  className={`p-4 rounded-2xl text-left border transition-all flex flex-col gap-1 ${selectedMapCity === city.id ? 'bg-[#0F766E] text-white border-[#0F766E] shadow-md' : 'bg-[#faf8f5] dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-amber-900/10 dark:border-slate-800 hover:border-[#0F766E]'}`}
                >
                  <div className="text-xs opacity-80 font-mono">{city.region}</div>
                  <div className="font-bold text-sm">{city.name}</div>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 p-8 bg-[#faf8f5] dark:bg-slate-950 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-6 text-left">
              <div className="flex items-center justify-between border-b border-amber-900/10 dark:border-slate-800 pb-4">
                <div>
                  <div className="text-xs font-bold text-[#0F766E] dark:text-teal-400 uppercase tracking-wider">{currentCityData.region}</div>
                  <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{currentCityData.name}</h3>
                </div>
                <Compass className="w-8 h-8 text-[#0F766E] dark:text-teal-400 opacity-80" />
              </div>
              <div className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">Historical Overview:</strong>
                  <p className="leading-relaxed">{currentCityData.intro}</p>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">Notable Figures & Poets:</strong>
                  <p className="text-xs font-mono bg-white dark:bg-slate-900 p-3 rounded-xl border border-amber-900/10 dark:border-slate-800">{currentCityData.figures}</p>
                </div>
                <div>
                  <strong className="text-slate-900 dark:text-white block mb-1">Monuments & Heritage:</strong>
                  <p className="text-xs font-mono bg-white dark:bg-slate-900 p-3 rounded-xl border border-amber-900/10 dark:border-slate-800">{currentCityData.heritage}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Cultural Statement */}
      <section className="py-24 px-6 lg:px-12 bg-white dark:bg-slate-900 border-y border-amber-900/15 dark:border-slate-800">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-['Vazirmatn',sans-serif]" dir="rtl">
              داستان سرزمین شما، میراثی برای نسل‌های آینده
            </h2>
            <p className="text-sm sm:text-base font-semibold text-[#0F766E] dark:text-teal-400">
              Your Story, Your Heritage, A Legacy for Future Generations
            </p>
          </div>

          <div className="p-8 sm:p-12 bg-[#faf8f5] dark:bg-slate-950 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-6 text-right leading-relaxed text-slate-800 dark:text-slate-200 text-base sm:text-lg" dir="rtl">
            {t.statementText.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Historical Connection of Persian with the Indian Subcontinent */}
      <section className="py-20 px-6 lg:px-12 bg-[#faf8f5] dark:bg-slate-950">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 bg-white dark:bg-slate-900 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-6 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">
            Historical Connection
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Persian and the Indian Subcontinent / زبان فارسی و شبه‌قاره هند
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {t.subcontinentText.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Heritage and Literary Cards Section */}
      <section className="py-24 px-6 lg:px-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Heritage & Literary Cards</div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Explore Regional Literary Treasures
            </h2>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400">
              Discover epics, poets, folklore, and shared literary milestones across regions connected by history.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {heritageCards.map((card) => (
              <div key={card.id} className="bg-[#faf8f5] dark:bg-slate-950 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-amber-900/10 dark:border-slate-800 flex flex-col">
                <div className="relative h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img 
                    src={card.image} 
                    alt={card.title} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/80 backdrop-blur-md text-white rounded-full text-xs font-bold">
                    {card.region}
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow gap-4 text-left">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{card.title}</h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
                    {card.description}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-500 dark:text-slate-400">
                    {card.works}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Silk Road Voices — Community Audio Archive (Section 14) */}
      <section className="py-20 px-6 lg:px-12 bg-[#faf8f5] dark:bg-slate-950">
        <div className="max-w-4xl mx-auto p-8 sm:p-12 bg-white dark:bg-slate-900 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-6 text-left">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">
            <Volume2 className="w-4 h-4" />
            <span>Community Audio Archive</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.silkRoadVoicesTitle}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {t.silkRoadVoicesDesc}
          </p>
          <div className="p-6 bg-[#faf8f5] dark:bg-slate-950 rounded-2xl border border-amber-900/10 dark:border-slate-800 space-y-3">
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">Sample Recording Preview (Structure Ready)</div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0F766E] text-white flex items-center justify-center font-bold">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Proverb of Bukhara (Tajik Dialect)</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Contributed by community member · 0:45</div>
                </div>
              </div>
              <span className="text-xs px-3 py-1 bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 rounded-full font-bold">Preview Mode</span>
            </div>
          </div>
        </div>
      </section>

      {/* Heritage of the Week & Cultural Companions (Sections 19 & 20) */}
      <section className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900 border-y border-amber-900/10 dark:border-slate-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-[#faf8f5] dark:bg-slate-950 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-4 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">
              <Calendar className="w-4 h-4" />
              <span>{t.heritageOfWeekTitle}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">The Shahnameh of Ferdowsi</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.heritageOfWeekContent}
            </p>
          </div>

          <div className="p-8 bg-[#faf8f5] dark:bg-slate-950 rounded-3xl border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-4 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">
              <Award className="w-4 h-4" />
              <span>{t.companionsTitle}</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Volunteers & Researchers</h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.companionsDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Special Regional Calls to Action */}
      <section className="py-20 px-6 lg:px-12 bg-[#faf8f5] dark:bg-slate-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-[#0F766E] dark:text-teal-400">Regional Invitations</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.regionalCallsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.regionalCalls.map((rc, idx) => (
              <div key={idx} className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-amber-900/10 dark:border-slate-800 shadow-sm flex flex-col gap-3 text-right" dir="rtl">
                <div className="text-base font-bold text-[#0F766E] dark:text-teal-400">{rc.region}</div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{rc.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sharing Section */}
      <section className="py-16 px-6 lg:px-12 bg-white dark:bg-slate-900 border-y border-amber-900/10 dark:border-slate-800 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
            <Share2 className="w-4 h-4" />
            <span>Spread the Word & Share</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Share This Cultural Initiative</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl">
            "Discover a cultural initiative celebrating the stories, heritage, and literary traditions of our neighboring lands. A bridge between peoples and generations."
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button 
              onClick={() => handleShare('whatsapp')}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </button>
            <button 
              onClick={() => handleShare('telegram')}
              className="px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              <span>Telegram</span>
            </button>
            <button 
              onClick={() => handleShare('twitter')}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-2"
            >
              <span>X / Twitter</span>
            </button>
            <button 
              onClick={() => handleShare('facebook')}
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-2"
            >
              <span>Facebook</span>
            </button>
            <button 
              onClick={() => handleShare()}
              className="px-5 py-2.5 bg-[#0F766E] hover:bg-[#09484b] text-white rounded-xl text-xs font-bold shadow transition-colors flex items-center gap-2"
            >
              <Copy className="w-4 h-4" />
              <span>{copied ? 'Copied Link!' : 'Copy Link / Native Share'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Cultural Contribution Form */}
      <section id="participate" className="py-20 px-6 lg:px-12 bg-[#faf8f5] dark:bg-slate-950">
        <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-amber-900/10 dark:border-slate-800 shadow-sm space-y-8 text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
              <Users className="w-4 h-4" />
              <span>{t.formTitle}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t.formTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.formDesc}
            </p>
          </div>

          {formSubmitted ? (
            <div className="p-6 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl flex items-start gap-4 text-emerald-900 dark:text-emerald-200">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <div className="font-bold text-base">Participation Email Draft Opened</div>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                  Your email client should open with your cultural contribution addressed to <strong className="font-semibold">learnfarsijoon@gmail.com</strong>. Please click Send to complete your submission.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-400 hover:underline pt-1"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Submit another story</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formNameLabel}</label>
                  <input 
                    type="text" 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="Siavash" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#faf8f5] dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formRegionLabel}</label>
                  <input 
                    type="text" 
                    value={formRegion}
                    onChange={(e) => setFormRegion(e.target.value)}
                    placeholder="Tajikistan / Dushanbe" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#faf8f5] dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formEmailLabel}</label>
                  <input 
                    type="email" 
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    placeholder="you@example.com" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#faf8f5] dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formInterestLabel}</label>
                  <select 
                    value={formInterest}
                    onChange={(e) => setFormInterest(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#faf8f5] dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                  >
                    <option>Literature & Poetry</option>
                    <option>Stories & Folklore</option>
                    <option>Epics & Heroes</option>
                    <option>History & Civilization</option>
                    <option>Music & Art</option>
                    <option>Cultural Research</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">{t.formStoryLabel}</label>
                <textarea 
                  rows={4}
                  required
                  value={formStory}
                  onChange={(e) => setFormStory(e.target.value)}
                  placeholder="Share a regional story, poet, hero, or oral tradition..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#faf8f5] dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="px-6 py-3.5 bg-[#0F766E] hover:bg-[#09484b] text-white font-bold text-sm rounded-xl shadow transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4 text-[#f6b352]" />
                <span>{t.formSubmitBtn}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 px-6 lg:px-12 bg-white dark:bg-slate-900">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#0F766E]/10 dark:bg-teal-950/50 text-[#0F766E] dark:text-teal-300 rounded-full text-xs font-bold">
              <Sparkles className="w-4 h-4" />
              <span>FAQ</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{t.faqTitle}</h2>
          </div>

          <div className="space-y-4">
            {t.faqs.map((faq, idx) => (
              <div key={idx} className="bg-[#faf8f5] dark:bg-slate-950 rounded-2xl border border-amber-900/10 dark:border-slate-800 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 dark:text-white hover:text-[#0F766E] dark:hover:text-teal-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  {openFaq === idx ? <ChevronUp className="w-5 h-5 text-[#0F766E] dark:text-teal-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-slate-700 dark:text-slate-300 leading-relaxed border-t border-amber-900/10 dark:border-slate-800 pt-4 animate-in fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-16 px-6 lg:px-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
          <div className="flex flex-col gap-4 md:col-span-1">
            <div className="flex items-center gap-2.5 text-white font-bold text-xl">
              <div className="w-8 h-8 rounded-xl bg-[#0F766E] text-[#f6b352] flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span>Farsi-Joon</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              A Cultural Bridge Between Peoples and Generations. Your Roots. Your Language. Your Story.
            </p>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Initiative Sections</div>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><a href="culture.html" className="hover:text-white transition-colors">Cultural Heritage & Storytelling</a></li>
              <li><a href="index.html#about" className="hover:text-white transition-colors">About Farsi-Joon</a></li>
              <li><a href="support.html" className="hover:text-white transition-colors">Support</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Legal & Compliance</div>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><a href="privacy.html" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="terms.html" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="delete-account.html" className="hover:text-white transition-colors">Account Deletion</a></li>
              <li><a href="support.html" className="hover:text-white transition-colors">Support & Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="text-white font-bold text-sm uppercase tracking-wider mb-4">Download App</div>
            <a 
              href="https://play.google.com/store/apps/details?id=com.tavana.farsijoon"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F766E] text-white rounded-xl text-xs font-bold hover:bg-[#09484b] transition-colors"
            >
              <span>Google Play Store</span>
            </a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-800 flex flex-col gap-6 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>© 2026 Farsi-Joon Cultural Initiative. All rights reserved. (com.tavana.farsijoon)</div>
            <div className="flex items-center gap-6">
              <a href="index.html" className="hover:text-slate-400">Home</a>
              <a href="blog.html" className="hover:text-slate-400">Blog</a>
              <a href="privacy.html" className="hover:text-slate-400">Privacy</a>
              <a href="support.html" className="hover:text-slate-400">Support</a>
            </div>
          </div>
          <div className="text-center sm:text-right text-[11px] text-slate-500 leading-relaxed pt-2 border-t border-slate-800/50" dir="rtl">
            کلیه حقوق مادی و معنوی، محتوا، ساختار، برند، ایده‌های ابتکار فرهنگی و معماری وب‌سایت «فارسی‌جون» (Farsi-Joon - com.tavana.farsijoon) محفوظ است. هرگونه کپی‌برداری تجاری، تقلید ساختار یا بهره‌برداری غیرمجاز از ایده و ساختار این اثر پیگرد قانونی دارد.
          </div>
        </div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<CultureInitiativePage />);
