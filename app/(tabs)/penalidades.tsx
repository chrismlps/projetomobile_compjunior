import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import penalidadesData from '../../data/penalidades.json';

type Penalidade = {
  id: string;
  membro: string;
  motivo: string;
  data: string;
  status: string;
}

const CHAVE = '@zeus:penalidades';

export default function PenalidadesScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [penalidades, setPenalidades] = useState<Penalidade[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Penalidade | null>(null);
  const [membro, setMembro] = useState('');
  const [motivo, setMotivo] = useState('');
  const [data, setData] = useState('');
  const [status, setStatus] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setPenalidades(salvo ? JSON.parse(salvo) : penalidadesData);
      } catch {
        setPenalidades(penalidadesData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(penalidades));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (penalidades.length > 0) salvar();
  }, [penalidades]);

  function abrirEdicao(penalidade: Penalidade) {
    setEditando(penalidade);
    setMembro(penalidade.membro);
    setMotivo(penalidade.motivo);
    setData(penalidade.data);
    setStatus(penalidade.status);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setMembro(''); setMotivo(''); setData(''); setStatus('');
  }

  function salvar() {
    if (!membro || !motivo || !data) {
      Alert.alert('Atenção', 'Preencha pelo menos membro, motivo e data.');
      return;
    }

    if (editando) {
      setPenalidades(penalidades.map((p) =>
        p.id === editando.id ? { ...p, membro, motivo, data, status } : p
      ));
    } else {
      const novo: Penalidade = {
        id: Date.now().toString(),
        membro, motivo, data,
        status: status || 'Pendente',
      };
      setPenalidades([...penalidades, novo]);
    }

    fecharModal();
  }

  function deletarPenalidade(id: string) {
    Alert.alert('Deletar Penalidade', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setPenalidades(penalidades.filter((p) => p.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={penalidades}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: penalidades.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhuma penalidade cadastrada" icone="warning-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.membro}
            subtitulo={item.motivo}
            extra={item.data}
            status={item.status}
            onPress={() => router.push(`/penalidade/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarPenalidade(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Penalidade' : 'Nova Penalidade'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Membro" placeholderTextColor={cores.textoSubtitulo} value={membro} onChangeText={setMembro} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Motivo" placeholderTextColor={cores.textoSubtitulo} value={motivo} onChangeText={setMotivo} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Data (ex: 2026-05-10)" placeholderTextColor={cores.textoSubtitulo} value={data} onChangeText={setData} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Status (ex: Pendente)" placeholderTextColor={cores.textoSubtitulo} value={status} onChangeText={setStatus} />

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