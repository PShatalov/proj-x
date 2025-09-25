import { ISwaggerExpressOptions, SwaggerDefinitionConstant } from 'swagger-express-ts';

export const generalDoc: ISwaggerExpressOptions = {
  definition: {
    info: {
      title: 'Lemon API',
      version: `1.0.0`,
    },
    securityDefinitions: {},
    schemes: ['http'],
    models: {
      DeveloperV1Response: {
        properties: {
          id: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING, required: true },
          email: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING, required: true },
          firstName: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING },
          lastName: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING },
        },
      },
      DeveloperV2Response: {
        properties: {
          id: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING, required: true },
          email: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING, required: true },
          revenue: { type: SwaggerDefinitionConstant.Model.Property.Type.NUMBER, required: true },
          firstName: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING },
          lastName: { type: SwaggerDefinitionConstant.Model.Property.Type.STRING },
        },
      },
    },
  },
};
