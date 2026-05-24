import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';

type Evento = {
  id: string;
  nome: string;
  data: string;
  local: string;
  descricao: string;
}

export default function EventoDetalhe() {
  const { id } = useLocalSearchParams();
  const { cores } = useTema();
  const [evento, setEvento] = useState<Evento | null>(null);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem('@zeus:eventos');
        const lista: Evento[] = salvo ? JSON.parse(salvo) : [];
        setEvento(lista.find((e) => e.id === id) || null);
      } catch {
        setEvento(null);
      }
    }
    carregar();
  }, [id]);

  if (!evento) {
    return (
      <View style={[styles.container, { backgroundColor: cores.fundo }]}>
        <Text style={[styles.erro, { color: cores.textoSubtitulo }]}>Evento não encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <View style={[styles.card, { backgroundColor: cores.fundoCard, borderColor: cores.borda }]}>
        <Text style={[styles.nome, { color: cores.textoTitulo }]}>{evento.nome}</Text>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Data</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{evento.data}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Local</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{evento.local}</Text>
        </View>

        <View style={[styles.linha, { borderBottomColor: cores.borda }]}>
          <Text style={[styles.label, { color: cores.textoSubtitulo }]}>Descrição</Text>
          <Text style={[styles.valor, { color: cores.textoTitulo }]}>{evento.descricao}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  card: { borderRadius: 12, padding: 24, borderWidth: 1 },
  nome: { fontSize: 24, fontWeight: 'bold', marginBottom: 24 },
  linha: { marginBottom: 16, borderBottomWidth: 1, paddingBottom: 12 },
  label: { fontSize: 12, marginBottom: 4, textTransform: 'uppercase' },
  valor: { fontSize: 16 },
  erro: { fontSize: 16, textAlign: 'center', marginTop: 40 },
});