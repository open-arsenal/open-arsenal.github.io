import type {
  HookQuestion,
  TimelineTrial,
  FaqItem,
  MechanicItem,
  ParticipantStep,
} from "../types";
import { getAssetPath } from "../utils/paths";

const SAM_GOV_URL = "https://sam.gov/opp/eced01faf5aa4c1ca1e1e1f9c7752a07/view";
const STARTER_KIT_DOCS_URL =
  "https://open-arsenal.gitlab.io/ams-gra/hello-world-sk/getting-started/tutorials/0-overview.html";
const STARTER_KIT_RELEASES_URL =
  "https://gitlab.com/open-arsenal/ams-gra/hello-world-sk/getting-started/-/releases";
const PLATFORMS_PATH = getAssetPath("platforms/");

export const hookQuestions: HookQuestion[] = [
  {
    question: "Building open-architecture software?",
    answer:
      "Deliver modular, OCI-containerized capabilities aligned to Open Arsenal standards.",
    iconPaths: ["M13 2L3 14H12L11 22L21 10H12L13 2Z"],
  },
  {
    question: "Non-Traditional defense innovator?",
    answer:
      "Compete exclusively for a share of the $2.0M Prize Purse—plus Prototype OTA awards.",
    iconPaths: [
      "M12 1V23M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6",
    ],
  },
  {
    question: "Ready to scale to production?",
    answer:
      "Accelerate Government Reference Implementations (GRI) with an OTA.",
    iconPaths: [
      "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z",
      "M12 8V16M8 12H16",
    ],
  },
];

export const hookPunchline =
  "Compete for $2.0M in prizes and Firm-Fixed-Price Prototype OTA.";

// ─── Timeline Trials ───

export const timelineTrials: TimelineTrial[] = [
  {
    date: "17 DECEMBER 2026",
    title: "Trial 1 PPA Release (FA8694-27-S-3333)",
    description:
      "Official Special Notice release of the Prometheus Flame Trial 1 Prototype Project Announcement by the AFLCMC Mission Systems Architectures and Systems Engineering (MS ASE) Group.",
    url: SAM_GOV_URL,
    status: "highlight",
  },
  {
    date: "26 MARCH 2027 • 1700 EST",
    title: "Registration, Inquiries & Step 1 White Paper Due",
    description:
      "Submit Registration Package, CAGE validation, vendor status declaration, and Technical White Paper (or Briefing Charts) via email to AFLCMC.opensource.challenge@us.af.mil. Deliver Proof of U.S. Citizenship and OTA ROM via DoD SAFE Drop-off. Final deadline for formal written questions.",
    status: "highlight",
  },
  {
    date: "SPRING 2027",
    title: "Step 2 Down-Select & Invitations",
    description:
      "Step 2 is strictly invite-only. Highest-scoring Step 1 offerors receive formal Invitations from the Agreements Officer to submit full deliverables.",
    status: "deemphasize",
  },
  {
    date: "28 MAY 2027 • 1700 EST",
    title: "Step 2: Unified Code Quality Gate & GRA Demo Due",
    description:
      "Invited offerors submit one unified Step 2 package: version-controlled source repository, OCI-compliant container, static/runtime analysis logs, verification reports, SOW, FFP Milestone Payment Plan, Data Assertions List, SBOM, and Full Price Proposal.",
    status: "deemphasize",
  },
  {
    date: "DUAL CONVERGENCE (TBD)",
    title: "Prototype OTA Evaluation & Award",
    description:
      "All Step 2-passing Non-Traditional vendors converge with qualifying Traditional vendors (10 U.S.C. § 4022(d)) to compete for Firm-Fixed-Price Prototype OTAs (3-month Base Period + up to 12 months in Option Periods).",
    outcomes: [
      "FFP Prototype OTAs (10 U.S.C. § 4022)",
      "Follow-On Production Eligibility (§ 4022(f))",
    ],
    status: "deemphasize",
  },
];

// ─── FAQ ───

export const faqs: FaqItem[] = [
  {
    q: "Who is eligible to participate?",
    a: "Participation is open exclusively to <strong>U.S. commercial and academic entities</strong> possessing an active, validated <a href='https://cage.dla.mil' class='inline-link' target='_blank' rel='noopener noreferrer'>CAGE Code</a>. Foreign-Owned, Controlled, or Influenced (FOCI) entities are ineligible, and proof of U.S. citizenship (Passport, Naturalization Papers, or Birth Certificate) is required via DoD SAFE during registration. Offerors must formally declare status as either a Non-Traditional Defense Contractor (10 U.S.C. § 3014) or a Traditional Defense Contractor.",
  },
  {
    q: "Can teams enter after Step 1?",
    a: "No. For Trial 1, Step 2 is strictly <strong>invite-only</strong>. Only respondents whose Step 1 submissions (due March 26, 2027 at 1700 EST per SAM.gov) demonstrate the highest technical viability and ROM price reasonableness will receive a formal Invitation from the Agreements Officer. Uninvited Step 2 submissions will not be accepted or evaluated.",
  },
  {
    q: "How does the dual-track Prize and Prototype OTA process work?",
    a: "Trial 1 combines a <strong>10 U.S.C. § 4025 Prize Competition</strong> ($2.0M purse, exclusively for Non-Traditional Defense Contractors) with <strong>10 U.S.C. § 4022 Prototype OTAs</strong>. After passing Step 2, Non-Traditional vendors enter the GRA Implementation Demonstration for prizes, while qualifying Traditional vendors (meeting 10 U.S.C. § 4022(d)(1)(A-D)) route directly to Prototype OTA Evaluation. Regardless of prize placement, all Step 2-passing Non-Traditional vendors converge with Traditional vendors to compete for Prototype OTA awards.",
  },
  {
    q: "What criteria are used to evaluate solutions?",
    a: `Evaluation is phased: <strong>Step 1</strong> evaluates Technical Viability and ROM Price Reasonableness. <strong>Step 2</strong> is a Pass/Fail Code Quality Gate across 12 criteria (SAST, Container Scanning, Dependency Scanning, DAST, and Runtime Integrity/ASan/TSan—zero unresolved Critical or High findings; offerors must pass at least 8 of 12). The <strong>Prize Competition</strong> ranks Non-Traditional vendors on a 0–9 point leaderboard covering <a href='${PLATFORMS_PATH}' class='inline-link'>AMS GRA</a> Compliance, Service Functionality via MASI, Linter Compliance, and Automated Unit Test Coverage (≥50%). <strong>Prototype OTA Evaluation</strong> weighs Technical factors equally (Novelty of Solution, Requirement Understanding, Performance), with Price Reasonableness as secondary.`,
  },
  {
    q: "What are the required deliverables and technical baseline?",
    a: `Step 1 requires a single PDF Technical White Paper (max 5 pages) OR Briefing Slides (max 15 slides), plus a Pricing ROM. Invited Step 2 offerors submit one unified package containing a Government-accessible GitHub/GitLab repository, an OCI-compliant container for the Mission Agnostic Service Infrastructure (MASI), static/runtime logs, verification reports, <a href='${PLATFORMS_PATH}' class='inline-link'>AMS GRA</a> compliance artifacts, SOW (no proprietary markings), FFP Milestone Payment Plan, Data Assertions List, SBOM, and a Full Price Proposal (live editable Excel).`,
  },
  {
    q: "How is the $2.0M Prize Purse distributed?",
    a: "The $2.0M purse is distributed among up to 10 placing Non-Traditional Defense Contractors based on final leaderboard rankings (e.g., $500,000–$650,000 for 1st place depending on total placed vendors; if fewer than 5 place, unplaced funds are forfeited). Lump-sum prize payouts require delivering a public-facing open-source repository with <strong>Unlimited Rights</strong>, a complete SBOM, and a Third-Party Reuse Package.",
  },
  {
    q: "What are the Prototype OTA terms, CDRLs, and follow-on production path?",
    a: "Prototype OTAs are awarded as <strong>Firm-Fixed-Price (FFP)</strong> payable-milestone agreements structured as an estimated <strong>3-month Base Period</strong> with pre-priced Option Periods not exceeding <strong>12 months</strong> in aggregate, governed by five consolidated CDRLs (A001–A005: Technical Plan/Schedule, Technical Documentation Package, Software/Data Delivery, Final Integration/Closeout, and Data Rights Assertions). Per <strong>10 U.S.C. § 4022(f)</strong>, successful completion may result in a follow-on production contract or OTA without further competition.",
  },
  {
    q: "What are the Data Rights and cybersecurity requirements?",
    a: "Prize payouts require <strong>Unlimited Rights</strong> for the open-source repository and SBOM. Under Prototype OTAs, Government-funded core code, APIs, ICDs, form-fit-function data, and MOSA boundary definitions require <strong>Unlimited Rights</strong> (10 U.S.C. § 4401(b)), and mixed-funded noncommercial developments require at least <strong>Government Purpose Rights (GPR)</strong>. While Trial 1 is unclassified up to OTA selection, CUI/IL5 execution requires compliance with <strong>NIST SP 800-171 Rev. 2/3</strong>, <strong>32 CFR Part 170 (CMMC)</strong>, <strong>DoDI 5200.48 (CUI)</strong>, and <strong>ITAR/EAR</strong> export controls.",
  },
];

// ─── What Is It ───

export const whatIsItIntro = {
  titleStart: "What",
  titleHighlight: "Exactly",
  titleEnd: "is Prometheus Flame?",
  pitch:
    "Prometheus Flame Trial 1 (PPA FA8694-27-S-3333) is a streamlined, dual-track acquisition led by AFLCMC's Mission Systems Architectures and Systems Engineering (MS ASE) Group. Combining a $2.0M Prize Competition (10 U.S.C. § 4025) with Firm-Fixed-Price Prototype Other Transaction Agreements (10 U.S.C. § 4022), it accelerates open-source, Modular Open Systems Approach (MOSA) software development across the defense industrial ecosystem.",
  endGoalTitle: "The End Goal",
  endGoalText:
    "Establish an open-source, standards-compliant software foundation and accelerate Government Reference Implementations (GRI) across Open Arsenal Government Reference Architectures—delivering portable, OCI-containerized capabilities that decouple tactical software from hardware and avoid vendor lock-in.",
};

export const mechanics: MechanicItem[] = [
  {
    icon: "FileCheckIcon",
    title: "Step 1: White Paper & ROM",
    description:
      "Register with a validated U.S. CAGE Code and submit a concise Technical White Paper (5 pages) or Briefing Deck (15 slides) alongside an OTA Rough Order of Magnitude (ROM) by March 26, 2027 (1700 EST).",
  },
  {
    icon: "ArrowUpIcon",
    title: "Step 2: Code Quality Gate & GRA Demo",
    description: `Invited offerors deliver OCI-compliant software built on <a href='https://gitlab.com/open-arsenal' class='text-link'><strong>Open Arsenal GRA</strong></a> (starting from the <a href='${STARTER_KIT_DOCS_URL}' class='text-link' target='_blank' rel='noopener noreferrer'>Hello World Starter Kit</a>) for automated security/quality testing and code execution.`,
  },
  {
    icon: "DollarCircleIcon",
    title: "Dual-Track Funding: Prizes & OTAs",
    description:
      "Passing Non-Traditional vendors compete for a <strong>$2.0M Prize Purse</strong> before converging with qualifying Traditional vendors to compete for FFP <strong>Prototype OTAs</strong> with follow-on production eligibility.",
  },
];

// ─── Participants ───

export const participantsIntro =
  "Prometheus Flame Trial 1 is open to all U.S. commercial and academic entities with an active CAGE Code and non-FOCI status. Follow this three-stage entry-to-award process to compete under PPA FA8694-27-S-3333.";

export const participantSteps: ParticipantStep[] = [
  {
    number: "1",
    title: "Register & Submit Step 1",
    description:
      "Email your Registration Package (CAGE validation, POCs, Non-Traditional vs. Traditional status) and Technical White Paper/Briefing Charts to AFLCMC.opensource.challenge@us.af.mil, and deliver Proof of U.S. Citizenship and OTA ROM via DoD SAFE by March 26, 2027 (1700 EST).",
  },
  {
    number: "2",
    title: "Build & Pass Step 2 Gate",
    description: `If invited, submit your unified <a href='${PLATFORMS_PATH}' class='inline-link'>Open Arsenal GRA</a>-compliant code repository, OCI compliant container, static/runtime analysis logs, SOW, FFP Milestone Payment Plan, Data Assertions List, SBOM, and Full Price Proposal by May 28, 2027 (1700 EST).`,
  },
  {
    number: "3",
    title: "Compete for Prizes & OTAs",
    description:
      "Passing Non-Traditional vendors compete on the GRA Implementation Demo leaderboard for the $2.0M Prize Purse, then converge with qualifying Traditional vendors for Prototype OTA selection and potential follow-on production under 10 U.S.C. § 4022(f).",
  },
];

// ─── Get Started ───

export const getStartedContent = {
  titleStart: "Ready to",
  titleHighlight: "Ignite?",
  description: `Prometheus Flame Trial 1 (Special Notice <strong>FA8694-27-S-3333</strong>) is now open. Review the <a href='${SAM_GOV_URL}' class='inline-link' target='_blank' rel='noopener noreferrer'>official SAM.gov posting</a>, the <a href='https://open-arsenal.gitlab.io' class='inline-link' target='_blank' rel='noopener noreferrer'>Open Arsenal GRAs</a>, and the <a href='${STARTER_KIT_DOCS_URL}' class='inline-link' target='_blank' rel='noopener noreferrer'>AMS GRA Hello World Starter Kit</a>, then submit your Registration Package and Step 1 White Paper to <strong>AFLCMC.opensource.challenge@us.af.mil</strong> by <strong>March 26, 2027 at 1700 EST</strong>.`,
  buttonText: "SUBMIT REGISTRATION & STEP 1",
  buttonIcon: "ClockIcon",
};
