import { newTracker, trackPageView, enableActivityTracking } from "@snowplow/browser-tracker";
import { LinkClickTrackingPlugin, enableLinkClickTracking } from "@snowplow/browser-plugin-link-click-tracking";
import { ButtonClickTrackingPlugin, enableButtonClickTracking } from "@snowplow/browser-plugin-button-click-tracking";
import { FormTrackingPlugin, enableFormTracking } from "@snowplow/browser-plugin-form-tracking";
import { SnowplowEcommercePlugin, trackTransaction } from '@snowplow/browser-plugin-snowplow-ecommerce';

// Initialize the tracker
newTracker("sp", "https://trial-ezqnx-nlawn.collector.snplow.net", {
    "appId": "supers-web-prod",
    "plugins": [
        LinkClickTrackingPlugin(),
        ButtonClickTrackingPlugin(),
        FormTrackingPlugin(),
        SnowplowEcommercePlugin()
    ],
    "platform": "web",
    "postPath": "/trial.ezqnx/bf9",
    "contexts": {
        "webPage": true,
        "session": true
    }
});

// Enable automatic tracking features
enableActivityTracking({
    "minimumVisitLength": 30,
    "heartbeatDelay": 10
});

enableButtonClickTracking();

enableLinkClickTracking();

enableFormTracking();

trackPageView();

type Product = {
    id: string,
    name: string,
    brand: string,
    category: string,
    price: number,
    inventory_status: string,
    currency: string,
    quantity: number,
}

type Transaction = {
    transaction_id: string;
    revenue: number;
    currency: string,
    payment_method: string,
    total_quantity: number,
    tax: number,
    shipping: number;
    products: Product[];
}

export function trackOrderCompleted_Snowplow(t: Transaction) {
    trackTransaction({
        transaction_id: t.transaction_id,
        revenue: t.revenue,
        currency: t.currency,
        payment_method: t.payment_method,
        total_quantity: t.total_quantity,
        tax: t.tax,
        shipping: t.shipping,
        products: t.products.map((p: Product) => ({
            id: p.id,
            name: p.name,
            brand: p.brand,
            category: p.category,
            price: p.price,
            inventory_status: p.inventory_status,
            currency: p.currency,
            quantity: p.quantity,
        })),
    });
}