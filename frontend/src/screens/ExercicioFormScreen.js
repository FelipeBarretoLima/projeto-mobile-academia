import { useEffect, useState } from "react";
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { api, mensagemDeErro } from "../services/api";
import { avisar } from "../utils/alerts";
import { cores } from "../styles/cores";

// Aceita só dígitos e um separador decimal; troca vírgula por ponto.
function limparDecimal(texto) {
  const normalizado = texto.replace(",", ".").replace(/[^0-9.]/g, "");
  const [inteiro, ...resto] = normalizado.split(".");
  return resto.length ? `${inteiro}.${resto.join("")}` : inteiro;
}

// Converte o texto do campo em número; vazio vira null (o back-end avisa que é obrigatório).
function paraNumero(texto) {
  if (texto.trim() === "") return null;
  const numero = Number(texto);
  return Number.isNaN(numero) ? null : numero;
}

export default function ExercicioFormScreen({ route, navigation }) {
  const { treinoId, exercicio } = route.params; // exercicio undefined = cadastro novo
  const editando = Boolean(exercicio);

  const [nomeExercicio, setNomeExercicio] = useState(exercicio?.nomeExercicio ?? "");
  const [carga, setCarga] = useState(exercicio ? String(exercicio.carga) : "");
  const [totalSeries, setTotalSeries] = useState(exercicio ? String(exercicio.totalSeries) : "");
  const [repeticoes, setRepeticoes] = useState(exercicio ? String(exercicio.repeticoes) : "");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: editando ? "Editar exercício" : "Novo exercício" });
  }, [editando, navigation]);

  async function salvar() {
    setErro("");

    const dados = {
      nomeExercicio: nomeExercicio.trim(),
      carga: paraNumero(carga),
      totalSeries: paraNumero(totalSeries),
      repeticoes: paraNumero(repeticoes),
    };

    setSalvando(true);
    try {
      if (editando) {
        await api.put(`/treinos/${treinoId}/itens/${exercicio.id}`, dados);
        avisar("Sucesso", "Exercício atualizado com sucesso!");
      } else {
        await api.post(`/treinos/${treinoId}/itens`, dados);
        avisar("Sucesso", "Exercício cadastrado com sucesso!");
      }
      navigation.goBack();
    } catch (e) {
      setErro(mensagemDeErro(e, "Não foi possível salvar o exercício."));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView
      style={styles.tela}
      contentContainerStyle={styles.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      {erro ? (
        <View style={styles.caixaErro}>
          <Text style={styles.textoErro}>{erro}</Text>
        </View>
      ) : null}

      <Text style={styles.rotulo}>
        Exercício <Text style={styles.obrigatorio}>*</Text>
      </Text>
      <TextInput
        style={styles.campo}
        value={nomeExercicio}
        onChangeText={setNomeExercicio}
        placeholder="Ex.: Supino reto"
        placeholderTextColor={cores.textoSecundario}
        maxLength={100}
      />

      <Text style={styles.rotulo}>
        Carga (kg) <Text style={styles.obrigatorio}>*</Text>
      </Text>
      <TextInput
        style={styles.campo}
        value={carga}
        onChangeText={(texto) => setCarga(limparDecimal(texto))}
        placeholder="Ex.: 62,5"
        placeholderTextColor={cores.textoSecundario}
        keyboardType="decimal-pad"
        maxLength={7}
      />

      <View style={styles.linha}>
        <View style={styles.coluna}>
          <Text style={styles.rotulo}>
            Séries <Text style={styles.obrigatorio}>*</Text>
          </Text>
          <TextInput
            style={styles.campo}
            value={totalSeries}
            onChangeText={(texto) => setTotalSeries(texto.replace(/\D/g, ""))}
            placeholder="Ex.: 4"
            placeholderTextColor={cores.textoSecundario}
            keyboardType="number-pad"
            maxLength={2}
          />
        </View>

        <View style={styles.espaco} />

        <View style={styles.coluna}>
          <Text style={styles.rotulo}>
            Repetições <Text style={styles.obrigatorio}>*</Text>
          </Text>
          <TextInput
            style={styles.campo}
            value={repeticoes}
            onChangeText={(texto) => setRepeticoes(texto.replace(/\D/g, ""))}
            placeholder="Ex.: 10"
            placeholderTextColor={cores.textoSecundario}
            keyboardType="number-pad"
            maxLength={3}
          />
        </View>
      </View>

      <Text style={styles.legenda}>* campos obrigatórios</Text>

      <Pressable
        style={[styles.botaoSalvar, salvando && styles.botaoDesativado]}
        onPress={salvar}
        disabled={salvando}
      >
        <Text style={styles.botaoSalvarTexto}>{salvando ? "Salvando..." : "Salvar"}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  conteudo: {
    padding: 16,
    paddingBottom: 40,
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
  rotulo: {
    fontSize: 14,
    fontWeight: "600",
    color: cores.texto,
    marginTop: 14,
    marginBottom: 6,
  },
  obrigatorio: {
    color: cores.perigo,
  },
  campo: {
    backgroundColor: cores.cartao,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: cores.texto,
  },
  linha: {
    flexDirection: "row",
  },
  coluna: {
    flex: 1,
  },
  espaco: {
    width: 12,
  },
  legenda: {
    color: cores.textoSecundario,
    fontSize: 12,
    marginTop: 12,
  },
  botaoSalvar: {
    marginTop: 24,
    backgroundColor: cores.primaria,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  botaoDesativado: {
    opacity: 0.6,
  },
  botaoSalvarTexto: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
  },
});