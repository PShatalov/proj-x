import { IApiOperationGetArgs, IApiPathArgs } from 'swagger-express-ts';

export const path: IApiPathArgs = {
  path: '/api/v2/developers',
  name: 'DevelopersV2',
};

export const getDevelopers: IApiOperationGetArgs = {
  summary: 'Get full list of developers (v2)',
  path: '/',
  responses: {
    200: {
      description: 'Success',
      type: 'array',
      model: 'DeveloperV2Response',
    },
  },
};

export const getDeveloperById: IApiOperationGetArgs = {
  summary: 'Get developer by id (v2)',
  path: '/{id}',
  parameters: {
    path: { id: { required: true, description: 'Developer id' } },
  },
  responses: {
    200: {
      description: 'Success',
      model: 'DeveloperV2Response',
    },
  },
};
