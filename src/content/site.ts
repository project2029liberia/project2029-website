export const site = {
  name: "Project 2029",
  signOff: "Our future. Our voices. Our seat at the table.",
  description: "Project 2029 is a youth-led legislative leadership movement committed to advancing a new generation of leadership, meaningful youth representation, and democratic accountability in Liberia.",
  attribution: "A flagship initiative of the Youth Legislative Leadership and Accountability Initiative (YOLLAI).",
  nonPartisan: "Project 2029 does not endorse any candidate or party.",
} as const;

/** The team's public Google Form. Only the responder link belongs here, never the editor link. */
export const membershipFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSd-IkSv4h2JgFaQfgys4zb8HfiggGwsvCqCKRlKzS1RdCQnjA/viewform";

/**
 * The team's YouTube channel id (starts "UC"). The video player fills itself from it.
 * The YOUTUBE_CHANNEL_ID environment variable overrides this.
 */
export const youtubeChannelId: string = "UCAr6HPQ1kYf0txyGfrKXyog"; // youtube.com/@Project2029Liberia

export const socialLinks = [
  { name: "Facebook", handle: "Project 2029", href: "https://www.facebook.com/share/1CkPzF6xfC/" },
  { name: "Instagram", handle: "@project2029_lib", href: "https://www.instagram.com/project2029_lib" },
  { name: "YouTube", handle: "@Project2029Liberia", href: "https://www.youtube.com/@Project2029Liberia" },
] as const;

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Project 2029" },
  { href: "/pillars", label: "Our Pillars" },
  { href: "/youth-voices", label: "Youth Voices" },
  { href: "/resources", label: "Resources" },
  { href: "/gallery-video", label: "Gallery & Video" },
  { href: "/get-involved", label: "Get Involved" },
] as const;
