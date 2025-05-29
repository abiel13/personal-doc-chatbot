import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <SignIn
      appearance={{
        elements: {
          cardBox: {
            height: "600px",
            width: "500px",
          },
          card: {
            height: "600px",
            width: "500px",
          },
          
        },
      }}
    />
  );
}
