import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexts/TemaContext';

type Props = {
  status: string;
}

export default function Badge({ status }: Props) {
  const { cores } = useTema();

  const cor =
    status === 'Aprovado' || status === 'Concluído' || status === 'Resolvida' ? cores.verde :
    status === 'Em andamento' ? cores.azulClaro :
    cores.vermelho;

  return (
    <View style={[styles.badge, { backgroundColor: cor + '22', borderColor: cor }]}>
      <Text style={[styles.texto, { color: cor }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 1,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  texto: {
    fontSize: 11,
    fontWeight: 'bold',
  },
});