import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Users, LayoutGrid, Award, Building2 } from "lucide-react";

// ── Animation helpers ─────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0  },
  viewport:    { once: true, amount: 0.08 },
  transition:  { duration: 0.52, ease: "easeOut", delay },
});

const fadeLeft = (delay = 0) => ({
  initial:     { opacity: 0, x: -28 },
  whileInView: { opacity: 1, x: 0   },
  viewport:    { once: true, amount: 0.08 },
  transition:  { duration: 0.52, ease: "easeOut", delay },
});

// ── Data ──────────────────────────────────────────────────────────
const LEADERSHIP = [
  {
    name:  "Dr. P. Shyama Raju",
    role:  "Chancellor, REVA University",
    tag:   "Chief Patron",
    color: "bg-[#F58220]",
  },
  {
    name:  "Dr. Sanjay R. Chitnis",
    role:  "Vice Chancellor, REVA University",
    tag:   "Patron",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. M. Dhanamjaya",
    role:  "Registrar, REVA University",
    tag:   "Patron",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. Rajashekhar C. Biradar",
    role:  "Pro Vice Chancellor, REVA University",
    tag:   "General Chair",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. Raghu C. N.",
    role:  "Dean, Faculty of Engineering & Technology",
    tag:   "Co-General Chair",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. Diwakar B. P.",
    role:  "Dean, Research and Innovation",
    tag:   "Co-General Chair",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. Bhavana B.",
    role:  "Associate Professor & Director, REVA University",
    tag:   "Chairman — SMPACE-2026",
    color: "bg-[#F58220]",
  },
  {
    name:  "Dr. Avinash H. T.",
    role:  "Assistant Professor, School of Civil Engineering",
    tag:   "Convener",
    color: "bg-[#111827]",
  },
  {
    name:  "Dr. Sumant Kulkarni",
    role:  "Professor, School of Civil Engineering",
    tag:   "Co-Convener",
    color: "bg-[#111827]",
  },
];

const ADVISORY = [
  { name: "Dr. Shamsher Bahadur Singh", role: "Professor, Civil Engineering Dept.", org: "BITS Pilani, India" },
  { name: "Dr. Basavanand M. Dodamani", role: "Professor, Water Resources & Ocean Engineering", org: "NITK Surathkal – 575 025" },
  { name: "Dr. Amarnath Hegde",         role: "Associate Professor, CIE · Dean IPS", org: "IIT Dharwad" },
  { name: "Dr. Raviraj H. Mulangi",     role: "Associate Professor, Civil Engineering", org: "NITK Surathkal, Mangalore" },
  { name: "Dr. V. Srinivas",            role: "Principal Scientist", org: "CSIR, Chennai, India" },
  { name: "Dr. Krishna R. Reddy",       role: "Professor", org: "University of Illinois, Chicago, USA" },
  { name: "Er. Praveen Kumar M. C",     role: "Chief Executive", org: "Samanvaya Infra Engg. Services, Bengaluru" },
  { name: "Er. Girish H. R",            role: "CEO and MD", org: "Girish Ventures, Bengaluru" },
  { name: "Dr. Reshmi Devi T. V",       role: "Associate Professor", org: "BMSCE College, Bengaluru" },
];

const COMMITTEES = [
  {
    id: "technical",
    label: "Technical Committee",
    accent: "#3B82F6",
    lightBg: "#EFF6FF",
    border: "#BFDBFE",
    members: [
      "Dr. Seelam Srikanth Reddy",
      "Dr. Sanjay Raj A.",
      "Dr. Nagesh M. A.",
      "Dr. Kanimozhee S.",
      "Mrs. Pavithra M. P.",
      "Dr. Nanjundarao K. S.",
    ],
  },
  {
    id: "website",
    label: "Website & Branding",
    accent: "#8B5CF6",
    lightBg: "#F5F3FF",
    border: "#DDD6FE",
    members: [
      "Mr. Jayachandra",
      "Mr. Harish Sagar M.",
    ],
  },
  {
    id: "hospitality",
    label: "Hospitality Committee",
    accent: "#10B981",
    lightBg: "#ECFDF5",
    border: "#A7F3D0",
    members: [
      "Dr. Kannam Praveen",
      "Dr. Pradeep Kumar B. K.",
      "Dr. Ajaybhaskar V Reddy",
      "Mr. Nanjunda K. N.",
      "Mr. Raghunandan K.",
      "Mr. Avinash Deshpande",
    ],
  },
  {
    id: "transport",
    label: "Transportation & Accommodation",
    accent: "#F59E0B",
    lightBg: "#FFFBEB",
    border: "#FDE68A",
    members: [
      "Dr. Amaranatha G. A.",
      "Dr. Madhu K. A.",
      "Mr. Venkatesh Wadki",
      "Mr. K. Chandraprakssh",
      "Mr. Raveesh J.",
    ],
  },
  {
    id: "registration",
    label: "Registration Committee",
    accent: "#EC4899",
    lightBg: "#FDF2F8",
    border: "#FBCFE8",
    members: [
      "Mrs. Minakshi Mishra",
      "Dr. Pushpa Lumina",
      "Dr. Preethi S.",
      "Dr. Lovely Sabat",
      "Mr. Sreenatha M.",
      "Mr. Srinidhi S. U.",
      "Dr. Nandini D. N.",
    ],
  },
  {
    id: "report",
    label: "Report & Documentation",
    accent: "#EF4444",
    lightBg: "#FEF2F2",
    border: "#FECACA",
    members: [
      "Dr. Y. Bharath Simha Reddy",
      "Dr. Mehar Babu Ravula",
      "Dr. Vigneswaran S.",
    ],
  },
  {
    id: "finance",
    label: "Finance & Accounts",
    accent: "#F58220",
    lightBg: "#FFF7ED",
    border: "#FED7AA",
    members: [
      "Mr. Prashanth N.",
      "Mrs. Shylaja N.",
      "Mr. Rakesh H.",
    ],
  },
];

// ── Helpers ───────────────────────────────────────────────────────
function getInitials(name) {
  return name
    .replace(/^(Dr\.|Mrs\.|Mr\.|Prof\.)\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");
}

const AVATAR_PALETTES = [
  { bg: "bg-orange-100", text: "text-orange-700" },
  { bg: "bg-blue-100",   text: "text-blue-700"   },
  { bg: "bg-emerald-100",text: "text-emerald-700"},
  { bg: "bg-violet-100", text: "text-violet-700" },
  { bg: "bg-rose-100",   text: "text-rose-700"   },
  { bg: "bg-amber-100",  text: "text-amber-700"  },
];

function Avatar({ name, size = "md" }) {
  const pal = AVATAR_PALETTES[name.charCodeAt(0) % AVATAR_PALETTES.length];
  const sz =
    size === "lg" ? "w-14 h-14 text-[18px]" :
    size === "sm" ? "w-8  h-8  text-[11px]" :
                    "w-10 h-10 text-[13px]";
  return (
    <div className={`${sz} ${pal.bg} ${pal.text} rounded-full flex items-center justify-center font-black flex-shrink-0 select-none`}>
      {getInitials(name)}
    </div>
  );
}

function PrefixBadge({ name }) {
  const match = name.match(/^(Dr\.|Mrs\.|Mr\.|Prof\.)/i);
  if (!match) return null;
  const p = match[1];
  const cls = {
    "Dr.":   "bg-blue-50   text-blue-600   border-blue-200",
    "Mrs.":  "bg-rose-50   text-rose-600   border-rose-200",
    "Mr.":   "bg-gray-50   text-gray-500   border-gray-200",
    "Prof.": "bg-violet-50 text-violet-600 border-violet-200",
  }[p] || "bg-gray-50 text-gray-500 border-gray-200";
  return (
    <span className={`text-[9px] font-black px-1.5 py-0.5 rounded border uppercase tracking-wide flex-shrink-0 ${cls}`}>
      {p.replace(".", "")}
    </span>
  );
}

// ── Leadership Card ───────────────────────────────────────────────
function LeaderCard({ item, index }) {
  const isOrange = item.color === "bg-[#F58220]";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
      className={`
        relative rounded-2xl overflow-hidden border flex flex-col
        transition-all duration-300 hover:-translate-y-1 hover:shadow-lg
        ${isOrange
          ? "bg-[#F58220] border-[#F58220]"
          : "bg-white border-gray-100 hover:border-orange-200"
        }
      `}
    >
      {/* Top accent */}
      {!isOrange && <div className="h-[3px] bg-[#F58220]" />}

      <div className="p-5 flex flex-col gap-4">
        {/* Tag */}
        <span className={`
          self-start text-[10px] font-black tracking-[0.16em] uppercase px-2.5 py-1 rounded-full
          ${isOrange ? "bg-white/20 text-white" : "bg-orange-50 text-[#F58220]"}
        `}>
          {item.tag}
        </span>

        {/* Avatar + name */}
        <div className="flex items-center gap-3">
          <div className={`
            w-11 h-11 rounded-full flex items-center justify-center font-black text-[15px] flex-shrink-0
            ${isOrange ? "bg-white/20 text-white" : "bg-orange-50 text-[#F58220]"}
          `}>
            {getInitials(item.name)}
          </div>
          <div className="min-w-0">
            <p className={`text-[14px] font-black leading-snug ${isOrange ? "text-white" : "text-gray-900"}`}>
              {item.name}
            </p>
            <p className={`text-[12px] mt-0.5 leading-snug ${isOrange ? "text-white/70" : "text-gray-500"}`}>
              {item.role}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Advisory Card ─────────────────────────────────────────────────
function AdvisoryCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.44 }}
      className="bg-white border border-gray-100 rounded-2xl p-5 flex items-start gap-4 hover:border-orange-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
    >
      <Avatar name={member.name} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="text-gray-900 text-[14px] font-black leading-snug">{member.name}</p>
        <p className="text-gray-500 text-[12px] mt-0.5 leading-snug">{member.role}</p>
        <div className="flex items-center gap-1.5 mt-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#F58220] flex-shrink-0" />
          <span className="text-[11px] font-semibold text-gray-400">{member.org}</span>
        </div>
      </div>
    </motion.div>
  );
}

// ── Committee Card ────────────────────────────────────────────────
function CommitteeCard({ committee, index }) {
  const [open, setOpen] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ delay: index * 0.08, duration: 0.48 }}
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
    >
      {/* Top colored bar */}
      <div className="h-[3px] w-full" style={{ backgroundColor: committee.accent }} />

      {/* Header — clickable */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center gap-3 px-6 py-5 text-left hover:bg-gray-50 transition-colors duration-150"
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: committee.lightBg, border: `1px solid ${committee.border}` }}
        >
          <LayoutGrid size={17} style={{ color: committee.accent }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 text-[14px] font-black leading-tight uppercase tracking-wide">
            {committee.label}
          </p>
          {/* Member count progress */}
          <div className="flex items-center gap-2 mt-1.5">
            <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: open ? `${Math.min(100, (committee.members.length / 7) * 100)}%` : "0%",
                  backgroundColor: committee.accent,
                }}
              />
            </div>
            <span className="text-[11px] text-gray-400 font-semibold flex-shrink-0">
              {committee.members.length} member{committee.members.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 border"
          style={{
            backgroundColor: committee.lightBg,
            borderColor: committee.border,
            transform: open ? "rotate(90deg)" : "rotate(0deg)",
          }}
        >
          <ChevronRight size={14} style={{ color: committee.accent }} />
        </div>
      </button>

      {/* Divider */}
      <div className="mx-6 h-px bg-gray-100" />

      {/* Members list */}
      <div
        className="overflow-hidden transition-all duration-400"
        style={{ maxHeight: open ? `${committee.members.length * 64 + 32}px` : "0px", opacity: open ? 1 : 0 }}
      >
        <div className="px-4 py-4 flex flex-col gap-1.5">
          {committee.members.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 + i * 0.04, duration: 0.35 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all duration-150 group"
            >
              <Avatar name={name} size="sm" />
              <div className="flex-1 min-w-0 flex items-center gap-2">
                <PrefixBadge name={name} />
                <span className="text-gray-800 text-[13px] font-semibold truncate">
                  {name.replace(/^(Dr\.|Mrs\.|Mr\.|Prof\.)\s*/i, "")}
                </span>
              </div>
              <ChevronRight
                size={13}
                className="text-gray-300 flex-shrink-0 opacity-0 group-hover:opacity-100 group-hover:text-[#F58220] transition-all duration-150"
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Collapsed preview */}
      {!open && (
        <div className="px-6 py-4 flex items-center gap-2">
          <div className="flex -space-x-2">
            {committee.members.slice(0, 5).map((n) => (
              <Avatar key={n} name={n} size="sm" />
            ))}
          </div>
          <span className="text-gray-400 text-[12px] font-medium ml-1">Click to expand</span>
        </div>
      )}
    </motion.div>
  );
}

// ── Section Label ─────────────────────────────────────────────────
function SectionLabel({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-12">
      <motion.div {...fadeUp(0.05)} className="flex items-center gap-3 mb-4">
        <div className="h-px w-8 bg-[#F58220]" />
        <span className="text-[#F58220] text-[11px] font-bold tracking-[0.22em] uppercase">
          {eyebrow}
        </span>
      </motion.div>
      <motion.h2
        {...fadeUp(0.1)}
        className="text-gray-900 text-3xl lg:text-[40px] font-black leading-tight tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p {...fadeUp(0.16)} className="text-gray-500 text-[15px] mt-3 max-w-2xl leading-relaxed">
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────
export default function CommitteePage() {
  const total = COMMITTEES.reduce((a, c) => a + c.members.length, 0) + LEADERSHIP.length;

  return (
    <div className="w-full bg-white">

      {/* ════════════════════════════════════════
          PAGE HERO
      ════════════════════════════════════════ */}
      <div className="relative bg-[#111827] overflow-hidden">
        {/* Grid bg */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827] via-[#111827]/90 to-transparent" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#F58220]/6 blur-[120px] pointer-events-none" />
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#F58220]" />

        <div className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
          <motion.div {...fadeLeft(0.05)} className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#F58220]" />
            <span className="text-[#F58220] text-[11px] font-bold tracking-[0.22em] uppercase">
              School of Civil Engineering · REVA University
            </span>
          </motion.div>

          <motion.h1
            {...fadeLeft(0.12)}
            className="text-white text-4xl lg:text-[54px] font-black leading-[1.08] tracking-tight mb-5"
          >
            Organizing
            <span className="text-[#F58220]"> Committee</span>
          </motion.h1>

          <motion.p {...fadeLeft(0.18)} className="text-white/55 text-[16px] max-w-2xl leading-relaxed mb-10">
            The distinguished faculty and professionals leading SMPACE-2026 — the 10th International
            Conference on Sustainable Materials & Practices for Advancements in Civil Engineering.
          </motion.p>

          {/* Stats row */}
          <motion.div {...fadeLeft(0.24)} className="flex flex-wrap gap-4">
            {[
              { icon: Users,    value: `${total}+`,    label: "Total Members"    },
              { icon: LayoutGrid,value: `${COMMITTEES.length}`, label: "Sub-Committees" },
              { icon: Award,    value: "10th",          label: "Edition"          },
              { icon: Building2,value: "SOCE",          label: "Organised by"     },
            ].map(({ icon: Icon, value, label }, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/6 border border-white/10 rounded-xl px-5 py-3">
                <div className="w-8 h-8 rounded-lg bg-[#F58220]/15 flex items-center justify-center">
                  <Icon size={16} className="text-[#F58220]" />
                </div>
                <div>
                  <p className="text-white text-[16px] font-black leading-none">{value}</p>
                  <p className="text-white/40 text-[11px] mt-0.5">{label}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ════════════════════════════════════════
          LEADERSHIP
      ════════════════════════════════════════ */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
          <SectionLabel
            eyebrow="Conference Leadership"
            title="Patrons, Chairs & Conveners"
            subtitle="The distinguished leadership guiding SMPACE-2026 — from the Chancellor of REVA University to the conference conveners."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {LEADERSHIP.map((item, i) => (
              <LeaderCard key={item.name} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════
          ADVISORY BOARD
      ════════════════════════════════════════ */}
      <div className="bg-white">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
          <SectionLabel
            eyebrow="International & National Advisory Board"
            title="Advisory Board Members"
            subtitle="Eminent professors, scientists and industry leaders from BITS Pilani, IIT Dharwad, NITK Surathkal, CSIR, University of Illinois and more."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ADVISORY.map((m, i) => (
              <AdvisoryCard key={m.name} member={m} index={i} />
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════
          SUB-COMMITTEES
      ════════════════════════════════════════ */}
      <div className="bg-gray-50 border-t border-gray-100">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-20 lg:py-24">
          <SectionLabel
            eyebrow="Organizing Sub-Committees"
            title="Sub-Committees"
            subtitle="Dedicated teams from the School of Civil Engineering, REVA University managing every aspect of the conference."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {COMMITTEES.map((c, i) => (
              <CommitteeCard key={c.id} committee={c} index={i} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-14 relative overflow-hidden bg-[#111827] rounded-2xl px-8 py-10"
          >
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-[#F58220]/8 blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-px w-6 bg-[#F58220]" />
                  <span className="text-[#F58220] text-[10px] font-bold tracking-[0.22em] uppercase">
                    Join SMPACE-2026
                  </span>
                </div>
                <h3 className="text-white text-[22px] font-black leading-snug">
                  Submit Your Research Paper
                </h3>
                <p className="text-white/50 text-[13px] mt-2">
                  Abstract deadline:&nbsp;
                  <span className="text-orange-400 font-semibold">June 15, 2026</span>
                  &nbsp;·&nbsp; SCOPUS Indexed Springer Proceedings
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="/registration"
                  className="inline-flex items-center gap-2 border border-white/20 hover:border-[#F58220] text-white hover:text-[#F58220] text-[13px] font-semibold px-5 py-2.5 rounded-lg transition-all duration-200"
                >
                  Register Now
                </a>
                <a
                  href="/paper-submission"
                  className="inline-flex items-center gap-2 bg-[#F58220] hover:bg-[#d96d12] text-white text-[13px] font-bold px-6 py-2.5 rounded-lg transition-all duration-200 group"
                >
                  Submit Paper
                  <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

    </div>
  );
}