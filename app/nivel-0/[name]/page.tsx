// export default function Page() {
//     return <div>Page 1</div> 
// }

import MeuNome from "@/app/components/MeuNome";
import { Hobbies } from "@/app/components/Hobbies";
import { Imagem } from "@/app/components/Imagem";
import Link from "next/link";

interface PageProps {
  params: {
    name: string;
  };
}

const Page = async ({ params }: PageProps) => {
  const { name } = await params;

  return (
    <div className="p-4 grid gap-y-4">
      <MeuNome name="Artanniel Fortes" age={42} birthDate={new Date(1984, 1, 6)} />
      <Hobbies />
      <Imagem />
      <ul>
        <li>
          <Link className="underline" href="/nivel-0">
            Voltar
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default Page