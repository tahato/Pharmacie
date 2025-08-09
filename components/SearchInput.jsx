import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import React from 'react'

export default function SearchInput() {
  return (
    <View className='border-2 h-14 bg-white border-gray-400 rounded-2xl flex-1 flex-row justify-between items-center '>
        <TextInput className='flex-1  text-xl mx-2' />
        <TouchableOpacity>
        <EvilIcons name='search' size={30}/>
        </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({})