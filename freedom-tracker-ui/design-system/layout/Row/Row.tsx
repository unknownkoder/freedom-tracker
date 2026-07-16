import React from 'react';
import { useTheme } from '@/design-system/theme/useTheme';
import { Box } from '../Box/Box';
import { RowProps } from './types';

export const Row: React.FC<RowProps> = ({
    children,
    spacing,
    ...boxProps
}) => {

    const { theme } = useTheme();

    const items = React.Children.toArray(children);

    return (
        <Box
            row
            style={
                {
                    rowGap: spacing ? theme.spacing[spacing] : undefined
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
