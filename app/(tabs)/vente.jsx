import { EvilIcons } from '@expo/vector-icons'
import { ImageBackground } from 'expo-image'
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import images from '../../constants/images'
import { useState } from 'react'

export default function vente() {
    const[visible,seVisible]=useState(false)
    const table = [1, 2, 3]
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
            <ImageBackground
                className='relative'
                source={images.identifier}
                contentFit='cover'
                style={{ flex: 1, position: 'relative', backgroundColor: "#f0f0f0", }}>
                <View className='mt-4 p-6 '>

                    <View className='border-2 h-14 bg-white border-gray-400 rounded-2xl  flex-row justify-between items-center '>
                        <TextInput className='flex-1  text-xl mx-2' />
                        <TouchableOpacity>
                            <EvilIcons name='search' size={30} />
                        </TouchableOpacity>
                    </View>
                    <View className=" mt-4 ">
                        <View className="flex-row w-full bg-blue-200 gap-1 p-2 items-center " >
                            <Text className="flex-1 border-r-2  border-gray-500">Produit</Text>
                            <View className='w-[50%] flex-row justify-between '>

                                <Text>Prix</Text>
                                <Text className="w-[50%] border-l-2 pl-1 border-gray-500 ">Quantitée</Text>
                            </View>
                        </View>
                        {table.map((i) => (
                            <TouchableOpacity  onLongPress={()=>seVisible(true)} key={i} className="flex-row w-full bg-white gap-1 p-2 items-center " >
                                <Text className="flex-1">{i}</Text>
                                <View className='w-[50%] flex-row justify-between '>

                                    <Text>120</Text>
                                    <Text className="w-[50%] pl-1 "> 2</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
                <View className="py-5 px-10 bg-blue-950 rounded-full absolute bottom-4 right-2 items-end">
                    <View className="flex-row ">
                        {/* <Text className="text-white text-2xl font-bold">Total: </Text> */}
                        <Text className="text-white text-2xl font-bold">720.00 DA</Text>
                    </View>
                    <View className="flex-row ">
                        {/* <Text className="text-white text-lg font-semibold">Quantité: </Text> */}
                        <Text className="text-white text-lg font-semibold" > X 06</Text>
                    </View>
                </View>
                <Modal transparent={true} visible={visible} animationType="slide" >
                    <View className="flex-1 bg-transparent justify-center items-center" >
                        <View className="bg-white flex-col p-10 gap-5 w-[90%] rounded-xl items-center">
                            {/* <Text>logoutMsg</Text> */}
                            <View className="flex-row  justify-between w-[80%]">
                                <TouchableOpacity className="rounded-full p-5"  onPress={()=>{seVisible(false)}} activeOpacity={1}>
                                    <Text>Dlete</Text>
                                </TouchableOpacity>
                                <TouchableOpacity activeOpacity={1} className='p-5 rounded-full'>
                                    <Text>Edit</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </Modal>
            </ImageBackground>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})