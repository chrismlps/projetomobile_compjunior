import { View, Image, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTema } from '../contexts/TemaContext';

export default function HomeScreen() {
  const router = useRouter();
  const { cores } = useTema();

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <Image
        source={require('../assets/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />
      <Text style={[styles.titulo, { color: cores.textoTitulo }]}>Zeus</Text>
      <Text style={[styles.subtitulo, { color: cores.textoSubtitulo }]}>
        Sistema interno da Comp Júnior
      </Text>

      <TouchableOpacity
        style={[styles.botao, { backgroundColor: cores.azulClaro }]}
        onPress={() => router.push('/(tabs)/membros')}
      >
        <Text style={styles.botaoTexto}>Entrar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 24,
  },
  titulo: {
    fontSize: 40,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  subtitulo: {
    fontSize: 14,
    marginTop: 8,
    marginBottom: 48,
    textAlign: 'center',
  },
  botao: {
    paddingVertical: 14,
    paddingHorizontal: 48,
    borderRadius: 12,
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});