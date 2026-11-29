import { createAction, Property } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool } from '../common/client';

export const describeSource = createAction({
  auth: openDataBestAuth,
  name: 'describe_source',
  displayName: 'Describe Source',
  description: "Get a source's endpoints, the JSON input schema of each endpoint, row price and row limits.",
  props: {
    site: Property.ShortText({
      displayName: 'Site',
      description: 'Site id from Search Sources, for example "amazon-com", "indeed-com" or "zillow-com".',
      required: true,
    }),
  },
  async run({ propsValue }) {
    return callTool(undefined, 'describe_source', { site: propsValue.site.trim() });
  },
});
