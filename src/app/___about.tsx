// // app/about.tsx
// import { View, Text, StyleSheet, Button, ScrollView } from 'react-native'
// import { SafeAreaView } from 'react-native-safe-area-context'
// import { router } from 'expo-router'

// export default function AboutScreen() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={styles.scrollContent}>
//         <View style={styles.content}>
//           <Text style={styles.title}>О нашем приложении</Text>

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Наша миссия</Text>
//             <Text style={styles.sectionText}>
//               Мы создаем удобные и современные мобильные приложения, которые делают жизнь пользователей проще и
//               интереснее.
//             </Text>
//           </View>

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Контакты</Text>
//             <Text style={styles.sectionText}>
//               Email: info@example.com{'\n'}
//               Телефон: +7 (999) 123-45-67{'\n'}
//               Адрес: г. Москва, ул. Примерная, д. 1
//             </Text>
//           </View>

//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Версия приложения</Text>
//             <Text style={styles.sectionText}>1.0.0</Text>
//           </View>

//           <View style={styles.buttonContainer}>
//             <Button title="Назад на главную" onPress={() => router.back()} color="#FF3B30" />
//           </View>

//           {/* Альтернативные способы навигации */}
//           <View style={styles.navButtons}>
//             <Button title="На главную (push)" onPress={() => router.push('/')} color="#007AFF" />
//             <Button title="На главную (replace)" onPress={() => router.replace('/')} color="#34C759" />
//           </View>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   )
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFFFFF',
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   content: {
//     padding: 20,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: 'bold',
//     color: '#333',
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   section: {
//     marginBottom: 25,
//     backgroundColor: '#F8F8F8',
//     padding: 15,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#E0E0E0',
//   },
//   sectionTitle: {
//     fontSize: 20,
//     fontWeight: '600',
//     color: '#007AFF',
//     marginBottom: 10,
//   },
//   sectionText: {
//     fontSize: 16,
//     color: '#444',
//     lineHeight: 22,
//   },
//   buttonContainer: {
//     marginTop: 30,
//     paddingHorizontal: 60,
//   },
//   navButtons: {
//     marginTop: 20,
//     gap: 10,
//   },
// })
