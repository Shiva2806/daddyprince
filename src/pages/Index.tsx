import { useEffect } from 'react';
import { testConnection } from '@/lib/shopify'; // Import the test tool
import HomePage from "@/components/HomePage";

const Index = () => {
  
  // This runs automatically when you open the site
  useEffect(() => {
    testConnection(); 
  }, []);

  return <HomePage />;
};

export default Index;