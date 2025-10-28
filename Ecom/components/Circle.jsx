import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import React from 'react';


const brands = [
  {
    id: 1,
    name: 'Apple',
    logo: 'https://tse1.mm.bing.net/th/id/OIP.3qsMnUTHk9Zs8dA5meZsSwHaEK?pid=Api&P=0&h=180'
  },
  {
    id: 2,
    name: 'Huawei',
    logo: 'https://tse3.mm.bing.net/th/id/OIP.3iNxqm2lj0yq5Hbtk0kwSwHaHi?pid=Api&P=0&h=180'
  },
  {
    id: 3,
    name: 'Samsung',
    logo: 'https://www.samsung.com/etc.clientlibs/samsung/clientlibs/consumer/global/clientlib-common/resources/images/gnb-desktop-120x32.png'
  },
  {
    id: 4,
    name: 'Nokia',
    logo: 'https://tse4.mm.bing.net/th/id/OIP.DyRIPrnHa1KQu6S0ctsuegHaHa?pid=Api&P=0&h=180'
  },
  {
    id: 5,
    name: 'Dell',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Dell_logo_2016.svg/1024px-Dell_logo_2016.svg.png'
  },
  {
    id: 6,
    name: 'Vivo',
    logo: 'https://tse3.mm.bing.net/th/id/OIP.qehzmnI3zYdA813wdurHpAHaHY?pid=Api&P=0&h=180'
  },
  {
    id: 7,
    name: 'Oppo',
    logo: 'https://tse2.mm.bing.net/th/id/OIP.gyGeESU7lKYo_aT5L9qTxwHaE8?pid=Api&P=0&h=180'
  },
  {
    id: 8,
    name: 'Sony',
    logo: 'https://tse3.mm.bing.net/th/id/OIP.w4RV1Nk4yYTvavsPKmXknwHaEK?pid=Api&P=0&h=180'
  }
];


const BrandCircle = ({ name, logo, onPress }) => (
  <TouchableOpacity style={styles.circleContainer} onPress={onPress}>
    <View style={styles.circle}>
      <Image
        style={styles.brandLogo}
        source={{ uri: logo }}
        resizeMode="contain"
      />
    </View>
    <Text style={styles.brandText}>{name}</Text>
  </TouchableOpacity>
);

const Circle = () => {
  const handleBrandPress = (brandName) => {
    console.log(`Selected brand: ${brandName}`);
    
  };

  return (
    <View style={styles.contain}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {brands.map((brand) => (
          <BrandCircle
            key={brand.id}
            name={brand.name}
            logo={brand.logo}
            onPress={() => handleBrandPress(brand.name)}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default Circle;

const styles = StyleSheet.create({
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
    backgroundColor: '#ffffff',
    marginBottom: 6,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  brandLogo: {
    width: '100%',
    height: '100%',
  },
  brandText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    marginTop: 4,
  },
})