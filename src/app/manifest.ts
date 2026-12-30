import type { MetadataRoute } from "next";

import weddingData from "@/data/wedding";
import { allCouples, wedsName } from "@/lib/couples";

const { couples, dateRange } = weddingData;

/**
 * Web app manifest: names the invitation properly when a guest adds it to
 * their home screen, and gives search engines one more consistent signal.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${allCouples(couples)} — Wedding Invitation`,
    short_name: couples.map(({ groom }) => groom.shortName).join(" & ") + " Weddings",
    description: `${allCouples(couples, wedsName)} · ${dateRange}`,
    start_url: "/",
    display: "standalone",
    background_color: "#fdf6ee",
    theme_color: "#6b0f1a",
    lang: "en-IN",
    categories: ["lifestyle", "events"],
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
