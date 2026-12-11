
import navigation from "@/data/navigation/navigation";
import profile from "@/data/profile/profile";
import socialLinks from "@/data/social/social";

const location = [
  profile.location.city,
  profile.location.region,
  profile.location.country,
].join(", ");

const siteConfig = {
  name: profile.name,
  title: "Personal Portfolio",

  description:
    "Exploring technology, building ideas and creating digital experiences.",

  profile: {
    ...profile,
    location,
  },

  contact: {
    email: profile.email,
    phone: profile.whatsapp.number,
    whatsapp: profile.whatsapp.link,
    location,
  },

  navigation,

  socialLinks,
};

export default siteConfig;
