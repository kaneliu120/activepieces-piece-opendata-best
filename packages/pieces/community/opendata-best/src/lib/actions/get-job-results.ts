import { createAction, Property } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool } from '../common/client';

export const getJobResults = createAction({
  auth: openDataBestAuth,
  name: 'get_job_results',
  displayName: 'Get Job Results',
  description: 'Read more rows of a collection job when Collect Rows returned done = false.',
  props: {
    jobId: Property.ShortText({
      displayName: 'Job ID',
      description: 'The jobId returned by Collect Rows.',
      required: true,
    }),
    offset: Property.Number({
      displayName: 'Offset',
      description: 'Row offset to read from; use nextOffset from the previous response.',
      required: false,
      defaultValue: 0,
    }),
  },
  async run({ auth, propsValue }) {
    return callTool(auth, 'get_job_results', {
      jobId: propsValue.jobId.trim(),
      offset: Math.max(0, Number(propsValue.offset ?? 0)),
    });
  },
});
