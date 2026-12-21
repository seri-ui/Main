import styled from "styled-components";
import { scrollbarStyles } from "../../styles/scrollbar.js";

export const ScrollArea = styled.div`
  min-width: 0;
  min-height: 0;
  overflow-x: ${({ $horizontal }) => ($horizontal ? "auto" : "hidden")};
  overflow-y: ${({ $horizontal }) => ($horizontal ? "hidden" : "auto")};
  ${({ $size }) => scrollbarStyles($size)}
`;
