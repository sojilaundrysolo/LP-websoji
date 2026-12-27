export const siteConfig = {
  siteUrl: 'https://sojilaundrysolo.my.id',
  name: 'Soji Laundry',
  fullName: 'Soji Laundry Express',
  tagline: 'EXPRESS 2 JAM · SOLO',
  title: 'Soji Laundry — Express Laundry Delivery 2 Jam di Solo',
  description:
    'Laundry kilat antar jemput di Solo (UMS & Gonilan). Dicuci 1 mesin untuk 1 pelanggan, bersih, rapi, wangi, dan siap dalam 2 jam.',
  whatsappNumber: '6281299474323',
  whatsappDisplay: '0812-9947-4323',
  email: 'sojilaundry.solo@gmail.com',
  instagramHandle: '@sojilaundry.solo',
  instagramUrl: 'https://www.instagram.com/sojilaundry.solo',
  hours: 'Setiap Hari: 08.00 – 20.00 WIB',
  address: 'Jl. Merak, Belakang Kampus 4 UMS, Gonilan, Sukoharjo, Jawa Tengah 57169',
  areas: 'UMS, Gonilan, Pabelan, Colomadu, Lorin & Multazam Hotel, Edutorium',
  mapsUrl: 'https://maps.app.goo.gl/wa5dfidWSsu5PqzDA',
  geo: {
    latitude: -7.5491538,
    longitude: 110.7693334,
  },
  logo: '/images/logo-soji.webp',
  heroImage: '/images/hero-outlet.webp',
};

export function waUrl(message?: string): string {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const navLinks = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#harga', label: 'Harga' },
  { href: '#cara-kerja', label: 'Cara Kerja' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#testimoni', label: 'Testimoni' },
  { href: '#faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
];

export const heroRollerItems = [
  '2 Jam Selesai!',
  '3 Jam Selesai!',
  '6 Jam Selesai!',
  'One Day Service!',
];

export type IconName =
  | 'zap'
  | 'washing-machine'
  | 'truck'
  | 'shield-check'
  | 'timer'
  | 'clock'
  | 'sun'
  | 'calendar'
  | 'shirt'
  | 'sparkles'
  | 'footprints'
  | 'bed-double'
  | 'smile';

export interface FeatureItem {
  icon: IconName;
  title: string;
  description: string;
}

export const features: FeatureItem[] = [
  {
    icon: 'zap',
    title: 'Express 2 Jam Selesai',
    description: 'Laundry kilat — cucian bersih dan rapi hanya dalam 2 jam.',
  },
  {
    icon: 'washing-machine',
    title: '1 Mesin, 1 Pelanggan',
    description: 'Cucianmu tidak dicampur dengan pelanggan lain. Lebih higienis.',
  },
  {
    icon: 'truck',
    title: 'Gratis Pick-up 5 Km',
    description: 'Kami jemput dan antar area UMS, Gonilan, Pabelan & Colomadu. S&K berlaku.',
  },
  {
    icon: 'shield-check',
    title: 'Cuci Satuan & Kiloan',
    description: 'Melayani pakaian harian hingga jas, jaket, tas, dan bedcover.',
  },
];

export interface PricingPlan {
  id: string;
  icon: IconName;
  title: string;
  subtitle: string;
  price: string;
  unit: string;
  features: string[];
  featured?: boolean;
  fastest?: boolean;
  badge?: string;
  waMessage: string;
}

export type PricingCategory = 'setrika' | 'lipat';

export const pricingCategories: Record<
  PricingCategory,
  { label: string; plans: PricingPlan[] }
> = {
  setrika: {
    label: 'Cuci Setrika',
    plans: [
      {
        id: 'setrika-3j',
        icon: 'clock',
        title: 'Super Express 3 Jam',
        subtitle: 'Cuci Setrika · 3 jam selesai',
        price: '25.000',
        unit: '/kg',
        fastest: true,
        features: [
          'Selesai hanya dalam 3 jam',
          'Cuci bersih, kering & setrika rapi',
          'Gratis antar jemput radius 5 km*',
        ],
        waMessage: 'Halo Soji Laundry, saya mau cek slot Cuci Setrika Super Express 3 Jam',
      },
      {
        id: 'setrika-6j',
        icon: 'timer',
        title: 'Express 6 Jam',
        subtitle: 'CUCI SETRIKA · 6 JAM JADI',
        price: '15.000',
        unit: '/kg',
        featured: true,
        badge: 'Favorit',
        features: [
          'Selesai dalam 6 jam',
          'Cuci bersih, kering & setrika rapi',
          '1 mesin, 1 pelanggan — tidak dicampur',
        ],
        waMessage: 'Halo Soji Laundry, saya mau pesan Cuci Setrika Express 6 Jam',
      },
      {
        id: 'setrika-1d',
        icon: 'sun',
        title: 'One Day Service',
        subtitle: 'Cuci Setrika · 1 hari jadi',
        price: '10.000',
        unit: '/kg',
        features: [
          'Selesai dalam 1 hari',
          'Cuci bersih, kering & setrika rapi',
          'Tersedia layanan antar jemput',
        ],
        waMessage: 'Halo Soji Laundry, saya mau pesan Cuci Setrika One Day Service',
      },
    ],
  },
  lipat: {
    label: 'Cuci Lipat',
    plans: [
      {
        id: 'lipat-2j',
        icon: 'clock',
        title: 'Super Express 2 Jam',
        subtitle: 'Cuci Lipat · 2 jam selesai',
        price: '8.000',
        unit: '/kg',
        fastest: true,
        features: [
          'Selesai hanya dalam 2 jam',
          'Cuci bersih, wangi & lipat rapi',
          'Gratis antar jemput radius 5 km*',
        ],
        waMessage: 'Halo Soji Laundry, saya mau cek slot Cuci Lipat Super Express 2 Jam',
      },
      {
        id: 'lipat-6j',
        icon: 'timer',
        title: 'Express 6 Jam',
        subtitle: 'CUCI LIPAT · 6 JAM JADI',
        price: '7.000',
        unit: '/kg',
        featured: true,
        badge: 'Favorit',
        features: [
          'Selesai dalam 6 jam',
          'Cuci bersih, wangi & lipat rapi',
          '1 mesin, 1 pelanggan — tidak dicampur',
        ],
        waMessage: 'Halo Soji Laundry, saya mau pesan Cuci Lipat Express 6 Jam',
      },
      {
        id: 'lipat-1d',
        icon: 'sun',
        title: 'One Day Service',
        subtitle: 'Cuci Lipat · 1 hari jadi',
        price: '6.000',
        unit: '/kg',
        features: [
          'Selesai dalam 1 hari',
          'Cuci bersih, wangi & lipat rapi',
          'Tersedia layanan antar jemput',
        ],
        waMessage: 'Halo Soji Laundry, saya mau pesan Cuci Lipat One Day Service',
      },
    ],
  },
};

export interface StepItem {
  number: string;
  icon: IconName;
  title: string;
  description: string;
}

export const steps: StepItem[] = [
  {
    number: '01',
    icon: 'calendar',
    title: 'Pilih Jadwal Jemput',
    description: 'Hubungi WhatsApp Soji dan tentukan waktu jemput yang paling nyaman.',
  },
  {
    number: '02',
    icon: 'washing-machine',
    title: 'Kami Cuci dengan Teliti',
    description:
      'Pakaianmu dicuci terpisah, dikeringkan, dan disetrika dengan perawatan terbaik.',
  },
  {
    number: '03',
    icon: 'shirt',
    title: 'Diantar Kembali ke Rumah',
    description: 'Pakaian bersih, wangi, dan rapi diantar tepat waktu ke rumah, kos, atau hotel.',
  },
];

export interface ServiceItem {
  icon: IconName;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    icon: 'washing-machine',
    title: 'Cuci & Lipat',
    description: 'Pakaian bersih, rapi, dan siap pakai.',
  },
  {
    icon: 'zap',
    title: 'Cuci Setrika Lipat',
    description: 'Pakaian bersih, sudah disetrika, rapi dan siap pakai.',
  },
  {
    icon: 'shirt',
    title: 'Cuci Satuan',
    description: 'Perawatan khusus untuk pakaian khusus kamu seperti jas, jaket, dan kemeja formal.',
  },
  {
    icon: 'footprints',
    title: 'Shoes Care',
    description: 'Pembersihan teliti sesuai material sepatu.',
  },
  {
    icon: 'bed-double',
    title: 'Bedcover & Sprei',
    description: 'Bersih menyeluruh, wangi segar, dan higienis.',
  },
];

export interface StatItem {
  icon: IconName;
  target: number;
  suffix: string;
  useDot?: boolean;
  label: string;
}

export const stats: StatItem[] = [
  {
    icon: 'smile',
    target: 1400,
    suffix: '+',
    useDot: true,
    label: 'Pelanggan Puas',
  },
  {
    icon: 'zap',
    target: 2,
    suffix: ' Jam',
    label: 'Layanan Express',
  },
  {
    icon: 'clock',
    target: 98,
    suffix: '%',
    label: 'Pengiriman Tepat Waktu',
  },
  {
    icon: 'truck',
    target: 5,
    suffix: ' Km',
    label: 'Gratis Antar Jemput',
  },
];

export interface TestimonialItem {
  initial: string;
  name: string;
  role: string;
  quote: string;
}

export const testimonials: TestimonialItem[] = [
  {
    initial: 'R',
    name: 'Raka Pratama',
    role: 'Mahasiswa UMS',
    quote:
      'Penyelamat banget buat anak kos belakang Kampus 4 UMS. Pesen Express 2 jam beneran tepat waktu, wangi, dan nggak dicampur.',
  },
  {
    initial: 'N',
    name: 'Nadia Kusuma',
    role: 'Tamu Hotel Colomadu',
    quote:
      'Lagi menginap di Lorin Hotel butuh baju bersih cepat. Dijemput dan diantar lagi ke lobi dalam 2 jam, lipatannya rapi sekali.',
  },
  {
    initial: 'B',
    name: 'Budi Santoso',
    role: 'Warga Gonilan',
    quote:
      'Cuci bedcover dan jas kerja di sini hasilnya selalu bersih dan harum. Admin WhatsApp juga responsif kalau mau jadwal jemput.',
  },
  {
    initial: 'S',
    name: 'Siti Rahmawati',
    role: 'Mahasiswi Kedokteran UMS',
    quote:
      'Sepatu sneakers putihku balik kinclong lagi pakai layanan Shoes Care. Wangi, nggak merusak bahan, dan bisa sekalian titip cuci harian.',
  },
  {
    initial: 'D',
    name: 'Dimas Wijaya',
    role: 'Karyawan Pabelan',
    quote:
      'Langganan Cuci Setrika One Day Service tiap minggu. Baju kerja selalu licin, wangi tahan lama, dan kurirnya selalu tepat waktu.',
  },
  {
    initial: 'R',
    name: 'Ibu Ratna Dewi',
    role: 'Warga Colomadu',
    quote:
      'Suka banget karena 1 mesin untuk 1 pelanggan, jadi aman buat baju anak-anak. Pelayanan ramah dan hasilnya selalu memuaskan.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: 'Apakah ada laundry express 2 jam dekat UMS Solo?',
    answer:
      'Ya, Soji Laundry melayani paket Super Express 2 Jam (Cuci Lipat) dan Super Express 3 Jam (Cuci Setrika) di lokasi Jl. Merak, belakang Kampus 4 UMS, Gonilan, Sukoharjo 57169. Kami buka setiap hari pukul 08.00 – 20.00 WIB.',
  },
  {
    question: 'Berapa harga cuci lipat dan cuci setrika per kg di Soji Laundry?',
    answer:
      'Untuk Cuci Lipat: One Day Service Rp 6.000/kg, Express 6 Jam Rp 7.000/kg, dan Super Express 2 Jam Rp 8.000/kg. Untuk Cuci Setrika: One Day Service Rp 10.000/kg, Express 6 Jam Rp 15.000/kg, dan Super Express 3 Jam Rp 25.000/kg.',
  },
  {
    question: 'Apakah cucian saya dicampur dengan pelanggan lain?',
    answer:
      'Tidak. Kami menerapkan prinsip 1 mesin untuk 1 pelanggan sehingga setiap pesanan dicuci terpisah, lebih higienis, dan aman untuk pakaian harian maupun baju anak-anak.',
  },
  {
    question: 'Area mana saja yang mendapatkan gratis antar jemput?',
    answer:
      'Gratis antar jemput berlaku hingga radius 5 km (S&K berlaku), mencakup area UMS, Gonilan, Pabelan, Colomadu, Lorin Hotel, Multazam Hotel, dan Edutorium UMS.',
  },
  {
    question: 'Bagaimana cara memesan layanan antar jemput Soji Laundry?',
    answer:
      'Cukup hubungi admin melalui WhatsApp di 0812-9947-4323, tentukan paket dan jadwal jemput yang nyaman, lalu kurir kami akan menjemput dan mengantar kembali cucian bersih & wangi tepat waktu.',
  },
  {
    question: 'Selain kiloan, apakah melayani cuci satuan, sepatu, dan bedcover?',
    answer:
      'Ya. Kami juga melayani cuci satuan (jas, jaket, kemeja formal), Shoes Care untuk pembersihan sepatu sesuai material, serta cuci bedcover & sprei.',
  },
];
