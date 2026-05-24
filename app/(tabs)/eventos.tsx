import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import eventosData from '../../data/eventos.json';

type Evento = {
  id: string;
  nome: string;
  data: string;
  local: string;
  descricao: string;
}

const CHAVE = '@zeus:eventos';

export default function EventosScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Evento | null>(null);
  const [nome, setNome] = useState('');
  const [data, setData] = useState('');
  const [local, setLocal] = useState('');
  const [descricao, setDescricao] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setEventos(salvo ? JSON.parse(salvo) : eventosData);
      } catch {
        setEventos(eventosData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(eventos));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (eventos.length > 0) salvar();
  }, [eventos]);

  function abrirEdicao(evento: Evento) {
    setEditando(evento);
    setNome(evento.nome);
    setData(evento.data);
    setLocal(evento.local);
    setDescricao(evento.descricao);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setNome(''); setData(''); setLocal(''); setDescricao('');
  }

  function salvar() {
    if (!nome || !data || !local) {
      Alert.alert('Atenção', 'Preencha pelo menos nome, data e local.');
      return;
    }

    if (editando) {
      setEventos(eventos.map((e) =>
        e.id === editando.id ? { ...e, nome, data, local, descricao } : e
      ));
    } else {
      const novo: Evento = {
        id: Date.now().toString(),
        nome, data, local, descricao,
      };
      setEventos([...eventos, novo]);
    }

    fecharModal();
  }

  function deletarEvento(id: string) {
    Alert.alert('Deletar Evento', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setEventos(eventos.filter((e) => e.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={eventos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: eventos.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhum evento cadastrado" icone="calendar-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.nome}
            subtitulo={item.data}
            extra={item.local}
            onPress={() => router.push(`/evento/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarEvento(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Evento' : 'Novo Evento'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Nome" placeholderTextColor={cores.textoSubtitulo} value={nome} onChangeText={setNome} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Data (ex: 2026-06-01)" placeholderTextColor={cores.textoSubtitulo} value={data} onChangeText={setData} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Local" placeholderTextColor={cores.textoSubtitulo} value={local} onChangeText={setLocal} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Descrição" placeholderTextColor={cores.textoSubtitulo} value={descricao} onChangeText={setDescricao} />

            <TouchableOpacity style={[styles.botaoSalvar, { backgroundColor: cores.azulClaro }]} onPress={salvar}>
              <Text style={styles.botaoTexto}>{editando ? 'Atualizar' : 'Salvar'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.botaoCancelar} onPress={fecharModal}>
              <Text style={[styles.botaoCancelarTexto, { color: cores.textoSubtitulo }]}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  modalFundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 24 },
  modalBox: { borderRadius: 12, padding: 24, borderWidth: 1 },
  modalTitulo: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12, fontSize: 14 },
  botaoSalvar: { padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 8 },
  botaoTexto: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  botaoCancelar: { padding: 14, alignItems: 'center' },
  botaoCancelarTexto: { fontSize: 14 },
});