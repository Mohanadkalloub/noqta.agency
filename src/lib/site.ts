// Central place for business details and links.
export const site = {
  name: "Noqta",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  phone: "+970 56 707 2026",
  whatsapp: "https://api.whatsapp.com/send?phone=970567072026",
  calendly: "https://calendly.com/noqta_arab/new-meeting",
  platforms: [
    { id: "youtube", label: "YouTube", handle: "@noqtaarab", href: "https://www.youtube.com/@noqtaarab" },
    { id: "instagram", label: "Instagram", handle: "@noqta.arab", href: "https://www.instagram.com/noqta.arab/" },
    { id: "tiktok", label: "TikTok", handle: "@noqta.arab", href: "https://www.tiktok.com/@noqta.arab" },
    { id: "x", label: "X", handle: "@noqtaarab", href: "https://x.com/noqtaarab" },
    { id: "threads", label: "Threads", handle: "@noqta.arab", href: "https://www.threads.com/@noqta.arab" },
  ],
};
