import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexts/TemaContext';

type Props = {
  mensagem?: string;
  icone?: keyof typeof Ionicons.glyphMap;
}

export default function ListaVazia({ mensagem = 'Nenhum item cadastrado', icone = 'folder-open-outline' }: Props) {
  const { cores } = useTema();

  return (
    <View style={styles.container}>
      <Ionicons name={icone} size={64} color={cores.borda} />
      <Text style={[styles.texto, { color: cores.textoSubtitulo }]}>{mensagem}</Text>
      <Text style={[styles.dica, { color: cores.borda }]}>Toque no + para adicionar</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
    gap: 12,
  },
  texto: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  dica: {
    fontSize: 13,
  },
});