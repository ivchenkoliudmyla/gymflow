import { StyleSheet } from "react-native";
import {
  COLOR_SKY_100,
  COLOR_SKY_500,
  COLOR_SLATE_200,
  COLOR_SLATE_300,
  COLOR_SLATE_400,
  COLOR_SLATE_900,
  COLOR_WHITE,
} from "../../Resources/colors";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLOR_SKY_100,
  },
  list: {
    padding: 16,
    paddingBottom: 80,
  },
  searchInput: {
    borderWidth: 1,
    borderColor: COLOR_SLATE_200,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: COLOR_SLATE_900,
    backgroundColor: COLOR_WHITE,
    marginBottom: 12,
  },
  searchPlaceholder: {
    color: COLOR_SLATE_300,
  },
  subtitle: {
    fontSize: 13,
    color: COLOR_SLATE_400,
    marginBottom: 12,
  },
  empty: {
    alignItems: "center",
    paddingVertical: 60,
  },
  emptyText: {
    color: COLOR_SLATE_400,
    fontSize: 16,
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLOR_SKY_500,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLOR_SKY_500,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  fabText: {
    color: COLOR_WHITE,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: "300",
  },
});

export const cardStyles = StyleSheet.create({
  card: {
    backgroundColor: COLOR_WHITE,
    borderRadius: 14,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    gap: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLOR_SKY_500,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: COLOR_WHITE,
    fontSize: 18,
    fontWeight: "700",
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: COLOR_SLATE_900,
  },
  dob: {
    fontSize: 13,
    color: COLOR_SLATE_400,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
