import { CONTRACT_STATUS } from '@app/constants/contract';

export interface IContract {
  id: number;
  developerId: string;
  status: CONTRACT_STATUS;
  amount: number;
}
