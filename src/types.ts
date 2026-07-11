export interface FootballSpec {
  id: string;
  title: string;
  value: string;
  metric: string;
  description: string;
}

export interface PitchZone {
  id: string;
  name: string;
  tagline: string;
  description: string;
  coordinates: {
    x: number; // percentage from left
    y: number; // percentage from top
    w: number; // width percentage
    h: number; // height percentage
    shape: 'rect' | 'circle' | 'arc';
    cx?: number;
    cy?: number;
    r?: number;
  };
}

export interface PlayerPosition {
  id: string;
  abbreviation: string;
  name: string;
  oneLiner: string;
  description: string;
  coordinates: { x: number; y: number }; // Percentage on the tactical grid
  color: string;
  role: 'defense' | 'midfield' | 'attack' | 'goalkeeper';
}

export interface PassingPlayer {
  id: string;
  name: string;
  role: string;
  x: number; // 0-100 coordinate on visual pitch
  y: number;
  status: 'marked' | 'covered' | 'open_run';
  statusLabel: string;
  explanation: string;
}

export interface TacticCard {
  id: string;
  name: string;
  tagline: string;
  description: string;
  concept: string;
  players: Array<{
    id: string;
    isAttacker: boolean;
    initial: { x: number; y: number };
    active: { x: number; y: number };
  }>;
  ballInitial: { x: number; y: number };
  ballActive: { x: number; y: number };
}

export interface AttackStep {
  id: number;
  name: string;
  description: string;
  actionText: string;
  ballPos: { x: number; y: number };
  activePlayers: string[]; // ids of players highlighted in this step
  arrowPath?: string; // Optional SVG line trajectory
}
