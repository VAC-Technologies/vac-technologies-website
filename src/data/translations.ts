import { BUDGET_TIMELINES, PROJECT_TYPES } from "./site-content";

export type Locale = "en" | "kn" | "hi";

export const LOCALE_OPTIONS: { code: Locale; nativeLabel: string; shortLabel: string; ariaLabel: string }[] = [
  { code: "en", nativeLabel: "English", shortLabel: "EN", ariaLabel: "English" },
  { code: "kn", nativeLabel: "ಕನ್ನಡ", shortLabel: "ಕನ್ನಡ", ariaLabel: "Kannada" },
  { code: "hi", nativeLabel: "हिन्दी", shortLabel: "हिन्दी", ariaLabel: "Hindi" },
];

export interface SiteTranslations {
  skipToContent: string;
  nav: {
    services: string;
    projects: string;
    techStack: string;
    about: string;
    contact: string;
    cta: string;
    location: string;
    openMenu: string;
    closeMenu: string;
    themeLabel: string;
    switchToDark: string;
    switchToLight: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: {
      id: "mobile" | "python-ai" | "mvp";
      tag: string;
      title: string;
      description: string;
    }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    allReposLink: string;
    viewRepo: string;
    items: {
      id: "kkrtc" | "technova";
      category: string;
      title: string;
      description: string;
    }[];
  };
  techStack: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    steps: {
      step: string;
      title: string;
      description: string;
    }[];
    stackEyebrow: string;
    stackTags: string;
    categories: Record<string, string>;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraph1Before: string;
    paragraph1After: string;
    paragraph2: string;
    meta: {
      baseLabel: string;
      baseValue: string;
      focusLabel: string;
      focusValue: string;
      modelLabel: string;
      modelValue: string;
    };
    motto: string;
    mottoCaption: string;
    principles: {
      title: string;
      description: string;
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cards: {
      location: string;
      locationValue: string;
      email: string;
      phone: string;
      github: string;
      website: string;
    };
    formHeading: string;
    requiredNoteBefore: string;
    requiredNoteWord: string;
    requiredNoteAfter: string;
    fields: {
      nameLabel: string;
      nameHint: string;
      namePlaceholder: string;
      nameError: string;
      emailLabel: string;
      emailHint: string;
      emailPlaceholder: string;
      emailError: string;
      projectTypeLegend: string;
      budgetLabel: string;
      detailsLabel: string;
      detailsHint: string;
      detailsPlaceholder: string;
      detailsError: string;
    };
    projectTypeLabels: Record<(typeof PROJECT_TYPES)[number], string>;
    budgetLabels: Record<(typeof BUDGET_TIMELINES)[number], string>;
    submitBtn: string;
    submittingBtn: string;
    mailtoFallback: string;
    sendDirectLink: string;
    receipt: {
      eyebrow: string;
      greeting: string;
      bodyBefore: string;
      bodyMiddle: string;
      bodyAfter: string;
      refIdLabel: string;
      budgetLabel: string;
      sendCopyBtn: string;
      resetBtn: string;
    };
  };
  footer: {
    tagline: string;
    copyright: string;
    engineeredIn: string;
    emailLabel: string;
  };
}

export const TRANSLATIONS: Record<Locale, SiteTranslations> = {
  en: {
    skipToContent: "Skip to main content",
    nav: {
      services: "Services",
      projects: "Projects",
      techStack: "Tech Stack",
      about: "About",
      contact: "Contact",
      cta: "Let's build",
      location: "Karnataka, India",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      themeLabel: "Color theme",
      switchToDark: "Switch to dark theme",
      switchToLight: "Switch to light theme",
      languageLabel: "Language",
    },
    hero: {
      eyebrow: "Software Development & Product Innovation • India",
      headline: "Engineering Scalable Software & Intelligent Digital Products.",
      subheadline:
        "Bridging product vision to production impact—cross-platform mobile apps in Flutter, Python & AI automation, and zero-to-one systems built by a focused team in Karnataka.",
      primaryCta: "Build With Us",
      secondaryCta: "Explore GitHub",
    },
    services: {
      eyebrow: "What We Build",
      heading: "Full-stack software built for clarity and scale",
      subtitle:
        "From your initial product prototype to production cloud systems, we engineer every layer with architectural discipline.",
      items: [
        {
          id: "mobile",
          tag: "Mobile Engineering",
          title: "Cross-Platform Mobile Development",
          description:
            "High-performance Android & iOS applications built with Flutter & Dart from a clean, maintainable codebase.",
        },
        {
          id: "python-ai",
          tag: "Data & Automation",
          title: "Python & AI Engineering",
          description:
            "Custom backends, REST APIs, workflow automation, and practical machine learning solutions built for real workloads.",
        },
        {
          id: "mvp",
          tag: "Zero-to-One",
          title: "MVP & Product Innovation",
          description:
            "Rapid prototyping, full-stack web apps, and scalable cloud architecture tailored for startups and growing businesses.",
        },
      ],
    },
    projects: {
      eyebrow: "Innovation Lab",
      heading: "Featured Projects",
      subtitle:
        "Original products and engineering platforms we design, build, and maintain in the open.",
      allReposLink: "All repositories on GitHub",
      viewRepo: "View repository",
      items: [
        {
          id: "kkrtc",
          category: "MOBILE APPLICATION",
          title: "KKRTC Transit Utility",
          description:
            "Mobile-first commuter and route lookup application engineered in Dart and Flutter for responsive performance across Android and iOS.",
        },
        {
          id: "technova",
          category: "AUTOMATION & BACKEND",
          title: "Technova Platform",
          description:
            "Modular Python-driven software platform for technical workflows, architected for resilient backend automation and rapid extensibility.",
        },
      ],
    },
    techStack: {
      eyebrow: "Engineering Approach",
      heading: "How we take software from concept to production",
      subtitle:
        "Pragmatic tools chosen for maintainability, cross-platform reach, and predictable production performance.",
      steps: [
        {
          step: "01",
          title: "Discover & Scope",
          description:
            "We align on business goals, core user workflows, technical constraints, and a realistic first release milestone.",
        },
        {
          step: "02",
          title: "Architect & Build",
          description:
            "Clean modular architecture, iterative engineering sprints, and transparent working demos across mobile, backend, and web.",
        },
        {
          step: "03",
          title: "Deploy & Scale",
          description:
            "Automated CI/CD releases, observability, and a resilient cloud foundation engineered to grow with demand.",
        },
      ],
      stackEyebrow: "Core Technology Stack",
      stackTags: "Mobile • Backend & AI • Web • Cloud Data",
      categories: {
        Dart: "Language",
        Flutter: "Cross-Platform UI",
        Python: "Core Backend & AI",
        FastAPI: "Async REST APIs",
        "React / Next.js": "Web Engineering",
        Firebase: "Realtime & Auth",
        PostgreSQL: "Relational Data",
        "Git / GitHub": "CI/CD & Open Source",
      },
    },
    about: {
      eyebrow: "About VAC Technologies",
      heading: "An agile Indian software studio built for real-world execution",
      paragraph1Before: "Based in Karnataka, India, ",
      paragraph1After:
        " is a software development and product innovation company bridging custom client engineering with original product creation.",
      paragraph2:
        "Whether shipping commuter-first Flutter applications or building modular Python automation backends, our team focuses on clean codebases, reliable delivery timelines, and software that remains easy to evolve long after launch.",
      meta: {
        baseLabel: "Base",
        baseValue: "Karnataka, India",
        focusLabel: "Focus",
        focusValue: "Mobile, AI & MVPs",
        modelLabel: "Model",
        modelValue: "Studio + R&D Lab",
      },
      motto: "Knowing something is better than nothing.",
      mottoCaption: "Guiding Philosophy • VAC Technologies",
      principles: [
        {
          title: "Client Engineering + Product Lab",
          description:
            "We pair dedicated client delivery with internal R&D—shipping real-world utilities and reusable platforms in the open.",
        },
        {
          title: "Architecture Before Velocity",
          description:
            "Maintainable schemas, typed interfaces, and clear module boundaries ensure rapid iterations never turn into technical debt.",
        },
        {
          title: "Pragmatic Full-Stack Ownership",
          description:
            "From Karnataka to global teams, we take accountability across mobile UX, backend APIs, data pipelines, and cloud deployment.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact & Inquiries",
      heading: "Build your next product with VAC Technologies",
      subtitle:
        "Share your product goals, timeline, and technical scope. We respond with clear next steps and an architecture-first scoping call.",
      cards: {
        location: "Location",
        locationValue: "Karnataka, India",
        email: "Direct Email",
        phone: "Phone / Call",
        github: "Open Source & Code",
        website: "Official Website",
      },
      formHeading: "Project Inquiry",
      requiredNoteBefore: "Fields marked with ",
      requiredNoteWord: "an asterisk",
      requiredNoteAfter: " are required.",
      fields: {
        nameLabel: "Name",
        nameHint: "Full name or primary contact",
        namePlaceholder: "Aarav Sharma",
        nameError: "Error: Enter your name (at least 2 characters).",
        emailLabel: "Email",
        emailHint: "Format: you@company.com",
        emailPlaceholder: "you@company.com",
        emailError: "Error: Enter a valid email like you@company.com.",
        projectTypeLegend: "Project Type",
        budgetLabel: "Budget / Timeline",
        detailsLabel: "Project Details",
        detailsHint:
          "Briefly describe your product goals, target platforms, or workflow needs (min 10 characters).",
        detailsPlaceholder:
          "We are looking to build a cross-platform mobile app and FastAPI backend...",
        detailsError: "Error: Please share at least 10 characters about your project.",
      },
      projectTypeLabels: {
        "Mobile App": "Mobile App",
        "Python / AI Solution": "Python / AI Solution",
        "Web MVP": "Web MVP",
        "Product Partnership": "Product Partnership",
      },
      budgetLabels: {
        "Discovery / Prototype (2–4 weeks)": "Discovery / Prototype (2–4 weeks)",
        "MVP Launch (1–2 months)": "MVP Launch (1–2 months)",
        "Full Product Build (3+ months)": "Full Product Build (3+ months)",
        "Ongoing Engineering Retainer": "Ongoing Engineering Retainer",
      },
      submitBtn: "Send Project Inquiry",
      submittingBtn: "Saving Inquiry...",
      mailtoFallback: "Or email directly via mailto",
      sendDirectLink: "Send directly to",
      receipt: {
        eyebrow: "Inquiry Saved",
        greeting: "Thank you,",
        bodyBefore: "Your project inquiry for",
        bodyMiddle: "has been saved to our database. Our team will review your scope and respond at",
        bodyAfter: ".",
        refIdLabel: "Reference ID",
        budgetLabel: "Budget / Timeline",
        sendCopyBtn: "Send Copy via Email App",
        resetBtn: "Submit Another Inquiry",
      },
    },
    footer: {
      tagline: "Software Development and Product Innovation Company • Karnataka, India",
      copyright: "All rights reserved.",
      engineeredIn: "Engineered in Karnataka, India",
      emailLabel: "Email",
    },
  },

  kn: {
    skipToContent: "ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ತೆರಳಿ",
    nav: {
      services: "ಸೇವೆಗಳು",
      projects: "ಯೋಜನೆಗಳು",
      techStack: "ತಂತ್ರಜ್ಞಾನ",
      about: "ನಮ್ಮ ಬಗ್ಗೆ",
      contact: "ಸಂಪರ್ಕಿಸಿ",
      cta: "ಪ್ರಾರಂಭಿಸೋಣ",
      location: "ಕರ್ನಾಟಕ, ಭಾರತ",
      openMenu: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ",
      closeMenu: "ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ",
      themeLabel: "ಬಣ್ಣದ ಥೀಮ್",
      switchToDark: "ಡಾರ್ಕ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      switchToLight: "ಲೈಟ್ ಮೋಡ್‌ಗೆ ಬದಲಿಸಿ",
      languageLabel: "ಭಾಷೆ",
    },
    hero: {
      eyebrow: "ಸಾಫ್ಟ್‌ವೇರ್ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಉತ್ಪನ್ನ ನಾವೀನ್ಯತೆ • ಭಾರತ",
      headline: "ವಿಸ್ತರಿಸಬಹುದಾದ ಸಾಫ್ಟ್‌ವೇರ್ ಮತ್ತು ಬುದ್ಧಿವಂತ ಡಿಜಿಟಲ್ ಉತ್ಪನ್ನಗಳ ನಿರ್ಮಾಣ.",
      subheadline:
        "ಉತ್ಪನ್ನದ ಕಲ್ಪನೆಯನ್ನು ನೈಜ ಪ್ರಭಾವಕ್ಕೆ ತರುವುದು — Flutter ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೊಬೈಲ್ ಆ್ಯಪ್‌ಗಳು, Python ಮತ್ತು AI ಆಟೋಮೇಷನ್, ಹಾಗೂ ಕರ್ನಾಟಕದ ತಜ್ಞ ತಂಡದಿಂದ ನಿರ್ಮಿತ ಜೀರೋ-ಟು-ಒನ್ ವ್ಯವಸ್ಥೆಗಳು.",
      primaryCta: "ನಮ್ಮೊಂದಿಗೆ ನಿರ್ಮಿಸಿ",
      secondaryCta: "GitHub ನೋಡಿ",
    },
    services: {
      eyebrow: "ನಾವು ಏನು ನಿರ್ಮಿಸುತ್ತೇವೆ",
      heading: "ಸ್ಪಷ್ಟತೆ ಮತ್ತು ವಿಸ್ತರಣೆಗಾಗಿ ನಿರ್ಮಿಸಿದ ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ಸಾಫ್ಟ್‌ವೇರ್",
      subtitle:
        "ಪ್ರಾಥಮಿಕ ಪ್ರೋಟೋಟೈಪ್‌ನಿಂದ ಪ್ರೊಡಕ್ಷನ್ ಕ್ಲೌಡ್ ಸಿಸ್ಟಮ್‌ಗಳವರೆಗೆ, ಪ್ರತಿಯೊಂದು ಹಂತವನ್ನೂ ಶಿಸ್ತುಬದ್ಧವಾಗಿ ನಿರ್ಮಿಸುತ್ತೇವೆ.",
      items: [
        {
          id: "mobile",
          tag: "ಮೊಬೈಲ್ ಎಂಜಿನಿಯರಿಂಗ್",
          title: "ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೊಬೈಲ್ ಅಭಿವೃದ್ಧಿ",
          description:
            "ಸ್ವಚ್ಛ ಮತ್ತು ನಿರ್ವಹಿಸಲು ಸುಲಭವಾದ ಕೋಡ್‌ಬೇಸ್‌ನಿಂದ Flutter ಮತ್ತು Dart ಬಳಸಿ ನಿರ್ಮಿಸಿದ ಉನ್ನತ ಕಾರ್ಯಕ್ಷಮತೆಯ Android ಮತ್ತು iOS ಆ್ಯಪ್‌ಗಳು.",
        },
        {
          id: "python-ai",
          tag: "ಡೇಟಾ ಮತ್ತು ಆಟೋಮೇಷನ್",
          title: "Python ಮತ್ತು AI ಎಂಜಿನಿಯರಿಂಗ್",
          description:
            "ನೈಜ ಕಾರ್ಯಭಾರಗಳಿಗೆ ತಕ್ಕಂತೆ ನಿರ್ಮಿಸಿದ ಕಸ್ಟಮ್ ಬ್ಯಾಕ್‌ಎಂಡ್‌ಗಳು, REST API ಗಳು, ವರ್ಕ್‌ಫ್ಲೋ ಆಟೋಮೇಷನ್ ಮತ್ತು ಪ್ರಾಯೋಗಿಕ ML ಪರಿಹಾರಗಳು.",
        },
        {
          id: "mvp",
          tag: "ಜೀರೋ-ಟು-ಒನ್",
          title: "MVP ಮತ್ತು ಉತ್ಪನ್ನ ನಾವೀನ್ಯತೆ",
          description:
            "ಸ್ಟಾರ್ಟಪ್‌ಗಳು ಮತ್ತು ಬೆಳೆಯುತ್ತಿರುವ ಉದ್ಯಮಗಳಿಗಾಗಿ ತ್ವರಿತ ಪ್ರೋಟೋಟೈಪಿಂಗ್, ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ವೆಬ್ ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ಸ್ಕೇಲೆಬಲ್ ಕ್ಲೌಡ್ ಆರ್ಕಿಟೆಕ್ಚರ್.",
        },
      ],
    },
    projects: {
      eyebrow: "ಇನ್ನೋವೇಶನ್ ಲ್ಯಾಬ್",
      heading: "ಪ್ರಮುಖ ಯೋಜನೆಗಳು",
      subtitle:
        "ನಾವು ಮುಕ್ತವಾಗಿ ವಿನ್ಯಾಸಗೊಳಿಸಿ, ನಿರ್ಮಿಸಿ ಮತ್ತು ನಿರ್ವಹಿಸುವ ಮೂಲ ಉತ್ಪನ್ನಗಳು ಹಾಗೂ ಎಂಜಿನಿಯರಿಂಗ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳು.",
      allReposLink: "GitHub ನಲ್ಲಿ ಎಲ್ಲಾ ರೆಪೊಸಿಟರಿಗಳು",
      viewRepo: "ರೆಪೊಸಿಟರಿ ನೋಡಿ",
      items: [
        {
          id: "kkrtc",
          category: "ಮೊಬೈಲ್ ಅಪ್ಲಿಕೇಶನ್",
          title: "KKRTC ಟ್ರಾನ್ಸಿಟ್ ಯುಟಿಲಿಟಿ",
          description:
            "Android ಮತ್ತು iOS ನಲ್ಲಿ ವೇಗವಾದ ಕಾರ್ಯಕ್ಷಮತೆಗಾಗಿ Dart ಮತ್ತು Flutter ನಲ್ಲಿ ನಿರ್ಮಿಸಲಾದ ಪ್ರಯಾಣಿಕ ಸ್ನೇಹಿ ಮಾರ್ಗ ಹುಡುಕಾಟ ಅಪ್ಲಿಕೇಶನ್.",
        },
        {
          id: "technova",
          category: "ಆಟೋಮೇಷನ್ ಮತ್ತು ಬ್ಯಾಕ್‌ಎಂಡ್",
          title: "Technova ಪ್ಲಾಟ್‌ಫಾರ್ಮ್",
          description:
            "ತಾಂತ್ರಿಕ ಕಾರ್ಯಪ್ರವಾಹಗಳು ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಬ್ಯಾಕ್‌ಎಂಡ್ ಆಟೋಮೇಷನ್‌ಗಾಗಿ ನಿರ್ಮಿಸಲಾದ ಮಾಡ್ಯುಲರ್ Python ಆಧಾರಿತ ಸಾಫ್ಟ್‌ವೇರ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್.",
        },
      ],
    },
    techStack: {
      eyebrow: "ಎಂಜಿನಿಯರಿಂಗ್ ವಿಧಾನ",
      heading: "ಪರಿಕಲ್ಪನೆಯಿಂದ ಪ್ರೊಡಕ್ಷನ್‌ವರೆಗೆ ನಾವು ಸಾಫ್ಟ್‌ವೇರ್ ನಿರ್ಮಿಸುವ ಬಗೆ",
      subtitle:
        "ನಿರ್ವಹಣೆ, ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ವ್ಯಾಪ್ತಿ ಮತ್ತು ಸ್ಥಿರ ಪ್ರೊಡಕ್ಷನ್ ಕಾರ್ಯಕ್ಷಮತೆಗಾಗಿ ಆಯ್ದ ಪ್ರಾಯೋಗಿಕ ತಂತ್ರಜ್ಞಾನಗಳು.",
      steps: [
        {
          step: "01",
          title: "ಅನ್ವೇಷಣೆ ಮತ್ತು ವ್ಯಾಪ್ತಿ",
          description:
            "ವ್ಯಾಪಾರದ ಗುರಿಗಳು, ಬಳಕೆದಾರರ ಪ್ರಮುಖ ಅಗತ್ಯಗಳು, ತಾಂತ್ರಿಕ ಮಿತಿಗಳು ಮತ್ತು ಮೊದಲ ಬಿಡುಗಡೆಯ ಗುರಿಯನ್ನು ಸ್ಪಷ್ಟಪಡಿಸುತ್ತೇವೆ.",
        },
        {
          step: "02",
          title: "ಆರ್ಕಿಟೆಕ್ಚರ್ ಮತ್ತು ನಿರ್ಮಾಣ",
          description:
            "ಸ್ವಚ್ಛ ಮಾಡ್ಯುಲರ್ ವಿನ್ಯಾಸ, ಹಂತ-ಹಂತದ ಎಂಜಿನಿಯರಿಂಗ್ ಸ್ಪ್ರಿಂಟ್‌ಗಳು ಮತ್ತು ಪಾರದರ್ಶಕ ಕಾರ್ಯನಿರ್ವಹಿಸುವ ಡೆಮೋಗಳು.",
        },
        {
          step: "03",
          title: "ನಿಯೋಜನೆ ಮತ್ತು ವಿಸ್ತರಣೆ",
          description:
            "ಸ್ವಯಂಚಾಲಿತ CI/CD ಬಿಡುಗಡೆಗಳು, ಮಾನಿಟರಿಂಗ್ ಮತ್ತು ಬೇಡಿಕೆಗೆ ಅನುಗುಣವಾಗಿ ಬೆಳೆಯುವ ಕ್ಲೌಡ್ ತಳಹದಿ.",
        },
      ],
      stackEyebrow: "ಪ್ರಮುಖ ತಂತ್ರಜ್ಞಾನ ಸ್ಟ್ಯಾಕ್",
      stackTags: "ಮೊಬೈಲ್ • ಬ್ಯಾಕ್‌ಎಂಡ್ & AI • ವೆಬ್ • ಕ್ಲೌಡ್ ಡೇಟಾ",
      categories: {
        Dart: "ಪ್ರೋಗ್ರಾಮಿಂಗ್ ಭಾಷೆ",
        Flutter: "ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ UI",
        Python: "ಕೋರ್ ಬ್ಯಾಕ್‌ಎಂಡ್ & AI",
        FastAPI: "ವೇಗದ REST API ಗಳು",
        "React / Next.js": "ವೆಬ್ ಎಂಜಿನಿಯರಿಂಗ್",
        Firebase: "ರಿಯಲ್‌ಟೈಮ್ & ಆಥ್",
        PostgreSQL: "ರಿಲೇಶನಲ್ ಡೇಟಾಬೇಸ್",
        "Git / GitHub": "CI/CD & ಓಪನ್ ಸೋರ್ಸ್",
      },
    },
    about: {
      eyebrow: "VAC Technologies ಬಗ್ಗೆ",
      heading: "ನೈಜ ಅನುಷ್ಠಾನಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾದ ಚುರುಕಾದ ಭಾರತೀಯ ಸಾಫ್ಟ್‌ವೇರ್ ಸ್ಟುಡಿಯೋ",
      paragraph1Before: "ಕರ್ನಾಟಕ, ಭಾರತದಲ್ಲಿ ನೆಲೆಗೊಂಡಿರುವ ",
      paragraph1After:
        " ಕಸ್ಟಮ್ ಕ್ಲೈಂಟ್ ಸಾಫ್ಟ್‌ವೇರ್ ಎಂಜಿನಿಯರಿಂಗ್ ಮತ್ತು ಮೂಲ ಉತ್ಪನ್ನ ನಾವೀನ್ಯತೆಯನ್ನು ಬೆಸೆಯುವ ತಂತ್ರಜ್ಞಾನ ಸಂಸ್ಥೆಯಾಗಿದೆ.",
      paragraph2:
        "ಪ್ರಯಾಣಿಕ-ಕೇಂದ್ರಿತ Flutter ಆ್ಯಪ್‌ಗಳಿರಲಿ ಅಥವಾ ಮಾಡ್ಯುಲರ್ Python ಆಟೋಮೇಷನ್ ಬ್ಯಾಕ್‌ಎಂಡ್‌ಗಳಿರಲಿ, ನಮ್ಮ ತಂಡವು ಸ್ವಚ್ಛ ಕೋಡ್‌ಬೇಸ್, ವಿಶ್ವಾಸಾರ್ಹ ಸಮಯಪಾಲನೆ ಮತ್ತು ದೀರ್ಘಕಾಲೀನ ವಿಸ್ತರಣೆಗೆ ಆದ್ಯತೆ ನೀಡುತ್ತದೆ.",
      meta: {
        baseLabel: "ಕೇಂದ್ರ",
        baseValue: "ಕರ್ನಾಟಕ, ಭಾರತ",
        focusLabel: "ಕ್ಷೇತ್ರ",
        focusValue: "ಮೊಬೈಲ್, AI & MVP",
        modelLabel: "ಮಾದರಿ",
        modelValue: "ಸ್ಟುಡಿಯೋ + R&D ಲ್ಯಾಬ್",
      },
      motto: "ಏನೂ ತಿಳಿಯದಿರುವುದಕ್ಕಿಂತ ಏನನ್ನಾದರೂ ತಿಳಿದಿರುವುದು ಉತ್ತಮ.",
      mottoCaption: "ಮಾರ್ಗದರ್ಶಿ ತತ್ವ • VAC Technologies",
      principles: [
        {
          title: "ಕ್ಲೈಂಟ್ ಎಂಜಿನಿಯರಿಂಗ್ + ಪ್ರಾಡಕ್ಟ್ ಲ್ಯಾಬ್",
          description:
            "ಸಮರ್ಪಿತ ಕ್ಲೈಂಟ್ ಸೇವೆಯ ಜೊತೆಗೆ ಆಂತರಿಕ R&D ಮೂಲಕ ಉಪಯುಕ್ತ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಓಪನ್-ಸೋರ್ಸ್ ಪ್ಲಾಟ್‌ಫಾರ್ಮ್‌ಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತೇವೆ.",
        },
        {
          title: "ವೇಗಕ್ಕೂ ಮುನ್ನ ಬಲಿಷ್ಠ ಆರ್ಕಿಟೆಕ್ಚರ್",
          description:
            "ಸುಸ್ಥಿರ ಸ್ಕೀಮಾಗಳು, ಟೈಪ್ಡ್ ಇಂಟರ್‌ಫೇಸ್‌ಗಳು ಮತ್ತು ಸ್ಪಷ್ಟ ಮಾಡ್ಯೂಲ್ ಗಡಿಗಳು ವೇಗದ ಬೆಳವಣಿಗೆಯನ್ನು ಸುಲಭಗೊಳಿಸುತ್ತವೆ.",
        },
        {
          title: "ಸಂಪೂರ್ಣ ಫುಲ್-ಸ್ಟ್ಯಾಕ್ ಜವಾಬ್ದಾರಿ",
          description:
            "ಕರ್ನಾಟಕದಿಂದ ಜಾಗತಿಕ ತಂಡಗಳವರೆಗೆ ಮೊಬೈಲ್ UX, ಬ್ಯಾಕ್‌ಎಂಡ್ API, ಡೇಟಾ ಪೈಪ್‌ಲೈನ್ ಮತ್ತು ಕ್ಲೌಡ್ ನಿಯೋಜನೆಯ ಸಂಪೂರ್ಣ ಹೊಣೆಗಾರಿಕೆ.",
        },
      ],
    },
    contact: {
      eyebrow: "ಸಂಪರ್ಕ ಮತ್ತು ವಿಚಾರಣೆ",
      heading: "VAC Technologies ಜೊತೆ ನಿಮ್ಮ ಮುಂದಿನ ಉತ್ಪನ್ನವನ್ನು ನಿರ್ಮಿಸಿ",
      subtitle:
        "ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಗುರಿ, ಕಾಲಾವಧಿ ಮತ್ತು ತಾಂತ್ರಿಕ ಅಗತ್ಯಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ. ಸ್ಪಷ್ಟ ಮುಂದಿನ ಹಂತಗಳೊಂದಿಗೆ ನಾವು ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತೇವೆ.",
      cards: {
        location: "ಸ್ಥಳ",
        locationValue: "ಕರ್ನಾಟಕ, ಭಾರತ",
        email: "ನೇರ ಇಮೇಲ್",
        phone: "ಫೋನ್ / ಕರೆ",
        github: "ಓಪನ್ ಸೋರ್ಸ್ ಮತ್ತು ಕೋಡ್",
        website: "ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್",
      },
      formHeading: "ಯೋಜನೆ ವಿಚಾರಣೆ",
      requiredNoteBefore: "",
      requiredNoteWord: "ನಕ್ಷತ್ರ ಚಿಹ್ನೆ (*)",
      requiredNoteAfter: " ಇರುವ ವಿವರಗಳು ಕಡ್ಡಾಯವಾಗಿವೆ.",
      fields: {
        nameLabel: "ಹೆಸರು",
        nameHint: "ಪೂರ್ಣ ಹೆಸರು ಅಥವಾ ಪ್ರಮುಖ ಸಂಪರ್ಕ",
        namePlaceholder: "ಆರವ್ ಶರ್ಮಾ",
        nameError: "ದೋಷ: ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳು).",
        emailLabel: "ಇಮೇಲ್",
        emailHint: "ಮಾದರಿ: you@company.com",
        emailPlaceholder: "you@company.com",
        emailError: "ದೋಷ: you@company.com ಮಾದರಿಯಲ್ಲಿ ಮಾನ್ಯ ಇಮೇಲ್ ನಮೂದಿಸಿ.",
        projectTypeLegend: "ಯೋಜನೆಯ ಪ್ರಕಾರ",
        budgetLabel: "ಬಜೆಟ್ / ಕಾಲಾವಧಿ",
        detailsLabel: "ಯೋಜನೆಯ ವಿವರಗಳು",
        detailsHint:
          "ನಿಮ್ಮ ಉತ್ಪನ್ನದ ಗುರಿಗಳು ಅಥವಾ ತಾಂತ್ರಿಕ ಅಗತ್ಯಗಳನ್ನು ಸಂಕ್ಷಿಪ್ತವಾಗಿ ವಿವರಿಸಿ (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು).",
        detailsPlaceholder:
          "ನಾವು ಕ್ರಾಸ್-ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಮೊಬೈಲ್ ಆ್ಯಪ್ ಮತ್ತು FastAPI ಬ್ಯಾಕ್‌ಎಂಡ್ ನಿರ್ಮಿಸಲು ಬಯಸುತ್ತೇವೆ...",
        detailsError: "ದೋಷ: ದಯವಿಟ್ಟು ನಿಮ್ಮ ಯೋಜನೆಯ ಬಗ್ಗೆ ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳನ್ನು ನಮೂದಿಸಿ.",
      },
      projectTypeLabels: {
        "Mobile App": "ಮೊಬೈಲ್ ಆ್ಯಪ್",
        "Python / AI Solution": "Python / AI ಪರಿಹಾರ",
        "Web MVP": "ವೆಬ್ MVP",
        "Product Partnership": "ಉತ್ಪನ್ನ ಪಾಲುದಾರಿಕೆ",
      },
      budgetLabels: {
        "Discovery / Prototype (2–4 weeks)": "ಅನ್ವೇಷಣೆ / ಪ್ರೋಟೋಟೈಪ್ (2–4 ವಾರಗಳು)",
        "MVP Launch (1–2 months)": "MVP ಬಿಡುಗಡೆ (1–2 ತಿಂಗಳು)",
        "Full Product Build (3+ months)": "ಸಂಪೂರ್ಣ ಉತ್ಪನ್ನ ನಿರ್ಮಾಣ (3+ ತಿಂಗಳು)",
        "Ongoing Engineering Retainer": "ನಿರಂತರ ಎಂಜಿನಿಯರಿಂಗ್ ಸೇವೆ",
      },
      submitBtn: "ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      submittingBtn: "ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
      mailtoFallback: "ಅಥವಾ ನೇರವಾಗಿ mailto ಮೂಲಕ ಇಮೇಲ್ ಮಾಡಿ",
      sendDirectLink: "ನೇರವಾಗಿ ಇಲ್ಲಿಗೆ ಕಳುಹಿಸಿ:",
      receipt: {
        eyebrow: "ವಿಚಾರಣೆ ಉಳಿಸಲಾಗಿದೆ",
        greeting: "ಧನ್ಯವಾದಗಳು,",
        bodyBefore: "ನಿಮ್ಮ",
        bodyMiddle: "ಯೋಜನೆಯ ವಿಚಾರಣೆಯನ್ನು ನಮ್ಮ ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ನಮ್ಮ ತಂಡವು ಶೀಘ್ರದಲ್ಲೇ",
        bodyAfter: " ಗೆ ಪ್ರತಿಕ್ರಿಯಿಸುತ್ತದೆ.",
        refIdLabel: "ಉಲ್ಲೇಖ ಸಂಖ್ಯೆ (Reference ID)",
        budgetLabel: "ಬಜೆಟ್ / ಕಾಲಾವಧಿ",
        sendCopyBtn: "ಇಮೇಲ್ ಆ್ಯಪ್ ಮೂಲಕ ಪ್ರತಿ ಕಳುಹಿಸಿ",
        resetBtn: "ಮತ್ತೊಂದು ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      },
    },
    footer: {
      tagline: "ಸಾಫ್ಟ್‌ವೇರ್ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಉತ್ಪನ್ನ ನಾವೀನ್ಯತೆ ಸಂಸ್ಥೆ • ಕರ್ನಾಟಕ, ಭಾರತ",
      copyright: "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
      engineeredIn: "ಕರ್ನಾಟಕ, ಭಾರತದಲ್ಲಿ ನಿರ್ಮಿತ",
      emailLabel: "ಇಮೇಲ್",
    },
  },

  hi: {
    skipToContent: "मुख्य सामग्री पर जाएं",
    nav: {
      services: "सेवाएं",
      projects: "प्रोजेक्ट्स",
      techStack: "टेक स्टैक",
      about: "हमारे बारे में",
      contact: "संपर्क करें",
      cta: "शुरू करें",
      location: "कर्नाटक, भारत",
      openMenu: "नेविगेशन मेनू खोलें",
      closeMenu: "नेविगेशन मेनू बंद करें",
      themeLabel: "कलर थीम",
      switchToDark: "डार्क मोड चालू करें",
      switchToLight: "लाइट मोड चालू करें",
      languageLabel: "भाषा",
    },
    hero: {
      eyebrow: "सॉफ्टवेयर डेवलपमेंट एवं प्रोडक्ट इनोवेशन • भारत",
      headline: "स्केलेबल सॉफ्टवेयर और बुद्धिमान डिजिटल उत्पादों का निर्माण।",
      subheadline:
        "प्रोडक्ट विज़न को प्रोडक्शन प्रभाव में बदलना — Flutter क्रॉस-प्लेटफ़ॉर्म मोबाइल ऐप्स, Python और AI ऑटोमेशन, तथा कर्नाटक की केंद्रित टीम द्वारा निर्मित ज़ीरो-टू-वन सिस्टम।",
      primaryCta: "हमारे साथ बनाएं",
      secondaryCta: "GitHub देखें",
    },
    services: {
      eyebrow: "हम क्या बनाते हैं",
      heading: "स्पष्टता और स्केल के लिए निर्मित फुल-स्टैक सॉफ्टवेयर",
      subtitle:
        "शुरुआती प्रोडक्ट प्रोटोटाइप से लेकर प्रोडक्शन क्लाउड सिस्टम तक, हम हर परत को अनुशासित आर्किटेक्चर के साथ तैयार करते हैं।",
      items: [
        {
          id: "mobile",
          tag: "मोबाइल इंजीनियरिंग",
          title: "क्रॉस-प्लेटफ़ॉर्म मोबाइल डेवलपमेंट",
          description:
            "स्वच्छ और टिकाऊ कोडबेस से Flutter और Dart के साथ निर्मित उच्च-प्रदर्शन वाले Android और iOS एप्लिकेशन।",
        },
        {
          id: "python-ai",
          tag: "डेटा एवं ऑटोमेशन",
          title: "Python और AI इंजीनियरिंग",
          description:
            "वास्तविक कार्यभार के लिए निर्मित कस्टम बैकएंड, REST APIs, वर्कफ़्लो ऑटोमेशन और व्यावहारिक मशीन लर्निंग समाधान।",
        },
        {
          id: "mvp",
          tag: "ज़ीरो-टू-वन",
          title: "MVP एवं प्रोडक्ट इनोवेशन",
          description:
            "स्टार्टअप्स और बढ़ते व्यवसायों के लिए तेज़ प्रोटोटाइपिंग, फुल-स्टैक वेब ऐप्स और स्केलेबल क्लाउड आर्किटेक्चर।",
        },
      ],
    },
    projects: {
      eyebrow: "इनोवेशन लैब",
      heading: "प्रमुख प्रोजेक्ट्स",
      subtitle:
        "मूल उत्पाद और इंजीनियरिंग प्लेटफ़ॉर्म जिन्हें हम खुले तौर पर डिज़ाइन, निर्मित और संचालित करते हैं।",
      allReposLink: "GitHub पर सभी रिपॉज़िटरी",
      viewRepo: "रिपॉज़िटरी देखें",
      items: [
        {
          id: "kkrtc",
          category: "मोबाइल एप्लिकेशन",
          title: "KKRTC ट्रांज़िट यूटिलिटी",
          description:
            "Android और iOS पर तेज़ प्रदर्शन के लिए Dart और Flutter में निर्मित यात्री-केंद्रित रूट खोज एप्लिकेशन।",
        },
        {
          id: "technova",
          category: "ऑटोमेशन एवं बैकएंड",
          title: "Technova प्लेटफ़ॉर्म",
          description:
            "तकनीकी वर्कफ़्लो और विश्वसनीय बैकएंड ऑटोमेशन के लिए निर्मित मॉड्यूलर Python-आधारित सॉफ्टवेयर प्लेटफ़ॉर्म।",
        },
      ],
    },
    techStack: {
      eyebrow: "इंजीनियरिंग दृष्टिकोण",
      heading: "हम कॉन्सेप्ट से प्रोडक्शन तक सॉफ्टवेयर कैसे ले जाते हैं",
      subtitle:
        "रखरखाव, क्रॉस-प्लेटफ़ॉर्म पहुँच और विश्वसनीय प्रोडक्शन प्रदर्शन के लिए चुने गए व्यावहारिक उपकरण।",
      steps: [
        {
          step: "01",
          title: "खोज एवं स्कोप",
          description:
            "हम व्यावसायिक लक्ष्यों, मुख्य उपयोगकर्ता वर्कफ़्लो, तकनीकी सीमाओं और पहले रिलीज़ माइलस्टोन पर स्पष्टता तय करते हैं।",
        },
        {
          step: "02",
          title: "आर्किटेक्चर एवं निर्माण",
          description:
            "स्वच्छ मॉड्यूलर आर्किटेक्चर, क्रमिक इंजीनियरिंग स्प्रिंट्स और मोबाइल, बैकएंड व वेब पर पारदर्शी वर्किंग डेमो।",
        },
        {
          step: "03",
          title: "डिप्लॉय एवं स्केल",
          description:
            "स्वचालित CI/CD रिलीज़, मॉनिटरिंग और बढ़ती मांग के साथ विस्तार के लिए तैयार मजबूत क्लाउड नींव।",
        },
      ],
      stackEyebrow: "मुख्य टेक्नोलॉजी स्टैक",
      stackTags: "मोबाइल • बैकएंड & AI • वेब • क्लाउड डेटा",
      categories: {
        Dart: "प्रोग्रामिंग भाषा",
        Flutter: "क्रॉस-प्लेटफ़ॉर्म UI",
        Python: "कोर बैकएंड & AI",
        FastAPI: "असिंक्रोनस REST APIs",
        "React / Next.js": "वेब इंजीनियरिंग",
        Firebase: "रियलटाइम & ऑथ",
        PostgreSQL: "रिलेशनल डेटाबेस",
        "Git / GitHub": "CI/CD एवं ओपन सोर्स",
      },
    },
    about: {
      eyebrow: "VAC Technologies के बारे में",
      heading: "वास्तविक निष्पादन के लिए बना एक चुस्त भारतीय सॉफ्टवेयर स्टूडियो",
      paragraph1Before: "कर्नाटक, भारत में स्थित ",
      paragraph1After:
        " एक सॉफ्टवेयर डेवलपमेंट और प्रोडक्ट इनोवेशन कंपनी है जो कस्टम क्लाइंट इंजीनियरिंग को मूल उत्पाद निर्माण से जोड़ती है।",
      paragraph2:
        "चाहे यात्री-प्रथम Flutter एप्लिकेशन बनाना हो या मॉड्यूलर Python ऑटोमेशन बैकएंड, हमारी टीम स्वच्छ कोडबेस, समयबद्ध डिलीवरी और दीर्घकालिक स्केलेबिलिटी पर ध्यान केंद्रित करती है।",
      meta: {
        baseLabel: "स्थान",
        baseValue: "कर्नाटक, भारत",
        focusLabel: "फोकस",
        focusValue: "मोबाइल, AI & MVPs",
        modelLabel: "मॉडल",
        modelValue: "स्टूडियो + R&D लैब",
      },
      motto: "कुछ न जानने से बेहतर है कि कुछ जानना।",
      mottoCaption: "मार्गदर्शक दर्शन • VAC Technologies",
      principles: [
        {
          title: "क्लाइंट इंजीनियरिंग + प्रोडक्ट लैब",
          description:
            "हम समर्पित क्लाइंट डिलीवरी को आंतरिक R&D के साथ जोड़ते हैं—व्यावहारिक टूल और ओपन-सोर्स प्लेटफ़ॉर्म बनाते हुए।",
        },
        {
          title: "गति से पहले मजबूत आर्किटेक्चर",
          description:
            "सुव्यवस्थित स्कीमा, टाइप्ड इंटरफ़ेस और स्पष्ट मॉड्यूल सीमाएं सुनिश्चित करती हैं कि तेज़ बदलाव तकनीकी ऋण न बनें।",
        },
        {
          title: "व्यावहारिक फुल-स्टैक स्वामित्व",
          description:
            "कर्नाटक से वैश्विक टीमों तक, हम मोबाइल UX, बैकएंड API, डेटा पाइपलाइन और क्लाउड डिप्लॉयमेंट की पूरी जिम्मेदारी लेते हैं।",
        },
      ],
    },
    contact: {
      eyebrow: "संपर्क और पूछताछ",
      heading: "VAC Technologies के साथ अपना अगला प्रोडक्ट बनाएं",
      subtitle:
        "अपने प्रोडक्ट लक्ष्य, समयसीमा और तकनीकी दायरा साझा करें। हम स्पष्ट अगले कदमों के साथ जवाब देंगे।",
      cards: {
        location: "स्थान",
        locationValue: "कर्नाटक, भारत",
        email: "सीधा ईमेल",
        phone: "फ़ोन / कॉल",
        github: "ओपन सोर्स एवं कोड",
        website: "आधिकारिक वेबसाइट",
      },
      formHeading: "प्रोजेक्ट पूछताछ",
      requiredNoteBefore: "",
      requiredNoteWord: "तारांकन (*)",
      requiredNoteAfter: " चिह्नित फ़ील्ड आवश्यक हैं।",
      fields: {
        nameLabel: "नाम",
        nameHint: "पूरा नाम या मुख्य संपर्क",
        namePlaceholder: "आरव शर्मा",
        nameError: "त्रुटि: कृपया अपना नाम दर्ज करें (कम से कम 2 अक्षर)।",
        emailLabel: "ईमेल",
        emailHint: "प्रारूप: you@company.com",
        emailPlaceholder: "you@company.com",
        emailError: "त्रुटि: you@company.com जैसा मान्य ईमेल दर्ज करें।",
        projectTypeLegend: "प्रोजेक्ट प्रकार",
        budgetLabel: "बजट / समयसीमा",
        detailsLabel: "प्रोजेक्ट विवरण",
        detailsHint:
          "अपने प्रोडक्ट लक्ष्यों, प्लेटफ़ॉर्म या वर्कफ़्लो आवश्यकताओं का संक्षिप्त विवरण दें (कम से कम 10 अक्षर)।",
        detailsPlaceholder:
          "हम एक क्रॉस-प्लेटफ़ॉर्म मोबाइल ऐप और FastAPI बैकएंड बनाना चाहते हैं...",
        detailsError: "त्रुटि: कृपया अपने प्रोजेक्ट के बारे में कम से कम 10 अक्षर लिखें।",
      },
      projectTypeLabels: {
        "Mobile App": "मोबाइल ऐप",
        "Python / AI Solution": "Python / AI समाधान",
        "Web MVP": "वेब MVP",
        "Product Partnership": "प्रोडक्ट पार्टनरशिप",
      },
      budgetLabels: {
        "Discovery / Prototype (2–4 weeks)": "खोज / प्रोटोटाइप (2–4 सप्ताह)",
        "MVP Launch (1–2 months)": "MVP लॉन्च (1–2 महीने)",
        "Full Product Build (3+ months)": "पूर्ण प्रोडक्ट निर्माण (3+ महीने)",
        "Ongoing Engineering Retainer": "निरंतर इंजीनियरिंग सेवा",
      },
      submitBtn: "प्रोजेक्ट पूछताछ भेजें",
      submittingBtn: "सहेजा जा रहा है...",
      mailtoFallback: "या सीधे mailto से ईमेल करें",
      sendDirectLink: "सीधे ईमेल भेजें:",
      receipt: {
        eyebrow: "पूछताछ सहेजी गई",
        greeting: "धन्यवाद,",
        bodyBefore: "आपकी",
        bodyMiddle: "प्रोजेक्ट पूछताछ हमारे डेटाबेस में सहेजी गई है। हमारी टीम जल्द ही",
        bodyAfter: " पर संपर्क करेगी।",
        refIdLabel: "संदर्भ आईडी (Reference ID)",
        budgetLabel: "बजट / समयसीमा",
        sendCopyBtn: "ईमेल ऐप से प्रति भेजें",
        resetBtn: "एक और पूछताछ भेजें",
      },
    },
    footer: {
      tagline: "सॉफ्टवेयर डेवलपमेंट एवं प्रोडक्ट इनोवेशन कंपनी • कर्नाटक, भारत",
      copyright: "सर्वाधिकार सुरक्षित।",
      engineeredIn: "कर्नाटक, भारत में निर्मित",
      emailLabel: "ईमेल",
    },
  },
};
