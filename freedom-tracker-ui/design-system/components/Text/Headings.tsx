import React from 'react';
import {Text} from './Text';
import { TextProps } from './types';

export const H1:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h1"
        color="headings"
        {...props}
    />
)

export const H2:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h2"
        color="headings"
        {...props}
    />
)

export const H3:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h3"
        color="headings"
        {...props}
    />
)

export const H4:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h4"
        color="headings"
        {...props}
    />
)

export const H5:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h5"
        color="headings"
        {...props}
    />
)

export const H6:React.FC<TextProps> = (props:TextProps) => (
    <Text 
        variant="h6"
        color="headings"
        {...props}
    />
)
