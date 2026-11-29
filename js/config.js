/* =====================================================================
   WEDDING DETAILS — edit everything in this one file.
   All names, dates and venues below are placeholders.
   ===================================================================== */
window.WEDDING = {
  groom: "Aarav",
  bride: "Siya",

  // Shown on the entry screen and hero
  dateText: "27 February 2027",

  // Used by the countdown (local time of the guest's phone). Format: YYYY-MM-DDTHH:MM:SS
  countdownTo: "2027-02-27T19:30:00",

  // Entry screen photo. Leave "" to use the illustrated couple.
  // Example: "images/couple.jpg" (put the file in an images/ folder next to index.html)
  entryPhoto: "images/couple-walk.jpg",

  // Real Ram Mandir photo used in the opening scene (credited in the footer)
  templePhoto: "images/ram-mandir.jpg",

  // Background music. Replace music/bhajan.mp3 with your own bhajan, or point this to another file.
  music: "music/bhajan.mp3",

  // ---------- Invitation card ----------
  blessingsFrom: [
    "Late Shri Ramchandra Sharma & Late Smt. Kaushalya Sharma",
    "Late Shri Raghunath Verma & Late Smt. Janaki Verma"
  ],
  familyName: "Sharma",
  groomLineage: [
    "G/S/o. Shri Mahesh Sharma & Smt. Sunita Sharma",
    "S/o. Shri Rajesh Sharma & Smt. Anjali Sharma"
  ],
  brideLineage: [
    "D/o. Shri Vikram Verma & Smt. Meera Verma"
  ],

  // ---------- A Journey of Celebration ----------
  events: [
    { name: "Haldi",            date: "Thursday, 25 Feb 2027", time: "10:00 AM onwards", venue: "Sharma Niwas, Ayodhya" },
    { name: "Mehendi",          date: "Thursday, 25 Feb 2027", time: "4:00 PM onwards",  venue: "Sharma Niwas, Ayodhya" },
    { name: "Sangeet Night",    date: "Friday, 26 Feb 2027",   time: "7:30 PM onwards",  venue: "Saryu Palace Lawns, Ayodhya" },
    { name: "Wedding",          date: "Saturday, 27 Feb 2027", time: "7:30 PM, Pheras at 10:15 PM", venue: "Saryu Palace Lawns, Ayodhya" },
    { name: "Reception",        date: "Sunday, 28 Feb 2027",   time: "8:00 PM onwards",  venue: "Raghukul Banquets, Ayodhya" }
  ],

  // ---------- Meet the Bride & Groom ----------
  groomPhoto: "",   // e.g. "images/groom.jpg"
  bridePhoto: "",   // e.g. "images/bride.jpg"
  groomAbout: "Son of the Sharma family, lover of old songs, long drives and his mother's kheer.",
  brideAbout: "Daughter of the Verma family, a dancer at heart who never misses a sunrise by the river.",
  message: "Our hearts are full and our smiles wide. We can hardly believe this day is almost here. We are ready to begin a lifetime together, and it would not be complete without you by our side. Come, bless us, dance with us and make these memories with us.",

  // ---------- Gallery ----------
  // Add image paths here, e.g. ["images/1.jpg", "images/2.jpg"]. Leave empty for illustrated placeholders.
  gallery: [],

  // ---------- Venue & RSVP ----------
  venue: {
    name: "Saryu Palace Lawns",
    address: "Near Naya Ghat, Ayodhya, Uttar Pradesh 224123",
    mapQuery: "Naya Ghat, Ayodhya"     // what to search on Google Maps
  },
  // WhatsApp number (with country code, digits only) that receives RSVPs. Leave "" to hide the button.
  rsvpWhatsApp: "919999999999",

  closingNote: "With love and blessings, the Sharma & Verma families"
};
