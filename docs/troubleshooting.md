# dotis-plus installation troubleshooting

| Problem | What to check |
| --- | --- |
| Marketplace unavailable | Check that [the repository](https://github.com/xzl567934-collab/dotis-plus) opens while signed out and that you entered the owner and repository name without a branch or folder. |
| Add or Connect is missing | Ask your organization administrator to enable the marketplace and connector. Each user signs in separately. |
| Server unreachable | Confirm the plugin points to `https://ai-pre-us-app-api.aidot.com/mcp`. The service operator should check HTTPS, network access from the agent and OAuth discovery. |
| No region appears below the password field on the AiDot sign-in page | Remove the `dotis-plus` connector, add it again, then select **Connect** to retry sign-in. |
| Authorization fails or loops | Select **OAuth** and the client option marked **(CIMD)**. Check your AiDot account, then disconnect and reconnect once. |
| Connected but tools are missing | Enable dotis-plus under **+ → Connectors** and start a new chat. |
| No devices returned | Check that the same AiDot account has a linked, supported light. An empty result confirms a tool response but does not verify access to your light. |
| Permission denied | Review the consent screen. If the requested access is missing, contact the operator. Never paste credentials into chat. |

## Verify the connection

Ask your agent to list your dotis-plus devices without changing anything. Expand the tool call and confirm that `listControllableDevicesAndGroups` returned a successful result containing your light. A chat response alone does not confirm a call.

To test the skill, ask your agent to create a slow warm effect for a named light and validate it without running it. Check for a successful `validateLightingEffectCode` call and no control call. Keep control tools on **Ask each time**. If a control call times out, check the light before retrying.

To remove access, disconnect dotis-plus in your agent settings and revoke the grant in AiDot. For support, share only the time, error type and request ID. Omit device details, tokens, codes and passwords.
