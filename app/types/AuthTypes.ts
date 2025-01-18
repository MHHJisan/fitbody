export interface InputFieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
}

export interface ButtonProps {
  onPress: () => void;
  children: React.ReactNode;
}
