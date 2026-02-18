import Text from "@components/atoms/text/text";

interface IndidcatorTitleProps {
  children: React.ReactNode;
}

const Title = ({ children }: IndidcatorTitleProps) => (
  <Text variant="h3">{children}</Text>
);

export default Title;
