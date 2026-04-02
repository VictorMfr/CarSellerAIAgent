import { useChatContext } from "@/contexts/ChatContext";
import { IoSend } from "react-icons/io5";

import useUserInputController from "./controller"

export default function UserInput() {
    const { setUserInput, userInput, submitMessage } = useUserInputController();
    const { busy } = useChatContext(); // Usamos busy para deshabilitar la entrada

    return (
        <div className="w-full max-w-3xl mx-auto pb-8 px-4">
            <form 
                className={`relative flex items-center bg-gray-100 rounded-[28px] p-1.5 transition-all duration-200 shadow-sm focus-within:bg-white focus-within:ring-1 focus-within:ring-gray-200 focus-within:shadow-md ${busy ? 'opacity-60' : ''}`} 
                onSubmit={submitMessage}
            >
                <input
                    placeholder="¿Qué auto buscas hoy?"
                    className="flex-1 bg-transparent border-none outline-none py-3 px-6 text-gray-700 placeholder:text-gray-500 text-base"
                    value={userInput}
                    disabled={busy}
                    onChange={(e) => setUserInput(e.target.value)}
                />
                
                <button
                    type="submit"
                    disabled={!userInput.trim() || busy}
                    className="flex items-center justify-center w-11 h-11 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:bg-gray-300 disabled:text-gray-500 transition-all duration-200 shadow-sm active:scale-95"
                    title="Enviar mensaje"
                >
                    <IoSend/>
                </button>
            </form>
            <p className="text-[10px] text-gray-400 text-center mt-3 tracking-wide">
                El agente de ventas puede cometer errores. Verifica la información importante.
            </p>
        </div>
    )
}