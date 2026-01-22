// src/screens/HomeScreen.tsx
import React from 'react'
import { View, Text, StyleSheet, Platform, Button, StatusBar, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StackNavigationProp } from '@react-navigation/stack'

type RootStackParamList = {
  Home: undefined
  About: undefined
  Notes: undefined
}

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>

type Props = {
  navigation: HomeScreenNavigationProp
}

const HomeScreen = ({ navigation }: Props) => {
  const [text, onChangeText] = React.useState('Любой текст херр')

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.title}>Добро пожаловать!333gggnbmvbmnb3!</Text>
        <Text style={styles.subtitle}>Это главная страница</Text>

        <TextInput style={styles.input} onChangeText={onChangeText} value={text} />

        <View style={styles.test}>
          <Button title="Перейти на About" onPress={() => navigation.navigate('About')} color="green" />
        </View>

        <View style={styles.test}>
          <Button title="Перейти на Notes" onPress={() => navigation.navigate('Notes')} color="#007AFF" />
        </View>

        <Text style={styles.info}>
          Здесь может быть ваш контент: список товаров, новости, или любая другая информация.
        </Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  test: {
    ...Platform.select({
      ios: {
        padding: 10,
        backgroundColor: '#090', // Учет статус бара iOS
      },
      android: {
        padding: 10,
        backgroundColor: '#030',
        borderColor: 'red',
      },
      web: {
        padding: 10,
        backgroundColor: '#843',
      },
    }),
  },
  buttonf: {
    // Базовые стили
    padding: 10,
    borderRadius: 1,

    // Разные цвета для разных платформ
    // backgroundColor: Platform.select({
    //   ios: '#007AFF', // iOS синий
    //   android: '#6200EE', // Material Design фиолетовый
    //   web: '#1DA1F2', // Веб синий
    // }),

    // Разные тени
    ...Platform.select({
      ios: {
        backgroundColor: 'red',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
      },
      android: {
        backgroundColor: 'green',
        elevation: 4,
      },
      web: {
        backgroundColor: 'pink',
        boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
      },
    }),
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    marginVertical: 20,
    paddingHorizontal: 60,
  },
  info: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 30,
    paddingHorizontal: 20,
  },
})

export default HomeScreen
