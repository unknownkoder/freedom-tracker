import { TextProps as RNTextProps } from "react-native";
import { useTheme } from "@/design-system/theme/useTheme";

export type TextColor = keyof ReturnType<typeof useTheme>["theme"]["colors"]["text"];
export type TextVariant = keyof ReturnType<typeof useTheme>["theme"]["typography"];

export interface TextProps extends RNTextProps {
    variant?: TextVariant;
    color?: TextColor;
    align?: 'left' | 'center' | 'right';
}
