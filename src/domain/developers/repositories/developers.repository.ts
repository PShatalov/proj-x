// **************************************************************************
// Репозиторій імітує шар підключення до бази данних. Данні знаходяться в data.ts
// **************************************************************************

import { injectable } from 'inversify';

import { IDeveloper } from '@domain/developers/entities/developer';
import { developers } from '@domain/developers/repositories/data';

@injectable()
export class DevelopersRepository {
  getDevelopers(): IDeveloper[] {
    return developers;
  }

  getDeveloperById(id: string): IDeveloper | undefined {
    return developers.find((d) => d.id === id);
  }
}
