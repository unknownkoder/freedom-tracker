import { ReactNode } from "react";
import { BoxProps } from "../Box/types";
import { Theme } from "@/design-system/theme/types";

type Spacing = keyof Theme['spacing'];

export interface StackProps extends BoxProps {
    children: ReactNode,
    spacing: Spacing
}
