import React, { useState } from "react";
import { useDispatch } from "react-redux";

import { adicionarContato } from "../../store/reducers/contatos";
import { Form, Input, Button, Titulo } from "./styles";

let nextId = 1;

export const FormularioContato = () => {
  const dispatch = useDispatch();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nomeRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitosTelefone = telefone.replace(/\D/g, "");

    if (!nomeRegex.test(nome)) {
      alert("O nome deve conter apenas letras.");
      return;
    }
    if (!emailRegex.test(email)) {
      alert("Digite um e-mail válido.");
      return;
    }
    if (digitosTelefone.length !== 10 && digitosTelefone.length !== 11) {
      alert("Digite um telefone válido com DDD.");
      return;
    }

    dispatch(
      adicionarContato({ id: nextId.toString(), nome, email, telefone })
    );
    nextId++;
    setNome("");
    setEmail("");
    setTelefone("");
  };

  const formatoTelefone = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 11);
    if (digits.length <= 10) {
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3").trim();
    } else {
      return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3").trim();
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Titulo>Novo contato</Titulo>
      <Input
        placeholder="Nome Completo"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <Input
        placeholder="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <Input
        placeholder="Telefone"
        value={telefone}
        onChange={(e) => setTelefone(formatoTelefone(e.target.value))}
      />
      <Button type="submit">Adicionar Contato</Button>
    </Form>
  );
};
