import { View, Text, Pressable, StyleSheet } from "react-native";
import { cores } from "../styles/cores";

// Mostra a carga no padrão brasileiro: 62.5 -> "62,5"
function formatarCarga(carga) {
  return String(Number(carga)).replace(".", ",");
}

export default function ExercicioItem({ exercicio, onEditar, onExcluir }) {
  return (
    <View style={styles.cartao}>
      <View style={styles.info}>
        <Text style={styles.nome}>{exercicio.nomeExercicio}</Text>

        <View style={styles.detalhes}>
          <View style={styles.selo}>
            <Text style={styles.seloTexto}>{formatarCarga(exercicio.carga)} kg</Text>
          </View>
          <View style={styles.selo}>
            <Text style={styles.seloTexto}>
              {exercicio.totalSeries} × {exercicio.repeticoes}
            </Text>
          </View>
        </View>
        <Text style={styles.legenda}>séries × repetições</Text>
      </View>

      <View style={styles.acoes}>
        <Pressable onPress={onEditar} style={styles.botaoAcao}>
          <Text style={styles.textoEditar}>Editar</Text>
        </Pressable>
        <Pressable onPress={onExcluir} style={styles.botaoAcao}>
          <Text style={styles.textoExcluir}>Excluir</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: cores.cartao,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: "600",
    color: cores.texto,
  },
  detalhes: {
    flexDirection: "row",
    marginTop: 8,
  },
  selo: {
    backgroundColor: cores.fundo,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 6,
  },
  seloTexto: {
    fontSize: 13,
    fontWeight: "600",
    color: cores.primariaEscura,
  },
  legenda: {
    fontSize: 11,
    color: cores.textoSecundario,
    marginTop: 4,
  },
  acoes: {
    flexDirection: "row",
  },
  botaoAcao: {
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  textoEditar: {
    color: cores.primariaEscura,
    fontWeight: "600",
  },
  textoExcluir: {
    color: cores.perigo,
    fontWeight: "600",
  },
});