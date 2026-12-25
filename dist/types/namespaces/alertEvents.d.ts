/**
 * Alert events shared by `alert()`, `alertcondition()` and the order fills of strategies.
 *
 * TradingView triggers alerts on the realtime bar only; `setAlertMode('all')` lets PineTS emit them on
 * every bar. Messages may hold placeholders (`{{close}}`, `{{plot("RSI")}}`, `{{strategy.order.price}}`,
 * ...), replaced once the bar's script has run, so plot placeholders see the bar's plotted values.
 */
export interface AlertEvent {
    type: 'alert' | 'alertcondition' | 'order_fill';
    id: string;
    message: string;
    title?: string;
    freq?: string;
    /** order_fill: the order's `alert_message` (empty when none was given). */
    alert_message?: string;
    /** order_fill: the executed order, as the `{{strategy.order.*}}` placeholders report it. */
    order?: {
        id: string;
        action: 'buy' | 'sell';
        contracts: number;
        price: number;
        comment: string;
    };
    /** order_fill: the strategy position after the fill (signed). */
    position_size?: number;
    /** order_fill: the strategy position before the fill (signed). */
    prev_position_size?: number;
    bar_index: number;
    time: number;
}
/**
 * Whether alert events fire on the current bar: every bar in 'all' mode; otherwise the last bar, and in live
 * updates every bar from the one that was forming when they began. A live bar is executed once more with its
 * final values when the next bar arrives: that execution is its close, where `freq_once_per_bar_close` alerts
 * (and every alert() of a strategy without calc_on_every_tick) fire.
 */
export declare function alertsFireOnBar(context: any): boolean;
/** Record an alert event; its message is rendered from `template` at the end of the bar. */
export declare function pushAlert(context: any, event: AlertEvent, template?: string, vars?: Record<string, string>): void;
/** Replace the placeholders of the alerts emitted on this bar. Called after the bar's script ran. */
export declare function renderBarAlerts(context: any): void;
/**
 * One left-to-right pass: substituted values are not scanned again, so an `alert_message` holding
 * `{{close}}` is sent as written (TradingView expands placeholders in the alert's message, not in
 * the `alert_message` argument). Unknown placeholders are left as they are.
 */
export declare function renderPlaceholders(context: any, template: string, vars?: Record<string, string>): string;
/**
 * An order fill of the broker emulator. TradingView triggers a strategy's order-fill alert on each fill
 * (on realtime bars), unless the order was created with `disable_alert = true`. The `alert_message`
 * replaces `{{strategy.order.alert_message}}` in the alert's message: the script's
 * `//@strategy_alert_message` annotation when present, else the dialog's default message.
 */
export declare function orderFillAlert(context: any, fill: {
    id: string;
    direction: number;
    qty: number;
    price: number;
    comment?: string;
    alertMessage?: string;
    disabled?: boolean;
}): void;
