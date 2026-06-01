import { useRouter } from "expo-router";
import { FlatList, Pressable, Text, View } from "react-native";

const usersList = ["Андрій", "Марія", "Олег"];

export default function Users() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={usersList}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/user",
                params: { name: item },
              })
            }
            style={{
              padding: 15,
              marginBottom: 10,
              backgroundColor: "#eee",
              borderRadius: 10,
            }}
          >
            <Text style={{ fontSize: 16 }}>{item}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}