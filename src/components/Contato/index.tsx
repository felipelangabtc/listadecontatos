import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { removerContato, editarContatos } from "../../store/reducers/contatos";
import { Contact } from "../../store/reducers/type";
import {
  Item,
  ButtonGroup,
  Input,
  Text,
  Button,
  ButtonRemover,
  ButtonSalvar,
  ButtonCancelar,
} from "./styles";

export const Contato: React.FC<{ contato: Contact }> = ({ contato }) => {
  const dispatch = useDispatch();
  const [estaEditando, setestaEditando] = useState(false);
  const [nome, setNome] = useState(contato.nome);
  const [email, setEmail] = useState(contato.email);
  const [telefone, setTelefone] = useState(contato.telefone);

  const formatarTelefone = (valor: string) => {
    const digitos = valor.replace(/\D/g, "").slice(0, 11);
    if (digitos.length <= 10) {
      return digitos.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").trim();
    } else {
      return digitos.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").trim();
    }
  };

  const salvarEdicao = () => {
    const nomeRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const telefoneDigitos = telefone.replace(/\D/g, "");

    if (!nomeRegex.test(nome)) {
      alert("O nome deve conter apenas letras. Ex: Nome Completo");
      return;
    }
    if (!emailRegex.test(email)) {
      alert("Digite um e-mail válido. Ex: email@email.com");
      return;
    }
    if (telefoneDigitos.length !== 10 && telefoneDigitos.length !== 11) {
      alert("Digite um telefone válido com DDD. Ex: (99) 99999-9999");
      return;
    }

    dispatch(editarContatos({ id: contato.id, nome, email, telefone }));
    setestaEditando(false);
  };

  return (
    <Item>
      {estaEditando ? (
        <>
          <Input
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Nome Completo"
          />
          <Input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-mail"
          />
          <Input
            value={telefone}
            onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
            placeholder="Telefone"
          />
          <ButtonGroup>
            <ButtonSalvar onClick={salvarEdicao}>Salvar</ButtonSalvar>
            <ButtonCancelar onClick={() => setestaEditando(false)}>
              Cancelar
            </ButtonCancelar>
          </ButtonGroup>
        </>
      ) : (
        <>
          <Text>
            <strong>Nome:</strong> {contato.nome}
          </Text>
          <Text>
            <strong>E-mail:</strong> {contato.email}
          </Text>
          <Text>
            <strong>Telefone:</strong> {contato.telefone}
          </Text>
          <ButtonGroup>
            <Button onClick={() => setestaEditando(true)}>Editar</Button>
            <ButtonRemover onClick={() => dispatch(removerContato(contato.id))}>
              Remover
            </ButtonRemover>
          </ButtonGroup>
        </>
      )}
    </Item>
  );
};
