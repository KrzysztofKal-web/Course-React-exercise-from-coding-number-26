import Page from './components/Page.jsx';
import ThemeContextProvider from './store/ThemeContextProvider.jsx';
function App() {
  return <ThemeContextProvider><Page /></ThemeContextProvider> 
}

export default App;
