import React, { createContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { themes } from '../themes';
import { resolveTheme } from './resolveTheme';
import { ThemePreference, ThemeName, ThemeContextValue } from './types';

const STORAGE_KEY = "theme_preference";

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
    children: React.ReactNode
}

export const ThemeProvider = ({children}:ThemeProviderProps) => {
   
    const systemTheme = (useColorScheme() ?? "dark") as ThemeName;

    const [preference, setPreference] = useState<ThemePreference>("system");
    const [themeName, setThemeName] = useState<ThemeName>(systemTheme);

    useEffect(() => {
        const resolved = resolveTheme(
            preference,
            systemTheme
        );

        setThemeName(resolved)
    }, [preference, systemTheme])

    const loadPreference = async () => {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);

        if(stored){
            setPreference(stored as ThemePreference);
        }
    }

    const assignPreferenceState = async (pref: ThemePreference) => {
        setPreference(pref);

        await AsyncStorage.setItem(STORAGE_KEY, pref)
    }

    const theme = themes[themeName];

    const value: ThemeContextValue = {
        theme,
        themeName,
        preference,
        setPreference: assignPreferenceState
    }

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )

}
