import Card from "./Card";
import { useMenu } from "../context/MenuContext";
import { getById } from "../context/MenuContext";

export function SignatureDishes() {
    const { signatures } = useMenu();
    const thatOneItem = getById(2);

    const mergedSignatures = [...thatOneItem, ...signatures];

    return(
        <div className="mb-[64px]">
            <div className="mb-[32px]">
                <div className="flex items-center justify-center mb-8">
                    <div className="h-px bg-[#8a9a5b] w-full" />
                    <h2 className="cormorant-garamond mx-4 bg-[#f5f2e9] px-2 text-4xl font-normal text-[#8a9a5b] whitespace-nowrap">
                        Signature Dishes
                    </h2>
                    <div className="h-px bg-[#8a9a5b] w-full" />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-8">
                {mergedSignatures.map((signature, index) => (
                    <Card key={index} menuItem={signature}/>
                ))}
            </div>
        </div>
    );
}