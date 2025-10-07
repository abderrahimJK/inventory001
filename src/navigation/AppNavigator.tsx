import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider } from 'react-redux';

import AuthNavigator from './AuthNavigator';
import ProductStackNavigator from './main/ProductStackNavigator';
import OrderStackNavigator from './main/OrderStackNavigator';
import { store } from '../state/store';
import { useAuth } from '../hooks/useAuth';
import strings from '../constants/strings';

const Tab = createBottomTabNavigator();

const RootNavigator: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthNavigator />;
  }

  return (
    <Tab.Navigator>
      <Tab.Screen name="Products" component={ProductStackNavigator} options={{ title: strings.productsTitle }} />
      <Tab.Screen name="Orders" component={OrderStackNavigator} options={{ title: strings.ordersTitle }} />
    </Tab.Navigator>
  );
};

const AppNavigator: React.FC = () => {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
};

export default AppNavigator;
