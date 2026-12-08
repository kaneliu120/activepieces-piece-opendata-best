import { createPiece } from '@activepieces/pieces-framework';
import { openDataBestAuth } from './lib/auth';
import { searchSources } from './lib/actions/search-sources';
import { describeSource } from './lib/actions/describe-source';
import { runExtraction } from './lib/actions/run-extraction';
import { getJobResults } from './lib/actions/get-job-results';
import { getAccountUsage } from './lib/actions/get-account-usage';

export { openDataBestAuth };

export const opendataBest = createPiece({
  displayName: 'OpenData Shop',
  description: 'Structured public web data API: rows from public websites (e-commerce, jobs, real estate, travel, local businesses, B2B suppliers), billed per delivered row.',
  minimumSupportedRelease: '0.36.1',
  logoUrl: 'https://raw.githubusercontent.com/kaneliu120/activepieces-piece-opendata-best/main/assets/logo.png',
  authors: ['kaneliu120'],
  auth: openDataBestAuth,
  actions: [searchSources, describeSource, runExtraction, getJobResults, getAccountUsage],
  triggers: [],
});
