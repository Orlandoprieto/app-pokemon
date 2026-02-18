import AppRootContainer from "@modules/app-root/app-root-container";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const App = () => {
  return (
    <NavigationContainer>
      <SafeAreaView style={{ flex: 1 }}>
        <AppRootContainer />
      </SafeAreaView>
    </NavigationContainer>
  );
};

export default App;
