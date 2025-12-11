export enum AgentRole {
  COORDINATOR = 'COORDINATOR',
  PATIENT_MGMT = 'PATIENT_MGMT',
  MEDICAL_RECORD = 'MEDICAL_RECORD',
  STAFF_MGMT = 'STAFF_MGMT',
  BILLING = 'BILLING',
  USER = 'USER'
}

export interface Message {
  id: string;
  role: AgentRole;
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
}

export interface AgentConfig {
  id: AgentRole;
  name: string;
  description: string;
  color: string;
  bgColor: string;
  textColor: string;
  iconName: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  secondary?: number;
}