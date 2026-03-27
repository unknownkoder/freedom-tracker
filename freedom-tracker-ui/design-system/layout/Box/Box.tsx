import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@/design-system/theme/useTheme';
import { BoxProps } from './types';
import { BackgroundGradient } from '../BackgroundGradient/BackgroundGradient';

export const Box: React.FC<BoxProps> = ({
    padding,
    paddingHorizontal,
    paddingVertical,
    margin,
    backgroundColor,
    flex,
    align,
    justify,
    row,
    style,
    ...props
}) => {

    const { theme } = useTheme();

    const renderOffSurface = backgroundColor?.includes("offSurface");
    const tone = backgroundColor === 'offSurfaceBackgroundLight' ?
        'light' : 'dark';

    const resolveBG = () => {
        if (
            !backgroundColor ||
            (backgroundColor && backgroundColor.includes("offSurface"))
        ) return undefined;

        const bgKey = backgroundColor as keyof ReturnType<typeof useTheme>['theme']['colors']['surface'];

        return theme.colors.surface[bgKey];
    }

    return (
        <View
            style={[
                {
                    flex,
                    flexDirection: row ? "row" : "column",
                    alignItems: align,
                    justifyContent: justify,
                    padding: padding ? theme.spacing[padding] : undefined,
                    paddingHorizontal: paddingHorizontal ?
                        theme.spacing[paddingHorizontal] :
                        undefined,
                    paddingVertical: paddingVertical ?
                        theme.spacing[paddingVertical] :
                        undefined,
                    margin: margin ? theme.spacing[margin] : undefined,
                    backgroundColor: resolveBG(),
                    overflow: renderOffSurface ? "hidden" : undefined
                },
                style
            ]}
            {...props}
        >
            {renderOffSurface &&
                <BackgroundGradient
                    variant="surface"
                    tone={tone}
                    style={StyleSheet.absoluteFill}
                />
            }
            {props.children}
        </View>
    )

}
