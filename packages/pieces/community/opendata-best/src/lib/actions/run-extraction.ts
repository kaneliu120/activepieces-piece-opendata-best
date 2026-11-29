import { createAction, Property } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool, parseArguments } from '../common/client';

export const runExtraction = createAction({
  auth: openDataBestAuth,
  name: 'run_extraction',
  displayName: 'Collect Rows',
  description: 'Collect structured rows from one source endpoint. Billed per delivered row.',
  props: {
    site: Property.ShortText({
      displayName: 'Site',
      description: 'Site id, for example "amazon-com". Use Search Sources to find it.',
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
      description: 'Maximum rows to deliver and bill for each input (1-100).',
      required: false,
      defaultValue: 10,
    }),
  },
  async run({ auth, propsValue }) {
    const maxResults = Math.max(1, Math.min(Number(propsValue.maxResults ?? 10), 100));
    return callTool(auth, 'run_extraction', {
      site: propsValue.site.trim(),
      endpoint: propsValue.endpoint.trim(),
      arguments: parseArguments(propsValue.arguments),
      maxResults,
    });
  },
});
