import { StyleSheet } from "react-native";
import {
  COLOR_RED_300,
  COLOR_RED_400,
  COLOR_RED_50,
  COLOR_RED_500,
  COLOR_SKY_500,
  COLOR_SLATE_300,
  COLOR_SLATE_400,
  COLOR_SLATE_500,
  COLOR_SLATE_900,
  COLOR_WHITE,
} from "../../Resources/colors";

export const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: COLOR_SLATE_500,
    marginBottom: 6,
  },
  labelTop: {
    marginTop: 20,
  },
  required: {
    color: COLOR_RED_500,
  },
  input: {
    borderWidth: 1,
    borderColor: COLOR_SLATE_300,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: COLOR_SLATE_900,
    backgroundColor: COLOR_WHITE,
  },
  inputError: {
    borderColor: COLOR_RED_400,
  },
  errorText: {
    color: COLOR_RED_500,
    fontSize: 12,
    marginTop: 4,
  },
  roleRow: {
    flexDirection: "row",
    gap: 12,
  },
  roleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLOR_SLATE_300,
    alignItems: "center",
    backgroundColor: COLOR_WHITE,
  },
  roleBtnActive: {
    backgroundColor: COLOR_SKY_500,
    borderColor: COLOR_SKY_500,
  },
  roleBtnText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLOR_SLATE_500,
  },
  roleBtnTextActive: {
    color: COLOR_WHITE,
  },
  dateButton: {
    justifyContent: "center",
  },
  dateText: {
    color: COLOR_SLATE_900,
    fontSize: 15,
  },
  datePlaceholder: {
    color: COLOR_SLATE_400,
    fontSize: 15,
  },
  submitBtn: {
    marginTop: 28,
    backgroundColor: COLOR_SKY_500,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: COLOR_SKY_500,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  submitBtnDisabled: {
    opacity: 0.45,
    shadowOpacity: 0,
    elevation: 0,
  },
  submitText: {
    color: COLOR_WHITE,
    fontSize: 16,
    fontWeight: "600",
  },
  removeBtn: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLOR_RED_300,
    backgroundColor: COLOR_RED_50,
  },
  removeText: {
    color: COLOR_RED_500,
    fontSize: 16,
    fontWeight: "500",
  },
});
