import { useSelector } from "react-redux";
import { RootState } from "./store";
import { FormularioContato } from "./components/FormularioContato";
import { Contato } from "./components/Contato";
import { GlobalStyle, Titulo } from "./styles/index";
import { Container, FormWrapper, ListWrapper } from "./styles/index";

const App = () => {
  const contacts = useSelector((state: RootState) => state.contacts);

  return (
    <>
      <GlobalStyle />
      <Titulo>Projeto EBAC - Lista de Contatos</Titulo>
      <Container>
        <FormWrapper>
          <FormularioContato />
        </FormWrapper>
        <ListWrapper>
          {contacts.map((contato) => (
            <Contato key={contato.id} contato={contato} />
          ))}
        </ListWrapper>
      </Container>
    </>
  );
};

export default App;
