import { StyleSheet, Text, View, Pressable,Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import items from '../assests/item'
// import assets from '../assests/assets'

const Dashboard = ({navigation}) => {
  const [data, setData] = useState(items);

  return (
    <SafeAreaView style={{ flex: 1, padding: 20 }}>
      <Text style={styles.title}>Inventory Dashboard</Text>

      <View style={[styles.box,{backgroundColor:"#2563EB"}]}>
        <Text style={styles.boxText}>Total Items: {data.length}</Text>
        {/* <Image style={{height:"80%",width:"60%",borderRadius:50}} source={{uri:"assets.stock"}}/> */}
        {/* <Image style={{ height: 80, width: 60 }} source={assets.stock}/> */}
        <Text style={styles.subtext}>more info</Text>
      </View>
      <View style={[styles.box,{backgroundColor:"#F59E0B"}]}>
        <Text style={styles.boxText}>Low Stock: {data.filter(i => i.qty < 5 && i.qty > 0).length}</Text>
           <Text style={styles.subtext}>more info</Text>
      </View>
      <View style={[styles.box,{backgroundColor:"#f5420bff"}]}>
        <Text style={styles.boxText}>Out of Stock: {data.filter(i => i.qty === 0).length}</Text>
           <Text style={styles.subtext}>more info</Text>
      </View>

      <Pressable style={styles.btn} onPress={()=>navigation.navigate("AdditemScreen")}>
        <Text>Add Item</Text>
      </Pressable>
      <Pressable style={styles.btn} onPress={()=>navigation.navigate("Inventory")}>
        <Text>View Inventory</Text>
      </Pressable>

    </SafeAreaView>
  )
}

export default Dashboard

const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15
  },
  btn: {
    marginVertical: 10,
    padding: 10,
    backgroundColor: '#7d99ecff',
    borderRadius:10
  },
  card: {
    padding: 10,
    borderWidth: 1,
    marginBottom: 8,
    borderRadius: 6
  },
  box: {
      minHeight: 80,
    width: "100%",
    backgroundColor: "red",
    paddingHorizontal: 20,
    paddingVertical: 15,
    color: "white",
    borderRadius: 10,
    marginBottom: 5,
    gap:10
  },
  boxText:{
    fontSize:20,
    color:"white"
  },
  subtext:{
    color:"white",
    
  }

})
