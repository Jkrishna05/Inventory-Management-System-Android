import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Dashboard from './src/Screens/Dashboard';
import Inventory from './src/Screens/Inventory';
import AdditemScreen from './src/Screens/AdditemScreen';

import items from './src/assests/item';

const Stack = createNativeStackNavigator();

const App = () => {
  const [data, setData] = useState(items);

  return (
    <NavigationContainer>
      <Stack.Navigator  initialRouteName="Dashboard" screenOptions={{  headerTitleAlign: 'center',  contentStyle: { backgroundColor: '#F8FAFC' }, }} >
        <Stack.Screen name="Dashboard">
          {(props) => ( <Dashboard {...props} data={data} />)}
        </Stack.Screen>
        <Stack.Screen name="AddItem" options={{ title: 'Add Item' }} >
          {(props) => (   <AdditemScreen  {...props} data={data}  setData={setData} />)}
        </Stack.Screen>
        <Stack.Screen name="Inventory" options={{ title: 'Inventory' }} >
          {(props) => ( <Inventory  {...props} data={data} />)}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
