import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AppNavigator from './src/app/navigation/AppNavigator'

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
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  )
}

export default App
