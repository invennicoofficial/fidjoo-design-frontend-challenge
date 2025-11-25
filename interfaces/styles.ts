export interface StyleCardProps {
  idx: number;
  id: string;
  name: string;
  image: string;
  display_name: string;
  onPress?: () => void;
  isSelected?: boolean;
}
export interface Style {
  idx: number;
  id: string;
  created_at: string;
  updated_at: string;
  name: string;
  description: string;
  image: string;
  animation: null;
  type: string;
  display_name: string;
  style: null;
  explanation: null;
}
