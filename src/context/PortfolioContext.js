import { createContext } from "react";

export const PortfolioContext = createContext({
    footerData: {},
    setFooterData: () => {},

    userData: {},
    setUserData: () => {},

    banner: {},
    setBannerData: () => {}
});
