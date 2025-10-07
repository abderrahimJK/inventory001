import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductListScreen from '../../screens/products/ProductListScreen';
import ProductDetailScreen from '../../screens/products/ProductDetailScreen';
import AddEditProductScreen from '../../screens/products/AddEditProductScreen';
import strings from '../../constants/strings';

export type ProductStackParamList = {
  ProductList: undefined;
  ProductDetail: { id: string } | undefined;
  AddEditProduct: { id?: string } | undefined;
};

const Stack = createNativeStackNavigator<ProductStackParamList>();

const ProductStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{ title: strings.productsTitle }}
      />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: strings.productDetailTitle }}
      />
      <Stack.Screen
        name="AddEditProduct"
        component={AddEditProductScreen}
        options={{ title: strings.addEditProductTitle }}
      />
    </Stack.Navigator>
  );
};

export default ProductStackNavigator;
