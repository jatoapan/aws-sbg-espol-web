import { defineCliConfig } from 'sanity/cli';
import { dataset, projectId } from './project';

/** El editor se publica en https://aws-sbg-espol-panel.sanity.studio con `npm run deploy`. */
export default defineCliConfig({
  api: { projectId, dataset },
  deployment: { appId: 'ln6lpbpzr8tvdi1vnux6ttap' },
});
