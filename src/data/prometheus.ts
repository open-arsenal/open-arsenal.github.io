import type { 
  HookQuestion, 
  TimelineTrial, 
  FaqItem, 
  MechanicItem, 
  ParticipantStep 
} from "../types";

export const hookQuestions: HookQuestion[] = [
  {
    question: "Leader in modern software?",
    answer: "Bring your expertise to the mission.",
    iconPaths: [
      "M13 2L3 14H12L11 22L21 10H12L13 2Z",
    ],
  },
  {
    question: "Seeking recurring funding?",
    answer: "Secure long-term support for your open-source innovation.",
    iconPaths: [
      "M12 1V23M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6",
    ],
  },
  {
    question: "Ready to shape the future?",
    answer: "Define next-gen autonomy and mission systems.",
    iconPaths: [
      "M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z",
      "M12 8V16M8 12H16",
    ],
  },
];

export const hookPunchline = "And get paid to do it all.";


// ─── Timeline Trials ───

export const timelineTrials: TimelineTrial[] = [
  {
    date: "13 APRIL 2026",
    title: "Draft Request for Solutions (RFS) #1 Release",
    description:
      "Initial release for industry feedback and collaborative refinement.",
    url: "https://sam.gov/workspace/contract/opp/68a071f69a1c4ec883b8392c5ae040b1/view",
    status: "highlight",
  },
  {
    date: "EARLY MAY 2026",
    title: "Draft  Request for Solutions (RFS) #2 Release",
    description: "Refined solicitation documents based on industry feedback.",
    status: "deemphasize",
  },
  {
    date: "MAY 2026",
    title:
      "<a href='/platforms' class='inline-link'>AMS GRA</a> & <a href='/autonomy' class='inline-link'>A-GRA</a> Standards",
    description: "Official release of the technical standards.",
    status: "deemphasize",
  },
  {
    date: "JUNE 2026",
    title: "Official Solicitation (Trial I)",
    description: "Final Request for Solutions published on SAM.gov.",
    status: "deemphasize",
  },
  {
    date: "SEPTEMBER 2026",
    title: "Trial I: The Spark",
    description: "Initial live-fire competition and modular benchmarks.",
    outcomes: ["Prizes", "Follow-on Prototype OTs"],
    status: "deemphasize",
  },
  {
    date: "DECEMBER 2026",
    title: "Trial II: The Forge",
    description: "Advanced autonomy and multi-system orchestration.",
    outcomes: ["Prizes", "Follow-on Prototype OTs"],
    status: "deemphasize",
  },
  {
    date: "MARCH 2027",
    title: "Trial III: The Hearth",
    description: "Full-scale mission capability and architectural hardening.",
    outcomes: ["Prizes", "Follow-on Prototype OTs"],
    status: "deemphasize",
  },
  {
    date: "JUNE 2027",
    title: "Trial IV: The Beacon",
    description: "Extended mission capability and architectural hardening.",
    outcomes: ["Prizes", "Follow-on Prototype OTs"],
    status: "deemphasize",
  },
  {
    date: "BEYOND",
    title: "Continuous Competition",
    description: "Fly-off trials continue every 3 months.",
    status: "deemphasize",
  },
];


// ─── FAQ ───

export const faqs: FaqItem[] = [
  {
    q: "Can teams enter after Trial I?",
    a: "Yes. The challenge is structured as an open competition. Offerors may enter at any time, and participation in a prior trial is not required.",
  },
  {
    q: "What criteria will be used to evaluate solutions?",
    a: "See the final solicitation for a specific trial for the official evaluation criteria. Generally, evaluation factors focus on mission performance, usability, standards compliance (<a href='/platforms' class='inline-link'>AMS GRA</a> / <a href='/autonomy' class='inline-link'>A-GRA</a>), and risk.",
  },
  {
    q: "What are early-trial deliverables?",
    a: "Competitive early-trial solutions should include open-source implementations, turn-key example projects, public repositories or websites, getting-started guides, documentation, and instructional videos.  Once the Trials produce robust open-source implementations of <a href=\"/platforms\" class=\"inline-link\">AMS GRA</a> and <a href=\"/autonomy\" class=\"inline-link\">A-GRA</a>, then subsiquent trials  will increasingly focus on specific autonomy and mission systems applications (e.g., weather avoidance).",
  },
  {
    q: "Who is eligible to participate?",
    a: "We welcome all participants, ranging from non-traditional defense contractors, academia, commercial entities, and others from US or allied countries. The goal is to leverage the best of the global open-source ecosystem.",
  },
  {
    q: "How is funding awarded?",
    a: "Funding is awarded from the program's central pool based on performance in each cycle, typically utilizing Prize awards and Other Transaction Authority (OTA) agreements.",
  },
  {
    q: "What is the cadence of the competition cycles?",
    a: "The competition operates on 3-month cycles. This allows for rapid iteration, continuous evaluation, and frequent opportunities for new entrants to join.",
  },
  {
    q: "What is the scope for follow-on contracts?",
    a: "We welcome vendors' feedback to shape the scope for follow-on contracts.  Examples could include: expanding open-source code base for full compliance for the full <a href=\"/platforms\" class=\"inline-link\">AMS GRA</a> and <a href=\"/autonomy\" class=\"inline-link\">A-GRA</a> standards, fleshing out training/documentation materials, migrating implementation to the CUI or classified level code bases, supprting adopting weapon system impelementations, etc.",
  },
];

// ─── What Is It ───
export const whatIsItIntro = {
  titleStart: "What",
  titleHighlight: "Exactly",
  titleEnd: "is Prometheus Flame?",
  pitch: "Prometheus Flame is a recurring, rapid-fire competition where software developers, engineers, mission systems, and autonomy experts compete to solve specific mission challenges. Instead of lengthy, traditional defense contracts, we host 3-month competition cycles where teams bring their open-architecture solutions to the table, test them in rapid fly-offs, and get paid for their success.",
  endGoalTitle: "The End Goal",
  endGoalText: "Bootstrap a vibrant ecosystem around open-source, standards-compliant autonomy and mission systems product lines. Identify and partner with world-class vendors to tackle our toughest operational challenges head-on."
};



export const mechanics: MechanicItem[] = [
  {
    icon: "FileCheckIcon",
    title: "The Challenges",
    description: "Every three months, we release new, specific mission systems and autonomy challenges. These aren't hypothetical whitepapers—they are tangible problems that need working code and functional systems."
  },
  {
    icon: "ArrowUpIcon",
    title: "The Fly-Offs",
    description: "Teams develop their solutions using essential open standards—specifically <a href=\"/platforms\" class=\"text-link\"><strong>AMS GRA</strong></a> and <a href=\"/autonomy\" class=\"text-link\"><strong>A-GRA</strong></a>—and bring them to our challenge trials. You build it, you bring it, we test it in a rapid, rigorous environment."
  },
  {
    icon: "DollarCircleIcon",
    title: "The Funding",
    description: "We have a dedicated funding pool. If your solution meets the challenge metrics and adheres to modular, open standards, you win a share of the prize pool—plus, successful participants are eligible for Other Transaction Authority (OTA) awards."
  }
];

// ─── Participants ───
export const participantsIntro = "This is not a typical solicitation. Offerors may enter at any time, whether they are bringing a fresh idea or an existing prototype. Participation in a prior phase is not required.";



export const participantSteps: ParticipantStep[] = [
  {
    number: "1",
    title: "Apply",
    description: "Send entry information, organization details, proof of U.S. or allied ownership/headquarters, and official GitLab account names."
  },
  {
    number: "2",
    title: "Build",
    description: "Build <a href=\"/platforms\" class=\"inline-link\">AMS GRA</a> and/or <a href=\"/autonomy\" class=\"inline-link\">A-GRA</a>-compliant open-source software, example projects, documentation, and public-facing resources."
  },
  {
    number: "3",
    title: "Perform",
    description: "Demonstrate mission performance, usability, technical implementation, standards compliance, and a credible path to follow-on work."
  }
];

// ─── Get Started ───
export const getStartedContent = {
  titleStart: "Ready to",
  titleHighlight: "Ignite?",
  description: "The final Prometheus Flame solicitation is coming soon. In the interim, look out for the <a href=\"/platforms\" class=\"inline-link\">AMS GRA</a> and <a href=\"/autonomy\" class=\"inline-link\">A-GRA</a> standards public release (which all solutions must leverage) alongside an upcoming draft solicitation for your feedback--all to be released in early-to-mid May.",
  buttonText: "FINAL SOLICITATION COMING JUNE 2026",
  buttonIcon: "ClockIcon"
};
