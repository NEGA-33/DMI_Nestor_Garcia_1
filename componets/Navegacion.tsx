import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import Inicio from '../pages/Inicio'
import Transferencias from '../pages/Transferencias'
import Historico from '../pages/Historico'

export default function Navegacion() {
  const tab = createBottomTabNavigator();

  return (
    <NavigationContainer>
      <tab.Navigator>
        <tab.Screen name="Inicio" component={Inicio} />
        <tab.Screen name="Transferencias" component={Transferencias} />
        <tab.Screen name="Historico" component={Historico} />
      </tab.Navigator>
    </NavigationContainer>
  )
}