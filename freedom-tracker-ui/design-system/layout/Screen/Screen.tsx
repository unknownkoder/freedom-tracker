import { useTheme } from "@/design-system/theme/useTheme"
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context";
import { ScreenProps } from "./types";
import { BackgroundGradient } from "../BackgroundGradient/BackgroundGradient";

export const Screen = ({
    children,
    scrollable = true,
    padded = true
}: ScreenProps) => {

    const { theme } = useTheme();

    const content = (
        <View
            style={{
                flex: 1,
                paddingHorizontal: padded ? theme.spacing[300] : 0//12px
            }}
        >
            {children}
        </View>
    )

    return (
        <BackgroundGradient variant={'background'}>
            <SafeAreaView style={{ flex: 1 }}>
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={Platform.OS === 'ios' ? "padding" : undefined}
                >
                    {scrollable ? (
                        <ScrollView
                            contentContainerStyle={{ flexGrow: 1 }}
                            keyboardShouldPersistTaps="handled"
                        >
                            {content}
                        </ScrollView>
                    )
                        :
                        (
                            content
                        )
                    }
                </KeyboardAvoidingView>
            </SafeAreaView>
        </BackgroundGradient>
    )

} 
