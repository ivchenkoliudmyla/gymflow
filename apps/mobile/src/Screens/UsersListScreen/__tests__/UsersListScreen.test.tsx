import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import { UsersListScreen } from "../UsersListScreen";
import { useUsers } from "../../../Store/UsersContext";

const mockNavigate = jest.fn();

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({ navigate: mockNavigate }),
}));

jest.mock("../../../Store/UsersContext");
const mockUseUsers = jest.mocked(useUsers);

const SEED_USERS = [
  {
    id: "1",
    fullName: "Alice Johnson",
    role: "MEMBER" as const,
    createdAt: "",
  },
  { id: "2", fullName: "Bob Smith", role: "STAFF" as const, createdAt: "" },
];

describe("UsersListScreen", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    mockUseUsers.mockReturnValue({
      users: SEED_USERS,
      getUserById: jest.fn(),
      addUser: jest.fn(),
      updateUser: jest.fn(),
      removeUser: jest.fn(),
    });
  });

  it("renders all users", () => {
    render(<UsersListScreen />);
    expect(screen.getByText("Alice Johnson")).toBeTruthy();
    expect(screen.getByText("Bob Smith")).toBeTruthy();
  });

  it("shows total count in header", () => {
    render(<UsersListScreen />);
    expect(screen.getByText("2 users total")).toBeTruthy();
  });

  it("filters users by search query", () => {
    render(<UsersListScreen />);

    fireEvent.changeText(
      screen.getByPlaceholderText("Search by name..."),
      "Alice",
    );

    expect(screen.getByText("Alice Johnson")).toBeTruthy();
    expect(screen.queryByText("Bob Smith")).toBeNull();
  });

  it("navigates to UserForm when FAB is pressed", () => {
    render(<UsersListScreen />);

    fireEvent.press(screen.getByText("+"));

    expect(mockNavigate).toHaveBeenCalledWith("UserForm", {});
  });
});
