import type { MetadataRoute } from "next";

/** Lets a phone put the app on its home screen, where it opens without the bars of the browser. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dhap 90",
    short_name: "Dhap 90",
    description: "A 90-day IELTS study plan in English and Bangla.",
    id: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f7fc",
    theme_color: "#f4f7fc",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
