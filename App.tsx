import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppNavigator from './src/app/navigation/AppNavigator'

import { Provider } from 'react-redux'
import { store } from './src/app/store'
// import { LogBox } from 'react-native'

// LogBox.ignoreLogs([
//   'ReactNoCrashSoftException',
//   'Tried to access onWindowFocusChange while context is not ready',
//   'Unhandled SoftException',
//   'onWindowFocusChange',
// ])

const App = () => {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <NavigationContainer>
          <AppNavigator />
        </NavigationContainer>
      </Provider>
    </SafeAreaProvider>
  )
}

export default App
