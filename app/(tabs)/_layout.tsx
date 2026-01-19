import {Tabs} from 'expo-router';
import {Ionicons} from '@expo/vector-icons';
import "../global.css";
export default function TabLayout(){
    return(
        <Tabs
            screenOptions = {{
                tabBarActiveBackgroundColor: "#00B5E2",
                headerStyle: {
                    backgroundColor: "#00B5E2"
                },
                headerTintColor: "#ffffff",
                tabBarStyle: {
                    backgroundColor: '#25292e'
                }

            }}>

            
            <Tabs.Screen 
                name = "Index"
                options = {{
                    title: "Index",
                    tabBarIcon: ({color,focused}) => (
                        <Ionicons name = {focused? "cloud": "cloud-outline"} size = {32} color = {color}></Ionicons>
                    )
                }} 
                />
            <Tabs.Screen
                name = "Search"
                options = {{
                    title: "Search",
                    tabBarIcon: ({color,focused}) => (
                        <Ionicons name = "search"></Ionicons>
                    )
                }}
            
            >



            </Tabs.Screen>
        </Tabs>
    )
}