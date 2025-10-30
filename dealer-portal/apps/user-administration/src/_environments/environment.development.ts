import { Environment, EnvironmentName, LogLevel } from '@dealer-portal/polaris-core';

/**
 * @constant
 * @name environment
 * @description Configuration object for the application's environment settings.
 * @type {Environment}
 * @property {string} applicationName - The name of the application.
 * @property {EnvironmentName} environmentName - The name of the environment (e.g., Local, Production).
 * @property {string} portalUrl - The URL of the portal.
 * @property {boolean} isLocal - Indicates if the environment is for local.
 * @property {boolean} isDevelopment - Indicates if the environment is for development.
 * @property {boolean} isStaging - Indicates if the environment is for staging.
 * @property {boolean} isProduction - Indicates if the environment is for production.
 * @property {object} appInsights - Configuration for Application Insights.
 * @property {string | undefined} appInsights.connectionString - Connection string for Application Insights.
 * @property {LogLevel} appInsights.logLevel - Log level for Application Insights.
 * @property {boolean} appInsights.enableConsoleLogging - Enables or disables console logging for Application Insights.
 * @property {Record<string, string>} endpoints - List of endpoints for the application.
 */

export const environment: Environment = ((): Environment => {
  const portalUrl: string = 'https://dev.polarisportal.com';

  return {
    applicationName: 'userAdministration',
    environmentName: EnvironmentName.Development,
    portalUrl,
    isLocal: false,
    isDevelopment: true,
    isStaging: false,
    isProduction: false,
    appInsights: {
      connectionString:
        'InstrumentationKey=83b79d02-f794-4d74-a781-c2cbf17d770f;IngestionEndpoint=https://eastus-8.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus.livediagnostics.monitor.azure.com/;ApplicationId=ba73b519-813f-4009-b4f8-23c3c1cee37d',
      logLevel: LogLevel.Information,
      enableConsoleLogging: true,
    },
    translations: {
      appName: 'channels-dpp.user-administration',
      apiEndpoint: portalUrl,
    },
    endpoints: {
      coreApiUrl: { baseUrl: 'https://api-core-dev.polarisportal.com/' },
      userApiUrl: { baseUrl: 'https://api-useradmin-dev.polarisportal.com/api/v1/' },
      portalApiUrl: { baseUrl: `${portalUrl}/` },
      userInfoApiUrl: { baseUrl: 'https://api-userinfo-dev.polarisportal.com/' },
      trainingUrl: { baseUrl: 'https://ask-dev.polarisdealers.com/Home/ViewArticle?articleNumber=KA-03001/' },
    },
  };
})();
