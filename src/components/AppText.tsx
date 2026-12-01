import { StyleSheet, Text, TextProps } from "react-native";

// One shared type scale for the whole app, so every screen looks consistent.
// Uses StyleSheet (like AppHeader), so it needs no Tailwind config changes.
// Line heights are generous because Sinhala and Tamil letters are taller.
export type TextVariant =
  | "display" // big name / hero text
  | "heading" // section titles
  | "banner" // text on dark promo cards
  | "cardTitle" // names inside cards
  | "eyebrow" // small line above a title (greeting)
  | "body" // normal paragraphs
  | "caption" // secondary info
  | "label" // short labels under icons
  | "price" // prices
  | "link" // "See all" style links
  | "button"; // text on lime buttons

const styles = StyleSheet.create({
  display: { fontSize: 30, lineHeight: 40, fontWeight: "800", color: "#1E6B2E" },
  heading: { fontSize: 18, lineHeight: 28, fontWeight: "700", color: "#202820" },
  banner: { fontSize: 20, lineHeight: 30, fontWeight: "800", color: "#FFFFFF" },
  cardTitle: { fontSize: 15, lineHeight: 24, fontWeight: "700", color: "#202820" },
  eyebrow: { fontSize: 14, lineHeight: 22, fontWeight: "500", color: "#55605A" },
  body: { fontSize: 14, lineHeight: 22, fontWeight: "400", color: "#202820" },
  caption: { fontSize: 12, lineHeight: 20, fontWeight: "500", color: "#55605A" },
  label: {
    fontSize: 12,
    lineHeight: 20,
    fontWeight: "600",
    color: "#202820",
    textAlign: "center",
  },
  price: { fontSize: 14, lineHeight: 22, fontWeight: "800", color: "#1E6B2E" },
  link: { fontSize: 13, lineHeight: 20, fontWeight: "700", color: "#1E6B2E" },
  button: { fontSize: 13, lineHeight: 20, fontWeight: "800", color: "#0A2414" },
});

type Props = TextProps & { variant?: TextVariant };

const AppText = ({ variant = "body", style, ...props }: Props) => (
  <Text {...props} style={[styles[variant], style]} />
);

export default AppText;