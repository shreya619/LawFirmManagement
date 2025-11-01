import { Client } from './client.model';
import { User } from './user.model';

export interface Case {
  id?: number;
  caseNumber: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'CLOSED' | 'PENDING';
  client: Client;
  assignedStaff?: User;
  createdAt?: Date;
  updatedAt?: Date;
}