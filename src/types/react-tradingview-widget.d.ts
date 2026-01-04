declare module "react-tradingview-widget" {
  import React from "react";

  interface TradingViewWidgetProps {
    symbol?: string;
    theme?: "light" | "dark";
    interval?: string;
    locale?: string;
    autosize?: boolean;
    width?: string | number;
    height?: string | number;
  }

  const TradingViewWidget: React.FC<TradingViewWidgetProps>;

  export default TradingViewWidget;
}
