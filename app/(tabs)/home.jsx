import React from 'react'
import { ImageBackground, StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import images from '../../constants/images'

export default function home() {
  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ImageBackground
        source={images.identifier}
        contentFit='cover'
        style={{ flex: 1, position: 'relative', backgroundColor: "#f0f0f0" ,}}>

        </ImageBackground>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})