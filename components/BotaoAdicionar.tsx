import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexts/TemaContext';

type Props = {
  onPress: () => void;
}

export default function BotaoAdicionar({ onPress }: Props) {
  const { cores } = useTema();

  return (
    <TouchableOpacity style={[styles.botao, { backgroundColor: cores.azulClaro }]} onPress={onPress}>
      <Text style={styles.texto}>+</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  texto: {
    fontSize: 32,
    color: '#fff',
    lineHeight: 36,
  },
});