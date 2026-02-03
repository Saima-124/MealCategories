import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Category() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(r => r.json())
      .then(j => setData(j.categories || []));
  }, []);

  if (!data.length) return <Text>Loading...</Text>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.idCategory}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/Meal",
                params: { name: item.strCategory }
              })
            }
          >
            <Image
              source={{ uri: item.strCategoryThumb }}
              style={{ height: 250 }}
            />
            <Text style={{ padding: 10 }}>
              {item.strCategory}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}