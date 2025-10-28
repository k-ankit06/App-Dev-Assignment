import React from 'react';
import { View, Image, StyleSheet, Text, ScrollView, TouchableOpacity } from 'react-native';


const popularProducts = [
  {
    id: 1,
    name: 'MacBook Pro',
    image: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp-spacegray-select-202206?wid=452&hei=420&fmt=jpeg&qlt=95&.v=1664497359481'
  },
  {
    id: 2,
    name: 'Surface Laptop',
    image: 'https://tse2.mm.bing.net/th/id/OIP.E4McP5CTVf42Y9SCVYoeDQHaFO?pid=Api&P=0&h=180'
  },
  {
    id: 3,
    name: 'ThinkPad X1',
    image: 'https://tse3.mm.bing.net/th/id/OIP.l0qYDBMWayruOCu2n5UeoAHaFj?pid=Api&P=0&h=180'
  },
  {
    id: 4,
    name: 'ROG Gaming',
    image: 'https://tse2.mm.bing.net/th/id/OIP.8_PD_YV7I4ftZueFsyb4MAHaFG?pid=Api&P=0&h=180'
  },
  {
    id: 5,
    name: 'XPS 13',
    image: 'https://tse4.mm.bing.net/th/id/OIP.fS3_FbYk7HUSltO7unJ2mQHaE8?pid=Api&P=0&h=180'
  },
  {
    id: 6,
    name: 'Zenbook Pro',
    image: 'https://tse3.mm.bing.net/th/id/OIP.s8Wx9iJ4_513w_bYhqQMSwHaFE?pid=Api&P=0&h=180'
  }
];


const featuredProducts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxhcHRvcCUyMG1hY2Jvb2t8ZW58MHx8MHx8fDA%3D&w=1000&q=80'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFjYm9vayUyMHByb3xlbnwwfHwwfHx8MA%3D%3D&w=1000&q=80'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxhcHRvcCUyMG1hY2Jvb2t8ZW58MHx8MHx8fDA%3D&w=1000&q=80'
  }
];


const ProductCircle = ({ name, image, onPress }) => (
  <TouchableOpacity style={styles.circleContainer} onPress={onPress}>
    <View style={styles.circle}>
      <Image 
        style={styles.circleImage}
        source={{ uri: image }}
        resizeMode="cover"
      />
    </View>
    <Text style={styles.brandText}>{name}</Text>
  </TouchableOpacity>
);


const GridItem = ({ image, onPress }) => (
  <TouchableOpacity style={styles.box} onPress={onPress}>
    <Image
      source={{ uri: image }}
      style={styles.image}
    />
  </TouchableOpacity>
);

const Other = () => {
  const handleProductPress = (productName) => {
    console.log(`Selected product: ${productName}`);
   
  };

  return (
    <View>
      <View style={styles.contain}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {popularProducts.map((product) => (
            <ProductCircle
              key={product.id}
              name={product.name}
              image={product.image}
              onPress={() => handleProductPress(product.name)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.container}>
        <View style={styles.row}>
          {featuredProducts.slice(0, 2).map((product) => (
            <GridItem
              key={product.id}
              image={product.image}
              onPress={() => handleProductPress(`Featured Product ${product.id}`)}
            />
          ))}
        </View>
        <View style={styles.row}>
          {featuredProducts.slice(2, 4).map((product) => (
            <GridItem
              key={product.id}
              image={product.image}
              onPress={() => handleProductPress(`Featured Product ${product.id}`)}
            />
          ))}
        </View>
      </View>
    </View>
  );
};

export default Other;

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
  contain: {
    backgroundColor: '#0b1120', 
    paddingVertical: 15,
  },
  scrollContent: {
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  circleContainer: {
    alignItems: 'center',
    marginRight: 20,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#1e293b',
    marginBottom: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  circleImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  brandText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
});
