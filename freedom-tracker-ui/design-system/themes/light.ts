import { TextStyle } from 'react-native';
import { Theme } from '../theme/types';
import {colors, spacing, radius, typography} from '../tokens';

export const lightTheme: Theme = {
    colors: {
        background: {
            base: {
                colors: ['#FFFFFF', '#F0F5FF', '#FFFFFF'] as const,
                locations: [0, 0.5048, 1] as const,
                start: { x: 0.5, y: 0 },
                end: { x: .5, y: 1 }
            },
            overlays: [
                {
                    colors: ['rgba(210,235,255,0.15)', 'transparent'] as const,
                    start: { x: 0, y: 0 },
                    end: { x: 0.7, y: 0.7 },
                },
                {
                    colors: ['rgba(180,210,255,0.1)', 'transparent'] as const,
                    start: { x: 1, y: 1 },
                    end: { x: 0.3, y: 0.3 }
                }
            ]
        },
        offSurfaceBackgroundLight: colors.offSurfaceGradients.light, 
        offSurfaceBackgroundDark: colors.offSurfaceGradients.dark,
        text: {
            headings: colors.neutral.black,
            body: colors.neutral[700],
            placeholder: colors.neutral[600],
            action: colors.primary[800],
            actionHover: colors.primary[700],
            disabled: colors.neutral[300],
            information: colors.information[800],
            warning: colors.warning[800],
            success: colors.success[800],
            error: colors.error[800],
            onAction: colors.neutral[100]
        },
        icons: {
            default: colors.neutral[700],
            action: colors.primary[700],
            actionHover: colors.primary[600],
            disabled: colors.neutral[300],
            information: colors.information[800],
            warning: colors.warning[800],
            success: colors.success[800],
            error: colors.error[800],
            onAction: colors.neutral[100]
        },
        surface: {
            page: colors.primary[200],
            default: colors.neutral[100],
            disabled: colors.neutral[500],
            action: colors.primary[500],
            actionHover: colors.primary[600],
            actionHoverLight: colors.primary[300],
            success: colors.success[200],
            warning: colors.warning[200],
            information: colors.information[200],
            error: colors.error[200]
        },
        border: {
            default: colors.primary[200],
            success: colors.success[100],
            information: colors.information[100],
            warning: colors.warning[100],
            error: colors.error[100],
            action: colors.primary[500],
            actionHover: colors.primary[600],
            focus: colors.primary[500],
            disabled: colors.neutral[300]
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
