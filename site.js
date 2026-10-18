(() => {
  const THEME_STORAGE_KEY = 'theme';
  const LANGUAGE_STORAGE_KEY = 'portfolio-language';

  const translations = {
    en: {
      nav_home: 'Home',
      nav_about: 'About',
      nav_skill: 'Skill',
      nav_projects: 'Projects',
      nav_experience: 'Experience',
      nav_contact: 'Contact',
      page_title_home: 'My Portfolio WebPage',
      page_title_projects: 'Projects',
      lang_tr: 'TR',
      lang_en: 'EN',
      lang_toggle_label: 'Language switcher',
      nav_toggle: 'Toggle navigation',
      theme_day: 'Day',
      theme_night: 'Night',
      theme_switch_light: 'Switch to light theme',
      theme_switch_dark: 'Switch to dark theme',
      hero_greeting: "Hi, I'm M. Caner Arslan 👋",
      hero_title: 'Aspiring Software Developer',
      hero_titles: [
        'Aspiring Software Developer',
        'Python Enthusiast',
        'Java & C# Builder',
        'Full Stack Developer in Progress',
        'Problem Solver',
      ],
      hero_contact: 'Contact Me',
      hero_download: 'Download CV',
      about_title: 'About Me',
      about_text:
        'I am a Computer Engineering student at Istanbul Okan University. I completed the English Preparatory Program during the 2023-2024 academic year. I am currently strengthening my software development fundamentals by working with Python, C, C#, and Java. My goal is to evolve into a Full Stack Developer, and I have a deep interest in software development, problem-solving, and emerging technologies. I am eager to enhance my technical skills and teamwork competencies through internships and hands-on projects.',
      skills_title: 'Skills & Technologies',
      skills_subtitle: 'Technologies, development tools, and AI ecosystems I actively use.',
      skills_cat_languages: 'Programming & Web',
      skills_cat_tools: 'Databases & Developer Tools',
      skills_cat_ai: 'AI Tools & Productivity',
      skills_level_learning: 'Learning',
      skills_level_basic: 'Basic',
      projects_title: 'Projects',
      projects_subtitle: "Some current projects I'm working on.",
      projects_view_all: 'See all projects',
      project_1_title: 'Tic-Tac-Toe Java Swing',
      project_1_kicker: 'OOP & GUI Development',
      project_1_desc:
        'A modern desktop implementation of the classic Tic-Tac-Toe game built with Java. This project emphasizes robust game logic and responsive UI design. Key features include real-time win-condition algorithms, interactive grid buttons, and a polished aesthetic that moves beyond the standard Java look-and-feel.',
      project_1_tag_1: 'Java',
      project_1_tag_2: 'Swing',
      project_1_tag_3: 'OOP',
      project_2_title: 'Fishing Simulator (Java Swing)',
      project_2_kicker: 'Desktop-based Simulation & Economy Engine',
      project_2_desc:
        'An interactive desktop application that simulates a fishing ecosystem. Built with Java Swing, it includes a fully functional store for equipment, player statistics tracking, and persistent data storage. This project showcases the ability to transform complex back-end logic into a user-friendly graphical interface.',
      project_2_tag_1: 'Java',
      project_2_tag_2: 'Swing',
      project_2_tag_3: 'File I/O',
      project_2_tag_4: 'OOP',
      project_2_tag_5: 'Game Economy',
      project_3_title: 'Python Vocabulary Trainer',
      project_3_kicker: 'Python-Based Educational Automation',
      project_3_desc:
        'A lightweight Python application for efficient memorization. Features dynamic question sampling, real-time validation, and session summaries. Showcases clean scripting, modular loops, and stylized terminal UX for a focused learning experience.',
      project_3_tag_1: 'Python',
      project_3_tag_2: 'Automation',
      project_3_tag_3: 'Data Structures',
      project_menu_title: 'menumdijital',
      project_menu_kicker: 'Digital QR Menu SaaS & Management Platform',
      project_menu_desc:
        'A next-generation digital QR menu and ordering management platform built for modern restaurants and cafes. Features a comprehensive back-office management panel for instant category & pricing updates, an interactive mobile PWA menu vitrine, and high-performance cloud infrastructure (co-developed).',
      project_menu_tag_1: 'Next.js & React',
      project_menu_tag_2: 'QR Menu SaaS',
      project_menu_tag_3: 'Admin Panel',
      project_menu_tag_4: 'PWA & Mobile-First',
      project_4_title: 'Kurtköy Emlakçısı',
      project_4_kicker: 'Real Estate Platform & Management Panel',
      project_4_desc:
        'A comprehensive corporate web portal and admin management system for real estate consultancy in Kurtköy. Includes active property listings, valuation tools, financial calculators, dynamic CRM lead capture, and an administrative control panel for portfolio management.',
      project_4_tag_1: 'Web Platform',
      project_4_tag_2: 'Admin Panel',
      project_4_tag_3: 'Real Estate CRM',
      project_4_tag_4: 'Responsive UI',
      project_5_title: 'Lastikman',
      project_5_kicker: 'Tire Services E-Commerce & Service Platform',
      project_5_desc:
        'A modern automotive service platform designed for mobile tire repair, seasonal tire change, and tire sales. Features interactive service booking, product catalog filtering, emergency road assistance integration, and a dedicated back-office admin dashboard.',
      project_5_tag_1: 'E-Commerce',
      project_5_tag_2: 'Admin Dashboard',
      project_5_tag_3: 'Booking System',
      project_5_tag_4: 'Cloudflare Pages',
      project_6_title: 'DriveWise - BTK Hackathon 2026',
      project_6_kicker: 'AI-Powered Smart Car Rental & Route Assistant',
      project_6_desc:
        'An AI assistant developed for the BTK Hackathon that transforms car rental into an intelligent route and trip-based experience. Analyzes passengers, terrain, luggage, and budget to recommend the best vehicle with explainable Gemini AI insights and a complete operational management panel.',
      project_6_tag_1: 'React & Vite',
      project_6_tag_2: 'Google Gemini AI',
      project_6_tag_3: 'Admin Panel',
      project_6_tag_4: 'Google Routes API',
      project_7_title: 'Berat Çiçekçilik (Flowers Web)',
      project_7_kicker: 'Next.js 3D Vitrine & Florist Admin Ecosystem',
      project_7_desc:
        'A modern flower e-commerce storefront and store management ecosystem. Built with Next.js 16 (App Router), Tailwind CSS 3D transform cards, Supabase PostgreSQL with real-time order notifications, and an ASP.NET Core Web API backend with a complete administrative control panel.',
      project_7_tag_1: 'Next.js 16',
      project_7_tag_2: 'Supabase Realtime',
      project_7_tag_3: 'Admin Control Panel',
      project_7_tag_4: 'ASP.NET Core',
      project_8_title: '42 Türkiye - Piscine (C & Shell)',
      project_8_kicker: 'Intensive C Programming & Peer-to-Peer Piscine',
      project_8_desc:
        'An intensive 26-day coding boot camp at 42 Kocaeli (Bilişim Vadisi). Comprises low-level C projects (pointers, memory management, recursion, algorithms), Unix Shell scripting, and weekly competitive exams rooted in the "learning-to-learn" and peer-learning philosophy.',
      project_8_tag_1: 'C Language',
      project_8_tag_2: 'Pointers & Memory',
      project_8_tag_3: 'Shell Scripting',
      project_8_tag_4: 'Algorithms',
      project_admin_badge: 'Admin Panel Included',
      projects_portfolio_badge: 'Client Portfolio Showcase',
      projects_filter_all: 'All Projects',
      projects_filter_web: 'Live Web & Client Platforms',
      projects_filter_systems: 'Systems & Algorithms',
      project_btn_live: 'Live Site',
      project_btn_preview: 'Preview',
      project_live_status: 'Live',
      experience_title: 'Experience',
      experience_education: 'Education',
      experience_community: 'Community',
      experience_edu_42_title: 'Peer-to-Peer Software Engineering',
      experience_edu_42_sub: '42 Türkiye (42 Kocaeli)',
      experience_edu_42_date: 'Jun 2026 - Present',
      experience_edu_42_bullet_1:
        'Hands-on peer-to-peer software education focusing on deep C programming, UNIX system architecture, algorithms, and collaborative problem-solving.',
      experience_edu_1_title: 'Computer Engineering',
      experience_edu_1_sub: 'Istanbul Okan University',
      experience_edu_1_date: 'Oct 2024 - Jun 2028',
      experience_edu_1_bullet_1:
        'Focused on mastering software development fundamentals and core computer engineering principles.',
      experience_edu_1_bullet_2: 'Improving skills in programming, algorithms, and problem-solving.',
      experience_edu_1_bullet_3: 'Focusing on supporting theoretical knowledge with practical projects.',
      experience_edu_1_bullet_4:
        'Strengthening technical skills by developing small and medium-scale projects.',
      experience_edu_2_title: 'English Preparatory Class',
      experience_edu_2_sub: 'Istanbul Okan University',
      experience_edu_2_date: 'Oct 2023 - Jun 2024',
      experience_edu_2_bullet_1: 'Successfully completed the English Preparatory Program.',
      experience_edu_2_bullet_2: 'Developed academic reading, writing, and communication skills in English.',
      experience_edu_3_title: 'High School',
      experience_edu_3_sub: 'Kurtköy Anatolian High School',
      experience_edu_3_date: 'Sept 2018 - Jun 2022',
      experience_edu_3_bullet_1: 'Established a strong engineering foundation through a science-oriented curriculum.',
      experience_edu_3_bullet_2: 'Developed analytical thinking and problem-solving skills.',
      experience_edu_3_bullet_3: 'Gained a goal-oriented and disciplined approach to work.',
      experience_comm_1_title: 'Social Media Team Lead',
      experience_comm_1_sub: 'Huawei Student Developers - Okan University (HSDOKAN)',
      experience_comm_1_date: 'July 2025 - Feb 2026',
      experience_comm_1_bullet_1: "Led the HSDOKAN club's social media operations.",
      experience_comm_1_bullet_2:
        'Directed a 6–7 person social media team, managing coordination and task distribution.',
      experience_comm_1_bullet_3:
        'Planned content and publishing calendars to keep the accounts consistent and strategic.',
      experience_comm_1_bullet_4: "Handled the club's event and activity communications on social platforms.",
      experience_comm_1_bullet_5: "Implemented initiatives to increase the club's digital visibility and engagement.",
      experience_comm_1_tag_1: 'Social Media',
      experience_comm_1_tag_2: 'Team Leadership',
      experience_comm_1_tag_3: 'Content Planning',
      experience_comm_1_tag_4: 'Coordination',
      experience_comm_1_tag_5: 'Communication',
      experience_comm_1_tag_6: 'Engagement',
      experience_comm_2_title: 'Project Development Officer',
      experience_comm_2_sub: 'Huawei Student Developers - Okan University (HSDOKAN)',
      experience_comm_2_date: 'Dec 2025 - Feb 2026',
      experience_comm_2_bullet_1:
        'Contributing to the development phase of "CampusHub.com.tr," a university student platform project.',
      experience_comm_2_tag_1: 'Project Development',
      experience_comm_2_tag_2: 'Team Collaboration',
      experience_comm_2_tag_3: 'Problem Solving',
      experience_work_1_title: 'Real Estate Consultant',
      experience_work_1_sub: 'Kurtkoy Real Estate Agency',
      experience_work_1_date: '01.01.2026 - Present',
      experience_work_1_bullet_1:
        'I provide end-to-end real estate consultancy services, including portfolio management, client communication, property marketing, market analysis, and negotiation processes for sales and rental transactions.',
      experience_work_1_tag_1: 'Real Estate Sales',
      experience_work_1_tag_2: 'Leasing',
      experience_work_1_tag_3: 'Portfolio Management',
      experience_work_1_tag_4: 'Property Marketing',
      experience_work_1_tag_5: 'Market Research',
      experience_work_1_tag_6: 'Negotiation',
      contact_title: 'Contact',
      contact_name: 'Name',
      contact_surname: 'Surname',
      contact_email: 'example@website.com',
      contact_message: 'Type your message',
      contact_send: 'Send',
      contact_clear: 'Clear',
      contact_info_title: 'Contact Information',
      contact_info_subtitle: 'To get in touch with me directly:',
      contact_github: 'Github',
      contact_linkedin: 'Linkedin',
      footer_rights: '© 2026 Mahmut Caner Arslan. All rights reserved.',
    },
    tr: {
      nav_home: 'Ana Sayfa',
      nav_about: 'Hakkımda',
      nav_skill: 'Yetenek',
      nav_projects: 'Projeler',
      nav_experience: 'Deneyim',
      nav_contact: 'İletişim',
      page_title_home: 'Portföyüm',
      page_title_projects: 'Projeler',
      lang_tr: 'TR',
      lang_en: 'EN',
      lang_toggle_label: 'Dil seçici',
      nav_toggle: 'Gezinmeyi aç/kapat',
      theme_day: 'Gündüz',
      theme_night: 'Gece',
      theme_switch_light: 'Açık temaya geç',
      theme_switch_dark: 'Koyu temaya geç',
      hero_greeting: 'Merhaba, ben M. Caner Arslan 👋',
      hero_title: 'Yazılım Geliştirici Adayı',
      hero_titles: [
        'Yazılım Geliştirici Adayı',
        'Python Meraklısı',
        'Java ve C# Geliştirici',
        'Full Stack Geliştirici Adayı',
        'Problem Çözen',
      ],
      hero_contact: 'İletişime Geç',
      hero_download: 'CV İndir',
      about_title: 'Hakkımda',
      about_text:
        'Istanbul Okan Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. 2023-2024 akademik yılında İngilizce hazırlık programını tamamladım. Şu anda Python, C, C# ve Java ile çalışarak yazılım geliştirme temellerimi güçlendiriyorum. Hedefim Full Stack Developer olmak. Yazılım geliştirme, problem çözme ve yeni teknolojilere özel bir ilgim var. Stajlar ve uygulamalı projelerle teknik becerilerimi ve ekip çalışması yetkinliklerimi geliştirmeye hazırım.',
      skills_title: 'Yetenekler & Teknolojiler',
      skills_subtitle: 'Aktif olarak geliştirdiğim teknolojiler, yazılım araçları ve yapay zeka ekosistemleri.',
      skills_cat_languages: 'Programlama & Web',
      skills_cat_tools: 'Veritabanı & Geliştirici Araçları',
      skills_cat_ai: 'Yapay Zeka (AI) & Üretken Araçlar',
      skills_level_learning: 'Öğrenim Aşamasında',
      skills_level_basic: 'Temel Seviye',
      projects_title: 'Projeler',
      projects_subtitle: 'Şu anda üzerinde çalıştığım bazı projeler.',
      projects_view_all: 'Tüm projeleri gör',
      project_1_title: 'Tic-Tac-Toe Java Swing',
      project_1_kicker: 'OOP ve GUI Geliştirme',
      project_1_desc:
        'Java ile geliştirilmiş klasik XOX oyununun modern bir masaüstü uygulaması. Bu proje, sağlam oyun mantığı ve duyarlı arayüz tasarımına odaklanıyor. Gerçek zamanlı kazanma koşulu algoritmaları, etkileşimli ızgara butonları ve standart Java görünümünün ötesine geçen şık bir estetik içeriyor.',
      project_1_tag_1: 'Java',
      project_1_tag_2: 'Swing',
      project_1_tag_3: 'OOP',
      project_2_title: 'Fishing Simulator (Java Swing)',
      project_2_kicker: 'Masaüstü Simülasyon ve Ekonomi Motoru',
      project_2_desc:
        'Bir balıkçılık ekosistemini simüle eden etkileşimli masaüstü uygulaması. Java Swing ile geliştirilen bu proje; ekipmanlar için tam işlevli bir mağaza, oyuncu istatistik takibi ve kalıcı veri saklama özelliklerini içeriyor. Karmaşık arka uç mantığını kullanıcı dostu bir grafik arayüze dönüştürme becerisini gösteriyor.',
      project_2_tag_1: 'Java',
      project_2_tag_2: 'Swing',
      project_2_tag_3: 'Dosya G/Ç',
      project_2_tag_4: 'OOP',
      project_2_tag_5: 'Oyun Ekonomisi',
      project_3_title: 'Python Vocabulary Trainer',
      project_3_kicker: 'Python Tabanlı Eğitim Otomasyonu',
      project_3_desc:
        'Verimli ezberleme için geliştirilmiş hafif bir Python uygulaması. Dinamik soru seçimi, gerçek zamanlı doğrulama ve oturum özetleri sunuyor. Temiz script yapısı, modüler döngüler ve stilize terminal arayüzü ile odaklı bir öğrenme deneyimi sağlıyor.',
      project_3_tag_1: 'Python',
      project_3_tag_2: 'Otomasyon',
      project_3_tag_3: 'Veri Yapıları',
      project_menu_title: 'menumdijital',
      project_menu_kicker: 'Dijital QR Menü & Yönetim Sistemi (SaaS)',
      project_menu_desc:
        'Restoran ve kafeler için geliştirilen yeni nesil dijital QR menü ve operasyon platformu. İşletmelerin kategori ve ürün fiyatlarını anlık güncelleyebildiği kapsamlı yönetim paneli, indirme gerektirmeyen etkileşimli mobil PWA menü vitrini ve yüksek hızlı altyapı (ortak geliştirme).',
      project_menu_tag_1: 'Next.js & React',
      project_menu_tag_2: 'QR Menü SaaS',
      project_menu_tag_3: 'Yönetim Paneli',
      project_menu_tag_4: 'PWA & Mobil Uyumlu',
      project_4_title: 'Kurtköy Emlakçısı',
      project_4_kicker: 'Gayrimenkul Portalı & Yönetim Paneli',
      project_4_desc:
        'Kurtköy ve çevre bölgeler için geliştirilmiş kapsamlı kurumsal gayrimenkul web platformu ve yönetim sistemi. Aktif ilan listeleme, değerleme motoru, finansal hesaplama araçları, dinamik müşteri talep formu ve mülk portföyünü yöneten kapsamlı bir yönetici (admin) kontrol paneli içerir.',
      project_4_tag_1: 'Web Platformu',
      project_4_tag_2: 'Admin Paneli',
      project_4_tag_3: 'Emlak CRM',
      project_4_tag_4: 'Responsive Arayüz',
      project_5_title: 'Lastikman',
      project_5_kicker: 'Lastik & Servis E-Ticaret Platformu',
      project_5_desc:
        'Mobil lastik tamiri, mevsimlik değişim ve lastik satışı için tasarlanmış modern otomotiv servis platformu. Etkileşimli randevu sistemi, ürün katalog filtreleme, acil yol yardımı entegrasyonu ve tüm servis/stok akışını yöneten özel bir operasyon yönetim paneli barındırır.',
      project_5_tag_1: 'E-Ticaret',
      project_5_tag_2: 'Admin Paneli',
      project_5_tag_3: 'Randevu Sistemi',
      project_5_tag_4: 'Cloudflare Pages',
      project_6_title: 'DriveWise - BTK Hackathon 2026',
      project_6_kicker: 'Yapay Zeka Destekli Akıllı Araç Kiralama & Rota Asistanı',
      project_6_desc:
        'BTK Hackathon kapsamında geliştirilen, araç kiralama sürecini rota, yolcu sayısı, bagaj ve bütçe kriterlerine göre analiz eden yapay zeka asistanı. Google Gemini AI açıklamaları, canlı Google Routes rota verisi ve tüm katalog ile AI durumunu denetleyen kapsamlı bir yönetim paneli sunar.',
      project_6_tag_1: 'React & Vite',
      project_6_tag_2: 'Google Gemini AI',
      project_6_tag_3: 'Admin Paneli',
      project_6_tag_4: 'Google Routes API',
      project_7_title: 'Berat Çiçekçilik (Flowers Web)',
      project_7_kicker: 'Next.js 3D Vitrin & Çiçekçi Yönetim Ekosistemi',
      project_7_desc:
        'Modern çiçek e-ticaret vitrini ve kapsamlı mağaza yönetim ekosistemi. Next.js 16 (App Router), Tailwind CSS 3D transform vitrin kartları, gerçek zamanlı sipariş bildirimli Supabase PostgreSQL ve ASP.NET Core Web API altyapısıyla geliştirilmiş tam yetkili bir yönetici kontrol paneli içerir.',
      project_7_tag_1: 'Next.js 16',
      project_7_tag_2: 'Supabase Realtime',
      project_7_tag_3: 'Admin Kontrol Paneli',
      project_7_tag_4: 'ASP.NET Core',
      project_8_title: '42 Türkiye - Havuz (Piscine)',
      project_8_kicker: 'Yoğun C Programlama & Akran Öğrenimi Havuzu',
      project_8_desc:
        '42 Kocaeli (Bilişim Vadisi) bünyesinde 26 gün süren yoğun yazılım havuzu süreci. Pointer yapıları, dinamik bellek yönetimi, algoritmalar ve özyineleme içeren C projeleri (C00–C07), Unix Shell scriptleri ve sınav çözümleri ile "öğrenmeyi öğrenme" felsefesi.',
      project_8_tag_1: 'C Dili',
      project_8_tag_2: 'Pointer & Bellek',
      project_8_tag_3: 'Shell Script',
      project_8_tag_4: 'Algoritmalar',
      project_admin_badge: 'Admin Paneli Mevcut',
      projects_portfolio_badge: 'Canlı Portföy & Müşteri Projeleri',
      projects_filter_all: 'Tüm Projeler',
      projects_filter_web: 'Canlı Web & Müşteri Platformları',
      projects_filter_systems: 'Sistem & Algoritma',
      project_btn_live: 'Canlı Site',
      project_btn_preview: 'Büyüt',
      project_live_status: 'Canlı',
      experience_title: 'Deneyim',
      experience_education: 'Eğitim',
      experience_community: 'Topluluk',
      experience_work: 'İş Deneyimi',
      experience_edu_42_title: 'Yazılım Mühendisliği (Peer-to-Peer)',
      experience_edu_42_sub: '42 Türkiye (42 Kocaeli)',
      experience_edu_42_date: 'Haz 2026 - Günümüz',
      experience_edu_42_bullet_1:
        'Akran tabanlı (peer-to-peer) uygulamalı yazılım eğitimi; ileri seviye C programlama, UNIX sistem mimarisi, algoritmalar ve ortak problem çözme yaklaşımı.',
      experience_edu_1_title: 'Bilgisayar Mühendisliği',
      experience_edu_1_sub: 'İstanbul Okan Üniversitesi',
      experience_edu_1_date: 'Eki 2024 - Haz 2028',
      experience_edu_1_bullet_1:
        'Yazılım geliştirme temelleri ve temel bilgisayar mühendisliği prensiplerinde uzmanlaşmaya odaklandım.',
      experience_edu_1_bullet_2: 'Programlama, algoritmalar ve problem çözme becerilerimi geliştirdim.',
      experience_edu_1_bullet_3: 'Teorik bilgiyi pratik projelerle desteklemeye odaklandım.',
      experience_edu_1_bullet_4:
        'Küçük ve orta ölçekli projeler geliştirerek teknik becerilerimi güçlendirdim.',
      experience_edu_2_title: 'İngilizce Hazırlık Sınıfı',
      experience_edu_2_sub: 'İstanbul Okan Üniversitesi',
      experience_edu_2_date: 'Eki 2023 - Haz 2024',
      experience_edu_2_bullet_1: 'İngilizce Hazırlık Programını başarıyla tamamladım.',
      experience_edu_2_bullet_2: 'İngilizce akademik okuma, yazma ve iletişim becerileri geliştirdim.',
      experience_edu_3_title: 'Lise',
      experience_edu_3_sub: 'Kurtköy Anadolu Lisesi',
      experience_edu_3_date: 'Eyl 2018 - Haz 2022',
      experience_edu_3_bullet_1: 'Fen ağırlıklı bir müfredatla güçlü bir mühendislik temeli oluşturdum.',
      experience_edu_3_bullet_2: 'Analitik düşünme ve problem çözme becerileri geliştirdim.',
      experience_edu_3_bullet_3: 'Hedef odaklı ve disiplinli bir çalışma yaklaşımı kazandım.',
      experience_comm_1_title: 'Sosyal Medya Takım Lideri',
      experience_comm_1_sub: 'Huawei Student Developers - Okan Üniversitesi (HSDOKAN)',
      experience_comm_1_date: 'Tem 2025 - Şub 2026',
      experience_comm_1_bullet_1: 'HSDOKAN topluluğunun sosyal medya operasyonlarını yönettim.',
      experience_comm_1_bullet_2:
        '6-7 kişilik sosyal medya ekibini yönlendirerek koordinasyon ve görev dağılımını sağladım.',
      experience_comm_1_bullet_3:
        'Hesapların tutarlı ve stratejik kalması için içerik ve yayın takvimleri planladım.',
      experience_comm_1_bullet_4: 'Topluluğun etkinlik ve faaliyet iletişimlerini sosyal platformlarda yürüttüm.',
      experience_comm_1_bullet_5: 'Topluluğun dijital görünürlüğünü ve etkileşimini artırmaya yönelik girişimler uyguladım.',
      experience_comm_1_tag_1: 'Sosyal Medya',
      experience_comm_1_tag_2: 'Takım Liderliği',
      experience_comm_1_tag_3: 'İçerik Planlama',
      experience_comm_1_tag_4: 'Koordinasyon',
      experience_comm_1_tag_5: 'İletişim',
      experience_comm_1_tag_6: 'Etkileşim',
      experience_comm_2_title: 'Proje Geliştirme Sorumlusu',
      experience_comm_2_sub: 'Huawei Student Developers - Okan Üniversitesi (HSDOKAN)',
      experience_comm_2_date: 'Ara 2025 - Şub 2026',
      experience_comm_2_bullet_1:
        '"CampusHub.com.tr" adlı üniversite öğrenci platformu projesinin geliştirme aşamasına katkı sağladım.',
      experience_comm_2_tag_1: 'Proje Geliştirme',
      experience_comm_2_tag_2: 'Takım Çalışması',
      experience_comm_2_tag_3: 'Problem Çözme',
      experience_work_1_title: 'Gayrimenkul Danışmanı',
      experience_work_1_sub: 'Kurtköy Emlak Ofisi',
      experience_work_1_date: '01.01.2026 - Devam Ediyor',
      experience_work_1_bullet_1:
        'Portföy yönetimi, müşteri iletişimi, gayrimenkul pazarlaması, piyasa analizi ve satış ile kiralama işlemlerinde pazarlık süreçlerini kapsayan uçtan uca gayrimenkul danışmanlığı hizmeti veriyorum.',
      experience_work_1_tag_1: 'Gayrimenkul Satışı',
      experience_work_1_tag_2: 'Kiralama',
      experience_work_1_tag_3: 'Portföy Yönetimi',
      experience_work_1_tag_4: 'Gayrimenkul Pazarlaması',
      experience_work_1_tag_5: 'Piyasa Araştırması',
      experience_work_1_tag_6: 'Müzakere',
      contact_title: 'İletişim',
      contact_name: 'Ad',
      contact_surname: 'Soyad',
      contact_email: 'ornek@siteniz.com',
      contact_message: 'Mesajınızı yazın',
      contact_send: 'Gönder',
      contact_clear: 'Temizle',
      contact_info_title: 'İletişim Bilgileri',
      contact_info_subtitle: 'Benimle doğrudan iletişime geçmek için:',
      contact_github: 'Github',
      contact_linkedin: 'Linkedin',
      footer_rights: '© 2026 Mahmut Caner Arslan. Tüm hakları saklıdır.',
    },
  };

  const state = {
    theme: 'dark',
    language: 'en',
  };

  const HERO_TITLE_TYPE_DELAY = 45;
  const HERO_TITLE_DELETE_DELAY = 25;
  const HERO_TITLE_PAUSE_DELAY = 1200;
  let heroTitleTypingTimer = null;
  let heroTitlePausingTimer = null;

  const storageAvailable = () => {
    try {
      const key = '__portfolio_test__';
      localStorage.setItem(key, '1');
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      return false;
    }
  };

  const hasLocalStorage = storageAvailable();

  const getStoredValue = (key) => {
    if (!hasLocalStorage) {
      return null;
    }

    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  };

  const setStoredValue = (key, value) => {
    if (!hasLocalStorage) {
      return;
    }

    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage failures.
    }
  };

  const t = (key) => translations[state.language]?.[key] ?? translations.en[key] ?? key;

  const getHeroTitleWrapper = () => document.querySelector('[data-rotating-title]');
  const getHeroTitleText = () => getHeroTitleWrapper()?.querySelector('[data-i18n="hero_title"]');

  const clearHeroTitleRotation = () => {
    if (heroTitleTypingTimer) {
      window.clearTimeout(heroTitleTypingTimer);
      heroTitleTypingTimer = null;
    }

    if (heroTitlePausingTimer) {
      window.clearTimeout(heroTitlePausingTimer);
      heroTitlePausingTimer = null;
    }

  };

  const startHeroTitleRotation = () => {
    const heroTitleWrapper = getHeroTitleWrapper();
    const heroTitleText = getHeroTitleText();
    const titles = translations[state.language]?.hero_titles ?? translations.en.hero_titles ?? [];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    clearHeroTitleRotation();

    if (!heroTitleWrapper || !heroTitleText || titles.length === 0) {
      return;
    }

    if (reduceMotion) {
      heroTitleText.textContent = titles[0];
      heroTitleWrapper.classList.remove('is-typing', 'is-pausing');
      return;
    }

    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const renderTypingStep = () => {
      const currentTitle = titles[titleIndex];

      heroTitleWrapper.classList.add('is-typing');
      heroTitleWrapper.classList.remove('is-pausing');

      if (!deleting) {
        charIndex += 1;
        heroTitleText.textContent = currentTitle.slice(0, charIndex);

        if (charIndex >= currentTitle.length) {
          deleting = true;
          heroTitleWrapper.classList.remove('is-typing');
          heroTitleWrapper.classList.add('is-pausing');

          heroTitlePausingTimer = window.setTimeout(() => {
            renderTypingStep();
          }, HERO_TITLE_PAUSE_DELAY);

          return;
        }

        heroTitleTypingTimer = window.setTimeout(renderTypingStep, HERO_TITLE_TYPE_DELAY);
        return;
      }

      charIndex -= 1;
      heroTitleText.textContent = currentTitle.slice(0, charIndex);

      if (charIndex <= 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        heroTitleWrapper.classList.remove('is-pausing');
        heroTitleTypingTimer = window.setTimeout(renderTypingStep, HERO_TITLE_DELETE_DELAY);
        return;
      }

      heroTitleTypingTimer = window.setTimeout(renderTypingStep, HERO_TITLE_DELETE_DELAY);
    };

    renderTypingStep();
  };

  const getPreferredLanguage = () => {
    const savedLanguage = getStoredValue(LANGUAGE_STORAGE_KEY);
    if (savedLanguage === 'tr' || savedLanguage === 'en') {
      return savedLanguage;
    }

    return navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en';
  };

  const getTheme = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

  const applyTheme = (theme) => {
    const isLight = theme === 'light';
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-toggle__icon i');
    const themeLabel = document.querySelector('.theme-toggle__label');

    state.theme = theme;
    document.documentElement.dataset.theme = theme;

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isLight));
      themeToggle.setAttribute('aria-label', isLight ? t('theme_switch_dark') : t('theme_switch_light'));
    }

    if (themeIcon) {
      themeIcon.className = isLight ? 'ri-sun-line' : 'ri-moon-line';
    }

    if (themeLabel) {
      themeLabel.textContent = isLight ? t('theme_day') : t('theme_night');
    }

    setStoredValue(THEME_STORAGE_KEY, theme);
  };

  const applyLanguage = (language) => {
    state.language = language;
    document.documentElement.lang = language === 'tr' ? 'tr' : 'en';
    const langToggle = document.querySelector('.lang-toggle');
    const hamburger = document.querySelector('.hamburger');

    document.querySelectorAll('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        element.value = t(key);
      } else {
        element.textContent = t(key);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
      element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
    });

    document.querySelectorAll('[data-i18n-value]').forEach((element) => {
      const value = t(element.dataset.i18nValue);
      if (element.tagName === 'INPUT') {
        element.value = value;
      } else {
        element.textContent = value;
      }
    });

    const pageTitle = document.querySelector('title[data-i18n]');
    if (pageTitle) {
      pageTitle.textContent = t(pageTitle.dataset.i18n);
    }

    document.querySelectorAll('[data-lang-option]').forEach((button) => {
      const isActive = button.dataset.langOption === language;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', t('lang_toggle_label'));
    }

    if (hamburger) {
      hamburger.setAttribute('aria-label', t('nav_toggle'));
    }

    const themeLabel = document.querySelector('.theme-toggle__label');
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeLabel) {
      themeLabel.textContent = getTheme() === 'light' ? t('theme_day') : t('theme_night');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-label', getTheme() === 'light' ? t('theme_switch_dark') : t('theme_switch_light'));
    }

    startHeroTitleRotation();
    setStoredValue(LANGUAGE_STORAGE_KEY, language);
  };

  const initLanguageToggle = () => {
    const toggleButtons = document.querySelectorAll('[data-lang-option]');
    if (!toggleButtons.length) {
      return;
    }

    toggleButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const nextLanguage = button.dataset.langOption === 'tr' ? 'tr' : 'en';
        applyLanguage(nextLanguage);
      });
    });
  };

  const initTheme = () => {
    const savedTheme = getStoredValue(THEME_STORAGE_KEY);
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = savedTheme || (prefersLight ? 'light' : 'dark');

    applyTheme(theme);
  };

  const initLanguage = () => {
    applyLanguage(getPreferredLanguage());
  };

  const initNavigation = () => {
    const header = document.querySelector('header');
    const nav = document.querySelector('header nav');
    const hamburger = document.querySelector('.hamburger');

    if (!header || !nav || !hamburger) {
      return;
    }

    const syncMenuState = (isOpen) => {
      nav.classList.toggle('active', isOpen);
      header.classList.toggle('menu-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    };

    hamburger.setAttribute('aria-expanded', 'false');

    hamburger.addEventListener('click', () => {
      syncMenuState(!nav.classList.contains('active'));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        syncMenuState(false);
      });
    });

    document.addEventListener('click', (event) => {
      if (!header.contains(event.target)) {
        syncMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        syncMenuState(false);
      }
    });
  };

  const initProjectFilters = () => {
    const filterButtons = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card[data-category]');

    if (!filterButtons.length || !projectCards.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        projectCards.forEach((card) => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.classList.remove('is-hidden');
          } else {
            card.classList.add('is-hidden');
          }
        });
      });
    });
  };

  const initPortfolioLightbox = () => {
    const lightbox = document.querySelector('.portfolio-lightbox');
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector('.portfolio-lightbox__body img');
    const lightboxTitle = lightbox.querySelector('.portfolio-lightbox__title-text');
    const lightboxLiveLink = lightbox.querySelector('.portfolio-lightbox__live-btn');
    const closeButtons = lightbox.querySelectorAll('[data-lightbox-close]');

    const openLightbox = (imgSrc, title, liveUrl) => {
      if (lightboxImg) lightboxImg.src = imgSrc;
      if (lightboxTitle) lightboxTitle.textContent = title || '';
      if (lightboxLiveLink) {
        if (liveUrl) {
          lightboxLiveLink.href = liveUrl;
          lightboxLiveLink.style.display = 'inline-flex';
        } else {
          lightboxLiveLink.style.display = 'none';
        }
      }
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-preview-img]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const imgSrc = btn.getAttribute('data-preview-img');
        const title = btn.getAttribute('data-preview-title');
        const liveUrl = btn.getAttribute('data-preview-live');
        openLightbox(imgSrc, title, liveUrl);
      });
    });

    closeButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        closeLightbox();
      });
    });

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initLanguage();
    initNavigation();
    initLanguageToggle();
    initProjectFilters();
    initPortfolioLightbox();

    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        applyTheme(getTheme() === 'light' ? 'dark' : 'light');
      });
    }
  });
})();
