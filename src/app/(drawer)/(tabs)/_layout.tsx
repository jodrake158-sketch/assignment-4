import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
	return (
		<Tabs
			screenOptions={{
				tabBarActiveTintColor: "#3B82F6",
				headerShown: true,
			}}
		>
			<Tabs.Screen
				name="index"
				options={{
					title: "Pokédex",
					headerShown: false,
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="list" size={size} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="about"
				options={{
					title: "About",
					tabBarIcon: ({ color, size }) => (
						<Ionicons name="information-circle" size={size} color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
