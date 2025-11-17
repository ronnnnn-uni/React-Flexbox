import React from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

const Home = ({ navigation }) => {
  const data = [
    { id: "1", label: "Flex", screen: "Flex" },
    { id: "2", label: "FlexDirection", screen: "FlexDirection" },
    { id: "3", label: "LayoutDirection", screen: "LayoutDirection" },
    { id: "4", label: "FlexJustifyContent", screen: "FlexJustifyContent" },
    { id: "5", label: "AlignItems", screen: "AlignItems" },
    { id: "6", label: "AlignSelf", screen: "AlignSelf" },
    { id: "7", label: "AlignContent", screen: "AlignContent" },
    { id: "8", label: "FlexWrap", screen: "FlexWrap" },
    { id: "9", label: "FlexBasis", screen: "FlexBasis" },
    { id: "10", label: "RCGap", screen: "RCGap" },
    { id: "11", label: "WidthHeight", screen: "WidthHeight" },
    { id: "12", label: "Position", screen: "Position" },
  ];

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemBox}
      onPress={() => navigation.navigate(item.screen)}
    >
      <Text style={styles.itemText}>{item.label}</Text>
    </TouchableOpacity>
  );

  const separator = () => <View style={styles.separator} />;

  return (
    <View style={styles.container}>

      
      <Text style={styles.heading}>React Native Flexbox </Text>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={separator}
        contentContainerStyle={{ paddingTop: 10 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },

  itemBox: {
    padding: 15,
    backgroundColor: "#49adf0ff",
    borderRadius: 10,
  },

  itemText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#fcfcfcff",
  },

  separator: {
    height: 12,
  },
});

export default Home;