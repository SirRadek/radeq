import { describe, expect, it } from 'vitest';
import {
  getMatrixExamplePath,
  getMatrixExampleRoutes,
  getModuleOptions,
  getMatrixExampleRouteBySlugs,
  type MatrixExampleRoute,
} from '../src/data/styleMatrix';
import {
  DEFAULT_MATRIX_SELECTION,
  getMatrixPreset,
  getRuntimeStyle,
  listMatrixPresets,
} from '../src/lib/matrix';

describe('style matrix logic', () => {
  it('defaults to the industrial service landing recommendation', () => {
    const preset = getMatrixPreset(DEFAULT_MATRIX_SELECTION);

    expect(preset.selection).toEqual({
      moduleId: 'service-landing',
      epochId: 'industrial',
    });
    expect(preset.cta).toContain('workflow');
    expect(preset.proofTag).toBe('Workflow');
    expect(preset.proofPoints).toHaveLength(3);
    expect(preset.headline).toContain('Poptávkový tok');
  });

  it('serves localized copy for Czech and English matrix presets', () => {
    const selection = {
      moduleId: 'service-landing' as const,
      epochId: 'industrial' as const,
    };

    const czechPreset = getMatrixPreset(selection, 'cs');
    const englishPreset = getMatrixPreset(selection, 'en');

    expect(czechPreset.headline).toContain('Poptávkový tok');
    expect(czechPreset.proofPoints[0]?.label).toBe('Co návštěvník pochopí');
    expect(englishPreset.headline).toContain('request flow');
    expect(englishPreset.proofPoints[0]?.label).toBe('What the visitor understands');
  });

  it('contains every module and epoch combination', () => {
    expect(listMatrixPresets()).toHaveLength(16);
  });

  it('generates every website example route for Czech and English', () => {
    const csRoutes = getMatrixExampleRoutes('cs');
    const enRoutes = getMatrixExampleRoutes('en');
    const allRoutes = [...csRoutes, ...enRoutes];

    expect(csRoutes).toHaveLength(16);
    expect(enRoutes).toHaveLength(16);
    expect(csRoutes.map((route) => route.path)).toContain('/ukazky/eshop/hrave-retro');
    expect(csRoutes.map((route) => route.path)).toContain('/ukazky/workflow/robustni-pracovni');
    expect(enRoutes.map((route) => route.path)).toContain('/en/examples/eshop/playful-retro');
    expect(enRoutes.map((route) => route.path)).toContain('/en/examples/admin/robust-work');
    expect(new Set(allRoutes.map((route) => route.path)).size).toBe(32);
  });

  it('resolves detail routes back to the selected matrix preset', () => {
    const path = getMatrixExamplePath({ moduleId: 'eshop-offers', epochId: 'retro-1996' }, 'cs');
    const route = getMatrixExampleRouteBySlugs('cs', 'eshop', 'hrave-retro');

    expect(path).toBe('/ukazky/eshop/hrave-retro');
    expect(route?.preset.selection).toEqual({ moduleId: 'eshop-offers', epochId: 'retro-1996' });
  });

  it('keeps homepage-facing modules website-only', () => {
    expect(getModuleOptions('cs').map((option) => option.label)).toEqual([
      'Blog / poradna',
      'Workflow / poptávkový tok',
      'Správa / admin',
      'E-shop / nabídka',
    ]);

    expect(getModuleOptions('en').map((option) => option.label)).toEqual([
      'Blog / guides',
      'Workflow / request flow',
      'Admin / management',
      'Shop / offer',
    ]);
  });

  it('keeps website example preview values qualitative', () => {
    const concreteMetricPattern = /(?:^|[^\w])(?:[+-]?\d+%|[+-]\d+|\d+\/\d+)(?:$|[^\w])/;
    const routes: MatrixExampleRoute[] = [...getMatrixExampleRoutes('cs'), ...getMatrixExampleRoutes('en')];

    for (const route of routes) {
      for (const metric of route.preset.preview.metrics) {
        expect(metric.value).not.toMatch(concreteMetricPattern);
      }
    }
  });

  it('returns stable runtime CSS variables for a preset', () => {
    const style = getRuntimeStyle({
      moduleId: 'admin-dashboard',
      epochId: 'cyber-2036',
    });

    expect(style['--matrix-accent']).toMatch(/^#/);
    expect(style['--matrix-motion']).toBe('holo-shift');
    expect(style['--matrix-density']).toBe('dense');
  });
});
