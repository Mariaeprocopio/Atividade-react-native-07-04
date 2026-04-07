import React from "react";
import { StyleSheet, View } from "react-native";

type MeuCabecalhoProps = {
  children: React.ReactNode;
};

const MeuCabecalho = ({ children }: MeuCabecalhoProps) => {
  return <View style={estilo.cabecalho}>{children}</View>;
};

const estilo = StyleSheet.create({
  cabecalho: {
    width: "100%",
    height: 120,
    backgroundColor: "#ec6dd1",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default MeuCabecalho;
