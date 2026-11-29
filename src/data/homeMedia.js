import heroDrillingField from "../assets/images/hero_drilling_field_1795977214724.jpg";
import introWellheadField from "../assets/images/intro_wellhead_field_1795977214656.jpg";
import workHydrofracturingField from "../assets/images/work_hydrofracturing_field_1795977215227.jpg";
import workGeothermalLoop from "../assets/images/work_geothermal_loop_1795977216025.jpg";

/**
 * Centralized homepage visual assets.
 * Replace any imported image path here with a local file under /public/images
 * or /src/assets/images to swap homepage photography without editing components.
 */
export const homeMedia = {
  heroRig: {
    src: heroDrillingField,
    alt: "Water well drilling rig raised on a wooded hillside property in Northeast Georgia",
  },
  introField: {
    src: introWellheadField,
    alt: "Technicians inspecting a steel water well casing and submersible pump assembly",
  },
  serviceWellDrilling: {
    src: heroDrillingField,
    alt: "Water well drilling rig operating on site",
  },
  serviceHydrofracturing: {
    src: workHydrofracturingField,
    alt: "Hydrofracturing pressure hoses and equipment connected at a drilled wellhead",
  },
  serviceGeothermal: {
    src: workGeothermalLoop,
    alt: "Vertical geothermal ground loop pipes entering boreholes on a job site",
  },
  workPrimary: {
    src: introWellheadField,
    alt: "Water well casing and pump assembly inspection in the field",
  },
  workSecondaryOne: {
    src: workHydrofracturingField,
    alt: "Bedrock well hydrofracturing setup in the field",
  },
  workSecondaryTwo: {
    src: workGeothermalLoop,
    alt: "Vertical ground loop piping installation",
  },
};
