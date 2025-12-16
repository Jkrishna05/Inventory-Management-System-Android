import { StyleSheet, Text, View, FlatList, TextInput, Pressable } from 'react-native'
import React, { useState } from 'react'

const AdditemScreen = ({ data, setData, navigation }) => {
    // const {data,setData} = route.params;
  const [item, setItem] = useState('');
  const [stock, setStock] = useState('');
  const [unit, setUnit] = useState('');
  const additems=()=>{
      if (!name || qty === '') return;
      let obj={
        id:data.length+1,
        Name:item,
        Qty:stock,
         price: 0,
        unit:unit,
          category: "General",
      }
        setData([...data,obj]);
        setItem('');
        setStock('');
        setUnit('');
  }
  return (
    <View style={{ flex: 1 }} >
      <View style={styles.upbox}>

        <TextInput placeholder='Enter the item name ' style={styles.input} value={item} onChangeText={setItem} />
        <TextInput placeholder='Enter the Stock ' style={styles.input} keyboardType="numeric" value={stock} onChangeText={setStock} />
        <TextInput placeholder='Enter the unit ' style={styles.input} value={unit} onChangeText={setUnit} />
        
        <Pressable
          style={({ pressed }) => [
            styles.addbtn,
            pressed && styles.pressedBtn,
          ]}
          onPress={() => {additems()}}
        >
          <Text style={{ justifyContent: "center", textAlign: "center", }}>Add item</Text>
        </Pressable>
      </View>
      <Text style={styles.text}>All items in stock</Text>
      <FlatList
        data={data}
        keyExtractor={(item, index) => (item && item.id != null ? String(item.id) : String(index))}
        renderItem={({ item }) => (
          <View style={[styles.ItemBox, { backgroundColor: item.qty > 10 ? "#72C37AFF" : "#FFCCCC" }]}>
            <Text style={styles.itemText}>{item?.name}</Text>
            <Text style={styles.itemText}>{item?.qty}</Text>
          </View>
        )}
        ListEmptyComponent={() => <Text style={styles.emptyText}>No items</Text>}
        contentContainerStyle={{ gap: 10 }}
      />
    </View>
  )
}

export default AdditemScreen

const styles = StyleSheet.create({
  upbox: {
    marginTop: 10,
    gap: 10
  },
  addbtn: {
    backgroundColor: "#CABFEEFF",
    paddingVertical: "4%",
    paddingHorizontal: 20,
    borderRadius: 20,
    //  display:"flex",
    justifyContent: "center",
    // alignContent:"center"
  },
  text: {
    textAlign: "center",
    fontSize: 20,
    marginVertical: 10
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 15
  },
  itemText: {
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#666',
  },
  ItemBox: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10
  },
  hoverBtn: {
    backgroundColor: "#9A8CFC",
  },

  pressedBtn: {
    transform: [{ scale: 0.97 }],
  },
})
