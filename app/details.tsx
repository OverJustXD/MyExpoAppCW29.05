import { View, Text, Button } from "react-native";
import { useNavigation } from "expo-router";
import { DrawerNavigationProp } from "@react-navigation/drawer";

export default function Details() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", gap: 15 }}>
      <Text style={{ fontSize: 22 }}>Екран Деталей</Text>
      
      <Button 
        title="Відкрити меню звідси" 
        onPress={() => navigation.openDrawer()} 
      />
    </View>
  );
}