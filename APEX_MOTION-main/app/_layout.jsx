import { Stack } from "expo-router";
if (typeof global.setImmediate === "undefined") {
  global.setImmediate = (fn, ...args) => setTimeout(fn, 0, ...args);
}


// export default function RootLayout() {
//   return (
//     <Stack>
//       <Stack.Screen name="index" options={{ headerShown: false }} />
//       <Stack.Screen name="signup" options={{ title: "Sign Up" }} />
//       <Stack.Screen name="login" options={{ title: "Login" }} />
//     </Stack>
//   );
// }
