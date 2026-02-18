
import type React from 'react';

export interface Tab {
  id: string;
  label: string;
}

export interface KeyMetric {
  title: string;
  items: string[];
}

export interface Objective {
  id: string;
  title: string;
  goal: string;
  importance: string;
  howTo: string[];
  metrics: KeyMetric;
}

export interface Competitor {
    name: string;
    description: string;
    sections: {
        title: string;
        content: string;
    }[];
    strengths: string[];
    weaknesses: string[];
}

export interface Persona {
    name: string;
    demographics: {
        Age: string;
        Location: string;
        Income: string;
        Occupation: string;
        Pets: string;
        'Technology Usage': string;
    };
    painPoints: string[];
    journey: string[];
    messaging: string[];
}

export interface KpiData {
    name: string;
    target: number;
    unit: string;
}

export interface KeywordData {
    name: string;
    volume: number;
}
