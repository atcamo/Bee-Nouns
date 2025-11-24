export interface BeekeeperInput {
  name: string;
  farmName: string;
  location: string;
  painPointMarket: string;
  painPointTraceability: string;
  painPointMoney: string;
  socialUrl?: string; // New field for social media analysis context
  logo?: string;      // New field for base64 logo image
}

export interface GeneratedWebProfile {
  heroTitle: string;
  tagline: string;
  aboutUsText: string;
  valueProposition: string[];
  strategicAnalysis: string; // Internal note for BeeNouns
}

export enum AppState {
  LANDING,
  FORM,
  LOADING,
  RESULT
}