export const INITIAL_CATEGORIES = [
  { id: 'cat-music', name: 'Music', description: 'Live concerts, festivals, and acoustic nights' },
  { id: 'cat-tech', name: 'Technology', description: 'Conferences, summits, and developer meetups' },
  { id: 'cat-workshop', name: 'Workshops', description: 'Hands-on training and skill-building sessions' },
  { id: 'cat-business', name: 'Business', description: 'Networking, leadership, and corporate events' },
  { id: 'cat-sports', name: 'Sports', description: 'Tournaments, marathons, and athletic events' },
  { id: 'cat-marketing', name: 'Marketing', description: 'Digital marketing, SEO, and growth seminars' }
]

export const INITIAL_USERS = [
  {
    id: 'user-customer-1',
    name: 'Alex Morgan',
    email: 'customer@eventsphere.com',
    password: 'password123',
    role: 'customer',
    phone: '+1 (555) 234-5678',
    city: 'San Francisco, CA',
    status: 'active',
    joinedDate: '2026-01-12'
  },
  {
    id: 'user-customer-2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    password: 'password123',
    role: 'customer',
    phone: '+1 (555) 392-1180',
    city: 'Austin, TX',
    status: 'active',
    joinedDate: '2026-02-04'
  },
  {
    id: 'user-org-1',
    name: 'Daniel Carter',
    organization: 'Horizon Live Events',
    email: 'organizer@eventsphere.com',
    password: 'password123',
    role: 'organizer',
    phone: '+1 (555) 890-4321',
    city: 'New York, NY',
    status: 'active',
    joinedDate: '2025-11-20'
  },
  {
    id: 'user-org-2',
    name: 'Sophia Chen',
    organization: 'TechPulse Global',
    email: 'sophia@techpulse.io',
    password: 'password123',
    role: 'organizer',
    phone: '+1 (555) 643-9902',
    city: 'Seattle, WA',
    status: 'active',
    joinedDate: '2025-12-08'
  },
  {
    id: 'user-admin-1',
    name: 'Elena Brooks',
    email: 'admin@eventsphere.com',
    password: 'password123',
    role: 'admin',
    phone: '+1 (555) 100-0001',
    city: 'Chicago, IL',
    status: 'active',
    joinedDate: '2025-09-01'
  }
]

export const INITIAL_EVENTS = [
  {
    id: 'evt-1',
    title: 'Neon Nights Music Concert',
    category: 'Music',
    date: '2027-01-18',
    time: '19:30',
    location: 'Madison Square Arena, New York',
    city: 'New York',
    price: 85,
    availableTickets: 140,
    totalTickets: 300,
    organizerId: 'user-org-1',
    organizerName: 'Horizon Live Events',
    status: 'approved',
    featured: true,
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
    description:
      'Experience an unforgettable evening of live indie rock, synth-pop, and electronic performances featuring top international touring artists and immersive stage lighting.',
    ticketTypes: [
      { id: 't1', name: 'General Admission', price: 85, quantity: 90 },
      { id: 't2', name: 'VIP Lounge', price: 185, quantity: 50 }
    ]
  },
  {
    id: 'evt-2',
    title: 'Global Technology Conference 2027',
    category: 'Technology',
    date: '2027-02-05',
    time: '09:00',
    location: 'Moscone Center West, San Francisco',
    city: 'San Francisco',
    price: 249,
    availableTickets: 210,
    totalTickets: 500,
    organizerId: 'user-org-2',
    organizerName: 'TechPulse Global',
    status: 'approved',
    featured: true,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    description:
      'Join 2,000+ engineers, founders, and product leaders for two days of keynotes on AI systems, cloud architecture, security, and next-gen developer tools.',
    ticketTypes: [
      { id: 't3', name: 'Standard Pass', price: 249, quantity: 160 },
      { id: 't4', name: 'All-Access Pro', price: 429, quantity: 50 }
    ]
  },
  {
    id: 'evt-3',
    title: 'Java Developer Workshop',
    category: 'Workshops',
    date: '2027-01-24',
    time: '10:00',
    location: 'Innovation Hub, Austin',
    city: 'Austin',
    price: 65,
    availableTickets: 32,
    totalTickets: 80,
    organizerId: 'user-org-2',
    organizerName: 'TechPulse Global',
    status: 'approved',
    featured: true,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
    description:
      'A practical, hands-on workshop covering modern Java 21 features, concurrency, performance tuning, testing best practices, and clean architecture.',
    ticketTypes: [
      { id: 't5', name: 'Workshop Seat', price: 65, quantity: 22 },
      { id: 't6', name: 'Seat + Lab Materials', price: 95, quantity: 10 }
    ]
  },
  {
    id: 'evt-4',
    title: 'Executive Business Meetup',
    category: 'Business',
    date: '2027-02-12',
    time: '18:00',
    location: 'Skyline Tower Hall, Chicago',
    city: 'Chicago',
    price: 45,
    availableTickets: 68,
    totalTickets: 120,
    organizerId: 'user-org-1',
    organizerName: 'Horizon Live Events',
    status: 'approved',
    featured: false,
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    description:
      'Connect with founders, investors, and corporate leaders over curated roundtable discussions, lightning talks, and evening refreshments.',
    ticketTypes: [
      { id: 't7', name: 'Attendee Pass', price: 45, quantity: 68 }
    ]
  },
  {
    id: 'evt-5',
    title: 'Creative Photography Workshop',
    category: 'Workshops',
    date: '2027-02-20',
    time: '11:00',
    location: 'Downtown Arts Studio, Seattle',
    city: 'Seattle',
    price: 55,
    availableTickets: 24,
    totalTickets: 50,
    organizerId: 'user-org-1',
    organizerName: 'Horizon Live Events',
    status: 'approved',
    featured: false,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    description:
      'Master portrait lighting, street composition, and color grading in a guided full-day workshop led by award-winning commercial photographers.',
    ticketTypes: [
      { id: 't8', name: 'Standard Entry', price: 55, quantity: 24 }
    ]
  },
  {
    id: 'evt-6',
    title: 'City Champions Sports Tournament',
    category: 'Sports',
    date: '2027-03-08',
    time: '08:30',
    location: 'Metro Sports Complex, Denver',
    city: 'Denver',
    price: 35,
    availableTickets: 190,
    totalTickets: 400,
    organizerId: 'user-org-1',
    organizerName: 'Horizon Live Events',
    status: 'approved',
    featured: true,
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=900&q=80',
    description:
      'Cheer on regional teams in a thrilling multi-sport championship weekend featuring basketball, 5-a-side football, food trucks, and fan zones.',
    ticketTypes: [
      { id: 't9', name: 'Day Pass', price: 35, quantity: 140 },
      { id: 't10', name: 'Courtside Pass', price: 75, quantity: 50 }
    ]
  },
  {
    id: 'evt-7',
    title: 'Startup Networking Event',
    category: 'Business',
    date: '2027-03-15',
    time: '17:30',
    location: 'Founders Loft, Boston',
    city: 'Boston',
    price: 25,
    availableTickets: 95,
    totalTickets: 150,
    organizerId: 'user-org-2',
    organizerName: 'TechPulse Global',
    status: 'pending',
    featured: false,
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    description:
      'Meet early-stage founders, angel investors, and product builders for live startup pitches, speed networking, and Q&A sessions.',
    ticketTypes: [
      { id: 't11', name: 'Founder Ticket', price: 25, quantity: 95 }
    ]
  },
  {
    id: 'evt-8',
    title: 'Digital Marketing Seminar',
    category: 'Marketing',
    date: '2027-03-22',
    time: '13:00',
    location: 'Grand Plaza Center, Los Angeles',
    city: 'Los Angeles',
    price: 75,
    availableTickets: 112,
    totalTickets: 200,
    organizerId: 'user-org-2',
    organizerName: 'TechPulse Global',
    status: 'approved',
    featured: false,
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    description:
      'Learn actionable strategies for paid social, SEO, conversion optimization, and analytics from growth leaders scaling consumer and B2B brands.',
    ticketTypes: [
      { id: 't12', name: 'Seminar Pass', price: 75, quantity: 82 },
      { id: 't13', name: 'VIP + Recording', price: 120, quantity: 30 }
    ]
  }
]

export const INITIAL_BOOKINGS = [
  {
    id: 'EVT-2026-104821',
    eventId: 'evt-1',
    eventTitle: 'Neon Nights Music Concert',
    eventDate: '2027-01-18',
    eventLocation: 'Madison Square Arena, New York',
    userId: 'user-customer-1',
    customerName: 'Alex Morgan',
    customerEmail: 'customer@eventsphere.com',
    ticketType: 'General Admission',
    quantity: 2,
    unitPrice: 85,
    totalPrice: 170,
    status: 'confirmed',
    bookedAt: '2026-12-10'
  },
  {
    id: 'EVT-2026-209341',
    eventId: 'evt-2',
    eventTitle: 'Global Technology Conference 2027',
    eventDate: '2027-02-05',
    eventLocation: 'Moscone Center West, San Francisco',
    userId: 'user-customer-1',
    customerName: 'Alex Morgan',
    customerEmail: 'customer@eventsphere.com',
    ticketType: 'Standard Pass',
    quantity: 1,
    unitPrice: 249,
    totalPrice: 249,
    status: 'confirmed',
    bookedAt: '2026-12-14'
  },
  {
    id: 'EVT-2026-308112',
    eventId: 'evt-3',
    eventTitle: 'Java Developer Workshop',
    eventDate: '2027-01-24',
    eventLocation: 'Innovation Hub, Austin',
    userId: 'user-customer-2',
    customerName: 'Priya Sharma',
    customerEmail: 'priya@example.com',
    ticketType: 'Workshop Seat',
    quantity: 2,
    unitPrice: 65,
    totalPrice: 130,
    status: 'confirmed',
    bookedAt: '2026-12-18'
  },
  {
    id: 'EVT-2026-412009',
    eventId: 'evt-6',
    eventTitle: 'City Champions Sports Tournament',
    eventDate: '2027-03-08',
    eventLocation: 'Metro Sports Complex, Denver',
    userId: 'user-customer-2',
    customerName: 'Priya Sharma',
    customerEmail: 'priya@example.com',
    ticketType: 'Day Pass',
    quantity: 3,
    unitPrice: 35,
    totalPrice: 105,
    status: 'confirmed',
    bookedAt: '2026-12-21'
  },
  {
    id: 'EVT-2026-512890',
    eventId: 'evt-4',
    eventTitle: 'Executive Business Meetup',
    eventDate: '2027-02-12',
    eventLocation: 'Skyline Tower Hall, Chicago',
    userId: 'user-customer-1',
    customerName: 'Alex Morgan',
    customerEmail: 'customer@eventsphere.com',
    ticketType: 'Attendee Pass',
    quantity: 1,
    unitPrice: 45,
    totalPrice: 45,
    status: 'cancelled',
    bookedAt: '2026-12-02'
  }
]

export const MONTHLY_REVENUE_DATA = [
  { month: 'Jul', revenue: 4200, bookings: 54 },
  { month: 'Aug', revenue: 5800, bookings: 72 },
  { month: 'Sep', revenue: 6900, bookings: 88 },
  { month: 'Oct', revenue: 8400, bookings: 110 },
  { month: 'Nov', revenue: 11200, bookings: 145 },
  { month: 'Dec', revenue: 14800, bookings: 186 }
]

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Booking Confirmed',
    message: 'Your booking EVT-2026-104821 for Neon Nights Music Concert is confirmed.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 'notif-2',
    title: 'Event Pending Approval',
    message: 'Startup Networking Event is waiting for admin review.',
    time: '1 day ago',
    read: false
  },
  {
    id: 'notif-3',
    title: 'Welcome to EventSphere',
    message: 'Explore top concerts, conferences, and workshops happening near you.',
    time: '3 days ago',
    read: true
  }
]
