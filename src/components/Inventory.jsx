import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const Inventory = ({ data }) => {

  return (
    <SafeAreaView style={styles.container}>

      {/* Header Row */}
      <View style={styles.headings}>
        <Text style={styles.itemText}>Id</Text>
        <Text style={styles.itemText1}>Name</Text>
        <Text style={styles.itemText}>Qty</Text>
        <Text style={styles.itemText}>Price</Text>
        <Text style={styles.itemText1}>Category</Text>
      </View>

      {/* Inventory List */}
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View
            style={[
              styles.ItemBox,
              { backgroundColor: item.qty > 10 ? "#72C37A" : "#FCA5A5" }
            ]}
          >
            <Text style={styles.itemText}>{item.id}</Text>
            <Text style={styles.itemText1}>{item.name}</Text>
            <Text style={styles.itemText}>{item.qty}</Text>
            <Text style={styles.itemText}>{item.price}</Text>
            <Text style={styles.itemText1}>{item.category}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items</Text>
        }
        contentContainerStyle={styles.inventory}
      />

    </SafeAreaView>
  )
}

export default Inventory
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#F8FAFC",
  },
  headings: {
    flexDirection: "row",
    marginBottom: 8,
    paddingVertical: 8,
    backgroundColor: "#E5E7EB",
    borderRadius: 6,
  },
  inventory: {
    gap: 8,
  },
  ItemBox: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 6,
  },
  itemText: {
    width: "12%",
    textAlign: "center",
    fontSize: 14,
  },
  itemText1: {
    width: "30%",
    textAlign: "center",
    fontSize: 14,
  },
  emptyText: {
    textAlign: "center",
    marginTop: 20,
    color: "#6B7280",
  },
});
