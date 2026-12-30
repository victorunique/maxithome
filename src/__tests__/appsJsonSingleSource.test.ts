import { describe, it, expect } from 'vitest';
import { sortCatalog } from '../utils/sortCatalog';
import fs from 'fs';
import path from 'path';

describe('apps.json Single Source of Truth', () => {
  const rootDir = path.resolve(__dirname, '../../');
  const rootAppsJson = path.join(rootDir, 'apps.json');
  const publicAppsJson = path.join(rootDir, 'public/apps.json');
  const prerenderScript = path.join(rootDir, 'scripts/prerender.js');

  it('should have apps.json in the public directory', () => {
    expect(fs.existsSync(publicAppsJson)).toBe(true);
  });

  it('should NOT have a duplicate apps.json in the root directory', () => {
    expect(fs.existsSync(rootAppsJson)).toBe(false);
  });

  it('should reference the public apps.json inside scripts/prerender.js', () => {
    const prerenderContent = fs.readFileSync(prerenderScript, 'utf8');
    // It should reference public/apps.json, not root apps.json
    expect(prerenderContent).toContain('public/apps.json');
    expect(prerenderContent).not.toContain("const APPS_JSON_PATH = path.resolve(__dirname, '../apps.json');");
  });
});

describe('apps.json schema and content validation', () => {
  const rootDir = path.resolve(__dirname, '../../');
  const publicAppsJson = path.join(rootDir, 'public/apps.json');

  it('lists the portfolio apps first when sorted by recent updates', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const ids = sortCatalog(apps, 'date-newest').map(app => app.id);
    expect(ids).toHaveLength(18);
    expect(ids).not.toContain('jigsaw');
    expect(ids).not.toContain('flashlearn');
    expect(ids).not.toContain('land-of-endless-stories');
    expect(ids).not.toContain('word-search');
    expect(ids).not.toContain('sudoku');
    expect(ids).not.toContain('gomoku');
    expect(ids).not.toContain('chess');
    expect(ids).not.toContain('match-3');
    expect(ids).not.toContain('uno');
    expect(ids).toEqual([
      'xherbert', 'clip-bridge', 'talkdrill', 'sky-scape', 'maths-quest',
      'list-cub', 'prism-rally', 'orchard-chimes', 'word-glimpse',
      'chess-nook', 'jolly-blocks', 'gomoku-arena', 'comet-sudoku',
      'family-roots', 'type-orbit', 'party-nest', 'metronome',
      'block-craft',
    ]);
  });

  it('lists ListCub once with passcode notice, repository, tags, and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const entries = apps.filter((app: { id: string }) => app.id === 'list-cub');
    expect(entries).toHaveLength(1);
    const [listCub] = entries;
    expect(listCub).toMatchObject({
      id: 'list-cub',
      name: 'ListCub',
      subdomain: 'https://list.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/list-cub',
      featured: true,
      new: true,
      icon: '/icons/list-cub.svg',
      screenshots: [
        '/screenshots/list-cub-1.png',
        '/screenshots/list-cub-2.png',
        '/screenshots/list-cub-3.png',
      ],
      tags: {
        type: ['Tool'],
        skills: ['Executive Function'],
        difficulty: ['Beginner'],
        age: ['8+', '12+', 'Adult', 'Senior Friendly'],
      },
    });
    expect(listCub.shortDescription).toMatch(/passcode/i);
    expect(listCub.longDescription).toMatch(/voice notes/i);
    expect(listCub.longDescription).toMatch(/Sync/);
    expect(listCub.howToUse.split('\n')).toHaveLength(5);
    for (const asset of [listCub.icon, ...listCub.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('replaces Uno with one Prism Rally entry and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const games = apps.filter((app: { id: string; name: string }) =>
      app.id === 'prism-rally' || ['Prism Rally', 'Uno'].includes(app.name)
    );
    expect(games).toHaveLength(1);
    const [game] = games;
    expect(game).toMatchObject({
      id: 'prism-rally',
      name: 'Prism Rally',
      subdomain: 'https://prism-rally.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/prism-rally',
      featured: true,
      new: true,
      icon: '/icons/prism-rally.svg',
      screenshots: [
        '/screenshots/prism-rally-1.jpg',
        '/screenshots/prism-rally-2.jpg',
        '/screenshots/prism-rally-3.jpg',
      ],
      tags: { type: ['Game'] },
    });
    expect(game.howToUse.split('\n')).toHaveLength(5);
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('replaces Match-3 with one Orchard Chimes entry and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const games = apps.filter((app: { id: string; name: string }) =>
      app.id === 'orchard-chimes' || ['Orchard Chimes', 'Match-3'].includes(app.name)
    );
    expect(games).toHaveLength(1);
    const [game] = games;
    expect(game).toMatchObject({
      id: 'orchard-chimes',
      name: 'Orchard Chimes',
      subdomain: 'https://orchard-chimes.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/orchard-chimes',
      featured: true,
      new: true,
      icon: '/icons/orchard-chimes.png',
      screenshots: [
        '/screenshots/orchard-chimes-1.jpg',
        '/screenshots/orchard-chimes-2.jpg',
        '/screenshots/orchard-chimes-3.jpg',
      ],
      tags: { type: ['Game'] },
    });
    expect(game.howToUse.split('\n')).toHaveLength(5);
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('replaces Chess with one Chess Nook entry and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const games = apps.filter((app: { name: string }) => /chess/i.test(app.name));
    expect(games).toHaveLength(1);
    const [game] = games;
    expect(game).toMatchObject({
      id: 'chess-nook',
      name: 'Chess Nook',
      subdomain: 'https://chess.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/chess-nook',
      featured: true,
      new: true,
      icon: '/icons/chess-nook.svg',
      screenshots: [
        '/screenshots/chess-nook-1.jpg',
        '/screenshots/chess-nook-2.png',
        '/screenshots/chess-nook-3.png',
      ],
      tags: { type: ['Game'] },
    });
    expect(game.howToUse.split('\n')).toHaveLength(5);
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('lists Jolly Blocks once with its game, repository and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const entries = apps.filter((app: { id: string }) => app.id === 'jolly-blocks');
    expect(entries).toHaveLength(1);
    const [game] = entries;
    expect(game).toMatchObject({
      name: 'Jolly Blocks',
      subdomain: 'https://jolly-blocks.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/jolly-blocks',
      icon: '/icons/jolly-blocks.png',
      screenshots: [
        '/screenshots/jolly-blocks-1.jpg',
        '/screenshots/jolly-blocks-2.png',
        '/screenshots/jolly-blocks-3.jpg',
      ],
      tags: { type: ['Game'] },
    });
    expect(game.howToUse.split('\n')).toHaveLength(5);
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('replaces Gomoku with one Gomoku Arena entry and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const games = apps.filter((app: { name: string }) => /gomoku/i.test(app.name));
    expect(games).toHaveLength(1);
    const [game] = games;
    expect(game).toMatchObject({
      id: 'gomoku-arena',
      name: 'Gomoku Arena',
      subdomain: 'https://gomoku.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/gomoku-arena',
      featured: true,
      new: true,
      icon: '/icons/gomoku-arena.svg',
      screenshots: [
        '/screenshots/gomoku-arena-1.png',
        '/screenshots/gomoku-arena-2.png',
        '/screenshots/gomoku-arena-3.png',
      ],
      tags: { type: ['Game'] },
    });
    expect(game.howToUse.split('\n')).toHaveLength(5);
    expect(game.longDescription).not.toContain('\\n');
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('replaces Sudoku with one Comet Sudoku entry and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const games = apps.filter((app: { name: string }) => /sudoku/i.test(app.name));
    expect(games).toHaveLength(1);
    const [game] = games;
    expect(game).toMatchObject({
      id: 'comet-sudoku',
      name: 'Comet Sudoku',
      subdomain: 'https://sudoku.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/comet-sudoku',
      featured: true,
      new: true,
      icon: '/icons/comet-sudoku.svg',
      screenshots: [
        '/screenshots/comet-sudoku-1.png',
        '/screenshots/comet-sudoku-2.png',
        '/screenshots/comet-sudoku-3.png',
      ],
      tags: {
        type: ['Game', 'Learning'],
        skills: ['Logic', 'Reasoning'],
        difficulty: ['Beginner', 'Intermediate', 'Advanced'],
        age: ['8+', '12+'],
      },
    });
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('lists WordGlimpse once with links, game and learning filters, and local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const entries = apps.filter((app: { id: string }) => app.id === 'word-glimpse');
    expect(entries).toHaveLength(1);
    const [game] = entries;
    expect(game).toMatchObject({
      name: 'WordGlimpse',
      subdomain: 'https://word.maxithome.com/',
      repositoryUrl: 'https://github.com/victorunique/word-glimpse',
      featured: true,
      new: true,
      icon: '/icons/word-glimpse.svg',
      screenshots: [
        '/screenshots/word-glimpse-1.jpg',
        '/screenshots/word-glimpse-2.jpg',
        '/screenshots/word-glimpse-3.jpg',
      ],
      tags: {
        type: ['Game', 'Learning'],
        skills: ['Language', 'Focus', 'Attention'],
        difficulty: ['Beginner', 'Intermediate', 'Advanced'],
        age: ['8+', '12+', 'Adult', 'Senior Friendly'],
      },
    });
    for (const asset of [game.icon, ...game.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('links FamilyRoots to the private tree and source repository with local previews', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const entries = apps.filter((app: { id: string }) => app.id === 'family-roots');
    expect(entries).toHaveLength(1);
    const [roots] = entries;
    expect(roots.name).toBe('FamilyRoots');
    expect(roots.subdomain).toBe('https://roots.maxithome.com/');
    expect(roots.repositoryUrl).toBe('https://github.com/victorunique/family-roots');
    expect(roots.shortDescription).toMatch(/passcode/i);
    expect(roots.icon).toBe('/icons/family-roots.svg');
    expect(roots.screenshots).toEqual([
      '/screenshots/family-roots-1.png',
      '/screenshots/family-roots-2.png',
      '/screenshots/family-roots-3.png',
    ]);
    for (const asset of [roots.icon, ...roots.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('should validate the schema of each app in apps.json', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    expect(Array.isArray(apps)).toBe(true);

    const validTypes = ['Tool', 'Game', 'Learning', 'Assessment', 'Other'];
    const validSkills = [
      'Memory', 'Focus', 'Attention', 'Logic', 'Reasoning', 'Spatial',
      'Processing Speed', 'Language', 'Mathematics', 'Creativity',
      'Executive Function', 'Decision Making'
    ];
    const validDifficulties = ['Beginner', 'Intermediate', 'Advanced'];
    const validAges = ['4+', '8+', '12+', 'Adult', 'Senior Friendly'];

    apps.forEach((app: any) => {
      expect(app.id).toBeDefined();
      expect(typeof app.id).toBe('string');
      expect(app.name).toBeDefined();
      expect(typeof app.name).toBe('string');
      expect(app.subdomain).toBeDefined();
      expect(typeof app.subdomain).toBe('string');
      expect(app.icon).toBeDefined();
      expect(typeof app.icon).toBe('string');
      expect(app.shortDescription).toBeDefined();
      expect(typeof app.shortDescription).toBe('string');
      expect(app.longDescription).toBeDefined();
      expect(typeof app.longDescription).toBe('string');
      expect(app.howToUse).toBeDefined();
      expect(typeof app.howToUse).toBe('string');
      expect(Array.isArray(app.screenshots)).toBe(true);
      expect(app.createdAt).toBeDefined();
      expect(app.updatedAt).toBeDefined();
      
      expect(app.tags).toBeDefined();
      expect(Array.isArray(app.tags.type)).toBe(true);
      app.tags.type.forEach((t: string) => expect(validTypes).toContain(t));

      expect(Array.isArray(app.tags.skills)).toBe(true);
      app.tags.skills.forEach((s: string) => expect(validSkills).toContain(s));

      expect(Array.isArray(app.tags.difficulty)).toBe(true);
      app.tags.difficulty.forEach((d: string) => expect(validDifficulties).toContain(d));

      expect(Array.isArray(app.tags.age)).toBe(true);
      app.tags.age.forEach((a: string) => expect(validAges).toContain(a));
    });
  });

  it('should contain the sky-scape app with correct metadata', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const skyScape = apps.find((app: any) => app.id === 'sky-scape');
    expect(skyScape).toBeDefined();
    expect(skyScape.name).toBe('Sky Scape');
    expect(skyScape.subdomain).toBe('https://sky-scape.maxithome.com/');
    expect(skyScape.icon).toBe('/icons/sky-scape.png');
    expect(skyScape.screenshots).toContain('/screenshots/sky-scape-1.jpg');
    expect(skyScape.screenshots).toContain('/screenshots/sky-scape-2.jpg');
  });

  it('should contain one Metronome entry with valid metadata and local assets', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const entries = apps.filter((app: { id: string }) => app.id === 'metronome');
    expect(entries).toHaveLength(1);
    const metronome = entries[0];
    expect(metronome.name).toBe('Metronome');
    expect(metronome.subdomain).toBe('https://metronome.maxithome.com/');
    expect(metronome.featured).toBe(true);
    expect(metronome.new).toBe(true);
    expect(metronome.createdAt).toBe('2026-11-30');
    expect(metronome.updatedAt).toBe('2026-12-08');
    expect(metronome.tags).toEqual({
      type: ['Tool', 'Learning'],
      skills: ['Focus', 'Attention'],
      difficulty: ['Beginner', 'Intermediate', 'Advanced'],
      age: ['8+', '12+', 'Adult', 'Senior Friendly'],
    });
    expect(metronome.icon).toBe('/icons/metronome.svg');
    expect(metronome.screenshots).toEqual([
      '/screenshots/metronome-1.png',
      '/screenshots/metronome-2.png',
      '/screenshots/metronome-3.png',
    ]);
    [metronome.icon, ...metronome.screenshots].forEach((asset: string) => {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    });
  });

  it('should contain the talkdrill app with correct metadata and existing screenshot files', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const talkdrill = apps.find((app: any) => app.id === 'talkdrill');
    expect(talkdrill).toBeDefined();
    expect(talkdrill.name).toBe('TalkDrill');
    expect(talkdrill.subdomain).toBe('https://talkdrill.maxithome.com/');
    expect(talkdrill.icon).toBe('/icons/talkdrill.svg');
    expect(talkdrill.tags.skills).toContain('Language');
    expect(talkdrill.tags.skills).toContain('Memory');
    expect(talkdrill.tags.type).toContain('Tool');
    expect(talkdrill.tags.type).toContain('Learning');
    expect(talkdrill.screenshots).toEqual([
      '/screenshots/talkdrill-1.png',
      '/screenshots/talkdrill-2.png',
      '/screenshots/talkdrill-3.png',
    ]);
    for (const asset of [talkdrill.icon, ...talkdrill.screenshots]) {
      expect(fs.statSync(path.join(rootDir, 'public', asset)).size).toBeGreaterThan(0);
    }
  });

  it('should have existing non-empty screenshot files for every app in apps.json', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    for (const app of apps) {
      expect(app.screenshots.length).toBeGreaterThan(0);
      for (const relPath of app.screenshots) {
        const fullPath = path.join(rootDir, 'public', relPath);
        expect(fs.existsSync(fullPath), `Missing screenshot ${relPath} for ${app.id}`).toBe(true);
        expect(fs.statSync(fullPath).size, `Empty screenshot ${relPath} for ${app.id}`).toBeGreaterThan(0);
      }
    }
  });

  it('should contain the xherbert app with updated metadata and existing screenshot files', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const oldHerbert = apps.find((app: any) => app.id === 'herbert');
    expect(oldHerbert).toBeUndefined();

    const xherbert = apps.find((app: any) => app.id === 'xherbert');
    expect(xherbert).toBeDefined();
    expect(xherbert.name).toBe('XHerbert');
    expect(xherbert.subdomain).toBe('https://xherbert.maxithome.com/');
    expect(xherbert.featured).toBe(true);
    expect(xherbert.new).toBe(true);
    expect(xherbert.tags.type).toEqual(expect.arrayContaining(['Game', 'Learning']));
    expect(xherbert.tags.skills).toEqual(
      expect.arrayContaining(['Logic', 'Reasoning', 'Executive Function', 'Creativity'])
    );
    expect(xherbert.tags.difficulty).toEqual(
      expect.arrayContaining(['Beginner', 'Intermediate', 'Advanced'])
    );
    expect(xherbert.screenshots).toEqual([
      '/screenshots/xherbert-1.png',
      '/screenshots/xherbert-2.png',
      '/screenshots/xherbert-3.png',
    ]);

    xherbert.screenshots.forEach((relPath: string) => {
      const fullPath = path.join(rootDir, 'public', relPath);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });

  it('should contain the type-orbit app with correct metadata and existing screenshot files', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const typeOrbit = apps.find((app: { id: string }) => app.id === 'type-orbit');
    expect(typeOrbit).toBeDefined();
    expect(typeOrbit.name).toBe('Type Orbit');
    expect(typeOrbit.subdomain).toBe('https://typeorbit.maxithome.com/');
    expect(typeOrbit.icon).toBe('/icons/type-orbit.png');
    expect(typeOrbit.featured).toBe(true);
    expect(typeOrbit.new).toBe(true);
    expect(typeOrbit.tags.type).toEqual(expect.arrayContaining(['Learning', 'Tool']));
    expect(typeOrbit.tags.skills).toEqual(
      expect.arrayContaining(['Processing Speed', 'Focus', 'Attention', 'Language'])
    );
    expect(typeOrbit.tags.difficulty).toEqual(
      expect.arrayContaining(['Beginner', 'Intermediate', 'Advanced'])
    );
    expect(typeOrbit.tags.age).toEqual(
      expect.arrayContaining(['8+', '12+', 'Adult', 'Senior Friendly'])
    );
    expect(typeOrbit.screenshots).toEqual([
      '/screenshots/type-orbit-1.png',
      '/screenshots/type-orbit-2.png',
      '/screenshots/type-orbit-3.png',
    ]);

    typeOrbit.screenshots.forEach((relPath: string) => {
      const fullPath = path.join(rootDir, 'public', relPath);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });

  it('should contain the party-nest app with correct metadata and existing screenshot files', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const partyNest = apps.find((app: { id: string }) => app.id === 'party-nest');
    expect(partyNest).toBeDefined();
    expect(partyNest.name).toBe('Party Nest');
    expect(partyNest.subdomain).toBe('https://party-nest.maxithome.com/');
    expect(partyNest.icon).toBe('/icons/party-nest.png');
    expect(partyNest.featured).toBe(true);
    expect(partyNest.new).toBe(true);
    expect(partyNest.tags.type).toEqual(expect.arrayContaining(['Tool']));
    expect(partyNest.tags.skills).toEqual(
      expect.arrayContaining(['Executive Function'])
    );
    expect(partyNest.tags.difficulty).toEqual(expect.arrayContaining(['Beginner']));
    expect(partyNest.tags.age).toEqual(expect.arrayContaining(['Adult']));
    expect(partyNest.screenshots).toEqual([
      '/screenshots/party-nest-1.png',
      '/screenshots/party-nest-2.png',
      '/screenshots/party-nest-3.png',
    ]);

    partyNest.screenshots.forEach((relPath: string) => {
      const fullPath = path.join(rootDir, 'public', relPath);
      expect(fs.existsSync(fullPath)).toBe(true);
    });
  });

  it('configures GitHub repositoryUrl for all 18 apps', () => {
    const apps = JSON.parse(fs.readFileSync(publicAppsJson, 'utf8'));
    const expectedRepos: Record<string, string> = {
      'maths-quest': 'https://github.com/victorunique/maths_quest',
      xherbert: 'https://github.com/victorunique/herbert',
      'block-craft': 'https://github.com/victorunique/block_craft',
      'sky-scape': 'https://github.com/victorunique/sky_scape',
      talkdrill: 'https://github.com/victorunique/talkdrill',
      'type-orbit': 'https://github.com/victorunique/type-orbit',
      'party-nest': 'https://github.com/victorunique/party-nest',
      metronome: 'https://github.com/victorunique/metronome',
    };

    apps.forEach((app: { id: string; repositoryUrl?: string }) => {
      expect(app.repositoryUrl).toBeDefined();
      expect(app.repositoryUrl).toMatch(/^https:\/\/github\.com\/victorunique\/.+$/);
      if (expectedRepos[app.id]) {
        expect(app.repositoryUrl).toBe(expectedRepos[app.id]);
      }
    });
  });
});

