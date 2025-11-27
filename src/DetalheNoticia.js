import { View, Text, StyleSheet, Image, ScrollView, Linking } from 'react-native';

export default function DetalheNoticia({ route }) {
  const { noticia } = route.params;

  return (
    <ScrollView style={styles.container}>

      {/* Imagem principal */}
      {noticia.image_url && (
        <Image source={{ uri: noticia.image_url }} style={styles.imgPrincipal} />
      )}

      {/* Título */}
      <Text style={styles.titulo}>{noticia.title}</Text>

      {/* Conteúdo da notícia */}
      <Text style={styles.texto}>
        {noticia.summary || "Sem resumo disponível."}
      </Text>

      {/* Fonte */}
      <Text style={styles.fonte}>
        Fonte: {noticia.news_site}
      </Text>

      {/* Link para matéria completa */}
      <Text
        style={styles.link}
        onPress={() => Linking.openURL(noticia.url)}
      >
        Leia a matéria completa →
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 15, backgroundColor: "#fff" },

  imgPrincipal: {
    width: "100%",
    height: 220,
    borderRadius: 10,
    marginBottom: 10,
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },

  texto: {
    fontSize: 16,
    color: "#333",
    marginBottom: 15,
  },

  fonte: {
    fontSize: 14,
    color: "#666",
    marginTop: 15,
    fontStyle: "italic",
  },

  link: {
    color: "#0066cc",
    fontSize: 16,
    marginTop: 20,
  },
});
