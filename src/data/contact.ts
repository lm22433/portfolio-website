import { Github, Linkedin, Mail } from "lucide-react";

export const contactLinks = [
  {
    label: "Email",
    value: "harrygreentree@icloud.com",
    href: "mailto:harrygreentree@icloud.com?subject=Portfolio%20enquiry",
    icon: Mail,
    tone: "text-green border-green/60 hover:bg-green/10",
  },
  {
    label: "LinkedIn",
    value: "harrygreentree",
    href: "https://linkedin.com/in/harrygreentree/",
    icon: Linkedin,
    tone: "text-blue border-blue/60 hover:bg-blue/10",
  },
  {
    label: "GitHub",
    value: "lm22433",
    href: "https://github.com/lm22433/",
    icon: Github,
    tone: "text-purple border-purple/60 hover:bg-purple/10",
  },
];
