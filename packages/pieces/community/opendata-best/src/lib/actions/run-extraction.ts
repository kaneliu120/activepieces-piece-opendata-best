import { createAction, Property } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool, parseArguments } from '../common/client';

// The service delivers at most 20 rows per source in one call.
export const MAX_ROWS_PER_CALL = 20;

export const runExtraction = createAction({
  auth: openDataBestAuth,
  name: 'run_extraction',
  displayName: 'Collect Rows',
  description: 'Collect structured rows from one source endpoint. Billed per delivered row.',
  props: {
    site: Property.ShortText({
      displayName: 'Site',
      description: 'Source slug (the "site" field returned by Search Sources).',
      required: true,
    }),
    endpoint: Property.ShortText({
      displayName: 'Endpoint',
      description: 'Endpoint name from Describe Source, for example "search".',
      required: true,
      defaultValue: 'search',
    }),
    arguments: Property.Json({
      displayName: 'Arguments',
      description: "Endpoint arguments following the endpoint's input schema.",
      required: true,
      defaultValue: { keywords: ['usb hub'], market: 'US' },
    }),
    maxResults: Property.Number({
      displayName: 'Max Rows',
      description: 'Maximum rows to deliver and bill (1-20 per call). Zero-row results are not charged.',
      required: false,
      defaultValue: 10,
    }),
  },
  async run({ auth, propsValue }) {
    const maxResults = Math.max(1, Math.min(Number(propsValue.maxResults ?? 10), MAX_ROWS_PER_CALL));
    return callTool(auth, 'run_extraction', {
      site: propsValue.site.trim(),
      endpoint: propsValue.endpoint.trim(),
      arguments: parseArguments(propsValue.arguments),
      maxResults,
    });
  },
});
