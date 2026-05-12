import { describe, expect, it } from 'vitest';
import { onRequestPost } from '../functions/api/leads';
import { createLocalD1Database } from '../scripts/local-d1-test-db.mjs';

const completeLead = {
  name: 'Jan Siroky',
  email: 'SIROKY@RADEQ.CZ',
  company: 'Radeq.cz',
  project_type: 'Poptavkova stranka',
  audience: 'Micro-SaaS founders',
  deadline: 'Q3',
  current_url: 'https://example.com',
  budget_range: '50k-100k CZK',
  message: 'Need fast lead routing.',
  source_path: '/en/',
  referrer: 'https://referrer.example',
  locale: 'en',
  honeypot: '',
};

describe('Cloudflare lead pipeline integration', () => {
  it('stores a valid Pages Function submission in the migrated leads schema', async () => {
    const database = createLocalD1Database();

    const response = await onRequestPost({
      request: new Request('https://radeq.cz/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(completeLead),
      }),
      env: { LEADS_DB: database.binding },
    });

    const body = (await response.json()) as { ok: boolean; leadId?: string };

    expect(response.status).toBe(201);
    expect(body.ok).toBe(true);
    expect(body.leadId).toMatch(/^lead_/);
    if (!body.leadId) throw new Error('Expected the Pages Function to return a lead id');

    const storedLead = database.getLead(body.leadId);

    expect(storedLead).toMatchObject({
      id: body.leadId,
      status: 'new',
      name: 'Jan Siroky',
      email: 'siroky@radeq.cz',
      company: 'Radeq.cz',
      project_type: 'Poptavkova stranka',
      audience: 'Micro-SaaS founders',
      deadline: 'Q3',
      current_url: 'https://example.com',
      budget_range: '50k-100k CZK',
      message: 'Need fast lead routing.',
      source_path: '/en/',
      referrer: 'https://referrer.example',
      locale: 'en',
    });
    expect(storedLead?.created_at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });

  it('minimizes direct API lead context before storage', async () => {
    const database = createLocalD1Database();

    const response = await onRequestPost({
      request: new Request('https://radeq.cz/api/leads?debug=true', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...completeLead,
          source_path: '/kontakt?email=person@example.com&utm_source=private#brief',
          referrer: 'https://ads.example/private/path?click_id=secret#campaign',
        }),
      }),
      env: { LEADS_DB: database.binding },
    });

    const body = (await response.json()) as { ok: boolean; leadId?: string };

    expect(response.status).toBe(201);
    expect(body.ok).toBe(true);
    if (!body.leadId) throw new Error('Expected the Pages Function to return a lead id');

    const storedLead = database.getLead(body.leadId);

    expect(storedLead?.source_path).toBe('/kontakt');
    expect(storedLead?.referrer).toBe('https://ads.example');
  });

  it('stores same-origin direct API referrers as path-only context', async () => {
    const database = createLocalD1Database();

    const response = await onRequestPost({
      request: new Request('https://radeq.cz/api/leads', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...completeLead,
          source_path: 'https://radeq.cz/en/?utm_source=private#brief',
          referrer: 'https://radeq.cz/sluzby?token=secret#section',
        }),
      }),
      env: { LEADS_DB: database.binding },
    });

    const body = (await response.json()) as { ok: boolean; leadId?: string };

    expect(response.status).toBe(201);
    expect(body.ok).toBe(true);
    if (!body.leadId) throw new Error('Expected the Pages Function to return a lead id');

    const storedLead = database.getLead(body.leadId);

    expect(storedLead?.source_path).toBe('/en/');
    expect(storedLead?.referrer).toBe('/sluzby');
  });
});
