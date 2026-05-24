import { View, Text, StyleSheet } from 'react-native';
import { useTema } from '../contexts/TemaContext';

type Props = {
  nome: string;
  tamanho?: number;
}

function gerarCor(nome: string) {
  const cores = [
    '#4A6CF7', '#2ecc71', '#e74c3c', '#f39c12',
    '#9b59b6', '#1abc9c', '#e67e22', '#3498db',
  ];
  const index = nome.charCodeAt(0) % cores.length;
  return cores[index];
}

export default function Avatar({ nome, tamanho = 44 }: Props) {
  const { cores } = useTema();
  const iniciais = nome
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  const cor = gerarCor(nome);

  return (
    <View style={[styles.container, {
      width: tamanho,
      height: tamanho,
      borderRadius: tamanho / 2,
      backgroundColor: cor,
    }]}>
      <Text style={[styles.texto, { fontSize: tamanho * 0.35, color: '#fff' }]}>
        {iniciais}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  texto: {
    fontWeight: 'bold',
  },
});