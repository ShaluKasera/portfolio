import type { SkillGroup } from "@/types";

export const about = {
  headline: ["I like taking an idea", "all the way to live."],
  intro:
    "I'm Shalu Kumari, a full-stack developer. I design interfaces, build them, and connect them to the systems that make them work.",
  story: [
    "My projects have covered a candle store, an astrology platform with its own Android app, a legal document tool and the website of a student society that teaches children. Each one meant learning how someone else's work really works before writing any code.",
    "I'm studying Computer Science and Technology at the Indian Institute of Engineering Science and Technology, Shibpur. Alongside my degree I take on freelance projects and solve programming problems on LeetCode and Codeforces.",
  ],
  portrait: {
    src: "/images/portrait.webp",
    alt: "Portrait of Shalu Kumari",
    width: 746,
    height: 933,
  },
};

export const skillGroups: SkillGroup[] = [
  { title: "Design", skills: ["Figma", "UI design", "UX design", "Responsive design"] },
  {
    title: "Frontend",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Motion"],
  },
  { title: "Mobile", skills: ["React Native", "Kotlin", "Android"] },
  { title: "Backend", skills: ["Node.js", "Redis", "Razorpay"] },
  { title: "Database", skills: ["MySQL", "MongoDB", "Supabase"] },
  { title: "Hosting and media", skills: ["AWS", "Cloudinary"] },
];

export const education = [
  {
    title: "B.Tech, Computer Science and Technology",
    place: "Indian Institute of Engineering Science and Technology, Shibpur",
    period: "2023 to 2027 (expected)",
  },
];
