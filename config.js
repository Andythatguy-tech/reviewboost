// ============================================================
// ReviewBoost — EDIT EVERYTHING HERE
// Andrew: rename the brand, set the real contact email, and
// adjust prices in this one file. The whole site updates.
// ============================================================
window.SITE_CONFIG = {
  brandName: "ReviewBoost",
  tagline: "Google profile fix-up and review generation for local businesses",
  contactEmail: "andrewmickael274@gmail.com",
  bookingUrl: "",
  turnaround: "Profile cleanup in about a week",
  packages: [
    {
      name: "Setup",
      price: 150,
      unit: "one-time",
      blurb: "A one-time cleanup so your Google profile looks as good as your work.",
      features: ["Full profile cleanup: hours, services, categories", "Photo tidy-up and cover photo", "Review QR card PDF (print-ready)", "Review request text/email templates", "Before-and-after report of every change", "Setup can be split: $75 + $75"]
    },
    {
      name: "Bundle",
      price: 150,
      unit: "setup, 1st month incl.",
      blurb: "Start here: $150 covers setup and your first month of care. Then $49/month, cancel anytime.",
      popular: true,
      features: ["Everything in Setup", "First month of monthly care included", "Then $49/month, locked for 12 months — cancel anytime", "Setup can be split: $75 + $75", "4 posts a month + review replies within 2 business days", "You keep ownership — manager access only, never owner"]
    },
    {
      name: "Growth",
      price: 49,
      unit: "per month",
      blurb: "Done-for-you monthly care after setup. Most services charge $150–$300/month; software alone can cost this much.",
      features: ["4 Google posts every month", "Replies to new reviews within 2 business days", "Profile upkeep: hours, info and photos checked", "Simple monthly summary", "$49 rate locked for your first 12 months", "Cancel anytime — no long contract"]
    }
  ]
};
