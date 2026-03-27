import { ThemeName, ThemePreference } from "./types";

export function resolveTheme(
    preference: ThemePreference,
    systemTheme: ThemeName
) : ThemeName {
    if(preference === 'system'){
        return systemTheme;
    }

    return preference;
}
