import { createPiece } from '@activepieces/pieces-framework';
import { openDataBestAuth } from './lib/auth';
import { searchSources } from './lib/actions/search-sources';
import { describeSource } from './lib/actions/describe-source';
import { runExtraction } from './lib/actions/run-extraction';
import { getJobResults } from './lib/actions/get-job-results';
import { getAccountUsage } from './lib/actions/get-account-usage';

export { openDataBestAuth };

export const opendataBest = createPiece({
  displayName: 'OpenData Best',
  description: 'Structured Public Web Data API: rows from 100+ public websites (e-commerce, jobs, real estate, travel, local businesses, B2B suppliers).',
  minimumSupportedRelease: '0.36.1',
  logoUrl: 'https://cdn.activepieces.com/pieces/opendata-best.png',
  authors: ['kaneliu120'],
  auth: openDataBestAuth,
  actions: [searchSources, describeSource, runExtraction, getJobResults, getAccountUsage],
  triggers: [],
});
