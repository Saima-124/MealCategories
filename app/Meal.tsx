import { useEffect, useState } from "react";
import { FlatList, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

export default function Meal() {
  const { name } = useLocalSearchParams();
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;

    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
      .then(r => r.json())
      .then(j => {
        setData(j.meals || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [name]);

  if (loading) return <Text>Loading...</Text>;
  if (!data.length) return <Text>No meals found</Text>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/MealDetails",
                params: { id: item.idMeal }
              })
            }
          >
            <Image
              source={{ uri: item.strMealThumb }}
              style={{ height: 250 }}
            />
            <Text style={{ padding: 10 }}>
              {item.strMeal}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}