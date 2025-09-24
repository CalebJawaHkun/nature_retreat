import { GlobalContextProvider } from "./dev/Contexts/GlobalContext";
import { SFXBGContextProvider } from "./dev/Contexts/SFXBGContext";
import CustomRouter from "./dev/Switch/CustomRouter";

import './dev/styles/GlobalStyles.css'

function App() {
  return (
    <GlobalContextProvider>
      <SFXBGContextProvider>
        <CustomRouter/>
      </SFXBGContextProvider>
    </GlobalContextProvider>
  );
}

export default App;
