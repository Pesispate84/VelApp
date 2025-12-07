import { StatusBar } from "react-native";
import { SafeAreaView, KeyboardAvoidingView, Platform } from "react-native";
import { StyleSheet } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
// backgroundColor: '#C2FFEF',
//flex: 1
const KeyboardAvoiding = ({children, style, backgroundColor}) => {
    return( <SafeAreaView style={{flex: 1, backgroundColor: backgroundColor || '#C2FFEF'}}>
        <KeyboardAvoidingView style={{flex: 1}}
            behavior={Platform.OS === "ios" ?
             "padding"
             :
             "height"
            }
            >
            <ScrollView
                showsVerticalScrollIndicator={false}
                automaticallyAdjustKeyboardInsets={true}
                contentContainerStyle={[styles.contentContainer, style]}
            >
                {children}
            </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>



    );
};


const styles = StyleSheet.create({
    container: {
        backgroundColor: '#C2FFEF',
        flex: 1
    },
    // Muokkaa statusbaria ylhäällä.
    contentContainer: {
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight + 0 : 0,
    },
})

export default KeyboardAvoiding;