import { useCallback, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { api, mensagemDeErro } from "../services/api";
import { avisar, confirmarExclusao } from "../utils/alerts";
import ExercicioItem from "../components/ExercicioItem";
import { cores } from "../styles/cores";

export default function ExercicioListScreen({ route, navigation }) {
  const { treino } = route.params; // treino escolhido na tela anterior
  const insets = useSafeAreaInsets();

  const [exercicios, setExercicios] = useState([]);
  const [textoBusca, setTextoBusca] = useState("");
  const [filtro, setFiltro] = useState("");
  const [direcao, setDirecao] = useState("asc"); // "asc" = A → Z
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");

  // Recarrega ao ganhar foco e sempre que a busca ou a ordenação mudam
  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        setCarregando(true);
        setErro("");
        try {
          const resposta = await api.get(`/treinos/${treino.id}/itens`, {
            params: { busca: filtro || undefined, direcao },
          });
          setExercicios(resposta.data);
        } catch (e) {
          setErro(mensagemDeErro(e, "Não foi possível carregar os exercícios."));
        } finally {
          setCarregando(false);
        }
      }
      carregar();
    }, [treino.id, filtro, direcao])
  );

  function buscar() {
    setFiltro(textoBusca.trim());
  }

  function limparBusca() {
    setTextoBusca("");
    setFiltro("");
  }

  function alternarOrdem() {
    setDirecao((atual) => (atual === "asc" ? "desc" : "asc"));
  }

  function excluir(exercicio) {
    confirmarExclusao(`Excluir o exercício "${exercicio.nomeExercicio}"?`, async () => {
      try {
        await api.delete(`/treinos/${treino.id}/itens/${exercicio.id}`);
        setExercicios((lista) => lista.filter((e) => e.id !== exercicio.id));
        avisar("Sucesso", "Exercício excluído com sucesso!");
      } catch (e) {
        avisar("Erro", mensagemDeErro(e, "Não foi possível excluir o exercício."));
      }
    });
  }

  return (
    <SafeAreaView style={styles.tela} edges={["bottom"]}>
      <View style={styles.barraBusca}>
        <TextInput
          style={styles.campoBusca}
          placeholder="Pesquisar exercício por nome"
          placeholderTextColor={cores.textoSecundario}
          value={textoBusca}
          onChangeText={setTextoBusca}
          onSubmitEditing={buscar}
          returnKeyType="search"
        />
        <Pressable style={styles.botaoBuscar} onPress={buscar}>
          <Text style={styles.botaoBuscarTexto}>Buscar</Text>
        </Pressable>
      </View>

      <View style={styles.linhaOrdem}>
        <Text style={styles.rotuloOrdem}>Ordenar por nome:</Text>
        <Pressable style={styles.botaoOrdem} onPress={alternarOrdem}>
          <Text style={styles.botaoOrdemTexto}>
            {direcao === "asc" ? "A → Z" : "Z → A"}
          </Text>
        </Pressable>
      </View>

      {filtro ? (
        <Pressable onPress={limparBusca}>
          <Text style={styles.filtroAtivo}>
            Resultados para "{filtro}" · <Text style={styles.limpar}>Limpar</Text>
          </Text>
        </Pressable>
      ) : null}

      {erro ? (
        <View style={styles.caixaErro}>
          <Text style={styles.textoErro}>{erro}</Text>
        </View>
      ) : null}

      {carregando ? (
        <ActivityIndicator size="large" color={cores.primaria} style={styles.carregando} />
      ) : (
        <FlatList
          data={exercicios}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
          renderItem={({ item }) => (
            <ExercicioItem
              exercicio={item}
              onEditar={() =>
                navigation.navigate("ExercicioForm", { treinoId: treino.id, exercicio: item })
              }
              onExcluir={() => excluir(item)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.vazio}>
              {filtro ? "Nenhum exercício encontrado." : "Nenhum exercício cadastrado."}
            </Text>
          }
        />
      )}

      <Pressable
        style={[styles.botaoNovo, { bottom: insets.bottom + 16 }]}
        onPress={() => navigation.navigate("ExercicioForm", { treinoId: treino.id })}
      >
        <Text style={styles.botaoNovoTexto}>+ Novo exercício</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
    paddingHorizontal: 16,
  },
  barraBusca: {
    flexDirection: "row",
    marginTop: 14,
    marginBottom: 8,
  },
  campoBusca: {
    flex: 1,
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: cores.texto,
  },
  botaoBuscar: {
    marginLeft: 8,
    backgroundColor: cores.cabecalho,
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  botaoBuscarTexto: {
    color: "#FFF",
    fontWeight: "600",
  },
  linhaOrdem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  rotuloOrdem: {
    color: cores.textoSecundario,
  },
  botaoOrdem: {
    borderWidth: 1,
    borderColor: cores.primaria,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  botaoOrdemTexto: {
    color: cores.primariaEscura,
    fontWeight: "600",
  },
  filtroAtivo: {
    color: cores.textoSecundario,
    marginBottom: 8,
  },
  limpar: {
    color: cores.primariaEscura,
    fontWeight: "600",
  },
  caixaErro: {
    backgroundColor: cores.erroFundo,
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  textoErro: {
    color: cores.perigo,
  },
  carregando: {
    marginTop: 40,
  },
  vazio: {
    textAlign: "center",
    color: cores.textoSecundario,
    marginTop: 40,
  },
  botaoNovo: {
    position: "absolute",
    left: 16,
    right: 16,
    backgroundColor: cores.primaria,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  botaoNovoTexto: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});