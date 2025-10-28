import { StyleSheet, Text, View, Image, Button, Pressable } from 'react-native'
import React, { useState } from 'react'
import AntDesign from '@expo/vector-icons/AntDesign';

interface CartItemProps {
  imageUrl: string;
  itemName: string;
  price: number;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

interface CartItemType {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}


const CartItem: React.FC<CartItemProps> = ({ imageUrl, itemName, price, quantity, onIncrement, onDecrement }) => {
  return (
    <View style={styles.cart}>
      <View style={styles.left}>
        <Image 
          style={styles.image}
          source={{uri: imageUrl}} 
        />
      </View>
      <View style={styles.right}>
        <View>
          <Text style={styles.Text}>{itemName}</Text>
          <Text style={styles.Text}>${price}</Text>
        </View>
        <View style={styles.quantityContainer}>
          <Pressable style={styles.quantityButton} onPress={onDecrement}>
            <Text style={styles.quantityButtonText}>-</Text>
          </Pressable>
          <Text style={styles.quantityText}>{quantity}</Text>
          <Pressable style={styles.quantityButton} onPress={onIncrement}>
            <Text style={styles.quantityButtonText}>+</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

const Explore = () => {
  const [cartItems, setCartItems] = useState([
    { 
      id: 1, 
      name: 'MacBook Pro M2', 
      price: 1299, 
      quantity: 1, 
      image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202206?wid=452&hei=420&fmt=jpeg&qlt=95&.v=1664497359481" 
    },
    { 
      id: 2, 
      name: 'Dell XPS 13', 
      price: 999, 
      quantity: 1, 
      image: "https://tse4.mm.bing.net/th/id/OIP.fS3_FbYk7HUSltO7unJ2mQHaE8?pid=Api&P=0&h=180" 
    },
    { 
      id: 3, 
      name: 'Lenovo ThinkPad', 
      price: 1199, 
      quantity: 1, 
      image: "https://tse1.mm.bing.net/th/id/OIP.cmduKem40PZuDvLCz22rqQHaFU?pid=Api&P=0&h=180" 
    },
  ]);

  const updateQuantity = (id: number, increment: boolean) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + (increment ? 1 : -1)) }
          : item
      )
    );
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0b1120', paddingTop: 35 }}>
      <View style={styles.head}>
        <AntDesign name="arrow-left" size={24} color="white" />
        <Text style={styles.headerText}>My Cart</Text>
      </View>
      
      {cartItems.map(item => (
        <CartItem
          key={item.id}
          imageUrl={item.image}
          itemName={item.name}
          price={item.price}
          quantity={item.quantity}
          onIncrement={() => updateQuantity(item.id, true)}
          onDecrement={() => updateQuantity(item.id, false)}
        />
      ))}

      <View style={styles.last}>
        <Text style={styles.totalText}>Total Amount</Text>
        <Text style={styles.totalAmount}>${calculateTotal()}</Text>
      </View>

      <View style={styles.payButton}>
        <Pressable 
          style={{ 
            backgroundColor: '#4ade80', 
            paddingVertical: 12, 
            borderRadius: 8,
            elevation: 2,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.2,
            shadowRadius: 1.41,
          }}
        >
          <Text style={{ 
            color: '#0f172a', 
            textAlign: 'center', 
            fontSize: 16, 
            fontWeight: 'bold' 
          }}>
            Proceed to Payment
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default Explore;

const styles = StyleSheet.create({
  last: {
    flexDirection: 'row',
    backgroundColor: "gray",
    borderRadius: 10,
    width: '90%',
    justifyContent: 'space-between',
    padding: 15,
    marginTop: 'auto',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  head: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 20,
    paddingHorizontal: 20,
    width: '100%',
    marginBottom: 10
  },
  headerText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 30
  },
  cart: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: '#1e293b',
    marginBottom: 10
  },
  left: {
    width: '40%',
    height: 120,
    borderRadius: 10,
    overflow: 'hidden'
  },
  right: {
    width: '55%',
    height: 120,
    color: "white",
    flexDirection: 'column',
    justifyContent: 'space-between',
    paddingVertical: 5
  },
  Text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 5
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    borderRadius: 10
  },
  quantityContainer: {
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center'
  },
  quantityButton: {
    width: 28,
    height: 28,
    backgroundColor: '#374151',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  quantityButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  },
  quantityText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500'
  },
  totalText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500'
  },
  totalAmount: {
    color: '#4ade80',
    fontWeight: 'bold',
    fontSize: 18
  },
  payButton: {
    marginTop: 10,
    marginBottom: 20,
    paddingHorizontal: 20,
    width: '100%'
  }
})