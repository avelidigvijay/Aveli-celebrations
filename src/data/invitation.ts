export interface InvitationEvent {
  id: string;
  title: string;
  time: string;
  subtitle?: string;
  description: string;
  icon: "home" | "flame" | "baby" | "sparkles" | "heart";
}

export interface CulturalProgram {
  id: string;
  category: string;
  icon: "mic" | "music" | "smile" | "sparkles" | "star" | "disc";
  performers: string[];
  note?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: "Family" | "House" | "Children" | "Celebrations";
  image: string;
  isPlaceholder: boolean;
}

/**
 * Authoritative invitation data transcribed directly from:
 * "AVELIs Invitation - 2nd Jan 2027 @DNR warangal-English.pdf"
 *
 * Update performer details, gallery photographs, or map links here
 * as needed — all components read from this single source of truth.
 */
export const INVITATION_DATA = {
  brand: "AVELI'S",
  title: "Invitation",
  fullTitle: "AVELI'S Invitation",
  mantra: "|| Om Shri Ganeshaya Namah ||",
  blessingsLines: [
    "With the blessings of Smt. Padma Aveli & Late Bujanga Rao,",
    "Late Smt. & Sri Aveli Amrutha Bai - Pedda Buchanna.",
  ],
  welcomeMessage:
    "With hearts full of gratitude and joy, we warmly invite you and your family to grace our cherished celebrations at Padma Nilayam. Your presence and blessings will make these auspicious moments truly unforgettable.",
  dateDisplay: "Saturday, 2nd January 2027",
  shortDate: "2 January 2027",
  dayOfWeek: "Saturday",
  // Exact IST start time of the Housewarming ceremony from the PDF
  countdownTargetISO: "2027-01-02T03:45:00+05:30",

  auspiciousEvents: [
    {
      id: "housewarming",
      title: "Housewarming",
      time: "3:45 A.M.",
      subtitle: "On Saturday, 2nd January 2027, at 3:45 A.M.",
      description:
        "Sacred Gruhapravesam welcoming peace, prosperity, and divine grace into our new home, Padma Nilayam.",
      icon: "home",
    },
    {
      id: "sudarshana-homam",
      title: "Sudarshana Homam",
      time: "6:00 A.M.",
      description:
        "An auspicious Vedic fire ritual invoking protection, harmony, and blessings for the entire family.",
      icon: "flame",
    },
    {
      id: "naming-ear-piercing",
      title: "Naming Ceremony & Ear Piercing Ceremony of Our Younger Son & Daughter",
      time: "8:30 A.M.",
      description:
        "Celebrating traditional Namakaranam & Karnavedha samskaras to bless our little ones with health and wisdom.",
      icon: "baby",
    },
    {
      id: "laxminarayana-kalyanam",
      title: "Sri Laxminarayana Kalyanam",
      time: "9:30 A.M.",
      description:
        "Divine celestial wedding ceremony honoring Lord Laxminarayana, filling the home with devotion and abundance.",
      icon: "sparkles",
    },
    {
      id: "theertha-prasadam",
      title: "Theertha Prasadam",
      time: "11:00 A.M.",
      description:
        "Sharing sacred offerings and warm blessings with all beloved guests, relatives, and friends.",
      icon: "heart",
    },
  ] satisfies InvitationEvent[],

  birthday: {
    heading: "Birthday Celebrations",
    subtitle: "Of our younger son & daughter",
    partyHeading: "Birthday Party",
    partyStartTime: "Starts from 4:00 P.M.",
    programHeading: "Cultural Programs",
    startTime: "Starts from 4:15 P.M.",
    intro:
      "Join us for an unforgettable evening of music, laughter, dance, and joyous celebration on stage.",
  },

  culturalPrograms: [
    {
      id: "anchoring",
      category: "Anchoring",
      icon: "mic",
      performers: ["Jordar Sujatha (Save the Tigers Fame)"],
    },
    {
      id: "folk-dance",
      category: "Folk Dance Performance",
      icon: "sparkles",
      performers: ["Janu Lyri (Shenigechenla Song Fame)"],
    },
    {
      id: "folk-songs",
      category: "Folk Songs",
      icon: "music",
      performers: [
        "Prabha (Ranu Bombay Ki Ranu Fame)",
        "Mamata Ramesh (Perugalla Peddireddy Song Fame)",
        "Sirisha (Bavalla Bavalla Song Fame)",
      ],
    },
    {
      id: "comedy-skits",
      category: "Comedy Skits",
      icon: "smile",
      performers: ["Jabardast Team (Ramu, Tsunami Sudhakar, Vinod, Rajamouli)"],
    },
    {
      id: "film-devotional-songs",
      category: "Film & Devotional Songs",
      icon: "disc",
      performers: ["Manisha Arts (Madhu Bapu)"],
    },
    {
      id: "film-dance",
      category: "Film Dance Performance",
      icon: "star",
      performers: ["Mounika (Dee Program Fame)"],
    },
  ] satisfies CulturalProgram[],

  venue: {
    heading: "Venue",
    residenceTitle: "At Our Residence (Padma Nilayam)",
    addressLines: [
      "Devunoor Village,",
      "Dharmasagar Mandal,",
      "Warangal District.",
    ],
    mapQuery: "2CQF+Q7, Devunoor, Telangana 506371",
    // Exact Devunoor venue pin (18.0394388, 79.4225424 / 2CQF+Q7) — no env-var override so stale Vercel settings cannot replace it
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=18.039438774111986,79.42254242846094",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d948.423287146612!2d79.42254242846094!3d18.039438774111986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a334c8148206c27%3A0xcedb2b74d40d8e36!2s2CQF%2BQ7%2C%20Devunoor%2C%20Telangana!5e0!3m2!1sen!2sin!4v1797855445658!5m2!1sen!2sin",
  },

  hospitality: {
    heading: "Lavish Dinner",
    timing: "From 6:30 P.M. onwards",
    description:
      "Please stay and relish a grand traditional feast prepared with love and warm South Indian hospitality.",
  },

  invitedBy: {
    label: "Invited By",
    names: "Smt. & Sri Mangalagowri-Damodar Rao Aveli",
    roles: [
      "State Official Sr. Spokesperson & Media Convenor",
      "Chairman - Aveli Group",
    ],
  },

  closingMessage:
    "Your esteemed presence, warm wishes, and heartfelt blessings are the greatest gifts we could ask for as we begin this joyful chapter at Padma Nilayam.",
  closingGreeting: "We look forward to welcoming you",

  galleryItems: [
    {
      id: "house-entrance",
      title: "Padma Nilayam",
      caption: "Traditional entrance adorned with marigold & mango leaf toranam",
      category: "House",
      image: "/images/venue-padma-nilayam.jpg",
      isPlaceholder: true,
    },
    {
      id: "sacred-backdrop",
      title: "Auspicious Threshold",
      caption: "Temple-inspired decor welcoming beloved family & friends",
      category: "Family",
      image: "/images/hero-backdrop.jpg",
      isPlaceholder: true,
    },
    {
      id: "festive-stage",
      title: "Evening Stage",
      caption: "Festive setting for Birthday & Cultural Celebrations",
      category: "Celebrations",
      image: "/images/stage-backdrop.jpg",
      isPlaceholder: true,
    },
    {
      id: "traditional-feast",
      title: "Festive Hospitality",
      caption: "Warm South Indian hospitality & traditional banana-leaf feast",
      category: "Children",
      image: "/images/feast-illustration.jpg",
      isPlaceholder: true,
    },
  ] satisfies GalleryItem[],
};
