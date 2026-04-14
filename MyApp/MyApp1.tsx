import React from 'react'
import { ScrollView, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ReactNative } from './components/ReactNative'
import StylingCards from './components/StylingCards'

export function MyApp() {
  return (
    <SafeAreaView>
      <ScrollView>
        <StylingCards/>
        <ReactNative/>
      </ScrollView>
    </SafeAreaView>
    
    )
  }

export default MyApp
