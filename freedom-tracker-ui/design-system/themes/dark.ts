
import { TextStyle } from 'react-native';
import { Theme } from '../theme/types';
import { colors, spacing, radius, typography } from '../tokens';

export const darkTheme: Theme = {
    colors: {
        background: {
            base: {
                colors: ['#0A0B23', '#0F1440', '#0A0B23'] as const,
                locations: [0, 0.5048, 1] as const,
                start: {
                    x: 0.5,
                    y: 0
                },
                end: {
                    x: .5,
                    y: 1
                }
            },
            overlays: [
                {
                    colors: ['rgba(42,91,178,0.15)', 'transparent'] as const,
                    start: { x: 0, y: 0 },
                    end: { x: 0.6, y: 0.6 }
                },
                {
                    colors: ['rgba(153,21,42,0.1)', 'transparent'] as const,
                    start: { x: 1, y: 1 },
                    end: { x: 0.4, y: 0.4 },
                }
            ]
        },
        offSurfaceBackgroundLight: colors.offSurfaceGradients.light,
        offSurfaceBackgroundDark: colors.offSurfaceGradients.dark,
        text: {
            headings: colors.neutral.white,
            body: colors.neutral[100],
            placeholder: colors.neutral[300],
            action: colors.primary[200],
            actionHover: colors.primary[300],
            disabled: colors.neutral[500],
            information: colors.information[200],
            warning: colors.warning[200],
            success: colors.success[200],
            error: colors.error[200],
            onAction: colors.neutral[700]
        },
        icons: {
            default: colors.neutral[100],
            action: colors.primary[300],
            actionHover: colors.primary[400],
            disabled: colors.neutral[500],
            information: colors.information[200],
            warning: colors.warning[200],
            success: colors.success[200],
            error: colors.error[200],
            onAction: colors.neutral[700]
        },
        surface: {
            page: colors.primary[800],
            default: colors.information[900],
            disabled: colors.neutral[300],
            action: colors.primary[500],
            actionHover: colors.primary[400],
            actionHoverLight: colors.tertiary[800],
            success: colors.success[800],
            warning: colors.warning[800],
            information: colors.information[800],
            error: colors.error[800]
        },
        border: {
            default: colors.tertiary[900],
            success: colors.success[900],
            information: colors.information[900],
            warning: colors.warning[900],
            error: colors.error[900],
            action: colors.primary[500],
            actionHover: colors.primary[400],
            focus: colors.primary[500],
            disabled: colors.neutral[200]
        }
    },
    spacing: {
        0: spacing[0],
        25: spacing[25],
        50: spacing[50],
        100: spacing[100],
        200: spacing[200],
        300: spacing[300],
        400: spacing[400],
        500: spacing[500],
        600: spacing[600],
        700: spacing[700],
        800: spacing[800],
        900: spacing[900]
    },
    radius: {
        none: radius.none,
        sm: radius.sm,
        md: radius.md,
        lg: radius.lg,
        xlg: radius.xlg,
        full: radius.full,
        round: radius.round
    },
    typography: {
        h1: {
            fontFamily: typography.heading[1].family,
            fontWeight: typography.heading[1].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[1].size,
            lineHeight: typography.heading[1].lineHeight,
        },
        h2: {
            fontFamily: typography.heading[2].family,
            fontWeight: typography.heading[2].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[2].size,
            lineHeight: typography.heading[2].lineHeight,
        },
        h3: {
            fontFamily: typography.heading[3].family,
            fontWeight: typography.heading[3].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[3].size,
            lineHeight: typography.heading[3].lineHeight,
        },
        h4: {
            fontFamily: typography.heading[4].family,
            fontWeight: typography.heading[4].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[4].size,
            lineHeight: typography.heading[4].lineHeight,
        },
        h5: {
            fontFamily: typography.heading[5].family,
            fontWeight: typography.heading[5].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[5].size,
            lineHeight: typography.heading[5].lineHeight,
        },
        h6: {
            fontFamily: typography.heading[6].family,
            fontWeight: typography.heading[6].weight as TextStyle['fontWeight'],
            fontSize: typography.heading[6].size,
            lineHeight: typography.heading[6].lineHeight,
        },
        bodyLg: {
            fontFamily: typography.body.large.family,
            fontWeight: typography.body.large.weight as TextStyle['fontWeight'],
            fontSize: typography.body.large.size,
            lineHeight: typography.body.large.lineHeight,
        },
        bodyLgLink: {
            fontFamily: typography.body.largeLink.family,
            fontWeight: typography.body.largeLink.weight as TextStyle['fontWeight'],
            fontSize: typography.body.largeLink.size,
            lineHeight: typography.body.largeLink.lineHeight,
            textDecorationLine: 'underline'
        },
        bodyMd: {
            fontFamily: typography.body.medium.family,
            fontWeight: typography.body.medium.weight as TextStyle['fontWeight'],
            fontSize: typography.body.medium.size,
            lineHeight: typography.body.medium.lineHeight,
        },
        bodyMdLink: {
            fontFamily: typography.body.mediumLink.family,
            fontWeight: typography.body.mediumLink.weight as TextStyle['fontWeight'],
            fontSize: typography.body.mediumLink.size,
            lineHeight: typography.body.mediumLink.lineHeight,
            textDecorationLine: 'underline'
        },
        bodySm: {
            fontFamily: typography.body.small.family,
            fontWeight: typography.body.small.weight as TextStyle['fontWeight'],
            fontSize: typography.body.small.size,
            lineHeight: typography.body.small.lineHeight,
        },
        bodySmLink: {
            fontFamily: typography.body.smallLink.family,
            fontWeight: typography.body.smallLink.weight as TextStyle['fontWeight'],
            fontSize: typography.body.smallLink.size,
            lineHeight: typography.body.smallLink.lineHeight,
            textDecorationLine: 'underline'
        },
        bodyxSm: {
            fontFamily: typography.body.xSmall.family,
            fontWeight: typography.body.xSmall.weight as TextStyle['fontWeight'],
            fontSize: typography.body.xSmall.size,
            lineHeight: typography.body.xSmall.lineHeight,
        },
        bodyxSmLink: {
            fontFamily: typography.body.xSmallLink.family,
            fontWeight: typography.body.xSmallLink.weight as TextStyle['fontWeight'],
            fontSize: typography.body.xSmallLink.size,
            lineHeight: typography.body.xSmallLink.lineHeight,
            textDecorationLine: 'underline'
        }
    }
}
