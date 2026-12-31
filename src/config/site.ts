import { FaLinkedin } from "react-icons/fa6";
import { SiCodeforces, SiGithub, SiLeetcode } from "react-icons/si";
import type { SocialLink } from "@/types";

export const siteConfig = {
  name: "Shalu Kumari",
  jobTitle: "Full-stack developer",
  description:
    "Shalu Kumari is a freelance full-stack developer who designs and builds websites and Android apps.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://shalu.pixbit.me",
  email: "shalukumari93129@gmail.com",
  phone: "+91 6200457091",
  resumeUrl:
    "https://drive.google.com/file/d/1SMbijx5eAeLnh3iPTSTVzZnWZkeCz0Hq/view?usp=sharing",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/ShaluKasera", icon: SiGithub },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shalu-kumari-836809310/",
    icon: FaLinkedin,
  },
  { label: "LeetCode", href: "https://leetcode.com/u/Shalu_Kasera", icon: SiLeetcode },
  { label: "Codeforces", href: "https://codeforces.com/profile/Shaluk", icon: SiCodeforces },
];
