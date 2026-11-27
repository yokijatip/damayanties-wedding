// src/config.js
export const invite = {
  siteUrl: 'https://undangan-kamu.vercel.app', // ganti setelah deploy

  bride: 'Damayantie Nur Aisyah',
  brideParents: 'Daughter of Mr. Eman Sudirman & Mrs. Yani Suryani Nur',
  groom: 'Garzia Rizaldi',
  groomParents: 'Son of Mr. R. Erzi Rizal & Mrs. Helga Handarawati',
  short: 'Damayantie & Garzia',

  // dipakai countdown dan file kalender: acara mulai 09.00 WIB
  dateISO: '2026-12-02T09:00:00+07:00',
  dateLabel: '2 December 2026',
  monthYear: 'December 2026',
  day: '02',

  events: [
    {
      title: 'Wedding Ceremony & Reception',
      time: '09.00 - 13.00 WIB',
      place: 'Ponyo® Resto & Wedding - Malabar Bandung', // ganti kalau nama tempatnya berbeda
      address: 'Jl. Malabar No.60, Malabar, Kec. Lengkong, Kota Bandung, Jawa Barat 40111',
      mapsUrl: 'https://maps.app.goo.gl/cHNfrFK6YZjZuwJ46?g_st=ic'
    }
  ],

  ayat: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya.',
  ayatRef: 'QS. Ar-Rum: 21',

  dressCode: {
    title: 'Dress Code',
    note: 'We would be delighted to see you in these colors.',
    colors: [
      { name: 'Mahogany', hex: '#4a0a05' },
      { name: 'Dusty Pink', hex: '#d19c9b' }
    ]
  },

  accounts: [
    { bank: 'Bank Jago', number: '503919222576', name: 'Garzia Rizaldi' },
    { bank: 'ShopeePay / GoPay', number: '087739008832', name: 'Damayantie Nur Aisyah' }
  ],

  photos: ['/img/1.webp', '/img/2.webp', '/img/3.webp', '/img/4.webp'],
  coverPhoto: '/img/cover.webp'
};