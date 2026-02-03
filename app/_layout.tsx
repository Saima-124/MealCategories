import { Stack } from "expo-router";

export default function Layout() {
  return(
    <Stack>
      <Stack.Screen name="Category" options={{title:"Categories"}}/>
      <Stack.Screen name="Meal" options={{title:"Meals"}}/>
      <Stack.Screen name="MealDetails" options={{title:"Details"}}/>
    </Stack>

  );
  
}
