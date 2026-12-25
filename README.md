# dotis-plus Installation Guide

Choose your platform below and follow the steps to install dotis-plus and connect your AiDot account. Once connected, you can control your lights and create lighting effects.

[Claude](#claude) · [ChatGPT](#chatgpt) · [Muse](#muse) · [Gemini](#gemini)

## Claude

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

## ChatGPT

1. Open the published plugin for your AiDot account region.
   - [EU — Install in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6af124e2edd48191837ecdadf78caa7f)
   - [US — Install in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6aec61b194f881919890e4849d3a8a11)
2. Follow the installation prompts, sign in with your AiDot account and approve the requested permissions.

## Muse

Remote MCP sign-in for dotis-plus is unverified in [Meta Muse](https://www.meta.com/en-gb/help/superintelligence/1687253048996149/).

1. Ask Muse to `Create a custom connector named dotis-plus using https://ai-pre-us-app-api.aidot.com/mcp with OAuth.`
2. If Muse offers OAuth, follow the AiDot sign-in prompts. If it asks for a password or token in chat, stop.

## Gemini

The dotis-plus connection is unverified in Gemini. [Google’s requirements](https://support.google.com/gemini/answer/17209137) include a personal account, age 18+, US location, English and History enabled.

1. Open [Gemini on the web](https://gemini.google.com/) and go to **Settings → Connected Apps → Custom apps → Add a custom app**.
2. Enter `https://ai-pre-us-app-api.aidot.com/mcp` and select **Next**.
3. Follow the AiDot sign-in prompts. If Gemini requests OAuth client credentials, contact the connector provider.

## Verify the connection

In a new chat, select the connected plugin or app and send `List my AiDot devices without changing anything.` Check that your lights appear in the result. In Claude, expand the tool call to confirm that `listControllableDevicesAndGroups` succeeded.

[Installation troubleshooting](docs/troubleshooting.md)
