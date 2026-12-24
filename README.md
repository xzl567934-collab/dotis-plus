# Dotis Plus for Claude

Control your AiDot lights and create lighting effects from Claude.

## Requirements
- An AiDot account with at least one light.
- A Claude account. On Team and Enterprise plans an Owner adds the connector. The Free plan allows one custom connector.

## Option A: Install the plugin (recommended: connector and light effect skill)
1. Open claude.ai/customize and go to **Plugins**.
2. Select **Add > Add marketplace > Add from a repository** and enter `AiDot-Development-Team/dotis-plus-claude`.
3. Find **dotis-plus** and select **Add**.
4. Open the plugin's Connectors tab (or Customize > Connectors) and select **Connect**.

Claude Code:
```
/plugin marketplace add AiDot-Development-Team/dotis-plus-claude
/plugin install dotis-plus@aidot
```
Then run `/mcp` to sign in.

## Option B: Add the connector only
Go to Customize > Connectors > **Add custom connector**. Use the name `Dotis Plus` and the URL `https://ai-pre-us-app-api.aidot.com/mcp`. For OAuth client, choose **Use Claude's published identity**.

Team and Enterprise: an Owner adds it under Organization settings > Connectors, then each member selects Connect.

## Authorization
1. Select Connect. You are sent to the AiDot sign-in page. Check that the address is on the aidot.com domain.
2. Review the requested permissions: read devices (`dotis.devices.read`), validate light effects (`dotis.effects.validate`), control lights (`dotis.devices.control`).
3. Approve to return to Claude. Enter your password only on the AiDot page, never in chat.

To revoke access, disconnect or remove the connector in Claude and revoke the app in AiDot.

## Usage
Check that Dotis Plus is turned on under **+ > Connectors** in your chat, then try:
- `List my Dotis Plus devices` (a read-only first test)
- `Set the living room lights to 50%`
- `Create a slow warm flowing effect for my light strip. Validate it but don't run it.`
- `Run that effect`

Keep approval for control tools set to ask each time.

## Troubleshooting
| Symptom | Likely cause | What to do |
|---|---|---|
| Adding the marketplace fails | Wrong repository name, or repository not public | Check `owner/repo` and that the repository opens without signing in |
| No Add / Add custom connector button | Team or Enterprise permissions or policy | Ask your organization Owner |
| Free plan won't add another connector | One custom connector already added | Remove it first |
| Couldn't reach the MCP server | Wrong URL, server down, firewall blocking Anthropic's IP range, or missing discovery metadata | Check the URL. Operators: allow Anthropic's published egress range |
| Authorization with the MCP server failed | CIMD off, client not allowlisted, client authentication failed, or redirect URI mismatch | Operators: look for `invalid_client` or `invalid_request` in the authorization server log |
| Back in Claude but still not connected | Token endpoint timed out or returned an error | Retry once. Operators: check `/token` logs and latency (under 10 seconds) |
| Asked to authorize repeatedly | Refresh token expired or rotation error | Disconnect and reconnect. Operators: return `invalid_grant` for dead tokens |
| insufficient_scope | A permission was not granted | Reconnect and approve it |
| Connected, but no tools in chat | Connector is off for this conversation | Turn it on under + > Connectors, or start a new chat |
| `Error occurred during tool execution` | Temporary server error | Retry a read once. For control actions, check the light first. If it persists, report the time and request ID |
| Devices missing | Different account, or device not linked | Check the account and devices in the AiDot app |
| Need to change OAuth settings | Settings are fixed once the connector is added | Remove the connector and add it again |

Never include tokens, authorization codes or passwords in a report.
