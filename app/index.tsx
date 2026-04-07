import { View, StyleSheet, Text, TextInput, Button, Image } from "react-native";
import MeuBotao from "@/components/MeuBotao/MeuBotao";
import MeuCabecalho from "@/components/MeuCabecalho/MeuCabecalho";
import MeuCampoTexto from "@/components/MeuCampoTexto/MeuCampoTexto";

const App = () => {
  return (
    <View style={styles.container}>
      <MeuCabecalho>
        <Image
          source={{
            uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzDxZxjtPbk1sKWDEkPX3_UoNDOlsGrKQLdA&s.png",
          }}
          style={styles.logo}
        />
      </MeuCabecalho>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <MeuCampoTexto>
          <TextInput placeholder="Digite seu email" style={styles.input} />
        </MeuCampoTexto>

        <Text style={styles.label}>Senha</Text>
        <MeuCampoTexto>
          <TextInput placeholder="Digite sua senha" style={styles.input} />
        </MeuCampoTexto>

        <MeuBotao>
          <Button title="Entrar" color="#ff4da6" />
        </MeuBotao>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e88fda",
  },
  form: {
    padding: 20,
    marginTop: 40,
    gap: 15,
  },
  label: {
    color: "#fff",
  },
  input: {
    color: "#fff",
  },
  logo: {
    width: 100,
    height: 100,
  },
});

export default App;
