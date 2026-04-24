type Props = {
  message: string | null;
};

export default function ErrorMessage({ message }: Props) {
  if (!message) return null;

  return <div className="alert alert-danger">{message}</div>;
}
