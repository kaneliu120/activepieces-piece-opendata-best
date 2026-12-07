import { createAction, Property } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool } from '../common/client';

export const searchSources = createAction({
  auth: openDataBestAuth,
  name: 'search_sources',
  displayName: 'Search Sources',
  description: 'Find public web data sources (e-commerce, jobs, real estate, travel, local businesses, B2B suppliers) by keyword and category.',
  props: {
    query: Property.ShortText({
      displayName: 'Query',
      description: 'A category or source word, for example "jobs", "hotels" or "real estate". Leave empty to list all sources.',
      required: false,
    }),
    category: Property.ShortText({
      displayName: 'Category',
      description: 'Optional category filter, for example "eCommerce", "Jobs" or "Real Estate".',
      required: false,
    }),
    limit: Property.Number({
      displayName: 'Limit',
      description: 'Maximum number of sources to return (1-50).',
      required: false,
      defaultValue: 10,
    }),
  },
  async run({ propsValue }) {
    const args: Record<string, unknown> = { query: propsValue.query ?? '' };
    if (propsValue.category) args['category'] = propsValue.category;
    args['limit'] = Math.max(1, Math.min(Number(propsValue.limit ?? 10), 50));
    return callTool(undefined, 'search_sources', args);
  },
});
