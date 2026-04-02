import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";
import { PayPalAction } from "@/contexts/ChatContext"; // Importamos la interfaz que definimos antes

interface BuyBubbleProps {
    action: PayPalAction;
}

const clientId = 'AeTehhcYBnWbNM2Sls4hPvavtdtILtKpsCOPlBruFE6HTMHfHEFHWUbPiIbcJpR0KjqcxtYuI_Kt1Qam';

export default function BuyBubble({ action }: BuyBubbleProps) {
    const { model, price, carId } = action;

    return (
        <PayPalScriptProvider options={{ clientId }}>
            <div className="mt-4 p-3 bg-white rounded-md border border-gray-200 shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
                {/* Información del Vehículo */}
                <p className="text-xs font-bold mb-2 text-gray-600 uppercase tracking-wider">
                    Confirmar compra: {model}
                </p>
                <p className="text-lg font-bold text-blue-700 mb-3">
                    ${price.toLocaleString()}
                </p>

                {/* Integración de PayPal */}
                <PayPalButtons
                    style={{ layout: "vertical", height: 35 }}
                    createOrder={(data, actions) => {
                        return actions.order.create({
                            intent: "CAPTURE",
                            purchase_units: [
                                {
                                    reference_id: carId,
                                    amount: {
                                        currency_code: "USD",
                                        value: price.toString(),
                                    },
                                },
                            ],
                        });
                    }}
                    onApprove={async (data, actions) => {
                        if (actions.order) {
                            const details = await actions.order.capture();
                            const name = details?.payer?.name?.given_name ?? "Cliente";

                            alert(`¡Felicidades! Pago completado por ${name}`);

                            // Log para seguimiento técnico
                            console.log("Transacción exitosa para el auto ID:", carId);
                            console.log("Detalles del pago:", details);
                        }
                    }}
                    onError={(err) => {
                        console.error("Error en el proceso de pago de PayPal:", err);
                        alert("Hubo un problema al procesar el pago. Por favor, intenta de nuevo.");
                    }}
                />
            </div>
        </PayPalScriptProvider>
    );
}