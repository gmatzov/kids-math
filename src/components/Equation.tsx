import { formatEquation } from '../generate';
import type { Equation as Problem } from '../types';

type EquationProps = {
  equation: Problem;
  reveal?: boolean;
};

export default function Equation({ equation, reveal = false }: EquationProps) {
  return <p className="equation">{formatEquation(equation, reveal)}</p>;
}
