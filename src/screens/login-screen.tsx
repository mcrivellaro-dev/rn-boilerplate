import { useEffect } from "react"
import { ActivityIndicator, Text, View } from "react-native"
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics'
import { SafeAreaProvider } from "react-native-safe-area-context"

const rnBiometrics = new ReactNativeBiometrics({ allowDeviceCredentials: true })

interface Props {
  navigation: any
}

export const LoginScreen = ({ navigation }: Props) => {

  useEffect(() => {
    // rnBiometrics.deleteKeys().then((result) => {
    //   console.log('key deleted', result)
    // })
    rnBiometrics.isSensorAvailable()
      .then((resultObject) => {
        console.log('resultObject', resultObject)
        const { available, biometryType } = resultObject

        if (available && biometryType === BiometryTypes.TouchID) {
          console.log('TouchID is supported')
        } else if (available && biometryType === BiometryTypes.FaceID) {
          console.log('FaceID is supported')
        } else if (available && biometryType === BiometryTypes.Biometrics) {
          console.log('Biometrics is supported')

          rnBiometrics.biometricKeysExist()
            .then((resultObject) => {
              const { keysExist } = resultObject

              if (keysExist) {
                console.log('Keys exist', resultObject)
                navigation.replace('home')
              } else {
                console.log('Keys do not exist or were deleted')
                rnBiometrics.createKeys()
                  .then((resultObject) => {
                    const { publicKey } = resultObject
                    console.log(publicKey)
                    // sendPublicKeyToServer(publicKey)
                  })
                rnBiometrics.createSignature({
                  promptMessage: 'Sign in',
                  payload: 'TEST'
                })
                  .then((resultObject) => {
                    const { success, signature } = resultObject

                    if (success) {
                      console.log(signature)
                      // verifySignatureWithServer(signature, payload)
                      navigation.replace('home')
                    }
                  })
              }
            })
        } else {
          console.log('Biometrics not supported')
        }
      })
  }, [])

  return (
    <SafeAreaProvider>
      <View style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <ActivityIndicator size="large" color="#00ff00" />
      </View>
    </SafeAreaProvider>

  )
}