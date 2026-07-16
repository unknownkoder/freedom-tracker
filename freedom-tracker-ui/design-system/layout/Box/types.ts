import { ViewProps } from 'react-native';
import {Theme} from '../../theme/types';

type Spacing = keyof Theme["spacing"];

type Color = "offSurfaceBackgroundLight" | "offSurfaceBackgroundDark" | keyof Theme["colors"]["surface"];

export interface BoxProps extends ViewProps {
    /* Padding values */
    padding?: Spacing;
    paddingHorizontal?: Spacing;
    paddingVertical?: Spacing;
    /* Margin values */
    margin?: Spacing;
    /* Colors Values */
    backgroundColor?: Color;
    /*Alignment Values*/
    flex?: number;
    align?: "flex-start" | "center" | "flex-end" | "stretch";
    justify?: "flex-start" | "center" | "flex-end" | "space-between" | "space-around";
    row?: boolean;
}
