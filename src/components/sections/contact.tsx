"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Check, Copy, Send } from "lucide-react";
import { config } from "@/data/config";
import ContactForm from "@/components/ContactForm";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#303030] py-24 md:py-32 px-5 md:px-10 border-t border-white/5"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-70px" }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto flex flex-col justify-between"
      >
        {/* Bold typographic statement matching saarthack/portfolio .page5 */}
        <h2 className="font-sans font-bold text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.12] tracking-tight text-white">
          you can get in touch
          <br />
          with me via{" "}
          <a
            href={`mailto:${config.email}`}
            className="text-[#FC626A] hover:underline decoration-4 underline-offset-8 transition-all"
          >
            mail
          </a>
          ,{" "}
          <a
            href={config.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F6BA53] hover:underline decoration-4 underline-offset-8 transition-all"
          >
            github
          </a>{" "}
          or{" "}
          <a
            href={config.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#51CDE7] hover:underline decoration-4 underline-offset-8 transition-all"
          >
            linkedIn
          </a>{" "}
          or{" "}
          <a
            href={config.social.codolio}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#43d6a0] hover:underline decoration-4 underline-offset-8 transition-all"
          >
            codolio
          </a>
          .
        </h2>

        {/* Compact interactive controls */}
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#111111] text-sm font-semibold hover:bg-[#38cdfa] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                Copied {config.email}
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy {config.email}
              </>
            )}
          </button>

          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <Send className="w-4 h-4" />
                Send a message
              </button>
            </DialogTrigger>
            <DialogContent className="bg-[#18181b] border-white/15 text-white sm:max-w-lg">
              <DialogHeader>
                <DialogTitle className="font-display text-3xl text-white">
                  Send a message
                </DialogTitle>
              </DialogHeader>
              <ContactForm />
            </DialogContent>
          </Dialog>
        </div>
      </motion.div>
    </section>
  );
}
