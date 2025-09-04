export interface ButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'small' | 'medium' | 'large';
  style?: any;
}

export interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address';
  secureTextEntry?: boolean;
  error?: string;
  style?: any;
}

export interface UtilityCardProps {
  title: string;
  description: string;
  icon: string;
  onPress: () => void;
  style?: any;
}

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForOperand: boolean;
}

export interface UnitConverterState {
  fromUnit: string;
  toUnit: string;
  inputValue: string;
  result: string;
  category: 'length' | 'weight' | 'temperature';
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface TimerState {
  time: number;
  isRunning: boolean;
  mode: 'stopwatch' | 'timer';
}