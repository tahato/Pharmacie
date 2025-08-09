import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'
import images from '../constants/images'
import { router } from 'expo-router'

export default function MdtCard() {
  return (
    <TouchableOpacity className='flex-row p-2 m-2 rounded-2xl bg-white justify-between' onPress={()=> router.push('../Mdt')}>
     <View className='flex-row gap-4'>
        <Image source={images.mainLogo} className='h-20 w-20'/>
     <View >
        <Text className='mb-2 text-xl font-bold'>name</Text>
        <Text className='text-16'>price</Text>
     </View>
     </View>
     <View className='flex-row items-center'>
        <Text className='text-16'>quantity</Text>
       <MaterialIcons name='keyboard-arrow-right' size={20} color={'gray'}/>
     </View>
    </TouchableOpacity>
  )
}
