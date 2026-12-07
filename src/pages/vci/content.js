import { localize } from "../../i18n";
// Texts of the /vci page, kept out of the JSX so they can move to an i18n layer
// when the Italian version of the site arrives.
const vciContent = {
  title: "Hydraulic Compatibility Studies (VCI)",
  subtitle:
    "Studies for projects in flood-prone areas under the flood risk management plan (PGRA) of the Eastern Alps district, in Friuli Venezia Giulia.",

  offer: {
    title: "What I offer",
    products: [
      {
        name: "Diagnosis",
        delay: "Within three working days",
        text:
          "Hazard classes of the site, procedure to follow, conditions to meet and data to collect.",
      },
      {
        name: "Safety level note",
        delay: "",
        text:
          "Safety elevations for floors and equipment, for cases that need no hydraulic model.",
      },
      {
        name: "Full VCI",
        delay: "",
        text:
          "2D HEC-RAS model, overtopping and levee breach scenarios, report in Italian ready for signature.",
      },
    ],
    quote: "Contact me for a quote.",
    requests:
      "One round of answers to the authority's requests is included. Changes to the project layout are quoted separately.",
    signature: "I work with the registered engineer who signs the study.",
    reference:
      "My first study, for a 25-hectare solar park, received a favourable opinion from the Eastern Alps District Basin Authority.",
  },

  inputs: {
    title: "What I need from you",
    items: [
      "Project location and site plan",
      "Project description: structures, earthworks, fences, drainage",
      "GIS files of the proposed layout (shapefiles or similar), at its current design stage",
    ],
  },

  cta: {
    title: "Tell me about your project",
    text: "I reply within 24 hours.",
    button: "Work with me",
  },
};

export default localize(vciContent);
