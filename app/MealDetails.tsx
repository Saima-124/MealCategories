import { useEffect, useState } from "react";
import { ScrollView, Text, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";

export default function Details() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(r => r.json())
      .then(j => {
        setMeal(j.meals?.[0] || null);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [id]);

  if (loading) return <Text>Loading...</Text>;
  if (!meal) return <Text>No meal details found</Text>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ScrollView>
        <Image
          source={{ uri: meal.strMealThumb }}
          style={{ height: 250 }}
        />
        <Text style={{ fontSize: 20, padding: 10 }}>
          {meal.strMeal}
        </Text>
        <Text style={{ padding: 10 }}>
          {meal.strInstructions}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}