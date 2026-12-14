import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { SCENE_THEMES, resolveThemePreference } from '../../src/config/themes';
import { CubePuzzle } from '../../src/engine/puzzles/CubePuzzle';

describe('Theme configuration and 3D synchronization', () => {
    it('resolves theme preferences with system fallback', () => {
        expect(resolveThemePreference('light', true)).toBe('light');
        expect(resolveThemePreference('dark', false)).toBe('dark');
        expect(resolveThemePreference('system', true)).toBe('dark');
        expect(resolveThemePreference('system', false)).toBe('light');
    });

    it('provides distinct light and dark 3D scene configs', () => {
        expect(SCENE_THEMES.dark.showStars).toBe(true);
        expect(SCENE_THEMES.light.showStars).toBe(false);
        expect(SCENE_THEMES.dark.backgroundColor).not.toBe(SCENE_THEMES.light.backgroundColor);
        expect(SCENE_THEMES.light.innerPlasticColor).not.toBe(SCENE_THEMES.dark.innerPlasticColor);
    });

    it('applies light/dark material colors in-place without disturbing cube transforms', () => {
        const cube = new CubePuzzle({ size: 2 });
        cube.applyMoveInstant({ axis: 'y', layerValue: 0.5, angle: Math.PI / 2 });

        const positionsBefore = cube.group.children.map((c) => c.position.clone());
        const quaternionsBefore = cube.group.children.map((c) => c.quaternion.clone());

        cube.applyTheme(SCENE_THEMES.light);

        cube.group.children.forEach((piece, idx) => {
            expect(piece.position.distanceTo(positionsBefore[idx])).toBeLessThan(1e-6);
            expect(Math.abs(piece.quaternion.dot(quaternionsBefore[idx]))).toBeGreaterThan(0.9999);
        });

        // children[0] is at (-0.5, -0.5, -0.5): exterior Left (1), Bottom (3), Back (5)
        const firstPiece = cube.group.children[0] as THREE.Mesh;
        const materials = firstPiece.material as THREE.MeshStandardMaterial[];
        expect(materials[1].color.getHex()).toBe(SCENE_THEMES.light.cubeFaceColors[1]);
        expect(materials[3].color.getHex()).toBe(SCENE_THEMES.light.cubeFaceColors[3]);
        expect(materials[5].color.getHex()).toBe(SCENE_THEMES.light.cubeFaceColors[5]);
        expect(materials[0].color.getHex()).toBe(SCENE_THEMES.light.innerPlasticColor);

        cube.dispose();
    });
});
