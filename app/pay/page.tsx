'use client';

import { PayPalScriptProvider, PayPalButtons } from '@paypal/react-paypal-js';

const clientId = 'AeTehhcYBnWbNM2Sls4hPvavtdtILtKpsCOPlBruFE6HTMHfHEFHWUbPiIbcJpR0KjqcxtYuI_Kt1Qam'

export default function Pay() {
    return (
        <PayPalScriptProvider options={{ clientId }}>
            <PayPalButtons />
        </PayPalScriptProvider>
    );
}