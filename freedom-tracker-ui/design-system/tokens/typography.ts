export const fonts = {
    fontFamily: {
        hero: "Roboto",
        headings: "Inter",
        body: "Poppins"
    },
    fontWeight: {
        light: 300,
        regular: 400,
        semiBold: 600,
        bold: 700,
        black: 900
    }
}

export const typography = {
    heading: {
        1: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.black,
            size: 48,
            lineHeight: 56
        },
        2: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.black,
            size: 40,
            lineHeight: 48
        },
        3: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.bold,
            size: 32,
            lineHeight: 40   
        },
        4: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.bold,
            size: 28,
            lineHeight: 32
        },
        5: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.semiBold,
            size: 24,
            lineHeight: 28   
        },
        6: {
            family: fonts.fontFamily.headings,
            weight: fonts.fontWeight.semiBold,
            size: 20,
            lineHeight: 24
        }
    },
    body: {
        xSmall: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 12,
            lineHeight: 16
        },
        xSmallLink: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 12,
            lineHeight: 16,
            textDecoration: "underline"
        },
        xSmallSB: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.semiBold,
            size: 12,
            lineHeight: 16,
        },
        small: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 14,
            lineHeight: 16,
        },
        smallLink: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 14,
            lineHeight: 16,
            textDecoration: "underline"
        },
        smallSB: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.semiBold,
            size: 14,
            lineHeight: 16,
        },
        medium: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 16,
            lineHeight: 20,
        },
        mediumLink: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 16,
            lineHeight: 20,
            textDecoration: "underline"
        },
        mediumSB: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.semiBold,
            size: 16,
            lineHeight: 20,
        },
        large: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 20,
            lineHeight: 24,
        },
        largeLink: {
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.regular,
            size: 20,
            lineHeight: 24,
            textDecoration: "underline"
        },
        largeSB:{
            family: fonts.fontFamily.body,
            weight: fonts.fontWeight.semiBold,
            size: 20,
            lineHeight: 24,
        }
    }
} as const;
