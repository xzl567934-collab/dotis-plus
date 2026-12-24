# Dotis Plus OAuth release checks

Run `node scripts/check-connector.mjs` with Node 22 or later. This checks the packaged URL, sends an unauthenticated MCP initialize request and reads public metadata. It never signs in or controls a light. Exit 0 means metadata matches the proposed policy, 1 means a policy mismatch and 2 means a configuration or request failure. Run `node --test scripts/check-connector.test.mjs` offline to check the policy tests.

## Current compatibility

The [Claude web client](https://claude.ai/oauth/mcp-oauth-client-metadata) and [Claude Code](https://claude.ai/oauth/claude-code-client-metadata) both declared `none` at review time. Neither supplied a JWKS URI. A strict private_key_jwt server must refuse these clients until a compatible signed client is available. Changing the plugin manifest cannot make Claude sign assertions.

The pre-release [authorization metadata](https://ai-pre-us-app-api.aidot.com/.well-known/oauth-authorization-server) advertised CIMD, S256, `none` and a single `mcp` scope. The challenge and issuer pointed to ai-pre-us-app-api.arnoo.com. The check conservatively pins the configured AiDot origin and full MCP resource pending operator confirmation. A separate issuer can be legitimate. Verify ownership, resource audience and the exact endpoint set before changing pins.

## Server acceptance criteria

This repository contains no authorization or resource server. The following requirements need server-side enforcement and integration tests before release.

- Accept only the reviewed HTTPS client ID `https://claude.ai/oauth/mcp-oauth-client-metadata` after it supports signed authentication. Match the entire string before fetching and require an identical document client_id. Pin the approved JWKS URL separately. Reject redirects, private or reserved network destinations, oversized responses and invalid TLS. Limit fetch time and cache lifetime.
- Require the exact registered and published callback `https://claude.ai/api/mcp/auth_callback` at authorization and exchange. Reject extra query parameters, fragments, wildcards and duplicate parameters. Never redirect errors to an unverified URI.
- Require authorization code with S256 PKCE. Bind the short-lived single-use code to the user, client, redirect URI, challenge, resource and consent. Verify the verifier on exchange. Require CSRF protection and state validation at the client.
- Require private_key_jwt for exchange and refresh. Use a maintained JOSE verifier with an explicit asymmetric algorithm allowlist and the approved client keys. Check signature, issuer and subject equal to client ID, exact configured audience, short expiry, issuance time and unique jti with atomic replay protection. Reject missing assertions, unknown keys and fallback authentication.
- Validate access token issuer, audience, expiry, revocation and grants on every call. Rotate refresh tokens, revoke the family on reuse and prevent scope expansion. Never log tokens or assertions.
- Restrict these tokens to MCP. Allow only necessary protocol operations and the tools below. Filter discovery and enforce the same policy at invocation. Deny unknown methods, arbitrary API forwarding and runtime diagnostics. Check tenant and current device ownership for every target, including each group member. Isolate validation from physical device control.

| Tool | Required scope |
| --- | --- |
| listControllableDevicesAndGroups | dotis.devices.read |
| validateLightingEffectCode | dotis.effects.validate |
| controlLightingDeviceOrGroup | dotis.devices.control |

Test denied cases in an isolated server test suite. Verify invalid client, callback, PKCE and replay cases issue no credentials. Verify read-only grants cannot validate or control, and foreign devices remain inaccessible. Finish with the [Claude read-only check](troubleshooting.md#verify-the-connection).
