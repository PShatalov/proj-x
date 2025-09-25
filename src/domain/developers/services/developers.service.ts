import { inject, injectable } from 'inversify';
import { sumBy } from 'lodash';

import { CONTRACT_STATUS } from '@app/constants/contract';
import { IContract } from '@app/domain/contracts/entities/contract';
import { ContractsRepository } from '@app/domain/contracts/repositories/contracts.repository';

import { IDeveloper } from '@domain/developers/entities/developer';
import { DevelopersRepository } from '@domain/developers/repositories/developers.repository';

@injectable()
export class DevelopersService {
  constructor(
    @inject('DevelopersRepository') private developersRepository: DevelopersRepository,
    @inject('ContractsRepository') private contractsRepository: ContractsRepository,
  ) {}

  async getAll(): Promise<IDeveloper[]> {
    const developers = this.developersRepository.getDevelopers();

    return developers.map((developer) => ({
      ...developer,
      revenue: this.getRevenue(
        this.contractsRepository.getByCriteria({
          developerId: developer.id,
          status: CONTRACT_STATUS.COMPLETED,
        }),
      ),
    }));
  }

  async getDeveloperById(id: string) {
    const developer = this.developersRepository.getDeveloperById(id);

    return developer
      ? {
          ...developer,
          revenue: this.getRevenue(
            this.contractsRepository.getByCriteria({
              developerId: developer.id,
              status: CONTRACT_STATUS.COMPLETED,
            }),
          ),
        }
      : undefined;
  }

  private getRevenue(contracts: Pick<IContract, 'amount'>[]): number {
    return sumBy(contracts, 'amount');
  }
}
