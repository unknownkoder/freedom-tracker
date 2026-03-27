import React from 'react';
import { Box } from '../Box/Box';
import { StackProps } from './types';
import { useTheme } from '@/design-system/theme/useTheme';

export const Stack:React.FC<StackProps> = ({
    children,
    spacing,
    ...boxProps
}) => {
    const {theme} = useTheme();

    const items = React.Children.toArray(children);

    return(
        <Box
            style={
                {
                    columnGap: spacing ? theme.spacing[spacing] : undefined
                }
            }
            {...boxProps}
        >
            {items.map((child, index) => {
                return (
                    <Box key={index}>
                        {child}
                    </Box>
                )
            })}
        </Box>
    )
}
