export type SiteLinks = {
  email: string;
  cv: string;
  github: string;
  scholar?: string;
  linkedin?: string;
  dblp?: string;
};

export type ProjectLinks = {
  paper?: string;
  code?: string;
  demo?: string;
  slides?: string;
  zhihu?: string;
};

export type Project = {
  title: string;
  description: string;
  tags: string[];
  links: ProjectLinks;
  cover?: string;
};

export type EducationItem = {
  school: string;
  degree: string;
  period: string;
  details?: string;
  highlights?: { label: string; url?: string }[];
  logo?: string;
  logoClassName?: string;
};

export type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  details?: string;
  highlights?: { label: string; url?: string }[];
  logo?: string;
};

export type TeachingItem = {
  role: string;
  institution: string;
  courses: string[];
};

export type PresentationItem = {
  title: string;
  venue: string;
  location: string;
  year: number;
  note?: string;
};

export type SiteConfig = {
  name: string;
  siteName: string;
  tagline: string;
  bio: string;
  siteUrl?: string;
  avatar?: string;
  lastUpdated: string;
  sourceUrl?: string;
  location: string;
  infoHubUrl?: string;
  links: SiteLinks;
  featuredProjects: Project[];
  presentations?: PresentationItem[];
  resume?: {
    education: EducationItem[];
    experience: ExperienceItem[];
    academicService: string[];
    teaching: TeachingItem[];
  };
};

export const siteConfig: SiteConfig = {
  name: "Sunan Zhao",
  siteName: "Sunan Zhao",
  tagline: "PhD Student · MAE · SUSTech",
  bio: "My research interests focus on AI for fluid mechanics, including physics-informed (PI) approaches and neural operator models.",
  siteUrl: "https://sunanzhao.cfd",
  avatar: "/avatar-20261226.jpg",
  lastUpdated: "2026-12-27",
  sourceUrl: "https://github.com/Sunan-zhao/personal_page",
  location: "[Shenzhen, China]",
  links: {
    email: "mailto:12631229@mail.sustech.edu.cn",
    cv: "/CV_Sunan_Zhao.pdf",
    github: "https://github.com/Sunan-zhao",
    scholar: "https://scholar.google.com/citations?user=oP9u9ZYAAAAJ&hl=zh-CN",
  },
  featuredProjects: [],
  resume: {
    education: [
      {
        school: "Southern University of Science and Technology (SUSTech)",
        degree:
          "Ph.D. candidate in Mechanics (combined master’s–doctoral program)",
        period: "Sep 2023 – Present",
        highlights: [
          {
            label: "Supervisor: Prof. Jianchun Wang",
            url: "https://faculty.sustech.edu.cn/?tagid=wangjc&lang=en",
          },
        ],
        logo: "/logos/sustech.png",
      },
      {
        school: "China University of Petroleum (East China)",
        degree: "B.Eng. in Engineering Mechanics",
        period: "Sep 2019 – Jul 2023",
        logo: "/logos/upc.png",
      },
    ],
    experience: [],
    academicService: [],
    teaching: [],
  },
  presentations: [
    {
      title:
        "LESnets: A physics-informed neural operator for three-dimensional large-eddy simulation of turbulence",
      venue:
        "Chinese Congress of Theoretical and Applied Mechanics (CCTAM 2025)",
      location: "Changsha, China",
      year: 2025,
      note: "Oral",
    },
    {
      title:
        "A physics-informed neural operator for wall-bounded turbulence prediction",
      venue: "The 3rd Chinese Conference of Aerodynamics",
      location: "Shenyang, China",
      year: 2026,
      note: "Oral",
    },
    {
      title:
        "A physics-informed neural operator for wall-bounded turbulence prediction",
      venue: "The 14th National Conference on Fluid Mechanics",
      location: "Qingdao, China",
      year: 2026,
      note: "Oral",
    },
  ],
};
