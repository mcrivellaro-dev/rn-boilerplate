import { useNavigation } from "@react-navigation/native";
import { Button, Text, View } from "react-native";

export function SearchScreen() {
    const navigation = useNavigation()
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Search Screen</Text>
            <Button title={'back'} onPress={() => {
                navigation.goBack()
            }}></Button>
        </View>
    );
}