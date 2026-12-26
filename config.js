// ============================================================
// ReviewBoost — EDIT EVERYTHING HERE
// Andrew: rename the brand, set the real contact email, and
// adjust prices in this one file. The whole site updates.
// ============================================================
window.SITE_CONFIG = {
  brandName: "ReviewBoost",
  tagline: "Google profile fix-up and review generation for local businesses",
  contactEmail: "hello@example.com", // TODO: replace with real inbox before publishing
  bookingUrl: "",
  turnaround: "Profile cleanup in about a week",
  packages: [
    {
      name: "Setup",
      price: 150,
      unit: "one-time",
      blurb: "A one-time cleanup so your Google profile looks as good as your work.",
      features: ["Profile cleanup: hours, services, categories", "Photo tidy-up and cover photo", "Review QR card design (print-ready)", "Review request text/email templates", "Written summary of what changed"]
    },
    {
      name: "Bundle",
      price: 150,
      unit: "setup + $49/mo",
      blurb: "Setup plus ongoing growth — first month of Growth included.",
      popular: true,
      features: ["Everything in Setup", "First month of Growth included", "Then $49/month, cancel anytime", "Review replies handled for you", "Monthly Google post"]
    },
    {
      name: "Growth",
      price: 49,
      unit: "per month",
      blurb: "Ongoing review and profile care after setup. Cancel anytime.",
      features: ["We reply to new reviews", "Monthly Google post (offer, update, photo)", "Hours and info kept up to date", "Simple monthly summary", "No long contract"]
    }
  ]
};
