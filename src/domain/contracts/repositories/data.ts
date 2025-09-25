import { CONTRACT_STATUS } from '@app/constants/contract';

export const contracts = [
  { id: 1, developerId: '65de3467255f31cb84bd071d', status: CONTRACT_STATUS.PENDING, amount: 5000 },
  {
    id: 2,
    developerId: '65de346c255f31cb84bd10e9',
    status: CONTRACT_STATUS.COMPLETED,
    amount: 12000,
  },
  { id: 3, developerId: '65de346c255f31cb84bd10e9', status: CONTRACT_STATUS.ONGOING, amount: 200 },
  { id: 4, developerId: '65de346b255f31cb84bd0fd6', status: CONTRACT_STATUS.PENDING, amount: 500 },
  {
    id: 5,
    developerId: '65de346a255f31cb84bd0e01',
    status: CONTRACT_STATUS.COMPLETED,
    amount: 6000,
  },
  {
    id: 6,
    developerId: '65de346a255f31cb84bd0e01',
    status: CONTRACT_STATUS.COMPLETED,
    amount: 5000,
  },
  { id: 7, developerId: '65de3467255f31cb84bd071d', status: CONTRACT_STATUS.ONGOING, amount: 8000 },
  {
    id: 8,
    developerId: '65de3467255f31cb84bd071d',
    status: CONTRACT_STATUS.ONGOING,
    amount: 32000,
  },
];
