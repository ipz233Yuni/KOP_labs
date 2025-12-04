import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const createSettingsSlice = (set) => ({
    settings: {
        username: '',
        difficulty: 'medium',
        sound: true,
    },
    updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
    })),
});

const createLeaderboardSlice = (set) => ({
    leaderboard: [],
    addScore: (score) => set((state) => {
        const newLeaderboard = [...state.leaderboard, score]
            .sort((a, b) => a.steps - b.steps)
            .slice(0, 10);

        return { leaderboard: newLeaderboard };
    }),
    clearLeaderboard: () => set({ leaderboard: [] }),
});

export const useStore = create(
    persist(
        (...a) => ({
            ...createSettingsSlice(...a),
            ...createLeaderboardSlice(...a),
        }),
        {
            name: 'maze-game-storage',
            storage: createJSONStorage(() => localStorage),
        }
    )
);