import Card from "./Card";
import { useMenu } from "../context/MenuContext";

export function Desserts() {
    const { desserts } = useMenu();
    return(

        <div className="mb-[64px]">
            <div className="mb-[32px]">
                <div className="flex items-center justify-center mb-8">
                    <div className="h-px bg-[#8a9a5b] w-full" />
                    <h2 className="cormorant-garamond mx-4 bg-[#f5f2e9] px-2 text-4xl font-normal text-[#8a9a5b] whitespace-nowrap">
                        Desserts
                    </h2>
                    <div className="h-px bg-[#8a9a5b] w-full" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {desserts.map(dessert => (
                    <Card key={dessert.id} menuItem={dessert}/>
                ))}
            </div>
        </div>
    );
}