import {SplashScreen, Stack} from "expo-router";
import "./global.css"
import  {useFonts} from "expo-font";
import  {useEffect} from "react";
export default function RootLayout() {

  const [fotsLoaded, error] = useFonts({
    "Quicksand-Bold":require('../assets/fonts/Quicksand-Bold.ttf'),
    "Quicksand-Medium":require('../assets/fonts/Quicksand-Medium.ttf'),
    "Quicksand-Regular":require('../assets/fonts/Quicksand-Regular.ttf'),
    "Quicksand-Semibold":require('../assets/fonts/Quicksand-SemiBold.ttf'),
    "Quicksand-Light":require('../assets/fonts/Quicksand-Light.ttf'),

  });

  useEffect(() => {
    if(error) throw error;
    if (fotsLoaded) SplashScreen.hide();

  }, [fotsLoaded, error]);

  return <Stack screenOptions={{headerShown: false}} />;
}
