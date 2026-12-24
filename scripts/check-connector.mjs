// Public discovery only. Never follow redirects or URLs supplied by metadata.
import { readFileSync } from 'node:fs';
import { isDeepStrictEqual } from 'node:util';
import { pathToFileURL } from 'node:url';

const origin = 'https://ai-pre-us-app-api.aidot.com';
const resource = origin + '/mcp';
const metadata = origin + '/.well-known/oauth-protected-resource/mcp';
const client = 'https://claude.ai/oauth/mcp-oauth-client-metadata';
const callback = 'https://claude.ai/api/mcp/auth_callback';
const scopes = ['dotis.devices.read', 'dotis.effects.validate', 'dotis.devices.control'];

const exactly = (actual, expected) => Array.isArray(actual) &&
  actual.length === expected.length && expected.every(item => actual.includes(item));

export function audit({ status, challenge, prm, server, cimd }) {
  const errors = [];
  function check(ok, message) {
    if (!ok) errors.push(message);
  }
  check(status === 401 && /^Bearer\s/i.test(challenge) &&
    /\bresource_metadata="([^"]+)"/i.exec(challenge)?.[1] === metadata,
    'Expected 401 Bearer with the pinned resource metadata URL');
  check(prm.resource === resource, 'Resource must match the configured MCP URL');
  check(exactly(prm.authorization_servers, [origin]), 'Unexpected authorization server');
  check(server.issuer === origin && server.authorization_endpoint === origin + '/mcp/authorize' &&
    server.token_endpoint === origin + '/mcp/token', 'Unexpected issuer or OAuth endpoints');
  check(server.client_id_metadata_document_supported === true, 'CIMD missing');
  check(exactly(server.code_challenge_methods_supported, ['S256']), 'Require PKCE S256 only');
  check(exactly(server.response_types_supported, ['code']) &&
    exactly(server.grant_types_supported, ['authorization_code', 'refresh_token']),
    'Unexpected grant or response types');
  check(exactly(server.token_endpoint_auth_methods_supported, ['private_key_jwt']),
    'Server must advertise private_key_jwt only');
  check(exactly(server.scopes_supported, scopes) && exactly(prm.scopes_supported, scopes),
    'Expected three dedicated Dotis scopes on both endpoints');
  check(cimd.client_id === client && exactly(cimd.redirect_uris, [callback]),
    'Claude client ID or callback mismatch');
  check(cimd.token_endpoint_auth_method === 'private_key_jwt',
    'Claude CIMD does not declare private_key_jwt');
  check(typeof cimd.jwks_uri === 'string' && /^https:\/\/claude\.ai\/[a-zA-Z0-9._/-]+$/.test(cimd.jwks_uri),
    'Missing or unexpected Claude JWKS location');
  return errors;
}

async function request(url, options) {
  return fetch(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(10000) });
}

async function json(url) {
  const response = await request(url);
  if (response.status !== 200 || !response.headers.get('content-type')?.startsWith('application/json')) {
    throw new Error('Expected JSON at ' + url + ' (HTTP ' + response.status + ')');
  }
  return response.json();
}

async function main() {
  const config = JSON.parse(readFileSync(new URL('../plugins/dotis-plus/.mcp.json', import.meta.url)));
  if (!isDeepStrictEqual(config, { mcpServers: { 'dotis-plus': { type: 'http', url: resource } } })) {
    throw new Error('Unexpected MCP configuration. No network requests sent.');
  }
  const [response, prm, server, cimd] = await Promise.all([
    request(resource, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize',
        params: { protocolVersion: '2025-06-18', capabilities: {},
          clientInfo: { name: 'dotis-discovery', version: '1' } } })
    }),
    json(metadata), json(origin + '/.well-known/oauth-authorization-server'), json(client)
  ]);
  await response.body?.cancel();
  const errors = audit({ status: response.status, challenge: response.headers.get('www-authenticate'),
    prm, server, cimd });
  console.log('Anonymous HTTP', response.status, '| Server auth', server.token_endpoint_auth_methods_supported,
    '| Claude auth', cimd.token_endpoint_auth_method, '| Scopes', server.scopes_supported);
  for (const error of errors) console.error('FAIL:', error);
  if (errors.length) process.exitCode = 1;
  else console.log('Discovery matches policy. Authorization and tool calls still require verification.');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 2; });
}
