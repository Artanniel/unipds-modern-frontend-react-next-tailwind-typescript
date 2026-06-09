import { Contador } from "../components/Contador";
import Link from "next/link";

const Page = () => {
    return (
        <>
            <ul>
                <li>
                    <h1><Contador /></h1>
                    <Link className="underline" href="/">
                        Voltar
                    </Link>
                </li>
            </ul>
        </>
    )
}

export default Page