import { MaterialIcons } from "@react-native-vector-icons/material-icons";
import { Tabs } from "expo-router";


const DashboardLayout = () => {
    return (
        <Tabs screenOptions={{ headerShown: false }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color, size, focused }) => (
                        <MaterialIcons 
                            name={focused ? "other-houses" : "home"}
                            size={size}
                            color={focused ? color : "#1E6B2E"}
                        />
                    )
                }}
            />

            <Tabs.Screen 
                name="explore"
                options={{
                    title: "Explore",
                    tabBarIcon: ({ color, size, focused }) => (
                        <MaterialIcons 
                            name={focused ? "travel-explore" : "explore"}
                            size={size}
                            color={focused ? color : "#1E6B2E"}
                        />
                    )
                }}
            />

            <Tabs.Screen 
                name="profile"
                options={{
                    title: "Profile",
                    tabBarIcon: ({ color, size, focused }) => (
                        <MaterialIcons 
                            name={focused ? "face-retouching-natural" : "face"}
                            size={size}
                            color={focused ? color : "#1E6B2E"}
                        />
                    )
                }}
            />

        </Tabs>
    );
}



export default DashboardLayout;