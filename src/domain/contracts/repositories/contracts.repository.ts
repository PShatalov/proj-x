import { injectable } from 'inversify';

import { CONTRACT_STATUS } from '@app/constants/contract';

import { IContract } from '@domain/contracts/entities/contract';
import { contracts } from '@domain/contracts/repositories/data';

@injectable()
export class ContractsRepository {
  getByCriteria({
    developerId,
    status,
  }: {
    developerId: string;
    status?: CONTRACT_STATUS;
  }): IContract[] {
    return contracts.filter(
      (contract) =>
        contract.developerId === developerId && (status ? contract.status === status : true),
    );
  }

  getAllCompleted(): IContract[] {
    return contracts.filter((contract) => contract.status === CONTRACT_STATUS.COMPLETED);
  }
}
