import { inject } from 'inversify';
import {
  interfaces,
  controller,
  BaseHttpController,
  httpGet,
  requestParam,
} from 'inversify-express-utils';
import { pick } from 'lodash';
import { ApiOperationGet, ApiPath } from 'swagger-express-ts';

import { GetDeveloperUseCase } from '@app/domain/developers/use-cases/getDeveloper.use-case';
import { GetDevelopersUseCase } from '@app/domain/developers/use-cases/getDevelopers.use-case';

import { DeveloperDto } from '@rest/dto/developers.responses.dto';
import { path, getDevelopers, getDeveloperById } from '@rest/swagger/developers.swagger.docs';

type DeveloperV1Response = Omit<DeveloperDto, 'revenue'>;
@controller('/api/v1/developers')
@ApiPath(path)
export class DevelopersV1Controller extends BaseHttpController implements interfaces.Controller {
  constructor(
    @inject('GetDeveloperUseCase') private getDeveloperUseCase: GetDeveloperUseCase,
    @inject('GetDevelopersUseCase') private getDevelopersUseCase: GetDevelopersUseCase,
  ) {
    super();
  }

  @httpGet('/')
  @ApiOperationGet(getDevelopers)
  public async getDevelopers(): Promise<DeveloperV1Response[]> {
    const developers = await this.getDevelopersUseCase.execute();

    return developers.map((developer) => pick(developer, ['id', 'email', 'firstName', 'lastName']));
  }

  @httpGet('/:id')
  @ApiOperationGet(getDeveloperById)
  public async getDeveloperById(
    @requestParam('id') id: string,
  ): Promise<DeveloperV1Response | undefined> {
    const developer = await this.getDeveloperUseCase.execute(id);

    return developer ? pick(developer, ['id', 'email', 'firstName', 'lastName']) : undefined;
  }
}
