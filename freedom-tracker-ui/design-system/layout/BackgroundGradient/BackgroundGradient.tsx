import { useTheme } from '@/design-system/theme/useTheme';
import React, { useMemo } from 'react';
import {View, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';

type Variant = 'background' | 'surface';
type Tone = 'light' | 'dark';

interface BackgroundGradientProps {
    style?: StyleProp<ViewStyle>;
    variant: Variant;
    tone?: Tone;
    children?: React.ReactNode;
}

export const BackgroundGradient: React.FC<BackgroundGradientProps> = ({
    style,
    variant = 'background',
    tone,
    children
}) => {

    const { theme } = useTheme(); 

    const gradient = useMemo(() => {
        if(tone && variant === 'surface'){
            return tone === 'light' ?
                theme.colors.offSurfaceBackgroundLight
                :
                theme.colors.offSurfaceBackgroundDark
        } else {
            return theme.colors.background;
        }
    }, [theme])

    return (
        <View style={[styles.container, style]}>
            <LinearGradient
                colors={gradient.base.colors}
                locations={gradient.base.locations}
                start={gradient.base.start}
                end={gradient.base.end}
                style={StyleSheet.absoluteFill}
            />
            {gradient.overlays.map((g, index) => (
                <LinearGradient
                    key={index}
                    {...g}
                    style={[StyleSheet.absoluteFill, {zIndex: 1}]}
                />
            ))}
            <View style={styles.content}>
            {children}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        position: 'relative',
        overflow: 'hidden'
    },
    content: {
        flex: 1,
        zIndex: 3,
        elevation: 3
    }
})
