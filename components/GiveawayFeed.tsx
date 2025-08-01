// screens/GiveawayFeed.tsx
import React, { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import { GiveawayItem, useClaimedGiveaways } from '../components/useClaimedGiveaways';

const MOCK_GIVEAWAYS: GiveawayItem[] = Array.from({ length: 30 }, (_, i) => ({
  id: i + 1,
  title: `Giveaway Item #${i + 1}`,
  description: `This is a limited-time offer for item #${i + 1}.`,
}));

export default function GiveawayFeed() {
  const [visibleCount, setVisibleCount] = useState(10);
  const [reserved, setReserved] = useState<(GiveawayItem & { reservedAt: number })[]>([]);
  const { claimed, addClaimed } = useClaimedGiveaways();
  const RESERVATION_DURATION = 60 * 1000;

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      setReserved((prev) =>
        prev.filter((r) => now - r.reservedAt < RESERVATION_DURATION)
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const loadMore = () => setVisibleCount((prev) => prev + 10);

  const handleReserve = (item: GiveawayItem) => {
    if (reserved.length >= 5 || reserved.find((r) => r.id === item.id)) return;
    setReserved([...reserved, { ...item, reservedAt: Date.now() }]);
  };

  const handleClaim = (item: GiveawayItem) => {
    if (claimed.length >= 5) return;
    setReserved((prev) => prev.filter((r) => r.id !== item.id));
    addClaimed(item);
  };

  const renderItem = ({ item }: { item: GiveawayItem }) => {
    const isReserved = reserved.find((r) => r.id === item.id);
    const isClaimed = claimed.find((c) => c.id === item.id);
    if (isClaimed) return null;

    let timeLeft = 0;
    if (isReserved) {
      timeLeft = Math.max(0, RESERVATION_DURATION - (Date.now() - isReserved.reservedAt));
    }

    return (
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text>{item.description}</Text>
        {isReserved ? (
          <>
            <Text style={styles.reserved}>Reserved ({Math.ceil(timeLeft / 1000)}s left)</Text>
            <Button
              title="Claim"
              color="teal"
              onPress={() => handleClaim(item)}
              disabled={claimed.length >= 5}
            />
          </>
        ) : (
          <Button
            title="Reserve"
            color="black"
            onPress={() => handleReserve(item)}
            disabled={reserved.length >= 5 || claimed.length >= 5}
          />
        )}
      </View>
    );
  };

  const availableGiveaways = MOCK_GIVEAWAYS.filter(
    (item) => !claimed.find((c) => c.id === item.id)
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 20 }}>
      <FlatList
        data={availableGiveaways.slice(0, visibleCount)}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListHeaderComponent={
          <Text style={styles.header}>Giveaway Feed (Claim up to 5)</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    margin: 16,
    textAlign: 'center',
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
  reserved: {
    color: 'green',
    fontWeight: 'bold',
    marginTop: 8,
  },
});
