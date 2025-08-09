import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import images from '../constants/images'

export default function Mdt() {
    return (
        <View className="flex-col flex-1 mx-4">
            <View className="w-full p-2  flex justify-center items-center bg-white" >
                <Image source={images.mainLogo} />
            </View>

            <View className="p-4  bg-white rounded-xl ">
                <View className="p-4 ">
                    <Text className="text-2xl font-bold">Nom de medicament</Text>
                </View>
                <View >
                    <View className="flex-row justify-between p-2 items-center ">
                        <Text className=" text-xl">Quantité</Text>
                        <Text>100</Text>
                    </View>
                    <View className="flex-row justify-between p-2 items-center ">
                        <Text className=" text-xl">Classe</Text>
                        <Text>medicament</Text>
                    </View>
                    <View className="flex-row justify-between p-2 items-center ">
                        <Text className=" text-xl">Prix Ht</Text>
                        <Text>1000 DA</Text>
                    </View>
                    <View className="flex-row justify-between p-2 items-center ">
                        <Text className=" text-xl">Prix vente</Text>
                        <Text>1250 DA</Text>
                    </View>
                </View>
            </View>
            <View className="flex-row justify-between items-center p-4 w-full">
                <TouchableOpacity style={styles.button}>
                    <Text>
                        Ajouter
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity style={[styles.button, { backgroundColor: 'lightblue' }]}>
                    <Text>
                        Déstocker
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    button: {
        backgroundColor: 'lightgreen',
        width: '40%',
        padding: 10,
        borderRadius: 50,
        alignItems: "center",
    }
})
