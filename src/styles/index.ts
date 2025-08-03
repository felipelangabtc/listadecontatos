import { createGlobalStyle } from "styled-components";
import styled from "styled-components";

export const GlobalStyle = createGlobalStyle`
  body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    background: #f9f9f9;
  }
      * {
    box-sizing: border-box;
  }
`;

export const Titulo = styled.h1`
  text-align: center;
`;

export const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 10px;
  width: 90%;
  margin: 0 auto;
  justify-content: center;

  @media (max-width: 768px) {
    width: 90%;
    grid-template-columns: 1fr;
    justify-content: center;
  }
`;

export const FormWrapper = styled.div`
  widgth: 100%;
  justify-content: center;
`;

export const ListWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;

  @media (max-width: 768px) {
    width: 100%;
    display: block;
    grid-template-columns: 1fr;
    justify-content: center;
  }
`;
