// src/screens/HomeScreen.tsx
import React, { useEffect } from 'react'
import { ActivityIndicator, View, ScrollView, Text, StyleSheet, Button, StatusBar, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StackNavigationProp } from '@react-navigation/stack'

import { useAppDispatch, useAppSelector } from '../app/hooks'
import {} from '../features/note/noteSlice'

import { useNote } from '../features/note/noteHook'

type RootStackParamList = {
  Home: undefined
  About: undefined
  Notes: undefined
}

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Notes'>

type Props = {
  navigation: HomeScreenNavigationProp
}

const NotesScreen = ({ navigation }: Props) => {
  const {
    isLoading,
    isFetching,
    filter,
    data,

    reset,
    setFilter,
    fetch,
    insert,
  } = useNote()

  console.log('------------noteeeee-------------------')

  // const dispatch = useAppDispatch()

  const onFetch = () => {
    console.log('-----------onFetch--------------------')
    fetch()
  }

  const onInsert = () => {
    console.log('-----------onInsert--------------------')
    insert()
  }

  useEffect(() => {
    console.log('--------------------mounted onFetch-----------')
    onFetch()
    // if (filter.selectedAccounts.length > 0) {
  }, [])

  const onChangeTitle = (title: string) => {
    setFilter({ title })
  }

  const onChangeContent = (content: string) => {
    console.log('------------------content-------------', content)
    setFilter({ content })
    console.log('--------------------filetr.content-----------', filter.content)
  }

  const onReset = () => {
    reset()
  }

  // useEffect(() => {
  //   dispatch(fetchNotes())
  // }, [dispatch])

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>
        <Text style={styles.title}>Добро пожаловать!</Text>
        <Text style={styles.subtitle}>Это главная страница</Text>

        {/* // const [text, onChangeText] = React.useState('Новая заметка') */}
        {/* <TextInput style={styles.input} onChangeText={onChangeText} value={text} /> */}

        <TextInput style={styles.input} onChangeText={onChangeTitle} placeholder="title" value={filter.title} />
        <TextInput style={styles.input} onChangeText={onChangeContent} placeholder="content" value={filter.content} />
        <Button title="RESET" onPress={onReset} color="red" />

        <View>
          <Button title="Fetch Notes" onPress={onFetch} />
          <Button title="Insert Notes" onPress={onInsert} />
        </View>

        <View>
          <Text style={{ textAlign: 'center' }}>=========</Text>
        </View>

        {isFetching ? (
          <View>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text>Загружаем заметки...</Text>
          </View>
        ) : (
          <ScrollView style={{ minHeight: 300, height: 300 }}>
            {data.map((item, key) => {
              // <React.Fragment> или <></> / просто не создает view/div/dom элемент

              return (
                <View key={key}>
                  <Text>Title: {item.title}</Text>
                  <Text>Content: {item.content}</Text>
                  <Text style={{ textAlign: 'center' }}>------------------------</Text>
                </View>
              )
            })}
          </ScrollView>
        )}

        <View style={styles.buttonContainer}>
          <Button title="Перейти на About" onPress={() => navigation.navigate('About')} color="#007AFF" />
        </View>

        <View style={styles.buttonContainer}>
          <Button title="Назад на главную" onPress={() => navigation.goBack()} color="#FF3B30" />
        </View>

        <Text style={styles.info}>
          Здесь может быть ваш контент: список товаров, новости, или любая другая информация.
        </Text>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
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

export default NotesScreen
