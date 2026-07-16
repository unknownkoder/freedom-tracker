import React from 'react';
import { Text } from './Text';
import { TextProps } from './types';

export const P: React.FC<TextProps> = (props: TextProps) => (
    <Text
        variant={props.variant ? props.variant : "bodyMd"}
        color={props.color ? props.color : "body"}
        {...props}
    />
)

export const Link: React.FC<TextProps> = (props: TextProps) => (
    <Text
        variant={props.variant ? props.variant : "bodyMdLink"}
        color={props.color ? props.color : "body"}
        {...props}
    />
)
