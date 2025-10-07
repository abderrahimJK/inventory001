import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import OrderListScreen from '../../screens/orders/OrderListScreen';
import OrderDetailScreen from '../../screens/orders/OrderDetailScreen';
import strings from '../../constants/strings';

export type OrderStackParamList = {
  OrderList: undefined;
  OrderDetail: { id: string } | undefined;
};

const Stack = createNativeStackNavigator<OrderStackParamList>();

const OrderStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="OrderList" component={OrderListScreen} options={{ title: strings.ordersTitle }} />
      <Stack.Screen
        name="OrderDetail"
        component={OrderDetailScreen}
        options={{ title: strings.orderDetailTitle }}
      />
    </Stack.Navigator>
  );
};

export default OrderStackNavigator;
