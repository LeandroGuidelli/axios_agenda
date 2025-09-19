import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function CompromissoItem({ compromisso, onRemover, onAlterarStatus, onEditar }) {
  // Cor do status
  const getStatusColor = (status) => {
    switch (status) {
      case "concluido": return "#4CAF50"; // verde
      case "pendente": return "#FFC107"; // amarelo
      case "agendado": return "#2196F3"; // azul
      default: return "#999";
    }
  };

  return (
    <View style={styles.item}>
      <Text style={[styles.itemTitulo, { color: getStatusColor(compromisso.status) }]}>
        {compromisso.titulo} - {compromisso.status}
      </Text>
      <Text>{compromisso.data} {compromisso.hora}</Text>
      <Text>{compromisso.anotacoes}</Text>

      <View style={styles.acoes}>
        <TouchableOpacity onPress={() => onAlterarStatus(compromisso.id, "concluido")}>
          <Text style={styles.botaoAcao}>✔</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onAlterarStatus(compromisso.id, "pendente")}>
          <Text style={styles.botaoAcao}>⏳</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onRemover(compromisso.id)}>
          <Text style={styles.botaoAcao}>🗑</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.botaoEditar} onPress={() => onEditar(compromisso)}>
          <Text style={styles.textoEditar}>Editar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 5,
    backgroundColor: "#f9f9f9",
    borderRadius: 5,
  },
  itemTitulo: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  acoes: {
    flexDirection: "row",
    marginTop: 5,
    gap: 10,
    alignItems: "center",
  },
  botaoAcao: {
    fontSize: 18,
    marginHorizontal: 5,
  },
  botaoEditar: {
    backgroundColor: "#2196F3",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 5,
  },
  textoEditar: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
