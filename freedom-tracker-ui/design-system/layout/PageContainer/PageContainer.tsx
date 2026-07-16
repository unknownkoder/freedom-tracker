import { useTheme } from '@/design-system/theme/useTheme';
import React from 'react';
import { View } from 'react-native';
import { PageContainerProps } from './types';

export const PageContainer = ({children}:PageContainerProps) => {

    const {theme} = useTheme();

    return (
        <View
            style={{
                flex: 1,
                padding: theme.spacing[300] /*12px*/
            }}>
                {children}
            </View>
    )

}
