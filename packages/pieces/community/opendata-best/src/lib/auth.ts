import { PieceAuth } from '@activepieces/pieces-framework';
import { callTool } from './common/client';

const markdownDescription = `
1. Sign in or create an account on the [OpenData Shop API keys page](https://shop.opendata.best/pages/account/ai).
2. Create a key (it starts with \`odk_\`).
3. Paste the key here. Rows you collect are billed to this account per delivered row.
`;

export const openDataBestAuth = PieceAuth.SecretText({
  displayName: 'API Key',
  description: markdownDescription,
  required: true,
  validate: async ({ auth }) => {
    try {
      await callTool(auth, 'get_account_usage', {});
      return { valid: true };
    } catch {
      return { valid: false, error: 'Invalid API key' };
    }
  },
});
