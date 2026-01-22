// // app/index.tsx
// import { View, Text, StyleSheet, Button } from 'react-native'
// import { Link, router } from 'expo-router'

// export default function HomeScreen() {
//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>Добро пожаловать!</Text>
//       <Text style={styles.subtitle}>Это главный экран приложения</Text>

//       {/* Навигация с помощью Link (рекомендуется) */}
//       <Link href="/about" style={styles.link}>
//         О приложении (Link)
//       </Link>

//       {/* Навигация с помощью router */}
//       <Button title="О приложении (Button)" onPress={() => router.push('/about')} color="#007AFF" />

//       {/* Пример навигации с параметрами */}
//       <Button
//         title="Детали с параметрами"
//         onPress={() =>
//           router.push({
//             pathname: '/details',
//             params: { id: '123', title: 'Пример' },
//           })
//         }
//         color="#5856D6"
//       />

//       {/* Пример нескольких ссылок */}
//       <View style={styles.linksContainer}>
//         <Text style={styles.linksTitle}>Быстрые ссылки:</Text>
//         <Link href="/about" style={styles.smallLink}>
//           📱 О приложении
//         </Link>
//         <Link href="/profile" style={styles.smallLink}>
//           👤 Профиль
//         </Link>
//         <Link href="/settings" style={styles.smallLink}>
//           ⚙️ Настройки
//         </Link>
//       </View>
//     </View>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 10,
//     color: '#333',
//   },
//   subtitle: {
//     fontSize: 16,
//     color: '#666',
//     marginBottom: 30,
//     textAlign: 'center',
//   },
//   link: {
//     marginVertical: 10,
//     padding: 15,
//     backgroundColor: '#007AFF',
//     color: 'white',
//     borderRadius: 8,
//     textAlign: 'center',
//     width: '80%',
//     fontSize: 16,
//     fontWeight: '500',
//   },
//   linksContainer: {
//     marginTop: 30,
//     width: '100%',
//     alignItems: 'center',
//   },
//   linksTitle: {
//     fontSize: 18,
//     fontWeight: '600',
//     marginBottom: 15,
//     color: '#333',
//   },
//   smallLink: {
//     padding: 12,
//     backgroundColor: '#F2F2F7',
//     borderRadius: 8,
//     marginVertical: 5,
//     width: '80%',
//     textAlign: 'center',
//     color: '#007AFF',
//     fontSize: 15,
//   },
// })
