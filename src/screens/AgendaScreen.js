import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Modal, Button } from "react-native";
import api from "../api";
import CompromissoItem from "../components/CompromissoItem";

export default function AgendaScreen() {
  const [compromissos, setCompromissos] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [anotacoes, setAnotacoes] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [status, setStatus] = useState("pendente");

  const [editing, setEditing] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  // Buscar compromissos
  const carregarCompromissos = async () => {
    try {
      const response = await api.get("/compromissos");
      setCompromissos(response.data);
    } catch (error) {
      console.log("Erro ao carregar compromissos:", error);
    }
  };

  // Adicionar compromisso
  const adicionarCompromisso = async () => {
    if (!titulo || !data || !hora) return;
    try {
      await api.post("/compromissos", { titulo, anotacoes, data, hora, status });
      setTitulo("");
      setAnotacoes("");
      setData("");
      setHora("");
      setStatus("pendente");
      carregarCompromissos();
    } catch (error) {
      console.log("Erro ao adicionar compromisso:", error);
    }
  };

  // Remover compromisso
  const removerCompromisso = async (id) => {
    try {
      await api.delete(`/compromissos/${id}`);
      carregarCompromissos();
    } catch (error) {
      console.log("Erro ao remover compromisso:", error);
    }
  };

  // Alterar status
  const alterarStatus = async (id, novoStatus) => {
    try {
      const compromisso = compromissos.find(c => c.id === id);
      if (!compromisso) return;
      await api.put(`/compromissos/${id}`, { ...compromisso, status: novoStatus });
      carregarCompromissos();
    } catch (error) {
      console.log("Erro ao alterar status:", error);
    }
  };

  // Abrir modal de edição
  const abrirEdicao = (compromisso) => {
    setEditing(compromisso.id);
    setTitulo(compromisso.titulo);
    setAnotacoes(compromisso.anotacoes);
    setData(compromisso.data);
    setHora(compromisso.hora);
    setModalVisible(true);
  };

  // Salvar alterações
  const salvarEdicao = async () => {
    try {
      const compromisso = compromissos.find(c => c.id === editing);
      if (!compromisso) return;

      await api.put(`/compromissos/${editing}`, {
        ...compromisso,
        titulo,
        anotacoes,
        data,
        hora
      });

      setModalVisible(false);
      setEditing(null);
      setTitulo("");
      setAnotacoes("");
      setData("");
      setHora("");
      carregarCompromissos();
    } catch (error) {
      console.log("Erro ao editar compromisso:", error);
    }
  };

  useEffect(() => {
    carregarCompromissos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>📅 Agenda de Compromissos</Text>

      {/* Formulário */}
      <TextInput
        placeholder="Título"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />
      <TextInput
        placeholder="Anotações"
        style={styles.input}
        value={anotacoes}
        onChangeText={setAnotacoes}
      />
      <TextInput
        placeholder="Data (AAAA-MM-DD)"
        style={styles.input}
        value={data}
        onChangeText={setData}
      />
      <TextInput
        placeholder="Hora (HH:MM)"
        style={styles.input}
        value={hora}
        onChangeText={setHora}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarCompromisso}>
        <Text style={styles.textoBotao}>Adicionar Compromisso</Text>
      </TouchableOpacity>

      {/* Lista */}
      <FlatList
        data={compromissos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CompromissoItem
            compromisso={item}
            onRemover={removerCompromisso}
            onAlterarStatus={alterarStatus}
            onEditar={abrirEdicao} // Passando função de editar
          />
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum compromisso cadastrado</Text>
        }
      />

      {/* Modal de edição */}
      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitulo}>Editar Compromisso</Text>

          <TextInput
            placeholder="Título"
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
          />
          <TextInput
            placeholder="Anotações"
            style={styles.input}
            value={anotacoes}
            onChangeText={setAnotacoes}
          />
          <TextInput
            placeholder="Data (AAAA-MM-DD)"
            style={styles.input}
            value={data}
            onChangeText={setData}
          />
          <TextInput
            placeholder="Hora (HH:MM)"
            style={styles.input}
            value={hora}
            onChangeText={setHora}
          />

          <TouchableOpacity style={styles.botao} onPress={salvarEdicao}>
          <Text style={styles.textoBotao}>Salvar Alterações</Text>
          </TouchableOpacity>

          <TouchableOpacity
          style={[styles.botao, { backgroundColor: "#999" }]} // cinza para cancelar
            onPress={() => {
              setModalVisible(false);
              setEditing(null);
              setTitulo("");
              setAnotacoes("");
              setData("");
              setHora("");
            }}
>
            <Text style={styles.textoBotao}>Cancelar</Text>
          </TouchableOpacity>


        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  titulo: { fontSize: 22, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 8,
    marginBottom: 10,
    borderRadius: 5,
  },
  botao: {
    backgroundColor: "#0066cc",
    padding: 12,
    borderRadius: 5,
    marginBottom: 20,
  },
  textoBotao: { color: "#fff", textAlign: "center", fontWeight: "bold" },
  empty: { textAlign: "center", marginTop: 20, color: "#666" },
  modalContainer: { flex: 1, padding: 20, justifyContent: "center" },
  modalTitulo: { fontSize: 20, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
});
