import { ColorValue, TextStyle } from "react-native";

export type ThemeName = "light" | "dark";

export type ThemePreference = "system" | "light" | "dark";

export type ThemeGradientCoords = {
    x: number,
    y: number
}

export interface ThemeGradientToken {
    colors: readonly ColorValue[],
    locations?: readonly number[],
    start: ThemeGradientCoords,
    end: ThemeGradientCoords
}

export interface ThemeBackgroundGradient {
    base: ThemeGradientToken,
    overlays: ThemeGradientToken[]
}

export interface Typography {
    fontFamily: string,
    fontWeight: TextStyle['fontWeight'],
    fontSize: number,
    lineHeight: number,
    textDecorationLine?: TextStyle['textDecorationLine']
}

export interface Theme {
    colors: {
        background: ThemeBackgroundGradient;
        offSurfaceBackgroundLight: ThemeBackgroundGradient;
        offSurfaceBackgroundDark: ThemeBackgroundGradient;
        text: {
            headings: string;
            body: string;
            placeholder: string;
            action: string;
            actionHover: string;
            disabled: string;
            information: string;
            warning: string;
            success: string;
            error: string;
            onAction: string;
        },
        icons: {
            default: string;
            action: string;
            actionHover: string;
            disabled: string;
            information: string;
            warning: string;
            success: string;
            error: string;
            onAction: string;
        },
        surface: {
            page: string;
            default: string;
            disabled: string;
            action: string;
            actionHover: string;
            actionHoverLight: string;
            success: string;
            warning: string;
            information: string;
            error: string;
        },
        border: {
            default: string;
            success: string;
            information: string;
            warning: string;
            error: string;
            action: string;
            actionHover: string;
            focus: string;
            disabled: string;
        }
    },
    spacing: {
        0: number,
        25: number,
        50: number,
        100: number,
        200: number,
        300: number,
        400: number,
        500: number,
        600: number,
        700: number,
        800: number,
        900: number
    },
    radius: {
        none: number,
        sm: number,
        md: number,
        lg: number,
        xlg: number,
        full: number,
        round: number
    },
    typography: {
        h1: Typography,
        h2: Typography,
        h3: Typography,
        h4: Typography,
        h5: Typography,
        h6: Typography,
        bodyxSm: Typography,
        bodyxSmLink: Typography,
        bodySm: Typography,
        bodySmLink: Typography,
        bodyMd: Typography,
        bodyMdLink: Typography,
        bodyLg: Typography,
        bodyLgLink: Typography
    }
}

export interface ThemeContextValue {
    theme: Theme;
    themeName: ThemeName;
    preference: ThemePreference;
    setPreference: (perf:ThemePreference) => void;
}
