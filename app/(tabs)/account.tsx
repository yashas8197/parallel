import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function account(){
    return (
        <SafeAreaView>
            <Text>account</Text>
            <Link href={"/accountinfo"}>account info</Link>
        </SafeAreaView>
    )
}