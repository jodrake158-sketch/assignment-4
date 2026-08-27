import { Ionicons } from "@expo/vector-icons";
import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
	return (
		<Drawer
			screenOptions={{
				headerShown: true,
				drawerActiveTintColor: "#3B82F6",
			}}
		>
			<Drawer.Screen
				name="(tabs)"
				options={{
					drawerLabel: "Home",
					// headerShown: false,
					title: "Pokemon",
					drawerIcon: ({ color, size }) => (
						<Ionicons name="home" size={size} color={color} />
					),
				}}
			/>
			<Drawer.Screen
				name="settings"
				options={{
					drawerLabel: "Settings",
					drawerIcon: ({ color, size }) => (
						<Ionicons name="settings" size={size} color={color} />
					),
				}}
			/>
			<Drawer.Screen
				name="help"
				options={{
					drawerLabel: "Help & Support",
					drawerIcon: ({ color, size }) => (
						<Ionicons name="help-circle" size={size} color={color} />
					),
				}}
			/>
			<Drawer.Screen
				name="logout"
				options={{
					drawerLabel: "Logout",
					drawerIcon: ({ color, size }) => (
						<Ionicons name="log-out" size={size} color={color} />
					),
				}}
			/>
		</Drawer>
	);
}
