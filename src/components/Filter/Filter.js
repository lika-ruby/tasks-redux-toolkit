import styled from "styled-components";

export const FilterWrapper = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
`;

export const Button = styled.button`
  padding: 6px 12px;
  background-color: #f9f9f9;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;

  &:disabled {
    background-color: #e0e0e0;
    cursor: default;
  }

  &:not(:disabled):hover {
    background-color: #f0f0f0;
  }
`;
