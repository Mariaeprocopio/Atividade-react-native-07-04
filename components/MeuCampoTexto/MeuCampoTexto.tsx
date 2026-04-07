import React from "react";
import { StyleSheet, View } from "react-native";

type MeuCampoTextoProps = {
  children: React.ReactNode;
};

const MeuCampoTexto = ({ children }: MeuCampoTextoProps) => {
  return <View style={estilo.campo}>{children}</View>;
};

const estilo = StyleSheet.create({
  campo: {
    width: "100%",
    backgroundColor: "#fc10a2",
    borderRadius: 20,
    padding: 15,
  },
});

export default MeuCampoTexto;
