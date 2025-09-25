import { inject, injectable } from 'inversify';

import { IDeveloper } from '@domain/developers/entities/developer';
import { DevelopersService } from '@domain/developers/services/developers.service';

@injectable()
export class GetDevelopersUseCase {
  constructor(@inject('DevelopersService') private developersService: DevelopersService) {}

  async execute(): Promise<IDeveloper[]> {
    return this.developersService.getAll();
  }
}
