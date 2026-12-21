export type StubActionKind = 'demo' | 'login' | 'trial';

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface MegaMenuGroup {
  id: string;
  label: string;
  featured: {
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
  };
  linksHeading: string;
  links: NavLinkItem[];
}

export interface HeroCtaItem {
  label: string;
  href: string;
  kind: StubActionKind;
  variant: 'primary' | 'secondary';
}

export interface TrustSlot {
  id: string;
  label: string;
  markStyle: 'serif' | 'geometric' | 'mono' | 'tracked';
  category: 'Placeholder';
}

export interface NextGenTab {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  stageBadge: string;
  stageTitle: string;
  stageSubtitle: string;
  pipBadge: string;
  pipCaption: string;
}

export interface BuildStep {
  id: string;
  title: string;
  description: string;
  stageBadge: string;
  stageLabel: string;
  stageTitle: string;
  sampleItems: string[];
}

export interface BeforeAfterRole {
  id: string;
  title: string;
  tag: 'Placeholder';
  beforeQuote: string;
  afterQuote: string;
  featured: boolean;
  desktopPos: { left: string; top: string };
}

export interface VoiceStory {
  id: string;
  orgMark: string;
  quoteBadge: string;
  quote: string;
  roleTitle: string;
  accentVariant: 'navy' | 'blue' | 'sky' | 'deep';
  modalTitle: string;
  modalSubtitle: string;
  modalTranscript: string;
  modalNote: string;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  links: NavLinkItem[];
}

export interface SocialLinkItem {
  id: 'linkedin' | 'twitter' | 'youtube' | 'github';
  label: string;
  href: string;
}

export interface SiteContent {
  announcement: {
    badge: string;
    ctaLabel: string;
    href: string;
  };
  navbar: {
    brandAlt: string;
    megaMenus: MegaMenuGroup[];
    directLink: { label: string; href: string };
    actions: {
      login: { label: string; href: string; kind: StubActionKind };
      demo: { label: string; href: string; kind: StubActionKind };
      trial: { label: string; href: string; kind: StubActionKind };
    };
  };
  hero: {
    headline: string;
    subtitle: string;
    ctas: HeroCtaItem[];
  };
  trust: {
    label: string;
    slots: TrustSlot[];
  };
  shift: {
    struckPhrase: string;
    livePhrase: string;
    paragraphs: [string, string];
  };
  nextGen: {
    kicker: string;
    tabs: [NextGenTab, NextGenTab];
  };
  build: {
    heading: string;
    steps: [BuildStep, BuildStep, BuildStep, BuildStep];
  };
  beforeAfter: {
    heading: string;
    beforeLabel: string;
    afterLabel: string;
    sliderAriaLabel: string;
    roles: [
      BeforeAfterRole,
      BeforeAfterRole,
      BeforeAfterRole,
      BeforeAfterRole,
      BeforeAfterRole,
    ];
  };
  voices: {
    heading: string;
    watchLabel: string;
    cards: [VoiceStory, VoiceStory, VoiceStory, VoiceStory];
  };
  community: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
    posterEyebrow: string;
    posterTitle: string;
    posterSubtitle: string;
    posterCta: string;
  };
  audience: {
    left: {
      title: string;
      description: string;
      primaryCta: { label: string; href: string; kind: StubActionKind };
      secondaryCta: { label: string; href: string; kind: StubActionKind };
    };
    right: {
      title: string;
      description: string;
      cta: { label: string; href: string };
    };
  };
  bottomCta: {
    headingLine1: string;
    headingAccent: string;
    primaryCta: { label: string; href: string; kind: StubActionKind };
    secondaryCta: { label: string; href: string; kind: StubActionKind };
  };
  footer: {
    groups: [
      FooterLinkGroup,
      FooterLinkGroup,
      FooterLinkGroup,
      FooterLinkGroup,
      FooterLinkGroup,
      FooterLinkGroup,
    ];
    socialLinks: [SocialLinkItem, SocialLinkItem, SocialLinkItem, SocialLinkItem];
    copyright: string;
    legalLinks: [NavLinkItem, NavLinkItem];
  };
  stubModal: {
    titles: Record<StubActionKind, string>;
    notice: string;
    emailPlaceholder: string;
    orgPlaceholder: string;
    emptyError: string;
    simulatedError: string;
    submittedHeading: string;
    submittedBody: string;
  };
}

export const siteContent: SiteContent = {
  announcement: {
    badge: 'NEW',
    ctaLabel: 'Explore the unified cohort workspace',
    href: '#',
  },
  navbar: {
    brandAlt: 'EduCentro',
    megaMenus: [
      {
        id: 'platform',
        label: 'Products',
        featured: {
          badge: 'Workspace',
          title: 'Interactive Cohort Studio',
          description:
            'Author live labs, structured rubrics, and guided formative reviews in one academic environment.',
          ctaLabel: 'Explore studio architecture',
          href: '#',
        },
        linksHeading: 'Core Modules',
        links: [
          {
            label: 'Cohort Studio',
            href: '#',
            description: 'Guided hands-on labs with real project workspaces.',
          },
          {
            label: 'Progress Review',
            href: '#',
            description: 'Live collaborative walkthroughs with mentor notes.',
            badge: 'Live',
          },
          {
            label: 'Rubric Engine',
            href: '#',
            description: 'Transparent, competency-weighted evaluation matrices.',
          },
          {
            label: 'Session Integrity',
            href: '#',
            description: 'Authentic work verification built for modern tooling.',
          },
        ],
      },
      {
        id: 'resources',
        label: 'Resources',
        featured: {
          badge: 'Guides',
          title: 'Curriculum Design Playbooks',
          description:
            'Blueprints for structuring applied labs, mentor check-ins, and clear competency rubrics.',
          ctaLabel: 'Browse educator library',
          href: '#',
        },
        linksHeading: 'Educator Library',
        links: [
          {
            label: 'Faculty Guides',
            href: '#',
            description: 'Step-by-step patterns for applied cohort instruction.',
          },
          {
            label: 'Syllabus Blueprints',
            href: '#',
            description: 'Modular term schedules and checkpoint templates.',
          },
          {
            label: 'Educator Community',
            href: '#',
            description: 'Open symposiums, peer circles, and shared labs.',
          },
          {
            label: 'System Architecture',
            href: '#',
            description: 'Accessibility, privacy, and local sandbox standards.',
          },
        ],
      },
    ],
    directLink: { label: 'Programs', href: '#' },
    actions: {
      login: { label: 'Log in', href: '#', kind: 'login' },
      demo: { label: 'Request demo', href: '#', kind: 'demo' },
      trial: { label: 'Start free trial', href: '#', kind: 'trial' },
    },
  },
  hero: {
    headline: 'Teach for the applied era',
    subtitle:
      'Move beyond static worksheets with live cohort workspaces, guided AI fluency labs, and transparent rubric reviews.',
    ctas: [
      {
        label: 'Start free trial',
        href: '#',
        kind: 'trial',
        variant: 'primary',
      },
      {
        label: 'For learners',
        href: '#',
        kind: 'demo',
        variant: 'secondary',
      },
    ],
  },
  trust: {
    label: 'Placeholder institution slots — academic & training cohorts worldwide',
    slots: [
      { id: 'slot-01', label: 'INSTITUTION 01', markStyle: 'tracked', category: 'Placeholder' },
      { id: 'slot-02', label: 'ACADEMY 02', markStyle: 'geometric', category: 'Placeholder' },
      { id: 'slot-03', label: 'CAMPUS 03', markStyle: 'serif', category: 'Placeholder' },
      { id: 'slot-04', label: 'FACULTY 04', markStyle: 'mono', category: 'Placeholder' },
      { id: 'slot-05', label: 'COHORT 05', markStyle: 'tracked', category: 'Placeholder' },
      { id: 'slot-06', label: 'INSTITUTE 06', markStyle: 'geometric', category: 'Placeholder' },
      { id: 'slot-07', label: 'LABS 07', markStyle: 'mono', category: 'Placeholder' },
      { id: 'slot-08', label: 'COLLEGE 08', markStyle: 'serif', category: 'Placeholder' },
      { id: 'slot-09', label: 'CENTER 09', markStyle: 'tracked', category: 'Placeholder' },
      { id: 'slot-10', label: 'SCHOOL 10', markStyle: 'geometric', category: 'Placeholder' },
      { id: 'slot-11', label: 'FELLOWS 11', markStyle: 'serif', category: 'Placeholder' },
      { id: 'slot-12', label: 'STUDIO 12', markStyle: 'mono', category: 'Placeholder' },
      { id: 'slot-13', label: 'PROGRAM 13', markStyle: 'tracked', category: 'Placeholder' },
      { id: 'slot-14', label: 'GUILD 14', markStyle: 'geometric', category: 'Placeholder' },
      { id: 'slot-15', label: 'SEMINAR 15', markStyle: 'serif', category: 'Placeholder' },
      { id: 'slot-16', label: 'UNIVERSITY 16', markStyle: 'tracked', category: 'Placeholder' },
    ],
  },
  shift: {
    struckPhrase: 'is changing',
    livePhrase: 'has changed.',
    paragraphs: [
      'Learners now build alongside intelligent tools every day, yet coursework still tests isolated recall on static sheets.',
      'EduCentro replaces fragmented handoffs with authentic project workspaces where educators observe reasoning, guide prompt craft, and evaluate real mastery.',
    ],
  },
  nextGen: {
    kicker: 'The modern learning workflow',
    tabs: [
      {
        id: 'cohort-studio',
        eyebrow: 'Guided Practice',
        title: 'Cohort Studio',
        description:
          'Interactive project sandboxes with live voice check-ins that evaluate how learners reason through real coursework.',
        linkLabel: 'Explore Cohort Studio',
        stageBadge: '30 min checkpoint',
        stageTitle: 'Cohort Studio — Guided Checkpoint',
        stageSubtitle:
          'Live workspace pairing multi-file lab execution with conversational mentor reflection.',
        pipBadge: 'Listening',
        pipCaption: 'Guided Oral Check-in',
      },
      {
        id: 'progress-review',
        eyebrow: 'Collaborative Labs',
        title: 'Progress Review',
        description:
          'Synchronous mentor-learner pair sessions in a full project workspace with shared cursors, rubrics, and video.',
        linkLabel: 'Explore Progress Review',
        stageBadge: 'Live Session',
        stageTitle: 'Progress Review — Pair Walkthrough',
        stageSubtitle:
          'Real-time collaborative review with shared project context and structured competency notes.',
        pipBadge: 'Live Dual Cam',
        pipCaption: 'Mentor & Learner',
      },
    ],
  },
  build: {
    heading: 'Mirror coursework with real practice',
    steps: [
      {
        id: 'step-blueprints',
        title: 'Real projects, not trivia',
        description:
          'Place learners inside multi-file repositories, docs, and terminals that reflect authentic disciplinary work.',
        stageBadge: 'Workspace IDE',
        stageLabel: 'Project Repository',
        stageTitle: 'Multi-file Lab Blueprint',
        sampleItems: [
          'curriculum/src/module-runner.ts',
          'curriculum/tests/checkpoint.spec.ts',
          'PLAN.md — Architectural reasoning brief',
        ],
      },
      {
        id: 'step-labs',
        title: 'Tool fluency, not memorization',
        description:
          'Observe how learners scope prompts, verify outputs, and refine solutions alongside guided lab assistants.',
        stageBadge: 'Active Lab Queue',
        stageLabel: 'Prompt Trace',
        stageTitle: 'Active Lab Queue — Guided Session',
        sampleItems: [
          '@lab-module Verify edge cases before refactoring',
          'Plan mode selected · Context scoped to 3 files',
          'Reasoning trace logged for mentor walkthrough',
        ],
      },
      {
        id: 'step-rubrics',
        title: 'Uphold integrity with transparency',
        description:
          'Maintain fair cohort standards with clear session telemetry, workspace replay, and contextual anomaly notices.',
        stageBadge: 'Session Integrity',
        stageLabel: 'Proctor Guard',
        stageTitle: 'Contextual Integrity Monitor',
        sampleItems: [
          'Unverified external overlay flagged (Placeholder)',
          'Workspace timeline synced with oral check-in',
          'Full replay context preserved for faculty review',
        ],
      },
      {
        id: 'step-mastery',
        title: 'Clear, explainable rubrics',
        description:
          'Turn every submission into an auditable competency breakdown aligned to institutional standards.',
        stageBadge: 'Rubric Matrix',
        stageLabel: 'Competency Breakdown',
        stageTitle: 'Weighted Competency Scorecard',
        sampleItems: [
          'Problem Decomposition',
          'System & Code Quality',
          'Verification & Edge Cases',
          'Tool & Prompt Fluency',
        ],
      },
    ],
  },
  beforeAfter: {
    heading: 'Build cohorts for the applied era',
    beforeLabel: 'BEFORE — Manual Handoffs',
    afterLabel: 'AFTER — Unified Studio',
    sliderAriaLabel: 'Compare before and after EduCentro workflow',
    roles: [
      {
        id: 'role-1',
        title: 'Program Chair',
        tag: 'Placeholder',
        beforeQuote: '"Syllabi live across six disconnected folders."',
        afterQuote: '"Every track runs on one live blueprint."',
        featured: false,
        desktopPos: { left: '5%', top: '46%' },
      },
      {
        id: 'role-2',
        title: 'Lab Mentor',
        tag: 'Placeholder',
        beforeQuote: '"I grade static zip files days later."',
        afterQuote: '"I replay reasoning steps in seconds."',
        featured: false,
        desktopPos: { left: '23%', top: '12%' },
      },
      {
        id: 'role-3',
        title: 'Lead Instructor',
        tag: 'Placeholder',
        beforeQuote: '"I stitch rubrics together by hand."',
        afterQuote: '"I coach learners while rubrics score live."',
        featured: true,
        desktopPos: { left: '42%', top: '44%' },
      },
      {
        id: 'role-4',
        title: 'Curriculum Lead',
        tag: 'Placeholder',
        beforeQuote: '"Updates break across cohort copies."',
        afterQuote: '"One module syncs to every section."',
        featured: false,
        desktopPos: { left: '63%', top: '48%' },
      },
      {
        id: 'role-5',
        title: 'Academic Dean',
        tag: 'Placeholder',
        beforeQuote: '"Readiness metrics arrive post-term."',
        afterQuote: '"Competency signals update every week."',
        featured: false,
        desktopPos: { left: '80%', top: '14%' },
      },
    ],
  },
  voices: {
    heading: 'Voices from placeholder cohorts',
    watchLabel: 'Watch',
    cards: [
      {
        id: 'voice-01',
        orgMark: 'PLACEHOLDER ORG 01',
        quoteBadge: 'Placeholder Testimonial',
        quote:
          '[Placeholder quote illustrating how faculty consolidated weekly labs and oral check-ins.]',
        roleTitle: 'Placeholder Role · Faculty Lead',
        accentVariant: 'navy',
        modalTitle: 'Placeholder Story Preview',
        modalSubtitle: 'Placeholder Org 01 — Faculty Lead',
        modalTranscript:
          'Placeholder transcript: Illustrative story modal showing where an institution case study video and verified quote will appear.',
        modalNote: 'Placeholder media — no external video stream or customer claim.',
      },
      {
        id: 'voice-02',
        orgMark: 'PLACEHOLDER ORG 02',
        quoteBadge: 'Placeholder Testimonial',
        quote:
          '[Placeholder quote illustrating learner clarity across multi-week applied studio projects.]',
        roleTitle: 'Placeholder Role · Lab Director',
        accentVariant: 'blue',
        modalTitle: 'Placeholder Story Preview',
        modalSubtitle: 'Placeholder Org 02 — Lab Director',
        modalTranscript:
          'Placeholder transcript: Illustrative story modal showing where an educator walkthrough and verified outcomes will appear.',
        modalNote: 'Placeholder media — no external video stream or customer claim.',
      },
      {
        id: 'voice-03',
        orgMark: 'PLACEHOLDER ORG 03',
        quoteBadge: 'Placeholder Testimonial',
        quote:
          '[Placeholder quote illustrating consistent mentor onboarding with shared rubric matrices.]',
        roleTitle: 'Placeholder Role · Program Chair',
        accentVariant: 'deep',
        modalTitle: 'Placeholder Story Preview',
        modalSubtitle: 'Placeholder Org 03 — Program Chair',
        modalTranscript:
          'Placeholder transcript: Illustrative story modal showing where a department spotlight video will appear.',
        modalNote: 'Placeholder media — no external video stream or customer claim.',
      },
      {
        id: 'voice-04',
        orgMark: 'PLACEHOLDER ORG 04',
        quoteBadge: 'Placeholder Testimonial',
        quote:
          '[Placeholder quote illustrating constructive formative feedback inside live pair sessions.]',
        roleTitle: 'Placeholder Role · Dean of Studies',
        accentVariant: 'sky',
        modalTitle: 'Placeholder Story Preview',
        modalSubtitle: 'Placeholder Org 04 — Dean of Studies',
        modalTranscript:
          'Placeholder transcript: Illustrative story modal showing where an academic leadership interview will appear.',
        modalNote: 'Placeholder media — no external video stream or customer claim.',
      },
    ],
  },
  community: {
    heading: 'One more thing…',
    description:
      'Join educators, mentors, and learners in open studio challenges, curriculum symposiums, and peer practice circles designed for the applied era.',
    ctaLabel: 'Free learner sign up',
    ctaHref: '#',
    posterEyebrow: 'EDUCENTRO SYMPOSIUM',
    posterTitle: 'Converge',
    posterSubtitle: 'Open Cohort Showcase · Placeholder Edition',
    posterCta: 'Register for Next Edition',
  },
  audience: {
    left: {
      title: 'For Institutions',
      description:
        'Run authentic project labs, live mentor reviews, and transparent competency rubrics across every cohort.',
      primaryCta: { label: 'Start free trial', href: '#', kind: 'trial' },
      secondaryCta: { label: 'Request demo', href: '#', kind: 'demo' },
    },
    right: {
      title: 'For Learners',
      description:
        'Practice on real multi-file challenges and sharpen applied problem-solving.',
      cta: { label: 'Join the community', href: '#' },
    },
  },
  bottomCta: {
    headingLine1: 'Ready to teach for',
    headingAccent: 'the applied era',
    primaryCta: { label: 'Start free trial', href: '#', kind: 'trial' },
    secondaryCta: { label: 'For learners', href: '#', kind: 'demo' },
  },
  footer: {
    groups: [
      {
        id: 'products',
        title: 'Products',
        links: [
          { label: 'Cohort Studio', href: '#' },
          { label: 'Progress Review', href: '#' },
          { label: 'Rubric Engine', href: '#' },
          { label: 'Session Integrity', href: '#' },
          { label: 'Curriculum Hub', href: '#' },
        ],
      },
      {
        id: 'features',
        title: 'Capabilities',
        links: [
          { label: 'Multi-File Sandboxes', href: '#' },
          { label: 'Tool Fluency Traces', href: '#' },
          { label: 'Oral Checkpoints', href: '#' },
          { label: 'Competency Analytics', href: '#' },
        ],
      },
      {
        id: 'resources',
        title: 'Resources',
        links: [
          { label: 'Faculty Playbooks', href: '#' },
          { label: 'Syllabus Blueprints', href: '#' },
          { label: 'Symposium Archive', href: '#' },
          { label: 'Accessibility Guide', href: '#' },
        ],
      },
      {
        id: 'help',
        title: 'Platform Help',
        links: [
          { label: 'Documentation', href: '#' },
          { label: 'Rubric Standards', href: '#' },
          { label: 'Sandbox Environment', href: '#' },
          { label: 'System Status', href: '#' },
        ],
      },
      {
        id: 'organization',
        title: 'EduCentro',
        links: [
          { label: 'About Overview', href: '#' },
          { label: 'Brand System', href: '#' },
          { label: 'Academic Advisory', href: '#' },
          { label: 'Privacy Architecture', href: '#' },
        ],
      },
      {
        id: 'get-started',
        title: 'Get Started',
        links: [
          { label: 'Start Free Trial', href: '#' },
          { label: 'Request Walkthrough', href: '#' },
          { label: 'Learner Community', href: '#' },
          { label: 'Educator Sign In', href: '#' },
        ],
      },
    ],
    socialLinks: [
      { id: 'linkedin', label: 'EduCentro LinkedIn (Placeholder)', href: '#' },
      { id: 'twitter', label: 'EduCentro X (Placeholder)', href: '#' },
      { id: 'youtube', label: 'EduCentro Video (Placeholder)', href: '#' },
      { id: 'github', label: 'EduCentro Open Docs (Placeholder)', href: '#' },
    ],
    copyright: '© 2026 EduCentro · Reference Architecture Prototype',
    legalLinks: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
    ],
  },
  stubModal: {
    titles: {
      demo: 'Request a Sample Demo',
      trial: 'Start a Prototype Trial',
      login: 'Educator Portal (Stub)',
    },
    notice: 'Non-functional prototype stub: nothing typed here is sent or stored.',
    emailPlaceholder: 'sample.educator@example.edu',
    orgPlaceholder: 'Sample Institution',
    emptyError: 'Please enter a sample email to test the stub.',
    simulatedError:
      'Simulated notice: form actions are disabled in prototype mode.',
    submittedHeading: 'Stub confirmation:',
    submittedBody: 'Zero data was sent or stored.',
  },
};
