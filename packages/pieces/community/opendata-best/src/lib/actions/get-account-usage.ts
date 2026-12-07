import { createAction } from '@activepieces/pieces-framework';
import { openDataBestAuth } from '../auth';
import { callTool } from '../common/client';

export const getAccountUsage = createAction({
  auth: openDataBestAuth,
  name: 'get_account_usage',
  displayName: 'Get Account Usage',
  description: 'Show the AI wallet balance and recent usage of your OpenData Best account.',
  props: {},
  async run({ auth }) {
    return callTool(auth, 'get_account_usage', {});
  },
});
