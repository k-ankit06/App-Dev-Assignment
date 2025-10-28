import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text } from 'react-native';

// Data for grid items
const gridData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
    title: 'MacBook Pro',
    price: '$1299'
  },
  {
    id: 2,
    image: 'https://tse1.mm.bing.net/th/id/OIP.0jhL2o_M2IP5-M9DowQT5wHaFj?pid=Api&P=0&h=180',
    title: 'Dell XPS',
    price: '$999'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bGFwdG9wJTIwZ2FtaW5nfGVufDB8fDB8fHww&w=1000&q=80',
    title: 'Gaming Laptop',
    price: '$1499'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3VyZmFjZSUyMGxhcHRvcHxlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80',
    title: 'Surface Laptop',
    price: '$1199'
  }
];


const GridItem = ({ image, title, price, onPress }) => (
  <TouchableOpacity style={styles.box} onPress={onPress}>
    <Image source={{ uri: image }} style={styles.image} />
    <View style={styles.overlay}>
      <Text style={styles.itemTitle}>{title}</Text>
      <Text style={styles.itemPrice}>{price}</Text>
    </View>
  </TouchableOpacity>
);

const GridImage = () => {
  const handleItemPress = (item) => {
    console.log(`Selected item: ${item.title}`);

  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {gridData.slice(0, 2).map((item) => (
          <GridItem
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            onPress={() => handleItemPress(item)}
          />
        ))}
      </View>
      <View style={styles.row}>
        {gridData.slice(2, 4).map((item) => (
          <GridItem
            key={item.id}
            image={item.image}
            title={item.title}
            price={item.price}
            onPress={() => handleItemPress(item)}
          />
        ))}
      </View>
    </View>
  );
};

export default GridImage;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#0b1120',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'center',
  },
  box: {
    width: 140,
    height: 140,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    marginHorizontal: 10,
    overflow: 'hidden',
    position: 'relative',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)',
    padding: 8,
  },
  itemTitle: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  itemPrice: {
    color: '#4ade80',
    fontSize: 11,
    fontWeight: '500',
  },
});
