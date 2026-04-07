import React from "react";
import { StyleSheet, TouchableOpacity, Text } from "react-native";

type MeuBotaoProps = {
  children: React.ReactNode;
};

const MeuBotao = ({ children }: MeuBotaoProps) => {
  return (
    <TouchableOpacity style={styles.botao} onPress={() => {}}>
      <Text style={styles.texto}>Entrar</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  botao: {
    width: "100%",
    backgroundColor: "#ff4da6",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  texto: {
    color: "#fff",
    fontSize: 16,
  },
});

export default MeuBotao;
