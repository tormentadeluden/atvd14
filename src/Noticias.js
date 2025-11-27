import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useEffect, useState } from 'react';

export default function Noticias({ navigation }) {

  // URL ATUALIZADA DA API
  const BASE_URL = "https://api.spaceflightnewsapi.net/v4/articles/";

  const [noticias, setNoticias] = useState([]);
  const [loading, setLoading] = useState(true);

  const carregarNoticias = async () => {
    try {
      const response = await fetch(BASE_URL);
      const data = await response.json();

      // NA API v4 → dados ficam em "results"
      setNoticias(data.results);
      setLoading(false);

    } catch (error) {
      console.log("Erro ao carregar notícias: ", error);
    }
  };

  useEffect(() => {
    carregarNoticias();
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#0066ff" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={noticias}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate("Detalhe", { noticia: item })}
          >
            <Image
              source={{ uri: item.image_url }}
              style={styles.img}
            />

            <View style={{ flex: 1 }}>
              <Text style={styles.titulo}>{item.title}</Text>
              <Text style={styles.desc}>{item.summary}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#fff" },

  loading: { 
    flex: 1, 
    justifyContent: "center", 
    alignItems: "center", 
    backgroundColor: "#fff" 
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#f5f5f5",
    marginBottom: 15,
    padding: 10,
    borderRadius: 12,
    elevation: 2,
  },

  img: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 10,
  },

  titulo: { fontSize: 16, fontWeight: "bold" },
  desc: { fontSize: 13, marginTop: 4, color: "#555" }
});
