import { inject, injectable } from 'inversify';

import { IDeveloper } from '@domain/developers/entities/developer';
import { DevelopersService } from '@domain/developers/services/developers.service';

@injectable()
export class GetDeveloperUseCase {
  constructor(@inject('DevelopersService') private developersService: DevelopersService) {}

  async execute(id: string): Promise<IDeveloper | undefined> {
    return this.developersService.getDeveloperById(id);
  }
}
