import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { Drawer } from "expo-router/drawer";
import { Alert, Image, Pressable, Text, View } from "react-native";

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View style={{ padding: 20, alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#ccc" }}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=12" }}
          style={{ width: 80, height: 80, borderRadius: 40 }}
        />
        <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 10 }}>
          Тимур Капер
        </Text>
      </View>

      <View style={{ flex: 1, marginTop: 10 }}>
        <DrawerItemList {...props} />
      </View>

      <View style={{ padding: 20, borderTopWidth: 1, borderTopColor: "#ccc" }}>
        <Pressable
          onPress={() => Alert.alert("Вихід", "Logout натиснуто")}
          style={{
            backgroundColor: "#ff4d4d",
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>Вийти</Text>
        </Pressable>
      </View>
    </DrawerContentScrollView>
  );
}

export default function Layout() {
  return (
    <Drawer drawerContent={(props) => <CustomDrawerContent {...props} />}>
      <Drawer.Screen name="(tabs)" options={{ title: "Головна" }} />
      <Drawer.Screen name="profile" options={{ title: "Профіль" }} />
      <Drawer.Screen name="users" options={{ title: "Список користувачів" }} />
      
      <Drawer.Screen 
        name="user" 
        options={{ 
          title: "Профіль детально",
          drawerItemStyle: { display: "none" } 
        }} 
      />
      <Drawer.Screen 
        name="details" 
        options={{ 
          title: "Деталі",
          drawerItemStyle: { display: "none" } 
        }} 
      />
    </Drawer>
  );
}