import { useEffect, useState } from "react";
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { api, mensagemDeErro } from "../services/api";
import { avisar } from "../utils/alerts";
import { isoParaBr, brParaIso, mascaraData, hojeBr } from "../utils/datas";
import { cores } from "../styles/cores";

export default function TreinoFormScreen({ route, navigation }) {
  const { usuarioId, treino } = route.params; // treino undefined = cadastro novo
  const editando = Boolean(treino);

  const [data, setData] = useState(editando ? isoParaBr(treino.date) : hojeBr());
  const [nomeTreino, setNomeTreino] = useState(treino?.nomeTreino ?? "");
  const [observacoes, setObservacoes] = useState(treino?.observacoes ?? "");
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    navigation.setOptions({ title: editando ? "Editar treino" : "Novo treino" });
  }, [editando, navigation]);

  async function salvar() {
    setErro("");

    // Data vazia vai como null (o back-end responde "A data do treino é obrigatória.").
    // Data preenchida mas inválida é barrada aqui mesmo.
    let dataIso = null;
    if (data.trim() !== "") {
      dataIso = brParaIso(data);
      if (!dataIso) {
        setErro("Data inválida. Use o formato DD/MM/AAAA.");
        return;
      }
    }

    const dados = {
      date: dataIso,
      nomeTreino: nomeTreino.trim(),
      observacoes: observacoes.trim() || null, // campo opcional: vazio vira null
    };

    setSalvando(true);
    try {
      if (editando) {
        await api.put(`/usuarios/${usuarioId}/treinos/${treino.id}`, dados);
        avisar("Sucesso", "Treino atualizado com sucesso!");
      } else {
        await api.post(`/usuarios/${usuarioId}/treinos`, dados);
        avisar("Sucesso", "Treino cadastrado com sucesso!");
      }
      navigation.goBack();
    } catch (e) {
      setErro(mensagemDeErro(e, "Não foi possível salvar o treino."));
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={styles.tela} contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
      {erro ? (
        <View style={styles.caixaErro}>
          <Text style={styles.textoErro}>{erro}</Text>
        </View>
      ) : null}

      <Text style={styles.rotulo}>
        Data <Text style={styles.obrigatorio}>*</Text>
      </Text>
      <TextInput
        style={styles.campo}
        value={data}
        onChangeText={(texto) => setData(mascaraData(texto))}
        placeholder="DD/MM/AAAA"
        placeholderTextColor={cores.textoSecundario}
        keyboardType="number-pad"
        maxLength={10}
      />

      <Text style={styles.rotulo}>
        Nome do treino <Text style={styles.obrigatorio}>*</Text>
      </Text>
      <TextInput
        style={styles.campo}
        value={nomeTreino}
        onChangeText={setNomeTreino}
        placeholder="Ex.: Treino A - Peito e tríceps"
        placeholderTextColor={cores.textoSecundario}
        maxLength={100}
      />

      <Text style={styles.rotulo}>
        Observações <Text style={styles.opcional}>(opcional)</Text>
      </Text>
      <TextInput
        style={[styles.campo, styles.campoMultilinha]}
        value={observacoes}
        onChangeText={setObservacoes}
        placeholder="Ex.: Treino leve, dor no ombro..."
        placeholderTextColor={cores.textoSecundario}
        multiline
        maxLength={255}
        textAlignVertical="top"
      />
      <Text style={styles.contador}>{observacoes.length}/255</Text>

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
  opcional: {
    color: cores.textoSecundario,
    fontWeight: "400",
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
  campoMultilinha: {
    minHeight: 90,
  },
  contador: {
    alignSelf: "flex-end",
    fontSize: 12,
    color: cores.textoSecundario,
    marginTop: 4,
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