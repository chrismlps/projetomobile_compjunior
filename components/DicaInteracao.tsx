import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexts/TemaContext';

export default function DicaInteracao() {
  const { cores } = useTema();

  return (
    <View style={[styles.container, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
      <View style={styles.linha}>
        <Ionicons name="hand-left-outline" size={16} color={cores.azulClaro} />
        <Text style={[styles.texto, { color: cores.textoSubtitulo }]}>Toque para ver detalhes</Text>
      </View>
      <View style={styles.linha}>
        <Ionicons name="pencil-outline" size={16} color={cores.verde} />
        <Text style={[styles.texto, { color: cores.textoSubtitulo }]}>Toque no lápis para editar</Text>
      </View>
      <View style={styles.linha}>
        <Ionicons name="trash-outline" size={16} color={cores.vermelho} />
        <Text style={[styles.texto, { color: cores.textoSubtitulo }]}>Toque na lixeira para deletar</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    gap: 6,
  },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  texto: {
    fontSize: 12,
  },
});