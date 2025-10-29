import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  ScrollView, 
  TouchableOpacity, 
  Pressable,
  SafeAreaView,
  StatusBar,
  Platform 
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  
  const weekData = [
    { day: 'Sun', date: 22 },
    { day: 'Mon', date: 23 },
    { day: 'Tue', date: 24 },
    { day: 'Wed', date: 25, isToday: true },
    { day: 'Thu', date: 26 },
    { day: 'Fri', date: 27 },
    { day: 'Sat', date: 28 }
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
            <Image
              source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.eLwrxR1DESY8CGhMpDZDMQHaE8?pid=Api&P=0&h=180' }}
              style={styles.avatar}
            />
          </TouchableOpacity>
          <View style={styles.header}>
            <Text style={styles.hello}>Hello, Sandra</Text>
            <Text style={styles.date}>Today 25 Nov.</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Image 
              source={{ uri: 'https://cdn-icons-png.flaticon.com/512/149/149852.png' }} 
              style={styles.searchIcon} 
            />
          </TouchableOpacity>
        </View>
      <View style={styles.calendarStrip}>
        {weekData.map((item, index) => (
          <Pressable 
            key={index} 
            style={[styles.dateItem, item.isToday && styles.todayDate]}
          >
            <Text style={[styles.dayText, item.isToday && styles.todayText]}>
              {item.day}
            </Text>
            <Text style={[styles.dateText, item.isToday && styles.todayText]}>
              {item.date}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.challengeCard}>
        <Text style={styles.challengeTitle}>Daily challenge</Text>
        <Text style={styles.challengeText}>Do your plan before 09:00 AM</Text>
        <View style={styles.participants}>
          <Image source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.eLwrxR1DESY8CGhMpDZDMQHaE8?pid=Api&P=0&h=180' }} style={styles.participantImg} />
          <Image source={{ uri: 'https://tse2.mm.bing.net/th/id/OIP.PZsMLTIgXaEsdCA0VjTo7gHaLH?pid=Api&P=0&h=180' }} style={styles.participantImg} />
          <Image source={{ uri: 'https://wallpapercave.com/wp/wp11131004.jpg' }} style={styles.participantImg} />
          <Text style={styles.more}>+4</Text>
        </View>
      </View>
      <View style={styles.planSection}>
        <Text style={styles.sectionTitle}>Your plan</Text>
        <View style={styles.cardsRow}>
          <View style={[styles.planCard, { backgroundColor: '#F7B731' }]}>
            <Text style={styles.level}>Medium</Text>
            <Text style={styles.activity}>Yoga Group</Text>
            <Text style={styles.time}>25 Nov.{"\n"}14:00–15:00{"\n"}A5 room</Text>
            <View style={styles.trainerRow}>
              <Image
                source={{ uri: 'https://tse4.mm.bing.net/th/id/OIP.fUb8TY6Qc8IfXH0jWTY7xAHaE8?pid=Api&P=0&h=180' }}
                style={styles.trainerImg}
              />
              <Text style={styles.trainer}>Tiffany Way</Text>
            </View>
          </View>
          <View style={[styles.planCard, { backgroundColor: '#A0CFFF' }]}>
            <Text style={styles.level}>Light</Text>
            <Text style={styles.activity}>Balance</Text>
            <Text style={styles.time}>28 Nov.{"\n"}18:00–19:30{"\n"}A2 room</Text>
          </View>
        </View>
        <View style={styles.socialBox}>
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialIconWrap}>
              <Image source={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.fNdYnbLL5ZOf4A7isn_kbwHaHa?pid=Api&P=0&h=180' }} style={styles.socialIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIconWrap}>
              <Image source={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.BIet0KyP5Is7HwN6KpXkTwHaHa?pid=Api&P=0&h=180' }} style={styles.socialIcon} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialIconWrap}>
              <Image source={{ uri: 'https://tse3.mm.bing.net/th/id/OIP.s5ujrdq0imWUFoiH0lWbNwHaHa?pid=Api&P=0&h=180' }} style={styles.socialIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 90 : 70
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 25,
    width: '100%'
  },
  header: {
    alignItems: 'center'
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25
  },
  searchButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center'
  },
  searchIcon: {
    width: 24,
    height: 24,
    tintColor: '#333'
  },
  calendarStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    paddingVertical: 5
  },
  dateItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#eee'
  },
  todayDate: {
    backgroundColor: '#000',
    borderColor: '#000'
  },
  dayText: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  dateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333'
  },
  todayText: {
    color: '#fff'
  },
  hello: {
    fontSize: 18,
    fontWeight: '600'
  },
  date: {
    color: '#888'
  },

  challengeCard: {
    backgroundColor: '#C8B6FF',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20
  },
  challengeTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 5
  },
  challengeText: {
    color: '#333',
    marginBottom: 15
  },
  participants: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  participantImg: {
    width: 30,
    height: 30,
    borderRadius: 15,
    marginRight: 5
  },
  more: {
    color: '#444',
    fontWeight: '600'
  },

  planSection: {
    marginTop: 10
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  planCard: {
    width: '48%',
    borderRadius: 20,
    padding: 15
  },
  level: {
    color: '#444',
    fontWeight: '500',
    marginBottom: 5
  },
  activity: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 5
  },
  time: {
    color: '#444',
    marginBottom: 10
  },
  trainerRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  trainerImg: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 5
  },
  trainer: {
    fontSize: 13,
    color: '#333',
    fontStyle: 'italic'
  },
  planImage: {
    width: 40,
    height: 40,
    alignSelf: 'flex-end'
  },
  socialBox: {
    marginTop: 20,
    backgroundColor: '#F6C2F8',
    borderRadius: 14,
    padding: 12,
    width: '100%'
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40
  },
  socialIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center'
  },
  socialIcon: {
    width: 22,
    height: 22
  },
  navItem: {
    alignItems: 'center'
  },
  navIcon: {
    width: 24,
    height: 24,
    tintColor: '#666'
  }
});
