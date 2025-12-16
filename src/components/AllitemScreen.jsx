
import { StyleSheet, Text, View, FlatList } from 'react-native'
import React from 'react'

const AllitemScreen = ({data}) => {
    console.log(data);
    
    return (
        <View style={{ flex: 1 }} >
            

            <View style={styles.ItemBox}>
                <Text style={styles.heading}>Items</Text>
                <Text style={styles.heading}>Qty</Text>
            </View>
            <FlatList
                data={data}
                keyExtractor={(item, index) => (item && item.id != null ? String(item.id) : String(index))}
                renderItem={({ item }) => (
                    <View style={[styles.ItemBox,{backgroundColor:item.Qty>10?"#72C37AFF":"#FFCCCC"}]}>
                        <Text style={styles.itemText}>{item?.Name}</Text>
                        <Text style={styles.itemText}>{item?.Qty}</Text>
                    </View>
                )}
                ListEmptyComponent={() => <Text style={styles.emptyText}>No items</Text>}
                contentContainerStyle={{gap:10}}
            />
        </View>
    )
}

export default AllitemScreen

const styles = StyleSheet.create({
    ItemBox: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginVertical: 10,
    },
    heading: {
        fontSize: 18,
        fontWeight: '700',
    },
    itemText: {
        fontSize: 16,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
        color: '#666',
    },
   ItemBox:{
     display:"flex",
     flexDirection:"row",
     justifyContent:"space-between",
     paddingVertical:10,
     paddingHorizontal:20,
     borderRadius:10
   }
})
