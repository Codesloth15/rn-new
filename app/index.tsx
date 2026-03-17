import "./global.css";
import {FlatList, Image, Pressable, View, Text, TouchableOpacity} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {images, offers} from "@/constants";
import { Fragment } from "react";
import cn from "clsx";
import CartButton from "@/components/CartButton";

export default function App() {
    return (
        <SafeAreaView className="flex-1 bg-white h-3/4">


            <FlatList
                data={offers}
                renderItem={({ item, index }) => {
                    const isEven = index % 2 === 0;

                    return (

                        <View className="">
                            <Pressable
                                className={cn("offer-card ", isEven ? "flex-row-reverse" : "flex-row")}
                                style={{ backgroundColor: item.color }}
                                android_ripple={{color: "#fffff22"}}
                            >
                                {({ pressed }) => {
                                    return (
                                        <Fragment >
                                            <View className="h-full w-1/2">
                                                <Image
                                                    source={item.image}
                                                    className="size-full"
                                                    resizeMode="contain"
                                                />
                                            </View>
                                            <View  className={cn("offer-card_info",isEven ? 'pl-10':'pr-10')}>
                                                <Text className={cn(" h1-bold text-brand-cream text-xl  leading-tight")  } >
                                                    {item.title}

                                                </Text>
                                                <Image
                                                    className="size-10"
                                                    source={images.arrowRight}
                                                    resizeMode={"contain"}
                                                    tintColor="#ffffff"
                                                />
                                            </View>
                                        </Fragment>
                                    );
                                }}
                            </Pressable>
                        </View>

                    );
                }}
                contentContainerClassName="pb-28 px-5"
                ListHeaderComponent={() => (

                    <View className="flex-row justify-between w-full my-5 ">
                        <View className="flex-start">
                            <Text className="text-sm font-bold text-brand-navy">
                                DELIVERY TO
                            </Text>

                            <TouchableOpacity
                                className="flex-row items-center gap-x-1"
                                onPress={() => {}}
                            >
                                <Text className="text-sm font-bold text-brand-navy">Tabuk City</Text>
                                <Image
                                    source={images.arrowDown}
                                    className="size-3"
                                />
                            </TouchableOpacity>
                        </View>

                        <CartButton/>
                    </View>)}
            />
        </SafeAreaView>
    );
}