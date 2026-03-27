export const palette = {
    white: "#EAEAEA",
    black: "#0D0D0D",
    brand: {
        100: "#E6F0FF",
        200: "#CCE0FF",
        300: "#99C2FF",
        400: "#66A3FF",
        500: "#3385FF",
        600: "#0066FF",
        700: "#0052CC",
        800: "#003D99",
        900: "#002966"
    },
    tertiary: {
        100: "#CC99FF",
        200: "#B266FF",
        300: "#9933FF",
        400: "#7F33FF",
        500: "#6600FF",
        600: "#4D0DB3",
        700: "#330D80",
        800: "#1A0D4D",
        900: "#120A33"
    },
    blue: {
        100: "#D1E9FF",
        200: "#7BC5DB",
        300: "#50A9BF",
        400: "#2C8DA3",
        500: "#176785",
        600: "#114C6A",
        700: "#0F344F",
        800: "#0B233A",
        900: "#07121F"
    },
    green: {
        100: "#D4F7D1",
        200: "#A0F2CC",
        300: "#6FE699",
        400: "#3FCB66",
        500: "#19A233",
        600: "#137C29",
        700: "#0F541F",
        800: "#0B3A15",
        900: "#07210B"
    },
    orange: {
        100: "#FFDEA6",
        200: "#F5B999",
        300: "#F0A266",
        400: "#EB8C33",
        500: "#E67300",
        600: "#D27200",
        700: "#BF6100",
        800: "#A84F00",
        900: "#8C3D00"
    },
    red: {
        100: "#FFCCCC",
        200: "#FF9999",
        300: "#FF6666",
        400: "#FF3333",
        500: "#E62020",
        600: "#E00000",
        700: "#CC0000",
        800: "#990000",
        900: "#660000"
    },
    gray: {
        100: "#D6D6D6",
        200: "#CACACA",
        300: "#B2B2B2",
        400: "#8A8A8A",
        500: "#626262",
        600: "#3A3A3A",
        700: "#121212",
    }
}

export const offSurfaceGradients = {
    light: {
        base: {
            colors: ['rgba(255,255,255,0.05)', 'rgba(230,240,255,0.08)'] as const,
            locations: [0, 1] as const,
            start: { x: 0.5, y: 0 },
            end: { x: 0.5, y: 1 }
        },
        overlays: [
            {
                colors: ['rgba(180,210,255,0.03)', 'transparent'] as const,
                start: { x: 0.5, y: 0.5 },
                end: { x: 1, y: 1 },
            }
        ]
    },
    dark: {
        base: {
            colors: ['rgba(255,255,255,0.03)', 'rgba(0,0,0,0.08)'] as const,
            locations: [0, 1] as const,
            start: { x: 0.5, y: 0 },
            end: { x: 0.5, y: 1 },
        },
        overlays: [
            {
                colors: ['rgba(108,88,230,0.016)', 'transparent'] as const,
                start: { x: 0.5, y: 0.5 },
                end: { x: 1, y: 1 },
            }
        ]
    }
}

export const colors = {
    primary: {
        100: palette.brand[100],
        200: palette.brand[200],
        300: palette.brand[300],
        400: palette.brand[400],
        500: palette.brand[500],
        600: palette.brand[600],
        700: palette.brand[700],
        800: palette.brand[800],
        900: palette.brand[900],
    },
    error: {
        100: palette.red[100],
        200: palette.red[200],
        300: palette.red[300],
        400: palette.red[400],
        500: palette.red[500],
        600: palette.red[600],
        700: palette.red[700],
        800: palette.red[800],
        900: palette.red[900]
    },
    success: {
        100: palette.green[100],
        200: palette.green[200],
        300: palette.green[300],
        400: palette.green[400],
        500: palette.green[500],
        600: palette.green[600],
        700: palette.green[700],
        800: palette.green[800],
        900: palette.green[900],
    },
    neutral: {
        white: palette.white,
        100: palette.gray[100],
        200: palette.gray[200],
        300: palette.gray[300],
        400: palette.gray[400],
        500: palette.gray[500],
        600: palette.gray[600],
        700: palette.gray[700],
        black: palette.black
    },
    warning: {
        100: palette.orange[100],
        200: palette.orange[200],
        300: palette.orange[300],
        400: palette.orange[400],
        500: palette.orange[500],
        600: palette.orange[600],
        700: palette.orange[700],
        800: palette.orange[800],
        900: palette.orange[900],
    },
    information: {
        100: palette.blue[100],
        200: palette.blue[200],
        300: palette.blue[300],
        400: palette.blue[400],
        500: palette.blue[500],
        600: palette.blue[600],
        700: palette.blue[700],
        800: palette.blue[800],
        900: palette.blue[900],
    },
    tertiary: {
        100: palette.tertiary[100],
        200: palette.tertiary[200],
        300: palette.tertiary[300],
        400: palette.tertiary[400],
        500: palette.tertiary[500],
        600: palette.tertiary[600],
        700: palette.tertiary[700],
        800: palette.tertiary[800],
        900: palette.tertiary[900],
    },
    offSurfaceGradients
}
