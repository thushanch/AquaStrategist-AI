export enum ResearchDomain {
  HYDROLOGY = 'Hydrology',
  HYDRAULICS = 'Hydraulics / Hydrodynamic Modelling',
  REMOTE_SENSING = 'GIS / Remote Sensing',
  CLIMATE_CHANGE = 'Climate Change Impacts',
  ECOHYDROLOGY = 'Ecohydrology',
  WATER_QUALITY = 'Water Quality',
  WATERSHED_MGMT = 'Watershed Management',
  RIVER_MORPH = 'River Morphodynamics',
  RESERVOIR_OPS = 'Reservoir Operations',
  NBS = 'Nature-based solutions',
  SOCIO_HYDROLOGY = 'Socio-hydrology',
  BLUE_GREEN = 'Blue–green infrastructure',
  NEXUS = 'Water–energy–food nexus',
}

export interface ResearchIdea {
  id: string;
  title: string;
  domain: string;
  problemStatement: string;
  studyArea: string;
  technology: string;
  scientificGap: string;
  feasibility: string;
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  ideas: ResearchIdea[];
}