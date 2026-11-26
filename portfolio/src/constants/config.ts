type TSection = {
  p: string;
  h2: string;
  content?: string;
};

type TConfig = {
  html: {
    title: string;
    fullName: string;
    email: string;
  };
  social: {
    github: string;
    linkedin: string;
  };
  hero: {
    name: string;
    p: string[];
  };
  contact: {
    form: {
      name: {
        span: string;
        placeholder: string;
      };
      email: {
        span: string;
        placeholder: string;
      };
      message: {
        span: string;
        placeholder: string;
      };
    };
  } & TSection;
  sections: {
    about: Required<TSection>;
    experience: TSection;
    feedbacks: TSection;
    works: Required<TSection>;
  };
};

export const config: TConfig = {
  html: {
    title: "Gajapathi K | Portfolio",
    fullName: "Gajapathi K",
    email: "gajapathi150905@gmail.com",
  },
  social: {
    github: "https://github.com/gajapathi-18-github",
    linkedin: "https://linkedin.com/in/gajapathi-k-9879012a2",
  },
  hero: {
    name: "Gajapathi K",
    p: ["I build full-stack applications", "and AI-powered solutions"],
  },
  contact: {
    p: "Get in touch",
    h2: "Contact.",
    form: {
      name: {
        span: "Your Name",
        placeholder: "What's your name?",
      },
      email: { span: "Your Email", placeholder: "What's your email?" },
      message: {
        span: "Your Message",
        placeholder: "What do you want to say?",
      },
    },
  },
  sections: {
    about: {
      p: "Introduction",
      h2: "Overview.",
      content: `I'm an Information Technology undergraduate with hands-on experience in Java,
      Spring Boot, React.js, Python, and AI/ML systems. I enjoy building complete,
      practical applications—from responsive interfaces and REST APIs to deep-learning
      platforms—and turning real problems into reliable, user-friendly solutions.
      I am pursuing a B.Tech in Information Technology at Sri Krishna College of Technology,
      with a 7.62 CGPA. I hold HackerRank Java (Basic) and Problem Solving (Intermediate)
      certifications and participated in MSME Idea Hackathon 5.0 with the CarbonBin concept.`,
    },
    experience: {
      p: "What I have done so far",
      h2: "Work Experience.",
    },
    feedbacks: {
      p: "What others say",
      h2: "Testimonials.",
    },
    works: {
      p: "My work",
      h2: "Projects.",
      content: `These projects showcase my experience building end-to-end applications,
      combining modern web technologies, robust backend systems, databases, and
      practical machine-learning workflows to solve real-world problems.`,
    },
  },
};
