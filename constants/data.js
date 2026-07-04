// Central data file for the dental clinic landing page

export const LOGO_URL = "/logo/logo.png";

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Dentists', href: '#dentists' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_IMAGE = 'https://images.pexels.com/photos/19976560/pexels-photo-19976560.jpeg';

export const HERO_STATS = [
  { id: 1, value: '4.9/5', label: 'Google Rating', icon: 'Star', color: 'blue' },
  { id: 2, value: '15,000+', label: 'Happy Patients', icon: 'Users', color: 'teal' },
  { id: 3, value: '20+', label: 'Years Experience', icon: 'ShieldCheck', color: 'violet' },
  { id: 4, value: 'Same-Day', label: 'Emergency Care', icon: 'Clock', color: 'rose' },
];

export const HERO_AVATARS = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1542596594-649edbc13630?w=80&h=80&fit=crop&crop=face',
];

export const FEATURE_STRIP = [
  { icon: 'Sparkles', title: 'Advanced Technology', desc: 'Modern equipment for precise treatment' },
  { icon: 'ShieldCheck', title: 'Expert Dentists', desc: 'Highly qualified & experienced team' },
  { icon: 'Heart', title: 'Comfort & Care', desc: 'Gentle approach for a stress-free experience' },
  { icon: 'CalendarDays', title: 'Flexible Scheduling', desc: 'Convenient appointments that fit your life' },
];

export const SERVICES = [
  { title: 'Cosmetic Dentistry', desc: 'Transform your smile with veneers, contouring and aesthetic treatments.', icon: 'Sparkles', gradient: 'from-blue-500 to-cyan-500' },
  { title: 'Dental Implants', desc: 'Permanent, natural-looking replacements for missing teeth.', icon: 'Wrench', gradient: 'from-violet-500 to-blue-500' },
  { title: 'Teeth Whitening', desc: 'Professional whitening for a brighter, radiant smile.', icon: 'Star', gradient: 'from-cyan-500 to-teal-500' },
  { title: 'Root Canal', desc: 'Pain-free, microscopic endodontic treatment.', icon: 'Activity', gradient: 'from-rose-500 to-pink-500' },
  { title: 'Orthodontics', desc: 'Braces, aligners and Invisalign for perfectly aligned teeth.', icon: 'Smile', gradient: 'from-teal-500 to-emerald-500' },
  { title: 'Pediatric Dentistry', desc: 'Gentle, kid-friendly care for growing smiles.', icon: 'HeartHandshake', gradient: 'from-amber-500 to-orange-500' },
  { title: 'Veneers', desc: 'Ultra-thin porcelain shells crafted for a picture-perfect finish.', icon: 'Layers', gradient: 'from-fuchsia-500 to-violet-500' },
  { title: 'Emergency Care', desc: 'Same-day urgent dental treatment when you need it most.', icon: 'AlarmClock', gradient: 'from-blue-600 to-indigo-600' },
];

export const DENTISTS = [
  {
    name: 'Dr. Michael Anderson',
    role: 'Dental Implantologist',
    experience: '10+ Years Experience',
    specialty: 'Advanced Implantology',
    education: 'University of Michigan',
    image: 'https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg',
    badge: 'Implant Specialist',
    badgeGradient: 'from-violet-500 to-purple-600',
    cardTint: 'from-violet-50 to-blue-50',
    icon: 'Tooth',
    accent: 'violet',
  },
  {
    name: 'Dr. Sarah Mitchell',
    role: 'Cosmetic Dentist',
    experience: '8+ Years Experience',
    specialty: 'Smile Design Expert',
    education: 'NYU College of Dentistry',
    image: 'https://images.pexels.com/photos/5355860/pexels-photo-5355860.jpeg',
    badge: 'Cosmetic Expert',
    badgeGradient: 'from-blue-500 to-cyan-500',
    cardTint: 'from-blue-50 to-cyan-50',
    icon: 'Sparkles',
    accent: 'blue',
  },
  {
    name: 'Dr. David Thompson',
    role: 'Endodontist',
    experience: '12+ Years Experience',
    specialty: 'Microscopic Root Canal',
    education: 'Harvard School of Dental Medicine',
    image: 'https://images.pexels.com/photos/37458044/pexels-photo-37458044.jpeg',
    badge: 'Root Canal Specialist',
    badgeGradient: 'from-violet-500 to-fuchsia-600',
    cardTint: 'from-violet-50 to-fuchsia-50',
    icon: 'Activity',
    accent: 'violet',
  },
  {
    name: 'Dr. Emily Carter',
    role: 'Orthodontist',
    experience: '9+ Years Experience',
    specialty: 'Invisalign Certified',
    education: 'University of California',
    image: 'https://images.pexels.com/photos/34007058/pexels-photo-34007058.jpeg',
    badge: 'Orthodontic Specialist',
    badgeGradient: 'from-cyan-500 to-blue-500',
    cardTint: 'from-cyan-50 to-blue-50',
    icon: 'Smile',
    accent: 'blue',
  },
];

export const BEFORE_AFTER = [
  {
    title: 'Smile Makeover',
    desc: 'Complete cosmetic transformation using porcelain veneers.',
    category: 'Cosmetic',
    image: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1200',
  },
  {
    title: 'Teeth Whitening',
    desc: 'Professional whitening for a radiant new look.',
    category: 'Whitening',
    image: 'https://images.pexels.com/photos/3762453/pexels-photo-3762453.jpeg',
  },
  {
    title: 'Invisalign Journey',
    desc: 'Perfectly aligned smile with clear aligners.',
    category: 'Orthodontics',
    image: 'https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2?w=1200',
  }
];

export const BEFORE_AFTER_CATEGORIES = ['All', 'Cosmetic', 'Whitening', 'Orthodontics', 'Implants'];

// span options: 'big' (wide + tall), 'wide' (horizontal), 'tall' (vertical), '' (square/normal)
// These map to responsive col/row spans in Gallery.jsx so the layout adapts automatically on mobile & desktop.
export const GALLERY = [
  { src: 'https://images.pexels.com/photos/5619462/pexels-photo-5619462.jpeg', label: 'Clinic Interior', span: 'big' },
  { src: 'https://images.pexels.com/photos/16571733/pexels-photo-16571733.jpeg', label: 'Reception', span: '' },
  { src: 'https://images.pexels.com/photos/305567/pexels-photo-305567.jpeg', label: 'Treatment Room', span: 'tall' },
  { src: 'https://images.pexels.com/photos/6812463/pexels-photo-6812463.jpeg', label: 'Advanced Equipment', span: 'tall' },
  { src: 'https://images.pexels.com/photos/7789651/pexels-photo-7789651.jpeg', label: 'Digital X-Ray', span: 'wide' },
  { src: 'https://images.pexels.com/photos/7800666/pexels-photo-7800666.jpeg', label: 'Patient Experience', span: '' },
  { src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200', label: 'Consultation Area', span: 'wide' },
  { src: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg', label: 'Sterilization Unit', span: '' },
];

export const TESTIMONIALS = [
  {
    name: 'Emma Wilson',
    treatment: 'Cosmetic Veneers',
    rating: 5,
    review: 'Absolutely life-changing experience. My new smile looks completely natural and the entire team made me feel comfortable throughout.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'James Carter',
    treatment: 'Dental Implants',
    rating: 5,
    review: 'Professional, painless and precise. I finally have confidence in my smile again. Worth every single moment.',
    image: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Sophia Martinez',
    treatment: 'Invisalign',
    rating: 5,
    review: 'The team walked me through every step. Modern technology with a truly caring touch. Highly recommend to anyone.',
    image: 'https://images.unsplash.com/photo-1542596594-649edbc13630?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Liam Thompson',
    treatment: 'Teeth Whitening',
    rating: 5,
    review: 'Fantastic results in a single session. The clinic is beautiful and the staff is genuinely kind and professional.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Olivia Bennett',
    treatment: 'Smile Makeover',
    rating: 5,
    review: 'A premium experience from start to finish. My smile has never looked better and I felt cared for throughout.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Noah Roberts',
    treatment: 'Root Canal',
    rating: 5,
    review: 'I was terrified of the procedure but the team made it painless and easy. Incredible expertise and comfort.',
    image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&h=200&fit=crop&crop=face',
  },
];

export const CTA_IMAGE = 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=1200';