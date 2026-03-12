import { View, Text, Image, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      {/* SECTION FOTO */} 
      <Image 
       
      
  source={require('../../assets/images/fotoku.jpeg')}
  style={styles.profilePic}
/>

      {/* SECTION IDENTITAS */}
      <Text style={styles.name}>Haggai Steven Ompusunggu</Text>
      <Text style={styles.nim}>NIM: 243303621274</Text>
      <Text style={styles.nim}>JURUSAN: SISTEM INFORMASI</Text>

      {/* SECTION BIO */}r
      <View style={styles.bioCard}>
        <Text style={styles.bioText}>
          🚀 KEMARIN ADALAH SEJARAH, HARI INI ADALAH KESEMPATAN, BESOK ADALAH MISTERI
        </Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#040932',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  profilePic: {
    width: 140,
    height: 140,
    borderRadius: 70, // Bikin jadi bulat
    borderWidth: 3,
    borderColor: '#4a9909',
    marginBottom: 15,
  },
  name: {
    fontSize: 25,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 5,
  },
  nim: {
    fontSize: 17,
    color: '#10e024',
    marginBottom: 20,
    letterSpacing: 2,
  },
  bioCard: {
    backgroundColor: '#080c08',
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#cc1414',
    width: '100%',
  },
  bioText: {
    color: '#08c6d0',
    textAlign: 'center',
    fontStyle: 'italic',
    fontSize : 18
  },
});