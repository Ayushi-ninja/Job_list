import { Pressable, Text, StyleSheet } from "react-native";

type FilterChipProps = {
  title: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  title,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        selected && styles.selectedChip,
      ]}
    >
      <Text
        style={[
          styles.text,
          selected && styles.selectedText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    backgroundColor: "#FFFFFF",
    marginRight: 10,
  },

  selectedChip: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },

  text: {
    color: "#374151",
    fontWeight: "600",
  },

  selectedText: {
    color: "#FFFFFF",
  },
});