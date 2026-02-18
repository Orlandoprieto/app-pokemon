import { ActivityIndicator } from "react-native";

interface LoaderProps {
  isLoading: boolean;
}

const Loader = ({ isLoading }: LoaderProps) => {
  if (!isLoading) {
    return null;
  }

  return <ActivityIndicator size="large" />;
};

export default Loader;
