import React from "react";
import { StyleSheet, View } from "react-native";

type MeuBotaoProps = {
  children: React.ReactNode;
};

const MeuBotao = ({ children }: MeuBotaoProps) => {
  return <View style={estilo.botao}>{children}</View>;
};

const estilo = StyleSheet.create({
  botao: {
    width: "100%",
    backgroundColor: "#f438ac",
    borderRadius: 20,
    padding: 10,
    alignItems: "center",
  },
});

export default MeuBotao;
