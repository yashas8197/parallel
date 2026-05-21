import BottomDownloadSheet from "@/components/bottom-download-sheet";
import { useState } from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function foryou(){
    const [openDrawer, setOpenDrawer] = useState(false)
    return (
        <SafeAreaView style={{ flex: 1 }}>
            <Text>For You</Text>
            <Button onPress={() => setOpenDrawer(true)} title="Open Details"></Button>

            {openDrawer && <BottomDownloadSheet onClose={() => setOpenDrawer(false)}/>}
        </SafeAreaView>
    )
}