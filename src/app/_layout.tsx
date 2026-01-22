// import { Stack } from 'expo-router'
// import { SafeAreaProvider } from 'react-native-safe-area-context'

// export default function RootLayout() {
//   return (
//     <SafeAreaProvider>
//       <Stack />
//     </SafeAreaProvider>
//   )
// }

// import { Stack } from 'expo-router'
// import { SafeAreaProvider } from 'react-native-safe-area-context'
// import { StatusBar } from 'expo-status-bar'

// export default function RootLayout() {
//   console.log('------------EXPO ROUTER LOADED-------------------')

//   return (
//     <SafeAreaProvider>
//       {/* Просто используем Stack без дополнительных оберток */}
//       <Stack
//         screenOptions={{
//           headerShown: true,
//           headerStyle: {
//             backgroundColor: '#007AFF',
//           },
//           headerTintColor: '#fff',
//           headerTitleStyle: {
//             fontWeight: 'bold',
//           },
//           contentStyle: { backgroundColor: '#fff' },
//         }}
//       >
//         <Stack.Screen
//           name="index"
//           options={{
//             title: 'Главная',
//             headerShown: true,
//           }}
//         />

//         <Stack.Screen
//           name="about"
//           options={{
//             title: 'О приложении',
//             headerShown: true,
//           }}
//         />

//         <Stack.Screen
//           name="details"
//           options={{
//             title: 'Детали',
//             headerShown: true,
//           }}
//         />
//       </Stack>

//       <StatusBar style="light" />
//     </SafeAreaProvider>
//   )
// }
