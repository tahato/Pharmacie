import { router } from 'expo-router'
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import MdtCard from '../../components/MdtCard'
import SearchInput from '../../components/SearchInput'
import { ImageBackground } from 'expo-image'
import images from '../../constants/images'

export default function stock() {
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['top']}>
            <ImageBackground
                source={images.identifier}
                contentFit='cover'
                style={{ flex: 1, position: 'relative', backgroundColor: "#f0f0f0" }}>

                <View className="w-full items-center ">
                    <Text className="text-xl text-black font-bold"> Stock </Text>
                </View>

                <FlatList
                    className=' h-full'
                    data={[1, 2, 3]}
                    // keyExtractor={}
                    renderItem={() => (
                        <MdtCard />
                    )}
                    ListHeaderComponent={() => (
                        <View className='flex flex-row gap-4 justify-between items-center p-4'>
                            <SearchInput />
                            <TouchableOpacity className=' h-10 w-10 bg-blue-600 rounded-full p-2 flex justify-center items-center' onPress={() => router.push('../addProduct')}>
                                <Text className="text-white text-xl">+</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                />

            </ImageBackground>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({})