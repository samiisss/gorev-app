import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

type Gorev = { id: number; metin: string; bitti: boolean };

export default function App() {
  const [gorevler, setGorevler] = useState<Gorev[]>([
    { id: 1, metin: "Projeyi GitHub'a yükle", bitti: true },
    { id: 2, metin: "PWA olarak kur", bitti: false },
  ]);
  const [yeni, setYeni] = useState("");

  const ekle = () => {
    const metin = yeni.trim();
    if (!metin) return;
    setGorevler([...gorevler, { id: Date.now(), metin, bitti: false }]);
    setYeni("");
  };

  const degistir = (id: number) =>
    setGorevler(gorevler.map((g) => (g.id === id ? { ...g, bitti: !g.bitti } : g)));

  const sil = (id: number) => setGorevler(gorevler.filter((g) => g.id !== id));

  return (
    <SafeAreaView style={styles.kap} role="main">
      <Text style={styles.baslik}>GörevApp</Text>
      <View style={styles.satir}>
        <TextInput
          style={styles.girdi}
          value={yeni}
          onChangeText={setYeni}
          onSubmitEditing={ekle}
          placeholder="Yeni görev yaz"
          placeholderTextColor="#5B6775"
          accessibilityLabel="Yeni görev"
        />
        <Pressable
          style={styles.ekle}
          onPress={ekle}
          accessibilityRole="button"
          accessibilityLabel="Görevi ekle"
        >
          <Text style={styles.ekleYazi}>Ekle</Text>
        </Pressable>
      </View>
      <FlatList
        data={gorevler}
        keyExtractor={(g) => String(g.id)}
        ListEmptyComponent={<Text style={styles.bos}>Henüz görev yok.</Text>}
        renderItem={({ item }) => (
          <View style={styles.kart}>
            <Pressable
              style={styles.metinAlani}
              onPress={() => degistir(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`${item.metin}, ${item.bitti ? "tamamlandı" : "tamamlanmadı"}`}
            >
              <Text style={[styles.metin, item.bitti && styles.bitti]}>
                {item.bitti ? "✓ " : "○ "}
                {item.metin}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => sil(item.id)}
              accessibilityRole="button"
              accessibilityLabel="Görevi sil"
            >
              <Text style={styles.sil}>🗑</Text>
            </Pressable>
          </View>
        )}
      />
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  kap: { flex: 1, backgroundColor: "#FFFFFF", padding: 20, maxWidth: 600, width: "100%", alignSelf: "center" },
  baslik: { fontSize: 28, fontWeight: "700", color: "#1F4E79", marginTop: 20, marginBottom: 16 },
  satir: { flexDirection: "row", gap: 8, marginBottom: 16 },
  girdi: { flex: 1, borderWidth: 1, borderColor: "#B0B8C1", borderRadius: 8, padding: 12, fontSize: 16, color: "#1A1A1A" },
  ekle: { backgroundColor: "#1F4E79", borderRadius: 8, paddingHorizontal: 18, justifyContent: "center" },
  ekleYazi: { color: "#FFFFFF", fontWeight: "600", fontSize: 16 },
  kart: { flexDirection: "row", alignItems: "center", backgroundColor: "#EEF3F8", borderRadius: 8, padding: 14, marginBottom: 8 },
  metinAlani: { flex: 1 },
  metin: { fontSize: 16, color: "#1A1A1A" },
  bitti: { textDecorationLine: "line-through", color: "#5B6775" },
  sil: { fontSize: 20, paddingLeft: 12 },
  bos: { color: "#5B6775", textAlign: "center", marginTop: 24 },
});
