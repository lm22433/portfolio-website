"use client";

import { ExternalLink, FileText, Mail, MapPin, Phone } from "lucide-react";
import { contactLinks } from "@/data/contact";
import { openCV } from "@/utils/openCV";
import IDEWindow from "./IDEWindow";
import SectionHeading from "./SectionHeading";

const detailRow =
  "-mx-(--space-2xs) flex min-h-(--tap) items-start gap-(--space-s) rounded-md px-(--space-2xs) py-(--space-2xs)";

function ContactMe() {
  return (
    <IDEWindow
      title="contact_me.md"
      accent="var(--color-blue)"
      className="reveal"
    >
      <div className="window-body space-y-(--space-s)">
        <div>
          <span className="text-blue">#</span>
          <span className="text-foreground"> Get In Touch</span>
        </div>

        <p className="text-foreground">
          I am open to software engineering roles, technical collaborations,
          project discussions, and questions about my work. Email is the most
          reliable way to reach me.
        </p>

        <ul className="space-y-(--space-3xs) [&>li]:pl-[2ch] [&>li]:-indent-[2ch]">
          <li>
            <span className="text-blue">-</span>
            <span className="text-foreground">
              {" "}
              Systems, graphics, HPC, and full-stack work
            </span>
          </li>
          <li>
            <span className="text-blue">-</span>
            <span className="text-foreground">
              {" "}
              Student projects, demos, and portfolio enquiries
            </span>
          </li>
          <li>
            <span className="text-blue">-</span>
            <span className="text-foreground">
              {" "}
              Speaking, mentoring, and collaboration
            </span>
          </li>
        </ul>
      </div>
    </IDEWindow>
  );
}

function ContactDetails() {
  const value =
    "code-string block text-green underline decoration-green/30 underline-offset-4 transition-colors duration-(--dur-fast) [overflow-wrap:anywhere] group-hover:text-accent group-hover:decoration-accent/50";
  return (
    <IDEWindow
      title="contact_details.ts"
      accent="var(--color-green)"
      className="reveal"
    >
      <div className="window-body space-y-(--space-2xs)">
        <a
          href="mailto:harrygreentree@icloud.com"
          className={`group ${detailRow} transition-colors hover:bg-surface0/50`}
        >
          <Mail
            className="mt-1 size-4 shrink-0 text-green"
            aria-hidden="true"
          />
          <span className="min-w-0">
            <span className="block text-blue">email</span>
            <span className={value}>harrygreentree@icloud.com</span>
          </span>
        </a>

        <a
          href="tel:+447366405543"
          className={`group ${detailRow} transition-colors hover:bg-surface0/50`}
        >
          <Phone
            className="mt-1 size-4 shrink-0 text-blue"
            aria-hidden="true"
          />
          <span className="min-w-0">
            <span className="block text-blue">phone</span>
            <span className={value}>07366 405543</span>
          </span>
        </a>

        <div className={detailRow}>
          <MapPin
            className="mt-1 size-4 shrink-0 text-orange"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-blue">location</p>
            <p className="code-string text-green">Bristol, UK</p>
          </div>
        </div>
      </div>
    </IDEWindow>
  );
}

function DirectChannels() {
  return (
    <IDEWindow
      title="direct_channels.ts"
      accent="var(--color-yellow)"
      className="reveal"
    >
      <div className="window-body">
        <div className="mb-(--space-s)">
          <span className="code-keyword">const</span>
          <span className="text-foreground"> contactActions </span>
          <span className="code-bracket">=</span>
          <span className="text-foreground"> [</span>
        </div>

        <ul className="grid gap-(--space-xs) sm:pl-[2ch]">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            const external = link.href.startsWith("http");
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className={`flex min-h-14 items-center gap-(--space-s) rounded-md border p-(--space-s) transition-[background-color,translate] duration-(--dur-fast) hover:-translate-y-0.5 active:translate-y-0 ${link.tone}`}
                >
                  <Icon className="size-5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0">
                    <span className="block font-bold">{link.label}</span>
                    <span className="block text-step--2 text-subtext0 [overflow-wrap:anywhere]">
                      {link.value}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => openCV()}
              className="flex min-h-(--tap) w-full cursor-pointer items-center justify-between gap-(--space-s) rounded-md border border-accent/80 p-(--space-s) text-left text-accent transition-[background-color,border-color,translate] duration-(--dur-fast) hover:border-accent hover:bg-accent/10 active:translate-y-px"
            >
              <span>
                <span className="block font-bold">Download CV</span>
                <span className="block text-step--2 text-subtext0">
                  PDF resume with education, projects, and experience.
                </span>
              </span>
              <FileText className="size-5 shrink-0" aria-hidden="true" />
            </button>
          </li>
        </ul>

        <div className="mt-(--space-s) text-foreground">
          <span className="code-bracket">]</span>
          <span className="code-bracket">;</span>
        </div>

        <div className="mt-(--space-m) rounded-md border border-surface1 bg-crust p-(--space-s)">
          <p className="mb-(--space-3xs) text-step--2 text-text-muted">
            response_time
          </p>
          <p className="text-foreground">
            I usually reply fastest by email. LinkedIn works best for role and
            collaboration conversations.
          </p>
          <a
            href="mailto:harrygreentree@icloud.com?subject=Portfolio%20enquiry"
            className="mt-(--space-2xs) inline-flex min-h-(--tap) items-center gap-2 rounded-md text-pink underline-offset-4 transition-colors duration-(--dur-fast) hover:text-accent hover:underline"
          >
            Start an email
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </IDEWindow>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-mantle py-(--space-3xl)"
    >
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          index="03"
          title="Contact Me"
          comment={
            <>
              <span className="code-comment">{"// "}</span>
              For projects, collaborations, and technical conversations.
            </>
          }
        />

        <div className="grid items-start gap-(--space-l) lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="grid gap-(--space-l)">
            <ContactMe />
            <ContactDetails />
          </div>
          <DirectChannels />
        </div>
      </div>
    </section>
  );
}
