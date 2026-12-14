/* Change this file to get your personal Porfolio */
import { localize, t } from "./i18n";

// Website related settings
const settings = {
  isSplash: false, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Thomas Bernard, Geomorphologist | Flood Modelling & Natural Hazards",
  description:
    "Alpine geomorphologist based in Trento, Italy. Flood and sediment transport modelling, topographic change detection and lidar processing for natural hazards in rivers and mountains, in Italy, France and Switzerland.",
  og: {
    title:
      "Thomas Bernard, Geomorphologist | Flood Modelling & Natural Hazards",
    type: "website",
    url: "https://thomasgbernard.github.io/",
  },
};

//Home Page
const greeting = {
  overline: "Alpine Geomorphologist · PhD",
  title: "Flood modelling and terrain change analysis for rivers and mountains",
  logo_name: "Thomas Bernard, PhD",
  subTitle:
    "For engineering firms and project developers: what floods, what erodes, what moved, and how confident we can be.",
  // Shown under the hero text: makes the international scope explicit
  international: {
    text:
      "Based in Trento · Italy, France, Switzerland and remote projects worldwide",
    languagesLine: "I work in English, French and Italian",
  },
  // PDF stored in public/ so it is served at the root of the site
  resumeLink: "", // hidden until the PDF is updated
  portfolio_repository:
    "https://github.com/ThomasGBernard/ThomasGBernard.github.io",
  githubProfile: "https://github.com/ThomasGBernard",
  heroBackgroundAlt:
    "Panorama of the braided Tagliamento River, with wide gravel bars, turquoise channels and the Alps in the background",
  heroBackgroundCaption: "Tagliamento River, Friuli, Italy",
};

const socialMediaLinks = [
  /* Your Social Media Link */
  // github: "https://github.com/ThomasGBernard",
  // linkedin: "https://www.linkedin.com/in/thomas-bernard-622249152/",
  // google scholar: "https://scholar.google.com/citations?user=wTgB0K0AAAAJ&hl=fr&oi=ao"
  // gmail: "thomas.bernard.consulting@gmail.com",
  // gitlab: "",
  // facebook: "",
  // twitter: "",
  // instagram: ""

  {
    name: "Github",
    link: "https://github.com/ThomasGBernard",
    fontAwesomeIcon: "fa-github", // Reference https://fontawesome.com/icons/github?style=brands
    backgroundColor: "#181717", // Reference https://simpleicons.org/?q=github
  },
  {
    name: "Scholar",
    link: "https://scholar.google.com/citations?user=wTgB0K0AAAAJ&hl=fr&oi=ao",
    fontAwesomeIcon: "fas fa-graduation-cap", // Reference https://fontawesome.com/icons/brands/solid/google-scholar
    backgroundColor: "#27630b", // Reference https://simpleicons.org/?q=scholar
  },
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/thomas-bernard-622249152/",
    fontAwesomeIcon: "fa-linkedin-in", // Reference https://fontawesome.com/icons/linkedin-in?style=brands
    backgroundColor: "#0077B5", // Reference https://simpleicons.org/?q=linkedin
  },
  {
    name: "Gmail",
    link: "mailto:thomas.bernard.consulting@gmail.com",
    fontAwesomeIcon: "fa-google", // Reference https://fontawesome.com/icons/google?style=brands
    backgroundColor: "#D14836", // Reference https://simpleicons.org/?q=gmail
  },
];

const skills = {
  data: [
    {
      title: "Lidar & 3D Data Processing",
      fileName: "DataScienceImg",
      imagePath: "home/expertise_pointcloud.jpg",
      imageAlt: "Classified lidar point cloud of an urban area in Trento",
      imageCaption: "Classified airborne lidar point cloud, Trento.",
      skills: [
        "Quality control and classification of airborne, UAV and topo-bathymetric lidar, including machine-learning classification.",
        "High-resolution terrain and surface models (DTM, DSM, canopy height) and photogrammetric point clouds.",
        "Automated, documented Python pipelines, so every analysis can be checked and repeated on new surveys.",
      ],
      softwareSkills: [
        {
          skillName: "Python",
          fontAwesomeClassname: "devicon:python",
          style: {
            backgroundColor: "transparent",
            color: "#3776AB",
          },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "devicon:pytorch",
          style: {
            backgroundColor: "transparent",
          },
        },
        {
          skillName: "Deeplearning",
          imageSrc: "deeplearning_ai_logo.png",
          style: {
            backgroundColor: "#ffffff",
          },
        },
        {
          skillName: "QGIS",
          fontAwesomeClassname: "simple-icons:qgis",
          style: { color: "#589632" },
        },
        {
          skillName: "CloudCompare",
          imageSrc: "cc_logo.jpg",
          fontAwesomeClassname: "",
          style: { color: "#00A8E8" },
        },
        {
          skillName: "Lastools",
          imageSrc: "rapidlasso_LAStools_logo.png",
          style: { color: "#FFA500" },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: { color: "#181717" },
        },
      ],
    },
    {
      title: "Hydraulic & Sediment Transport Modelling",
      fileName: "CloudInfraImg",
      imagePath: "home/expertise_hydraulics.jpg",
      imageAlt:
        "Map of a river catchment classified into hillslopes, channels and floodplains",
      imageCaption:
        "Catchment-scale mapping of hillslopes, channels and floodplains from lidar topography.",
      skills: [
        "1D and 2D hydraulic and sediment transport modelling of rivers and their morphological evolution.",
        "Flood scenarios (e.g. 100-year events): inundation extent, depth, velocity and hazard maps for floodplains and infrastructure.",
        "Complete flood and sediment studies, or technical support to the engineers and geologists who sign hydraulic compatibility studies in Italy: terrain preparation, 2D modelling and mapping.",
      ],
      softwareSkills: [
        {
          skillName: "HEC-RAS",
          imageSrc: "hec-ras.png",
          style: {
            color: "#4285F4",
          },
        },
        {
          skillName: "Graphflood",
          fontAwesomeClassname: "fas fa-project-diagram",
          style: {
            color: "#0089D6",
          },
        },
        {
          skillName: "Statistical Modelling",
          fontAwesomeClassname: "iconoir:stats-up-square-solid",
          style: {
            backgroundColor: "#000000",
            color: "#336791",
          },
        },
      ],
    },
    {
      title: "Natural Hazards & Topographic Change Detection",
      fileName: "DesignImg",
      imagePath: "home/hero_landslide_change.jpg",
      imageAlt:
        "Map of erosion and deposition from earthquake-triggered landslides, detected by comparing repeat airborne lidar surveys",
      imageCaption:
        "Erosion (blue) and deposition (red) from earthquake-triggered landslides, measured by 3D change detection between repeat airborne lidar surveys (PhD research).",
      skills: [
        "Change detection between repeat lidar surveys (DoD, M3C2) to measure landslides, erosion and deposition, with their uncertainty.",
        "3D landslide inventories and geomorphic metrics for high-resolution landscape and hazard analysis.",
        "Monitoring of Alpine and river environments: sediment budgets, channel change and slope instability.",
      ],
      softwareSkills: [
        {
          skillName: "LAStools",
          imageSrc: "rapidlasso_LAStools_logo.png",
          style: { color: "#FF7C00" },
        },
        {
          skillName: "GitHub",
          fontAwesomeClassname: "simple-icons:github",
          style: { color: "#181717" },
        },
        {
          skillName: "Geospatial Analysis",
          fontAwesomeClassname: "fas fa-globe-europe",
          style: { color: "#02569B" },
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "",
      iconifyClassname: "",
      style: {
        color: "#F79F1B",
      },
      profileLink: "",
    },
  ],
};

const degrees = {
  degrees: [
    {
      title: "PhD in Environmental Sciences",
      subtitle: "University of Rennes (Géosciences Rennes) - France ",
      logo_path: "Logo_Rennes.png",
      alt_name: "UniRennes",
      duration: "2018 - 2022",
      descriptions: [
        "• Thesis: “Analyse haute résolution de la morphologie des paysages et des processus à partir de LiDAR aéroporté répété et simulation hydraulique” (high-resolution analysis of landscape morphology and processes from repeat airborne lidar and hydraulic simulation).",
        "• Developed synoptic 3D landslide inventories and volume estimates from repeat lidar (Earth Surface Dynamics, 2021) and hydro-geomorphic metrics combining topography and 2D hydraulics (JGR Earth Surface, 2022, Editors' Highlight in Eos).",
        "• More than 100 hours of teaching.",
      ],
      website_link: "https://geosciences.univ-rennes.fr/en",
    },
    {
      title: "M.S. in Earth and Environmental Sciences",
      subtitle: "University of Rennes - France",
      logo_path: "Logo_Rennes.png",
      alt_name: "UniRennes",
      duration: "2016 - 2018",
      descriptions: [
        "• Final internship: volumetric analysis of co-seismic landslides in the Kaikoura region (New Zealand) using lidar and Pléiades satellite imagery.",
        "• Research internship: relationship between fracturing, topography and erosion, using 3D lidar point clouds and topographic change detection.",
      ],
      website_link: "https://www.univ-rennes.fr/en",
    },
    {
      title: "BSc. in Earth and Environmental Sciences",
      subtitle: "University of Tours - France",
      logo_path: "Logo_UniTours.png",
      alt_name: "UniTours",
      duration: "2013 - 2016",
      descriptions: [
        "• Bachelor's degree in Earth and environmental sciences.",
      ],
      website_link: "https://international.univ-tours.fr/en",
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Bootcamp IA",
      subtitle: "- Audeon (online bootcamp)",
      duration: "Nov 2026",
      logo_path: "Logo_Audeon.png",
      certificate_link: "https://audeon.fr/",
      alt_name: "Audeon",
      color_code: "#030f3899",
      descriptions: [
        "• Four-week online bootcamp led by Eliott Meunier, with 16 live sessions.",
        "• Building a structured “AI second brain”: organised context, custom AI agents and reusable skills, and automations.",
        "• Applied to my own workflow: AI-assisted project follow-up, literature notes and report drafting.",
      ],
    },
    {
      title: "3D data processing with Machine & Deep Learning",
      subtitle: "- Dr. Florent Poux (in progress)",
      duration: "Since May 2026",
      logo_path: "3d_geoacademy_logo.png",
      certificate_link: "https://learngeodata.eu/",
      alt_name: "Dr. Florent Poux",
      color_code: "#030f3899",
      descriptions: [
        "• Online 3D AI Architect programme of the 3D Geodata Academy, created by Dr. Florent Poux (author of “3D Data Science with Python”, O'Reilly, 2025).",
        "• Machine learning and deep learning applied to 3D point clouds and lidar: processing, segmentation and classification in Python.",
      ],
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Research and professional experience",
  description:
    "I started in research at the University of Rennes, where I completed a PhD on repeat airborne lidar and hydraulic simulation, then worked as a geospatial and lidar data specialist. As a post-doctoral researcher in hydromorphology at the University of Trento, I managed an applied research project on river morphodynamics. In 2026 I carried out 2D flood modelling for the hydraulic compatibility assessment of a renewable energy project. I now bring that science to natural hazard, river and mountain projects across the Alps.",
  header_image_path: "experience.svg",
  heroImageAlt: "Alpine mountain panorama",
  heroImageCaption: "", // e.g. "Dolomites, Italy" (shown in the banner corner)
  sections: [
    {
      title: "Work",
      work: true,
      experiences: [
        {
          title: "Hydraulic modelling consultant",
          company: "Client in the renewable energy sector",
          company_url: "",
          logo_path: "",
          duration: "Jun 2026 - Jul 2026",
          location: "Trento, TN, Italy",
          description: [
            "Flood compatibility assessment (VCI) for a 25 ha solar park, under the Flood Risk Management Plan (PGRA).",
            "• Coupled 1D/2D modelling (HEC-RAS) of the 100-year flood: water levels and flow velocities",
            "• Hydraulic safety elevation for the equipment",
            "• Hydrological and hydraulic reports",
            "Outcome: favourable opinion from the Eastern Alps District Basin Authority.",
          ],
          color: "#000000",
        },
        {
          title: "Post-doc researcher in Hydromorphology",
          company: "University of Trento",
          company_url: "https://www.dicam.unitn.it/",
          logo_path: "Logo_Trento.png",
          duration: "Oct 2023 - Apr 2026",
          location: "Trento, Italy",
          description: [
            "• Management of an applied research project in river morphodynamics\n",
            "• 1D (Python) and 2D (HEC-RAS) hydraulic and sediment transport modelling, and flume experiments\n",
            "• Quantification of the active width of gravel-bed rivers from DEM differences (Geomorphology, 2026)\n",
            "• Preparation of technical reports and coordination with international partners\n",
            "• Organization of a technical workshop on the management of Alpine rivers (planning, funding, coordination)",
          ],
          color: "#0879bf",
        },
        {
          title: "Geospatial & LiDAR Data Specialist",
          company: "Géosciences Rennes",
          company_url: "https://geosciences.univ-rennes.fr/en",
          logo_path: "logo_GEOSCIENCES_rennes.jpg",
          duration: "Apr 2022 - Jan 2023",
          location: "Rennes, France",
          description: [
            "• Processing and classification of topo-bathymetric LiDAR data using machine learning\n",
            "• Reconstruction of river bathymetry using 2D hydraulic simulations\n",
            "• Production of high-resolution digital terrain models (DTMs)\n",
          ],
          color: "#9b1578",
        },
        {
          title: "Junior researcher in Natural-hazards and Remote sensing",
          company: "University of Rennes",
          company_url: "https://www.univ-rennes.fr/",
          logo_path: "Logo_Rennes.png",
          duration: "Oct 2018 - Mar 2022",
          location: "Rennes, France",
          description: [
            "• 2D hydraulic simulations for floodplain mapping and risk analysis\n",
            "• Development of workflows for detecting topographic changes and landslides\n",
            "• LiDAR data processing and classification\n",
            "• Production of technical reports | international communication\n",
            "• Teaching activity (more than 100 hours)",
          ],
          color: "#fc1f20",
        },
      ],
    },
  ],
};

// About page (merges the former Experience and Education pages)
const about = {
  title: "About",
  subtitle: "Alpine geomorphologist, PhD",
  description:
    "Rivers and mountains are always changing. Floods rework gravel bars, slopes give way, channels shift, and the people who live and build nearby have to deal with what follows. I have spent eight years working to understand these movements: a PhD in Rennes on terrain change detection and 2D hydraulics, lidar processing at Géosciences Rennes, then a post-doc in Trento on sediment transport modelling for gravel-bed rivers.\n\nToday I work with engineering firms, design studios and river management bodies that need their decisions on land and rivers to rest on solid topographic and hydraulic analysis. I cover the whole pipeline: the source data and how it was acquired, processing and the uncertainty that comes with it, analysis, and a technical report that answers your question.\n\nThree things guide my work. Models that inform real decisions. Methods I understand and can explain, with their uncertainty, so you never receive a result from a black box. And rivers given back room to move, because a living river is often a safer one.\n\nWorking on a river, a floodplain or an unstable slope? Get in touch and tell me about your project.",
  languagesText:
    "Based in Trento, working in English, French and Italian for river and mountain projects in Italy, France and Switzerland.",
  experienceTitle: "Experience",
  educationTitle: "Education",
  trainingTitle: "Training",
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "My projects makes use of vast variety of latest technology tools. My best experience is to create Data Science projects and deploy them to web applications using cloud infrastructure.",
  avatar_image_path: "projects_image.svg",
};

{
  /*const publicationsHeader = {
  title: "Publications",
  description: "Some of my published Articles, Blogs and Research.",
  avatar_image_path: "projects_image.svg",
};*/
}

{
  /*const publications = {
  data: [
    {
      id: "neuro-symbolic-sudoku-solver",
      name: "Neuro-Symbolic Sudoku Solver",
      createdAt: "2023-07-02T00:00:00Z",
      description: "Paper published in KDD KiML 2023",
      url: "https://arxiv.org/abs/2307.00653",
    },
    {
      id: "mdp-diffusion",
      name: "MDP-Diffusion",
      createdAt: "2023-09-19T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/mdp-diffusion/",
    },
    {
      id: "consistency-models",
      name: "Consistency Models",
      createdAt: "2023-10-12T00:00:00Z",
      description: "Blog published in Paperspace",
      url: "https://blog.paperspace.com/consistency-models/",
    },
  ],
};*/
}

// Scientific publications: first-author articles first.
// "summary": one line for non-specialists; "metric": citations (Google Scholar)
const publications = {
  data: [
    {
      id: "pub-2",
      name:
        "Quantification of the active width in gravel-bed rivers: the effect of morphology, flood magnitude and survey frequency",
      createdAt: "2026",
      summary: "How much of a gravel-bed river actually carries sediment.",
      description:
        "Bernard, T. G., Pandrin, E., Capito, L., Bizzi, S., & Bertoldi, W. (Geomorphology).",
      url:
        "https://www.sciencedirect.com/science/article/pii/S0169555X26000723",
    },
    {
      id: "pub-4",
      name:
        "Hydro-geomorphic metrics for high resolution fluvial landscape analysis",
      createdAt: "2022",
      summary:
        "Mapping hillslopes, channels and floodplains across a catchment.",
      metric: "40 citations · Editors' Highlight in Eos",
      description:
        "Bernard, T. G., Davy, P., & Lague, D. (Journal of Geophysical Research: Earth Surface, Editors' Highlight in Eos).",
      url:
        "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021JF006535",
    },
    {
      id: "pub-5",
      name:
        "Beyond 2D landslide inventories and their rollover: synoptic 3D inventories and volume from repeat lidar data",
      createdAt: "2021",
      summary: "Measuring landslide volumes directly from repeat lidar.",
      metric: "73 citations",
      description:
        "Bernard, T. G., Lague, D., & Steer, P. (Earth Surface Dynamics).",
      url: "https://esurf.copernicus.org/articles/9/1013/2021/",
    },
    {
      id: "pub-1",
      name:
        "From point cloud to digital elevation model: Airborne topo-bathymetric LiDAR processing over the 28 km Ardèche River Gorges",
      createdAt: "2026",
      summary:
        "Mapping a riverbed along a 28 km canyon with airborne laser and sonar.",
      description:
        "Nativ, R., Lague, D., Leroy, P., Guerit, L., Bernard, T., Letard, M., ... & Steer, P. (Earth Observation, EGU, accepted for publication).",
      url:
        "https://egusphere.copernicus.org/preprints/2026/egusphere-2026-724/",
    },
    {
      id: "pub-3",
      name:
        "GraphFlood 1.0: an efficient algorithm to approximate 2D hydrodynamics for landscape evolution models",
      createdAt: "2024",
      summary: "A faster way to approximate 2D flood flow.",
      description:
        "Gailleton, B., Steer, P., Davy, P., Schwanghart, W., & Bernard, T. (Earth Surface Dynamics).",
      url: "https://esurf.copernicus.org/articles/12/1295/2024/",
    },
  ],
};

// Key figures above the publication list (Portfolio page). Update with Google Scholar.
const researchStats = {
  figures: [
    { value: "5", label: "peer-reviewed articles" },
    { value: "3", label: "as first author" },
    { value: "120+", label: "citations" },
    { value: "1", label: "Editors' Highlight in Eos" },
  ],
  source: "Google Scholar, December 2026",
};

const publicationsHeader = {
  title: "Publications & Outreach",
  description:
    "Peer-reviewed articles, conference presentations and science communication in fluvial morphodynamics, lidar processing and 2D hydraulics.",
  avatar_image_path: "projects_image.svg",
  scholarLink:
    "https://scholar.google.com/citations?user=wTgB0K0AAAAJ&hl=fr&oi=ao",
};

// Outreach & Conférences Internationales
const outreach = {
  data: [
    {
      title: "IS River 2025 (Lyon, France)",
      subtitle:
        "Bedload and morphological active widths of gravel-bed rivers: variability among timescales",
      event_date: "July 2025",
      text: "Bernard, T., Pandrin, E., Bertoldi, W., Capito, L. & Bizzi, S.",
    },
    {
      title: "EGU General Assembly 2025 (Vienna, Austria)",
      subtitle:
        "Variability in bedload and morphological active widths of gravel-bed rivers across timescales",
      event_date: "April 2025",
      text: "Bernard, T., Pandrin, E., Bertoldi, W., Capito, L. & Bizzi, S.",
    },
    {
      title: "EGU General Assembly 2021 (Vienna, Austria)",
      subtitle:
        "A hydrodynamically consistent 'slope-area' relationship for analysing fluvial landscape with wide rivers",
      event_date: "April 2021",
      text: "Bernard, T., Davy, P., & Lague, D.",
    },
    {
      title: "AGU Fall Meeting 2019 (San Francisco, USA)",
      subtitle:
        "How 2D Hydraulic Modelling Can Improve Landscape Analysis in Tectonic Geomorphology?",
      event_date: "December 2019",
      text: "Bernard, T., Davy, P., & Lague, D.",
    },
    {
      title: "EGU General Assembly 2019 (Vienna, Austria)",
      subtitle:
        "Detection and volume estimation of earthquake-triggered landslides from multitemporal LiDAR and tri-stereo satellite 3D remote sensing",
      event_date: "April 2019",
      text: "Bernard, T., Lague, D., & Steer, P.",
    },
  ],
};

const outreachHeader = {
  title: "International conferences",
  description: "Vienna (Austria), San Francisco (California), Lyon (France)",
};

const comicProject = {
  title: "Scientific Comic Book Project",
  subtitle:
    "Why is restoring rivers essential for reducing flooding and preserving biodiversity?",
  description:
    "A 22-panel comic book introducing current challenges in river restoration, flood risk, biodiversity and climate change. This comic has been created in collaboration with Justine Molron from Djoune illustration.",
  artistWebsite:
    "https://djoune-illustrations.fr/project/la-restauration-des-rivieres/",
  artistLogo: require("./assets/images/comic/Djoune_logo.png"),
  previewImages: [
    require("./assets/images/comic/case1.jpg"),
    require("./assets/images/comic/case2.jpg"),
    require("./assets/images/comic/case3.jpg"),
  ],
};

// Portfolio page (projects from the toolbox, research, outreach)
const portfolioHeader = {
  title: "Portfolio",
  description:
    "Client work, case studies run on my own Python workflows, and peer-reviewed research on rivers and mountains.",
};

// Case studies: add one entry per case study.
// "link" points to a static page in public/<folder>/index.html (full page load, not a React route).
const toolboxProjects = {
  title: "Case studies",
  description:
    "From raw surveys to maps and volumes, with Python workflows I built for lidar change detection and terrain analysis.",
  data: [
    {
      id: "oso-landslide",
      title: "Oso landslide, Washington (USA)",
      context: "Public case study | Landslide of 22 March 2014",
      summary:
        "Sediment budget of the SR530 landslide from airborne lidar surveyed before (2013) and about two weeks after (April 2014) the event, with water surfaces mapped and left out. The source volume matches the published USGS estimate; part of the deposit was still under water.",
      figures: [
        { value: "3.94 Mm³", label: "left the source area" },
        { value: "3.36 Mm³", label: "deposited on dry ground" },
        { value: "87 m", label: "maximum lowering" },
      ],
      methods: [
        "Airborne lidar",
        "Stable-area ICP",
        "Data-driven 3 m grid",
        "Error model",
        "Water masks",
        "DEM of difference",
        "Volumes with uncertainty",
      ],
      image: require("./assets/images/projects/oso.jpg"),
      imageAlt:
        "Map of elevation change at the Oso landslide: lowering in red at the source, deposits in blue on the valley floor",
      link: "/oso/index.html",
      linkText: "Open the interactive case study",
      repo: "https://github.com/ThomasGBernard/oso-landslide-lidar-change",
    },
  ],
};

// Home page "Selected work" section (replaces the former Expertise section)
const selectedWork = {
  title: "Selected work",
  description:
    "Client work, research and method demos on rivers and mountains.",
  moreLink: { text: "See the full portfolio →", to: "/portfolio" },
  // Text only: no client name, data, map or water level
  clientCase: {
    tag: "Client work · Italy, 2026",
    title: "Flood compatibility study for a 25 ha solar park",
    steps: [
      {
        label: "The question",
        text:
          "Is the park compatible with the flood hazard, and is its equipment safe?",
      },
      {
        label: "What I did",
        text:
          "Coupled 1D/2D modelling of a 100-year flood, with overtopping and breach scenarios, and the hydrological and hydraulic reports.",
      },
      {
        label: "Outcome",
        text:
          "Study delivered, signed by a registered engineer, with a favourable opinion from the Eastern Alps District Basin Authority.",
      },
    ],
    // Shown on the Portfolio page only
    figures: [
      { value: "25 ha", label: "solar park" },
      { value: "100-year", label: "flood, 1D/2D model" },
      { value: "Favourable", label: "opinion of the basin authority" },
    ],
    serviceLink: {
      text: "See the hydraulic compatibility service →",
      to: "/services#hydraulic-compatibility",
    },
  },
  data: [
    {
      id: "active-width",
      image: require("./assets/images/projects/tagliamento_braided.jpg"),
      imageAlt:
        "Braided channels and wide gravel bars of the Tagliamento River, with mountains in the background",
      tag: "Research · Geomorphology, 2026",
      title: "Active width of gravel-bed rivers from repeat surveys",
      text:
        "How much of a gravel-bed river actually carries sediment, measured from DEM differences and flume experiments, and how the answer depends on morphology, flood magnitude and survey frequency.",
      link:
        "https://www.sciencedirect.com/science/article/pii/S0169555X26000723",
      linkText: "Read the article",
    },
    {
      id: "oso",
      image: require("./assets/images/projects/oso.jpg"),
      imageAlt:
        "Map of elevation change at the Oso landslide: lowering in red at the source, deposits in blue on the valley floor",
      tag: "Case study · Method demo, USA",
      title: "Sediment budget from repeat lidar, with uncertainty",
      text:
        "The workflow behind my change detection service, tested on the 2014 Oso landslide: 3.94 Mm³ left the source area, consistent with the USGS estimate.",
      link: "/oso/index.html",
      linkText: "Open the interactive case study",
    },
    {
      id: "hydro-geomorphic",
      image: require("./assets/images/home/expertise_hydraulics.jpg"),
      imageAlt:
        "Map of a river catchment classified into hillslopes, channels and floodplains",
      tag: "Research · JGR Earth Surface, 2022 · Editors' Highlight",
      title: "River landscapes mapped with lidar and 2D hydraulics",
      text:
        "Hillslopes, channels and floodplains classified across a whole catchment by combining high-resolution topography with 2D flow simulation.",
      link:
        "https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2021JF006535",
      linkText: "Read the article",
    },
  ],
};

// Home page closing block
const contactCta = {
  title: "Have a site, a river reach or a dataset in mind?",
  text:
    "Tell me what you need to find out. I reply within two working days, in English, French or Italian.",
  button: "Discuss your project",
  emailLabel: "Or write to me:",
};

// Services Page
const servicesHeader = {
  title: "Services",
  headline:
    "Flood, erosion and landslide studies for your site or river reach.",
  area: "Italy, France and Switzerland · English, French, Italian",
  // Shortcuts to the cards: id is the id of the service
  needs: [
    {
      id: "hydraulic-compatibility",
      label: "My project is in a flood-prone area (Italy)",
    },
    {
      id: "flood-sediment-modelling",
      label: "I need flood or sediment modelling for a study",
    },
    {
      id: "change-detection",
      label: "I need to know what moved, and how much",
    },
  ],
  ctaTitle: "Have a site, a river reach or a dataset in mind?",
  ctaText:
    "Send me a short description and what data you have. I will reply within two working days with a first assessment.",
  ctaButton: "Discuss your project",
};

const services = [
  {
    id: "hydraulic-compatibility",
    icon: "fas fa-water",
    title: "Hydraulic Compatibility Studies (Italy)",
    audience: "For developers and design firms",
    diagnosis:
      "Is your project compatible with the flood hazard, and what must change to make it so?",
    problem:
      "I run the 2D flood modelling for the hydraulic compatibility study (VCI) required under the flood risk management plan (PGRA), check hydraulic invariance and safety elevations, and write the hydraulic and hydrological reports. I work with the registered engineer who signs the study.",
    example: {
      label: "See the solar park case",
      to: "/portfolio#client-case",
    },
    deliverables: [
      "Hydraulic-grade terrain model from lidar, with channels and structures",
      "2D HEC-RAS model of the flood scenarios required (e.g. 100-year event)",
      "Flood extent, depth, velocity and hazard maps, before and after the project",
      "Hydraulic safety elevation and check that hazard does not increase for neighbouring areas",
      "Hydrological and hydraulic reports, ready for the signing engineer",
    ],
    inputs: [
      "Project location and layout (site plan)",
      "Project description: what will be built, such as structures, earthworks, fences and drainage",
      "GIS files of the proposed layout (shapefiles or similar), at its current design stage",
    ],
  },
  {
    id: "flood-sediment-modelling",
    icon: "fas fa-house-flood-water",
    title: "Flood & Sediment Transport Modelling",
    audience:
      "For engineering firms and managers of exposed sites, roads or river reaches",
    diagnosis:
      "What is exposed in a flood, and how will sediment change the picture?",
    problem:
      "I build 2D hydraulic models (HEC-RAS) of flood scenarios and 1D or 2D sediment transport simulations of how the bed responds.",
    example: {
      label: "See related research",
      to: "/portfolio#research",
    },
    deliverables: [
      "Hydraulic-grade terrain model, with channels and structures",
      "Flood extent, depth, velocity and hazard maps for the scenarios you need",
      "Sediment transport simulations: areas of bed erosion and deposition",
      "Before-and-after comparison of a project or works",
      "Report with assumptions, calibration and limits of the results",
    ],
    inputs: [
      "The site or reach and the question to answer",
      "Terrain data (lidar or DTM) and bathymetry, if available",
      "Design discharges or flow records, and sediment data, if available",
    ],
  },
  {
    id: "change-detection",
    icon: "fas fa-mountain",
    title: "Topographic Change Detection",
    audience:
      "For teams monitoring rivers and slopes, or assessing a flood, a landslide or works",
    diagnosis:
      "What moved, where and how much? Is it real change or survey noise?",
    problem:
      "I compare repeat lidar or photogrammetric surveys of rivers and slopes and separate real change from survey error.",
    example: {
      label: "See the Oso case study",
      href: "/oso/index.html",
    },
    figure: {
      image: require("./assets/images/projects/oso.jpg"),
      alt:
        "Map of elevation change at the Oso landslide: lowering in red at the source, deposits in blue on the valley floor",
      caption:
        "Method demo, 2014 Oso landslide (USA): lowering in red, deposits in blue.",
    },
    deliverables: [
      "Surveys co-registered on stable areas",
      "Elevation-change maps with a level of detection, so survey noise is not mistaken for real change",
      "Erosion, deposition and net volumes, with uncertainty",
      "Landslide and rockfall inventory, or river indicators such as active width and bed mobility",
      "Report on hotspots and what to monitor next, with metadata so the next survey is analysed the same way",
    ],
    inputs: [
      "Two or more surveys of the area (LAS/LAZ point clouds or DTMs)",
      "Survey reports or control-point accuracy, if available",
      "The area to analyse and the events or works between surveys, if known",
    ],
  },
  {
    id: "lidar-processing",
    // Support service: shown as a smaller block
    compact: true,
    icon: "fas fa-cube",
    title: "Lidar & Photogrammetry Processing",
    audience: "Support service, on its own or ahead of a study",
    problem:
      "I check, classify and turn airborne, drone and topo-bathymetric lidar, as well as photogrammetric point clouds, into terrain models. For new surveys, I work with an acquisition partner.",
    example: {
      label: "See related research",
      to: "/portfolio#research",
    },
    deliverables: [
      "Quality control of the data",
      "Ground classification, including machine learning",
      "Terrain and surface models (DTM, DSM)",
      "Topography merged with bathymetry",
      "Terrain conditioned for hydraulic models",
    ],
    inputs: [
      "Point clouds (LAS/LAZ) from lidar or photogrammetry, or DTMs",
      "Survey reports or control-point accuracy, if available",
      "What the terrain model will be used for",
    ],
  },
];

const serviceHighlightsHeader = {
  title: "How I can help",
  description:
    "Maps are only half of the answer. Every project ends with a clear answer you can act on, whether a hazard assessment, a study for your permit or a monitoring result, always with how confident we can be.",
  also:
    "Also: lidar and photogrammetry processing, from point clouds to terrain models.",
};

// Home page "How I can help" cards (separate from the Services page list)
const homeServices = [
  {
    id: "hydraulic-compatibility",
    icon: "fas fa-water",
    title: "Hydraulic Compatibility Studies (Italy)",
    tagline:
      "For developers and design firms. I prepare the 2D model and the report. In Italy, the final study must be signed by an engineer registered with the Ordine: I work with your engineer.",
    diagnosis:
      "Is your project compatible with the flood hazard, and what must change?",
  },
  {
    id: "flood-sediment-modelling",
    icon: "fas fa-house-flood-water",
    title: "2D Flood & Sediment Modelling",
    tagline:
      "For engineering firms: depth, velocity and hazard maps, sediment transport simulations and a method report.",
    diagnosis: "Need modelling capacity for your next study?",
  },
  {
    id: "change-detection",
    icon: "fas fa-mountain",
    title: "Topographic Change Detection",
    tagline:
      "Erosion, deposition, landslides and rockfalls from repeat surveys, with a level of detection and uncertainty.",
    diagnosis: "What moved, where and how much?",
  },
];

// Home page "Why work with me" section
const whyMe = {
  title: "Why work with me",
  description:
    "Research-grade geomorphology, applied to your site. Every result comes with its assumptions, its uncertainty and a documented method.",
  stats: [
    {
      value: "8+",
      label:
        "years of research in flood, sediment and terrain analysis, with 5 peer-reviewed articles including an Editors' Highlight",
    },
    {
      value: "25 ha",
      label:
        "solar park assessed with 2D modelling of a 100-year flood, with a favourable opinion from the Eastern Alps District Basin Authority",
    },
    {
      value: "28 km",
      label:
        "of river gorges mapped from topo-bathymetric lidar (Ardèche), in a co-authored study",
    },
    {
      value: "3.94 Mm³",
      label:
        "of landslide material measured at Oso, consistent with the USGS estimate (method demo)",
    },
  ],
  credentials:
    "PhD in Environmental Sciences (University of Rennes) · Post-doc in river morphodynamics (University of Trento) · Lidar data specialist (Géosciences Rennes)",
};

// Footer (all pages)
const footerData = {
  name: "Dr. Thomas Bernard",
  tagline: "Measure the terrain, model the hazard",
  location:
    "Trento, Italy · Rivers and mountains in Italy, France and Switzerland",
  links: [
    { label: "Services", to: "/services" },
    { label: "Terms & Privacy", to: "/legal" },
    { label: "Contact", to: "/contact" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/thomas-bernard-622249152/",
      icon: "fab fa-linkedin-in",
    },
  ],
};

// Terms and Privacy pages — DRAFT, review before publishing
const legalPages = {
  title: "Terms & Privacy",
  updated: "November 2026",
  terms: {
    title: "Terms of use",
    sections: [
      {
        heading: "About this website",
        text:
          "This website presents the services and work of Thomas Bernard, geomorphologist based in Trento, Italy. Its content is provided for general information only and does not constitute professional advice for a specific site or project.",
      },
      {
        heading: "Services and engagements",
        text:
          "Descriptions of services on this website are indicative. Each engagement is governed by a written proposal that defines the scope, deliverables, timeline and price, agreed before any work starts. Where national regulations require a document to be signed by a registered or licensed professional (for example for building or planning permits), that professional signs it and my work is delivered in support of their study.",
      },
      {
        heading: "Intellectual property",
        text:
          "Unless stated otherwise, texts, figures, maps and images on this website belong to Thomas Bernard. Published scientific articles remain subject to the licence of their publisher. You may share links to this website; please ask before reusing its content.",
      },
      {
        heading: "Liability and external links",
        text:
          "I take care to keep the information on this website accurate and up to date, but I cannot guarantee that it is complete or error-free. This website links to external sites (for example journals, GitHub and LinkedIn) whose content I do not control.",
      },
      {
        heading: "Contact",
        text:
          "For any question about these terms, write to thomas.bernard.consulting@gmail.com.",
      },
    ],
  },
  privacy: {
    title: "Privacy",
    sections: [
      {
        heading: "Who is responsible",
        text:
          "The data controller for this website is Thomas Bernard, Trento, Italy (thomas.bernard.consulting@gmail.com).",
      },
      {
        heading: "What this website collects",
        text:
          'This website has no user accounts and no analytics or advertising cookies. If you switch language, your choice is saved in your own browser. The only personal data it collects is what you choose to send through the "Work with me" form: your name, email address, organisation, the service you are interested in and your message.',
      },
      {
        heading: "Hosting and external resources",
        text:
          "The website is hosted on GitHub Pages, which may log technical data such as your IP address for security and operation of the service. Icons and scripts are loaded from public content delivery networks (cdnjs and Iconify), which receive your IP address when your browser requests these files. See the privacy policies of GitHub and of these providers for details.",
      },
      {
        heading: "When you contact me",
        text:
          'Messages sent through the "Work with me" form are delivered to my email inbox by FormSubmit (formsubmit.co), a form-to-email service. Whether you use the form, email or LinkedIn, I use your name, contact details and message only to reply and, if we work together, to prepare and carry out the project. I keep this information only as long as needed for that purpose or as required by law, and I never sell or share it for marketing.',
      },
      {
        heading: "Your rights",
        text:
          "Under the EU General Data Protection Regulation (GDPR) you can ask to access, correct or delete your personal data, or object to its use, by writing to the address above. You can also lodge a complaint with the Italian data protection authority (Garante per la protezione dei dati personali).",
      },
    ],
  },
};

const servicesProcess = {
  title: "How I work",
  steps: [
    {
      title: "Free first exchange",
      text:
        "Send a short description. I reply within two working days, and we check whether your data can answer the question, by email or in a 30-minute call if you prefer.",
    },
    {
      title: "Written proposal",
      text:
        "Scope, deliverables, timeline, fixed price and what is included, within one week, before any work starts.",
    },
    {
      title: "Analysis and checkpoint",
      text:
        "I work to the agreed schedule. You see first results before the report, and you hear from me early if the data or the results change the plan.",
    },
    {
      title: "Delivery and follow-up",
      text:
        "Report, figures and GIS-ready files, with a documented method. I stay available for questions on the results.",
    },
  ],
};

const servicesScopeNote = t(
  "Where national rules require a licensed professional to sign a permit document (in Italy, an engineer registered with the Ordine for hydraulic compatibility studies, an engineer or geologist for other documents; in Ticino, a professional registered with OTIA), I work alongside that professional, who signs it."
);

// "Work with me" page: enquiry form sent to my inbox through FormSubmit
// (formsubmit.co). The first message sent triggers an activation email to
// this address: click the link in it once and the form works from then on.
const workWithMe = {
  title: "Work with me",
  description:
    "Tell me about your site, river reach or dataset and what you need to find out. I reply within two working days, in English, French or Italian.",
  email: "thomas.bernard.consulting@gmail.com",
  // Services offered in the dropdown, in addition to the ones on the Services page
  otherOptions: ["Other / not sure yet"],
  successTitle: "Thank you, your message has been sent.",
  successText: "I will get back to you within two working days.",
  privacyNote: "I agree that my details are used only to reply to my enquiry.",
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact",
    profile_image_path: "profil_1.jpg",
    description:
      "Tell me about your site, river reach or dataset and what you need to find out. I reply within two working days. Email: thomas.bernard.consulting@gmail.com",
  },
  blogSection: {
    title: "",
    subtitle: "",
    link: "",
    avatar_image_path: "",
  },
  addressSection: {
    title: "Address",
    subtitle: "Trento, Italy",
    locality: "Trento",
    country: "Italy",
    region: "Trentino",
    postalCode: "",
    streetAddress: "",
    avatar_image_path: "address_image.svg",
    location_map_link:
      "https://www.google.it/maps/place/Trento,+Autonomous+Province+of+Trento/@46.0804318,11.0379553,12z/data=!3m1!4b1!4m6!3m5!1s0x478276cac9ce9ddb:0x27c6a299139ff547!8m2!3d46.0673856!4d11.1267378!16zL20vMGNmcnM?entry=ttu&g_ep=EgoyMDI2MDkwOS4wIKXMDSoASAFQAw%3D%3D",
  },
  phoneSection: {
    title: "",
    subtitle: "",
  },
};

// Italian version: translations live in src/i18n/it.json
[
  seo,
  greeting,
  degrees,
  certifications,
  experience,
  publications,
  publicationsHeader,
  researchStats,
  outreach,
  outreachHeader,
  comicProject,
  portfolioHeader,
  toolboxProjects,
  servicesHeader,
  services,
  serviceHighlightsHeader,
  servicesProcess,
  contactPageData,
  homeServices,
  whyMe,
  footerData,
  legalPages,
  about,
  selectedWork,
  workWithMe,
  contactCta,
].forEach(localize);

export {
  settings,
  seo,
  greeting,
  socialMediaLinks,
  skills,
  competitiveSites,
  degrees,
  certifications,
  experience,
  projectsHeader,
  publications,
  publicationsHeader,
  researchStats,
  outreach,
  outreachHeader,
  comicProject,
  portfolioHeader,
  toolboxProjects,
  servicesHeader,
  services,
  serviceHighlightsHeader,
  servicesProcess,
  servicesScopeNote,
  contactPageData,
  homeServices,
  whyMe,
  footerData,
  legalPages,
  about,
  selectedWork,
  workWithMe,
  contactCta,
};
