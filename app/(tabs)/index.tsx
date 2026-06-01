import { DrawerNavigationProp } from "@react-navigation/drawer";
import { useNavigation, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.welcomeText}>Вітаємо у додатку!</Text>
        <Text style={styles.subtitleText}>Керуйте навігацією за допомогою кнопок нижче</Text>
      </View>

      <View style={styles.buttonContainer}>
        
        <Pressable 
          style={styles.drawerButton} 
          onPress={() => navigation.openDrawer()}
        >
          <Text style={styles.buttonText}>Відкрити бічне меню</Text>
        </Pressable>

        <Pressable 
          style={styles.detailsButton} 
          onPress={() => router.push("/details")}
        >
          <Text style={styles.buttonText}>Перейти до деталей</Text>
        </Pressable>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#212529",
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 14,
    color: "#6c757d",
    textAlign: "center",
  },
  buttonContainer: {
    width: "100%",
    gap: 16,
    maxWidth: 320, 
  },
  drawerButton: {
    backgroundColor: "#4a90e2",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#4a90e2",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3, 
  },
  detailsButton: {
    backgroundColor: "#28a745",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#28a745",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});