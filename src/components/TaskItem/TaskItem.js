import styled from "styled-components";

export const Li = styled.li`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  background-color: #fafafa;
  border-bottom: 1px solid #eee;
`;

export const Text = styled.p`
  flex: 1;
  margin: 0;
`;

export const Button = styled.button`
  padding: 4px 8px;
  background-color: #f0f0f0;
  border: 1px solid #ccc;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #e0e0e0;
  }
`;

export const Checkbox = styled.input`
  cursor: pointer;
`;
