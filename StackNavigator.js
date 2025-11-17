import React from "react";
import { View, Text } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "./screens/Home";
import Flex from "./screens/Flex";
import FlexDirection from "./screens/FlexDirection";
import LayoutDirection from "./screens/LayoutDirection";
import AlignItems from "./screens/AlignItems";
import AlignSelf from "./screens/AlignSelf";
import AlignContent from "./screens/AlignContent";
import FlexWrap from "./screens/FlexWrap";
import FlexBasis from "./screens/FlexBasis";
import RCGap from "./screens/RCGap";
import WidthHeight from "./screens/WidthHeight";
import Position from "./screens/Position";
import FlexJustifyContent from "./screens/FlexJustifyContent";


const Stack = createNativeStackNavigator();

const StackNavigator= () => {
  return (
    <Stack.Navigator initialRouteName="Home">
        <Stack.Group>
            <Stack.Screen name = "Home" component = {Home}/>
            <Stack.Screen name = "Flex" component = {Flex}/>
            <Stack.Screen name = "FlexDirection" component = {FlexDirection}/>
            <Stack.Screen name = "LayoutDirection" component = {LayoutDirection}/>
            <Stack.Screen name = "FlexJustifyContent" component = {FlexJustifyContent}/>
            <Stack.Screen name = "AlignItems" component = {AlignItems}/>
            <Stack.Screen name = "AlignSelf" component = {AlignSelf}/>
            <Stack.Screen name = "AlignContent" component = {AlignContent}/>
            <Stack.Screen name = "FlexWrap" component = {FlexWrap}/>
            <Stack.Screen name = "FlexBasis" component = {FlexBasis}/>
            <Stack.Screen name = "RCGap" component = {RCGap}/>
            <Stack.Screen name = "WidthHeight" component = {WidthHeight}/>
            <Stack.Screen name = "Position" component = {Position}/>



        </Stack.Group>
    </Stack.Navigator> 



    );
};

export default StackNavigator;