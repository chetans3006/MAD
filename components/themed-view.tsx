import { View, type ViewProps, StyleSheet } from "react-native";
import { useThemeColor } from "@/hooks/use-theme-color";

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
  variant?: "default" | "card" | "glass";
};

export function ThemedView({
  style,
  lightColor,
  darkColor,
  variant = "default",
  ...otherProps
}: ThemedViewProps) {
  const backgroundColor = useThemeColor(
    { light: lightColor, dark: darkColor },
    "background",
  );

  const variantStyle =
    variant === "card"
      ? styles.card
      : variant === "glass"
        ? styles.glass
        : null;

  return (
    <View style={[{ backgroundColor }, variantStyle, style]} {...otherProps} />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 18,
    borderRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  glass: {
    padding: 18,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.7)",
    elevation: 4,
  },
});
