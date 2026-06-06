// export default function Page() {
//     return <div>Page 1</div> 
// }

import MeuNome from "@/app/components/MeuNome";
import Hobbies from "@/app/components/Hobbies";
const Page = () => {
  return (
    <>
      <MeuNome name="Artanniel Fortes" age={42} birthDate={new Date(1984, 1, 6)} />
      <Hobbies />
    </>
  )
}

export default Page