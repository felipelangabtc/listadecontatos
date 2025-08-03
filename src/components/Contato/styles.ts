import styled from "styled-components";

export const Item = styled.div`
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid #ccc;
  border-radius: 8px;
  margin-bottom: 8px;
  background: white;
`;

export const ButtonGroup = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 8px;
`;

export const Input = styled.input`
  margin-bottom: 8px;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

export const Text = styled.p`
  margin: 8px 0;
`;

export const Button = styled.button`
  padding: 8px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

export const ButtonSalvar = styled.button`
  padding: 8px;
  background-color: #00b012ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

export const ButtonRemover = styled.button`
  padding: 8px;
  background-color: #ff0000ff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;

export const ButtonCancelar = styled.button`
  padding: 8px;
  background-color: #3f3f3fff;
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
`;
