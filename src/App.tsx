import Header from "./components/Header";
import Contatos from "./pages/Contatos/Contatos";
import Hero from "./pages/Hero/Hero";
import Projetos from "./pages/Projetos/Projetos";
import Sobre from "./pages/Sobre/Sobre";

function App() {
  return (
    <>
      <Header />
      <main>
        <section id="Main">{Hero}</section>
        <section id="Sobre">{Sobre}</section>
        <section id="projetos">{Projetos}</section>
        <section id="Contatos">{Contatos}</section>
      </main>
      
    </>
  );
}

export default App;
