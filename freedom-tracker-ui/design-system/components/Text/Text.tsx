import React from 'react';
import { Text as RNText } from 'react-native';
import { useTheme } from '@/design-system/theme/useTheme';
import { TextProps } from './types';


export const Text: React.FC<TextProps> = ({
    variant = "bodyMd",
    color = "body",
    align = "left",
    style,
    ...props
}) => {

    const { theme } = useTheme();

    const textStyles = theme.typography[variant];

    return (
        <RNText
            style={[
                {
                    color: theme.colors.text[color],
                },
                textStyles,
                style
            ]}
            {...props}
        >
        </RNText>
    )
}
