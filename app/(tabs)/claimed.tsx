// screens/ClaimedGiveawaysScreen.tsx
import { useClaimedGiveaways } from '@/components/useClaimedGiveaways';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';


export default function ClaimedGiveawaysScreen() {
  const { claimed } = useClaimedGiveaways();

  return (
    <View style={{ flex: 1, backgroundColor: '#ffffff' }}>
      <View style={styles.appbar}>
        <Text style={styles.appbarTitle}>Claimed Giveaways</Text>
      </View>
      <FlatList
        data={claimed}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text>{item.description}</Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No claimed giveaways yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appbar: {
    backgroundColor: '#ffffff',
    paddingTop: 40,
    paddingBottom: 16,
    alignItems: 'center',
  },
  appbarTitle: {
    color: 'black',
    fontSize: 22,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#fff',
    margin: 12,
    padding: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  empty: {
    textAlign: 'center',
    marginTop: 32,
    color: '#888',
  },
});
