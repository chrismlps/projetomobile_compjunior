import { View, FlatList, StyleSheet, Alert, Modal, TextInput, Text, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTema } from '../../contexts/TemaContext';
import Card from '../../components/Card';
import BotaoAdicionar from '../../components/BotaoAdicionar';
import DicaInteracao from '../../components/DicaInteracao';
import ListaVazia from '../../components/ListaVazia';
import membrosData from '../../data/membros.json';

type Membro = {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
}

const CHAVE = '@zeus:membros';

export default function MembrosScreen() {
  const { cores } = useTema();
  const router = useRouter();
  const [membros, setMembros] = useState<Membro[]>([]);
  const [modalVisivel, setModalVisivel] = useState(false);
  const [editando, setEditando] = useState<Membro | null>(null);
  const [nome, setNome] = useState('');
  const [cargo, setCargo] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        setMembros(salvo ? JSON.parse(salvo) : membrosData);
      } catch {
        setMembros(membrosData);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    async function salvar() {
      try {
        await AsyncStorage.setItem(CHAVE, JSON.stringify(membros));
      } catch (e) {
        console.log('Erro ao salvar:', e);
      }
    }
    if (membros.length > 0) salvar();
  }, [membros]);

  function abrirEdicao(membro: Membro) {
    setEditando(membro);
    setNome(membro.nome);
    setCargo(membro.cargo);
    setEmail(membro.email);
    setTelefone(membro.telefone);
    setModalVisivel(true);
  }

  function fecharModal() {
    setModalVisivel(false);
    setEditando(null);
    setNome(''); setCargo(''); setEmail(''); setTelefone('');
  }

  function salvar() {
    if (!nome || !cargo || !email) {
      Alert.alert('Atenção', 'Preencha pelo menos nome, cargo e email.');
      return;
    }

    if (editando) {
      setMembros(membros.map((m) =>
        m.id === editando.id ? { ...m, nome, cargo, email, telefone } : m
      ));
    } else {
      const novo: Membro = {
        id: Date.now().toString(),
        nome, cargo, email, telefone,
      };
      setMembros([...membros, novo]);
    }

    fecharModal();
  }

  function deletarMembro(id: string) {
    Alert.alert('Deletar Membro', 'Tem certeza?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => setMembros(membros.filter((m) => m.id !== id)) },
    ]);
  }

  return (
    <View style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        data={membros}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: 16,
          paddingBottom: 100,
          flex: membros.length === 0 ? 1 : undefined,
        }}
        ListHeaderComponent={<DicaInteracao />}
        ListEmptyComponent={<ListaVazia mensagem="Nenhum membro cadastrado" icone="people-outline" />}
        renderItem={({ item }) => (
          <Card
            titulo={item.nome}
            subtitulo={item.cargo}
            extra={item.email}
            onPress={() => router.push(`/membro/${item.id}`)}
            onDoublePress={() => abrirEdicao(item)}
            onLongPress={() => deletarMembro(item.id)}
          />
        )}
      />

      <BotaoAdicionar onPress={() => setModalVisivel(true)} />

      <Modal visible={modalVisivel} animationType="slide" transparent>
        <View style={styles.modalFundo}>
          <View style={[styles.modalBox, { backgroundColor: cores.fundoModal, borderColor: cores.borda }]}>
            <Text style={[styles.modalTitulo, { color: cores.textoTitulo }]}>
              {editando ? 'Editar Membro' : 'Novo Membro'}
            </Text>

            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Nome" placeholderTextColor={cores.textoSubtitulo} value={nome} onChangeText={setNome} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Cargo" placeholderTextColor={cores.textoSubtitulo} value={cargo} onChangeText={setCargo} />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Email" placeholderTextColor={cores.textoSubtitulo} value={email} onChangeText={setEmail} keyboardType="email-address" />
            <TextInput style={[styles.input, { backgroundColor: cores.fundo, borderColor: cores.borda, color: cores.textoTitulo }]} placeholder="Telefone" placeholderTextColor={cores.textoSubtitulo} value={telefone} onChangeText={setTelefone} keyboardType="phone-pad" />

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