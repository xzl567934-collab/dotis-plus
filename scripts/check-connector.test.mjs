import test from 'node:test';
import assert from 'node:assert/strict';
import { audit } from './check-connector.mjs';

const origin = 'https://ai-pre-us-app-api.aidot.com';
const scopes = ['dotis.devices.read', 'dotis.effects.validate', 'dotis.devices.control'];
// Synthetic future client. The live Claude document is checked separately.
const valid = {
  status: 401,
  challenge: 'Bearer resource_metadata="' + origin + '/.well-known/oauth-protected-resource/mcp"',
  prm: { resource: origin + '/mcp', authorization_servers: [origin], scopes_supported: scopes },
  server: {
    issuer: origin, authorization_endpoint: origin + '/mcp/authorize', token_endpoint: origin + '/mcp/token',
    client_id_metadata_document_supported: true, code_challenge_methods_supported: ['S256'],
    response_types_supported: ['code'], grant_types_supported: ['authorization_code', 'refresh_token'],
    token_endpoint_auth_methods_supported: ['private_key_jwt'], scopes_supported: scopes
  },
  cimd: {
    client_id: 'https://claude.ai/oauth/mcp-oauth-client-metadata',
    redirect_uris: ['https://claude.ai/api/mcp/auth_callback'],
    token_endpoint_auth_method: 'private_key_jwt', jwks_uri: 'https://claude.ai/example/jwks'
  }
};

test('strict metadata', () => assert.deepEqual(audit(valid), []));
for (const [path, value] of [
  ['status', 200], ['challenge', null], ['prm.resource', origin],
  ['prm.authorization_servers', ['https://example.org']], ['server.issuer', 'http://example.org'],
  ['server.client_id_metadata_document_supported', false],
  ['server.code_challenge_methods_supported', ['S256', 'plain']],
  ['server.token_endpoint_auth_methods_supported', ['none', 'private_key_jwt']],
  ['server.scopes_supported', [...scopes, 'mcp']], ['prm.scopes_supported', ['mcp']],
  ['cimd.client_id', valid.cimd.client_id.replace('https:', 'http:')],
  ['cimd.redirect_uris', [valid.cimd.redirect_uris[0] + '?extra=1']],
  ['cimd.token_endpoint_auth_method', 'none'], ['cimd.jwks_uri', 'https://claude.ai.example.org/keys']
]) {
  test('reject ' + path, () => {
    const input = structuredClone(valid);
    const [key, field] = path.split('.');
    if (field) input[key][field] = value;
    else input[key] = value;
    assert.equal(audit(input).length, 1);
  });
}
