# dotis-plus

1. Open [Customize](https://claude.ai/customize) and select **Plugins → Add → Add marketplace → Add from a repository**.
2. Enter the URL of the repository hosting the `dotis-plus` marketplace (or `owner/repo` for GitHub) and add the marketplace.
3. Find **dotis-plus** and select **Add**.
4. Open the plugin’s **Connectors** tab and select **Connect**.
5. In **Add custom connector**, confirm these settings and select **Add**.
   - **Server URL** — `https://ai-pre-us-app-api.aidot.com/mcp`
   - **Name** — `dotis-plus`
   - **Sign-in method** — **OAuth**
   - **OAuth client** — Select the option marked **(CIMD)**.
   - **Other options** — Leave unchanged. No extra headers are needed.
6. Select **Connect** again if prompted. Sign in with your AiDot account, review the permissions and approve access.
7. In a new chat, send `List my dotis-plus devices without changing anything.` Check that `listControllableDevicesAndGroups` succeeds.

[Installation troubleshooting](docs/troubleshooting.md)
