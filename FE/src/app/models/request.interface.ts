export interface Assignment {
  assignDate: string;
  assignedTo: string;
  grouping?: string;
}

export interface Recommendation {
  recommendationValue: string;
  recommendationDescription: string;
}

export interface RequestItem {
  type: 'renewal' | 'freeText' | 'labReport';
  id: string;
  status: string;
  isRead: boolean;
  patientName: string;
  requestDate: string;
  lastModifiedDate: string;
  description: string;
  estimatedTimeSec: number;
  assignment: Assignment;
  isUrgent: boolean;
  prescriptionIds?: string[];
  recommendation?: Recommendation;
  labels?: string[];
  abnormalResults?: any[];
  panels?: string[];
}
