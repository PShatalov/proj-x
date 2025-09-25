import { inject } from 'inversify';
import {
  interfaces,
  controller,
  BaseHttpController,
  httpGet,
  requestParam,
} from 'inversify-express-utils';
import { ApiOperationGet, ApiPath } from 'swagger-express-ts';

import { GetDeveloperUseCase } from '@app/domain/developers/use-cases/getDeveloper.use-case';
import { GetDevelopersUseCase } from '@app/domain/developers/use-cases/getDevelopers.use-case';

import { DeveloperDto } from '@rest/dto/developers.responses.dto';
import { path, getDevelopers, getDeveloperById } from '@rest/swagger/developersV2.swagger.docs';

type DeveloperV2Response = DeveloperDto;
@controller('/api/v2/developers')
@ApiPath(path)
export class DevelopersV2Controller extends BaseHttpController implements interfaces.Controller {
  constructor(
    @inject('GetDeveloperUseCase') private getDeveloperUseCase: GetDeveloperUseCase,
    @inject('GetDevelopersUseCase') private getDevelopersUseCase: GetDevelopersUseCase,
  ) {
    super();
  }

  @httpGet('/')
  @ApiOperationGet(getDevelopers)
  public async getDevelopers(): Promise<DeveloperV2Response[]> {
    return this.getDevelopersUseCase.execute();
  }

  @httpGet('/:id')
  @ApiOperationGet(getDeveloperById)
  public async getDeveloperById(
    @requestParam('id') id: string,
  ): Promise<DeveloperV2Response | undefined> {
    return this.getDeveloperUseCase.execute(id);
  }
}
