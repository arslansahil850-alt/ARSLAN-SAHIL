
export default function manifest() {
  return {
    name: "ARSLAN SAHIL | Personal Portfolio",
    short_name: "ARSLAN SAHIL",
    description: "Personal portfolio of ARSLAN SAHIL.",
    start_url: "/",
    display: "standalone",
    background_color: "#080810",
    theme_color: "#080810",
    orientation: "portrait",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/images/logo.webp",
        sizes: "308x284",
        type: "image/webp",
        purpose: "any",
      },
    ],
  };
}
