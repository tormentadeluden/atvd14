import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Noticias from './src/Noticias';
import DetalheNoticia from './src/DetalheNoticia';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Noticias" 
          component={Noticias} 
          options={{ title: "Últimas Notícias" }}
        />

        <Stack.Screen 
          name="Detalhe" 
          component={DetalheNoticia} 
          options={{ title: "Notícia" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
