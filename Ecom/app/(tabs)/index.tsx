
import EvilIcons from '@expo/vector-icons/EvilIcons';
import { View, StyleSheet, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AntDesign from '@expo/vector-icons/AntDesign';
import Circle from '../../components/Circle';
import GridImage from '../../components/Grid';
import Other from '../../components/Else';


interface SearchBarProps {
  onSearch: (text: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  return (
    <View style={styles.container}>
      <View style={styles.searchbar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search"
          placeholderTextColor="gray"
        />
        <TouchableOpacity>
          <EvilIcons name="search" size={24} color="black" />
        </TouchableOpacity>
      </View>
    </View>
  );
};


interface HeaderProps {
  title: string;
  onBack: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onBack }) => {
  return (
    <View style={styles.head}>
      <TouchableOpacity onPress={onBack}>
        <AntDesign name="arrow-left" size={24} color="white" />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>{title}</Text>
    </View>
  );
};

export default function HomeScreen() {
  const handleSearch = (text: string) => {
    
    console.log('Searching for:', text);
  };

  const handleBack = () => {
    
    console.log('Going back');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <SearchBar onSearch={handleSearch} />
        <Header title="Phones" onBack={handleBack} />
        
        <Circle />
        <GridImage />
        
        <Text style={styles.sectionTitle}>Else Buy</Text>
        <Other />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1, 
    backgroundColor: '#0b1120'
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 20,
  },
  searchbar: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 10,
    width: '95%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchInput: {
    flex: 1,
    height: 24,
    color: 'gray',
    padding: 0,
  },
  head: {
    flexDirection: 'row',
    paddingTop: 20,
    gap: 90,
    width: '90%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  headerTitle: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  sectionTitle: {
    color: 'white',
    paddingLeft: 10,
    fontSize: 16,
    marginVertical: 10,
  },
});
