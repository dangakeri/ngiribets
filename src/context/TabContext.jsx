import { createContext, useContext, useEffect, useState } from "react";

const TabContext = createContext();

export const TabProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("homepageActiveTab") || "sports";
  });

  useEffect(() => {
    localStorage.setItem("homepageActiveTab", activeTab);
  }, [activeTab]);

  return (
    <TabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </TabContext.Provider>
  );
};

export const useTabContext = () => useContext(TabContext);
