export enum AgentType {
  VOICE = 'AstroVoice',
  HUNTER = 'AstroHunter',
  SCRIBE = 'AstroScribe',
  CLOSER = 'AstroCloser'
}

export enum AgentStatus {
  ONLINE = 'ONLINE',
  SCANNING = 'SCANNING',
  WARMING_UP = 'WARMING UP',
  CLOSING = 'CLOSING',
  OFFLINE = 'OFFLINE',
  ERROR = 'ERROR'
}

export interface InteractionPoint {
  id: string;
  lat: number;
  lng: number;
  type: AgentType;
  info: string;
  value?: string;
  timestamp: number;
}

export interface AgentMetrics {
  id: AgentType;
  status: AgentStatus;
  load: number; // 0-100
  metricLabel: string;
  metricValue: string;
}

export enum OpsMode {
  STEALTH = 'STEALTH',
  BLITZ = 'BLITZ'
}
