import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

import UsuarioListScreen from "./src/screens/UsuarioListScreen";
import UsuarioFormScreen from "./src/screens/UsuarioFormScreen";
import TreinoListScreen from "./src/screens/TreinoListScreen";
import TreinoFormScreen from "./src/screens/TreinoFormScreen";
import ExercicioListScreen from "./src/screens/ExercicioListScreen";
import ExercicioFormScreen from "./src/screens/ExercicioFormScreen";
import { cores } from "./src/styles/cores";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          initialRouteName="UsuarioList"
          screenOptions={{
            headerStyle: { backgroundColor: cores.cabecalho },
            headerTintColor: "#FFF",
            headerTitleStyle: { fontWeight: "700" },
          }}
        >
          <Stack.Screen
            name="UsuarioList"
            component={UsuarioListScreen}
            options={{ title: "Registro de Treinos" }}
          />
          <Stack.Screen name="UsuarioForm" component={UsuarioFormScreen} />
          <Stack.Screen
            name="TreinoList"
            component={TreinoListScreen}
            options={({ route }) => ({ title: `Treinos · ${route.params.usuario.nome}` })}
          />
          <Stack.Screen name="TreinoForm" component={TreinoFormScreen} />
          <Stack.Screen
            name="ExercicioList"
            component={ExercicioListScreen}
            options={({ route }) => ({ title: `Exercícios · ${route.params.treino.nomeTreino}` })}
          />
          <Stack.Screen name="ExercicioForm" component={ExercicioFormScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}