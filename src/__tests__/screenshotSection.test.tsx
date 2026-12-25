import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppDetailView } from '../views/AppDetailView';
import { ScreenshotCarousel } from '../components/ScreenshotCarousel';
import type { CognitiveApp } from '../types';

const mockApp: CognitiveApp = {
  id: 'talkdrill',
  name: 'TalkDrill',
  subdomain: 'https://talkdrill.maxithome.com/',
  icon: '/icons/talkdrill.svg',
  shortDescription: 'Foreign language shadowing workspace.',
  longDescription: 'Long description for TalkDrill.',
  howToUse: '1. Import sentences.\n2. Shadow aloud.',
  screenshots: [
    '/screenshots/talkdrill-1.png',
    '/screenshots/talkdrill-2.png',
    '/screenshots/talkdrill-3.png',
  ],
  featured: true,
  new: true,
  createdAt: '2026-10-06',
  updatedAt: '2026-12-24T03:00:00Z',
  tags: {
    type: ['Tool', 'Learning'],
    skills: ['Language', 'Memory', 'Focus'],
    difficulty: ['Beginner', 'Intermediate', 'Advanced'],
    age: ['12+', 'Adult'],
  },
};

describe('App detail screenshot section terminology', () => {
  it('renders formal Screenshots heading without Mockup wording in AppDetailView', () => {
    window.scrollTo = vi.fn();

    render(
      <HelmetProvider>
        <MemoryRouter initialEntries={['/apps/talkdrill']}>
          <Routes>
            <Route
              path="/apps/:id"
              element={
                <AppDetailView
                  catalog={[mockApp]}
                  favorites={[]}
                  toggleFavorite={vi.fn()}
                />
              }
            />
          </Routes>
        </MemoryRouter>
      </HelmetProvider>
    );

    expect(screen.getByRole('heading', { name: 'Screenshots', level: 2 })).toBeTruthy();
    expect(screen.queryByText(/mockup/i)).toBeNull();
  });

  it('renders formal Preview fallback text without Mockup wording in ScreenshotCarousel', () => {
    render(
      <ScreenshotCarousel
        screenshots={mockApp.screenshots}
        appName={mockApp.name}
      />
    );

    expect(screen.getAllByText('TalkDrill Preview')).toHaveLength(3);
    expect(screen.queryByText(/mockup/i)).toBeNull();
  });
});
