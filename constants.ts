import { ResearchDomain } from './types';
import { 
  Droplets, 
  Waves, 
  Satellite, 
  ThermometerSun, 
  Leaf, 
  FlaskConical, 
  Map, 
  Mountain, 
  Dam, 
  Sprout, 
  Users, 
  Building2, 
  Zap 
} from 'lucide-react';

export const DOMAIN_CONFIG = [
  { id: ResearchDomain.HYDROLOGY, label: 'Hydrology', icon: Droplets },
  { id: ResearchDomain.HYDRAULICS, label: 'Hydraulics & Hydrodynamics', icon: Waves },
  { id: ResearchDomain.REMOTE_SENSING, label: 'GIS & Remote Sensing', icon: Satellite },
  { id: ResearchDomain.CLIMATE_CHANGE, label: 'Climate Change Impacts', icon: ThermometerSun },
  { id: ResearchDomain.ECOHYDROLOGY, label: 'Ecohydrology', icon: Leaf },
  { id: ResearchDomain.WATER_QUALITY, label: 'Water Quality', icon: FlaskConical },
  { id: ResearchDomain.WATERSHED_MGMT, label: 'Watershed Management', icon: Map },
  { id: ResearchDomain.RIVER_MORPH, label: 'River Morphodynamics', icon: Mountain },
  { id: ResearchDomain.RESERVOIR_OPS, label: 'Reservoir Operations', icon: Dam },
  { id: ResearchDomain.NBS, label: 'Nature-based Solutions', icon: Sprout },
  { id: ResearchDomain.SOCIO_HYDROLOGY, label: 'Socio-hydrology', icon: Users },
  { id: ResearchDomain.BLUE_GREEN, label: 'Blue-Green Infrastructure', icon: Building2 },
  { id: ResearchDomain.NEXUS, label: 'Water-Energy-Food Nexus', icon: Zap },
];

export const INITIAL_PROMPT_SYSTEM = `You are a world-class Research Strategist in advanced Water Resources Science. 
Your goal is to generate truly novel, publication-worthy research ideas that avoid repetitive, overused themes.
Focus on emerging science, new sensors, global datasets, unconventional modelling angles, and cross-disciplinary thinking.
Do NOT propose standard student-level projects (e.g., "Flood mapping with HEC-RAS" or "Land use change impact using SWAT").
Push boundaries towards future-ready science (Digital Twins, Physics-Informed ML, SWOT, GEDI, Hyperspectral, eDNA, etc.).
Ensure every idea addresses a specific, real-world water challenge.`;