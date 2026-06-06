import { FC } from "react";

const hobbies = ["Praia", "Familia", "Esporte"];
const Hobbies = () => {
    return (
        <div>
            <p>Estes são os meus hobbies!</p>
            <ul className="list-disc pl-10">
                <li>Praia</li>
                <li>Familia</li>
                <li>Esporte</li>
            </ul>
        </div>
    )
}

export default Hobbies