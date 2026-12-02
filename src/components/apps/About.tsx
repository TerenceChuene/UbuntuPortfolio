"use client";

import Image from "next/image";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  Phone,
  Briefcase,
  GraduationCap,
} from "lucide-react";
import { allSkillsFlat, portfolio } from "@/lib/portfolio";

export default function About() {
  return (
    <div className="h-full overflow-auto bg-[#faf9f7]">
      <div className="relative h-28 md:h-36 bg-gradient-to-br from-ubuntu-dark via-ubuntu-aubergine to-ubuntu-orange">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,white,transparent_45%)]" />
      </div>

      <div className="px-5 md:px-8 -mt-12 md:-mt-14 pb-8">
        <div className="flex flex-col md:flex-row md:items-end gap-4">
          <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white shadow-lg bg-ubuntu-orange">
            <Image
              src="/profile/avatar.jpg"
              alt={portfolio.name}
              fill
              className="object-cover"
              sizes="112px"
              priority
            />
          </div>
          <div className="pb-1">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              {portfolio.name}
            </h1>
            <p className="text-gray-600 mt-1">
              {portfolio.title} · {portfolio.experienceYears} years experience
            </p>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} />
                {portfolio.location}
              </span>
              <span className="inline-flex items-center gap-1 text-ubuntu-orange font-medium">
                {portfolio.availability}
              </span>
            </div>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">Summary</h2>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            {portfolio.summary}
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`mailto:${portfolio.email}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5 hover:border-ubuntu-orange/40 transition-colors"
            >
              <Mail className="text-ubuntu-orange" size={18} />
              <div className="min-w-0">
                <div className="text-xs text-gray-500">Email</div>
                <div className="text-sm truncate">{portfolio.email}</div>
              </div>
            </a>
            <a
              href={`tel:${portfolio.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5 hover:border-ubuntu-orange/40 transition-colors"
            >
              <Phone className="text-ubuntu-orange" size={18} />
              <div>
                <div className="text-xs text-gray-500">Phone</div>
                <div className="text-sm">{portfolio.phone}</div>
              </div>
            </a>
            <a
              href={portfolio.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5 hover:border-ubuntu-orange/40 transition-colors"
            >
              <Github size={18} />
              <div className="min-w-0">
                <div className="text-xs text-gray-500">GitHub</div>
                <div className="text-sm truncate">{portfolio.githubLabel}</div>
              </div>
            </a>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-xl bg-white border border-black/5 hover:border-ubuntu-orange/40 transition-colors"
            >
              <Linkedin className="text-sky-700" size={18} />
              <div className="min-w-0">
                <div className="text-xs text-gray-500">LinkedIn</div>
                <div className="text-sm truncate">{portfolio.linkedinLabel}</div>
              </div>
            </a>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {allSkillsFlat().map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full text-xs md:text-sm bg-ubuntu-orange text-white font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Briefcase size={18} className="text-ubuntu-orange" />
            Experience
          </h2>
          <div className="space-y-5">
            {portfolio.experience.map((job) => (
              <div
                key={`${job.company}-${job.period}`}
                className="border-l-4 border-ubuntu-orange pl-4"
              >
                <h3 className="font-semibold text-gray-900">{job.title}</h3>
                <div className="text-ubuntu-orange font-medium text-sm">
                  {job.company}
                </div>
                <div className="text-xs text-gray-500 mb-2">
                  {job.location} · {job.period}
                </div>
                <ul className="space-y-1.5">
                  {job.bullets.map((b) => (
                    <li key={b} className="text-sm text-gray-700 leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <GraduationCap size={18} className="text-ubuntu-orange" />
            Education
          </h2>
          <div className="space-y-4">
            {portfolio.education.map((ed) => (
              <div
                key={ed.degree}
                className="p-4 rounded-xl bg-white border border-black/5"
              >
                <h3 className="font-semibold text-gray-900">{ed.degree}</h3>
                <div className="text-sm text-ubuntu-orange">{ed.school}</div>
                <div className="text-xs text-gray-500 mb-1">{ed.period}</div>
                <p className="text-sm text-gray-700">{ed.details}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
