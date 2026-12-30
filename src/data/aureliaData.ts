import heroLoungeImg from '../assets/images/hero_sanctuary_lounge_1798590576726.jpg';
import compassionHandsImg from '../assets/images/compassion_hands_garden_1798590576417.jpg';
import diningBistroImg from '../assets/images/dining_bistro_suite_1798590577608.jpg';
import suiteBedroomImg from '../assets/images/suite_bedroom_terrace_1798590578603.jpg';
import retirementCourtyardImg from '../assets/images/retirement_courtyard_1798590578815.jpg';
import communityMusicImg from '../assets/images/community_music_room_1798590579177.jpg';
import {
  CareHome,
  CommunityProgram,
  FaqEntry,
  FilmChapter,
  RetirementResidence,
  ReviewItem,
} from '../types';

export const PUBLIC_APP_URL =
  'https://ais-pre-afptyw4fzxy4i2buajexr7-974523684599.europe-west2.run.app';

export const MEDIA_ASSETS = {
  heroLounge: heroLoungeImg,
  compassionHands: compassionHandsImg,
  diningBistro: diningBistroImg,
  suiteBedroom: suiteBedroomImg,
  retirementCourtyard: retirementCourtyardImg,
  communityMusic: communityMusicImg,
};

/**
 * Individual suites & care wings inside Aurelia House (Bath, Somerset).
 */
export const CARE_HOMES: CareHome[] = [
  {
    id: 'meadow-wing',
    name: 'Garden Lounge & Residential Wing',
    town: 'Ground Floor',
    region: 'East Aspect',
    postcode: 'BA1 5LP',
    rating: '9.9',
    reviewCount: 112,
    cqcStatus: 'Outstanding',
    careTypes: ['Residential', 'Respite'],
    suitesAvailable: 2,
    image: MEDIA_ASSETS.heroLounge,
    imageAlt: 'Sunlit oak-beamed Garden Lounge inside Aurelia House overlooking manicured lawns',
    description:
      'Step-free ground-floor suites surrounding our main oak drawing room, offering warm companionship, daily morning papers, and direct terrace access.',
    highlights: ['Direct lawn & conservatory doors', 'Named key carer for every resident', 'Daily fresh flowers & tea service'],
    managerName: 'Catherine Aldridge (Home Manager)',
    phone: '01225 480 214',
    weeklyFrom: '£1,390',
  },
  {
    id: 'willows-wing',
    name: 'Willow Memory & Dementia Wing',
    town: 'Ground Floor',
    region: 'South Courtyard',
    postcode: 'BA1 5LP',
    rating: '9.9',
    reviewCount: 94,
    cqcStatus: 'Outstanding',
    careTypes: ['Dementia', 'Respite'],
    suitesAvailable: 1,
    image: MEDIA_ASSETS.compassionHands,
    imageAlt: 'Care specialist warmly holding hands with a smiling resident in the Willow Conservatory',
    description:
      'A calm, daylight-filled specialist dementia household built around a circular sensory garden so residents can stroll safely with confidence and dignity.',
    highlights: ['Safe circular lavender walking path', 'Dementia-trained 24-hour team', 'Life-story memory keepsake alcove'],
    managerName: 'David Hargreaves (Clinical Lead)',
    phone: '01225 480 218',
    weeklyFrom: '£1,480',
  },
  {
    id: 'nursing-wing',
    name: 'Orchard Nursing Suites',
    town: 'First Floor',
    region: 'Lift & Balcony',
    postcode: 'BA1 5LP',
    rating: '9.8',
    reviewCount: 86,
    cqcStatus: 'Outstanding',
    careTypes: ['Nursing', 'Respite'],
    suitesAvailable: 2,
    image: MEDIA_ASSETS.diningBistro,
    imageAlt: 'Bright travertine dining room and bistro serving residents at Aurelia House',
    description:
      '24-hour registered nursing care delivered with quiet clinical reassurance inside spacious, hotel-calm suites overlooking the orchard garden.',
    highlights: ['24-hour Registered Nurse on duty', 'Local GP weekly ward round', 'In-suite nutritious chef dining'],
    managerName: 'Priya Nair (Lead Nurse)',
    phone: '01225 480 222',
    weeklyFrom: '£1,540',
  },
  {
    id: 'lavender-suites',
    name: 'Lavender Terrace Garden Suites',
    town: 'Ground Floor',
    region: 'West Patio',
    postcode: 'BA1 5LP',
    rating: '9.9',
    reviewCount: 68,
    cqcStatus: 'Outstanding',
    careTypes: ['Residential', 'Dementia'],
    suitesAvailable: 1,
    image: MEDIA_ASSETS.suiteBedroom,
    imageAlt: 'Calm private bedroom suite opening directly onto a fragrant lavender terrace',
    description:
      'Our largest private ground-floor suites featuring French doors onto a quiet patio, acoustic calm, en-suite wet rooms, and room for cherished furniture.',
    highlights: ['Private patio with lavender planters', 'Space for family keepsakes & chairs', 'Discreet acoustic soundproofing'],
    managerName: 'Catherine Aldridge (Home Manager)',
    phone: '01225 480 214',
    weeklyFrom: '£1,460',
  },
  {
    id: 'drawing-room-suites',
    name: 'Music Room Heritage Suites',
    town: 'First Floor',
    region: 'Garden View',
    postcode: 'BA1 5LP',
    rating: '9.8',
    reviewCount: 72,
    cqcStatus: 'Outstanding',
    careTypes: ['Residential', 'Nursing', 'Respite'],
    suitesAvailable: 2,
    image: MEDIA_ASSETS.communityMusic,
    imageAlt: 'Residents smiling together around the grand piano in Aurelia House drawing room',
    description:
      'High-ceilinged Georgian-proportioned suites moments from our library and grand piano drawing room, ideal for music lovers and sociable mornings.',
    highlights: ['Weekly conservatoire piano recitals', 'Adjacent fireside reading library', 'Family guest overnight armchair'],
    managerName: 'Eleanor Whitaker (Deputy Manager)',
    phone: '01225 480 226',
    weeklyFrom: '£1,410',
  },
  {
    id: 'courtyard-respite',
    name: 'Short-Stay Respite & Recovery Wing',
    town: 'Ground Floor',
    region: 'Quiet Wing',
    postcode: 'BA1 5LP',
    rating: '9.9',
    reviewCount: 54,
    cqcStatus: 'Outstanding',
    careTypes: ['Respite', 'Residential', 'Nursing'],
    suitesAvailable: 3,
    image: MEDIA_ASSETS.retirementCourtyard,
    imageAlt: 'Tranquil Cotswold limestone garden courtyard at Aurelia House',
    description:
      'Flexible one- to four-week stays supporting recovery after hospital discharge, gentle family holidays, or an unhurried trial before moving in.',
    highlights: ['On-site physiotherapy check-ins', 'Flexible 7 to 28-night bookings', 'No long-term tie-in required'],
    managerName: 'Hannah Pemberton (Admissions)',
    phone: '01225 480 230',
    weeklyFrom: '£1,350',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    quote:
      'From our very first cup of tea in the lounge, Mum was treated not as a room number but as a cherished neighbour. Her confidence and laughter returned within weeks.',
    author: 'Margaret Thornton',
    relation: 'Daughter of resident',
    homeName: 'Garden Lounge Wing, Aurelia House',
    careType: 'Residential',
    score: '10.0',
    date: 'February 2026',
  },
  {
    id: 'rev-2',
    quote:
      'The Willow dementia team gently learn every resident’s life story. Seeing Dad calmly holding hands and smiling at the morning piano session brought tears of relief to our whole family.',
    author: 'Graham Ellis',
    relation: 'Son of resident',
    homeName: 'Willow Memory Wing, Aurelia House',
    careType: 'Dementia',
    score: '9.9',
    date: 'January 2026',
  },
  {
    id: 'rev-3',
    quote:
      'Clinical excellence wrapped in genuine warmth. The nurses call us with thoughtful updates without us ever having to chase, and the dining room feels like a serene country hotel.',
    author: 'Dr. Amara Okafor',
    relation: 'Niece of resident',
    homeName: 'Orchard Nursing Suites, Aurelia House',
    careType: 'Nursing',
    score: '9.9',
    date: 'December 2025',
  },
  {
    id: 'rev-4',
    quote:
      'I booked a two-week respite stay after my hip operation. Everyone made it so peaceful and restorative that I stayed an extra week just to enjoy the afternoon music and lavender terrace.',
    author: 'Arthur Pendelton',
    relation: 'Respite guest',
    homeName: 'Lavender Terrace, Aurelia House',
    careType: 'Respite',
    score: '10.0',
    date: 'November 2025',
  },
  {
    id: 'rev-5',
    quote:
      'Transparent weekly fees, zero pressure during our tour, and an inspection record that speaks for itself. We left our first visit feeling completely at peace for the first time in two years.',
    author: 'Fiona & Robert MacLeod',
    relation: 'Family of resident',
    homeName: 'Music Room Suites, Aurelia House',
    careType: 'Nursing',
    score: '9.8',
    date: 'October 2025',
  },
  {
    id: 'rev-6',
    quote:
      'Even on difficult days, the staff bring patience, gentle humour, and unwavering dignity. It truly feels like an extended family watching over Mum.',
    author: 'Claire Jennings',
    relation: 'Daughter of resident',
    homeName: 'Garden Lounge Wing, Aurelia House',
    careType: 'Residential',
    score: '9.9',
    date: 'September 2025',
  },
];

export const FILM_CHAPTERS: FilmChapter[] = [
  {
    id: 'chap-1',
    index: '01',
    title: 'Morning Light & Warm Welcome',
    subtitle: 'Garden Lounge · Aurelia House',
    durationSeconds: 10,
    image: MEDIA_ASSETS.heroLounge,
    imageAlt: 'Sunlit oak-beamed lounge at Aurelia House bathed in warm morning light',
    caption:
      'Every morning begins unhurriedly in sunlit living spaces designed for comfort, conversation, and quiet companionship overlooking our manicured gardens.',
  },
  {
    id: 'chap-2',
    index: '02',
    title: 'Compassion in Every Moment',
    subtitle: 'Willow Memory Wing',
    durationSeconds: 10,
    image: MEDIA_ASSETS.compassionHands,
    imageAlt: 'Care specialist sharing a warm laugh and holding hands with a resident',
    caption:
      'Consistent key carers build genuine friendships grounded in patience, empathy, and respect for each person’s unique life story.',
  },
  {
    id: 'chap-3',
    index: '03',
    title: 'Seasonal Dining & Afternoon Tea',
    subtitle: 'The Orangery Dining Room',
    durationSeconds: 10,
    image: MEDIA_ASSETS.diningBistro,
    imageAlt: 'Bright limestone dining room laid with ivory linens and fresh flowers',
    caption:
      'Fresh local Somerset produce, cherished family recipes, and uncrowded tables turn every meal into a warm shared occasion.',
  },
  {
    id: 'chap-4',
    index: '04',
    title: 'Private Suites & Lavender Patios',
    subtitle: 'Lavender Terrace',
    durationSeconds: 10,
    image: MEDIA_ASSETS.suiteBedroom,
    imageAlt: 'Spacious accessible private care suite opening onto a lavender terrace',
    caption:
      'Thoughtfully proportioned accessible suites blend discreet safety with calm natural oak, soft textiles, and direct garden air.',
  },
  {
    id: 'chap-5',
    index: '05',
    title: 'Music, Friendship & Community',
    subtitle: 'The Grand Piano Drawing Room',
    durationSeconds: 10,
    image: MEDIA_ASSETS.communityMusic,
    imageAlt: 'Residents smiling around a grand piano with afternoon tea',
    caption:
      'Live music therapy, visiting local pupils, and lifelong clubs keep mind, body, and spirit flourishing every day of the week.',
  },
];

export const RETIREMENT_RESIDENCES: RetirementResidence[] = [
  {
    id: 'ret-1',
    title: 'Mornings in the Courtyard & Gardens',
    category: 'Independent Apartments',
    location: '08:00 – 11:30 · Daily',
    priceFrom: 'Fresh coffee & morning papers',
    summary:
      'Unhurried breakfast in bed or beside the conservatory window, gentle guided garden strolls, chair yoga, and quiet time watching the birds in our Bath stone courtyard.',
    amenities: ['Step-free lavender walking paths', 'Daily newspapers & radio room', 'Optional morning physiotherapy', 'Garden benches in sun & shade'],
    image: MEDIA_ASSETS.retirementCourtyard,
    imageAlt: 'Cotswold stone courtyard surrounded by lavender gardens at Aurelia House',
  },
  {
    id: 'ret-2',
    title: 'Seasonal Dining & Family Tea',
    category: 'Assisted Living',
    location: '12:30 – 17:00 · Orangery',
    priceFrom: 'Chef-prepared fresh daily',
    summary:
      'Our head chef prepares balanced, comforting British classics using local Somerset produce—with dietary needs respected gracefully and family always welcome at the table.',
    amenities: ['Three freshly cooked meals daily', 'Homemade scones at afternoon tea', 'Private family celebration room', 'Hydration stations throughout'],
    image: MEDIA_ASSETS.diningBistro,
    imageAlt: 'Bright dining room and tea lounge inside Aurelia House',
  },
  {
    id: 'ret-3',
    title: 'Calm Evenings & Restorative Sleep',
    category: 'Retirement Villages',
    location: '17:30 Onward · Private Suites',
    priceFrom: '24-hour discreet reassurance',
    summary:
      'Soft evening lighting supports healthy circadian rhythms. Enjoy a fireside film, herbal tea, or music recital before retiring to your own peaceful suite.',
    amenities: ['Circadian warm dimmed lighting', 'Discreet acoustic soundproofing', 'Quiet nurse call reassurance', 'Warm supper & bedtime tea'],
    image: MEDIA_ASSETS.suiteBedroom,
    imageAlt: 'Calm private bedroom suite with warm timber and terrace access',
  },
];

export const COMMUNITY_PROGRAMS: CommunityProgram[] = [
  {
    id: 'com-1',
    title: 'Music & Memory Therapy',
    schedule: 'Tuesdays & Fridays · 14:30',
    audience: 'Open to residents & visiting families',
    summary:
      'Qualified music therapists lead warm piano recitals and familiar singing circles proven to soothe anxiety and spark cherished memories.',
  },
  {
    id: 'com-2',
    title: 'Family Carers Coffee Morning',
    schedule: 'Every Wednesday · 10:30',
    audience: 'Open to local carers in Bath',
    summary:
      'A calm, welcoming table for relatives caring for loved ones at home to share tea, rest, and warm conversation with our nursing team.',
  },
  {
    id: 'com-3',
    title: 'Intergenerational Storytelling',
    schedule: 'First Saturday monthly · 10:30',
    audience: 'Local Bath primary school & families',
    summary:
      'Residents share local history, crafts, and favourite stories alongside visiting pupils over warm scones and afternoon tea.',
  },
  {
    id: 'com-4',
    title: 'Later-Life Advice & Funding Chats',
    schedule: 'Monday – Saturday · 09:00–17:30',
    audience: 'Confidential plain-English guidance',
    summary:
      'Clear answers on care home fees, NHS Continuing Healthcare, Power of Attorney, and moving smoothly into residential or respite care.',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    id: 'faq-1',
    question: 'How quickly can we visit Aurelia House for tea?',
    answer:
      'We welcome private visits seven days a week with zero obligation or sales pressure. Use the two-step Book a Visit button on any page, or call our Home Manager directly on 01225 480 214.',
  },
  {
    id: 'faq-2',
    question: 'Do you support NHS Continuing Healthcare and local authority funding?',
    answer:
      'Yes. We welcome both self-funded residents and those supported by NHS Continuing Healthcare or Bath & North East Somerset council assessments, and we explain every figure clearly in writing before anyone moves in.',
  },
  {
    id: 'faq-3',
    question: 'Can my loved one stay for a short respite break first?',
    answer:
      'Absolutely. Flexible one- to four-week respite stays let your family member experience our warm staff, dining, and gardens at their own pace—perfect for recovery or a trial stay.',
  },
  {
    id: 'faq-4',
    question: 'Are visiting hours restricted or can family come anytime?',
    answer:
      'Aurelia House is your loved one’s home, so there are no rigid visiting bells. Partners, children, grandchildren, and well-behaved dogs are warmly welcome whenever suits your family.',
  },
  {
    id: 'faq-5',
    question: 'Can residents bring their own armchair, photographs, and keepsakes?',
    answer:
      'Yes—we actively encourage it! Familiar lamps, favourite prints, quilts, and photographs turn a suite into a deeply comforting personal home from day one.',
  },
];

export const GOVERNANCE_METRICS = [
  { value: '9.9 / 10', label: 'Family Review Score', context: '486 verified resident reviews' },
  { value: 'Outstanding', label: 'CQC Inspection Rating', context: 'Safe, caring & well-led' },
  { value: '1 : 4', label: 'Daytime Carer Ratio', context: 'Dedicated named key carers' },
  { value: '32 Years', label: 'Serving Bath Families', context: 'Independent & family-run ethos' },
];
