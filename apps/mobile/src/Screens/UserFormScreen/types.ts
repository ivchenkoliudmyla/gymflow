import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { type RouteProp } from "@react-navigation/native";

export type NavRoute = RouteProp<RootStackParamList, "UserForm">;
export type Nav = NativeStackNavigationProp<RootStackParamList, "UserForm">;
