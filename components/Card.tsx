import { Text, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../contexts/TemaContext';
import Avatar from './Avatar';
import Badge from './Badge';

type Props = {
  titulo: string;
  subtitulo?: string;
  extra?: string;
  status?: string;
  onPress?: () => void;
  onDoublePress?: () => void;
  onLongPress?: () => void;
}

export default function Card({ titulo, subtitulo, extra, status, onPress, onDoublePress, onLongPress }: Props) {
  const { cores } = useTema();

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <View style={styles.conteudo}>
        <Avatar nome={titulo} />

        <View style={styles.textos}>
          <Text style={[styles.titulo, { color: cores.textoTitulo }]}>{titulo}</Text>
          {subtitulo && <Text style={[styles.subtitulo, { color: cores.textoSubtitulo }]}>{subtitulo}</Text>}
          {extra && !status && <Text style={[styles.extra, { color: cores.azulClaro }]}>{extra}</Text>}
          {status && <Badge status={status} />}
        </View>

        <View style={styles.acoes}>
          {onDoublePress && (
            <TouchableOpacity
              onPress={onDoublePress}
              style={[styles.botaoAcao, { backgroundColor: cores.fundo }]}
            >
              <Ionicons name="pencil-outline" size={16} color={cores.verde} />
            </TouchableOpacity>
          )}
          {onLongPress && (
            <TouchableOpacity
              onPress={onLongPress}
              style={[styles.botaoAcao, { backgroundColor: cores.fundo }]}
            >
              <Ionicons name="trash-outline" size={16} color={cores.vermelho} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginHorizontal: 16,
    borderWidth: 1,
  },
  conteudo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  textos: {
    flex: 1,
  },
  titulo: { fontSize: 16, fontWeight: 'bold' },
  subtitulo: { fontSize: 14, marginTop: 4 },
  extra: { fontSize: 12, marginTop: 6 },
  acoes: {
    flexDirection: 'column',
    gap: 8,
  },
  botaoAcao: {
    padding: 6,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});