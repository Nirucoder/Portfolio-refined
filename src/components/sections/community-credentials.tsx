"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, BadgeCheck, Cloud, UsersRound } from "lucide-react";

const CREDENTIAL_URL =
  "https://www.credly.com/badges/f88c9393-e76e-4292-bb2d-322b11306cdf/public_url";
const CALCUTTA_AI_CLUB_PROFILE_URL =
  "https://calaiclub.com/member/nirattay-biswas-f61c28d3";

export default function CommunityCredentialsSection() {
  return (
    <>
      <section
        id="membership"
        className="bg-[#18181d] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.45 }}
            className="mb-12 text-left md:text-center"
          >
            <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
              membership<span className="text-[#38cdfa]">.</span>
            </h2>
            <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
              building alongside the Calcutta AI community
            </p>
          </motion.div>

          <div className="max-w-xl">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-white/10 bg-[#12131a] p-6 md:p-8 shadow-[0_14px_36px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-xl bg-[#38cdfa]/10 border border-[#38cdfa]/25 flex items-center justify-center text-[#38cdfa]">
                  <UsersRound className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-white/55">
                  Membership
                </span>
              </div>

              <div className="flex items-center justify-center rounded-xl bg-[#fcfaf6] p-6 h-48 mb-6">
                <Image
                  src="/assets/calcutta-ai-club.png"
                  alt="Calcutta AI Club logo"
                  width={240}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="font-sans font-bold text-2xl text-white">
                Calcutta AI Club
              </h3>
              <p className="mt-2 text-[#38cdfa] font-semibold">
                Building the silicon valley of east india
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                A member of a growing community bringing together people
                passionate about AI, innovation, and building in Eastern India.
              </p>
              <a
                href={CALCUTTA_AI_CLUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#38cdfa]/30 bg-[#38cdfa]/10 px-4 py-2 text-sm font-semibold text-[#38cdfa] transition-colors hover:bg-[#38cdfa]/20"
              >
                View my member profile
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.article>

          </div>
        </div>
      </section>

      <section
        id="certifications"
        className="bg-[#222222] py-20 md:py-28 px-5 md:px-10 border-t border-white/5 overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.45 }}
            className="mb-12 text-left md:text-center"
          >
            <h2 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white">
              certifications<span className="text-[#43d6a0]">.</span>
            </h2>
            <p className="text-lg md:text-2xl text-white/65 font-medium mt-2">
              verified learning milestones
            </p>
          </motion.div>

          <div className="grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="rounded-2xl border border-white/10 bg-[#12131a] p-6 md:p-8 shadow-[0_14px_36px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-xl bg-[#43d6a0]/10 border border-[#43d6a0]/25 flex items-center justify-center text-[#43d6a0]">
                  <BadgeCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-white/55">
                  Verified certification
                </span>
              </div>

              <div className="flex items-center justify-center rounded-xl bg-white/[0.04] p-6 h-48 mb-6">
                <Image
                  src="/assets/introduction-to-cybersecurity.png"
                  alt="Cisco Introduction to Cybersecurity Credly badge"
                  width={240}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="font-sans font-bold text-2xl text-white">
                Introduction to Cybersecurity
              </h3>
              <div className="mt-2 flex items-center gap-3 text-sm font-medium text-white/55">
                <Image
                  src="/assets/cisco-logo.svg"
                  alt="Cisco company logo"
                  width={72}
                  height={38}
                  className="h-10 w-auto"
                />
                <span>Issued through Credly</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Foundational knowledge of cyber threats, vulnerabilities,
                detection, and defense.
              </p>
              <a
                href={CREDENTIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#43d6a0]/30 bg-[#43d6a0]/10 px-4 py-2 text-sm font-semibold text-[#43d6a0] transition-colors hover:bg-[#43d6a0]/20"
              >
                Verify credential
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: 0.16 }}
              className="rounded-2xl border border-white/10 bg-[#12131a] p-6 md:p-8 shadow-[0_14px_36px_rgba(0,0,0,0.3)]"
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-xl bg-[#F6BA53]/10 border border-[#F6BA53]/25 flex items-center justify-center text-[#F6BA53]">
                  <Cloud className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#F6BA53]">
                  Currently pursuing
                </span>
              </div>

              <div className="flex items-center justify-center rounded-xl bg-white p-3 h-48 mb-6">
                <Image
                  src="/assets/aws-cloud-practitioner.png"
                  alt="AWS Certified Cloud Practitioner foundational badge"
                  width={240}
                  height={240}
                  className="h-full w-full object-contain"
                />
              </div>

              <h3 className="font-sans font-bold text-2xl text-white">
                AWS Certified Cloud Practitioner
              </h3>
              <div className="mt-2 flex items-center gap-3 text-sm font-medium text-white/55">
                <Image
                  src="/assets/aws-logo.svg"
                  alt="Amazon Web Services logo"
                  width={72}
                  height={43}
                  className="h-10 w-auto"
                />
                <span>Foundational certification</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                Currently studying foundational AWS cloud concepts, services,
                security, and pricing.
              </p>
            </motion.article>
          </div>
        </div>
      </section>
    </>
  );
}
